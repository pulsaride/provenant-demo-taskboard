package com.divudi.adapters.out.legacy.ws.pharmacy;

import org.springframework.stereotype.Component;
import org.springframework.web.context.annotation.RequestScope;

import jakarta.ws.rs.*;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.service.WebUserService;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyAdjustmentApiService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import jakarta.inject.Inject;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Path(value = "pharmacy_adjustments")
@Component
@RequestScope
public class PharmacyAdjustmentApi {

    public PharmacyAdjustmentApi() {
    }

    @Context
    private HttpServletRequest requestContext;

    @Inject
    private ApiKeyController apiKeyController;

    @Inject
    private PharmacyAdjustmentApiService adjustmentService;

    @Autowired
    @Lazy
    WebUserService webUserService;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response adjustStockQuantity(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for adjustStockQuantity — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response adjustRetailRate(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for adjustRetailRate — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response adjustExpiryDate(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for adjustExpiryDate — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response adjustPurchaseRate(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for adjustPurchaseRate — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: POST)
    // TODO(annotation: Path)
    // TODO(annotation: Consumes)
    // TODO(annotation: Produces)
    public Response backfillFinanceDetails(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for backfillFinanceDetails — see lower::lir's module docs");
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

        // Treat null expiry date as expired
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
        Map<String, Object> response = new HashMap<>();
        response.put("status", "success");
        response.put("code", 200);
        response.put("data", data);
        return Response.status(200).entity(gson.toJson(response)).build();
    }
}
