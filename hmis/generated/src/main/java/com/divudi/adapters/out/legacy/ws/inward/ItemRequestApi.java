package com.divudi.adapters.out.legacy.ws.inward;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.itemrequest.ItemRequestCreateRequestDTO;
import com.divudi.domain.core.data.dto.itemrequest.ItemRequestResponseDTO;
import com.divudi.domain.core.data.dto.itemrequest.ItemRequestSearchResultDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.inward.ItemRequestApiService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonSyntaxException;
import jakarta.inject.Inject;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Path(value = "itemrequests")
@Component
@RequestScope
public class ItemRequestApi {

    public ItemRequestApi() {
    }

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    @Inject
    private ApiKeyController apiKeyController;

    @Inject
    private ItemRequestApiService itemRequestApiService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    // TODO(annotation: POST)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createItemRequest(String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            ItemRequestCreateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, ItemRequestCreateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            ItemRequestResponseDTO response = itemRequestApiService.submitRequest(request, user);
            return Response.status(201).entity(gson.toJson(successData(response))).build();

        } catch (Exception e) {
            // Note: ItemRequestApiService is a @Stateless EJB — thrown RuntimeExceptions
            // (including IllegalArgumentException) are wrapped by the EJB container and do
            // not reach this catch block as their original type, so validation failures are
            // classified by message content here, matching the existing convention in
            // ServiceApi (com.divudi.ws.service.ServiceApi).
            return errorResponse(e.getMessage(), classifyErrorCode(e.getMessage()));
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getItemRequestById(Long id) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            ItemRequestResponseDTO response = itemRequestApiService.getRequestById(id);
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
    // TODO(annotation: Produces)
    public Response listItemRequests() {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String targetDepartmentIdStr = uriInfo.getQueryParameters().getFirst("targetDepartmentId");
            String status = uriInfo.getQueryParameters().getFirst("status");
            String fromDateStr = uriInfo.getQueryParameters().getFirst("fromDate");
            String toDateStr = uriInfo.getQueryParameters().getFirst("toDate");
            String limitStr = uriInfo.getQueryParameters().getFirst("limit");

            Long targetDepartmentId = null;
            if (targetDepartmentIdStr != null && !targetDepartmentIdStr.trim().isEmpty()) {
                try {
                    targetDepartmentId = Long.parseLong(targetDepartmentIdStr.trim());
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid targetDepartmentId format", 400);
                }
            }

            SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
            Date fromDate = null;
            Date toDate = null;
            try {
                if (fromDateStr != null && !fromDateStr.trim().isEmpty()) {
                    fromDate = sdf.parse(fromDateStr.trim());
                }
                if (toDateStr != null && !toDateStr.trim().isEmpty()) {
                    toDate = sdf.parse(toDateStr.trim());
                }
            } catch (ParseException e) {
                return errorResponse("Invalid date format, expected yyyy-MM-dd", 400);
            }

            Integer limit = null;
            if (limitStr != null && !limitStr.trim().isEmpty()) {
                try {
                    limit = Integer.parseInt(limitStr.trim());
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid limit format", 400);
                }
            }

            List<ItemRequestSearchResultDTO> results = itemRequestApiService.listRequests(
                    targetDepartmentId, status, fromDate, toDate, limit);
            return successResponse(results);

        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response cancelItemRequest(Long id, String requestBody) {
        try {
            String key = requestContext.getHeader("Finance");
            WebUser user = validateApiKey(key);
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String reason = null;
            if (requestBody != null && !requestBody.trim().isEmpty()) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, String> body = gson.fromJson(requestBody, Map.class);
                    if (body != null) {
                        reason = body.get("reason");
                    }
                } catch (JsonSyntaxException e) {
                    return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
                }
            }

            ItemRequestResponseDTO response = itemRequestApiService.cancelRequest(id, reason, user);
            return successResponse(response);

        } catch (Exception e) {
            // See createItemRequest() note: exception type does not survive the EJB
            // boundary, so classify by message content instead.
            return errorResponse(e.getMessage(), classifyErrorCode(e.getMessage()));
        }
    }

    private int classifyErrorCode(String message) {
        if (message == null) {
            return 500;
        }
        if (message.contains("not found")) {
            return 404;
        }
        if (message.contains("already") && (((message.contains("cannot") || message.contains("cannot approve")) || message.contains("cannot reject")) || message.contains("cannot cancel"))) {
            return 409;
        }
        if ((((((message.contains("required") || message.contains("must be")) || message.contains("Invalid")) || message.contains("No active BHT")) || message.contains("Insufficient stock")) || message.contains("discharged")) || message.contains("settled")) {
            return 400;
        }
        return 500;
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
