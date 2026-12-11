package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.CreditCompanyDebtorGroupedReportController;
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
public class RhCreditCompanyDebtorGroupedReportControllerEndpoints {

    private final ObjectProvider<CreditCompanyDebtorGroupedReportController> creditCompanyDebtorGroupedReportControllerProvider;

    public RhCreditCompanyDebtorGroupedReportControllerEndpoints(ObjectProvider<CreditCompanyDebtorGroupedReportController> creditCompanyDebtorGroupedReportControllerProvider) {
        this.creditCompanyDebtorGroupedReportControllerProvider = creditCompanyDebtorGroupedReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.CreditCompanyDebtorGroupedReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDebtorGroupedReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiCreditcompanydebtorgroupedreportcontrollerPaymentmethod() {
        CreditCompanyDebtorGroupedReportController bean = creditCompanyDebtorGroupedReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.CreditCompanyDebtorGroupedReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDebtorGroupedReportController/grandSettledByCompany")
    public ResponseEntity<Double> apiCreditcompanydebtorgroupedreportcontrollerGrandsettledbycompany() {
        CreditCompanyDebtorGroupedReportController bean = creditCompanyDebtorGroupedReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandSettledByCompany());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.CreditCompanyDebtorGroupedReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDebtorGroupedReportController/fromDate")
    public ResponseEntity<Date> apiCreditcompanydebtorgroupedreportcontrollerFromdate() {
        CreditCompanyDebtorGroupedReportController bean = creditCompanyDebtorGroupedReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.CreditCompanyDebtorGroupedReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/creditCompanyDebtorGroupedReportController/makeNull")
    public ResponseEntity<Void> apiCreditcompanydebtorgroupedreportcontrollerMakenull() {
        CreditCompanyDebtorGroupedReportController bean = creditCompanyDebtorGroupedReportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.CreditCompanyDebtorGroupedReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDebtorGroupedReportController/outstandingOnly")
    public ResponseEntity<Boolean> apiCreditcompanydebtorgroupedreportcontrollerOutstandingonly() {
        CreditCompanyDebtorGroupedReportController bean = creditCompanyDebtorGroupedReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isOutstandingOnly());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.CreditCompanyDebtorGroupedReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDebtorGroupedReportController/dateBasis")
    public ResponseEntity<String> apiCreditcompanydebtorgroupedreportcontrollerDatebasis() {
        CreditCompanyDebtorGroupedReportController bean = creditCompanyDebtorGroupedReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.CreditCompanyDebtorGroupedReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDebtorGroupedReportController/grandOutstandingTotal")
    public ResponseEntity<Double> apiCreditcompanydebtorgroupedreportcontrollerGrandoutstandingtotal() {
        CreditCompanyDebtorGroupedReportController bean = creditCompanyDebtorGroupedReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandOutstandingTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.CreditCompanyDebtorGroupedReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDebtorGroupedReportController/toDate")
    public ResponseEntity<Date> apiCreditcompanydebtorgroupedreportcontrollerTodate() {
        CreditCompanyDebtorGroupedReportController bean = creditCompanyDebtorGroupedReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.CreditCompanyDebtorGroupedReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDebtorGroupedReportController/grandSettledByPatient")
    public ResponseEntity<Double> apiCreditcompanydebtorgroupedreportcontrollerGrandsettledbypatient() {
        CreditCompanyDebtorGroupedReportController bean = creditCompanyDebtorGroupedReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandSettledByPatient());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.CreditCompanyDebtorGroupedReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDebtorGroupedReportController/grandBillTotal")
    public ResponseEntity<Double> apiCreditcompanydebtorgroupedreportcontrollerGrandbilltotal() {
        CreditCompanyDebtorGroupedReportController bean = creditCompanyDebtorGroupedReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.CreditCompanyDebtorGroupedReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/creditCompanyDebtorGroupedReportController/grandPaidTotal")
    public ResponseEntity<Double> apiCreditcompanydebtorgroupedreportcontrollerGrandpaidtotal() {
        CreditCompanyDebtorGroupedReportController bean = creditCompanyDebtorGroupedReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandPaidTotal());
    }
}
