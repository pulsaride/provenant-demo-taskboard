package com.divudi.adapters.out.legacy.ws.inward;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.timeditem.TimedItemCreateRequestDTO;
import com.divudi.domain.core.data.dto.timeditem.TimedItemFeeBulkRequestDTO;
import com.divudi.domain.core.data.dto.timeditem.TimedItemFeeCreateRequestDTO;
import com.divudi.domain.core.data.dto.timeditem.TimedItemFeeDTO;
import com.divudi.domain.core.data.dto.timeditem.TimedItemFeeUpdateRequestDTO;
import com.divudi.domain.core.data.dto.timeditem.TimedItemResponseDTO;
import com.divudi.domain.core.data.dto.timeditem.TimedItemSearchPageDTO;
import com.divudi.domain.core.data.dto.timeditem.TimedItemUpdateRequestDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.inward.TimedItemCategory;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.service.inward.TimedItemApiService;
import com.divudi.domain.service.inward.TimedItemFeeRuleException;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonSyntaxException;
import jakarta.inject.Inject;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Path(value = "timed-items")
@Component
@RequestScope
public class TimedItemApi {

    public TimedItemApi() {
    }

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    @Inject
    private ApiKeyController apiKeyController;

    @Inject
    private TimedItemApiService timedItemApiService;

