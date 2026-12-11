package com.divudi.adapters.out.legacy.ws.common;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;
import jakarta.ws.rs.*;
import java.util.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.ApiKeyType;
import com.divudi.core.data.TriggerType;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.TriggerSubscription;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.TriggerSubscriptionFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserFacade;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Path(value = "subscriptions")
@Component
@RequestScope
public class SubscriptionApi {

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    private final ApiKeyController apiKeyController;

    @Autowired
    @Lazy
    private TriggerSubscriptionFacade triggerSubscriptionFacade;

    @Autowired
    @Lazy
    private WebUserFacade webUserFacade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    public SubscriptionApi(ApiKeyController apiKeyController) {
        this.apiKeyController = apiKeyController;
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listTriggerTypes() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listTriggerTypes — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: GET)
    // TODO(annotation: Produces)
    public Response list() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for list — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: POST)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response create(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for create — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: id: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response delete(Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for delete — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private double nextOrderNumber(WebUser user, Department department) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for nextOrderNumber — see lower::lir's module docs");
    }

    private TriggerType resolveTriggerType(String name) {
        if (name == null) return null;
        for (TriggerType tt : TriggerType.values()) {
            if (tt.name().equalsIgnoreCase(name.trim())) {
                return tt;
            }
        }
        return null;
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<String, Object> toMap(TriggerSubscription s) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toMap — see lower::lir's module docs");
    }

    private String param(String key) {
        return uriInfo.getQueryParameters().getFirst(key);
    }

    private Long parseLong(String value) {
        if (value == null) return null;
        try {
            return Long.parseLong(value.trim());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private Long asLong(Object value) {
        if (value == null) return null;
        if (value instanceof Number) {
            double d = ((Number) value).doubleValue();
            if (Double.isNaN(d) || Double.isInfinite(d) || d % 1 != 0) {
                return null;
            }
            return ((Number) value).longValue();
        }
        return parseLong(value.toString());
    }

    private String asString(Object value) {
        return value == null ? null : value.toString();
    }

    private boolean asBoolean(Object value) {
        if (value == null) return false;
        if (value instanceof Boolean) return (Boolean) value;
        return "true".equalsIgnoreCase(value.toString().trim());
    }

    // TODO(body: retention_unresolved_type_name)
    private WebUser validateApiKey(String key) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for validateApiKey — see lower::lir's module docs");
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
