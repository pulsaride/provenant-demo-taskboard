package com.divudi.adapters.out.legacy.ws.service;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.service.ItemFeeCreateRequestDTO;
import com.divudi.domain.core.data.dto.service.ItemFeeDTO;
import com.divudi.domain.core.data.dto.service.ItemFeeUpdateRequestDTO;
import com.divudi.domain.core.data.dto.service.ServiceCategoryDTO;
import com.divudi.domain.core.data.dto.service.ServiceCreateRequestDTO;
import com.divudi.domain.core.data.dto.service.ServiceResponseDTO;
import com.divudi.domain.core.data.dto.service.ServiceSearchResultDTO;
import com.divudi.domain.core.data.dto.service.ServiceUpdateRequestDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.service.ServiceApiService;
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
@Path(value = "services")
@Component
@RequestScope
public class ServiceApi {

    public ServiceApi() {
    }

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    @Inject
    private ApiKeyController apiKeyController;

    @Inject
    private ServiceApiService serviceApiService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response searchServices() {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String query = uriInfo.getQueryParameters().getFirst("query");
            String code = uriInfo.getQueryParameters().getFirst("code");
            String serviceType = uriInfo.getQueryParameters().getFirst("serviceType");
            String categoryIdStr = uriInfo.getQueryParameters().getFirst("categoryId");
            String inactiveStr = uriInfo.getQueryParameters().getFirst("inactive");
            String limitStr = uriInfo.getQueryParameters().getFirst("limit");
            String offsetStr = uriInfo.getQueryParameters().getFirst("offset");
            String includeTotalStr = uriInfo.getQueryParameters().getFirst("includeTotal");

            Long categoryId = null;
            if (categoryIdStr != null && !categoryIdStr.trim().isEmpty()) {
                try {
                    categoryId = Long.parseLong(categoryIdStr.trim());
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid categoryId format", 400);
                }
            }

            Boolean inactive = null;
            if (inactiveStr != null && !inactiveStr.trim().isEmpty()) {
                inactive = Boolean.parseBoolean(inactiveStr.trim());
            }

            int limit = 30;
            if (limitStr != null && !limitStr.trim().isEmpty()) {
                try {
                    int parsed = Integer.parseInt(limitStr.trim());
                    limit = Math.min(Math.max(parsed, 1), 100);
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid limit format", 400);
                }
            }

            int offset = 0;
            if (offsetStr != null && !offsetStr.trim().isEmpty()) {
                try {
                    offset = Math.max(Integer.parseInt(offsetStr.trim()), 0);
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid offset format", 400);
                }
            }

            boolean includeTotal = false;
            if (includeTotalStr != null && !includeTotalStr.trim().isEmpty()) {
                String raw = includeTotalStr.trim().toLowerCase();
                if (!"true".equals(raw) && !"false".equals(raw)) {
                    return errorResponse("Invalid includeTotal value. Use true or false.", 400);
                }
                includeTotal = Boolean.parseBoolean(raw);
            }

            List<ServiceSearchResultDTO> results = serviceApiService.searchServices(
                    query, code, serviceType, categoryId, inactive, limit, offset);
            if (!includeTotal) {
                return successResponse(results);
            }

            // limit is echoed because it is clamped to 100: a caller that asked for more
            // must advance by what it actually got, not by what it asked for.
            Map<String, Object> body = successData(results);
            body.put("totalCount", serviceApiService.countServices(
                    query, code, serviceType, categoryId, inactive));
            body.put("offset", offset);
            body.put("limit", limit);
            return Response.status(200).entity(gson.toJson(body)).build();

        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getServiceById(Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            ServiceResponseDTO result = serviceApiService.findServiceById(id);
            return successResponse(result);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(annotation: POST)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createService(String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            ServiceCreateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, ServiceCreateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            ServiceResponseDTO response = serviceApiService.createService(request, user);
            return Response.status(201).entity(gson.toJson(successData(response))).build();

        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateService(Long id, String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            ServiceUpdateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, ServiceUpdateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            ServiceResponseDTO response = serviceApiService.updateService(id, request, user);
            return successResponse(response);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retireService(Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String retireComments = uriInfo.getQueryParameters().getFirst("retireComments");
            ServiceResponseDTO response = serviceApiService.retireService(id, retireComments, user);
            return successResponse(response);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PATCH)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response activateService(Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            ServiceResponseDTO response = serviceApiService.activateService(id, user);
            return successResponse(response);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PATCH)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response deactivateService(Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            ServiceResponseDTO response = serviceApiService.deactivateService(id, user);
            return successResponse(response);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listFees(Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            List<ItemFeeDTO> fees = serviceApiService.listFees(id);
            return successResponse(fees);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response addFee(Long id, String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            ItemFeeCreateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, ItemFeeCreateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            ServiceResponseDTO response = serviceApiService.addFee(id, request, user);
            return Response.status(201).entity(gson.toJson(successData(response))).build();

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(body: retention_calls_stubbed_member:updateFee)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(param_annotation: feeId: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateFee(Long id, Long feeId, String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateFee — see lower::lir's module docs");
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(param_annotation: feeId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response removeFee(Long id, Long feeId) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            ServiceResponseDTO response = serviceApiService.removeFee(id, feeId, user);
            return successResponse(response);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(body: retention_calls_stubbed_member:bulkUpdateMargin)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response bulkUpdateMargin(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateMargin — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:bulkUpdateItemDiscountAllowed)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response bulkUpdateItemDiscountAllowed(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkUpdateItemDiscountAllowed — see lower::lir's module docs");
    }

    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listMarginDisabled() {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String categoryIdStr = uriInfo.getQueryParameters().getFirst("categoryId");
            if (categoryIdStr == null || categoryIdStr.trim().isEmpty()) {
                return errorResponse("categoryId query parameter is required", 400);
            }

            Long categoryId;
            try {
                categoryId = Long.parseLong(categoryIdStr.trim());
            } catch (NumberFormatException e) {
                return errorResponse("Invalid categoryId format", 400);
            }

            List<ItemFeeDTO> fees = serviceApiService.findFeesWithMarginDisabled(categoryId);
            return successResponse(fees);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("required")) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response recalculateTotals(Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            ServiceResponseDTO response = serviceApiService.recalculateTotals(id);
            return successResponse(response);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response searchAllCategories() {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String query = uriInfo.getQueryParameters().getFirst("query");
            String categoryType = uriInfo.getQueryParameters().getFirst("categoryType");
            String limitStr = uriInfo.getQueryParameters().getFirst("limit");

            int limit = 30;
            if (limitStr != null && !limitStr.trim().isEmpty()) {
                try {
                    int parsed = Integer.parseInt(limitStr.trim());
                    limit = Math.min(Math.max(parsed, 1), 100);
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid limit format", 400);
                }
            }

            List<ServiceCategoryDTO> results = serviceApiService.searchCategories(query, categoryType, limit);
            return successResponse(results);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.startsWith("Invalid categoryType")) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response searchCategories() {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String query = uriInfo.getQueryParameters().getFirst("query");
            String limitStr = uriInfo.getQueryParameters().getFirst("limit");

            int limit = 30;
            if (limitStr != null && !limitStr.trim().isEmpty()) {
                try {
                    int parsed = Integer.parseInt(limitStr.trim());
                    limit = Math.min(Math.max(parsed, 1), 100);
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid limit format", 400);
                }
            }

            List<ServiceCategoryDTO> results = serviceApiService.searchServiceCategories(query, limit);
            return successResponse(results);

        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getCategoryById(Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            ServiceCategoryDTO result = serviceApiService.findServiceCategoryById(id);
            return successResponse(result);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createCategory(String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            @SuppressWarnings("unchecked")
            Map<String, String> body;
            try {
                body = gson.fromJson(requestBody, Map.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (body == null) {
                return errorResponse("Request body is required", 400);
            }

            String name = body.get("name");
            String code = body.get("code");
            String description = body.get("description");

            ServiceCategoryDTO response = serviceApiService.createServiceCategory(name, code, description, user);
            return Response.status(201).entity(gson.toJson(successData(response))).build();

        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateCategory(Long id, String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            @SuppressWarnings("unchecked")
            Map<String, String> body;
            try {
                body = gson.fromJson(requestBody, Map.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (body == null) {
                return errorResponse("Request body is required", 400);
            }

            String name = body.get("name");
            String code = body.get("code");
            String description = body.get("description");

            ServiceCategoryDTO response = serviceApiService.updateServiceCategory(id, name, code, description, user);
            return successResponse(response);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retireCategory(Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String retireComments = uriInfo.getQueryParameters().getFirst("retireComments");
            ServiceCategoryDTO response = serviceApiService.retireServiceCategory(id, retireComments, user);
            return successResponse(response);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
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
        return Response.status(200).entity(gson.toJson(successData(data))).build();
    }

    private Map<String, Object> successData(Object data) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "success");
        response.put("code", 200);
        response.put("data", data);
        return response;
    }
}
