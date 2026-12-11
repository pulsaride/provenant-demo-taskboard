package com.divudi.adapters.out.legacy.ws.investigation;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.investigation.InvestigationComponentDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.investigation.InvestigationComponentApiService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Path(value = "investigations/{investigationId}/components")
@Component
@RequestScope
public class InvestigationComponentApi {

    @Context
    private HttpServletRequest requestContext;

    private final ApiKeyController apiKeyController;

    private final InvestigationComponentApiService componentService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    public InvestigationComponentApi(ApiKeyController apiKeyController, InvestigationComponentApiService componentService) {
        this.apiKeyController = apiKeyController;
        this.componentService = componentService;
    }

    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Produces)
    public Response listComponents(Long investigationId) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            return successResponse(componentService.listComponents(investigationId));
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createComponent(Long investigationId, String body) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            InvestigationComponentDTO req = gson.fromJson(body, InvestigationComponentDTO.class);
            InvestigationComponentDTO dto = componentService.createComponent(investigationId, req, user);
            return Response.status(201).entity(gson.toJson(successData(dto, 201))).build();
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: componentId: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateComponent(Long investigationId, Long componentId, String body) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            InvestigationComponentDTO req = gson.fromJson(body, InvestigationComponentDTO.class);
            return successResponse(componentService.updateComponent(investigationId, componentId, req, user));
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: componentId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response deleteComponent(Long investigationId, Long componentId) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            return successResponse(componentService.deleteComponent(investigationId, componentId, user));
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    private WebUser validateApiKey(String key) {
        if (key == null || key.trim().isEmpty()) {
            return null;
        }
        ApiKey apiKey = apiKeyController.findApiKey(key);
        if (apiKey == null || apiKey.isRetired()) {
            return null;
        }
        WebUser user = apiKey.getWebUser();
        if (user == null || user.isRetired() || !user.isActivated()) {
            return null;
        }
        Date expiry = apiKey.getDateOfExpiary();
        if (expiry == null || expiry.before(new Date())) {
            return null;
        }
        return user;
    }

    private Response successResponse(Object data) {
        return Response.ok(gson.toJson(successData(data))).build();
    }

    private Response errorResponse(String message, int statusCode) {
        return Response.status(statusCode).entity(gson.toJson(errorData(message, statusCode))).build();
    }

    private Map<String, Object> successData(Object data) {
        return successData(data, 200);
    }

    private Map<String, Object> successData(Object data, int statusCode) {
        Map<String, Object> map = new HashMap<>();
        map.put("status", "success");
        map.put("code", statusCode);
        map.put("timestamp", new Date());
        map.put("data", data);
        return map;
    }

    private Map<String, Object> errorData(String message, int statusCode) {
        Map<String, Object> map = new HashMap<>();
        map.put("status", "error");
        map.put("code", statusCode);
        map.put("message", message);
        map.put("timestamp", new Date());
        map.put("data", Collections.emptyMap());
        return map;
    }
}
