package com.divudi.adapters.out.legacy.ws.inward;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.inward.InpatientPackageDto;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.inward.InpatientPackageApiService;
import com.divudi.domain.service.inward.InpatientPackageValidationException;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonSyntaxException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Path(value = "inpatient-packages")
@Component
@RequestScope
public class InpatientPackageApi {

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    private final ApiKeyController apiKeyController;

    private final InpatientPackageApiService inpatientPackageApiService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    public InpatientPackageApi(ApiKeyController apiKeyController, InpatientPackageApiService inpatientPackageApiService) {
        this.apiKeyController = apiKeyController;
        this.inpatientPackageApiService = inpatientPackageApiService;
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

            InpatientPackageDto request;
            try {
                request = gson.fromJson(requestBody, InpatientPackageDto.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }
            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            InpatientPackageDto response = inpatientPackageApiService.createPackage(request, user);
            return successResponse(201, response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(annotation: GET)
    // TODO(annotation: Produces)
    public Response list() {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            Long admissionTypeId = parseLongParam("admissionTypeId");
            Long roomCategoryId = parseLongParam("roomCategoryId");

            List<InpatientPackageDto> results =
                    inpatientPackageApiService.listPackages(admissionTypeId, roomCategoryId);
            return successResponse(results);

        } catch (NumberFormatException e) {
            return errorResponse(e.getMessage(), 400);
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

            InpatientPackageDto response = inpatientPackageApiService.getPackage(id);
            return successResponse(response);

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

            InpatientPackageDto request;
            try {
                request = gson.fromJson(requestBody, InpatientPackageDto.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }
            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            InpatientPackageDto response = inpatientPackageApiService.updatePackage(id, request, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response retire(Long id, String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String retireComments = null;
            if (requestBody != null && !requestBody.trim().isEmpty()) {
                Map<?, ?> body;
                try {
                    body = gson.fromJson(requestBody, Map.class);
                } catch (JsonSyntaxException e) {
                    return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
                }
                if (body != null) {
                    Object rc = body.get("retireComments");
                    if (rc != null && !(rc instanceof String)) {
                        return errorResponse("retireComments must be a string", 400);
                    }
                    retireComments = (String) rc;
                }
            }

            InpatientPackageDto response = inpatientPackageApiService.retirePackage(id, retireComments, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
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

    private Response mapError(Exception e) {
        String msg = e.getMessage();
        if (e instanceof InpatientPackageValidationException) {
            return errorResponse(msg, 400);
        }
        if (msg == null) {
            return errorResponse("An error occurred: Unknown error", 500);
        }
        if (msg.contains("not found")) {
            return errorResponse(msg, 404);
        }
        return errorResponse("An error occurred: " + msg, 500);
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
