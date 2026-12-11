package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.GrnCostingController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhGrnCostingControllerEndpoints {

    private final ObjectProvider<GrnCostingController> grnCostingControllerProvider;

    public RhGrnCostingControllerEndpoints(ObjectProvider<GrnCostingController> grnCostingControllerProvider) {
        this.grnCostingControllerProvider = grnCostingControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnCostingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/grnCostingController/insTotal")
    public ResponseEntity<Double> apiGrncostingcontrollerInstotal() {
        GrnCostingController bean = grnCostingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInsTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnCostingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/grnCostingController/difference")
    public ResponseEntity<Double> apiGrncostingcontrollerDifference() {
        GrnCostingController bean = grnCostingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDifference());
    }
}
