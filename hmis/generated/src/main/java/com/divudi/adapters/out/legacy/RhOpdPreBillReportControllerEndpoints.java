package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.OpdPreBillReportController;
import com.divudi.bean.common.SessionController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOpdPreBillReportControllerEndpoints {

    private final ObjectProvider<OpdPreBillReportController> opdPreBillReportControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;

    public RhOpdPreBillReportControllerEndpoints(ObjectProvider<OpdPreBillReportController> opdPreBillReportControllerProvider, ObjectProvider<SessionController> sessionControllerProvider) {
        this.opdPreBillReportControllerProvider = opdPreBillReportControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdPreBillReportController/createCashierTableByAllUserPaymentDetail")
    public ResponseEntity<Void> apiOpdprebillreportcontrollerCreatecashiertablebyalluserpaymentdetail(@RequestBody OpdPreBillReportControllerCreateCashierTableByAllUserPaymentDetailRequest body) {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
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
        bean.createCashierTableByAllUserPaymentDetail();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdPreBillReportControllerCreateCashierTableByAllUserPaymentDetailRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdPreBillReportController/createCashierTableByAllUserPaymentSummery")
    public ResponseEntity<Void> apiOpdprebillreportcontrollerCreatecashiertablebyalluserpaymentsummery(@RequestBody OpdPreBillReportControllerCreateCashierTableByAllUserPaymentSummeryRequest body) {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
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
        bean.createCashierTableByAllUserPaymentSummery();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdPreBillReportControllerCreateCashierTableByAllUserPaymentSummeryRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillReportController/toDate")
    public ResponseEntity<Date> apiOpdprebillreportcontrollerTodate() {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdPreBillReportController/navigateToReportCashierSummeryAllTotalOnly")
    public ResponseEntity<Void> apiOpdprebillreportcontrollerNavigatetoreportcashiersummeryalltotalonly() {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
        bean.navigateToReportCashierSummeryAllTotalOnly();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdPreBillReportController/createCashierTableByUserPaymentForDetail")
    public ResponseEntity<Void> apiOpdprebillreportcontrollerCreatecashiertablebyuserpaymentfordetail(@RequestBody OpdPreBillReportControllerCreateCashierTableByUserPaymentForDetailRequest body) {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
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
        bean.createCashierTableByUserPaymentForDetail();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdPreBillReportControllerCreateCashierTableByUserPaymentForDetailRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillReportController/finalCashTot")
    public ResponseEntity<Double> apiOpdprebillreportcontrollerFinalcashtot() {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalCashTot());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillReportController/finalChequeTot")
    public ResponseEntity<Double> apiOpdprebillreportcontrollerFinalchequetot() {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalChequeTot());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdPreBillReportController/navigateToReportCashierSummeryByUserPayment")
    public ResponseEntity<Void> apiOpdprebillreportcontrollerNavigatetoreportcashiersummerybyuserpayment() {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
        bean.navigateToReportCashierSummeryByUserPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdPreBillReportController/navigateToReportCashierSummeryAll")
    public ResponseEntity<Void> apiOpdprebillreportcontrollerNavigatetoreportcashiersummeryall() {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
        bean.navigateToReportCashierSummeryAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdPreBillReportController/makeNull")
    public ResponseEntity<Void> apiOpdprebillreportcontrollerMakenull() {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillReportController/finalSlipTot")
    public ResponseEntity<Double> apiOpdprebillreportcontrollerFinalsliptot() {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalSlipTot());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdPreBillReportController/navigateToReportCashierDetailedByUserPayment")
    public ResponseEntity<Void> apiOpdprebillreportcontrollerNavigatetoreportcashierdetailedbyuserpayment() {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
        bean.navigateToReportCashierDetailedByUserPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillReportController/fromDate")
    public ResponseEntity<Date> apiOpdprebillreportcontrollerFromdate() {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillReportController/finalCardTot")
    public ResponseEntity<Double> apiOpdprebillreportcontrollerFinalcardtot() {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalCardTot());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreBillReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreBillReportController/finalCreditTot")
    public ResponseEntity<Double> apiOpdprebillreportcontrollerFinalcredittot() {
        OpdPreBillReportController bean = opdPreBillReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalCreditTot());
    }
}
