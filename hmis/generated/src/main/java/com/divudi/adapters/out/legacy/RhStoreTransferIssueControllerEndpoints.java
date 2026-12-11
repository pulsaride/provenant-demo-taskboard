package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreTransferIssueController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreTransferIssueControllerEndpoints {

    private final ObjectProvider<StoreTransferIssueController> storeTransferIssueControllerProvider;

    public RhStoreTransferIssueControllerEndpoints(ObjectProvider<StoreTransferIssueController> storeTransferIssueControllerProvider) {
        this.storeTransferIssueControllerProvider = storeTransferIssueControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreTransferIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeTransferIssueController/navigateToStoreIssueForRequests")
    public ResponseEntity<Void> apiStoretransferissuecontrollerNavigatetostoreissueforrequests() {
        StoreTransferIssueController bean = storeTransferIssueControllerProvider.getObject();
        bean.navigateToStoreIssueForRequests();
        return ResponseEntity.noContent().build();
    }
}
