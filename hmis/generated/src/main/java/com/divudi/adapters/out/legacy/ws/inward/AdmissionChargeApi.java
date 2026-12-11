package com.divudi.adapters.out.legacy.ws.inward;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.admissioncharge.AdmissionChargeItemCreateRequestDTO;
import com.divudi.domain.core.data.dto.admissioncharge.AdmissionChargeItemDTO;
import com.divudi.domain.core.data.dto.admissioncharge.AdmissionChargeItemPageDTO;
import com.divudi.domain.core.data.dto.admissioncharge.AdmissionChargeItemUpdateRequestDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.inward.AdmissionChargeApiService;
import com.divudi.domain.service.inward.AdmissionChargeValidationException;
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
import java.util.Map;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Path(value = "admission-charges")
@Component
@RequestScope
public class AdmissionChargeApi {

    public AdmissionChargeApi() {
    }

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    @Inject
    private ApiKeyController apiKeyController;

    @Inject
    private AdmissionChargeApiService admissionChargeApiService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response search() {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            Long itemId;
            Long admissionTypeId;
            try {
                itemId = parseLongParam("itemId");
                admissionTypeId = parseLongParam("admissionTypeId");
            } catch (NumberFormatException e) {
                return errorResponse(e.getMessage(), 400);
            }
            String paymentMethod = uriInfo.getQueryParameters().getFirst("paymentMethod");

            Boolean includeRetired = parseBooleanParam("includeRetired");
            if (includeRetired == null) {
                return errorResponse("Invalid includeRetired value. Use true or false.", 400);
            }

            int limit = 30;
            String limitStr = uriInfo.getQueryParameters().getFirst("limit");
            if (limitStr != null && !limitStr.trim().isEmpty()) {
                try {
                    limit = Math.min(Math.max(Integer.parseInt(limitStr.trim()), 1), 100);
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid limit format", 400);
                }
            }

            int offset = 0;
            String offsetStr = uriInfo.getQueryParameters().getFirst("offset");
            if (offsetStr != null && !offsetStr.trim().isEmpty()) {
                try {
                    offset = Math.max(Integer.parseInt(offsetStr.trim()), 0);
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid offset format", 400);
                }
            }

            AdmissionChargeItemPageDTO result = admissionChargeApiService.search(
                    itemId, admissionTypeId, paymentMethod, includeRetired, limit, offset);
            return successResponse(result);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getById(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            Boolean includeRetired = parseBooleanParam("includeRetired");
            if (includeRetired == null) {
                return errorResponse("Invalid includeRetired value. Use true or false.", 400);
            }

            AdmissionChargeItemDTO result = admissionChargeApiService.findById(id, includeRetired);
            return successResponse(result);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(annotation: POST)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response create(String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            AdmissionChargeItemCreateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, AdmissionChargeItemCreateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }
            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            AdmissionChargeItemDTO response = admissionChargeApiService.create(request, user);
            return successResponse(201, response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response update(Long id, String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            AdmissionChargeItemUpdateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, AdmissionChargeItemUpdateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }
            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            AdmissionChargeItemDTO response = admissionChargeApiService.update(id, request, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retire(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String retireComments = uriInfo.getQueryParameters().getFirst("retireComments");
            AdmissionChargeItemDTO response = admissionChargeApiService.retire(id, retireComments, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PATCH)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response restore(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            AdmissionChargeItemDTO response = admissionChargeApiService.restore(id, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    private Response mapError(Exception e) {
        String msg = e.getMessage();
        if (e instanceof AdmissionChargeValidationException) {
            return errorResponse(msg, 400);
        }
        if (msg == null) {
            return errorResponse("An error occurred: Unknown error", 500);
        }
        if (msg.contains("not found")) {
            return errorResponse(msg, 404);
        }
        if (msg.contains("is retired")) {
            return errorResponse(msg + " — use ?includeRetired=true to read it, "
                    + "or PATCH the restore endpoint to bring it back.", 404);
        }
        if (msg.contains("is not retired")) {
            return errorResponse(msg, 409);
        }
        return errorResponse("An error occurred: " + msg, 500);
    }

    private Boolean parseBooleanParam(String name) {
        String raw = uriInfo.getQueryParameters().getFirst(name);
        if ((raw == null) || raw.trim().isEmpty()) {
            return Boolean.FALSE;
        }
        String v = raw.trim().toLowerCase();
        if ("true".equals(v)) {
            return Boolean.TRUE;
        }
        if ("false".equals(v)) {
            return Boolean.FALSE;
        }
        return null;
    }

    private Long parseLongParam(String name) {
        String raw = uriInfo.getQueryParameters().getFirst(name);
        if (raw == null || raw.trim().isEmpty()) {
            return null;
        }
        try {
            return Long.parseLong(raw.trim());
        } catch (NumberFormatException e) {
            throw new NumberFormatException("Invalid " + name + " format");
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
        if (user == null || user.isRetired() || !user.isActivated()) {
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
        return successResponse(200, data);
    }

    private Response successResponse(int status, Object data) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "success");
        response.put("code", status);
        response.put("data", data);
        return Response.status(status).entity(gson.toJson(response)).build();
    }
}
