package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.ItemRequestApprovalController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhItemRequestApprovalControllerEndpoints {

    private final ObjectProvider<ItemRequestApprovalController> itemRequestApprovalControllerProvider;

    public RhItemRequestApprovalControllerEndpoints(ObjectProvider<ItemRequestApprovalController> itemRequestApprovalControllerProvider) {
        this.itemRequestApprovalControllerProvider = itemRequestApprovalControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.ItemRequestApprovalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/itemRequestApprovalController/navigateToPendingRequests")
    public ResponseEntity<Void> apiItemrequestapprovalcontrollerNavigatetopendingrequests() {
        ItemRequestApprovalController bean = itemRequestApprovalControllerProvider.getObject();
        bean.navigateToPendingRequests();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.ItemRequestApprovalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/itemRequestApprovalController/rejectionReason")
    public ResponseEntity<String> apiItemrequestapprovalcontrollerRejectionreason() {
        ItemRequestApprovalController bean = itemRequestApprovalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRejectionReason());
    }
}
