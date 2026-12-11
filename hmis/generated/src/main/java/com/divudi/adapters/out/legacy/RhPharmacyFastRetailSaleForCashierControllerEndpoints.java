package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyFastRetailSaleForCashierController;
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
public class RhPharmacyFastRetailSaleForCashierControllerEndpoints {

    private final ObjectProvider<PharmacyFastRetailSaleForCashierController> pharmacyFastRetailSaleForCashierControllerProvider;

    public RhPharmacyFastRetailSaleForCashierControllerEndpoints(ObjectProvider<PharmacyFastRetailSaleForCashierController> pharmacyFastRetailSaleForCashierControllerProvider) {
        this.pharmacyFastRetailSaleForCashierControllerProvider = pharmacyFastRetailSaleForCashierControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleForCashierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyFastRetailSaleForCashierController/comment")
    public ResponseEntity<String> apiPharmacyfastretailsaleforcashiercontrollerComment() {
        PharmacyFastRetailSaleForCashierController bean = pharmacyFastRetailSaleForCashierControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleForCashierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyFastRetailSaleForCashierController/cashPaid")
    public ResponseEntity<Double> apiPharmacyfastretailsaleforcashiercontrollerCashpaid() {
        PharmacyFastRetailSaleForCashierController bean = pharmacyFastRetailSaleForCashierControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleForCashierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyFastRetailSaleForCashierController/resetAll")
    public ResponseEntity<Void> apiPharmacyfastretailsaleforcashiercontrollerResetall() {
        PharmacyFastRetailSaleForCashierController bean = pharmacyFastRetailSaleForCashierControllerProvider.getObject();
        bean.resetAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleForCashierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyFastRetailSaleForCashierController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacyfastretailsaleforcashiercontrollerPaymentmethod() {
        PharmacyFastRetailSaleForCashierController bean = pharmacyFastRetailSaleForCashierControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleForCashierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyFastRetailSaleForCashierController/patientDetailsEditable")
    public ResponseEntity<Boolean> apiPharmacyfastretailsaleforcashiercontrollerPatientdetailseditable() {
        PharmacyFastRetailSaleForCashierController bean = pharmacyFastRetailSaleForCashierControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleForCashierController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyFastRetailSaleForCashierController/balance")
    public ResponseEntity<Double> apiPharmacyfastretailsaleforcashiercontrollerBalance() {
        PharmacyFastRetailSaleForCashierController bean = pharmacyFastRetailSaleForCashierControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }
}
