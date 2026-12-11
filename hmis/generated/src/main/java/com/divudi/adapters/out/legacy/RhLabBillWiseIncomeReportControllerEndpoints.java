package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.LabBillWiseIncomeReportController;
import com.divudi.adapters.out.legacy.bean.lab.LabBillWiseIncomeReportController.Totals;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhLabBillWiseIncomeReportControllerEndpoints {

    private final ObjectProvider<LabBillWiseIncomeReportController> labBillWiseIncomeReportControllerProvider;

    public RhLabBillWiseIncomeReportControllerEndpoints(ObjectProvider<LabBillWiseIncomeReportController> labBillWiseIncomeReportControllerProvider) {
        this.labBillWiseIncomeReportControllerProvider = labBillWiseIncomeReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabBillWiseIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/labBillWiseIncomeReportController/grandTotals")
    public ResponseEntity<LabBillWiseIncomeReportControllerGrandTotalsView> apiLabbillwiseincomereportcontrollerGrandtotals() {
        LabBillWiseIncomeReportController bean = labBillWiseIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(toLabBillWiseIncomeReportControllerGrandTotalsView(bean.getGrandTotals()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabBillWiseIncomeReportControllerGrandTotalsView(long billCount, long cancelledBillCount, double cancelledNet, double discount, double gross, double net, double netIncome, double refundedNet, long refundedTestCount, long testCount) {}

    private static LabBillWiseIncomeReportControllerGrandTotalsView toLabBillWiseIncomeReportControllerGrandTotalsView(Totals source) {
        return source == null ? null : new LabBillWiseIncomeReportControllerGrandTotalsView(source.getBillCount(), source.getCancelledBillCount(), source.getCancelledNet(), source.getDiscount(), source.getGross(), source.getNet(), source.getNetIncome(), source.getRefundedNet(), source.getRefundedTestCount(), source.getTestCount());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabBillWiseIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/labBillWiseIncomeReportController/fromDate")
    public ResponseEntity<Date> apiLabbillwiseincomereportcontrollerFromdate() {
        LabBillWiseIncomeReportController bean = labBillWiseIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabBillWiseIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/labBillWiseIncomeReportController/navigateToReport")
    public ResponseEntity<Void> apiLabbillwiseincomereportcontrollerNavigatetoreport() {
        LabBillWiseIncomeReportController bean = labBillWiseIncomeReportControllerProvider.getObject();
        bean.navigateToReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabBillWiseIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/labBillWiseIncomeReportController/visitType")
    public ResponseEntity<String> apiLabbillwiseincomereportcontrollerVisittype() {
        LabBillWiseIncomeReportController bean = labBillWiseIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVisitType());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabBillWiseIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/labBillWiseIncomeReportController/toDate")
    public ResponseEntity<Date> apiLabbillwiseincomereportcontrollerTodate() {
        LabBillWiseIncomeReportController bean = labBillWiseIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
