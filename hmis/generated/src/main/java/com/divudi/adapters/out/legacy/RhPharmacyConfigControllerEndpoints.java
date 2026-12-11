package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyConfigController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyConfigControllerEndpoints {

    private final ObjectProvider<PharmacyConfigController> pharmacyConfigControllerProvider;

    public RhPharmacyConfigControllerEndpoints(ObjectProvider<PharmacyConfigController> pharmacyConfigControllerProvider) {
        this.pharmacyConfigControllerProvider = pharmacyConfigControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyConfigController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyConfigController/loadCurrentConfig")
    public ResponseEntity<Void> apiPharmacyconfigcontrollerLoadcurrentconfig() {
        PharmacyConfigController bean = pharmacyConfigControllerProvider.getObject();
        bean.loadCurrentConfig();
        return ResponseEntity.noContent().build();
    }
}
