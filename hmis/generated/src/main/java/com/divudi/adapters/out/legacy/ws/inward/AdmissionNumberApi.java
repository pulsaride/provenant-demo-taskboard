package com.divudi.adapters.out.legacy.ws.inward;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.AdmissionTypeFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.service.AuditService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonObject;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Path(value = "admission-numbers")
@Component
@Scope("request")
public class AdmissionNumberApi {

    @Context
    private HttpServletRequest requestContext;

    private final ApiKeyController apiKeyController;

    @Autowired
    @Lazy
    private AdmissionTypeFacade admissionTypeFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberGenerator;

    @Autowired
    @Lazy
    private AuditService auditService;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    public AdmissionNumberApi(ApiKeyController apiKeyController, ConfigOptionApplicationController configOptionApplicationController) {
        this.apiKeyController = apiKeyController;
        this.configOptionApplicationController = configOptionApplicationController;
    }

    @GET
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response getCounter(@QueryParam(value = "admissionTypeId") Long admissionTypeId, @QueryParam(value = "institutionId") Long institutionId) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }
            if (admissionTypeId == null) {
                return errorResponse("admissionTypeId is required", 400);
            }
            AdmissionType admissionType = admissionTypeFacade.find(admissionTypeId);
            if (admissionType == null) {
                return errorResponse("Admission type not found: " + admissionTypeId, 404);
            }
            boolean institutionBased = configOptionApplicationController.getBooleanValueByKey(
                    "Generate Separate BHT Number Series for Each Institution");
            Institution institution = null;
            if (institutionId != null) {
                institution = institutionFacade.find(institutionId);
                if (institution == null) {
                    return errorResponse("Institution not found: " + institutionId, 404);
                }
            }
            Long nextNumber = billNumberGenerator.peekNextAdmissionNumber(admissionType, institution, institutionBased);
            Map<String, Object> data = new HashMap<>();
            data.put("admissionTypeId", admissionType.getId());
            data.put("admissionTypeName", admissionType.getName());
            data.put("institutionId", institution != null ? institution.getId() : null);
            data.put("institutionBased", institutionBased);
            data.put("lastAdmissionNumber", nextNumber - 1);
            data.put("nextAdmissionNumber", nextNumber);
            return successResponse(data);
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    @PUT
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response resetCounter(@QueryParam(value = "admissionTypeId") Long admissionTypeId, @QueryParam(value = "institutionId") Long institutionId, String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetCounter — see lower::lir's module docs");
    }

    private WebUser validateApiKey(String key) {
        if (key == null || key.trim().isEmpty()) {
            return null;
        }

        ApiKey apiKey = apiKeyController.findApiKey(key);
        if (apiKey == null) {
            return null;
        }

        if (apiKey.isRetired()) {
            return null;
        }

        WebUser user = apiKey.getWebUser();
        if (user == null) {
            return null;
        }

        if (user.isRetired()) {
            return null;
        }

        if (!user.isActivated()) {
            return null;
        }

        // Treat null expiry date as expired
        if (apiKey.getDateOfExpiary() == null || apiKey.getDateOfExpiary().before(new Date())) {
            return null;
        }

        return user;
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
