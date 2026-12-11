package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StorePurchaseOrderRequestController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStorePurchaseOrderRequestControllerEndpoints {

    private final ObjectProvider<StorePurchaseOrderRequestController> storePurchaseOrderRequestControllerProvider;

    public RhStorePurchaseOrderRequestControllerEndpoints(ObjectProvider<StorePurchaseOrderRequestController> storePurchaseOrderRequestControllerProvider) {
        this.storePurchaseOrderRequestControllerProvider = storePurchaseOrderRequestControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StorePurchaseOrderRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storePurchaseOrderRequestController/recreate")
    public ResponseEntity<Void> apiStorepurchaseorderrequestcontrollerRecreate() {
        StorePurchaseOrderRequestController bean = storePurchaseOrderRequestControllerProvider.getObject();
        bean.recreate();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StorePurchaseOrderRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storePurchaseOrderRequestController/navigateToUpdatePurchaseOrder")
    public ResponseEntity<Void> apiStorepurchaseorderrequestcontrollerNavigatetoupdatepurchaseorder() {
        StorePurchaseOrderRequestController bean = storePurchaseOrderRequestControllerProvider.getObject();
        bean.navigateToUpdatePurchaseOrder();
        return ResponseEntity.noContent().build();
    }
}
