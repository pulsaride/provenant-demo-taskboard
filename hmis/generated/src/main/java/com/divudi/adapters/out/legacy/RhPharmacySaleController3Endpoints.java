package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleController3;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacySaleController3Endpoints {

    private final ObjectProvider<PharmacySaleController3> pharmacySaleController3Provider;

    public RhPharmacySaleController3Endpoints(ObjectProvider<PharmacySaleController3> pharmacySaleController3Provider) {
        this.pharmacySaleController3Provider = pharmacySaleController3Provider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController3/comment")
    public ResponseEntity<String> apiPharmacysalecontroller3Comment() {
        PharmacySaleController3 bean = pharmacySaleController3Provider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController3/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacysalecontroller3Paymentmethod() {
        PharmacySaleController3 bean = pharmacySaleController3Provider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController3/cashPaid")
    public ResponseEntity<Double> apiPharmacysalecontroller3Cashpaid() {
        PharmacySaleController3 bean = pharmacySaleController3Provider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController3/balance")
    public ResponseEntity<Double> apiPharmacysalecontroller3Balance() {
        PharmacySaleController3 bean = pharmacySaleController3Provider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController3 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController3/patientDetailsEditable")
    public ResponseEntity<Boolean> apiPharmacysalecontroller3Patientdetailseditable() {
        PharmacySaleController3 bean = pharmacySaleController3Provider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }
}
