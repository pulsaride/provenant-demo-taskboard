package com.divudi.adapters.out.legacy.ws.investigation;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;

import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.investigation.InvestigationFormatApiService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Path(value = "investigations/{investigationId}/format")
@Component
@RequestScope
public class InvestigationFormatApi {

    @Context
    private HttpServletRequest requestContext;

    private final ApiKeyController apiKeyController;

    private final InvestigationFormatApiService formatService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    public InvestigationFormatApi(ApiKeyController apiKeyController, InvestigationFormatApiService formatService) {
        this.apiKeyController = apiKeyController;
        this.formatService = formatService;
    }

    // TODO(body: retention_calls_stubbed_member:listItems)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listItems(Long investigationId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listItems — see lower::lir's module docs");
    }

    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: itemId: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response getItem(Long investigationId, Long itemId) {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) return errorResponse("Not a valid key", 401);
            return successResponse(formatService.getItem(investigationId, itemId));
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createItem(Long investigationId, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createItem — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: itemId: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateItem(Long investigationId, Long itemId, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:deleteItem)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: itemId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response deleteItem(Long investigationId, Long itemId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listValues)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: itemId: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listValues(Long investigationId, Long itemId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listValues — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: itemId: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createValue(Long investigationId, Long itemId, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createValue — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: valueId: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateValue(Long investigationId, Long valueId, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateValue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:deleteValue)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: valueId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response deleteValue(Long investigationId, Long valueId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteValue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listCalculations)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listCalculations(Long investigationId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listCalculations — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createCalculation(Long investigationId, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCalculation — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: calcId: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateCalculation(Long investigationId, Long calcId, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateCalculation — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:deleteCalculation)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: calcId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response deleteCalculation(Long investigationId, Long calcId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteCalculation — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listFlags)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listFlags(Long investigationId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listFlags — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createFlag(Long investigationId, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createFlag — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: flagId: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateFlag(Long investigationId, Long flagId, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateFlag — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:deleteFlag)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: flagId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response deleteFlag(Long investigationId, Long flagId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteFlag — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listDynamicLabels)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(annotation: GET)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response listDynamicLabels(Long investigationId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listDynamicLabels — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response createDynamicLabel(Long investigationId, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDynamicLabel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: labelId: PathParam, not_mapped)
    // TODO(annotation: PUT)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response updateDynamicLabel(Long investigationId, Long labelId, String body) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDynamicLabel — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:deleteDynamicLabel)
    // TODO(param_annotation: investigationId: PathParam, not_mapped)
    // TODO(param_annotation: labelId: PathParam, not_mapped)
    // TODO(annotation: DELETE)
    // TODO(annotation: Path)
    // TODO(annotation: Produces)
    public Response deleteDynamicLabel(Long investigationId, Long labelId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteDynamicLabel — see lower::lir's module docs");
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
        Date expiry = apiKey.getDateOfExpiary();
        if (expiry == null || expiry.before(new Date())) {
            return null;
        }
        return user;
    }

    private Response successResponse(Object data) {
        return Response.ok(gson.toJson(successData(data))).build();
    }

    private Response errorResponse(String message, int statusCode) {
        return Response.status(statusCode).entity(gson.toJson(errorData(message, statusCode))).build();
    }

    private Map<String, Object> successData(Object data) {
        return successData(data, 200);
    }

    private Map<String, Object> successData(Object data, int statusCode) {
        Map<String, Object> map = new HashMap<>();
        map.put("status", "success");
        map.put("code", statusCode);
        map.put("timestamp", new Date());
        map.put("data", data);
        return map;
    }

    private Map<String, Object> errorData(String message, int statusCode) {
        Map<String, Object> map = new HashMap<>();
        map.put("status", "error");
        map.put("code", statusCode);
        map.put("message", message);
        map.put("timestamp", new Date());
        map.put("data", Collections.emptyMap());
        return map;
    }
}
