package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyFastRetailSaleController3;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacyFastRetailSaleController3Endpoints {

    private final ObjectProvider<PharmacyFastRetailSaleController3> pharmacyFastRetailSaleController3Provider;

    public RhPharmacyFastRetailSaleController3Endpoints(ObjectProvider<PharmacyFastRetailSaleController3> pharmacyFastRetailSaleController3Provider) {
        this.pharmacyFastRetailSaleController3Provider = pharmacyFastRetailSaleController3Provider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController3/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacyfastretailsalecontroller3Paymentmethod() {
        PharmacyFastRetailSaleController3 bean = pharmacyFastRetailSaleController3Provider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController3/comment")
    public ResponseEntity<String> apiPharmacyfastretailsalecontroller3Comment() {
        PharmacyFastRetailSaleController3 bean = pharmacyFastRetailSaleController3Provider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController3/cashPaid")
    public ResponseEntity<Double> apiPharmacyfastretailsalecontroller3Cashpaid() {
        PharmacyFastRetailSaleController3 bean = pharmacyFastRetailSaleController3Provider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyFastRetailSaleController3/patientDetailsEditable")
    public ResponseEntity<Boolean> apiPharmacyfastretailsalecontroller3Patientdetailseditable() {
        PharmacyFastRetailSaleController3 bean = pharmacyFastRetailSaleController3Provider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyFastRetailSaleController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyFastRetailSaleController3/balance")
    public ResponseEntity<Double> apiPharmacyfastretailsalecontroller3Balance() {
        PharmacyFastRetailSaleController3 bean = pharmacyFastRetailSaleController3Provider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }
}
