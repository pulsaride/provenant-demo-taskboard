package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.BhtDepositDetailReportController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhBhtDepositDetailReportControllerEndpoints {

    private final ObjectProvider<BhtDepositDetailReportController> bhtDepositDetailReportControllerProvider;

    public RhBhtDepositDetailReportControllerEndpoints(ObjectProvider<BhtDepositDetailReportController> bhtDepositDetailReportControllerProvider) {
        this.bhtDepositDetailReportControllerProvider = bhtDepositDetailReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailReportController/toDate")
    public ResponseEntity<Date> apiBhtdepositdetailreportcontrollerTodate() {
        BhtDepositDetailReportController bean = bhtDepositDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailReportController/grandTotal")
    public ResponseEntity<Double> apiBhtdepositdetailreportcontrollerGrandtotal() {
        BhtDepositDetailReportController bean = bhtDepositDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailReportController/reportType")
    public ResponseEntity<String> apiBhtdepositdetailreportcontrollerReporttype() {
        BhtDepositDetailReportController bean = bhtDepositDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailReportController/admissionStatus")
    public ResponseEntity<AdmissionStatus> apiBhtdepositdetailreportcontrollerAdmissionstatus() {
        BhtDepositDetailReportController bean = bhtDepositDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailReportController/processedAt")
    public ResponseEntity<Date> apiBhtdepositdetailreportcontrollerProcessedat() {
        BhtDepositDetailReportController bean = bhtDepositDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getProcessedAt());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiBhtdepositdetailreportcontrollerPaymentmethod() {
        BhtDepositDetailReportController bean = bhtDepositDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailReportController/fromDate")
    public ResponseEntity<Date> apiBhtdepositdetailreportcontrollerFromdate() {
        BhtDepositDetailReportController bean = bhtDepositDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailReportController/dateBasis")
    public ResponseEntity<String> apiBhtdepositdetailreportcontrollerDatebasis() {
        BhtDepositDetailReportController bean = bhtDepositDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailReportController/usedPaymentMethods")
    public ResponseEntity<List<PaymentMethod>> apiBhtdepositdetailreportcontrollerUsedpaymentmethods() {
        BhtDepositDetailReportController bean = bhtDepositDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUsedPaymentMethods());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtDepositDetailReportController/makeNull")
    public ResponseEntity<Void> apiBhtdepositdetailreportcontrollerMakenull() {
        BhtDepositDetailReportController bean = bhtDepositDetailReportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }
}
