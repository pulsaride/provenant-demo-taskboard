package com.divudi.adapters.out.legacy.ws.finance;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.ApiKeyController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillSession;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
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
@Path(value = "qb")
@Component
@Scope("request")
public class Qb {

    public Qb() {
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

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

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
    private JSONObject pharmReturnstoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pharmReturnstoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject pharmCancellationstoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pharmCancellationstoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject pharmGrnBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pharmGrnBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject pharmGrnReturnstoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pharmGrnReturnstoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject pharmGrnCancellationstoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pharmGrnCancellationstoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject paymentBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for paymentBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject paymentReturnstoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for paymentReturnstoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject paymentCancellationstoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for paymentCancellationstoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject wcChannelProPaymentBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for wcChannelProPaymentBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject wcPaymentBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for wcPaymentBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject wcPettyCashBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for wcPettyCashBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject wcGrnPaymentBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for wcGrnPaymentBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject paymentBilltoJSONObjectForJl(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for paymentBilltoJSONObjectForJl — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject opdBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for opdBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject opdCancellationstoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for opdCancellationstoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject opdReturnstoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for opdReturnstoJSONObject — see lower::lir's module docs");
    }

    private JSONObject inwardPaymentBilltoJSONObject(Bill b) {
        JSONObject jSONObject = new JSONObject();
        JSONObject headerJo = new JSONObject();
        String ptName = "";
        String bankAcc = "";
        String customerName = "Insurance";
        String soldTo = "Customer";
        String payMethod = "Cash";
        Date invoiceDate = new Date();
        String invoiceNo = "";
        if ((b.getPatient() != null) && (b.getPatient().getPerson() != null)) {
            soldTo = b.getPatient().getPerson().getNameWithTitle();
        }
        if (b.getPaymentMethod() != null) {
            payMethod = b.getPaymentMethod().getLabel();
            bankAcc = b.getPaymentMethod().getInHandLabel();
        }
        if (b.getDepartment() != null) {
            bankAcc += b.getDepartment().getName();
        }
        if (((b.getPatientEncounter() != null) && (b.getPatientEncounter().getPatient() != null)) && (b.getPatientEncounter().getPatient().getPerson() != null)) {
            soldTo = b.getPatient().getPerson().getNameWithTitle();
        }
        headerJo.put("soldTo", soldTo);
        headerJo.put("payMethod", payMethod);
        headerJo.put("invoiceDate", CommonFunctions.formatDate(b.getCreatedAt(), "yyyy-MM-dd"));
        headerJo.put("invoiceNo", (b.getDeptId() + "-") + b.getId());
        headerJo.put("bankAcc", bankAcc);
        headerJo.put("rep_name", "");
        JSONArray bija = new JSONArray();
        String invType = "invType";
        String invClass = "invClass";
        String item = "Advance Payment";
        Double amount = 1000.0000;
        String itemName = "Advance Payment";
        JSONObject bijo = new JSONObject();
        if (b.getBillType() != null) {
            invType = b.getBillType().getLabel();
            itemName = b.getBillType().getLabel();
        }
        if (b.getDepartment() != null) {
            invClass = b.getDepartment().getName();
        }
        amount = Math.abs(b.getNetTotal());
        bijo.put("item", itemName);
        bijo.put("qty", 1);
        bijo.put("amount", amount);
        bijo.put("invType", invType);
        bijo.put("invClass", invClass);
        bija.put(bijo);
        jSONObject.put("header", headerJo);
        jSONObject.put("grid", bija);
        return jSONObject;
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject inwardPaymentReturnstoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for inwardPaymentReturnstoJSONObject — see lower::lir's module docs");
    }

    private JSONObject inwardPaymentCancellationstoJSONObject(Bill b) {
        JSONObject jSONObject = new JSONObject();
        JSONObject headerJo = new JSONObject();
        String ptName = "";
        String bankAcc = "";
        String customerName = "Insurance";
        String soldTo = "Customer";
        String payMethod = "Cash Customer";
        Date invoiceDate = new Date();
        String invoiceNo = "";
        if ((b.getPatient() != null) && (b.getPatient().getPerson() != null)) {
            soldTo = b.getPatient().getPerson().getNameWithTitle();
        }
        if (b.getPaymentMethod() != null) {
            payMethod = b.getPaymentMethod().getLabel();
            bankAcc = b.getPaymentMethod().getInHandLabel();
        }
        if (b.getDepartment() != null) {
            bankAcc += b.getDepartment().getName();
        }
        if (((b.getPatientEncounter() != null) && (b.getPatientEncounter().getPatient() != null)) && (b.getPatientEncounter().getPatient().getPerson() != null)) {
            soldTo = b.getPatient().getPerson().getNameWithTitle();
        }
        headerJo.put("soldTo", soldTo);
        headerJo.put("customerName", soldTo);
        headerJo.put("payMethod", payMethod);
        headerJo.put("invoiceDate", CommonFunctions.formatDate(b.getCreatedAt(), "yyyy-MM-dd"));
        headerJo.put("invoiceNo", (b.getDeptId() + "-") + b.getId());
        headerJo.put("bankAcc", bankAcc);
        headerJo.put("rep_name", "");
        JSONArray bija = new JSONArray();
        String invType = "invType";
        String invClass = "invClass";
        String item = "Advance Payment";
        Double amount = 1000.0000;
        String itemName = "Advance Payment";
        JSONObject bijo = new JSONObject();
        if (b.getBillType() != null) {
            invType = b.getBillType().getLabel();
            itemName = b.getBillType().getLabel();
        }
        if (b.getDepartment() != null) {
            invClass = b.getDepartment().getName();
        }
        amount = Math.abs(b.getNetTotal());
        bijo.put("item", itemName);
        bijo.put("qty", 1);
        bijo.put("amount", amount);
        bijo.put("invType", invType);
        bijo.put("invClass", invClass);
        bija.put(bijo);
        jSONObject.put("header", headerJo);
        jSONObject.put("grid", bija);
        return jSONObject;
    }

    private JSONObject inwardPaymentBilltoJSONObjectForCustomerPayments(Bill b) {
        JSONObject jSONObject = new JSONObject();
        JSONObject headerJo = new JSONObject();
        String soldTo = "Customer";
        String payMethod = "Cash";
        String bankAcc = "Cash";
        Date payDate;
        String invoiceNo = "";
        Double amount = 0.0;
        if ((b.getPatient() != null) && (b.getPatient().getPerson() != null)) {
            soldTo = b.getPatient().getPerson().getNameWithTitle();
        }
        if (((b.getPatientEncounter() != null) && (b.getPatientEncounter().getPatient() != null)) && (b.getPatientEncounter().getPatient().getPerson() != null)) {
            soldTo = b.getPatient().getPerson().getNameWithTitle();
        }
        if (b.getBillDate() != null) {
            payDate = b.getBillDate();
        } else {
            payDate = b.getCreatedAt();
        }
        invoiceNo = (b.getDeptId() + "-") + b.getId();
        amount = b.getAbsoluteNetTotal();
        if (b.getPaymentMethod() != null) {
            payMethod = b.getPaymentMethod().getLabel();
            bankAcc = b.getPaymentMethod().getInHandLabel();
        }
        if (b.getDepartment() != null) {
            bankAcc += " " + b.getDepartment().getName();
        }
        if ((soldTo == null) || soldTo.trim().equals("")) {
            soldTo = "Customer";
        }
        headerJo.put("amount", amount);
        headerJo.put("customerName", soldTo);
        headerJo.put("payMethod", payMethod);
        headerJo.put("bankAcc", bankAcc);
        headerJo.put("payDate", CommonFunctions.formatDate(payDate, "yyyy-MM-dd"));
        headerJo.put("refNo", invoiceNo);
        JSONArray bija = new JSONArray();
        jSONObject.put("header", headerJo);
        return jSONObject;
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject inwardFinalBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for inwardFinalBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject channelBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for channelBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject channelReturnstoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for channelReturnstoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject channelCancellationstoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for channelCancellationstoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject channelBilltoJSONObjectForJl(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for channelBilltoJSONObjectForJl — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject channelOncallBilltoJSONObject(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for channelOncallBilltoJSONObject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:channelBilltoJSONObject)
    private JSONArray invoiceBillsToJSONArray(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for invoiceBillsToJSONArray — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:channelBilltoJSONObject)
    private JSONArray invoiceBillSummeriesToJSONArray(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for invoiceBillSummeriesToJSONArray — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:channelCancellationstoJSONObject)
    private JSONArray invoiceReturnsAndCancellationsToJSONArray(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for invoiceReturnsAndCancellationsToJSONArray — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:wcChannelProPaymentBilltoJSONObject)
    private JSONArray wcBillsToJSONArray(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for wcBillsToJSONArray — see lower::lir's module docs");
    }

    private JSONArray customerPaymentBillsToJSONArray(List<Bill> bills) {
        JSONArray array = new JSONArray();
        for (Bill bill : bills) {
            if (bill.getBillType() == null) {
                continue;
            }
            JSONObject jSONObject = new JSONObject();
            switch (bill.getBillType()) {
                case InwardPaymentBill:
                    jSONObject = inwardPaymentBilltoJSONObjectForCustomerPayments(bill);
                    break;
                default:
                    continue;
            }

            array.put(jSONObject);
        }
        return array;
    }

    // TODO(body: retention_calls_stubbed_member:paymentBilltoJSONObjectForJl)
    private JSONArray jurListToJSONArray(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for jurListToJSONArray — see lower::lir's module docs");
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

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/last_invoice_id/{institution_code}/{last_date}")
    @Produces(value = "application/json")
    public String lastInvoiceId(@Context HttpServletRequest requestContext, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_date") String strLastDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for lastInvoiceId — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/cInvList/{institution_code}/{last_invoice_id}/{last_date}")
    @Produces(value = "application/json")
    public String cInvList(@Context HttpServletRequest requestContext, @PathParam(value = "last_invoice_id") String strLastIdInRequest, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_date") String strLastDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cInvList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/invList/{institution_code}/{last_invoice_id}/{last_date}")
    @Produces(value = "application/json")
    public String invList(@Context HttpServletRequest requestContext, @PathParam(value = "last_invoice_id") String strLastIdInRequest, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_date") String strLastDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for invList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/salesRetList/{institution_code}/{last_invoice_id}/{last_date}")
    @Produces(value = "application/json")
    public String salesRetList(@Context HttpServletRequest requestContext, @PathParam(value = "last_invoice_id") String strLastIdInRequest, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_date") String strLastDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for salesRetList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/grnList/{institution_code}/{last_grn_id}/{last_date}")
    @Produces(value = "application/json")
    public String grnList(@Context HttpServletRequest requestContext, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_grn_id") String strLastIdInRequest, @PathParam(value = "last_date") String strLastDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for grnList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/grnRetList/{institution_code}/{last_return_grn_id}/{last_date}")
    @Produces(value = "application/json")
    public String grnRetList(@Context HttpServletRequest requestContext, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_return_grn_id") String strLastIdInRequest, @PathParam(value = "last_date") String strLastDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for grnRetList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/wcList/{institution_code}/{last_return_grn_id}/{last_date}")
    @Produces(value = "application/json")
    public String wcList(@Context HttpServletRequest requestContext, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_return_grn_id") String strLastIdInRequest, @PathParam(value = "last_date") String strLastDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for wcList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/jurList/{institution_code}/{last_return_grn_id}/{last_date}")
    @Produces(value = "application/json")
    public String jurList(@Context HttpServletRequest requestContext, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_return_grn_id") String strLastIdInRequest, @PathParam(value = "last_date") String strLastDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for jurList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:parseDate)
    @GET
    @Path(value = "/cusPayList/{institution_code}/{last_payment_id}/{last_date}")
    @Produces(value = "application/json")
    public String cusPayList(@Context HttpServletRequest requestContext, @PathParam(value = "institution_code") String strInstitutionCode, @PathParam(value = "last_payment_id") String strLastIdInRequest, @PathParam(value = "last_date") String strLastDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cusPayList — see lower::lir's module docs");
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

    public List<Bill> billList(Integer recordCount, List<BillType> bts, List<BillClassType> bcts, Long fromId, Long toId, Institution ins, List<PaymentMethod> pms, Date lastDate, Boolean includeBillsWIthoutPaymentType) {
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
            if (includeBillsWIthoutPaymentType) {
                j += " and (b.paymentMethod in :pms or b.paymentMethod is null)";
            } else {
                j += " and b.paymentMethod in :pms";
            }
            m.put("pms", pms);
        }
        if (ins != null) {
            j += " and b.institution =:ins";
            m.put("ins", ins);
        }
        if (lastDate != null) {
            j += " and b.createdAt <:ld";
            m.put("ld", lastDate);
        }
        j += " order by b.id ";
        m.put("bid", fromId);
        m.put("ret", true);
        if ((recordCount == null) || (recordCount == 0)) {
            bills = billFacade.findByJpql(j, m, TemporalType.TIMESTAMP, 500);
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
        j = (("select i " + " from Institution i ") + " where i.retired=:ret ") + " and i.institutionCode=:c";
        Map m = new HashMap<>();
        m.put("c", strInstitutionCode);
        m.put("ret", false);
        Institution ins = institutionFacade.findFirstByJpql(j, m);
        return ins;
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

    private List<PaymentMethod> getChequePaymentMethods() {
        List<PaymentMethod> cpms = new ArrayList<>();
        cpms.add(PaymentMethod.Cheque);
        return cpms;
    }

    private List<PaymentMethod> getNonCreditPaymentMethodsExceptCash() {
        List<PaymentMethod> cpms = new ArrayList<>();
        cpms.add(PaymentMethod.Cash);
        cpms.add(PaymentMethod.Card);
        cpms.add(PaymentMethod.OnlineSettlement);
        cpms.add(PaymentMethod.Slip);
        return cpms;
    }

    private List<PaymentMethod> getCreditPaymentMethods() {
        List<PaymentMethod> cpms = new ArrayList<>();
        cpms.add(PaymentMethod.Credit);
        cpms.add(PaymentMethod.Agent);
        cpms.add(PaymentMethod.Staff);
        return cpms;
    }

    private List<BillFee> findBillFeesFromBill(Bill b) {
        String j = (("select bf " + " from BillFee bf ") + " where bf.retired=:ret ") + " and (bf.bill=:b or bf.billItem.bill=:b) ";
        Map m = new HashMap();
        m.put("b", b);
        m.put("ret", false);
        return billFeeFacade.findByJpql(j, m);
    }

    private Long findLastInvoiceId(Date bd, Institution ins) {
        String j = "select b "
                + " from Bill b "
                + " where b.retired=:ret "
                + " and b.createdAt<:bd";
        Map m = new HashMap();
        m.put("bd", bd);
        m.put("ret", false);
        if (ins != null) {
            j += " and b.institution=:ins ";
            m.put("ins", ins);
        }
        j += " order by b.id desc ";
        Bill b = billFacade.findFirstByJpql(j, m);
        if (b != null) {
            return b.getId();
        }
        return 0l;
    }

    private List<BillItem> findBillItemsFromBill(Bill b) {
        String j = (("select bi " + " from BillItem bi ") + " where bi.retired=:ret ") + " and bi.bill=:b";
        Map m = new HashMap();
        m.put("b", b);
        m.put("ret", false);
        return billItemFacade.findByJpql(j, m);
    }

    private List<BillFee> findBillItemsForEncounter(PatientEncounter b) {
        if (b == null) {
            return null;
        }
        String j = (("select bi " + " from BillFee bi ") + " where bi.retired=:ret ") + " and bi.bill.patientEncounter=:b";
        Map m = new HashMap();
        m.put("b", b);
        m.put("ret", false);
        return billFeeFacade.findByJpql(j, m);
    }
}
