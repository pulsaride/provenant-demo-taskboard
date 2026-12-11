package com.divudi.adapters.out.legacy.ws.sap;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.sap.SapInventorySyncResultDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.domain.service.sap.SapIntegrationException;
import com.divudi.adapters.out.legacy.service.sap.SapInventorySyncService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;

@Path(value = "sap/inventory")
@Component
@Scope("request")
public class SapInventoryApi {

    private static final Logger LOG = Logger.getLogger(SapInventoryApi.class.getName());

    @Context
    private HttpServletRequest requestContext;

    private final ApiKeyController apiKeyController;

    private final SapInventorySyncService sapInventorySyncService;

    private static final Gson GSON = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    public SapInventoryApi(ApiKeyController apiKeyController, SapInventorySyncService sapInventorySyncService) {
        this.apiKeyController = apiKeyController;
        this.sapInventorySyncService = sapInventorySyncService;
    }

    @GET
    @Path(value = "/sync")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response sync(@QueryParam(value = "fromDate") String fromDate, @QueryParam(value = "toDate") String toDate) {
        WebUser user = validateApiKey(requestContext.getHeader("Finance"));
        if (user == null) {
            return errorResponse("Not a valid key", 401);
        }
        try {
            SapInventorySyncResultDTO result = sapInventorySyncService.sync(fromDate, toDate);
            return successResponse(result);
        } catch (SapIntegrationException e) {
            LOG.log(Level.SEVERE, "SAP inventory sync failed", e);
            return errorResponse("SAP sync failed", 502);
        } catch (Exception e) {
            LOG.log(Level.SEVERE, "Unexpected error during SAP inventory sync", e);
            return errorResponse("Internal server error", 500);
        }
    }

    private WebUser validateApiKey(String key) {
        if (key == null || key.trim().isEmpty()) return null;
        ApiKey apiKey = apiKeyController.findApiKey(key);
        if (apiKey == null) return null;
        if (apiKey.isRetired()) return null;
        WebUser user = apiKey.getWebUser();
        if (user == null || user.isRetired() || !user.isActivated()) return null;
        if (apiKey.getDateOfExpiary() == null || apiKey.getDateOfExpiary().before(new Date())) return null;
        return user;
    }

    private Response errorResponse(String message, int code) {
        Map<String, Object> body = new HashMap<>();
        body.put("status", "error");
        body.put("code", code);
        body.put("message", message);
        return Response.status(code).entity(GSON.toJson(body)).build();
    }

    private Response successResponse(Object data) {
        Map<String, Object> body = new HashMap<>();
        body.put("status", "success");
        body.put("code", 200);
        body.put("data", data);
        return Response.status(200).entity(GSON.toJson(body)).build();
    }
}
