package com.divudi.adapters.out.legacy.ws.inward;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PriceMatrix;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.InwardPriceAdjustment;
import com.divudi.core.entity.inward.RoomCategory;
import com.divudi.adapters.out.legacy.core.facade.AdmissionTypeFacade;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.PriceMatrixFacade;
import com.divudi.adapters.out.legacy.core.facade.RoomCategoryFacade;
import com.divudi.adapters.out.legacy.service.AuditService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonSyntaxException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.DELETE;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Path(value = "price-matrix/inward")
@Component
@Scope("request")
public class PriceMatrixInwardApi {

    private static final Logger LOGGER = Logger.getLogger(PriceMatrixInwardApi.class.getName());

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    private final ApiKeyController apiKeyController;

    @Autowired
    @Lazy
    private PriceMatrixFacade priceMatrixFacade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private CategoryFacade categoryFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    private AdmissionTypeFacade admissionTypeFacade;

    @Autowired
    @Lazy
    private RoomCategoryFacade roomCategoryFacade;

    @Autowired
    @Lazy
    private AuditService auditService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    private static final int BULK_RETIRE_MAX = 2000;

    public PriceMatrixInwardApi(ApiKeyController apiKeyController) {
        this.apiKeyController = apiKeyController;
    }

    @GET
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response list() {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }

            Long departmentId    = longParam("departmentId");
            Long categoryId      = longParam("categoryId");
            Long roomCategoryId  = longParam("roomCategoryId");
            String paymentMethodStr = param("paymentMethod");
            int limit = intParam("limit", 50, 1, 1000);

            PaymentMethod paymentMethod = null;
            if (paymentMethodStr != null && !paymentMethodStr.trim().isEmpty()) {
                try {
                    paymentMethod = PaymentMethod.valueOf(paymentMethodStr.trim());
                } catch (IllegalArgumentException e) {
                    return errorResponse("Invalid paymentMethod: " + paymentMethodStr, 400);
                }
            }

            StringBuilder jpql = new StringBuilder(
                    "select a from InwardPriceAdjustment a where a.retired = false");
            Map<String, Object> params = new HashMap<>();

            if (departmentId != null) {
                jpql.append(" and a.department.id = :did");
                params.put("did", departmentId);
            }
            if (categoryId != null) {
                jpql.append(" and a.category.id = :cid");
                params.put("cid", categoryId);
            }
            if (roomCategoryId != null) {
                jpql.append(" and a.roomCategory.id = :rcid");
                params.put("rcid", roomCategoryId);
            }
            if (paymentMethod != null) {
                jpql.append(" and a.paymentMethod = :pm");
                params.put("pm", paymentMethod);
            }

            jpql.append(" order by a.department.name, a.category.name, a.fromPrice");

