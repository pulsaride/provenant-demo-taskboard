package com.divudi.adapters.out.legacy.service.sap;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.dto.sap.SapErrorResponseDTO;
import com.divudi.domain.core.data.dto.sap.SapJournalEntryDTO;
import com.divudi.domain.core.data.dto.sap.SapJournalEntryDTO.SapJournalEntryItemDTO;
import com.divudi.domain.core.data.dto.sap.SapJournalEntryResponseDTO;
import com.divudi.domain.core.data.dto.sap.SapPaymentConfirmationDTO;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import jakarta.json.Json;
import jakarta.json.JsonObject;
import jakarta.json.JsonReader;
import java.io.Serializable;
import java.io.StringReader;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.text.SimpleDateFormat;
import java.time.Duration;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.domain.service.sap.SapIntegrationException;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class SapOutboundService implements Serializable {

    private static final Logger LOG = Logger.getLogger(SapOutboundService.class.getName());

    private static final long serialVersionUID = 1L;

    public static final String KEY_COMPANY_CODE = "SAP Integration - Company Code";

    public static final String KEY_AR_ACCOUNT = "SAP Integration - AR Account";

    public static final String KEY_REVENUE_ACCOUNT = "SAP Integration - Revenue Account";

    public static final String KEY_CURRENCY = "SAP Integration - Currency";

    private static final String SAP_JOURNAL_PATH = "/sap/opu/odata/sap/API_JOURNALENTRYITEMBASIC/JournalEntry";

    private static final Gson GSON = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    private final ConfigOptionApplicationController configController;

    private final SapTokenService tokenService;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    public SapOutboundService(ConfigOptionApplicationController configController, SapTokenService tokenService) {
        this.configController = configController;
        this.tokenService = tokenService;
    }

    public Map<String, Object> pushBillToSap(Long billId) throws SapIntegrationException {
        if (!tokenService.isEnabled()) {
            Map<String, Object> skipped = new HashMap<>();
            skipped.put("billId", billId);
            skipped.put("status", "skipped");
            skipped.put("reason", "SAP integration is disabled");
            return skipped;
        }

        // Idempotency: return existing record if this bill was already pushed
        Map<String, Object> existing = getPushStatus(billId);
        if (existing != null) {
            existing.put("status", "already_pushed");
            return existing;
        }

        Bill bill = billFacade.find(billId);
        if (bill == null || bill.isRetired()) {
            throw new SapIntegrationException("Bill not found: " + billId);
        }
        if (bill.isCancelled()) {
            throw new SapIntegrationException("Bill " + billId + " is cancelled and cannot be pushed to SAP");
        }
        if (!bill.isCompleted()) {
            throw new SapIntegrationException("Bill " + billId + " is not yet completed and cannot be pushed to SAP");
        }

        String companyCode   = requiredConfig(KEY_COMPANY_CODE);
        String arAccount     = requiredConfig(KEY_AR_ACCOUNT);
        String revenueAccount = requiredConfig(KEY_REVENUE_ACCOUNT);
        String currency      = configController.getShortTextValueByKey(KEY_CURRENCY, "LKR");

        SapJournalEntryDTO payload = buildPayload(bill, companyCode, arAccount, revenueAccount, currency);

        String token   = tokenService.getBearerToken();
        String baseUrl = tokenService.getBaseUrl();
        String sapJson = GSON.toJson(payload);

        HttpResponse<String> response = callSapApi(baseUrl, token, sapJson);

        if (response.statusCode() == 401) {
            tokenService.invalidate();
            token = tokenService.getBearerToken();
            response = callSapApi(baseUrl, token, sapJson);
        }

        if (response.statusCode() < 200 || response.statusCode() >= 300) {
            String sapError = extractSapError(response.body());
            throw new SapIntegrationException(
                    "SAP returned HTTP " + response.statusCode() + ": " + sapError);
        }

        SapJournalEntryResponseDTO sapResponse = parseSapResponse(response.body());
        recordPush(billId, sapResponse);

        Map<String, Object> result = new HashMap<>();
        result.put("billId", billId);
        result.put("billReference", bill.getDeptId());
        result.put("sapDocumentNumber", sapResponse.getAccountingDocument());
        result.put("companyCode", sapResponse.getCompanyCode());
        result.put("fiscalYear", sapResponse.getFiscalYear());
        return result;
    }

    private SapJournalEntryDTO buildPayload(Bill bill, String companyCode, String arAccount, String revenueAccount, String currency) {
        String dateStr = formatDate(bill.getBillDate() != null ? bill.getBillDate() : new Date());

        SapJournalEntryDTO dto = new SapJournalEntryDTO();
        dto.setCompanyCode(companyCode);
        dto.setDocumentDate(dateStr);
        dto.setPostingDate(dateStr);
        dto.setDocumentHeaderText("HMIS Bill " + (bill.getDeptId() != null ? bill.getDeptId() : bill.getId()));
        dto.setReference(bill.getDeptId() != null ? bill.getDeptId() : String.valueOf(bill.getId()));

        List<SapJournalEntryItemDTO> items = new ArrayList<>();

        // Debit: AR receivable for net total (post-discount), matching sum of credit lines
        items.add(new SapJournalEntryItemDTO(
                arAccount,
                bill.getNetTotal(),
                currency,
                "S",
                "AR Bill " + bill.getId()));

        // Credit: one line per non-retired bill item
        if (bill.getBillItems() != null) {
            for (BillItem bi : bill.getBillItems()) {
                if (bi == null || bi.isRetired()) continue;
                double amount = bi.getNetValue() > 0 ? bi.getNetValue() : bi.getGrossValue();
                if (amount == 0) continue;
                String itemName = (bi.getItem() != null && bi.getItem().getName() != null)
                        ? bi.getItem().getName() : "Service";
                items.add(new SapJournalEntryItemDTO(
                        revenueAccount,
                        amount,
                        currency,
                        "H",
                        itemName));
            }
        }

        dto.setTo_JournalEntryItem(items);
        return dto;
    }

    private HttpResponse<String> callSapApi(String baseUrl, String token, String jsonBody) throws SapIntegrationException {
        try {
            HttpClient client = HttpClient.newBuilder()
                    .connectTimeout(Duration.ofSeconds(30))
                    .build();

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(baseUrl + SAP_JOURNAL_PATH))
                    .header("Content-Type", "application/json")
                    .header("Accept", "application/json")
                    .header("Authorization", "Bearer " + token)
                    .POST(HttpRequest.BodyPublishers.ofString(jsonBody))
                    .timeout(Duration.ofSeconds(30))
                    .build();

            return client.send(request, HttpResponse.BodyHandlers.ofString());
        } catch (Exception e) {
            LOG.log(Level.SEVERE, "HTTP call to SAP journal entry endpoint failed", e);
            throw new SapIntegrationException("HTTP call to SAP failed: " + e.getMessage(), e);
        }
    }

    private SapJournalEntryResponseDTO parseSapResponse(String body) throws SapIntegrationException {
        try (JsonReader reader = Json.createReader(new StringReader(body))) {
            JsonObject root = reader.readObject();
            // SAP OData v2 wraps single entity as {"d": {...}}
            JsonObject d = root.containsKey("d") ? root.getJsonObject("d") : root;

            SapJournalEntryResponseDTO resp = new SapJournalEntryResponseDTO();
            resp.setAccountingDocument(d.containsKey("AccountingDocument")
                    ? d.getString("AccountingDocument") : null);
            resp.setCompanyCode(d.containsKey("CompanyCode")
                    ? d.getString("CompanyCode") : null);
            resp.setFiscalYear(d.containsKey("FiscalYear")
                    ? d.getString("FiscalYear") : null);
            return resp;
        } catch (Exception e) {
            throw new SapIntegrationException("Could not parse SAP response: " + e.getMessage(), e);
        }
    }

    private String extractSapError(String body) {
        if (body == null || body.isBlank()) return "(empty response)";
        try {
            SapErrorResponseDTO err = GSON.fromJson(body, SapErrorResponseDTO.class);
            return err.extractMessage();
        } catch (Exception e) {
            return body.length() > 300 ? body.substring(0, 300) : body;
        }
    }

    public Map<String, Object> getPushStatus(Long billId) {
        String stored = configController.getShortTextValueByKey("SAP Bill Push - " + billId, "");
        if ((stored == null) || stored.isBlank()) {
            return null;
        }
        Map<String, Object> result = new HashMap<>();
        result.put("billId", billId);
        result.put("pushRecord", stored);
        return result;
    }

    public Map<String, Object> confirmPayment(SapPaymentConfirmationDTO dto) throws SapIntegrationException {
        if (dto == null) {
            throw new SapIntegrationException("Confirmation payload is required");
        }
        if (dto.getSapDocumentNumber() == null || dto.getSapDocumentNumber().trim().isEmpty()) {
            throw new SapIntegrationException("sapDocumentNumber is required");
        }
        if (dto.getHmsBillReference() == null || dto.getHmsBillReference().trim().isEmpty()) {
            throw new SapIntegrationException("hmsBillReference is required");
        }

        String billRef = dto.getHmsBillReference().trim();

        // Look up bill by deptId (HMIS bill reference number)
        String jpql = "SELECT b FROM Bill b WHERE b.deptId = :ref AND b.retired = false";
        java.util.Map<String, Object> params = new HashMap<>();
        params.put("ref", billRef);
        Bill bill = billFacade.findFirstByJpql(jpql, params);
        if (bill == null) {
            throw new SapIntegrationException("Bill not found for reference: " + billRef);
        }

        // Idempotency: return existing record if already confirmed
        Map<String, Object> existing = getConfirmStatus(bill.getId());
        if (existing != null) {
            existing.put("status", "already_confirmed");
            return existing;
        }

        // Record the confirmation — must succeed before returning 200 to SAP.
        // If this throws, the exception propagates as a 5xx so SAP can retry.
        // Use GSON serialization to avoid JSON injection from user-supplied fields.
        String confirmedAt = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date());
        Map<String, Object> record = new HashMap<>();
        record.put("sapDocNumber", dto.getSapDocumentNumber().trim());
        record.put("amount", dto.getAmount());
        record.put("currency", dto.getCurrency() != null ? dto.getCurrency() : "");
        record.put("postingDate", dto.getPostingDate() != null ? dto.getPostingDate() : "");
        record.put("confirmedAt", confirmedAt);
        String value = GSON.toJson(record);
        configController.saveShortTextOption("SAP Bill Confirm - " + bill.getId(), value);

        Map<String, Object> result = new HashMap<>();
        result.put("billId", bill.getId());
        result.put("billReference", billRef);
        result.put("sapDocumentNumber", dto.getSapDocumentNumber().trim());
        result.put("confirmedAt", confirmedAt);
        result.put("status", "confirmed");
        return result;
    }

    public Map<String, Object> getConfirmStatus(Long billId) {
        String stored = configController.getShortTextValueByKey("SAP Bill Confirm - " + billId, "");
        if ((stored == null) || stored.isBlank()) {
            return null;
        }
        Map<String, Object> result = new HashMap<>();
        result.put("billId", billId);
        result.put("confirmRecord", stored);
        return result;
    }

    private void recordPush(Long billId, SapJournalEntryResponseDTO resp) {
        try {
            Map<String, Object> record = new HashMap<>();
            record.put("sapDocNumber", resp.getAccountingDocument());
            record.put("fiscalYear", resp.getFiscalYear());
            record.put("sentAt", new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date()));
            configController.saveShortTextOption("SAP Bill Push - " + billId, GSON.toJson(record));
        } catch (Exception e) {
            // Non-fatal: log but do not fail the push
            LOG.log(Level.WARNING, "Could not record SAP push result for bill " + billId, e);
        }
    }

    private String requiredConfig(String key) throws SapIntegrationException {
        String value = configController.getShortTextValueByKey(key, "");
        if (value == null || value.trim().isEmpty()) {
            throw new SapIntegrationException("SAP integration config key is not set: " + key);
        }
        return value.trim();
    }

    private static String formatDate(Date date) {
        return new SimpleDateFormat("yyyy-MM-dd").format(date);
    }
}
