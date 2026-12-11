package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.adapters.out.legacy.bean.report.CommonReport1;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCommonReport1Endpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<PaymentSchemeController> paymentSchemeControllerProvider;
    private final ObjectProvider<CommonReport1> commonReport1Provider;

    public RhCommonReport1Endpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<PaymentSchemeController> paymentSchemeControllerProvider, ObjectProvider<CommonReport1> commonReport1Provider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.paymentSchemeControllerProvider = paymentSchemeControllerProvider;
        this.commonReport1Provider = commonReport1Provider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport1/createGRNBillItemForAsset")
    public ResponseEntity<Void> apiCommonreport1Creategrnbillitemforasset(@RequestBody CommonReport1CreateGRNBillItemForAssetRequest body) {
        CommonReport1 bean = commonReport1Provider.getObject();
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
        bean.createGRNBillItemForAsset();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CommonReport1CreateGRNBillItemForAssetRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport1/cancelBillsTotal")
    public ResponseEntity<Double> apiCommonreport1Cancelbillstotal() {
        CommonReport1 bean = commonReport1Provider.getObject();
        return ResponseEntity.ok(bean.getCancelBillsTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport1/radio")
    public ResponseEntity<String> apiCommonreport1Radio() {
        CommonReport1 bean = commonReport1Provider.getObject();
        return ResponseEntity.ok(bean.getRadio());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport1/onlyOPD")
    public ResponseEntity<Boolean> apiCommonreport1Onlyopd() {
        CommonReport1 bean = commonReport1Provider.getObject();
        return ResponseEntity.ok(bean.isOnlyOPD());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport1/fromDate")
    public ResponseEntity<Date> apiCommonreport1Fromdate() {
        CommonReport1 bean = commonReport1Provider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport1/staffTotal")
    public ResponseEntity<Double> apiCommonreport1Stafftotal() {
        CommonReport1 bean = commonReport1Provider.getObject();
        return ResponseEntity.ok(bean.getStaffTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport1/discount")
    public ResponseEntity<Double> apiCommonreport1Discount() {
        CommonReport1 bean = commonReport1Provider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport1/total")
    public ResponseEntity<Double> apiCommonreport1Total() {
        CommonReport1 bean = commonReport1Provider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport1/biledBillsTotal")
    public ResponseEntity<Double> apiCommonreport1Biledbillstotal() {
        CommonReport1 bean = commonReport1Provider.getObject();
        return ResponseEntity.ok(bean.getBiledBillsTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport1/toDate")
    public ResponseEntity<Date> apiCommonreport1Todate() {
        CommonReport1 bean = commonReport1Provider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport1/refundBillsTotal")
    public ResponseEntity<Double> apiCommonreport1Refundbillstotal() {
        CommonReport1 bean = commonReport1Provider.getObject();
        return ResponseEntity.ok(bean.getRefundBillsTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/commonReport1/vat")
    public ResponseEntity<Double> apiCommonreport1Vat() {
        CommonReport1 bean = commonReport1Provider.getObject();
        return ResponseEntity.ok(bean.getVat());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CommonReport1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/commonReport1/createOpdBillList")
    public ResponseEntity<Void> apiCommonreport1Createopdbilllist(@RequestBody CommonReport1CreateOpdBillListRequest body) {
        CommonReport1 bean = commonReport1Provider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        PaymentSchemeController paymentSchemeControllerBean = paymentSchemeControllerProvider.getObject();
        var convertedPaymentScheme = PaymentSchemeEntityConverter.asObject(body.paymentScheme(), paymentSchemeControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        {
            var allowedOptions = paymentSchemeControllerBean.getPaymentSchemesForOPD();
            if (convertedPaymentScheme != null && (allowedOptions == null || !allowedOptions.contains(convertedPaymentScheme))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFromDate(dateValueFromDate);
        bean.setPaymentScheme(convertedPaymentScheme);
        bean.setToDate(dateValueToDate);
        bean.createOpdBillList();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CommonReport1CreateOpdBillListRequest(String fromDate, String paymentScheme, String toDate) {}
}
