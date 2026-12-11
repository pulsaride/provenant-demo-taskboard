package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardServiceRefundController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardServiceRefundControllerEndpoints {

    private final ObjectProvider<InwardServiceRefundController> inwardServiceRefundControllerProvider;

    public RhInwardServiceRefundControllerEndpoints(ObjectProvider<InwardServiceRefundController> inwardServiceRefundControllerProvider) {
        this.inwardServiceRefundControllerProvider = inwardServiceRefundControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardServiceRefundController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardServiceRefundController/navigateBackToReprint")
    public ResponseEntity<Void> apiInwardservicerefundcontrollerNavigatebacktoreprint(@RequestBody InwardServiceRefundControllerNavigateBackToReprintRequest body) {
        ConversationRuntime.ensureViewConversation();
        InwardServiceRefundController bean = inwardServiceRefundControllerProvider.getObject();
        bean.setComment(body.comment());
        bean.navigateBackToReprint();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardServiceRefundControllerNavigateBackToReprintRequest(String comment) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardServiceRefundController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardServiceRefundController/navigateBackToInpatientProfile")
    public ResponseEntity<Void> apiInwardservicerefundcontrollerNavigatebacktoinpatientprofile(@RequestBody InwardServiceRefundControllerNavigateBackToInpatientProfileRequest body) {
        ConversationRuntime.ensureViewConversation();
        InwardServiceRefundController bean = inwardServiceRefundControllerProvider.getObject();
        bean.setComment(body.comment());
        bean.navigateBackToInpatientProfile();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardServiceRefundControllerNavigateBackToInpatientProfileRequest(String comment) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardServiceRefundController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardServiceRefundController/navigateToInwardServiceSearch")
    public ResponseEntity<Void> apiInwardservicerefundcontrollerNavigatetoinwardservicesearch(@RequestBody InwardServiceRefundControllerNavigateToInwardServiceSearchRequest body) {
        ConversationRuntime.ensureViewConversation();
        InwardServiceRefundController bean = inwardServiceRefundControllerProvider.getObject();
        bean.setComment(body.comment());
        bean.navigateToInwardServiceSearch();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardServiceRefundControllerNavigateToInwardServiceSearchRequest(String comment) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardServiceRefundController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardServiceRefundController/refundAmount")
    public ResponseEntity<Double> apiInwardservicerefundcontrollerRefundamount() {
        ConversationRuntime.ensureViewConversation();
        InwardServiceRefundController bean = inwardServiceRefundControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefundAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardServiceRefundController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardServiceRefundController/refundInwardServiceBill")
    public ResponseEntity<Void> apiInwardservicerefundcontrollerRefundinwardservicebill(@RequestBody InwardServiceRefundControllerRefundInwardServiceBillRequest body) {
        ConversationRuntime.ensureViewConversation();
        InwardServiceRefundController bean = inwardServiceRefundControllerProvider.getObject();
        bean.setComment(body.comment());
        bean.refundInwardServiceBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardServiceRefundControllerRefundInwardServiceBillRequest(String comment) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardServiceRefundController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardServiceRefundController/calculateRefundTotal")
    public ResponseEntity<Void> apiInwardservicerefundcontrollerCalculaterefundtotal(@RequestBody InwardServiceRefundControllerCalculateRefundTotalRequest body) {
        ConversationRuntime.ensureViewConversation();
        InwardServiceRefundController bean = inwardServiceRefundControllerProvider.getObject();
        bean.setComment(body.comment());
        bean.calculateRefundTotal();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardServiceRefundControllerCalculateRefundTotalRequest(String comment) {}
}
