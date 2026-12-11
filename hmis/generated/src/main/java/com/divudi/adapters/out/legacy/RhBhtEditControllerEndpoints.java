package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.BhtEditController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhBhtEditControllerEndpoints {

    private final ObjectProvider<BhtEditController> bhtEditControllerProvider;

    public RhBhtEditControllerEndpoints(ObjectProvider<BhtEditController> bhtEditControllerProvider) {
        this.bhtEditControllerProvider = bhtEditControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtEditController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtEditController/navigateToEditPaymentDetails")
    public ResponseEntity<Void> apiBhteditcontrollerNavigatetoeditpaymentdetails() {
        BhtEditController bean = bhtEditControllerProvider.getObject();
        bean.navigateToEditPaymentDetails();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtEditController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtEditController/navigateToManageAllergies")
    public ResponseEntity<Void> apiBhteditcontrollerNavigatetomanageallergies() {
        BhtEditController bean = bhtEditControllerProvider.getObject();
        bean.navigateToManageAllergies();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtEditController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtEditController/comment")
    public ResponseEntity<String> apiBhteditcontrollerComment() {
        BhtEditController bean = bhtEditControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtEditController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtEditController/navigateToCancelAdmission")
    public ResponseEntity<Void> apiBhteditcontrollerNavigatetocanceladmission() {
        BhtEditController bean = bhtEditControllerProvider.getObject();
        bean.navigateToCancelAdmission();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtEditController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtEditController/listnerForPaymentMethodChange")
    public ResponseEntity<Void> apiBhteditcontrollerListnerforpaymentmethodchange() {
        BhtEditController bean = bhtEditControllerProvider.getObject();
        bean.listnerForPaymentMethodChange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtEditController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtEditController/cancelBht")
    public ResponseEntity<Void> apiBhteditcontrollerCancelbht(@RequestBody String body) {
        BhtEditController bean = bhtEditControllerProvider.getObject();
        bean.setComment(body);
        bean.cancelBht();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtEditController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtEditController/prepereForNew")
    public ResponseEntity<Void> apiBhteditcontrollerPreperefornew() {
        BhtEditController bean = bhtEditControllerProvider.getObject();
        bean.prepereForNew();
        return ResponseEntity.noContent().build();
    }
}
