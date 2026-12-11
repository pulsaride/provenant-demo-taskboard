package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.DirectPurchaseReturnWorkflowController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDirectPurchaseReturnWorkflowControllerEndpoints {

    private final ObjectProvider<DirectPurchaseReturnWorkflowController> directPurchaseReturnWorkflowControllerProvider;

    public RhDirectPurchaseReturnWorkflowControllerEndpoints(ObjectProvider<DirectPurchaseReturnWorkflowController> directPurchaseReturnWorkflowControllerProvider) {
        this.directPurchaseReturnWorkflowControllerProvider = directPurchaseReturnWorkflowControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectPurchaseReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/directPurchaseReturnWorkflowController/fillDirectPurchaseReturnsToFinalize")
    public ResponseEntity<Void> apiDirectpurchasereturnworkflowcontrollerFilldirectpurchasereturnstofinalize() {
        DirectPurchaseReturnWorkflowController bean = directPurchaseReturnWorkflowControllerProvider.getObject();
        bean.fillDirectPurchaseReturnsToFinalize();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectPurchaseReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/directPurchaseReturnWorkflowController/fillDirectPurchaseReturnsToApprove")
    public ResponseEntity<Void> apiDirectpurchasereturnworkflowcontrollerFilldirectpurchasereturnstoapprove() {
        DirectPurchaseReturnWorkflowController bean = directPurchaseReturnWorkflowControllerProvider.getObject();
        bean.fillDirectPurchaseReturnsToApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectPurchaseReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/directPurchaseReturnWorkflowController/navigateToUpdateDirectPurchaseReturn")
    public ResponseEntity<Void> apiDirectpurchasereturnworkflowcontrollerNavigatetoupdatedirectpurchasereturn() {
        DirectPurchaseReturnWorkflowController bean = directPurchaseReturnWorkflowControllerProvider.getObject();
        bean.navigateToUpdateDirectPurchaseReturn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectPurchaseReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/directPurchaseReturnWorkflowController/navigateToCreateDirectPurchaseReturnFromPurchase")
    public ResponseEntity<Void> apiDirectpurchasereturnworkflowcontrollerNavigatetocreatedirectpurchasereturnfrompurchase() {
        DirectPurchaseReturnWorkflowController bean = directPurchaseReturnWorkflowControllerProvider.getObject();
        bean.navigateToCreateDirectPurchaseReturnFromPurchase();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectPurchaseReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/directPurchaseReturnWorkflowController/fillAllFinalizedDirectPurchaseReturns")
    public ResponseEntity<Void> apiDirectpurchasereturnworkflowcontrollerFillallfinalizeddirectpurchasereturns() {
        DirectPurchaseReturnWorkflowController bean = directPurchaseReturnWorkflowControllerProvider.getObject();
        bean.fillAllFinalizedDirectPurchaseReturns();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectPurchaseReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/directPurchaseReturnWorkflowController/navigateToDirectPurchaseReturnApproval")
    public ResponseEntity<Void> apiDirectpurchasereturnworkflowcontrollerNavigatetodirectpurchasereturnapproval() {
        DirectPurchaseReturnWorkflowController bean = directPurchaseReturnWorkflowControllerProvider.getObject();
        bean.navigateToDirectPurchaseReturnApproval();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectPurchaseReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/directPurchaseReturnWorkflowController/fillApprovedDirectPurchaseReturns")
    public ResponseEntity<Void> apiDirectpurchasereturnworkflowcontrollerFillapproveddirectpurchasereturns() {
        DirectPurchaseReturnWorkflowController bean = directPurchaseReturnWorkflowControllerProvider.getObject();
        bean.fillApprovedDirectPurchaseReturns();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectPurchaseReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/directPurchaseReturnWorkflowController/makeListNull")
    public ResponseEntity<Void> apiDirectpurchasereturnworkflowcontrollerMakelistnull() {
        DirectPurchaseReturnWorkflowController bean = directPurchaseReturnWorkflowControllerProvider.getObject();
        bean.makeListNull();
        return ResponseEntity.noContent().build();
    }
}
