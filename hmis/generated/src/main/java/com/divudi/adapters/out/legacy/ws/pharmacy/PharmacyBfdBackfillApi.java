package com.divudi.adapters.out.legacy.ws.pharmacy;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyBfdBackfillService;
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
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Path(value = "pharmacy/backfill_bfd")
@Component
@Scope("request")
public class PharmacyBfdBackfillApi {

    @Context
    private HttpServletRequest requestContext;

    private final ApiKeyController apiKeyController;

    @Autowired
    @Lazy
    private PharmacyBfdBackfillService backfillService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    private static final SimpleDateFormat DATE_FORMAT = new SimpleDateFormat("yyyy-MM-dd");

    public PharmacyBfdBackfillApi(ApiKeyController apiKeyController) {
        this.apiKeyController = apiKeyController;
    }

    @POST
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response backfillBfd(String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            BackfillRequest request;
            try {
                request = gson.fromJson(requestBody, BackfillRequest.class);
            } catch (JsonSyntaxException ex) {
                return errorResponse("Invalid JSON format: " + ex.getMessage(), 400);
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
                synchronized (DATE_FORMAT) {
                    fromDate = DATE_FORMAT.parse(request.getFromDate().trim());
                    toDate = DATE_FORMAT.parse(request.getToDate().trim());
                }
            } catch (ParseException ex) {
                return errorResponse("Invalid date format. Use yyyy-MM-dd (e.g. 2026-02-22)", 400);
            }

            Map<String, Object> result = backfillService.backfillAdjustmentBfds(
                    request.getBillTypeAtomics(),
                    request.getDepartmentId(),
                    fromDate,
                    toDate,
                    request.getAuditComment().trim(),
                    request.getApprovedBy().trim(),
                    user);

            return successResponse(result);

        } catch (IllegalArgumentException ex) {
            return errorResponse(ex.getMessage(), 400);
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
        return Response.ok(gson.toJson(response), MediaType.APPLICATION_JSON).build();
    }

    private Response errorResponse(String message, int code) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "error");
        response.put("code", code);
        response.put("message", message);
        return Response.status(code).entity(gson.toJson(response)).type(MediaType.APPLICATION_JSON).build();
    }

    public static class BackfillRequest {
        private List<String> billTypeAtomics;
        private Long departmentId;
        private String fromDate;
        private String toDate;
        private String auditComment;
        private String approvedBy;

        public List<String> getBillTypeAtomics() {
            return billTypeAtomics;
        }

        public void setBillTypeAtomics(List<String> billTypeAtomics) {
            this.billTypeAtomics = billTypeAtomics;
        }

        public Long getDepartmentId() {
            return departmentId;
        }

        public void setDepartmentId(Long departmentId) {
            this.departmentId = departmentId;
        }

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
    }
}
