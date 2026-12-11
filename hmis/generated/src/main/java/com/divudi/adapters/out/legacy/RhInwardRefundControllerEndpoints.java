package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardRefundController;
import com.divudi.core.data.PaymentMethod;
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
public class RhInwardRefundControllerEndpoints {

    private final ObjectProvider<InwardRefundController> inwardRefundControllerProvider;

    public RhInwardRefundControllerEndpoints(ObjectProvider<InwardRefundController> inwardRefundControllerProvider) {
        this.inwardRefundControllerProvider = inwardRefundControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardRefundController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardRefundController/paymentMethods")
    public ResponseEntity<List<Map<String, String>>> apiInwardrefundcontrollerPaymentmethods() {
        InwardRefundController bean = inwardRefundControllerProvider.getObject();
        var optionSource = bean.getPaymentMethods();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardRefundController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardRefundController/navigateToInwardDepositRefund")
    public ResponseEntity<Void> apiInwardrefundcontrollerNavigatetoinwarddepositrefund() {
        InwardRefundController bean = inwardRefundControllerProvider.getObject();
        bean.navigateToInwardDepositRefund();
        return ResponseEntity.noContent().build();
    }
}
