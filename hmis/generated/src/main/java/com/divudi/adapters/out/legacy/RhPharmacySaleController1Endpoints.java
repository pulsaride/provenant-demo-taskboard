package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleController1;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacySaleController1Endpoints {

    private final ObjectProvider<PharmacySaleController1> pharmacySaleController1Provider;

    public RhPharmacySaleController1Endpoints(ObjectProvider<PharmacySaleController1> pharmacySaleController1Provider) {
        this.pharmacySaleController1Provider = pharmacySaleController1Provider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController1/balance")
    public ResponseEntity<Double> apiPharmacysalecontroller1Balance() {
        PharmacySaleController1 bean = pharmacySaleController1Provider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController1/patientDetailsEditable")
    public ResponseEntity<Boolean> apiPharmacysalecontroller1Patientdetailseditable() {
        PharmacySaleController1 bean = pharmacySaleController1Provider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController1/comment")
    public ResponseEntity<String> apiPharmacysalecontroller1Comment() {
        PharmacySaleController1 bean = pharmacySaleController1Provider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController1/cashPaid")
    public ResponseEntity<Double> apiPharmacysalecontroller1Cashpaid() {
        PharmacySaleController1 bean = pharmacySaleController1Provider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController1/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacysalecontroller1Paymentmethod() {
        PharmacySaleController1 bean = pharmacySaleController1Provider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }
}
