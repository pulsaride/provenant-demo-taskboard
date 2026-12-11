package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardAdditionalChargeController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardAdditionalChargeControllerEndpoints {

    private final ObjectProvider<InwardAdditionalChargeController> inwardAdditionalChargeControllerProvider;

    public RhInwardAdditionalChargeControllerEndpoints(ObjectProvider<InwardAdditionalChargeController> inwardAdditionalChargeControllerProvider) {
        this.inwardAdditionalChargeControllerProvider = inwardAdditionalChargeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardAdditionalChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardAdditionalChargeController/navigateToAddOutsideChargeFromMenu")
    public ResponseEntity<Void> apiInwardadditionalchargecontrollerNavigatetoaddoutsidechargefrommenu() {
        InwardAdditionalChargeController bean = inwardAdditionalChargeControllerProvider.getObject();
        bean.navigateToAddOutsideChargeFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardAdditionalChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardAdditionalChargeController/itemComment")
    public ResponseEntity<String> apiInwardadditionalchargecontrollerItemcomment() {
        InwardAdditionalChargeController bean = inwardAdditionalChargeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getItemComment());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardAdditionalChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardAdditionalChargeController/navigateToAddOutsideChargeFromInpatientProfile")
    public ResponseEntity<Void> apiInwardadditionalchargecontrollerNavigatetoaddoutsidechargefrominpatientprofile() {
        InwardAdditionalChargeController bean = inwardAdditionalChargeControllerProvider.getObject();
        bean.navigateToAddOutsideChargeFromInpatientProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardAdditionalChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardAdditionalChargeController/a4Paper")
    public ResponseEntity<Boolean> apiInwardadditionalchargecontrollerA4paper() {
        InwardAdditionalChargeController bean = inwardAdditionalChargeControllerProvider.getObject();
        return ResponseEntity.ok(bean.isA4Paper());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardAdditionalChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardAdditionalChargeController/fiveFivePaper")
    public ResponseEntity<Boolean> apiInwardadditionalchargecontrollerFivefivepaper() {
        InwardAdditionalChargeController bean = inwardAdditionalChargeControllerProvider.getObject();
        return ResponseEntity.ok(bean.isFiveFivePaper());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardAdditionalChargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardAdditionalChargeController/posPaper")
    public ResponseEntity<Boolean> apiInwardadditionalchargecontrollerPospaper() {
        InwardAdditionalChargeController bean = inwardAdditionalChargeControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPosPaper());
    }
}
