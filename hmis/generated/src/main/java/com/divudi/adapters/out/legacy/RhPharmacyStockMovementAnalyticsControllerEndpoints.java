package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyStockMovementAnalyticsController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyStockMovementAnalyticsControllerEndpoints {

    private final ObjectProvider<PharmacyStockMovementAnalyticsController> pharmacyStockMovementAnalyticsControllerProvider;

    public RhPharmacyStockMovementAnalyticsControllerEndpoints(ObjectProvider<PharmacyStockMovementAnalyticsController> pharmacyStockMovementAnalyticsControllerProvider) {
        this.pharmacyStockMovementAnalyticsControllerProvider = pharmacyStockMovementAnalyticsControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockMovementAnalyticsController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/pharmacyStockMovementAnalyticsController/navigateToStockMovementTimeline")
    public ResponseEntity<Void> apiPharmacystockmovementanalyticscontrollerNavigatetostockmovementtimeline() {
        ConversationRuntime.ensureViewConversation();
        PharmacyStockMovementAnalyticsController bean = pharmacyStockMovementAnalyticsControllerProvider.getObject();
        bean.navigateToStockMovementTimeline();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockMovementAnalyticsController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyStockMovementAnalyticsController/scopeLabel3")
    public ResponseEntity<String> apiPharmacystockmovementanalyticscontrollerScopelabel3() {
        ConversationRuntime.ensureViewConversation();
        PharmacyStockMovementAnalyticsController bean = pharmacyStockMovementAnalyticsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getScopeLabel3());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockMovementAnalyticsController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyStockMovementAnalyticsController/scopeLabel1")
    public ResponseEntity<String> apiPharmacystockmovementanalyticscontrollerScopelabel1() {
        ConversationRuntime.ensureViewConversation();
        PharmacyStockMovementAnalyticsController bean = pharmacyStockMovementAnalyticsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getScopeLabel1());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockMovementAnalyticsController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyStockMovementAnalyticsController/scopeLabel2")
    public ResponseEntity<String> apiPharmacystockmovementanalyticscontrollerScopelabel2() {
        ConversationRuntime.ensureViewConversation();
        PharmacyStockMovementAnalyticsController bean = pharmacyStockMovementAnalyticsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getScopeLabel2());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyStockMovementAnalyticsController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyStockMovementAnalyticsController/clearBatchFilter")
    public ResponseEntity<Void> apiPharmacystockmovementanalyticscontrollerClearbatchfilter() {
        ConversationRuntime.ensureViewConversation();
        PharmacyStockMovementAnalyticsController bean = pharmacyStockMovementAnalyticsControllerProvider.getObject();
        bean.clearBatchFilter();
        return ResponseEntity.noContent().build();
    }
}
