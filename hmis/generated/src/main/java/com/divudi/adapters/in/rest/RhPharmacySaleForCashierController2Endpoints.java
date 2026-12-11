package com.divudi.adapters.in.rest;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacySaleForCashierController2Endpoints {

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController2/balance")
    public ResponseEntity<?> apiPharmacysaleforcashiercontroller2Balance() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController2/balance (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController2/paymentMethod")
    public ResponseEntity<?> apiPharmacysaleforcashiercontroller2Paymentmethod() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController2/paymentMethod (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/pharmacySaleForCashierController2/navigateToPharmacyBillForCashier")
    public ResponseEntity<?> apiPharmacysaleforcashiercontroller2Navigatetopharmacybillforcashier() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController2/navigateToPharmacyBillForCashier (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController2/cashPaid")
    public ResponseEntity<?> apiPharmacysaleforcashiercontroller2Cashpaid() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController2/cashPaid (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController2/comment")
    public ResponseEntity<?> apiPharmacysaleforcashiercontroller2Comment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController2/comment (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController2/billItem")
    public ResponseEntity<?> apiPharmacysaleforcashiercontroller2Billitem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController2/billItem (bean_lifecycle_callback_not_carried)");
    }
}
