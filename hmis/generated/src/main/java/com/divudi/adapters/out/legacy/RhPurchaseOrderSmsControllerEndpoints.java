package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PurchaseOrderSmsController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPurchaseOrderSmsControllerEndpoints {

    private final ObjectProvider<PurchaseOrderSmsController> purchaseOrderSmsControllerProvider;

    public RhPurchaseOrderSmsControllerEndpoints(ObjectProvider<PurchaseOrderSmsController> purchaseOrderSmsControllerProvider) {
        this.purchaseOrderSmsControllerProvider = purchaseOrderSmsControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderSmsController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/purchaseOrderSmsController/sendSms")
    public ResponseEntity<Void> apiPurchaseordersmscontrollerSendsms(@RequestBody PurchaseOrderSmsControllerSendSmsRequest body) {
        ConversationRuntime.ensureViewConversation();
        PurchaseOrderSmsController bean = purchaseOrderSmsControllerProvider.getObject();
        bean.setSmsMessage(body.smsMessage());
        bean.setSmsNumber(body.smsNumber());
        bean.sendSms();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PurchaseOrderSmsControllerSendSmsRequest(String smsMessage, String smsNumber) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderSmsController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/purchaseOrderSmsController/supplierName")
    public ResponseEntity<String> apiPurchaseordersmscontrollerSuppliername() {
        ConversationRuntime.ensureViewConversation();
        PurchaseOrderSmsController bean = purchaseOrderSmsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSupplierName());
    }
}
