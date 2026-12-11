package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.collectingCentre.CourierController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCourierControllerEndpoints {

    private final ObjectProvider<CourierController> courierControllerProvider;

    public RhCourierControllerEndpoints(ObjectProvider<CourierController> courierControllerProvider) {
        this.courierControllerProvider = courierControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/courierController/navigateToCCInvestigationListReport")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccinvestigationlistreport() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCInvestigationListReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCWiseSummaryReport")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccwisesummaryreport() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCWiseSummaryReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCourierHandoverSamplesToLab")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetocourierhandoversamplestolab() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCourierHandoverSamplesToLab();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCRouteAnalysisReport")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccrouteanalysisreport() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCRouteAnalysisReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCBookReport")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccbookreport() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCBookReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCourierLabReportsPrint")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetocourierlabreportsprint() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCourierLabReportsPrint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCBillViewFormPaymentReports")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccbillviewformpaymentreports() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCBillViewFormPaymentReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCCurrentBalanceReport")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetocccurrentbalancereport() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCCurrentBalanceReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCBalanceReport")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccbalancereport() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCBalanceReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCStatementReport")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccstatementreport() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCStatementReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCBillItemListReport")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccbillitemlistreport() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCBillItemListReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToTestWiseCountReport")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetotestwisecountreport() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToTestWiseCountReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCBillWiseDetailReport")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccbillwisedetailreport() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCBillWiseDetailReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/courierController/navigateToCourierViewReciptReports")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetocourierviewreciptreports() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCourierViewReciptReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCourierViewStatistics")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetocourierviewstatistics() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCourierViewStatistics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCReportsPrint")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccreportsprint() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCReportsPrint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCWiseInvoiceListReport")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccwiseinvoicelistreport() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCWiseInvoiceListReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCReceiptReport")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccreceiptreport() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCReceiptReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCourierPrintReports")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetocourierprintreports() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCourierPrintReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCourierViewCCReports")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetocourierviewccreports() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCourierViewCCReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToViewReciptFromCCBillView")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoviewreciptfromccbillview() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToViewReciptFromCCBillView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/courierController/navigateToCourierViewPaymentReports")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetocourierviewpaymentreports() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCourierViewPaymentReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCCBookWiseDetail")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetoccbookwisedetail() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCCBookWiseDetail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCourierCollectSamples")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetocouriercollectsamples() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCourierCollectSamples();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CourierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/courierController/navigateToCourierViewReports")
    public ResponseEntity<Void> apiCouriercontrollerNavigatetocourierviewreports() {
        CourierController bean = courierControllerProvider.getObject();
        bean.navigateToCourierViewReports();
        return ResponseEntity.noContent().build();
    }
}
