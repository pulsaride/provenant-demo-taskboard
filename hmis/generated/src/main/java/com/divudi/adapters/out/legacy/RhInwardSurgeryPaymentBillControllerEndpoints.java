package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardSurgeryPaymentBillController;
import com.divudi.core.data.PaymentMethod;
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
public class RhInwardSurgeryPaymentBillControllerEndpoints {

    private final ObjectProvider<InwardSurgeryPaymentBillController> inwardSurgeryPaymentBillControllerProvider;

    public RhInwardSurgeryPaymentBillControllerEndpoints(ObjectProvider<InwardSurgeryPaymentBillController> inwardSurgeryPaymentBillControllerProvider) {
        this.inwardSurgeryPaymentBillControllerProvider = inwardSurgeryPaymentBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/totalPaying")
    public ResponseEntity<Double> apiInwardsurgerypaymentbillcontrollerTotalpaying() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPaying());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/holdOverrideReason")
    public ResponseEntity<String> apiInwardsurgerypaymentbillcontrollerHoldoverridereason() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHoldOverrideReason());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/fromDate")
    public ResponseEntity<Date> apiInwardsurgerypaymentbillcontrollerFromdate() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardSurgeryPaymentBillController/navigateToInwardSurgeryPayment")
    public ResponseEntity<Void> apiInwardsurgerypaymentbillcontrollerNavigatetoinwardsurgerypayment() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        bean.navigateToInwardSurgeryPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/toDate")
    public ResponseEntity<Date> apiInwardsurgerypaymentbillcontrollerTodate() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/feeCollectedByDoctor")
    public ResponseEntity<Boolean> apiInwardsurgerypaymentbillcontrollerFeecollectedbydoctor() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.isFeeCollectedByDoctor());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/totalDue")
    public ResponseEntity<Double> apiInwardsurgerypaymentbillcontrollerTotaldue() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/totalOnHold")
    public ResponseEntity<Double> apiInwardsurgerypaymentbillcontrollerTotalonhold() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalOnHold());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/totalPayingWithoutWht")
    public ResponseEntity<Double> apiInwardsurgerypaymentbillcontrollerTotalpayingwithoutwht() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPayingWithoutWht());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/withholdingTaxCalculationStatuses")
    public ResponseEntity<List<String>> apiInwardsurgerypaymentbillcontrollerWithholdingtaxcalculationstatuses() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTaxCalculationStatuses());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/withholdingTax")
    public ResponseEntity<Double> apiInwardsurgerypaymentbillcontrollerWithholdingtax() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTax());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/withholdingTaxCalculationStatus")
    public ResponseEntity<String> apiInwardsurgerypaymentbillcontrollerWithholdingtaxcalculationstatus() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTaxCalculationStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/withholdingTaxPercentage")
    public ResponseEntity<Double> apiInwardsurgerypaymentbillcontrollerWithholdingtaxpercentage() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTaxPercentage());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/withholdingTaxLimit")
    public ResponseEntity<Double> apiInwardsurgerypaymentbillcontrollerWithholdingtaxlimit() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTaxLimit());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/holdOverrideAcknowledged")
    public ResponseEntity<Boolean> apiInwardsurgerypaymentbillcontrollerHoldoverrideacknowledged() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.isHoldOverrideAcknowledged());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiInwardsurgerypaymentbillcontrollerPaymentmethod() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardSurgeryPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardSurgeryPaymentBillController/totalPaidForCurrentSurgeonForCurrentMonthForCurrentInstitute")
    public ResponseEntity<Double> apiInwardsurgerypaymentbillcontrollerTotalpaidforcurrentsurgeonforcurrentmonthforcurrentinstitute() {
        InwardSurgeryPaymentBillController bean = inwardSurgeryPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPaidForCurrentSurgeonForCurrentMonthForCurrentInstitute());
    }
}
