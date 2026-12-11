package com.divudi.adapters.out.legacy.ws.pharmacy;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyTransferBifdBackfillService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonSyntaxException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Path(value = "pharmacy/backfill_transfer_bifd")
@Component
@Scope("request")
public class PharmacyTransferBifdBackfillApi {

    @Context
    private HttpServletRequest requestContext;

    private final ApiKeyController apiKeyController;

    @Autowired
    @Lazy
    private PharmacyTransferBifdBackfillService backfillService;

    private static final Gson GSON = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    public PharmacyTransferBifdBackfillApi(ApiKeyController apiKeyController) {
        this.apiKeyController = apiKeyController;
    }

    @POST
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response backfillTransferBifd(String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            BackfillRequest request;
            try {
                request = GSON.fromJson(requestBody, BackfillRequest.class);
            } catch (JsonSyntaxException ex) {
                return errorResponse("Invalid JSON: " + ex.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }
            if (request.getFromDate() == null || request.getFromDate().trim().isEmpty()) {
                return errorResponse("fromDate is required (format: yyyy-MM-dd)", 400);
            }
            if (request.getToDate() == null || request.getToDate().trim().isEmpty()) {
                return errorResponse("toDate is required (format: yyyy-MM-dd)", 400);
            }
            if (request.getAuditComment() == null || request.getAuditComment().trim().isEmpty()) {
                return errorResponse("auditComment is required", 400);
            }
            if (request.getApprovedBy() == null || request.getApprovedBy().trim().isEmpty()) {
                return errorResponse("approvedBy is required", 400);
            }

            Date fromDate;
            Date toDate;
            try {
                // LocalDate.parse is strict: rejects 2025-02-30 and trailing text
                fromDate = Date.from(LocalDate.parse(request.getFromDate().trim())
                        .atStartOfDay(ZoneId.systemDefault()).toInstant());
                toDate = Date.from(LocalDate.parse(request.getToDate().trim())
                        .atStartOfDay(ZoneId.systemDefault()).toInstant());
            } catch (DateTimeParseException ex) {
                return errorResponse("Invalid date format. Use yyyy-MM-dd", 400);
            }
            if (fromDate.after(toDate)) {
                return errorResponse("fromDate must not be after toDate", 400);
            }

            List<BillTypeAtomic> types = new ArrayList<>();
            if (request.getBillTypeAtomics() != null) {
                for (String name : request.getBillTypeAtomics()) {
                    BillTypeAtomic bta = null;
                    if (name != null) {
                        try {
                            bta = BillTypeAtomic.valueOf(name.trim());
                        } catch (IllegalArgumentException ex) {
                            bta = null;
                        }
                    }
                    if (bta == null || !PharmacyTransferBifdBackfillService.SUPPORTED_TYPES.contains(bta)) {
                        return errorResponse("Unknown or unsupported billTypeAtomic: " + name
                                + ". Supported: " + PharmacyTransferBifdBackfillService.SUPPORTED_TYPES, 400);
                    }
                    types.add(bta);
                }
            }

            boolean dryRun = Boolean.TRUE.equals(request.getDryRun());

            Map<String, Object> result = backfillService.backfillTransferBifds(
                    types,
                    request.getDepartmentId(),
                    fromDate,
                    toDate,
                    request.getAuditComment().trim(),
                    request.getApprovedBy().trim(),
                    user,
                    dryRun);

            return successResponse(result);

        } catch (Exception ex) {
            return errorResponse("An error occurred: " + ex.getMessage(), 500);
        }
    }

    private WebUser validateApiKey(String key) {
        if (key == null || key.trim().isEmpty()) {
            return null;
        }
        ApiKey apiKey = apiKeyController.findApiKey(key);
        if (apiKey == null || apiKey.isRetired() || apiKey.getDateOfExpiary() == null
                || apiKey.getDateOfExpiary().before(new Date())) {
            return null;
        }
        WebUser user = apiKey.getWebUser();
        if (user == null || user.isRetired() || !user.isActivated()) {
            return null;
        }
        return user;
    }

    private Response successResponse(Object data) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "success");
        response.put("code", 200);
        response.put("data", data);
        return Response.ok(GSON.toJson(response), MediaType.APPLICATION_JSON).build();
    }

    private Response errorResponse(String message, int code) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "error");
        response.put("code", code);
        response.put("message", message);
        return Response.status(code).entity(GSON.toJson(response)).type(MediaType.APPLICATION_JSON).build();
    }

    public static class BackfillRequest {
        private String fromDate;
        private String toDate;
        private String auditComment;
        private String approvedBy;
        private Long departmentId;
        private List<String> billTypeAtomics;
        private Boolean dryRun;

        public String getFromDate() {
            return fromDate;
        }

        public void setFromDate(String fromDate) {
            this.fromDate = fromDate;
        }

        public String getToDate() {
            return toDate;
        }

        public void setToDate(String toDate) {
            this.toDate = toDate;
        }

        public String getAuditComment() {
            return auditComment;
        }

        public void setAuditComment(String auditComment) {
            this.auditComment = auditComment;
        }

        public String getApprovedBy() {
            return approvedBy;
        }

        public void setApprovedBy(String approvedBy) {
            this.approvedBy = approvedBy;
        }

        public Long getDepartmentId() {
            return departmentId;
        }

        public void setDepartmentId(Long departmentId) {
            this.departmentId = departmentId;
        }

        public List<String> getBillTypeAtomics() {
            return billTypeAtomics;
        }

        public void setBillTypeAtomics(List<String> billTypeAtomics) {
            this.billTypeAtomics = billTypeAtomics;
        }

        public Boolean getDryRun() {
            return dryRun;
        }

        public void setDryRun(Boolean dryRun) {
            this.dryRun = dryRun;
        }
    }
}
