package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.MedicationAdministrationStockSettlementController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhMedicationAdministrationStockSettlementControllerEndpoints {

    private final ObjectProvider<MedicationAdministrationStockSettlementController> medicationAdministrationStockSettlementControllerProvider;

    public RhMedicationAdministrationStockSettlementControllerEndpoints(ObjectProvider<MedicationAdministrationStockSettlementController> medicationAdministrationStockSettlementControllerProvider) {
        this.medicationAdministrationStockSettlementControllerProvider = medicationAdministrationStockSettlementControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.MedicationAdministrationStockSettlementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/medicationAdministrationStockSettlementController/settle")
    public ResponseEntity<Void> apiMedicationadministrationstocksettlementcontrollerSettle() {
        MedicationAdministrationStockSettlementController bean = medicationAdministrationStockSettlementControllerProvider.getObject();
        bean.settle();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.MedicationAdministrationStockSettlementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/medicationAdministrationStockSettlementController/navigateToSettle")
    public ResponseEntity<Void> apiMedicationadministrationstocksettlementcontrollerNavigatetosettle() {
        MedicationAdministrationStockSettlementController bean = medicationAdministrationStockSettlementControllerProvider.getObject();
        bean.navigateToSettle();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.MedicationAdministrationStockSettlementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/medicationAdministrationStockSettlementController/loadPendingRecords")
    public ResponseEntity<Void> apiMedicationadministrationstocksettlementcontrollerLoadpendingrecords() {
        MedicationAdministrationStockSettlementController bean = medicationAdministrationStockSettlementControllerProvider.getObject();
        bean.loadPendingRecords();
        return ResponseEntity.noContent().build();
    }
}
