package com.divudi.adapters.out.legacy.ws.investigation;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.investigation.InvestigationCreateRequestDTO;
import com.divudi.domain.core.data.dto.investigation.InvestigationResponseDTO;
import com.divudi.domain.core.data.dto.investigation.InvestigationSearchResultDTO;
import com.divudi.domain.core.data.dto.investigation.InvestigationUpdateRequestDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.domain.service.investigation.InvestigationAlreadyExistsException;
import com.divudi.adapters.out.legacy.service.investigation.InvestigationApiService;
import com.divudi.adapters.out.legacy.service.inward.DiscountSetupService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.PATCH;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Path(value = "investigations")
@Component
@Scope("request")
public class InvestigationApi {

    @Context
    private HttpServletRequest requestContext;

    @Context
    private UriInfo uriInfo;

    private final ApiKeyController apiKeyController;

    private final InvestigationApiService investigationApiService;

    @Autowired
    @Lazy
    private DiscountSetupService discountSetupService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    public InvestigationApi(ApiKeyController apiKeyController, InvestigationApiService investigationApiService) {
        this.apiKeyController = apiKeyController;
        this.investigationApiService = investigationApiService;
    }

    // TODO(body: retention_calls_stubbed_member:search)
    @GET
    @Path(value = "/search")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response search() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for search — see lower::lir's module docs");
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
            return successResponse(investigationApiService.findById(id));
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
    }

    // TODO(body: retention_calls_stubbed_member:create)
    @POST
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response create(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for create — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:update)
    @PUT
    @Path(value = "/{id}")
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response update(@PathParam(value = "id") Long id, String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for update — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:setActive)
    @PATCH
    @Path(value = "/{id}/activate")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response activate(@PathParam(value = "id") Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for activate — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:setActive)
    @PATCH
    @Path(value = "/{id}/deactivate")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response deactivate(@PathParam(value = "id") Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deactivate — see lower::lir's module docs");
    }

    @POST
    @Path(value = "/copy-legacy-category")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response copyLegacyCategory() {
        try {
            WebUser user = validateApiKey(requestContext.getHeader("Finance"));
            if (user == null) {
                return errorResponse("Not a valid key", 401);
            }
            boolean apply = "true".equalsIgnoreCase(uriInfo.getQueryParameters().getFirst("apply"));
            Map<String, Object> data = new HashMap<>();
            data.put("apply", apply);
            data.put("investigationsWithOnlyLegacyCategory", discountSetupService.countInvestigationsUsingLegacyCategory());
            if (apply) {
                data.put("updated", discountSetupService.copyLegacyInvestigationCategories(user));
            }
            return successResponse(data);
        } catch (Exception e) {
            return errorResponse("An error occurred: " + e.getMessage(), 500);
        }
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
        Map<String, Object> map = new HashMap<>();
        map.put("status", "success");
        map.put("code", 200);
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
