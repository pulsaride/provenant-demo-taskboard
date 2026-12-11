package com.divudi.adapters.out.legacy.ws.common;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.CategoryType;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import jakarta.inject.Inject;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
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

// TODO(constructor_injection: ctor_injection_initialiser_block)
@Path(value = "categories")
@Component
@Scope("request")
// TODO(initializer_block_not_emitted: com.divudi.ws.common.CategoryApi)
public class CategoryApi {

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    @Inject
    private ApiKeyController apiKeyController;

    @Autowired
    @Lazy
    private CategoryFacade categoryFacade;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    private static final Map<CategoryType, Class<? extends Category>> CREATABLE_TYPES = new LinkedHashMap<>();

    @GET
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response list() {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            String typeStr = param("type");
            String query = param("query");
            int limit = intParam("limit", 50, 1, 1000);

            CategoryType type = null;
            if (typeStr != null && !typeStr.trim().isEmpty()) {
                try {
                    type = CategoryType.valueOf(typeStr.trim().toUpperCase());
                } catch (IllegalArgumentException e) {
                    return errorResponse("Invalid type: " + typeStr, 400);
                }
            }

            StringBuilder jpql = new StringBuilder("select c from Category c where c.retired=false");
            Map<String, Object> params = new HashMap<>();
            if (type != null) {
                jpql.append(" and c.categoryType=:type");
                params.put("type", type);
            }
            if (query != null && !query.trim().isEmpty()) {
                jpql.append(" and upper(c.name) like :q");
                params.put("q", "%" + query.trim().toUpperCase() + "%");
            }
            jpql.append(" order by c.name");

            List<Category> rows = categoryFacade.findByJpql(jpql.toString(), params, limit);
            List<Map<String, Object>> payload = new ArrayList<>();
            if (rows != null) {
                for (Category c : rows) {
                    payload.add(toDto(c));
                }
            }
            return successResponse(payload);

        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(body: retention_unresolved_type_name)
    @POST
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response create(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for create — see lower::lir's module docs");
    }

    private Map<String, Object> toDto(Category c) {
        Map<String, Object> row = new LinkedHashMap<>();
        row.put("id", c.getId());
        row.put("name", c.getName());
        row.put("code", c.getCode());
        row.put("description", c.getDescription());
        row.put("categoryType", c.getCategoryType() != null ? c.getCategoryType().name() : null);
        row.put("retired", c.isRetired());
        return row;
    }

    private String supportedTypesCsv() {
        StringBuilder sb = new StringBuilder();
        for (CategoryType t : CREATABLE_TYPES.keySet()) {
            if (sb.length() > 0) {
                sb.append(", ");
            }
            sb.append(t.name());
        }
        return sb.toString();
    }

    private String param(String name) {
        return uriInfo.getQueryParameters().getFirst(name);
    }

    private int intParam(String name, int defaultValue, int min, int max) {
        String v = param(name);
        if (v == null || v.trim().isEmpty()) {
            return defaultValue;
        }
        try {
            int parsed = Integer.parseInt(v.trim());
            return Math.min(Math.max(parsed, min), max);
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }

    private String asString(Object o) {
        if (o == null) {
            return null;
        }
        return o.toString();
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
