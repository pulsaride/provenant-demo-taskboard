package com.divudi.adapters.in.rest;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyBatchChangeControllerEndpoints {

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: served_getter_not_emitted: /api/pharmacyBatchChangeController/targetBatchOptions -> com.divudi.bean.pharmacy.PharmacyBatchChangeController.getTargetBatchOptions)
    @GetMapping("/api/pharmacyBatchChangeController/targetBatchOptions")
    public ResponseEntity<?> apiPharmacybatchchangecontrollerTargetbatchoptions() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter not emitted for /api/pharmacyBatchChangeController/targetBatchOptions (served_getter_not_emitted)");
    }
}
