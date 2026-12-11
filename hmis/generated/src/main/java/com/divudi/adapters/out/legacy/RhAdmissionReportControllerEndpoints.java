package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.AdmissionReportController;
import com.divudi.core.data.PaymentMethod;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAdmissionReportControllerEndpoints {

    private final ObjectProvider<AdmissionReportController> admissionReportControllerProvider;

    public RhAdmissionReportControllerEndpoints(ObjectProvider<AdmissionReportController> admissionReportControllerProvider) {
        this.admissionReportControllerProvider = admissionReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionReportController/toDate")
    public ResponseEntity<Date> apiAdmissionreportcontrollerTodate() {
        AdmissionReportController bean = admissionReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiAdmissionreportcontrollerPaymentmethod() {
        AdmissionReportController bean = admissionReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionReportController/fromDate")
    public ResponseEntity<Date> apiAdmissionreportcontrollerFromdate() {
        AdmissionReportController bean = admissionReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionReportController/dateBasis")
    public ResponseEntity<String> apiAdmissionreportcontrollerDatebasis() {
        AdmissionReportController bean = admissionReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionReportController/makeNull")
    public ResponseEntity<Void> apiAdmissionreportcontrollerMakenull() {
        AdmissionReportController bean = admissionReportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }
}
