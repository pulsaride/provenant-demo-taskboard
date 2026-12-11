package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardProfessionalFeeSummaryController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardProfessionalFeeSummaryControllerEndpoints {

    private final ObjectProvider<InwardProfessionalFeeSummaryController> inwardProfessionalFeeSummaryControllerProvider;

    public RhInwardProfessionalFeeSummaryControllerEndpoints(ObjectProvider<InwardProfessionalFeeSummaryController> inwardProfessionalFeeSummaryControllerProvider) {
        this.inwardProfessionalFeeSummaryControllerProvider = inwardProfessionalFeeSummaryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalFeeSummaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalFeeSummaryController/dateBasis")
    public ResponseEntity<String> apiInwardprofessionalfeesummarycontrollerDatebasis() {
        InwardProfessionalFeeSummaryController bean = inwardProfessionalFeeSummaryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalFeeSummaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalFeeSummaryController/grandTotalNet")
    public ResponseEntity<Double> apiInwardprofessionalfeesummarycontrollerGrandtotalnet() {
        InwardProfessionalFeeSummaryController bean = inwardProfessionalFeeSummaryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalNet());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalFeeSummaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalFeeSummaryController/admissionStatus")
    public ResponseEntity<AdmissionStatus> apiInwardprofessionalfeesummarycontrollerAdmissionstatus() {
        InwardProfessionalFeeSummaryController bean = inwardProfessionalFeeSummaryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalFeeSummaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalFeeSummaryController/grandTotalOtherFee")
    public ResponseEntity<Double> apiInwardprofessionalfeesummarycontrollerGrandtotalotherfee() {
        InwardProfessionalFeeSummaryController bean = inwardProfessionalFeeSummaryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalOtherFee());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalFeeSummaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalFeeSummaryController/fromDate")
    public ResponseEntity<Date> apiInwardprofessionalfeesummarycontrollerFromdate() {
        InwardProfessionalFeeSummaryController bean = inwardProfessionalFeeSummaryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalFeeSummaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardProfessionalFeeSummaryController/makeNull")
    public ResponseEntity<Void> apiInwardprofessionalfeesummarycontrollerMakenull() {
        InwardProfessionalFeeSummaryController bean = inwardProfessionalFeeSummaryControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalFeeSummaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalFeeSummaryController/toDate")
    public ResponseEntity<Date> apiInwardprofessionalfeesummarycontrollerTodate() {
        InwardProfessionalFeeSummaryController bean = inwardProfessionalFeeSummaryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalFeeSummaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalFeeSummaryController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiInwardprofessionalfeesummarycontrollerPaymentmethod() {
        InwardProfessionalFeeSummaryController bean = inwardProfessionalFeeSummaryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardProfessionalFeeSummaryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardProfessionalFeeSummaryController/grandTotalProfessionalFee")
    public ResponseEntity<Double> apiInwardprofessionalfeesummarycontrollerGrandtotalprofessionalfee() {
        InwardProfessionalFeeSummaryController bean = inwardProfessionalFeeSummaryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalProfessionalFee());
    }
}
