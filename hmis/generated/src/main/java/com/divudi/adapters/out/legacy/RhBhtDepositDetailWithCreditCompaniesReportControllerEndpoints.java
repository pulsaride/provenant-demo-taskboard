package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.BhtDepositDetailWithCreditCompaniesReportController;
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
public class RhBhtDepositDetailWithCreditCompaniesReportControllerEndpoints {

    private final ObjectProvider<BhtDepositDetailWithCreditCompaniesReportController> bhtDepositDetailWithCreditCompaniesReportControllerProvider;

    public RhBhtDepositDetailWithCreditCompaniesReportControllerEndpoints(ObjectProvider<BhtDepositDetailWithCreditCompaniesReportController> bhtDepositDetailWithCreditCompaniesReportControllerProvider) {
        this.bhtDepositDetailWithCreditCompaniesReportControllerProvider = bhtDepositDetailWithCreditCompaniesReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailWithCreditCompaniesReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailWithCreditCompaniesReportController/admissionStatus")
    public ResponseEntity<AdmissionStatus> apiBhtdepositdetailwithcreditcompaniesreportcontrollerAdmissionstatus() {
        BhtDepositDetailWithCreditCompaniesReportController bean = bhtDepositDetailWithCreditCompaniesReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailWithCreditCompaniesReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailWithCreditCompaniesReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiBhtdepositdetailwithcreditcompaniesreportcontrollerPaymentmethod() {
        BhtDepositDetailWithCreditCompaniesReportController bean = bhtDepositDetailWithCreditCompaniesReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailWithCreditCompaniesReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtDepositDetailWithCreditCompaniesReportController/makeNull")
    public ResponseEntity<Void> apiBhtdepositdetailwithcreditcompaniesreportcontrollerMakenull() {
        BhtDepositDetailWithCreditCompaniesReportController bean = bhtDepositDetailWithCreditCompaniesReportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailWithCreditCompaniesReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailWithCreditCompaniesReportController/toDate")
    public ResponseEntity<Date> apiBhtdepositdetailwithcreditcompaniesreportcontrollerTodate() {
        BhtDepositDetailWithCreditCompaniesReportController bean = bhtDepositDetailWithCreditCompaniesReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailWithCreditCompaniesReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailWithCreditCompaniesReportController/reportType")
    public ResponseEntity<String> apiBhtdepositdetailwithcreditcompaniesreportcontrollerReporttype() {
        BhtDepositDetailWithCreditCompaniesReportController bean = bhtDepositDetailWithCreditCompaniesReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailWithCreditCompaniesReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailWithCreditCompaniesReportController/dateBasis")
    public ResponseEntity<String> apiBhtdepositdetailwithcreditcompaniesreportcontrollerDatebasis() {
        BhtDepositDetailWithCreditCompaniesReportController bean = bhtDepositDetailWithCreditCompaniesReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailWithCreditCompaniesReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailWithCreditCompaniesReportController/grandTotal")
    public ResponseEntity<Double> apiBhtdepositdetailwithcreditcompaniesreportcontrollerGrandtotal() {
        BhtDepositDetailWithCreditCompaniesReportController bean = bhtDepositDetailWithCreditCompaniesReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailWithCreditCompaniesReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailWithCreditCompaniesReportController/usedPaymentMethods")
    public ResponseEntity<List<PaymentMethod>> apiBhtdepositdetailwithcreditcompaniesreportcontrollerUsedpaymentmethods() {
        BhtDepositDetailWithCreditCompaniesReportController bean = bhtDepositDetailWithCreditCompaniesReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUsedPaymentMethods());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtDepositDetailWithCreditCompaniesReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtDepositDetailWithCreditCompaniesReportController/fromDate")
    public ResponseEntity<Date> apiBhtdepositdetailwithcreditcompaniesreportcontrollerFromdate() {
        BhtDepositDetailWithCreditCompaniesReportController bean = bhtDepositDetailWithCreditCompaniesReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
