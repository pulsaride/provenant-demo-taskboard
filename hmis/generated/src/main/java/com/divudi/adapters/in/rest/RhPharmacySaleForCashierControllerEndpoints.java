package com.divudi.adapters.in.rest;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacySaleForCashierControllerEndpoints {

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/pharmacySaleForCashierController/navigateToPharmacyBillForCashierFromMenu")
    public ResponseEntity<?> apiPharmacysaleforcashiercontrollerNavigatetopharmacybillforcashierfrommenu() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController/navigateToPharmacyBillForCashierFromMenu (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController/billItem")
    public ResponseEntity<?> apiPharmacysaleforcashiercontrollerBillitem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController/billItem (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/pharmacySaleForCashierController/navigateToPharmacyBillForCashier")
    public ResponseEntity<?> apiPharmacysaleforcashiercontrollerNavigatetopharmacybillforcashier() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController/navigateToPharmacyBillForCashier (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController/comment")
    public ResponseEntity<?> apiPharmacysaleforcashiercontrollerComment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController/comment (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController/paymentMethod")
    public ResponseEntity<?> apiPharmacysaleforcashiercontrollerPaymentmethod() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController/paymentMethod (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController/balance")
    public ResponseEntity<?> apiPharmacysaleforcashiercontrollerBalance() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController/balance (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/pharmacySaleForCashierController/cashPaid")
    public ResponseEntity<?> apiPharmacysaleforcashiercontrollerCashpaid() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/pharmacySaleForCashierController/cashPaid (bean_lifecycle_callback_not_carried)");
    }
}
