package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyOrderingAnalyticsController;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.dto.OrderingRequirementRowDto;
import com.divudi.core.entity.Department;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhPharmacyOrderingAnalyticsControllerEndpoints {

    private final ObjectProvider<PharmacyOrderingAnalyticsController> pharmacyOrderingAnalyticsControllerProvider;

    public RhPharmacyOrderingAnalyticsControllerEndpoints(ObjectProvider<PharmacyOrderingAnalyticsController> pharmacyOrderingAnalyticsControllerProvider) {
        this.pharmacyOrderingAnalyticsControllerProvider = pharmacyOrderingAnalyticsControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyOrderingAnalyticsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyOrderingAnalyticsController/urgentThresholdMonths")
    public ResponseEntity<Double> apiPharmacyorderinganalyticscontrollerUrgentthresholdmonths() {
        PharmacyOrderingAnalyticsController bean = pharmacyOrderingAnalyticsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUrgentThresholdMonths());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyOrderingAnalyticsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyOrderingAnalyticsController/targetCoverMonths")
    public ResponseEntity<Double> apiPharmacyorderinganalyticscontrollerTargetcovermonths() {
        PharmacyOrderingAnalyticsController bean = pharmacyOrderingAnalyticsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTargetCoverMonths());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyOrderingAnalyticsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyOrderingAnalyticsController/unclassifiedMovementCount")
    public ResponseEntity<Long> apiPharmacyorderinganalyticscontrollerUnclassifiedmovementcount() {
        PharmacyOrderingAnalyticsController bean = pharmacyOrderingAnalyticsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUnclassifiedMovementCount());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyOrderingAnalyticsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyOrderingAnalyticsController/navigateToOrderingRequirementReport")
    public ResponseEntity<Void> apiPharmacyorderinganalyticscontrollerNavigatetoorderingrequirementreport() {
        PharmacyOrderingAnalyticsController bean = pharmacyOrderingAnalyticsControllerProvider.getObject();
        bean.navigateToOrderingRequirementReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyOrderingAnalyticsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyOrderingAnalyticsController/fromDate")
    public ResponseEntity<Date> apiPharmacyorderinganalyticscontrollerFromdate() {
        PharmacyOrderingAnalyticsController bean = pharmacyOrderingAnalyticsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyOrderingAnalyticsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyOrderingAnalyticsController/availableDepartmentTypes")
    public ResponseEntity<List<DepartmentType>> apiPharmacyorderinganalyticscontrollerAvailabledepartmenttypes() {
        PharmacyOrderingAnalyticsController bean = pharmacyOrderingAnalyticsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAvailableDepartmentTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyOrderingAnalyticsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyOrderingAnalyticsController/consumptionWindowMonths")
    public ResponseEntity<Double> apiPharmacyorderinganalyticscontrollerConsumptionwindowmonths() {
        PharmacyOrderingAnalyticsController bean = pharmacyOrderingAnalyticsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getConsumptionWindowMonths());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyOrderingAnalyticsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyOrderingAnalyticsController/selectedDepartmentTypes")
    public ResponseEntity<List<DepartmentType>> apiPharmacyorderinganalyticscontrollerSelecteddepartmenttypes() {
        PharmacyOrderingAnalyticsController bean = pharmacyOrderingAnalyticsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedDepartmentTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyOrderingAnalyticsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyOrderingAnalyticsController/toDate")
    public ResponseEntity<Date> apiPharmacyorderinganalyticscontrollerTodate() {
        PharmacyOrderingAnalyticsController bean = pharmacyOrderingAnalyticsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyOrderingAnalyticsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyOrderingAnalyticsController/rows")
    public ResponseEntity<List<PharmacyOrderingAnalyticsControllerRowsView>> apiPharmacyorderinganalyticscontrollerRows() {
        PharmacyOrderingAnalyticsController bean = pharmacyOrderingAnalyticsControllerProvider.getObject();
        List<OrderingRequirementRowDto> legacyItems = bean.getRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyOrderingAnalyticsControllerRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyOrderingAnalyticsControllerRowsView(double avgMonthlyConsumption, double consumption, double currentBalance, String decision, double estimatedCost, String itemName, String lastSupplier, boolean order, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean purchaseRateUnknown, double quantityToOrder, Double stockCover, String stockCoverDisplay, double targetStock, boolean urgent) {}

    private static PharmacyOrderingAnalyticsControllerRowsView toPharmacyOrderingAnalyticsControllerRowsView(OrderingRequirementRowDto source) {
        return source == null ? null : new PharmacyOrderingAnalyticsControllerRowsView(source.getAvgMonthlyConsumption(), source.getConsumption(), source.getCurrentBalance(), source.getDecision(), source.getEstimatedCost(), source.getItemName(), source.getLastSupplier(), source.isOrder(), null, source.getQuantityToOrder(), source.getStockCover(), source.getStockCoverDisplay(), source.getTargetStock(), source.isUrgent());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyOrderingAnalyticsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyOrderingAnalyticsController/department")
    public ResponseEntity<PharmacyOrderingAnalyticsControllerDepartmentView> apiPharmacyorderinganalyticscontrollerDepartment() {
        PharmacyOrderingAnalyticsController bean = pharmacyOrderingAnalyticsControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacyOrderingAnalyticsControllerDepartmentView(bean.getDepartment()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyOrderingAnalyticsControllerDepartmentView(String name) {}

    private static PharmacyOrderingAnalyticsControllerDepartmentView toPharmacyOrderingAnalyticsControllerDepartmentView(Department source) {
        return source == null ? null : new PharmacyOrderingAnalyticsControllerDepartmentView(source.getName());
    }
}
