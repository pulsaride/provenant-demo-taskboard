package com.divudi.adapters.in.rest;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacySaleForCashierController3Endpoints {

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController3/billItem")
    public ResponseEntity<?> apiPharmacysaleforcashiercontroller3Billitem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController3/billItem (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/pharmacySaleForCashierController3/navigateToPharmacyBillForCashier")
    public ResponseEntity<?> apiPharmacysaleforcashiercontroller3Navigatetopharmacybillforcashier() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController3/navigateToPharmacyBillForCashier (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController3/comment")
    public ResponseEntity<?> apiPharmacysaleforcashiercontroller3Comment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController3/comment (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController3/paymentMethod")
    public ResponseEntity<?> apiPharmacysaleforcashiercontroller3Paymentmethod() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController3/paymentMethod (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController3/balance")
    public ResponseEntity<?> apiPharmacysaleforcashiercontroller3Balance() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController3/balance (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController3/cashPaid")
    public ResponseEntity<?> apiPharmacysaleforcashiercontroller3Cashpaid() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController3/cashPaid (bean_lifecycle_callback_not_carried)");
    }
}
