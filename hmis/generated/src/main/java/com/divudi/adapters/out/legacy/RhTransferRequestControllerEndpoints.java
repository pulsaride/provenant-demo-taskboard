package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.TransferRequestController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTransferRequestControllerEndpoints {

    private final ObjectProvider<TransferRequestController> transferRequestControllerProvider;

    public RhTransferRequestControllerEndpoints(ObjectProvider<TransferRequestController> transferRequestControllerProvider) {
        this.transferRequestControllerProvider = transferRequestControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferRequestController/navigateToApproveRequestById")
    public ResponseEntity<Void> apiTransferrequestcontrollerNavigatetoapproverequestbyid() {
        TransferRequestController bean = transferRequestControllerProvider.getObject();
        bean.navigateToApproveRequestById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferRequestController/navigateToCreateANewTransferRequest")
    public ResponseEntity<Void> apiTransferrequestcontrollerNavigatetocreateanewtransferrequest() {
        TransferRequestController bean = transferRequestControllerProvider.getObject();
        bean.navigateToCreateANewTransferRequest();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferRequestController/navigateToViewApprovedRequestById")
    public ResponseEntity<Void> apiTransferrequestcontrollerNavigatetoviewapprovedrequestbyid() {
        TransferRequestController bean = transferRequestControllerProvider.getObject();
        bean.navigateToViewApprovedRequestById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/transferRequestController/rejectTransferRequestBill")
    public ResponseEntity<Void> apiTransferrequestcontrollerRejecttransferrequestbill(@RequestBody String body) {
        TransferRequestController bean = transferRequestControllerProvider.getObject();
        bean.setRejectionReason(body);
        bean.rejectTransferRequestBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferRequestController/changeDepartmentType")
    public ResponseEntity<Void> apiTransferrequestcontrollerChangedepartmenttype() {
        TransferRequestController bean = transferRequestControllerProvider.getObject();
        bean.changeDepartmentType();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferRequestController/approveTransferRequestBill")
    public ResponseEntity<Void> apiTransferrequestcontrollerApprovetransferrequestbill(@RequestBody String body) {
        TransferRequestController bean = transferRequestControllerProvider.getObject();
        bean.setRejectionReason(body);
        bean.approveTransferRequestBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferRequestController/navigateToEditRequestById")
    public ResponseEntity<Void> apiTransferrequestcontrollerNavigatetoeditrequestbyid() {
        TransferRequestController bean = transferRequestControllerProvider.getObject();
        bean.navigateToEditRequestById();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferRequestController/onCurrentQtyChange")
    public ResponseEntity<Void> apiTransferrequestcontrollerOncurrentqtychange() {
        TransferRequestController bean = transferRequestControllerProvider.getObject();
        bean.onCurrentQtyChange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/transferRequestController/rejectionReason")
    public ResponseEntity<String> apiTransferrequestcontrollerRejectionreason() {
        TransferRequestController bean = transferRequestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRejectionReason());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferRequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferRequestController/navigateToEditRequest")
    public ResponseEntity<Void> apiTransferrequestcontrollerNavigatetoeditrequest() {
        TransferRequestController bean = transferRequestControllerProvider.getObject();
        bean.navigateToEditRequest();
        return ResponseEntity.noContent().build();
    }
}
