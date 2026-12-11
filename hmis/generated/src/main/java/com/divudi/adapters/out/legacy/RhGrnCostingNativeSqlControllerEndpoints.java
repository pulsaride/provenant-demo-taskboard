package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.GrnCostingNativeSqlController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhGrnCostingNativeSqlControllerEndpoints {

    private final ObjectProvider<GrnCostingNativeSqlController> grnCostingNativeSqlControllerProvider;

    public RhGrnCostingNativeSqlControllerEndpoints(ObjectProvider<GrnCostingNativeSqlController> grnCostingNativeSqlControllerProvider) {
        this.grnCostingNativeSqlControllerProvider = grnCostingNativeSqlControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnCostingNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnCostingNativeSqlController/navigateToResiveCostingWithSaveApprove")
    public ResponseEntity<Void> apiGrncostingnativesqlcontrollerNavigatetoresivecostingwithsaveapprove() {
        GrnCostingNativeSqlController bean = grnCostingNativeSqlControllerProvider.getObject();
        bean.navigateToResiveCostingWithSaveApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnCostingNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/grnCostingNativeSqlController/insTotal")
    public ResponseEntity<Double> apiGrncostingnativesqlcontrollerInstotal() {
        GrnCostingNativeSqlController bean = grnCostingNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInsTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnCostingNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/grnCostingNativeSqlController/difference")
    public ResponseEntity<Double> apiGrncostingnativesqlcontrollerDifference() {
        GrnCostingNativeSqlController bean = grnCostingNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDifference());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnCostingNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/grnCostingNativeSqlController/duplicateComment")
    public ResponseEntity<String> apiGrncostingnativesqlcontrollerDuplicatecomment() {
        GrnCostingNativeSqlController bean = grnCostingNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDuplicateComment());
    }
}
