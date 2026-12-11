package com.divudi.adapters.out.legacy.ws.finance;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.inject.Inject;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.Context;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Path(value = "finance")
@Component
@Scope("request")
public class Finance {

    public Finance() {
    }

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Inject
    ApiKeyController apiKeyController;

    private JSONObject errorMessage() {
        JSONObject jSONObjectOut = new JSONObject();
        jSONObjectOut.put("code", 400);
        jSONObjectOut.put("type", "error");
        String e = "Parameter name is not recognized.";
        jSONObjectOut.put("message", "Parameter name is not recognized.");
        return jSONObjectOut;
    }

    private JSONObject errorMessageNoData() {
        JSONObject jSONObjectOut = new JSONObject();
        jSONObjectOut.put("code", 400);
        jSONObjectOut.put("type", "error");
        String e = "No Data.";
        jSONObjectOut.put("message", e);
        return jSONObjectOut;
    }

    private JSONObject errorMessageNotValidKey() {
        JSONObject jSONObjectOut = new JSONObject();
        jSONObjectOut.put("code", 401);
        jSONObjectOut.put("type", "error");
        String e = "Not a valid key.";
        jSONObjectOut.put("message", e);
        return jSONObjectOut;
    }

    private JSONObject errorMessageNotValidPathParameter() {
        JSONObject jSONObjectOut = new JSONObject();
        jSONObjectOut.put("code", 401);
        jSONObjectOut.put("type", "error");
        String e = "Not a valid path parameter.";
        jSONObjectOut.put("message", e);
        return jSONObjectOut;
    }

    private JSONObject successMessage() {
        JSONObject jSONObjectOut = new JSONObject();
        jSONObjectOut.put("code", 200);
        jSONObjectOut.put("type", "success");
        return jSONObjectOut;
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONArray billToJSONArray(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for billToJSONArray — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONArray billAndBillItemsToJSONArray(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for billAndBillItemsToJSONArray — see lower::lir's module docs");
    }

    private boolean isValidKey(String key) {
        if (key == null || key.trim().equals("")) {
            return false;
        }
        ApiKey k = apiKeyController.findApiKey(key);
        if (k == null) {
            return false;
        }
        if (k.isRetired()) {
            return false;
        }
        if (k.getWebUser() == null) {
            return false;
        }
        if (k.getWebUser().isRetired()) {
            return false;
        }
        if (!k.getWebUser().isActivated()) {
            return false;
        }
        if (k.getDateOfExpiary().before(new Date())) {
            return false;
        }
        return true;
    }

    // TODO(body: retention_calls_stubbed_member:billToJSONArray)
    @GET
    @Path(value = "/bill")
    @Produces(value = "application/json")
    public String getBill(@Context HttpServletRequest requestContext) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/bill/{date}")
    @Produces(value = "application/json")
    public String getBill(@PathParam(value = "date") String dateString, @Context HttpServletRequest requestContext) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billToJSONArray)
    @GET
    @Path(value = "/bill/search")
    @Produces(value = "application/json")
    public String getBillByNumber(@QueryParam(value = "billNumber") String billNumber, @Context HttpServletRequest requestContext) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillByNumber — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/bill/{from}/{to}")
    @Produces(value = "application/json")
    public String getBill(@PathParam(value = "from") String fromString, @PathParam(value = "to") String toString, @Context HttpServletRequest requestContext) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billAndBillItemsToJSONArray)
    @GET
    @Path(value = "/bill_item")
    @Produces(value = "application/json")
    public String getBillItem(@Context HttpServletRequest requestContext) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/bill_item/{date}")
    @Produces(value = "application/json")
    public String getBillItem(@PathParam(value = "date") String dateString, @Context HttpServletRequest requestContext) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/bill_item/{from}/{to}")
    @Produces(value = "application/json")
    public String getBillItem(@PathParam(value = "from") String fromString, @PathParam(value = "to") String toString, @Context HttpServletRequest requestContext) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billAndBillItemsToJSONArray)
    @GET
    @Path(value = "/bill_item_cat/{bill_category}")
    @Produces(value = "application/json")
    public String getBillItemByCategory(@Context HttpServletRequest requestContext, @PathParam(value = "bill_category") String billCategory) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillItemByCategory — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/bill_item_cat/{date}/{bill_category}")
    @Produces(value = "application/json")
    public String getBillItemByCategory(@PathParam(value = "date") String dateString, @PathParam(value = "bill_category") String billCategory, @Context HttpServletRequest requestContext) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillItemByCategory — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/bill_item_cat/{from}/{to}/{bill_category}")
    @Produces(value = "application/json")
    public String getBillItemByCategory(@PathParam(value = "from") String fromString, @PathParam(value = "bill_category") String billCategory, @PathParam(value = "to") String toString, @Context HttpServletRequest requestContext) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillItemByCategory — see lower::lir's module docs");
    }

    public List<Bill> billList(Integer recordCount, Date fromDate, Date toDate, BillType bt) {
        List<Bill> bills;
        String j;
        Map m = new HashMap();
        j = ((" select b " + " from Bill b ") + " where b.retired<>:ret ") + " and b.createdAt between :fd and :td ";
        if (bt != null) {
            j += " and b.billType=:bt";
            m.put("bt", bt);
        }
        j = j + " order by b.id ";
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay();
        }
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay();
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("ret", true);
        if ((recordCount == null) || (recordCount == 0)) {
            bills = billFacade.findByJpql(j, m, TemporalType.TIMESTAMP);
        } else {
            bills = billFacade.findByJpql(j, m, TemporalType.TIMESTAMP, recordCount);
        }
        if (bills == null) {
            bills = new ArrayList<>();
        }
        return bills;
    }
}
