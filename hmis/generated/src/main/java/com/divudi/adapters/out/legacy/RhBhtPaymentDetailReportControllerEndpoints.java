package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.BhtPaymentDetailReportController;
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
public class RhBhtPaymentDetailReportControllerEndpoints {

    private final ObjectProvider<BhtPaymentDetailReportController> bhtPaymentDetailReportControllerProvider;

    public RhBhtPaymentDetailReportControllerEndpoints(ObjectProvider<BhtPaymentDetailReportController> bhtPaymentDetailReportControllerProvider) {
        this.bhtPaymentDetailReportControllerProvider = bhtPaymentDetailReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/grandTotalCcSettlement")
    public ResponseEntity<Double> apiBhtpaymentdetailreportcontrollerGrandtotalccsettlement() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalCcSettlement());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/grandTotalPayments")
    public ResponseEntity<Double> apiBhtpaymentdetailreportcontrollerGrandtotalpayments() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalPayments());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/transactionType")
    public ResponseEntity<String> apiBhtpaymentdetailreportcontrollerTransactiontype() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTransactionType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/grandTotal")
    public ResponseEntity<Double> apiBhtpaymentdetailreportcontrollerGrandtotal() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/grandTotalPostPayments")
    public ResponseEntity<Double> apiBhtpaymentdetailreportcontrollerGrandtotalpostpayments() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalPostPayments());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/toDate")
    public ResponseEntity<Date> apiBhtpaymentdetailreportcontrollerTodate() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/usedPostPaymentMethods")
    public ResponseEntity<List<PaymentMethod>> apiBhtpaymentdetailreportcontrollerUsedpostpaymentmethods() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUsedPostPaymentMethods());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/usedPaymentMethods")
    public ResponseEntity<List<PaymentMethod>> apiBhtpaymentdetailreportcontrollerUsedpaymentmethods() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUsedPaymentMethods());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/usedDepositMethods")
    public ResponseEntity<List<PaymentMethod>> apiBhtpaymentdetailreportcontrollerUseddepositmethods() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUsedDepositMethods());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/fromDate")
    public ResponseEntity<Date> apiBhtpaymentdetailreportcontrollerFromdate() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/dateBasis")
    public ResponseEntity<String> apiBhtpaymentdetailreportcontrollerDatebasis() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtPaymentDetailReportController/makeNull")
    public ResponseEntity<Void> apiBhtpaymentdetailreportcontrollerMakenull() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiBhtpaymentdetailreportcontrollerPaymentmethod() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentDetailReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentDetailReportController/admissionStatus")
    public ResponseEntity<AdmissionStatus> apiBhtpaymentdetailreportcontrollerAdmissionstatus() {
        BhtPaymentDetailReportController bean = bhtPaymentDetailReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatus());
    }
}
