package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.OutsideChargeReportController;
import com.divudi.core.data.dto.OutsidePaymentReportDto;
import com.divudi.core.data.inward.InwardChargeType;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOutsideChargeReportControllerEndpoints {

    private final ObjectProvider<OutsideChargeReportController> outsideChargeReportControllerProvider;

    public RhOutsideChargeReportControllerEndpoints(ObjectProvider<OutsideChargeReportController> outsideChargeReportControllerProvider) {
        this.outsideChargeReportControllerProvider = outsideChargeReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.OutsideChargeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/outsideChargeReportController/invoiceApprovedToDate")
    public ResponseEntity<Date> apiOutsidechargereportcontrollerInvoiceapprovedtodate() {
        OutsideChargeReportController bean = outsideChargeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceApprovedToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.OutsideChargeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/outsideChargeReportController/toDate")
    public ResponseEntity<Date> apiOutsidechargereportcontrollerTodate() {
        OutsideChargeReportController bean = outsideChargeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.OutsideChargeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/outsideChargeReportController/invoiceApprovedFromDate")
    public ResponseEntity<Date> apiOutsidechargereportcontrollerInvoiceapprovedfromdate() {
        OutsideChargeReportController bean = outsideChargeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceApprovedFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.OutsideChargeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/outsideChargeReportController/fromDate")
    public ResponseEntity<Date> apiOutsidechargereportcontrollerFromdate() {
        OutsideChargeReportController bean = outsideChargeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.OutsideChargeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/outsideChargeReportController/dischargeToDate")
    public ResponseEntity<Date> apiOutsidechargereportcontrollerDischargetodate() {
        OutsideChargeReportController bean = outsideChargeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDischargeToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.OutsideChargeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/outsideChargeReportController/reportRows")
    public ResponseEntity<List<OutsideChargeReportControllerReportRowsView>> apiOutsidechargereportcontrollerReportrows() {
        OutsideChargeReportController bean = outsideChargeReportControllerProvider.getObject();
        List<OutsidePaymentReportDto> legacyItems = bean.getReportRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toOutsideChargeReportControllerReportRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OutsideChargeReportControllerReportRowsView(String bhtNo, String cancelledOrRefundedLabel, String createdDate, String createrName, String description, String dischargedOn, Double dueAmount, Double invoiceAddedAmount, String invoiceNo, InwardChargeType inwardChargeType, String memo, String mrn, Boolean paid, Double paidAmount, String paidDate, String patientName) {}

    private static OutsideChargeReportControllerReportRowsView toOutsideChargeReportControllerReportRowsView(OutsidePaymentReportDto source) {
        return source == null ? null : new OutsideChargeReportControllerReportRowsView(source.getBhtNo(), source.getCancelledOrRefundedLabel(), source.getCreatedDate() == null ? "" : String.valueOf(source.getCreatedDate()), source.getCreaterName(), source.getDescription(), source.getDischargedOn() == null ? "" : String.valueOf(source.getDischargedOn()), source.getDueAmount(), source.getInvoiceAddedAmount(), source.getInvoiceNo(), source.getInwardChargeType(), source.getMemo(), source.getMrn(), source.getPaid(), source.getPaidAmount(), source.getPaidDate() == null ? "" : String.valueOf(source.getPaidDate()), source.getPatientName());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.OutsideChargeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/outsideChargeReportController/paidType")
    public ResponseEntity<String> apiOutsidechargereportcontrollerPaidtype() {
        OutsideChargeReportController bean = outsideChargeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.OutsideChargeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/outsideChargeReportController/dischargeFromDate")
    public ResponseEntity<Date> apiOutsidechargereportcontrollerDischargefromdate() {
        OutsideChargeReportController bean = outsideChargeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDischargeFromDate());
    }
}
