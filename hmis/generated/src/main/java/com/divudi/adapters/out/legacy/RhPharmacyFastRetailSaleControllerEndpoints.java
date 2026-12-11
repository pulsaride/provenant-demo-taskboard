package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyFastRetailSaleController;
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
public class RhPharmacyFastRetailSaleControllerEndpoints {

    private final ObjectProvider<PharmacyFastRetailSaleController> pharmacyFastRetailSaleControllerProvider;

    public RhPharmacyFastRetailSaleControllerEndpoints(ObjectProvider<PharmacyFastRetailSaleController> pharmacyFastRetailSaleControllerProvider) {
        this.pharmacyFastRetailSaleControllerProvider = pharmacyFastRetailSaleControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacyfastretailsalecontrollerPaymentmethod() {
        PharmacyFastRetailSaleController bean = pharmacyFastRetailSaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController/comment")
    public ResponseEntity<String> apiPharmacyfastretailsalecontrollerComment() {
        PharmacyFastRetailSaleController bean = pharmacyFastRetailSaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController/cashPaid")
    public ResponseEntity<Double> apiPharmacyfastretailsalecontrollerCashpaid() {
        PharmacyFastRetailSaleController bean = pharmacyFastRetailSaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyFastRetailSaleController/resetAll")
    public ResponseEntity<Void> apiPharmacyfastretailsalecontrollerResetall() {
        PharmacyFastRetailSaleController bean = pharmacyFastRetailSaleControllerProvider.getObject();
        bean.resetAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyFastRetailSaleController/patientDetailsEditable")
    public ResponseEntity<Boolean> apiPharmacyfastretailsalecontrollerPatientdetailseditable() {
        PharmacyFastRetailSaleController bean = pharmacyFastRetailSaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController/balance")
    public ResponseEntity<Double> apiPharmacyfastretailsalecontrollerBalance() {
        PharmacyFastRetailSaleController bean = pharmacyFastRetailSaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }
}