    @Autowired
    @Lazy
    private CategoryFacade categoryFacade;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response searchTimedItems() {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String query = uriInfo.getQueryParameters().getFirst("query");
            String departmentType = uriInfo.getQueryParameters().getFirst("departmentType");
            String inwardChargeType = uriInfo.getQueryParameters().getFirst("inwardChargeType");
            String inactiveStr = uriInfo.getQueryParameters().getFirst("inactive");
            String limitStr = uriInfo.getQueryParameters().getFirst("limit");
            String offsetStr = uriInfo.getQueryParameters().getFirst("offset");

            Boolean inactive = null;
            if (inactiveStr != null && !inactiveStr.trim().isEmpty()) {
                String raw = inactiveStr.trim().toLowerCase();
                if (!"true".equals(raw) && !"false".equals(raw)) {
                    return errorResponse("Invalid inactive value. Use true or false.", 400);
                }
                inactive = Boolean.parseBoolean(raw);
            }

            Boolean includeRetired = parseBooleanParam("includeRetired");
            if (includeRetired == null) {
                return errorResponse("Invalid includeRetired value. Use true or false.", 400);
            }

            Long categoryId;
            Long departmentId;
            Long institutionId;
            try {
                categoryId = parseLongParam("categoryId");
                departmentId = parseLongParam("departmentId");
                institutionId = parseLongParam("institutionId");
            } catch (NumberFormatException e) {
                return errorResponse(e.getMessage(), 400);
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

            TimedItemSearchPageDTO results = timedItemApiService.searchTimedItems(
                    query, departmentType, inactive, categoryId, inwardChargeType,
                    departmentId, institutionId, includeRetired, limit, offset);
            return successResponse(results);

        } catch (Exception e) {
            String msg = e.getMessage();
            if (msg != null && msg.contains("Invalid")) {
                return errorResponse(msg, 400);
            }
            return errorResponse("An error occurred: " + msg, 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getTimedItemById(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            Boolean includeRetired = parseBooleanParam("includeRetired");
            if (includeRetired == null) {
                return errorResponse("Invalid includeRetired value. Use true or false.", 400);
            }

            TimedItemResponseDTO result = timedItemApiService.findTimedItemById(id, includeRetired);
            return successResponse(result);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(annotation: POST)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createTimedItem(String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            TimedItemCreateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, TimedItemCreateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            TimedItemResponseDTO response = timedItemApiService.createTimedItem(request, user);
            return successResponse(201, response);

        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateTimedItem(Long id, String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            TimedItemUpdateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, TimedItemUpdateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            TimedItemResponseDTO response = timedItemApiService.updateTimedItem(id, request, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retireTimedItem(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String retireComments = uriInfo.getQueryParameters().getFirst("retireComments");
            TimedItemResponseDTO response = timedItemApiService.retireTimedItem(id, retireComments, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PATCH)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response restoreTimedItem(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            TimedItemResponseDTO response = timedItemApiService.restoreTimedItem(id, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PATCH)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response activateTimedItem(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            TimedItemResponseDTO response = timedItemApiService.activateTimedItem(id, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: PATCH)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response deactivateTimedItem(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            TimedItemResponseDTO response = timedItemApiService.deactivateTimedItem(id, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listFees(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            Boolean includeRetired = parseBooleanParam("includeRetired");
            if (includeRetired == null) {
                return errorResponse("Invalid includeRetired value. Use true or false.", 400);
            }

            List<TimedItemFeeDTO> fees = timedItemApiService.listFees(id, includeRetired);
            return successResponse(fees);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response addFee(Long id, String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            TimedItemFeeCreateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, TimedItemFeeCreateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            TimedItemResponseDTO response = timedItemApiService.addFee(id, request, user);
            return successResponse(201, response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(param_annotation: feeId: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateFee(Long id, Long feeId, String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            TimedItemFeeUpdateRequestDTO request;
            try {
                request = gson.fromJson(requestBody, TimedItemFeeUpdateRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            TimedItemResponseDTO response = timedItemApiService.updateFee(id, feeId, request, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(param_annotation: feeId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response removeFee(Long id, Long feeId) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            TimedItemResponseDTO response = timedItemApiService.removeFee(id, feeId, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(param_annotation: feeId: PathParam, not_mapped)
    // TODO(annotation: PATCH)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response restoreFee(Long id, Long feeId) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            TimedItemResponseDTO response = timedItemApiService.restoreFee(id, feeId, user);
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
    public Response replaceFees(Long id, String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            TimedItemFeeBulkRequestDTO request;
            try {
                request = gson.fromJson(requestBody, TimedItemFeeBulkRequestDTO.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }

            if (request == null) {
                return errorResponse("Request body is required", 400);
            }

            TimedItemResponseDTO response = timedItemApiService.replaceFees(id, request, user);
            return successResponse(response);

        } catch (Exception e) {
            return mapError(e);
        }
    }

    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listCategories() {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }
            String query = uriInfo.getQueryParameters().getFirst("query");
            String limitStr = uriInfo.getQueryParameters().getFirst("limit");
            int limit = 50;
            if (limitStr != null && !limitStr.trim().isEmpty()) {
                try {
                    limit = Math.min(Math.max(Integer.parseInt(limitStr.trim()), 1), 500);
                } catch (NumberFormatException e) {
                    return errorResponse("Invalid limit format", 400);
                }
            }
            StringBuilder jpql = new StringBuilder(
                    "select c from TimedItemCategory c where c.retired = false");
            Map<String, Object> params = new HashMap<>();
            if (query != null && !query.trim().isEmpty()) {
                jpql.append(" and upper(c.name) like :q");
                params.put("q", "%" + query.trim().toUpperCase() + "%");
            }
            jpql.append(" order by c.name");
            List<Category> cats = categoryFacade.findByJpql(jpql.toString(), params, limit);
            List<Map<String, Object>> payload = new ArrayList<>();
            if (cats != null) {
                for (Category c : cats) {
                    payload.add(toCategoryDto(c));
                }
            }
            return successResponse(payload);
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getCategory(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }
            Category c = categoryFacade.find(id);
            if (c == null || c.isRetired() || !(c instanceof TimedItemCategory)) {
                return errorResponse("Timed item category not found: " + id, 404);
            }
            return successResponse(toCategoryDto(c));
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createCategory(String requestBody) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }
            Map<?, ?> body;
            try {
                body = gson.fromJson(requestBody, Map.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }
            if (body == null) {
                return errorResponse("Request body is required", 400);
            }
            Object nameObj = body.get("name");
            if (nameObj == null || nameObj.toString().trim().isEmpty()) {
                return errorResponse("name is required", 400);
            }
            String name = nameObj.toString().trim();
            String code = body.get("code") != null ? body.get("code").toString().trim() : null;

            Map<String, Object> dupParams = new HashMap<>();
            dupParams.put("name", name.toUpperCase());
            List<Category> existing = categoryFacade.findByJpql(
                    "select c from TimedItemCategory c where upper(c.name) = :name and c.retired = false",
                    dupParams, 1);
            if (existing != null && !existing.isEmpty()) {
                Map<String, Object> conflict = new LinkedHashMap<>();
                conflict.put("status", "already_exists");
                conflict.put("id", existing.get(0).getId());
                conflict.put("name", existing.get(0).getName());
                return Response.status(409).entity(gson.toJson(conflict)).build();
            }

            TimedItemCategory cat = new TimedItemCategory();
            cat.setName(name);
            if (code != null && !code.isEmpty()) {
                cat.setCode(code);
            }
            cat.setCreatedAt(new Date());
            cat.setCreater(user);
            categoryFacade.create(cat);
            return successResponse(201, toCategoryDto(cat));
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
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }
            Category c = categoryFacade.find(id);
            if (c == null || c.isRetired() || !(c instanceof TimedItemCategory)) {
                return errorResponse("Timed item category not found: " + id, 404);
            }
            Map<?, ?> body;
            try {
                body = gson.fromJson(requestBody, Map.class);
            } catch (JsonSyntaxException e) {
                return errorResponse("Invalid JSON format: " + e.getMessage(), 400);
            }
            if (body == null) {
                return errorResponse("Request body is required", 400);
            }
            if (body.containsKey("name")) {
                Object nameObj = body.get("name");
                if (nameObj == null || nameObj.toString().trim().isEmpty()) {
                    return errorResponse("name cannot be empty", 400);
                }
                c.setName(nameObj.toString().trim());
            }
            if (body.containsKey("code")) {
                Object codeObj = body.get("code");
                c.setCode(codeObj != null ? codeObj.toString().trim() : null);
            }
            categoryFacade.edit(c);
            return successResponse(toCategoryDto(c));
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response retireCategory(Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }
            Category c = categoryFacade.find(id);
            if (c == null || !(c instanceof TimedItemCategory)) {
                return errorResponse("Timed item category not found: " + id, 404);
            }
            if (c.isRetired()) {
                return errorResponse("Timed item category is already retired: " + id, 400);
            }
            c.setRetired(true);
            c.setRetiredAt(new Date());
            c.setRetirer(user);
            String retireComments = uriInfo.getQueryParameters().getFirst("retireComments");
            if (retireComments != null && !retireComments.trim().isEmpty()) {
                c.setRetireComments(retireComments.trim());
            }
            categoryFacade.edit(c);
            Map<String, Object> resp = new LinkedHashMap<>();
            resp.put("id", c.getId());
            resp.put("retired", true);
            return successResponse(resp);
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    private Map<String, Object> toCategoryDto(Category c) {
        Map<String, Object> dto = new LinkedHashMap<>();
        dto.put("id", c.getId());
        dto.put("name", c.getName());
        dto.put("code", c.getCode());
        dto.put("retired", c.isRetired());
        return dto;
    }

    private Response mapError(Exception e) {
        String msg = e.getMessage();
        // A broken rule is always the caller's payload, never a server fault — checked by
        // type so the status does not depend on how the message happens to be worded.
        if (e instanceof TimedItemFeeRuleException) {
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
        if (msg.contains("is not retired") || msg.contains("is already retired")) {
            return errorResponse(msg, 409);
        }
        if (msg.contains("Invalid") || msg.contains("required") || msg.contains("does not belong")
                || msg.contains("must be") || msg.contains("Slot Order") || msg.contains("Duration must")) {
            return errorResponse(msg, 400);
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

    private Map<String, Object> successData(Object data) {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "success");
        response.put("code", 200);
        response.put("data", data);
        return response;
    }
}
