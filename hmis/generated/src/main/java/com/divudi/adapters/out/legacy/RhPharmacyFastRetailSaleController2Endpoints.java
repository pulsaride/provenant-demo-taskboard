package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyFastRetailSaleController2;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyFastRetailSaleController2Endpoints {

    private final ObjectProvider<PharmacyFastRetailSaleController2> pharmacyFastRetailSaleController2Provider;

    public RhPharmacyFastRetailSaleController2Endpoints(ObjectProvider<PharmacyFastRetailSaleController2> pharmacyFastRetailSaleController2Provider) {
        this.pharmacyFastRetailSaleController2Provider = pharmacyFastRetailSaleController2Provider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController2/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacyfastretailsalecontroller2Paymentmethod() {
        PharmacyFastRetailSaleController2 bean = pharmacyFastRetailSaleController2Provider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController2/comment")
    public ResponseEntity<String> apiPharmacyfastretailsalecontroller2Comment() {
        PharmacyFastRetailSaleController2 bean = pharmacyFastRetailSaleController2Provider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController2/cashPaid")
    public ResponseEntity<Double> apiPharmacyfastretailsalecontroller2Cashpaid() {
        PharmacyFastRetailSaleController2 bean = pharmacyFastRetailSaleController2Provider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyFastRetailSaleController2/patientDetailsEditable")
    public ResponseEntity<Boolean> apiPharmacyfastretailsalecontroller2Patientdetailseditable() {
        PharmacyFastRetailSaleController2 bean = pharmacyFastRetailSaleController2Provider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController2/balance")
    public ResponseEntity<Double> apiPharmacyfastretailsalecontroller2Balance() {
        PharmacyFastRetailSaleController2 bean = pharmacyFastRetailSaleController2Provider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }
}
