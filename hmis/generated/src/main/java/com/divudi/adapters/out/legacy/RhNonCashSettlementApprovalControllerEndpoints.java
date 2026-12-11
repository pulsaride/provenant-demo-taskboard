package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.cashTransaction.NonCashSettlementApprovalController;
import com.divudi.domain.core.data.RequestStatus;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhNonCashSettlementApprovalControllerEndpoints {

    private final ObjectProvider<NonCashSettlementApprovalController> nonCashSettlementApprovalControllerProvider;

    public RhNonCashSettlementApprovalControllerEndpoints(ObjectProvider<NonCashSettlementApprovalController> nonCashSettlementApprovalControllerProvider) {
        this.nonCashSettlementApprovalControllerProvider = nonCashSettlementApprovalControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.NonCashSettlementApprovalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/nonCashSettlementApprovalController/selectedTotal")
    public ResponseEntity<Double> apiNoncashsettlementapprovalcontrollerSelectedtotal() {
        ConversationRuntime.ensureViewConversation();
        NonCashSettlementApprovalController bean = nonCashSettlementApprovalControllerProvider.getObject();
        bean.init();
        return ResponseEntity.ok(bean.getSelectedTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.NonCashSettlementApprovalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/nonCashSettlementApprovalController/toDate")
    public ResponseEntity<Date> apiNoncashsettlementapprovalcontrollerTodate() {
        ConversationRuntime.ensureViewConversation();
        NonCashSettlementApprovalController bean = nonCashSettlementApprovalControllerProvider.getObject();
        bean.init();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.NonCashSettlementApprovalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/nonCashSettlementApprovalController/navigateToApprovals")
    public ResponseEntity<Void> apiNoncashsettlementapprovalcontrollerNavigatetoapprovals() {
        ConversationRuntime.ensureViewConversation();
        NonCashSettlementApprovalController bean = nonCashSettlementApprovalControllerProvider.getObject();
        bean.navigateToApprovals();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.NonCashSettlementApprovalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/nonCashSettlementApprovalController/rejectReason")
    public ResponseEntity<String> apiNoncashsettlementapprovalcontrollerRejectreason() {
        ConversationRuntime.ensureViewConversation();
        NonCashSettlementApprovalController bean = nonCashSettlementApprovalControllerProvider.getObject();
        bean.init();
        return ResponseEntity.ok(bean.getRejectReason());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.NonCashSettlementApprovalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/nonCashSettlementApprovalController/status")
    public ResponseEntity<RequestStatus> apiNoncashsettlementapprovalcontrollerStatus() {
        ConversationRuntime.ensureViewConversation();
        NonCashSettlementApprovalController bean = nonCashSettlementApprovalControllerProvider.getObject();
        bean.init();
        return ResponseEntity.ok(bean.getStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.NonCashSettlementApprovalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/nonCashSettlementApprovalController/fromDate")
    public ResponseEntity<Date> apiNoncashsettlementapprovalcontrollerFromdate() {
        ConversationRuntime.ensureViewConversation();
        NonCashSettlementApprovalController bean = nonCashSettlementApprovalControllerProvider.getObject();
        bean.init();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.NonCashSettlementApprovalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/nonCashSettlementApprovalController/statuses")
    public ResponseEntity<List<Map<String, String>>> apiNoncashsettlementapprovalcontrollerStatuses() {
        ConversationRuntime.ensureViewConversation();
        NonCashSettlementApprovalController bean = nonCashSettlementApprovalControllerProvider.getObject();
        bean.init();
        var optionSource = bean.getStatuses();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.NonCashSettlementApprovalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/nonCashSettlementApprovalController/approve")
    public ResponseEntity<Void> apiNoncashsettlementapprovalcontrollerApprove() {
        ConversationRuntime.ensureViewConversation();
        NonCashSettlementApprovalController bean = nonCashSettlementApprovalControllerProvider.getObject();
        bean.approve();
        return ResponseEntity.noContent().build();
    }
}
