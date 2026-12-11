package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.cashTransaction.PaymentSettlementController;
import com.divudi.bean.common.DepartmentController;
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
public class RhPaymentSettlementControllerEndpoints {

    private final ObjectProvider<PaymentSettlementController> paymentSettlementControllerProvider;
    private final ObjectProvider<DepartmentController> departmentControllerProvider;

    public RhPaymentSettlementControllerEndpoints(ObjectProvider<PaymentSettlementController> paymentSettlementControllerProvider, ObjectProvider<DepartmentController> departmentControllerProvider) {
        this.paymentSettlementControllerProvider = paymentSettlementControllerProvider;
        this.departmentControllerProvider = departmentControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentSettlementController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/paymentSettlementController/comments")
    public ResponseEntity<String> apiPaymentsettlementcontrollerComments() {
        PaymentSettlementController bean = paymentSettlementControllerProvider.getObject();
        bean.loadPending();
        return ResponseEntity.ok(bean.getComments());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentSettlementController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/paymentSettlementController/selectedTotal")
    public ResponseEntity<Double> apiPaymentsettlementcontrollerSelectedtotal() {
        PaymentSettlementController bean = paymentSettlementControllerProvider.getObject();
        bean.loadPending();
        return ResponseEntity.ok(bean.getSelectedTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentSettlementController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/paymentSettlementController/loadPending")
    public ResponseEntity<Void> apiPaymentsettlementcontrollerLoadpending(@RequestBody PaymentSettlementControllerLoadPendingRequest body) {
        PaymentSettlementController bean = paymentSettlementControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedSelectedDepartment = DepartmentEntityConverter.asObject(body.selectedDepartment(), departmentControllerBean);
        {
            var allowedOptions = bean.getAvailableDepartments();
            if (convertedSelectedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setComments(body.comments());
        bean.setReferenceNumber(body.referenceNumber());
        bean.setSelectedDepartment(convertedSelectedDepartment);
        bean.loadPending();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSettlementControllerLoadPendingRequest(String comments, String referenceNumber, String selectedDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentSettlementController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/paymentSettlementController/settleSelected")
    public ResponseEntity<Void> apiPaymentsettlementcontrollerSettleselected(@RequestBody PaymentSettlementControllerSettleSelectedRequest body) {
        PaymentSettlementController bean = paymentSettlementControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedSelectedDepartment = DepartmentEntityConverter.asObject(body.selectedDepartment(), departmentControllerBean);
        {
            var allowedOptions = bean.getAvailableDepartments();
            if (convertedSelectedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setComments(body.comments());
        bean.setReferenceNumber(body.referenceNumber());
        bean.setSelectedDepartment(convertedSelectedDepartment);
        bean.settleSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSettlementControllerSettleSelectedRequest(String comments, String referenceNumber, String selectedDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentSettlementController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/paymentSettlementController/prepareNewSettlement")
    public ResponseEntity<Void> apiPaymentsettlementcontrollerPreparenewsettlement(@RequestBody PaymentSettlementControllerPrepareNewSettlementRequest body) {
        PaymentSettlementController bean = paymentSettlementControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedSelectedDepartment = DepartmentEntityConverter.asObject(body.selectedDepartment(), departmentControllerBean);
        {
            var allowedOptions = bean.getAvailableDepartments();
            if (convertedSelectedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setComments(body.comments());
        bean.setReferenceNumber(body.referenceNumber());
        bean.setSelectedDepartment(convertedSelectedDepartment);
        bean.prepareNewSettlement();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentSettlementControllerPrepareNewSettlementRequest(String comments, String referenceNumber, String selectedDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentSettlementController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/paymentSettlementController/referenceNumber")
    public ResponseEntity<String> apiPaymentsettlementcontrollerReferencenumber() {
        PaymentSettlementController bean = paymentSettlementControllerProvider.getObject();
        bean.loadPending();
        return ResponseEntity.ok(bean.getReferenceNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentSettlementController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/paymentSettlementController/availableDepartments")
    public ResponseEntity<List<Map<String, String>>> apiPaymentsettlementcontrollerAvailabledepartments() {
        PaymentSettlementController bean = paymentSettlementControllerProvider.getObject();
        bean.loadPending();
        var optionSource = bean.getAvailableDepartments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentSettlementController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/paymentSettlementController/lastSettledTotal")
    public ResponseEntity<Double> apiPaymentsettlementcontrollerLastsettledtotal() {
        PaymentSettlementController bean = paymentSettlementControllerProvider.getObject();
        bean.loadPending();
        return ResponseEntity.ok(bean.getLastSettledTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.PaymentSettlementController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/paymentSettlementController/navigateToSettleNonCash")
    public ResponseEntity<Void> apiPaymentsettlementcontrollerNavigatetosettlenoncash() {
        PaymentSettlementController bean = paymentSettlementControllerProvider.getObject();
        bean.navigateToSettleNonCash();
        return ResponseEntity.noContent().build();
    }
}
