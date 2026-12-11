package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyDailyStockDrillDownLevel1Controller;
import com.divudi.core.data.BillTypeAtomic;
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
public class RhPharmacyDailyStockDrillDownLevel1ControllerEndpoints {

    private final ObjectProvider<PharmacyDailyStockDrillDownLevel1Controller> pharmacyDailyStockDrillDownLevel1ControllerProvider;

    public RhPharmacyDailyStockDrillDownLevel1ControllerEndpoints(ObjectProvider<PharmacyDailyStockDrillDownLevel1Controller> pharmacyDailyStockDrillDownLevel1ControllerProvider) {
        this.pharmacyDailyStockDrillDownLevel1ControllerProvider = pharmacyDailyStockDrillDownLevel1ControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel1Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel1Controller/selectedAtomics")
    public ResponseEntity<List<BillTypeAtomic>> apiPharmacydailystockdrilldownlevel1controllerSelectedatomics() {
        PharmacyDailyStockDrillDownLevel1Controller bean = pharmacyDailyStockDrillDownLevel1ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedAtomics());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel1Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel1Controller/toDate")
    public ResponseEntity<Date> apiPharmacydailystockdrilldownlevel1controllerTodate() {
        PharmacyDailyStockDrillDownLevel1Controller bean = pharmacyDailyStockDrillDownLevel1ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel1Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel1Controller/fromDate")
    public ResponseEntity<Date> apiPharmacydailystockdrilldownlevel1controllerFromdate() {
        PharmacyDailyStockDrillDownLevel1Controller bean = pharmacyDailyStockDrillDownLevel1ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel1Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyDailyStockDrillDownLevel1Controller/navigateToLevel1")
    public ResponseEntity<Void> apiPharmacydailystockdrilldownlevel1controllerNavigatetolevel1() {
        PharmacyDailyStockDrillDownLevel1Controller bean = pharmacyDailyStockDrillDownLevel1ControllerProvider.getObject();
        bean.navigateToLevel1();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyDailyStockDrillDownLevel1Controller (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyDailyStockDrillDownLevel1Controller/availableAtomics")
    public ResponseEntity<List<BillTypeAtomic>> apiPharmacydailystockdrilldownlevel1controllerAvailableatomics() {
        PharmacyDailyStockDrillDownLevel1Controller bean = pharmacyDailyStockDrillDownLevel1ControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAvailableAtomics());
    }
}
