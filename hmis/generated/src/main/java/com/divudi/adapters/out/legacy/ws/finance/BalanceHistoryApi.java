package com.divudi.adapters.out.legacy.ws.finance;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dto.AgentHistoryDTO;
import com.divudi.domain.core.data.dto.DrawerEntryDTO;
import com.divudi.core.data.dto.PatientDepositHistoryDto;
import com.divudi.core.entity.AgentHistory;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.PatientDepositHistory;
import com.divudi.core.entity.cashTransaction.DrawerEntry;
import com.divudi.adapters.out.legacy.core.facade.AgentHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.DrawerEntryFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientDepositHistoryFacade;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import jakarta.inject.Inject;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Path(value = "balance_history")
@Component
@Scope("request")
public class BalanceHistoryApi {

    public BalanceHistoryApi() {
    }

    @Context
    private HttpServletRequest requestContext;

    @Autowired
    @Lazy
    private DrawerEntryFacade drawerEntryFacade;

    @Autowired
    @Lazy
    private PatientDepositHistoryFacade patientDepositHistoryFacade;

    @Autowired
    @Lazy
    private AgentHistoryFacade agentHistoryFacade;

    @Inject
    ApiKeyController apiKeyController;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    private Date parseDate(String dateStr) {
        LocalDateTime localDateTime = LocalDateTime.parse(dateStr, DATE_FORMATTER);
        return java.sql.Timestamp.valueOf(localDateTime);
    }

    @GET
    @Path(value = "/drawer_entries")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response getDrawerEntries(@QueryParam(value = "billId") Long billId, @QueryParam(value = "drawerId") Long drawerId, @QueryParam(value = "userId") Long userId, @QueryParam(value = "fromDate") String fromDateStr, @QueryParam(value = "toDate") String toDateStr, @QueryParam(value = "paymentMethod") String paymentMethod, @QueryParam(value = "limit") Integer limit) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            if (!isValidKey(key)) {
                return errorResponse("Not a valid key", 401);
            }

            // Build JPQL query
            StringBuilder jpql = new StringBuilder("SELECT de FROM DrawerEntry de WHERE de.retired = false");
            Map<String, Object> params = new HashMap<>();

            if (billId != null) {
                jpql.append(" AND de.bill.id = :billId");
                params.put("billId", billId);
            }

            if (drawerId != null) {
                jpql.append(" AND de.drawer.id = :drawerId");
                params.put("drawerId", drawerId);
            }

            if (userId != null) {
                jpql.append(" AND de.webUser.id = :userId");
                params.put("userId", userId);
            }

            if (paymentMethod != null && !paymentMethod.trim().isEmpty()) {
                try {
                    PaymentMethod pm = PaymentMethod.valueOf(paymentMethod.trim());
                    jpql.append(" AND de.paymentMethod = :paymentMethod");
                    params.put("paymentMethod", pm);
                } catch (IllegalArgumentException e) {
                    return errorResponse("Invalid payment method: " + paymentMethod, 400);
                }
            }

            if (fromDateStr != null && !fromDateStr.trim().isEmpty()) {
                try {
                    Date fromDate = parseDate(fromDateStr);
                    jpql.append(" AND de.createdAt >= :fromDate");
                    params.put("fromDate", fromDate);
                } catch (DateTimeParseException e) {
                    return errorResponse("Invalid fromDate format. Expected: yyyy-MM-dd HH:mm:ss", 400);
                }
            }

            if (toDateStr != null && !toDateStr.trim().isEmpty()) {
                try {
                    Date toDate = parseDate(toDateStr);
                    jpql.append(" AND de.createdAt <= :toDate");
                    params.put("toDate", toDate);
                } catch (DateTimeParseException e) {
                    return errorResponse("Invalid toDate format. Expected: yyyy-MM-dd HH:mm:ss", 400);
                }
            }

            jpql.append(" ORDER BY de.id DESC");

            // Apply limit
            int maxResults = (limit != null && limit > 0) ? limit : 100;

            List<DrawerEntry> entries = drawerEntryFacade.findByJpql(jpql.toString(), params, maxResults);

            // Convert to DTOs
            List<DrawerEntryDTO> dtos = new ArrayList<>();
            if (entries != null) {
                for (DrawerEntry entry : entries) {
                    dtos.add(convertDrawerEntryToDTO(entry));
                }
            }

