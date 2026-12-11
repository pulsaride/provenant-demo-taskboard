package com.divudi.adapters.out.legacy.ws.fhir;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillSession;
import com.divudi.core.entity.Institution;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.BillSessionFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.inject.Inject;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.UriInfo;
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
@Path(value = "fhir")
@Component
@Scope("request")
public class Fhir {

    public Fhir() {
    }

    @Context
    private UriInfo context;

    @Autowired
    @Lazy
    private BillSessionFacade billSessionFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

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

    private JSONObject errorMessageNotValidInstitution() {
        JSONObject jSONObjectOut = new JSONObject();
        jSONObjectOut.put("code", 401);
        jSONObjectOut.put("type", "error");
        String e = "Not a valid institution code.";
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
    private JSONObject pharmBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pharmBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject pharmGrnBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pharmGrnBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject paymentBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for paymentBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject opdBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for opdBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject inwardPaymentBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for inwardPaymentBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject channelBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for channelBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:channelBilltoJSONObject)
    private JSONArray invoiceBillsToJSONArray(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for invoiceBillsToJSONArray — see lower::lir's module docs");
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

    // TODO(body: retention_calls_stubbed_member:invoiceBillsToJSONArray)
    @GET
    @Path(value = "/cash_invoice/{institution_code}/{last_invoice_id}")
    @Produces(value = "application/json")
    public String getCashInvoice(@Context HttpServletRequest requestContext, @PathParam(value = "last_invoice_id") String strLastIdInRequest, @PathParam(value = "institution_code") String strInstitutionCode) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCashInvoice — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:invoiceBillsToJSONArray)
    @GET
    @Path(value = "/credit_invoice/{institution_code}/{last_invoice_id}")
    @Produces(value = "application/json")
    public String getCreditInvoice(@Context HttpServletRequest requestContext, @PathParam(value = "last_invoice_id") String strLastIdInRequest, @PathParam(value = "institution_code") String strInstitutionCode) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCreditInvoice — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:invoiceBillsToJSONArray)
    @GET
    @Path(value = "/invoicereturn/{institution_code}/{last_return_invoice_id}")
    @Produces(value = "application/json")
    public String getInvoicereturn(@Context HttpServletRequest requestContext, @PathParam(value = "last_return_invoice_id") String strLastIdInRequest, @PathParam(value = "institution_code") String strInstitutionCode) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getInvoicereturn — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:invoiceBillsToJSONArray)
    @GET
    @Path(value = "/grn/{institution_code}/{last_grn_id}")
    @Produces(value = "application/json")
    public String getGrn(@Context HttpServletRequest requestContext, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_grn_id") String strLastIdInRequest) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getGrn — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:invoiceBillsToJSONArray)
    @GET
    @Path(value = "/grnreturn/{institution_code}/{last_return_grn_id}")
    @Produces(value = "application/json")
    public String getGrnReturn(@Context HttpServletRequest requestContext, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_return_grn_id") String strLastIdInRequest) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getGrnReturn — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:invoiceBillsToJSONArray)
    @GET
    @Path(value = "/payment/{institution_code}/{last_payment_id}")
    @Produces(value = "application/json")
    public String getPayment(@Context HttpServletRequest requestContext, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_payment_id") String strLastIdInRequest) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:invoiceBillsToJSONArray)
    @GET
    @Path(value = "/paymentreturn/{institution_code}/{last_return_payment_id}")
    @Produces(value = "application/json")
    public String getPaymentReturn(@Context HttpServletRequest requestContext, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_return_payment_id") String strLastIdInRequest) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentReturn — see lower::lir's module docs");
    }

    public List<BillFee> billFeeList(Integer recordCount, List<BillType> bts, Long lastId) {
        List<BillFee> billfees;
        String j;
        Map m = new HashMap();
        j = ((((" select b " + " from BillFee b ") + " where b.retired<>:ret ") + " and b.bill.retired<>:ret ") + " and b.bill.createdAt between :fd and :td ") + " and b.id > :bid ";
        if (bts != null) {
            j += " and b.bill.billType in :bts";
            m.put("bts", bts);
        }
        j = j + " order by b.id ";
        m.put("bid", lastId);
        m.put("ret", true);
        if ((recordCount == null) || (recordCount == 0)) {
            billfees = billFacade.findByJpql(j, m, TemporalType.TIMESTAMP);
        } else {
            billfees = billFacade.findByJpql(j, m, TemporalType.TIMESTAMP, recordCount);
        }
        if (billfees == null) {
            billfees = new ArrayList<>();
        }
        return billfees;
    }

    public List<BillItem> billItemList(Integer recordCount, List<BillType> bts, Long fromId, Long toId) {
        List<BillItem> billItems;
        String j;
        Map m = new HashMap();
        j = ((((" select b " + " from BillItem b ") + " where b.retired<>:ret ") + " and b.bill.retired<>:ret ") + " and b.bill.createdAt between :fd and :td ") + " and b.id > :bid ";
        if (toId != null) {
            j += " and b.id < :tid";
            m.put("tid", toId);
        }
        if (bts != null) {
            j += " and b.bill.billType in :bts";
            m.put("bts", bts);
        }
        j = j + " order by b.id ";
        m.put("bid", fromId);
        m.put("ret", true);
        if ((recordCount == null) || (recordCount == 0)) {
            billItems = billItemFacade.findByJpql(j, m, TemporalType.TIMESTAMP);
        } else {
            billItems = billItemFacade.findByJpql(j, m, TemporalType.TIMESTAMP, recordCount);
        }
        if (billItems == null) {
            billItems = new ArrayList<>();
        }
        return billItems;
    }

    public List<Bill> billList(Integer recordCount, List<BillType> bts, List<BillClassType> bcts, Long fromId, Long toId, Institution ins, List<PaymentMethod> pms) {
        List<Bill> bills;
        String j;
        Map m = new HashMap();
        j = ((" select b " + " from Bill b ") + " where b.retired<>:ret ") + " and b.id > :bid ";
        if (toId != null) {
            j += " and b.id < :tid";
            m.put("tid", toId);
        }
        if (bts != null) {
            j += " and b.billType in :bts";
            m.put("bts", bts);
        }
        if (bcts != null) {
            j += " and b.billClassType in :bct";
            m.put("bct", bcts);
        }
        if (pms != null) {
            j += " and b.paymentMethod in :pms";
            m.put("pms", pms);
        }
        if (ins != null) {
            j += " and b.institution =:ins";
            m.put("ins", ins);
        }
        j = j + " order by b.id ";
        m.put("bid", fromId);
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

    // TODO(body: retention_calls_stubbed_member:formatDate)
    public JSONArray billDetails(long billId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for billDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    public JSONArray billsDetails(long agentId, Date fromDate, Date toDate, boolean createDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for billsDetails — see lower::lir's module docs");
    }

    private Institution findInstitutionByCode(String strInstitutionCode) {
        String j;
        j = (("select i " + " from Institution i ") + " where i.retired=:ret ") + " and i.code=:c";
        Map m = new HashMap<>();
        m.put("c", strInstitutionCode);
        m.put("ret", false);
        return institutionFacade.findFirstByJpql(j, m);
    }

    private List<PaymentMethod> getCashPaymentMethods() {
        List<PaymentMethod> cpms = new ArrayList<>();
        cpms.add(PaymentMethod.Cash);
        cpms.add(PaymentMethod.Card);
        cpms.add(PaymentMethod.Cheque);
        cpms.add(PaymentMethod.OnlineSettlement);
        cpms.add(PaymentMethod.Slip);
        return cpms;
    }

    private List<PaymentMethod> getCreditPaymentMethods() {
        List<PaymentMethod> cpms = new ArrayList<>();
        cpms.add(PaymentMethod.Credit);
        cpms.add(PaymentMethod.Agent);
        cpms.add(PaymentMethod.OnCall);
        cpms.add(PaymentMethod.Staff);
        return cpms;
    }
}
