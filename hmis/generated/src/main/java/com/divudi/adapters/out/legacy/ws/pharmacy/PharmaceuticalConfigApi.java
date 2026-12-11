package com.divudi.adapters.out.legacy.ws.pharmacy;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.pharmaceutical.CategoryConfigRequestDTO;
import com.divudi.domain.core.data.dto.pharmaceutical.MeasurementUnitRequestDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmaceuticalConfigApiService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonSyntaxException;
import jakarta.inject.Inject;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Path(value = "pharmaceutical_config")
@Component
@RequestScope
public class PharmaceuticalConfigApi {

    public PharmaceuticalConfigApi() {
    }

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    @Inject
    private ApiKeyController apiKeyController;

    @Inject
    private PharmaceuticalConfigApiService configService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    // TODO(body: retention_calls_stubbed_member:searchConfigs)
    // TODO(param_annotation: type: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response searchConfigs(String type) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchConfigs — see lower::lir's module docs");
    }

    // TODO(param_annotation: type: PathParam, not_mapped)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getConfigById(String type, Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Config ID is required", 400);
            }

            Object result = configService.findConfigById(type, id);
            return successResponse(result);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            if (msg != null && msg.contains("Invalid config type")) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: type: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createConfig(String type, String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (requestBody == null || requestBody.trim().isEmpty()) {
                return errorResponse("Request body is required", 400);
            }

            CategoryConfigRequestDTO request;
            try {
                if ("units".equals(type)) {
                    request = gson.fromJson(requestBody, MeasurementUnitRequestDTO.class);
                } else {
                    request = gson.fromJson(requestBody, CategoryConfigRequestDTO.class);
                }
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            Object result = configService.createConfig(type, request, user);
            return successResponse(result);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && (msg.contains("is required") || msg.contains("Invalid"))) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: type: PathParam, not_mapped)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateConfig(String type, Long id, String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Config ID is required", 400);
            }

            if (requestBody == null || requestBody.trim().isEmpty()) {
                return errorResponse("Request body is required", 400);
            }

            CategoryConfigRequestDTO request;
            try {
                if ("units".equals(type)) {
                    request = gson.fromJson(requestBody, MeasurementUnitRequestDTO.class);
                } else {
                    request = gson.fromJson(requestBody, CategoryConfigRequestDTO.class);
                }
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            Object result = configService.updateConfig(type, id, request, user);
            return successResponse(result);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            if (msg != null && (msg.contains("is required") || msg.contains("Invalid"))) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: type: PathParam, not_mapped)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retireConfig(String type, Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Config ID is required", 400);
            }

            String retireComments = uriInfo.getQueryParameters().getFirst("retireComments");
            Object result = configService.retireConfig(type, id, retireComments, user);
            return successResponse(result);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            if (msg != null && msg.contains("already retired")) {
                return errorResponse(msg, 409);
            }
            if (msg != null && msg.contains("Invalid config type")) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: type: PathParam, not_mapped)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response unretireConfig(String type, Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            if (id == null) {
                return errorResponse("Config ID is required", 400);
            }

            Object result = configService.unretireConfig(type, id, user);
            return successResponse(result);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            if (msg != null && msg.contains("not retired")) {
                return errorResponse(msg, 409);
            }
            if (msg != null && msg.contains("Invalid config type")) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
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
