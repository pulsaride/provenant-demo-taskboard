package com.divudi.adapters.out.legacy.ws.pharmacy;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.PharmacyF15ReportDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyF15ReportApiService;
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
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Path(value = "pharmacy_f15_report")
@Component
@Scope("request")
public class PharmacyF15ReportApi {

    public PharmacyF15ReportApi() {
    }

    @Context
    private HttpServletRequest requestContext;

    @Inject
    private ApiKeyController apiKeyController;

    @Autowired
    @Lazy
    private PharmacyF15ReportApiService f15ReportService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .serializeSpecialFloatingPointValues()
            .create();

    private static final SimpleDateFormat DATE_PARAM_FORMAT = new SimpleDateFormat("yyyy-MM-dd");

    @GET
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response generateF15Report(@QueryParam(value = "date") String dateStr, @QueryParam(value = "departmentId") Long departmentId) {
        // Validate API key
        String key = requestContext.getHeader("Finance");
        if (!isValidKey(key)) {
            return errorResponse("Not a valid key", 401);
        }

        // Validate required parameters
        if (dateStr == null || dateStr.trim().isEmpty()) {
            return errorResponse("Parameter 'date' is required (format: yyyy-MM-dd)", 400);
        }
        if (departmentId == null) {
            return errorResponse("Parameter 'departmentId' is required", 400);
        }

        // Parse date
        Date date;
        try {
            synchronized (DATE_PARAM_FORMAT) {
                date = DATE_PARAM_FORMAT.parse(dateStr.trim());
            }
        } catch (ParseException e) {
            return errorResponse("Invalid date format. Use yyyy-MM-dd (e.g. 2026-02-18)", 400);
        }

        // Generate report
        PharmacyF15ReportDTO report;
        try {
            report = f15ReportService.generateReport(date, departmentId);
        } catch (Exception e) {
            return errorResponse("Error generating report: " + e.getMessage(), 500);
        }

        if (report == null) {
            return errorResponse("Department not found with ID: " + departmentId, 404);
        }

        return successResponse(report);
    }

    private boolean isValidKey(String key) {
        if (key == null || key.trim().isEmpty()) {
            return false;
        }
        ApiKey k = apiKeyController.findApiKey(key);
        if (k == null || k.getWebUser() == null) {
            return false;
        }
        if (k.isRetired()) {
            return false;
        }
        if (k.getWebUser().isRetired() || !k.getWebUser().isActivated()) {
            return false;
        }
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
