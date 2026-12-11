package com.divudi.adapters.out.legacy.ws.sap;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.dto.sap.SapPaymentConfirmationDTO;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.domain.service.sap.SapIntegrationException;
import com.divudi.adapters.out.legacy.service.sap.SapOutboundService;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonSyntaxException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Path(value = "sap/billing")
@Component
@Scope("request")
public class SapBillingApi {

    @Context
    private HttpServletRequest requestContext;

    private final ApiKeyController apiKeyController;

    private final SapOutboundService sapOutboundService;

    private static final Gson GSON = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    public SapBillingApi(ApiKeyController apiKeyController, SapOutboundService sapOutboundService) {
        this.apiKeyController = apiKeyController;
        this.sapOutboundService = sapOutboundService;
    }

    @POST
    @Path(value = "/push/{billId}")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response pushBill(@PathParam(value = "billId") Long billId) {
        WebUser user = validateApiKey(requestContext.getHeader("Finance"));
        if (user == null) {
            return errorResponse("Not a valid key", 401);
        }
        if (billId == null || billId <= 0) {
            return errorResponse("Invalid bill ID", 400);
        }
        try {
            Map<String, Object> result = sapOutboundService.pushBillToSap(billId);
            return successResponse(result);
        } catch (SapIntegrationException e) {
            return errorResponse(e.getMessage(), 502);
        } catch (Exception e) {
            return errorResponse("Unexpected error: " + e.getMessage(), 500);
        }
    }

    @GET
    @Path(value = "/status/{billId}")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response pushStatus(@PathParam(value = "billId") Long billId) {
        WebUser user = validateApiKey(requestContext.getHeader("Finance"));
        if (user == null) {
            return errorResponse("Not a valid key", 401);
        }
        if (billId == null || billId <= 0) {
            return errorResponse("Invalid bill ID", 400);
        }
        try {
            Map<String, Object> status = sapOutboundService.getPushStatus(billId);
            if (status == null) {
                return errorResponse("Bill " + billId + " has not been pushed to SAP", 404);
            }
            return successResponse(status);
        } catch (Exception e) {
            return errorResponse("Unexpected error: " + e.getMessage(), 500);
        }
    }

    @POST
    @Path(value = "/confirm")
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response confirmPayment(String requestBody) {
        WebUser user = validateApiKey(requestContext.getHeader("Finance"));
        if (user == null) {
            return errorResponse("Not a valid key", 401);
        }
        SapPaymentConfirmationDTO dto;
        try {
            dto = GSON.fromJson(requestBody, SapPaymentConfirmationDTO.class);
        } catch (JsonSyntaxException e) {
            return errorResponse("Invalid JSON: " + e.getMessage(), 400);
        }
        try {
            Map<String, Object> result = sapOutboundService.confirmPayment(dto);
            return successResponse(result);
        } catch (SapIntegrationException e) {
            int code = e.getMessage() != null && e.getMessage().contains("not found") ? 404 : 400;
            return errorResponse(e.getMessage(), code);
        } catch (Exception e) {
            return errorResponse("Unexpected error: " + e.getMessage(), 500);
        }
    }

    @GET
    @Path(value = "/confirm/status/{billId}")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response confirmStatus(@PathParam(value = "billId") Long billId) {
        WebUser user = validateApiKey(requestContext.getHeader("Finance"));
        if (user == null) {
            return errorResponse("Not a valid key", 401);
        }
        if (billId == null || billId <= 0) {
            return errorResponse("Invalid bill ID", 400);
        }
        try {
            Map<String, Object> status = sapOutboundService.getConfirmStatus(billId);
            if (status == null) {
                return errorResponse("Bill " + billId + " has not received a SAP payment confirmation", 404);
            }
            return successResponse(status);
        } catch (Exception e) {
            return errorResponse("Unexpected error: " + e.getMessage(), 500);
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