            return successResponse(dtos);
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    @GET
    @Path(value = "/patient_deposits")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response getPatientDepositHistories(@QueryParam(value = "billId") Long billId, @QueryParam(value = "patientId") Long patientId, @QueryParam(value = "fromDate") String fromDateStr, @QueryParam(value = "toDate") String toDateStr, @QueryParam(value = "limit") Integer limit) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            if (!isValidKey(key)) {
                return errorResponse("Not a valid key", 401);
            }

            // Build JPQL query
            StringBuilder jpql = new StringBuilder("SELECT pdh FROM PatientDepositHistory pdh WHERE pdh.retired = false");
            Map<String, Object> params = new HashMap<>();

            if (billId != null) {
                jpql.append(" AND pdh.bill.id = :billId");
                params.put("billId", billId);
            }

            if (patientId != null) {
                jpql.append(" AND pdh.patientDeposit.patient.id = :patientId");
                params.put("patientId", patientId);
            }

            if (fromDateStr != null && !fromDateStr.trim().isEmpty()) {
                try {
                    Date fromDate = parseDate(fromDateStr);
                    jpql.append(" AND pdh.createdAt >= :fromDate");
                    params.put("fromDate", fromDate);
                } catch (DateTimeParseException e) {
                    return errorResponse("Invalid fromDate format. Expected: yyyy-MM-dd HH:mm:ss", 400);
                }
            }

            if (toDateStr != null && !toDateStr.trim().isEmpty()) {
                try {
                    Date toDate = parseDate(toDateStr);
                    jpql.append(" AND pdh.createdAt <= :toDate");
                    params.put("toDate", toDate);
                } catch (DateTimeParseException e) {
                    return errorResponse("Invalid toDate format. Expected: yyyy-MM-dd HH:mm:ss", 400);
                }
            }

            jpql.append(" ORDER BY pdh.id DESC");

            // Apply limit
            int maxResults = (limit != null && limit > 0) ? limit : 100;

            List<PatientDepositHistory> histories = patientDepositHistoryFacade.findByJpql(jpql.toString(), params, maxResults);

            // Convert to DTOs
            List<PatientDepositHistoryDto> dtos = new ArrayList<>();
            if (histories != null) {
                for (PatientDepositHistory history : histories) {
                    dtos.add(convertPatientDepositHistoryToDTO(history));
                }
            }

            return successResponse(dtos);
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    @GET
    @Path(value = "/agent_histories")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response getAgentHistories(@QueryParam(value = "billId") Long billId, @QueryParam(value = "agencyId") Long agencyId, @QueryParam(value = "fromDate") String fromDateStr, @QueryParam(value = "toDate") String toDateStr, @QueryParam(value = "limit") Integer limit) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            if (!isValidKey(key)) {
                return errorResponse("Not a valid key", 401);
            }

            // Build JPQL query
            StringBuilder jpql = new StringBuilder("SELECT ah FROM AgentHistory ah WHERE ah.retired = false");
            Map<String, Object> params = new HashMap<>();

            if (billId != null) {
                jpql.append(" AND ah.bill.id = :billId");
                params.put("billId", billId);
            }

            if (agencyId != null) {
                jpql.append(" AND ah.agency.id = :agencyId");
                params.put("agencyId", agencyId);
            }

            if (fromDateStr != null && !fromDateStr.trim().isEmpty()) {
                try {
                    Date fromDate = parseDate(fromDateStr);
                    jpql.append(" AND ah.createdAt >= :fromDate");
                    params.put("fromDate", fromDate);
                } catch (DateTimeParseException e) {
                    return errorResponse("Invalid fromDate format. Expected: yyyy-MM-dd HH:mm:ss", 400);
                }
            }

            if (toDateStr != null && !toDateStr.trim().isEmpty()) {
                try {
                    Date toDate = parseDate(toDateStr);
                    jpql.append(" AND ah.createdAt <= :toDate");
                    params.put("toDate", toDate);
                } catch (DateTimeParseException e) {
                    return errorResponse("Invalid toDate format. Expected: yyyy-MM-dd HH:mm:ss", 400);
                }
            }

            jpql.append(" ORDER BY ah.id DESC");

            // Apply limit
            int maxResults = (limit != null && limit > 0) ? limit : 100;

            List<AgentHistory> histories = agentHistoryFacade.findByJpql(jpql.toString(), params, maxResults);

            // Convert to DTOs
            List<AgentHistoryDTO> dtos = new ArrayList<>();
            if (histories != null) {
                for (AgentHistory history : histories) {
                    dtos.add(convertAgentHistoryToDTO(history));
                }
            }

