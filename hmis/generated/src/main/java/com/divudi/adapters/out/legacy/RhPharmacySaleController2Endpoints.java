package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleController2;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacySaleController2Endpoints {

    private final ObjectProvider<PharmacySaleController2> pharmacySaleController2Provider;

    public RhPharmacySaleController2Endpoints(ObjectProvider<PharmacySaleController2> pharmacySaleController2Provider) {
        this.pharmacySaleController2Provider = pharmacySaleController2Provider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController2/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacysalecontroller2Paymentmethod() {
        PharmacySaleController2 bean = pharmacySaleController2Provider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController2/patientDetailsEditable")
    public ResponseEntity<Boolean> apiPharmacysalecontroller2Patientdetailseditable() {
        PharmacySaleController2 bean = pharmacySaleController2Provider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController2/cashPaid")
    public ResponseEntity<Double> apiPharmacysalecontroller2Cashpaid() {
        PharmacySaleController2 bean = pharmacySaleController2Provider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController2/balance")
    public ResponseEntity<Double> apiPharmacysalecontroller2Balance() {
        PharmacySaleController2 bean = pharmacySaleController2Provider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController2 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController2/comment")
    public ResponseEntity<String> apiPharmacysalecontroller2Comment() {
        PharmacySaleController2 bean = pharmacySaleController2Provider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }
}
