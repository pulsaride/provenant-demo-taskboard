package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.InwardReportDashboardController;
import com.divudi.adapters.out.legacy.bean.report.InwardReportDashboardController.BedOccupancySummaryDTO;
import com.divudi.core.data.dto.OpdRevenueDashboardDTO;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardReportDashboardControllerEndpoints {

    private final ObjectProvider<InwardReportDashboardController> inwardReportDashboardControllerProvider;

    public RhInwardReportDashboardControllerEndpoints(ObjectProvider<InwardReportDashboardController> inwardReportDashboardControllerProvider) {
        this.inwardReportDashboardControllerProvider = inwardReportDashboardControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.InwardReportDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportDashboardController/navigateToDiscountDashboard")
    public ResponseEntity<Void> apiInwardreportdashboardcontrollerNavigatetodiscountdashboard() {
        InwardReportDashboardController bean = inwardReportDashboardControllerProvider.getObject();
        bean.navigateToDiscountDashboard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.InwardReportDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportDashboardController/bedOccupancySummary")
    public ResponseEntity<List<InwardReportDashboardControllerBedOccupancySummaryView>> apiInwardreportdashboardcontrollerBedoccupancysummary() {
        InwardReportDashboardController bean = inwardReportDashboardControllerProvider.getObject();
        List<BedOccupancySummaryDTO> legacyItems = bean.getBedOccupancySummary();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportDashboardControllerBedOccupancySummaryView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportDashboardControllerBedOccupancySummaryView(Long count, String status) {}

    private static InwardReportDashboardControllerBedOccupancySummaryView toInwardReportDashboardControllerBedOccupancySummaryView(BedOccupancySummaryDTO source) {
        return source == null ? null : new InwardReportDashboardControllerBedOccupancySummaryView(source.getCount(), source.getStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InwardReportDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportDashboardController/totalRevenue")
    public ResponseEntity<Double> apiInwardreportdashboardcontrollerTotalrevenue() {
        InwardReportDashboardController bean = inwardReportDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRevenue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InwardReportDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportDashboardController/navigateToHRDashboard")
    public ResponseEntity<Void> apiInwardreportdashboardcontrollerNavigatetohrdashboard() {
        InwardReportDashboardController bean = inwardReportDashboardControllerProvider.getObject();
        bean.navigateToHRDashboard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.InwardReportDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportDashboardController/toDate")
    public ResponseEntity<Date> apiInwardreportdashboardcontrollerTodate() {
        InwardReportDashboardController bean = inwardReportDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InwardReportDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReportDashboardController/fromDate")
    public ResponseEntity<Date> apiInwardreportdashboardcontrollerFromdate() {
        InwardReportDashboardController bean = inwardReportDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InwardReportDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardReportDashboardController/opdRevenueDashboardDtos")
    public ResponseEntity<List<InwardReportDashboardControllerOpdRevenueDashboardDtosView>> apiInwardreportdashboardcontrollerOpdrevenuedashboarddtos() {
        InwardReportDashboardController bean = inwardReportDashboardControllerProvider.getObject();
        List<OpdRevenueDashboardDTO> legacyItems = bean.getOpdRevenueDashboardDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardReportDashboardControllerOpdRevenueDashboardDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReportDashboardControllerOpdRevenueDashboardDtosView(String serviceCategoryName, Double total) {}

    private static InwardReportDashboardControllerOpdRevenueDashboardDtosView toInwardReportDashboardControllerOpdRevenueDashboardDtosView(OpdRevenueDashboardDTO source) {
        return source == null ? null : new InwardReportDashboardControllerOpdRevenueDashboardDtosView(source.getServiceCategoryName(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InwardReportDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportDashboardController/navigateToopdRevenueDashboard")
    public ResponseEntity<Void> apiInwardreportdashboardcontrollerNavigatetoopdrevenuedashboard() {
        InwardReportDashboardController bean = inwardReportDashboardControllerProvider.getObject();
        bean.navigateToopdRevenueDashboard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.InwardReportDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReportDashboardController/navigateToBedOccupencyDashboard")
    public ResponseEntity<Void> apiInwardreportdashboardcontrollerNavigatetobedoccupencydashboard() {
        InwardReportDashboardController bean = inwardReportDashboardControllerProvider.getObject();
        bean.navigateToBedOccupencyDashboard();
        return ResponseEntity.noContent().build();
    }
}
