package com.divudi.adapters.out.legacy.ws.pricing;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.pricing.CollectingCentreFeeCreateRequestDTO;
import com.divudi.domain.core.data.dto.pricing.CollectingCentreFeeDTO;
import com.divudi.domain.core.data.dto.service.ItemFeeUpdateRequestDTO;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.pricing.CollectingCentreFeesApiService;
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

@Path(value = "pricing/collecting_centre_fees")
@Component
@RequestScope
public class CollectingCentreFeesApi {

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    private final ApiKeyController apiKeyController;

    private final CollectingCentreFeesApiService feesApiService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    public CollectingCentreFeesApi(ApiKeyController apiKeyController, CollectingCentreFeesApiService feesApiService) {
        this.apiKeyController = apiKeyController;
        this.feesApiService = feesApiService;
    }

    // TODO(annotation: GET)
    // TODO(annotation: Produces)
    public Response listFees() {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String institutionIdStr = uriInfo.getQueryParameters().getFirst("institutionId");
            String query = uriInfo.getQueryParameters().getFirst("query");
            String limitStr = uriInfo.getQueryParameters().getFirst("limit");

            if (institutionIdStr == null || institutionIdStr.trim().isEmpty()) {
                return errorResponse("institutionId parameter is required", 400);
            }

            Long institutionId;
            try {
                institutionId = Long.parseLong(institutionIdStr.trim());
            } catch (NumberFormatException e) {
                return errorResponse("Invalid institutionId format", 400);
            }

            int limit = 100;
            if (limitStr != null && !limitStr.trim().isEmpty()) {
                try {
                    int parsed = Integer.parseInt(limitStr.trim());
                    limit = Math.min(Math.max(parsed, 1), 500);
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid limit format", 400);
                }
            }

            List<CollectingCentreFeeDTO> fees = feesApiService.listFeesForCollectingCentre(
                    institutionId, query, limit);
            return successResponse(fees);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            if (msg != null && msg.contains("not a collecting centre")) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(annotation: POST)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response addFee(String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            CollectingCentreFeeCreateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, CollectingCentreFeeCreateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            CollectingCentreFeeDTO result = feesApiService.addFee(request, user);
            return Response.status(201).entity(gson.toJson(successData(result))).build();

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            if (msg != null && (msg.contains("required") || msg.contains("Invalid") || msg.contains("is not a collecting centre fee") || msg.contains("is retired"))) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: feeId: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateFee(Long feeId, String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            ItemFeeUpdateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, ItemFeeUpdateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            CollectingCentreFeeDTO result = feesApiService.updateFee(feeId, request, user);
            return successResponse(result);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            if (msg != null && msg.contains("already retired")) {
                return errorResponse(msg, 409);
            }
            if (msg != null && (msg.contains("required") || msg.contains("Invalid") || msg.contains("is not a collecting centre fee"))) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(param_annotation: feeId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retireFee(Long feeId) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String retireComments = uriInfo.getQueryParameters().getFirst("retireComments");
            CollectingCentreFeeDTO result = feesApiService.retireFee(feeId, retireComments, user);
            return successResponse(result);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            if (msg != null && msg.contains("already retired")) {
                return errorResponse(msg, 409);
            }
            if (msg != null && (msg.contains("required") || msg.contains("Invalid") || msg.contains("is not a collecting centre fee"))) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(annotation: DELETE)
    // TODO(annotation: Produces)
    public Response retireAllFees() {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String institutionIdStr = uriInfo.getQueryParameters().getFirst("institutionId");
            String retireComments = uriInfo.getQueryParameters().getFirst("retireComments");

            if (institutionIdStr == null || institutionIdStr.trim().isEmpty()) {
                return errorResponse("institutionId parameter is required", 400);
            }

            Long institutionId;
            try {
                institutionId = Long.parseLong(institutionIdStr.trim());
            } catch (NumberFormatException e) {
                return errorResponse("Invalid institutionId format", 400);
            }

            int count = feesApiService.retireAllFeesForCollectingCentre(institutionId, retireComments, user);
            Map<String, Object> result = new HashMap<>();
            result.put("retiredCount", count);
            result.put("institutionId", institutionId);
            return successResponse(result);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            if (msg != null && msg.contains("not a collecting centre")) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response recalculate() {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String institutionIdStr = uriInfo.getQueryParameters().getFirst("institutionId");

            if (institutionIdStr == null || institutionIdStr.trim().isEmpty()) {
                return errorResponse("institutionId parameter is required", 400);
            }

            Long institutionId;
            try {
                institutionId = Long.parseLong(institutionIdStr.trim());
            } catch (NumberFormatException e) {
                return errorResponse("Invalid institutionId format", 400);
            }

            int count = feesApiService.recalculateItemTotalsForCollectingCentre(institutionId);
            Map<String, Object> result = new HashMap<>();
            result.put("itemsRecalculated", count);
            result.put("institutionId", institutionId);
            return successResponse(result);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("not found")) {
                return errorResponse(msg, 404);
            }
            if (msg != null && msg.contains("not a collecting centre")) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + (msg != null ? msg : "Unknown error"), 500);
        }
    }

    private WebUser validateApiKey(String key) {
        if (key == null || key.trim().isEmpty()) {
            return null;
        }
        com.divudi.core.entity.ApiKey apiKey = apiKeyController.findApiKey(key);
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
