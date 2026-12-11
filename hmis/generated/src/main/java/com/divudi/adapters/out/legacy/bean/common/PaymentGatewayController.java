package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.channel.PatientPortalController;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PaymentGatewayTransaction;
import com.divudi.core.entity.channel.SessionInstance;
import com.divudi.adapters.out.legacy.core.facade.PaymentGatewayTransactionFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.io.UnsupportedEncodingException;
import java.net.URLDecoder;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import org.apache.http.HttpResponse;
import org.apache.http.client.HttpClient;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.HttpClients;
import org.apache.http.util.EntityUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PaymentGatewayController implements Serializable {

    @Autowired
    @Lazy
    PaymentGatewayTransactionFacade paymentGatewayTransactionFacade;

    @Inject
    SessionController sessionController;

    @Inject
    PatientPortalController patientPortalController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    private String merchantId;

    private String apiUsername;

    private String apiPassword;

    private String paymentStatus;

    private String sessionId;

    private String paymentUrl;

    private String orderAmount;

    private String orderId;

    private String cardType;

    private String cardNumber;

    private String paidAmount;

    private String paidDate;

    private Date paymentDate;

    private String transactionId;

    private String successUrl;

    private String templateForOrderDescription;

    private SessionInstance selectedSessioninstance;

    private Patient patient;

    private String returnUrl;

    private String orderStatus;

    private PaymentGatewayTransaction newPaymentGatewayTransaction;

    private final String gatewayUrl = "https://cbcmpgs.gateway.mastercard.com/api/nvp/version/61";

    public void resetOrderStatus() {
        orderId = null;
        orderStatus = null;
    }

    public void generateTemplateForOrderDescription() {
        StringBuilder template = new StringBuilder();
        if (selectedSessioninstance == null) {
            templateForOrderDescription = "";
            return;
        }
        template.append("Doctor: ").append(selectedSessioninstance.getOriginatingSession().getStaff().getPerson().getNameWithTitle()).append("\n");
        template.append(" - Session: ").append(selectedSessioninstance.getName()).append("\n\n");
        templateForOrderDescription = template.toString();
    }

    // TODO(body: retention_calls_stubbed_member:getBaseUrl)
    public String createCheckoutSession() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCheckoutSession — see lower::lir's module docs");
    }

    public String checkPaymentStatus() {
        String status = null;
        HttpClient client = HttpClients.createDefault();
        HttpPost post = new HttpPost(gatewayUrl);
        post.setHeader("Content-Type", "application/x-www-form-urlencoded");
        try {
            String requestBody = String.format(
                    "apiOperation=RETRIEVE_ORDER&apiPassword=%s"
                    + "&apiUsername=%s&merchant=%s&order.id=%s",
                    apiPassword, apiUsername, merchantId,
                    newPaymentGatewayTransaction.getIdStr());
            post.setEntity(new StringEntity(requestBody));
            HttpResponse response = client.execute(post);
            String responseString = EntityUtils.toString(response.getEntity());
            if (response.getStatusLine().getStatusCode() == 200) {
                orderStatus = extractStatusCode(responseString);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return status;
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:redirect_target)
    public String checkPaymentStatusForOnlineChannelBooking() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkPaymentStatusForOnlineChannelBooking — see lower::lir's module docs");
    }

    private String constructPaymentUrl(String sessionId) {
        return "https://cbcmpgs.gateway.mastercard.com/checkout/version/61/checkout.js?session.id=" + sessionId;
    }

    private String extractStatusCode(String response) {
        Map<String, String> responseMap = parseUrlEncodedResponse(response);
        return responseMap.get("result");
    }

    private String extractSessionId(String response) {
        Map<String, String> responseMap = parseUrlEncodedResponse(response);
        return responseMap.get("session.id");
    }

    private String extractTransactionId(String response) {
        Map<String, String> responseMap = parseUrlEncodedResponse(response);
        return responseMap.get("transaction%5B1%5D.transaction.receipt");
    }

    private String extractPaidAmount(String response) {
        Map<String, String> responseMap = parseUrlEncodedResponse(response);
        return responseMap.get("totalCapturedAmount");
    }

    private String extractPaidDate(String response) {
        Map<String, String> responseMap = parseUrlEncodedResponse(response);
        return responseMap.get("lastUpdatedTime");
    }

    private String extractCardNo(String response) {
        Map<String, String> responseMap = parseUrlEncodedResponse(response);
        return responseMap.get("sourceOfFunds.provided.card.number");
    }

    private String extractCardType(String response) {
        Map<String, String> responseMap = parseUrlEncodedResponse(response);
        return responseMap.get("sourceOfFunds.provided.card.brand");
    }

    private Map<String, String> parseUrlEncodedResponse(String response) {
        Map<String, String> responseMap = new HashMap<>();
        String[] pairs = response.split("&");
        for (String pair : pairs) {
            int idx = pair.indexOf("=");
            if (idx != -1) {
                String key = pair.substring(0, idx);
                String value = pair.substring(idx + 1);
                responseMap.put(key, value);
            }
        }
        return responseMap;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }

    public void setPaymentStatus(String paymentStatus) {
        this.paymentStatus = paymentStatus;
    }

    public String getSessionId() {
        return sessionId;
    }

    public void setSessionId(String sessionId) {
        this.sessionId = sessionId;
    }

    public String getPaymentUrl() {
        return paymentUrl;
    }

    public void setPaymentUrl(String paymentUrl) {
        this.paymentUrl = paymentUrl;
    }

    public String getOrderAmount() {
        return orderAmount;
    }

    public void setOrderAmount(String orderAmount) {
        this.orderAmount = orderAmount;
    }

    public String getOrderId() {
        return orderId;
    }

    public void setOrderId(String orderId) {
        this.orderId = orderId;
    }

    public String getSuccessUrl() {
        return successUrl;
    }

    public void setSuccessUrl(String successUrl) {
        this.successUrl = successUrl;
    }

    public String getTemplateForOrderDescription() {
        return templateForOrderDescription;
    }

    public void setTemplateForOrderDescription(String templateForOrderDescription) {
        this.templateForOrderDescription = templateForOrderDescription;
    }

    public SessionInstance getSelectedSessioninstance() {
        return selectedSessioninstance;
    }

    public void setSelectedSessioninstance(SessionInstance selectedSessioninstance) {
        this.selectedSessioninstance = selectedSessioninstance;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public String getReturnUrl() {
        return returnUrl;
    }

    public void setReturnUrl(String returnUrl) {
        this.returnUrl = returnUrl;
    }

    public String getOrderStatus() {
        return orderStatus;
    }

    public void setOrderStatus(String orderStatus) {
        this.orderStatus = orderStatus;
    }

    public PaymentGatewayTransaction getNewPaymentGatewayTransaction() {
        return newPaymentGatewayTransaction;
    }

    public void setNewPaymentGatewayTransaction(PaymentGatewayTransaction newPaymentGatewayTransaction) {
        this.newPaymentGatewayTransaction = newPaymentGatewayTransaction;
    }

    public String getCardType() {
        return cardType;
    }

    public void setCardType(String cardType) {
        this.cardType = cardType;
    }

    public String getCardNumber() {
        return cardNumber;
    }

    public void setCardNumber(String CardNumber) {
        this.cardNumber = CardNumber;
    }

    public String getTransactionId() {
        return transactionId;
    }

    public void setTransactionId(String transactionId) {
        this.transactionId = transactionId;
    }

    public String getPaidAmount() {
        return paidAmount;
    }

    public void setPaidAmount(String paidAmount) {
        this.paidAmount = paidAmount;
    }

    public String getPaidDate() {
        return paidDate;
    }

    public void setPaidDate(String paidDate) {
        this.paidDate = paidDate;
    }

    public Date getPaymentDate() {
        SimpleDateFormat inputFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSX");
        try {
            String decodedDateString = URLDecoder.decode(paidDate, "UTF-8");
            Date date = inputFormat.parse(decodedDateString);
            return date;
        } catch (ParseException | UnsupportedEncodingException e) {
            e.printStackTrace();
            return new Date(); // Handle parsing exception appropriately
        }
    }

    public void setPaymentDate(Date paymentDate) {
        this.paymentDate = paymentDate;
    }
}
