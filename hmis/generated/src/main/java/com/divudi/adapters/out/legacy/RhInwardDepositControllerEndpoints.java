package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.inward.InwardDepositController;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardDepositControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<InwardDepositController> inwardDepositControllerProvider;

    public RhInwardDepositControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<InwardDepositController> inwardDepositControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.inwardDepositControllerProvider = inwardDepositControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDepositController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardDepositController/due")
    public ResponseEntity<Double> apiInwarddepositcontrollerDue() {
        InwardDepositController bean = inwardDepositControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDepositController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardDepositController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiInwarddepositcontrollerPaymentmethod() {
        InwardDepositController bean = inwardDepositControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDepositController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/inwardDepositController/comment")
    public ResponseEntity<String> apiInwarddepositcontrollerComment() {
        InwardDepositController bean = inwardDepositControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDepositController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardDepositController/bhtListener")
    public ResponseEntity<Void> apiInwarddepositcontrollerBhtlistener() {
        InwardDepositController bean = inwardDepositControllerProvider.getObject();
        bean.bhtListener();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardDepositController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardDepositController/updatePaymentData")
    public ResponseEntity<Void> apiInwarddepositcontrollerUpdatepaymentdata(@RequestBody PaymentMethod body) {
        InwardDepositController bean = inwardDepositControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsForIwardDeposit();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setPaymentMethod(body);
        bean.updatePaymentData();
        return ResponseEntity.noContent().build();
    }
}