            return successResponse(dtos);
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    @GET
    @Path(value = "/staff_welfare_histories")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response getStaffWelfareHistories(@QueryParam(value = "billId") Long billId, @QueryParam(value = "staffId") Long staffId, @QueryParam(value = "fromDate") String fromDateStr, @QueryParam(value = "toDate") String toDateStr, @QueryParam(value = "limit") Integer limit) {
        try {
            // Validate API key
            String key = requestContext.getHeader("Finance");
            if (!isValidKey(key)) {
                return errorResponse("Not a valid key", 401);
            }

            // Build JPQL query - filter by Staff_Welfare payment method
            StringBuilder jpql = new StringBuilder("SELECT de FROM DrawerEntry de WHERE de.retired = false AND de.paymentMethod = com.divudi.core.data.PaymentMethod.Staff_Welfare");
            Map<String, Object> params = new HashMap<>();

            if (billId != null) {
                jpql.append(" AND de.bill.id = :billId");
                params.put("billId", billId);
            }

            if (staffId != null) {
                jpql.append(" AND de.staff.id = :staffId");
                params.put("staffId", staffId);
            }

            if (fromDateStr != null && !fromDateStr.trim().isEmpty()) {
                try {
                    Date fromDate = parseDate(fromDateStr);
                    jpql.append(" AND de.createdAt >= :fromDate");
                    params.put("fromDate", fromDate);
                } catch (DateTimeParseException e) {
                    return errorResponse("Invalid fromDate format. Expected: yyyy-MM-dd HH:mm:ss", 400);
                }
            }

            if (toDateStr != null && !toDateStr.trim().isEmpty()) {
                try {
                    Date toDate = parseDate(toDateStr);
                    jpql.append(" AND de.createdAt <= :toDate");
                    params.put("toDate", toDate);
                } catch (DateTimeParseException e) {
                    return errorResponse("Invalid toDate format. Expected: yyyy-MM-dd HH:mm:ss", 400);
                }
            }

            jpql.append(" ORDER BY de.id DESC");

            // Apply limit
            int maxResults = (limit != null && limit > 0) ? limit : 100;

            List<DrawerEntry> entries = drawerEntryFacade.findByJpql(jpql.toString(), params, maxResults);

            // Convert to DTOs
            List<DrawerEntryDTO> dtos = new ArrayList<>();
            if (entries != null) {
                for (DrawerEntry entry : entries) {
                    dtos.add(convertDrawerEntryToDTO(entry));
                }
            }

            return successResponse(dtos);
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    private DrawerEntryDTO convertDrawerEntryToDTO(DrawerEntry entry) {
        DrawerEntryDTO dto = new DrawerEntryDTO();
        dto.setId(entry.getId());
        dto.setDrawerId(entry.getDrawer() != null ? entry.getDrawer().getId() : null);
        dto.setDrawerName(entry.getDrawer() != null ? entry.getDrawer().getName() : null);
        dto.setPaymentMethod(entry.getPaymentMethod() != null ? entry.getPaymentMethod().toString() : null);
        dto.setBeforeBalance(entry.getBeforeBalance());
        dto.setAfterBalance(entry.getAfterBalance());
        dto.setTransactionValue(entry.getTransactionValue());
        dto.setBeforeInHandValue(entry.getBeforeInHandValue());
        dto.setAfterInHandValue(entry.getAfterInHandValue());
        dto.setBillId(entry.getBill() != null ? entry.getBill().getId() : null);
        dto.setBillNumber(entry.getBill() != null ? entry.getBill().getDeptId() : null);
        dto.setPaymentId(entry.getPayment() != null ? entry.getPayment().getId() : null);
        dto.setCreatedAt(entry.getCreatedAt());
        dto.setCreaterName(entry.getCreater() != null ? entry.getCreater().getName() : null);
        dto.setBillTypeAtomic(entry.getBill() != null && entry.getBill().getBillTypeAtomic() != null
                ? entry.getBill().getBillTypeAtomic().getLabel() : null);
        dto.setBeforeShortageExcess(entry.getBeforeShortageExcess());
        dto.setAfterShortageExcess(entry.getAfterShortageExcess());
        dto.setWebUserId(entry.getWebUser() != null ? entry.getWebUser().getId() : null);
        dto.setWebUserName(entry.getWebUser() != null ? entry.getWebUser().getName() : null);
        return dto;
    }

    private PatientDepositHistoryDto convertPatientDepositHistoryToDTO(PatientDepositHistory history) {
        PatientDepositHistoryDto dto = new PatientDepositHistoryDto();
        dto.setId(history.getId());
        dto.setBillId(history.getBill() != null ? history.getBill().getId() : null);
        dto.setBillNumber(history.getBill() != null ? history.getBill().getDeptId() : null);
        dto.setBillTypeAtomic(history.getBill() != null ? history.getBill().getBillTypeAtomic() : null);
        dto.setCreatedAt(history.getCreatedAt());
        dto.setHistoryType(history.getHistoryType());

        // Patient info
        if (history.getPatientDeposit() != null && history.getPatientDeposit().getPatient() != null) {
            dto.setPatientId(history.getPatientDeposit().getPatient().getId());
            dto.setPatientName(history.getPatientDeposit().getPatient().getPerson() != null
                    ? history.getPatientDeposit().getPatient().getPerson().getName() : null);
            dto.setPatientPhn(history.getPatientDeposit().getPatient().getPhn());
        }

        // Balance info
        dto.setBalanceBeforeTransaction(history.getBalanceBeforeTransaction());
        dto.setBalanceAfterTransaction(history.getBalanceAfterTransaction());
        dto.setTransactionValue(history.getTransactionValue());

        // Location info
        dto.setDepartmentId(history.getDepartment() != null ? history.getDepartment().getId() : null);
        dto.setDepartmentName(history.getDepartment() != null ? history.getDepartment().getName() : null);
        dto.setSiteId(history.getSite() != null ? history.getSite().getId() : null);
        dto.setSiteName(history.getSite() != null ? history.getSite().getName() : null);
        dto.setInstitutionId(history.getInstitution() != null ? history.getInstitution().getId() : null);
        dto.setInstitutionName(history.getInstitution() != null ? history.getInstitution().getName() : null);

        // Bill status
        if (history.getBill() != null) {
            dto.setCancelled(history.getBill().isCancelled());
            dto.setRefunded(history.getBill().isRefunded());
        }

        // Creator info
        dto.setCreaterName(history.getCreater() != null ? history.getCreater().getName() : null);

        return dto;
    }

    private AgentHistoryDTO convertAgentHistoryToDTO(AgentHistory history) {
        AgentHistoryDTO dto = new AgentHistoryDTO();
        dto.setId(history.getId());
        dto.setAgencyId(history.getAgency() != null ? history.getAgency().getId() : null);
        dto.setAgencyName(history.getAgency() != null ? history.getAgency().getName() : null);
        dto.setBillId(history.getBill() != null ? history.getBill().getId() : null);
        dto.setBillNumber(history.getBill() != null ? history.getBill().getDeptId() : null);
        dto.setBalanceBeforeTransaction(history.getBalanceBeforeTransaction());
        dto.setBalanceAfterTransaction(history.getBalanceAfterTransaction());
        dto.setTransactionValue(history.getTransactionValue());
        dto.setAgentBalanceBefore(history.getAgentBalanceBefore());
        dto.setAgentBalanceAfter(history.getAgentBalanceAfter());
        dto.setCompanyBalanceBefore(history.getCompanyBalanceBefore());
        dto.setCompanyBalanceAfter(history.getCompanyBalanceAfter());
        dto.setHistoryType(history.getHistoryType() != null ? history.getHistoryType().name() : null);
        dto.setCreatorName(history.getCreater() != null ? history.getCreater().getName() : null);
        dto.setInstitutionName(history.getInstitution() != null ? history.getInstitution().getName() : null);
        dto.setCreatedAt(history.getCreatedAt());
        return dto;
    }

    private boolean isValidKey(String key) {
        if (key == null || key.trim().isEmpty()) {
            return false;
        }
        ApiKey k = apiKeyController.findApiKey(key);
        if (k == null) {
            return false;
        }
        if (k.isRetired()) {
            return false;
        }
        if (k.getWebUser() == null) {
            return false;
        }
        if (k.getWebUser().isRetired()) {
            return false;
        }
        if (!k.getWebUser().isActivated()) {
            return false;
        }
        // Treat null expiry date as expired
        if (k.getDateOfExpiary() == null || k.getDateOfExpiary().before(new Date())) {
            return false;
        }
        return true;
    }

    private Response errorResponse(String message, int code) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "error");
        response.put("code", code);
        response.put("message", message);
        return Response.status(code).entity(gson.toJson(response)).build();
    }

    private Response successResponse(Object data) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "success");
        response.put("code", 200);
        response.put("data", data);
        return Response.status(200).entity(gson.toJson(response)).build();
    }
}
