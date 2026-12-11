package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.hr.WorkingTimeController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.hr.FingerPrintRecord;
import com.divudi.core.entity.hr.WorkingTime;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhWorkingTimeControllerEndpoints {

    private final ObjectProvider<WorkingTimeController> workingTimeControllerProvider;

    public RhWorkingTimeControllerEndpoints(ObjectProvider<WorkingTimeController> workingTimeControllerProvider) {
        this.workingTimeControllerProvider = workingTimeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/workingTimeController/navigateToListCurrentWorkTimes")
    public ResponseEntity<Void> apiWorkingtimecontrollerNavigatetolistcurrentworktimes() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        bean.navigateToListCurrentWorkTimes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/workingTimeController/otherFeeValue")
    public ResponseEntity<Double> apiWorkingtimecontrollerOtherfeevalue() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtherFeeValue());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/workingTimeController/shiftPaymentValue")
    public ResponseEntity<Double> apiWorkingtimecontrollerShiftpaymentvalue() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getShiftPaymentValue());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/workingTimeController/navigateToMarkIn")
    public ResponseEntity<Void> apiWorkingtimecontrollerNavigatetomarkin() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        bean.navigateToMarkIn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/workingTimeController/fromDate")
    public ResponseEntity<Date> apiWorkingtimecontrollerFromdate() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/workingTimeController/navigateToListWorkTimes")
    public ResponseEntity<Void> apiWorkingtimecontrollerNavigatetolistworktimes() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        bean.navigateToListWorkTimes();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/workingTimeController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiWorkingtimecontrollerPaymentmethod() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/workingTimeController/admissionRate")
    public ResponseEntity<Double> apiWorkingtimecontrollerAdmissionrate() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionRate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/workingTimeController/workingTimeForPayment")
    public ResponseEntity<WorkingTimeControllerWorkingTimeForPaymentView> apiWorkingtimecontrollerWorkingtimeforpayment() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        return ResponseEntity.ok(toWorkingTimeControllerWorkingTimeForPaymentView(bean.getWorkingTimeForPayment()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record WorkingTimeControllerWorkingTimeForPaymentView(WorkingTimeControllerWorkingTimeForPaymentEndRecordView endRecord, WorkingTimeControllerWorkingTimeForPaymentStartRecordView startRecord) {}

    private static WorkingTimeControllerWorkingTimeForPaymentView toWorkingTimeControllerWorkingTimeForPaymentView(WorkingTime source) {
        return source == null ? null : new WorkingTimeControllerWorkingTimeForPaymentView(source.getEndRecord() == null ? null : toWorkingTimeControllerWorkingTimeForPaymentEndRecordView(source.getEndRecord()), source.getStartRecord() == null ? null : toWorkingTimeControllerWorkingTimeForPaymentStartRecordView(source.getStartRecord()));
    }

    public record WorkingTimeControllerWorkingTimeForPaymentEndRecordView(String recordTimeStamp) {}

    private static WorkingTimeControllerWorkingTimeForPaymentEndRecordView toWorkingTimeControllerWorkingTimeForPaymentEndRecordView(FingerPrintRecord source) {
        return source == null ? null : new WorkingTimeControllerWorkingTimeForPaymentEndRecordView(source.getRecordTimeStamp() == null ? "" : String.valueOf(source.getRecordTimeStamp()));
    }

    public record WorkingTimeControllerWorkingTimeForPaymentStartRecordView(String recordTimeStamp) {}

    private static WorkingTimeControllerWorkingTimeForPaymentStartRecordView toWorkingTimeControllerWorkingTimeForPaymentStartRecordView(FingerPrintRecord source) {
        return source == null ? null : new WorkingTimeControllerWorkingTimeForPaymentStartRecordView(source.getRecordTimeStamp() == null ? "" : String.valueOf(source.getRecordTimeStamp()));
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/workingTimeController/totalStaffWorkingPayment")
    public ResponseEntity<Double> apiWorkingtimecontrollerTotalstaffworkingpayment() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalStaffWorkingPayment());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/workingTimeController/staffPaymentsCompleted")
    public ResponseEntity<List<WorkingTimeControllerStaffPaymentsCompletedView>> apiWorkingtimecontrollerStaffpaymentscompleted() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        List<WorkingTime> legacyItems = bean.getStaffPaymentsCompleted();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toWorkingTimeControllerStaffPaymentsCompletedView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record WorkingTimeControllerStaffPaymentsCompletedView(WorkingTimeControllerStaffPaymentsCompletedProfessinoalPaymentBillView professinoalPaymentBill) {}

    private static WorkingTimeControllerStaffPaymentsCompletedView toWorkingTimeControllerStaffPaymentsCompletedView(WorkingTime source) {
        return source == null ? null : new WorkingTimeControllerStaffPaymentsCompletedView(source.getProfessinoalPaymentBill() == null ? null : toWorkingTimeControllerStaffPaymentsCompletedProfessinoalPaymentBillView(source.getProfessinoalPaymentBill()));
    }

    public record WorkingTimeControllerStaffPaymentsCompletedProfessinoalPaymentBillView(String billDate, double netTotal) {}

    private static WorkingTimeControllerStaffPaymentsCompletedProfessinoalPaymentBillView toWorkingTimeControllerStaffPaymentsCompletedProfessinoalPaymentBillView(Bill source) {
        return source == null ? null : new WorkingTimeControllerStaffPaymentsCompletedProfessinoalPaymentBillView(source.getBillDate() == null ? "" : String.valueOf(source.getBillDate()), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/workingTimeController/toDate")
    public ResponseEntity<Date> apiWorkingtimecontrollerTodate() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/workingTimeController/admissionFeeValue")
    public ResponseEntity<Double> apiWorkingtimecontrollerAdmissionfeevalue() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionFeeValue());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/workingTimeController/markOut")
    public ResponseEntity<Void> apiWorkingtimecontrollerMarkout() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        bean.markOut();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.WorkingTimeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/workingTimeController/billFeeValue")
    public ResponseEntity<Double> apiWorkingtimecontrollerBillfeevalue() {
        WorkingTimeController bean = workingTimeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillFeeValue());
    }
}
