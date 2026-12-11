package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.cashTransaction.PaymentController;
import com.divudi.bean.common.BankAccountController;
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
public class RhPaymentControllerEndpoints {

    private final ObjectProvider<PaymentController> paymentControllerProvider;
    private final ObjectProvider<BankAccountController> bankAccountControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;

    public RhPaymentControllerEndpoints(ObjectProvider<PaymentController> paymentControllerProvider, ObjectProvider<BankAccountController> bankAccountControllerProvider, ObjectProvider<SessionController> sessionControllerProvider) {
        this.paymentControllerProvider = paymentControllerProvider;
        this.bankAccountControllerProvider = bankAccountControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentController/navigateToPaySelectedCheques")
    public ResponseEntity<Void> apiPaymentcontrollerNavigatetopayselectedcheques(@RequestBody PaymentControllerNavigateToPaySelectedChequesRequest body) {
        PaymentController bean = paymentControllerProvider.getObject();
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
        bean.navigateToPaySelectedCheques();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentControllerNavigateToPaySelectedChequesRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentController/toDate")
    public ResponseEntity<Date> apiPaymentcontrollerTodate() {
        PaymentController bean = paymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentController/settlePayCheques")
    public ResponseEntity<Void> apiPaymentcontrollerSettlepaycheques(@RequestBody PaymentControllerSettlePayChequesRequest body) {
        PaymentController bean = paymentControllerProvider.getObject();
        BankAccountController bankAccountControllerBean = bankAccountControllerProvider.getObject();
        var convertedBankAccount = BankAccountEntityConverter.asObject(body.bankAccount(), bankAccountControllerBean);
        {
            var allowedOptions = bankAccountControllerBean.getItems();
            if (convertedBankAccount != null && (allowedOptions == null || !allowedOptions.contains(convertedBankAccount))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setBankAccount(convertedBankAccount);
        bean.settlePayCheques();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentControllerSettlePayChequesRequest(String bankAccount) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentController/listChequesToPay")
    public ResponseEntity<Void> apiPaymentcontrollerListchequestopay(@RequestBody PaymentControllerListChequesToPayRequest body) {
        PaymentController bean = paymentControllerProvider.getObject();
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
        bean.listChequesToPay();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentControllerListChequesToPayRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentController/listChequesToMarkAsRealized")
    public ResponseEntity<Void> apiPaymentcontrollerListchequestomarkasrealized(@RequestBody PaymentControllerListChequesToMarkAsRealizedRequest body) {
        PaymentController bean = paymentControllerProvider.getObject();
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
        bean.listChequesToMarkAsRealized();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentControllerListChequesToMarkAsRealizedRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentController/listChequesRealized")
    public ResponseEntity<Void> apiPaymentcontrollerListchequesrealized(@RequestBody PaymentControllerListChequesRealizedRequest body) {
        PaymentController bean = paymentControllerProvider.getObject();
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
        bean.listChequesRealized();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentControllerListChequesRealizedRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentController/listAllCheques")
    public ResponseEntity<Void> apiPaymentcontrollerListallcheques(@RequestBody PaymentControllerListAllChequesRequest body) {
        PaymentController bean = paymentControllerProvider.getObject();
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
        bean.listAllCheques();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentControllerListAllChequesRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentController/navigateToMarkChequesAsCleared")
    public ResponseEntity<Void> apiPaymentcontrollerNavigatetomarkchequesascleared() {
        PaymentController bean = paymentControllerProvider.getObject();
        bean.navigateToMarkChequesAsCleared();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentController/fromDate")
    public ResponseEntity<Date> apiPaymentcontrollerFromdate() {
        PaymentController bean = paymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/paymentController/addMissingPaymentDates")
    public ResponseEntity<Void> apiPaymentcontrollerAddmissingpaymentdates() {
        PaymentController bean = paymentControllerProvider.getObject();
        bean.addMissingPaymentDates();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentController/total")
    public ResponseEntity<Double> apiPaymentcontrollerTotal() {
        PaymentController bean = paymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentController/navigateToPayCheques")
    public ResponseEntity<Void> apiPaymentcontrollerNavigatetopaycheques() {
        PaymentController bean = paymentControllerProvider.getObject();
        bean.navigateToPayCheques();
        return ResponseEntity.noContent().build();
    }
}
