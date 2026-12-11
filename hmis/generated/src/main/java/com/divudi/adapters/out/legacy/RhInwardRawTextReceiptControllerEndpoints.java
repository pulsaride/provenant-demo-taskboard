package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardRawTextReceiptController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardRawTextReceiptControllerEndpoints {

    private final ObjectProvider<InwardRawTextReceiptController> inwardRawTextReceiptControllerProvider;

    public RhInwardRawTextReceiptControllerEndpoints(ObjectProvider<InwardRawTextReceiptController> inwardRawTextReceiptControllerProvider) {
        this.inwardRawTextReceiptControllerProvider = inwardRawTextReceiptControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardRawTextReceiptController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardRawTextReceiptController/saveSettings")
    public ResponseEntity<Void> apiInwardrawtextreceiptcontrollerSavesettings() {
        InwardRawTextReceiptController bean = inwardRawTextReceiptControllerProvider.getObject();
        bean.saveSettings();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardRawTextReceiptController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardRawTextReceiptController/lineWidth")
    public ResponseEntity<Long> apiInwardrawtextreceiptcontrollerLinewidth() {
        InwardRawTextReceiptController bean = inwardRawTextReceiptControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLineWidth());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardRawTextReceiptController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardRawTextReceiptController/streamPrintAgentZip")
    public ResponseEntity<Void> apiInwardrawtextreceiptcontrollerStreamprintagentzip() {
        InwardRawTextReceiptController bean = inwardRawTextReceiptControllerProvider.getObject();
        bean.streamPrintAgentZip();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardRawTextReceiptController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardRawTextReceiptController/topMarginLines")
    public ResponseEntity<Long> apiInwardrawtextreceiptcontrollerTopmarginlines() {
        InwardRawTextReceiptController bean = inwardRawTextReceiptControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTopMarginLines());
    }
}