            List<PriceMatrix> rows = priceMatrixFacade.findByJpql(jpql.toString(), params, limit);
            List<Map<String, Object>> payload = new ArrayList<>();
            if (rows != null) {
                for (PriceMatrix pm : rows) {
                    payload.add(toDto(pm));
                }
            }
            return successResponse(payload);

        } catch (IllegalArgumentException e) {
            return errorResponse(e.getMessage(), 400);
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    @GET
    @Path(value = "/{id}")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response getById(@PathParam(value = "id") Long id) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }
            PriceMatrix pm = priceMatrixFacade.find(id);
            if (pm == null || pm.isRetired() || !(pm instanceof InwardPriceAdjustment)) {
                return errorResponse("Price adjustment entry not found: " + id, 404);
            }
            return successResponse(toDto(pm));
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    @POST
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response create(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for create — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    @PUT
    @Path(value = "/{id}")
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response update(@PathParam(value = "id") Long id, String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for update — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    @DELETE
    @Path(value = "/{id}")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response retire(@PathParam(value = "id") Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retire — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:executeBulkRetireByIds)
    @POST
    @Path(value = "/bulk-retire")
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response bulkRetire(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for bulkRetire — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:logAudit)
    private Response executeBulkRetireByIds(List<Long> ids, String retireComments, WebUser user) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeBulkRetireByIds — see lower::lir's module docs");
    }

    private List<Long> asLongList(Object o) {
        if (!(o instanceof List)) {
            return null;
        }
        List<Long> result = new ArrayList<>();
        for (Object item : (List<?>) o) {
            result.add(asLong(item));
        }
        return result;
    }

    private Map<String, Object> toDto(PriceMatrix pm) {
        Map<String, Object> row = new LinkedHashMap<>();
        row.put("id", pm.getId());

        if (pm.getDepartment() != null) {
            row.put("departmentId", pm.getDepartment().getId());
            row.put("departmentName", pm.getDepartment().getName());
        } else {
            row.put("departmentId", null);
            row.put("departmentName", null);
        }

        if (pm.getCategory() != null) {
            row.put("categoryId", pm.getCategory().getId());
            row.put("categoryName", pm.getCategory().getName());
        } else {
            row.put("categoryId", null);
            row.put("categoryName", null);
        }

        row.put("paymentMethod", pm.getPaymentMethod() != null ? pm.getPaymentMethod().name() : null);
        row.put("margin", pm.getMargin());
        row.put("discountPercent", pm.getDiscountPercent());
        row.put("fromPrice", pm.getFromPrice());
        row.put("toPrice", pm.getToPrice());

        if (pm.getAdmissionType() != null) {
            row.put("admissionTypeId", pm.getAdmissionType().getId());
            row.put("admissionTypeName", pm.getAdmissionType().getName());
        } else {
            row.put("admissionTypeId", null);
            row.put("admissionTypeName", null);
        }

        if (pm.getCreditCompany() != null) {
            row.put("creditCompanyId", pm.getCreditCompany().getId());
            row.put("creditCompanyName", pm.getCreditCompany().getName());
        } else {
            row.put("creditCompanyId", null);
            row.put("creditCompanyName", null);
        }

        if (pm.getRoomCategory() != null) {
            row.put("roomCategoryId", pm.getRoomCategory().getId());
            row.put("roomCategoryName", pm.getRoomCategory().getName());
        } else {
            row.put("roomCategoryId", null);
            row.put("roomCategoryName", null);
        }

        row.put("retired", pm.isRetired());
        if (pm.getCreatedAt() != null) {
            row.put("createdAt", pm.getCreatedAt().toInstant()
                    .atZone(ZoneId.systemDefault())
                    .toLocalDateTime()
                    .format(DATE_FORMATTER));
        } else {
            row.put("createdAt", null);
        }
        return row;
    }

    private InwardPriceAdjustment findDuplicate(Department department, Category category, PaymentMethod paymentMethod, Double fromPrice, Double toPrice, Institution creditCompany, AdmissionType admissionType, Category roomCategory) {
        StringBuilder jpql = new StringBuilder(
                "select a from InwardPriceAdjustment a where a.retired = false");
        Map<String, Object> params = new HashMap<>();

        if (department == null) {
            jpql.append(" and a.department is null");
        } else {
            jpql.append(" and a.department = :dep");
            params.put("dep", department);
        }
        if (category == null) {
            jpql.append(" and a.category is null");
        } else {
            jpql.append(" and a.category = :cat");
            params.put("cat", category);
        }
        if (paymentMethod == null) {
            jpql.append(" and a.paymentMethod is null");
        } else {
            jpql.append(" and a.paymentMethod = :pm");
            params.put("pm", paymentMethod);
        }
        if (fromPrice != null) {
            jpql.append(" and a.fromPrice = :fp");
            params.put("fp", fromPrice);
        }
        if (toPrice != null) {
            jpql.append(" and a.toPrice = :tp");
            params.put("tp", toPrice);
        }
        if (creditCompany == null) {
            jpql.append(" and a.creditCompany is null");
        } else {
            jpql.append(" and a.creditCompany = :cc");
            params.put("cc", creditCompany);
        }
        if (admissionType == null) {
            jpql.append(" and a.admissionType is null");
        } else {
            jpql.append(" and a.admissionType = :at");
            params.put("at", admissionType);
        }
        if (roomCategory == null) {
            jpql.append(" and a.roomCategory is null");
        } else {
            jpql.append(" and a.roomCategory = :rc");
            params.put("rc", roomCategory);
        }

        @SuppressWarnings("unchecked")
        List<InwardPriceAdjustment> list = (List<InwardPriceAdjustment>) (List<?>)
                priceMatrixFacade.findByJpql(jpql.toString(), params, 1);
        if (list == null || list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }

    private String param(String name) {
        return uriInfo.getQueryParameters().getFirst(name);
    }

    private Long longParam(String name) {
        String v = param(name);
        if (v == null || v.trim().isEmpty()) return null;
        try {
            return Long.parseLong(v.trim());
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("Invalid numeric value for '" + name + "': '" + v + "'");
        }
    }

    private int intParam(String name, int defaultValue, int min, int max) {
        String v = param(name);
        if (v == null || v.trim().isEmpty()) return defaultValue;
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

    private Long asLong(Object o) {
        if (o == null) return null;
        if (o instanceof Number) return ((Number) o).longValue();
        String s = o.toString().trim();
        if (s.isEmpty()) return null;
        try {
            if (s.endsWith(".0")) s = s.substring(0, s.length() - 2);
            return Long.parseLong(s);
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("Invalid numeric id: '" + o + "'");
        }
    }

    private Double asDouble(Object o) {
        if (o == null) return null;
        if (o instanceof Number) return ((Number) o).doubleValue();
        String s = o.toString().trim();
        if (s.isEmpty()) return null;
        try {
            return Double.parseDouble(s);
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("Invalid numeric value: '" + o + "'");
        }
    }

    private WebUser validateApiKey(String key) {
        if (key == null || key.trim().isEmpty()) return null;
        ApiKey apiKey = apiKeyController.findApiKey(key);
        if (apiKey == null || apiKey.isRetired()) return null;
        WebUser user = apiKey.getWebUser();
        if (user == null || user.isRetired() || !user.isActivated()) return null;
        if (apiKey.getDateOfExpiary() == null || apiKey.getDateOfExpiary().before(new Date())) return null;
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
