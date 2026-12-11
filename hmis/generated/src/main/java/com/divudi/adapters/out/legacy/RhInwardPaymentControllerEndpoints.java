package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.inward.InwardPaymentController;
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
public class RhInwardPaymentControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<InwardPaymentController> inwardPaymentControllerProvider;

    public RhInwardPaymentControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<InwardPaymentController> inwardPaymentControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.inwardPaymentControllerProvider = inwardPaymentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardPaymentController/updatePaymentData")
    public ResponseEntity<Void> apiInwardpaymentcontrollerUpdatepaymentdata(@RequestBody PaymentMethod body) {
        InwardPaymentController bean = inwardPaymentControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsForCopay();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setPaymentMethod(body);
        bean.updatePaymentData();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardPaymentController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiInwardpaymentcontrollerPaymentmethod() {
        InwardPaymentController bean = inwardPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPaymentController/navigateToInwardPatientCopayment")
    public ResponseEntity<Void> apiInwardpaymentcontrollerNavigatetoinwardpatientcopayment() {
        InwardPaymentController bean = inwardPaymentControllerProvider.getObject();
        bean.navigateToInwardPatientCopayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPaymentController/navigateToInwardDepositPayment")
    public ResponseEntity<Void> apiInwardpaymentcontrollerNavigatetoinwarddepositpayment() {
        InwardPaymentController bean = inwardPaymentControllerProvider.getObject();
        bean.navigateToInwardDepositPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardPaymentController/finalBillTotal")
    public ResponseEntity<Double> apiInwardpaymentcontrollerFinalbilltotal() {
        InwardPaymentController bean = inwardPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPaymentController/paymentMethods")
    public ResponseEntity<List<Map<String, String>>> apiInwardpaymentcontrollerPaymentmethods() {
        InwardPaymentController bean = inwardPaymentControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardPaymentController/navigateToPatientRefund")
    public ResponseEntity<Void> apiInwardpaymentcontrollerNavigatetopatientrefund() {
        InwardPaymentController bean = inwardPaymentControllerProvider.getObject();
        bean.navigateToPatientRefund();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPaymentController/comment")
    public ResponseEntity<String> apiInwardpaymentcontrollerComment() {
        InwardPaymentController bean = inwardPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardPaymentController/due")
    public ResponseEntity<Double> apiInwardpaymentcontrollerDue() {
        InwardPaymentController bean = inwardPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDue());
    }
}
