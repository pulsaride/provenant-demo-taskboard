package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.PostFinalBillInwardPaymentController;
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
public class RhPostFinalBillInwardPaymentControllerEndpoints {

    private final ObjectProvider<PostFinalBillInwardPaymentController> postFinalBillInwardPaymentControllerProvider;

    public RhPostFinalBillInwardPaymentControllerEndpoints(ObjectProvider<PostFinalBillInwardPaymentController> postFinalBillInwardPaymentControllerProvider) {
        this.postFinalBillInwardPaymentControllerProvider = postFinalBillInwardPaymentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PostFinalBillInwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/postFinalBillInwardPaymentController/liveBalanceDue")
    public ResponseEntity<Double> apiPostfinalbillinwardpaymentcontrollerLivebalancedue() {
        PostFinalBillInwardPaymentController bean = postFinalBillInwardPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLiveBalanceDue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PostFinalBillInwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/postFinalBillInwardPaymentController/cancelPostFinalPayment")
    public ResponseEntity<Void> apiPostfinalbillinwardpaymentcontrollerCancelpostfinalpayment() {
        PostFinalBillInwardPaymentController bean = postFinalBillInwardPaymentControllerProvider.getObject();
        bean.cancelPostFinalPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PostFinalBillInwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/postFinalBillInwardPaymentController/updatePaymentData")
    public ResponseEntity<Void> apiPostfinalbillinwardpaymentcontrollerUpdatepaymentdata(@RequestBody PaymentMethod body) {
        PostFinalBillInwardPaymentController bean = postFinalBillInwardPaymentControllerProvider.getObject();
        bean.setPaymentMethod(body);
        bean.updatePaymentData();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PostFinalBillInwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/postFinalBillInwardPaymentController/navigateToPostFinalPayment")
    public ResponseEntity<Void> apiPostfinalbillinwardpaymentcontrollerNavigatetopostfinalpayment() {
        PostFinalBillInwardPaymentController bean = postFinalBillInwardPaymentControllerProvider.getObject();
        bean.navigateToPostFinalPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PostFinalBillInwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/postFinalBillInwardPaymentController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPostfinalbillinwardpaymentcontrollerPaymentmethod() {
        PostFinalBillInwardPaymentController bean = postFinalBillInwardPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PostFinalBillInwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/postFinalBillInwardPaymentController/bhtListener")
    public ResponseEntity<Void> apiPostfinalbillinwardpaymentcontrollerBhtlistener() {
        PostFinalBillInwardPaymentController bean = postFinalBillInwardPaymentControllerProvider.getObject();
        bean.bhtListener();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.PostFinalBillInwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/postFinalBillInwardPaymentController/paymentMethods")
    public ResponseEntity<List<Map<String, String>>> apiPostfinalbillinwardpaymentcontrollerPaymentmethods() {
        PostFinalBillInwardPaymentController bean = postFinalBillInwardPaymentControllerProvider.getObject();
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

    // delegates to the retained backing bean com.divudi.bean.inward.PostFinalBillInwardPaymentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/postFinalBillInwardPaymentController/comment")
    public ResponseEntity<String> apiPostfinalbillinwardpaymentcontrollerComment() {
        PostFinalBillInwardPaymentController bean = postFinalBillInwardPaymentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }
}
