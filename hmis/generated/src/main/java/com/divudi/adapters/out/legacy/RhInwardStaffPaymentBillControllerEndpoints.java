package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardStaffPaymentBillController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.table.String2Value1;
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
public class RhInwardStaffPaymentBillControllerEndpoints {

    private final ObjectProvider<InwardStaffPaymentBillController> inwardStaffPaymentBillControllerProvider;

    public RhInwardStaffPaymentBillControllerEndpoints(ObjectProvider<InwardStaffPaymentBillController> inwardStaffPaymentBillControllerProvider) {
        this.inwardStaffPaymentBillControllerProvider = inwardStaffPaymentBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardStaffPaymentBillController/navigateToViewInwardPayProfessionalPayments")
    public ResponseEntity<Void> apiInwardstaffpaymentbillcontrollerNavigatetoviewinwardpayprofessionalpayments() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        bean.navigateToViewInwardPayProfessionalPayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/fromDate")
    public ResponseEntity<Date> apiInwardstaffpaymentbillcontrollerFromdate() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/totalDocFeePayDischarged")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerTotaldocfeepaydischarged() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDocFeePayDischarged());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/holdOverrideReason")
    public ResponseEntity<String> apiInwardstaffpaymentbillcontrollerHoldoverridereason() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHoldOverrideReason());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/totalPaying")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerTotalpaying() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPaying());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardStaffPaymentBillController/navigateToInwardPayStaff")
    public ResponseEntity<Void> apiInwardstaffpaymentbillcontrollerNavigatetoinwardpaystaff() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        bean.navigateToInwardPayStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/withholdingTaxCalculationStatuses")
    public ResponseEntity<List<String>> apiInwardstaffpaymentbillcontrollerWithholdingtaxcalculationstatuses() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTaxCalculationStatuses());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/totalDocFeePayNotDischarged")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerTotaldocfeepaynotdischarged() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDocFeePayNotDischarged());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardStaffPaymentBillController/settleBill")
    public ResponseEntity<Void> apiInwardstaffpaymentbillcontrollerSettlebill() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        bean.settleBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/withholdingTaxCalculationStatus")
    public ResponseEntity<String> apiInwardstaffpaymentbillcontrollerWithholdingtaxcalculationstatus() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTaxCalculationStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/toDate")
    public ResponseEntity<Date> apiInwardstaffpaymentbillcontrollerTodate() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerTotalpaidforcurrentprofessionalforcurrentmonthforcurrentinstitute() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/totalPayingWithoutWht")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerTotalpayingwithoutwht() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPayingWithoutWht());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/holdOverrideAcknowledged")
    public ResponseEntity<Boolean> apiInwardstaffpaymentbillcontrollerHoldoverrideacknowledged() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.isHoldOverrideAcknowledged());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/totalOnHold")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerTotalonhold() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalOnHold());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/dateBasis")
    public ResponseEntity<String> apiInwardstaffpaymentbillcontrollerDatebasis() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDateBasis());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardStaffPaymentBillController/makenull")
    public ResponseEntity<Void> apiInwardstaffpaymentbillcontrollerMakenull() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        bean.makenull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/totalDocFeeDueDischarged")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerTotaldocfeeduedischarged() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDocFeeDueDischarged());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/totalDue")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerTotaldue() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiInwardstaffpaymentbillcontrollerPaymentmethod() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/totalDocFeeDueNotDischarged")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerTotaldocfeeduenotdischarged() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDocFeeDueNotDischarged());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/withholdingTax")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerWithholdingtax() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTax());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/totalPayingCan")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerTotalpayingcan() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPayingCan());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/docPayListNotDischarged")
    public ResponseEntity<List<InwardStaffPaymentBillControllerDocPayListNotDischargedView>> apiInwardstaffpaymentbillcontrollerDocpaylistnotdischarged() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        List<String2Value1> legacyItems = bean.getDocPayListNotDischarged();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardStaffPaymentBillControllerDocPayListNotDischargedView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardStaffPaymentBillControllerDocPayListNotDischargedView(String string1, String string2, double value) {}

    private static InwardStaffPaymentBillControllerDocPayListNotDischargedView toInwardStaffPaymentBillControllerDocPayListNotDischargedView(String2Value1 source) {
        return source == null ? null : new InwardStaffPaymentBillControllerDocPayListNotDischargedView(source.getString1(), source.getString2(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/docPayListDischarged")
    public ResponseEntity<List<InwardStaffPaymentBillControllerDocPayListDischargedView>> apiInwardstaffpaymentbillcontrollerDocpaylistdischarged() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        List<String2Value1> legacyItems = bean.getDocPayListDischarged();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInwardStaffPaymentBillControllerDocPayListDischargedView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardStaffPaymentBillControllerDocPayListDischargedView(String string1, String string2, double value) {}

    private static InwardStaffPaymentBillControllerDocPayListDischargedView toInwardStaffPaymentBillControllerDocPayListDischargedView(String2Value1 source) {
        return source == null ? null : new InwardStaffPaymentBillControllerDocPayListDischargedView(source.getString1(), source.getString2(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/withholdingTaxLimit")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerWithholdingtaxlimit() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTaxLimit());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardStaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardStaffPaymentBillController/withholdingTaxPercentage")
    public ResponseEntity<Double> apiInwardstaffpaymentbillcontrollerWithholdingtaxpercentage() {
        InwardStaffPaymentBillController bean = inwardStaffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTaxPercentage());
    }
}
