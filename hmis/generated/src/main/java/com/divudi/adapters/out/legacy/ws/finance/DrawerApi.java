package com.divudi.adapters.out.legacy.ws.finance;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Privileges;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.cashTransaction.Drawer;
import com.divudi.adapters.out.legacy.core.facade.WebUserFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserPrivilegeFacade;
import com.divudi.adapters.out.legacy.service.DrawerService;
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
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: drawerService: target_not_managed)
@Path(value = "drawer")
@Component
@Scope("request")
public class DrawerApi {

    @Context
    private HttpServletRequest requestContext;

    private final ApiKeyController apiKeyController;

    @Autowired
    @Lazy
    private WebUserFacade webUserFacade;

    @Autowired
    @Lazy
    private WebUserPrivilegeFacade webUserPrivilegeFacade;

    private static final Gson gson = new GsonBuilder()
            .setDateFormat("yyyy-MM-dd HH:mm:ss")
            .create();

    public DrawerApi(ApiKeyController apiKeyController) {
        this.apiKeyController = apiKeyController;
    }

    // TODO(body: retention_calls_stubbed_member:drawerService)
    @GET
    @Path(value = "/{webUserId}")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response getDrawerBalance(@PathParam(value = "webUserId") Long webUserId, @QueryParam(value = "paymentMethod") String paymentMethodParam) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDrawerBalance — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:drawerService)
    @POST
    @Path(value = "/adjust")
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response adjustDrawerBalance(String requestBody) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for adjustDrawerBalance — see lower::lir's module docs");
    }

    private boolean hasDrawerAdjustmentDirectPrivilege(WebUser user) {
        if (user.getDepartment() == null) {
            return false;
        }
        Map<String, Object> m = new HashMap<>();
        m.put("u", user);
        m.put("p", Privileges.DrawerAdjustmentDirect);
        m.put("d", user.getDepartment());
        return !webUserPrivilegeFacade.findByJpql(
                "select wp from WebUserPrivilege wp where wp.retired=false and wp.webUser=:u and wp.privilege=:p and wp.department=:d", m).isEmpty();
    }

    private WebUser validateApiKey(String key) {
        if (key == null || key.trim().isEmpty()) {
            return null;
        }

        ApiKey apiKey = apiKeyController.findApiKey(key);
        if (apiKey == null || apiKey.isRetired() || apiKey.getDateOfExpiary() == null || apiKey.getDateOfExpiary().before(new java.util.Date())) {
            return null;
        }

        WebUser user = apiKey.getWebUser();
        if (user == null || user.isRetired() || !user.isActivated()) {
            return null;
        }

        return user;
    }

    private Response successResponse(Object data) {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status", "success");
        response.put("code", 200);
        response.put("data", data);
        return Response.ok(gson.toJson(response), MediaType.APPLICATION_JSON).build();
    }

    private Response errorResponse(String message, int code) {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status", "error");
        response.put("code", code);
        response.put("message", message);
        return Response.status(code).entity(gson.toJson(response)).type(MediaType.APPLICATION_JSON).build();
    }

    public static class DrawerAdjustRequest {
        private Long webUserId;
        private String paymentMethod;
        private Double targetBalance;
        private String comment;

        public Long getWebUserId() {
            return webUserId;
        }

        public void setWebUserId(Long webUserId) {
            this.webUserId = webUserId;
        }

        public String getPaymentMethod() {
            return paymentMethod;
        }

        public void setPaymentMethod(String paymentMethod) {
            this.paymentMethod = paymentMethod;
        }

        public Double getTargetBalance() {
            return targetBalance;
        }

        public void setTargetBalance(Double targetBalance) {
            this.targetBalance = targetBalance;
        }

        public String getComment() {
            return comment;
        }

        public void setComment(String comment) {
            this.comment = comment;
        }
    }
}
