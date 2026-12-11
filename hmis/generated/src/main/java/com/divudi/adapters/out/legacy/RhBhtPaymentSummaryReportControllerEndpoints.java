package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.BhtPaymentSummaryReportController;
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
public class RhBhtPaymentSummaryReportControllerEndpoints {

    private final ObjectProvider<BhtPaymentSummaryReportController> bhtPaymentSummaryReportControllerProvider;

    public RhBhtPaymentSummaryReportControllerEndpoints(ObjectProvider<BhtPaymentSummaryReportController> bhtPaymentSummaryReportControllerProvider) {
        this.bhtPaymentSummaryReportControllerProvider = bhtPaymentSummaryReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/dateBasis")
    public ResponseEntity<String> apiBhtpaymentsummaryreportcontrollerDatebasis() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/fromDate")
    public ResponseEntity<Date> apiBhtpaymentsummaryreportcontrollerFromdate() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalCreditBalance")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalcreditbalance() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalCreditBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalPostFinalOther")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalpostfinalother() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalPostFinalOther());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalDeposits")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotaldeposits() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalDeposits());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/admissionStatus")
    public ResponseEntity<AdmissionStatus> apiBhtpaymentsummaryreportcontrollerAdmissionstatus() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalPostFinalPayments")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalpostfinalpayments() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalPostFinalPayments());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalCreditBilled")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalcreditbilled() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalCreditBilled());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalPostFinalCredit")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalpostfinalcredit() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalPostFinalCredit());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalPostFinalCash")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalpostfinalcash() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalPostFinalCash());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalPaymentOther")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalpaymentother() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalPaymentOther());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalFinalBills")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalfinalbills() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalFinalBills());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalPostFinalCard")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalpostfinalcard() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalPostFinalCard());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalDepositCard")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotaldepositcard() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalDepositCard());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bhtPaymentSummaryReportController/makeNull")
    public ResponseEntity<Void> apiBhtpaymentsummaryreportcontrollerMakenull() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/toDate")
    public ResponseEntity<Date> apiBhtpaymentsummaryreportcontrollerTodate() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalPaymentCard")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalpaymentcard() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalPaymentCard());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalCreditSettlement")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalcreditsettlement() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalCreditSettlement());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalPaymentCredit")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalpaymentcredit() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalPaymentCredit());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalPaymentCash")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalpaymentcash() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalPaymentCash());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalDepositOther")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotaldepositother() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalDepositOther());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalBalance")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalbalance() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalDepositCash")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotaldepositcash() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalDepositCash());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalAllMoneyIn")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalallmoneyin() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalAllMoneyIn());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/grandTotalPayments")
    public ResponseEntity<Double> apiBhtpaymentsummaryreportcontrollerGrandtotalpayments() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotalPayments());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BhtPaymentSummaryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtPaymentSummaryReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiBhtpaymentsummaryreportcontrollerPaymentmethod() {
        BhtPaymentSummaryReportController bean = bhtPaymentSummaryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }
}
