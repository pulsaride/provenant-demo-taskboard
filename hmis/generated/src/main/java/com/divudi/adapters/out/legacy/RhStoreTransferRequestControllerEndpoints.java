package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreTransferRequestController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreTransferRequestControllerEndpoints {

    private final ObjectProvider<StoreTransferRequestController> storeTransferRequestControllerProvider;

    public RhStoreTransferRequestControllerEndpoints(ObjectProvider<StoreTransferRequestController> storeTransferRequestControllerProvider) {
        this.storeTransferRequestControllerProvider = storeTransferRequestControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreTransferRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeTransferRequestController/recreate")
    public ResponseEntity<Void> apiStoretransferrequestcontrollerRecreate() {
        StoreTransferRequestController bean = storeTransferRequestControllerProvider.getObject();
        bean.recreate();
        return ResponseEntity.noContent().build();
    }
}
