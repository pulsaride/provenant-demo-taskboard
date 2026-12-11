package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StorePurchaseController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStorePurchaseControllerEndpoints {

    private final ObjectProvider<StorePurchaseController> storePurchaseControllerProvider;

    public RhStorePurchaseControllerEndpoints(ObjectProvider<StorePurchaseController> storePurchaseControllerProvider) {
        this.storePurchaseControllerProvider = storePurchaseControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StorePurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storePurchaseController/frmDate")
    public ResponseEntity<Date> apiStorepurchasecontrollerFrmdate() {
        StorePurchaseController bean = storePurchaseControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFrmDate());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StorePurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storePurchaseController/makeNull")
    public ResponseEntity<Void> apiStorepurchasecontrollerMakenull() {
        StorePurchaseController bean = storePurchaseControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StorePurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storePurchaseController/total")
    public ResponseEntity<Double> apiStorepurchasecontrollerTotal() {
        StorePurchaseController bean = storePurchaseControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StorePurchaseController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storePurchaseController/toDate")
    public ResponseEntity<Date> apiStorepurchasecontrollerTodate() {
        StorePurchaseController bean = storePurchaseControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
