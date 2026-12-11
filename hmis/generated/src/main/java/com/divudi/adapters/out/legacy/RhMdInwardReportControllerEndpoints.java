package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.report.MdInwardReportController;
import com.divudi.core.data.PaymentMethod;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhMdInwardReportControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<MdInwardReportController> mdInwardReportControllerProvider;

    public RhMdInwardReportControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<MdInwardReportController> mdInwardReportControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.mdInwardReportControllerProvider = mdInwardReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/billedChequeValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerBilledchequevalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBilledChequeValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/dateBasis")
    public ResponseEntity<String> apiMdinwardreportcontrollerDatebasis() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/cancelledTotal")
    public ResponseEntity<Double> apiMdinwardreportcontrollerCancelledtotal() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/billedCashValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerBilledcashvalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBilledCashValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/showCategory")
    public ResponseEntity<Boolean> apiMdinwardreportcontrollerShowcategory() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowCategory());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/cancelledCreditValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerCancelledcreditvalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledCreditValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/total")
    public ResponseEntity<Double> apiMdinwardreportcontrollerTotal() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/paymentMethods")
    public ResponseEntity<List<Map<String, String>>> apiMdinwardreportcontrollerPaymentmethods() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        var optionSource = bean.getPaymentMethods();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/cancelledAgentValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerCancelledagentvalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledAgentValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/dateFilterType")
    public ResponseEntity<String> apiMdinwardreportcontrollerDatefiltertype() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateFilterType());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/toDate")
    public ResponseEntity<Date> apiMdinwardreportcontrollerTodate() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/cancelledChequeValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerCancelledchequevalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledChequeValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/mdInwardReportController/listBhtFinalBills")
    public ResponseEntity<Void> apiMdinwardreportcontrollerListbhtfinalbills(@RequestBody MdInwardReportControllerListBhtFinalBillsRequest body) {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.listBhtFinalBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record MdInwardReportControllerListBhtFinalBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/showDischargeDate")
    public ResponseEntity<Boolean> apiMdinwardreportcontrollerShowdischargedate() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowDischargeDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/billedCreditCardValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerBilledcreditcardvalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBilledCreditCardValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/cancelledCreditCardValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerCancelledcreditcardvalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledCreditCardValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/grantTotal")
    public ResponseEntity<Double> apiMdinwardreportcontrollerGranttotal() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/showServiceDate")
    public ResponseEntity<Boolean> apiMdinwardreportcontrollerShowservicedate() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowServiceDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiMdinwardreportcontrollerPaymentmethod() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/completePaymentsTotal")
    public ResponseEntity<Double> apiMdinwardreportcontrollerCompletepaymentstotal() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCompletePaymentsTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/cancelledSlipValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerCancelledslipvalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledSlipValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/mdInwardReportController/makeNull")
    public ResponseEntity<Void> apiMdinwardreportcontrollerMakenull() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/billedSlipValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerBilledslipvalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBilledSlipValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/billedAgentValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerBilledagentvalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBilledAgentValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/totalValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerTotalvalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/cancelledCashValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerCancelledcashvalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelledCashValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/billedCreditValue")
    public ResponseEntity<Double> apiMdinwardreportcontrollerBilledcreditvalue() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBilledCreditValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/refundTotal")
    public ResponseEntity<Double> apiMdinwardreportcontrollerRefundtotal() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefundTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/showCreatedDate")
    public ResponseEntity<Boolean> apiMdinwardreportcontrollerShowcreateddate() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowCreatedDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/showDepartment")
    public ResponseEntity<Boolean> apiMdinwardreportcontrollerShowdepartment() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowDepartment());
    }

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/mdInwardReportController/listInwardPaymentBill")
    public ResponseEntity<Void> apiMdinwardreportcontrollerListinwardpaymentbill(@RequestBody MdInwardReportControllerListInwardPaymentBillRequest body) {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.listInwardPaymentBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record MdInwardReportControllerListInwardPaymentBillRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.MdInwardReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/mdInwardReportController/fromDate")
    public ResponseEntity<Date> apiMdinwardreportcontrollerFromdate() {
        MdInwardReportController bean = mdInwardReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
