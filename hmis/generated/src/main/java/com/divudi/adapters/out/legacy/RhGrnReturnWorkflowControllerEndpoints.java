package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.GrnReturnWorkflowController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhGrnReturnWorkflowControllerEndpoints {

    private final ObjectProvider<GrnReturnWorkflowController> grnReturnWorkflowControllerProvider;

    public RhGrnReturnWorkflowControllerEndpoints(ObjectProvider<GrnReturnWorkflowController> grnReturnWorkflowControllerProvider) {
        this.grnReturnWorkflowControllerProvider = grnReturnWorkflowControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/grnReturnWorkflowController/fillApprovedGrnReturns")
    public ResponseEntity<Void> apiGrnreturnworkflowcontrollerFillapprovedgrnreturns() {
        GrnReturnWorkflowController bean = grnReturnWorkflowControllerProvider.getObject();
        bean.fillApprovedGrnReturns();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/grnReturnWorkflowController/fillAllGrnReturns")
    public ResponseEntity<Void> apiGrnreturnworkflowcontrollerFillallgrnreturns() {
        GrnReturnWorkflowController bean = grnReturnWorkflowControllerProvider.getObject();
        bean.fillAllGrnReturns();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/grnReturnWorkflowController/fillGrnReturnsToFinalize")
    public ResponseEntity<Void> apiGrnreturnworkflowcontrollerFillgrnreturnstofinalize() {
        GrnReturnWorkflowController bean = grnReturnWorkflowControllerProvider.getObject();
        bean.fillGrnReturnsToFinalize();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/grnReturnWorkflowController/fillGrnReturnsToApprove")
    public ResponseEntity<Void> apiGrnreturnworkflowcontrollerFillgrnreturnstoapprove() {
        GrnReturnWorkflowController bean = grnReturnWorkflowControllerProvider.getObject();
        bean.fillGrnReturnsToApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnReturnWorkflowController/navigateToUpdateGrnReturn")
    public ResponseEntity<Void> apiGrnreturnworkflowcontrollerNavigatetoupdategrnreturn() {
        GrnReturnWorkflowController bean = grnReturnWorkflowControllerProvider.getObject();
        bean.navigateToUpdateGrnReturn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnReturnWorkflowController/navigateToGrnReturnApproval")
    public ResponseEntity<Void> apiGrnreturnworkflowcontrollerNavigatetogrnreturnapproval() {
        GrnReturnWorkflowController bean = grnReturnWorkflowControllerProvider.getObject();
        bean.navigateToGrnReturnApproval();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnReturnWorkflowController/cancelGrnReturnFromList")
    public ResponseEntity<Void> apiGrnreturnworkflowcontrollerCancelgrnreturnfromlist() {
        GrnReturnWorkflowController bean = grnReturnWorkflowControllerProvider.getObject();
        bean.cancelGrnReturnFromList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnReturnWorkflowController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/grnReturnWorkflowController/navigateToCreateGrnReturnFromGrn")
    public ResponseEntity<Void> apiGrnreturnworkflowcontrollerNavigatetocreategrnreturnfromgrn() {
        GrnReturnWorkflowController bean = grnReturnWorkflowControllerProvider.getObject();
        bean.navigateToCreateGrnReturnFromGrn();
        return ResponseEntity.noContent().build();
    }
}
