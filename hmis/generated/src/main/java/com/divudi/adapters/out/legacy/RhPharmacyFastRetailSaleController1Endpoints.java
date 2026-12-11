package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyFastRetailSaleController1;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyFastRetailSaleController1Endpoints {

    private final ObjectProvider<PharmacyFastRetailSaleController1> pharmacyFastRetailSaleController1Provider;

    public RhPharmacyFastRetailSaleController1Endpoints(ObjectProvider<PharmacyFastRetailSaleController1> pharmacyFastRetailSaleController1Provider) {
        this.pharmacyFastRetailSaleController1Provider = pharmacyFastRetailSaleController1Provider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController1/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacyfastretailsalecontroller1Paymentmethod() {
        PharmacyFastRetailSaleController1 bean = pharmacyFastRetailSaleController1Provider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController1/comment")
    public ResponseEntity<String> apiPharmacyfastretailsalecontroller1Comment() {
        PharmacyFastRetailSaleController1 bean = pharmacyFastRetailSaleController1Provider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController1/cashPaid")
    public ResponseEntity<Double> apiPharmacyfastretailsalecontroller1Cashpaid() {
        PharmacyFastRetailSaleController1 bean = pharmacyFastRetailSaleController1Provider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyFastRetailSaleController1/patientDetailsEditable")
    public ResponseEntity<Boolean> apiPharmacyfastretailsalecontroller1Patientdetailseditable() {
        PharmacyFastRetailSaleController1 bean = pharmacyFastRetailSaleController1Provider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController1/balance")
    public ResponseEntity<Double> apiPharmacyfastretailsalecontroller1Balance() {
        PharmacyFastRetailSaleController1 bean = pharmacyFastRetailSaleController1Provider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }
}
