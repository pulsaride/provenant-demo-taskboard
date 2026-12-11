package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.StaffPaymentBillController;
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
public class RhStaffPaymentBillControllerEndpoints {

    private final ObjectProvider<StaffPaymentBillController> staffPaymentBillControllerProvider;

    public RhStaffPaymentBillControllerEndpoints(ObjectProvider<StaffPaymentBillController> staffPaymentBillControllerProvider) {
        this.staffPaymentBillControllerProvider = staffPaymentBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiStaffpaymentbillcontrollerPaymentmethod() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/totalDue")
    public ResponseEntity<Double> apiStaffpaymentbillcontrollerTotaldue() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDue());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/withholdingTaxPercentage")
    public ResponseEntity<Double> apiStaffpaymentbillcontrollerWithholdingtaxpercentage() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTaxPercentage());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/patientPhn")
    public ResponseEntity<String> apiStaffpaymentbillcontrollerPatientphn() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientPhn());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/withholdingTaxCalculationStatuses")
    public ResponseEntity<List<String>> apiStaffpaymentbillcontrollerWithholdingtaxcalculationstatuses() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTaxCalculationStatuses());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/toDate")
    public ResponseEntity<Date> apiStaffpaymentbillcontrollerTodate() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/fromDate")
    public ResponseEntity<Date> apiStaffpaymentbillcontrollerFromdate() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/totalPayingWithoutWht")
    public ResponseEntity<Double> apiStaffpaymentbillcontrollerTotalpayingwithoutwht() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPayingWithoutWht());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffPaymentBillController/newPayment")
    public ResponseEntity<Void> apiStaffpaymentbillcontrollerNewpayment() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        bean.newPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/totalPaying")
    public ResponseEntity<Double> apiStaffpaymentbillcontrollerTotalpaying() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPaying());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/withholdingTaxLimit")
    public ResponseEntity<Double> apiStaffpaymentbillcontrollerWithholdingtaxlimit() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTaxLimit());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffPaymentBillController/navigateToViewOpdPayProfessionalPayments")
    public ResponseEntity<Void> apiStaffpaymentbillcontrollerNavigatetoviewopdpayprofessionalpayments() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        bean.navigateToViewOpdPayProfessionalPayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/totalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute")
    public ResponseEntity<Double> apiStaffpaymentbillcontrollerTotalpaidforcurrentprofessionalforcurrentmonthforcurrentinstitute() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPaidForCurrentProfessionalForCurrentMonthForCurrentInstitute());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/withholdingTaxCalculationStatus")
    public ResponseEntity<String> apiStaffpaymentbillcontrollerWithholdingtaxcalculationstatus() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTaxCalculationStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.common.StaffPaymentBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffPaymentBillController/withholdingTax")
    public ResponseEntity<Double> apiStaffpaymentbillcontrollerWithholdingtax() {
        StaffPaymentBillController bean = staffPaymentBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWithholdingTax());
    }
}
