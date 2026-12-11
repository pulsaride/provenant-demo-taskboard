package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleController;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPharmacySaleControllerEndpoints {

    private final ObjectProvider<PharmacySaleController> pharmacySaleControllerProvider;

    public RhPharmacySaleControllerEndpoints(ObjectProvider<PharmacySaleController> pharmacySaleControllerProvider) {
        this.pharmacySaleControllerProvider = pharmacySaleControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacySaleController/prepareNewPharmacyBillForMembers")
    public ResponseEntity<Void> apiPharmacysalecontrollerPreparenewpharmacybillformembers() {
        PharmacySaleController bean = pharmacySaleControllerProvider.getObject();
        bean.prepareNewPharmacyBillForMembers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController/prescriptionHtml")
    public ResponseEntity<String> apiPharmacysalecontrollerPrescriptionhtml() {
        PharmacySaleController bean = pharmacySaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPrescriptionHtml());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPharmacysalecontrollerPaymentmethod() {
        PharmacySaleController bean = pharmacySaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController/balance")
    public ResponseEntity<Double> apiPharmacysalecontrollerBalance() {
        PharmacySaleController bean = pharmacySaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController/patientDetailsEditable")
    public ResponseEntity<Boolean> apiPharmacysalecontrollerPatientdetailseditable() {
        PharmacySaleController bean = pharmacySaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController/cashPaid")
    public ResponseEntity<Double> apiPharmacysalecontrollerCashpaid() {
        PharmacySaleController bean = pharmacySaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacySaleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacySaleController/comment")
    public ResponseEntity<String> apiPharmacysalecontrollerComment() {
        PharmacySaleController bean = pharmacySaleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }
}
