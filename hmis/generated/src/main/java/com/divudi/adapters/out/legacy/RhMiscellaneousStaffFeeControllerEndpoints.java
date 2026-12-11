package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.MiscellaneousStaffFeeController;
import com.divudi.core.entity.Bill;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhMiscellaneousStaffFeeControllerEndpoints {

    private final ObjectProvider<MiscellaneousStaffFeeController> miscellaneousStaffFeeControllerProvider;

    public RhMiscellaneousStaffFeeControllerEndpoints(ObjectProvider<MiscellaneousStaffFeeController> miscellaneousStaffFeeControllerProvider) {
        this.miscellaneousStaffFeeControllerProvider = miscellaneousStaffFeeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.MiscellaneousStaffFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/miscellaneousStaffFeeController/navigateToMiscellaneousFeeReport")
    public ResponseEntity<Void> apiMiscellaneousstafffeecontrollerNavigatetomiscellaneousfeereport() {
        MiscellaneousStaffFeeController bean = miscellaneousStaffFeeControllerProvider.getObject();
        bean.navigateToMiscellaneousFeeReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.MiscellaneousStaffFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/miscellaneousStaffFeeController/clearCurrentEntry")
    public ResponseEntity<Void> apiMiscellaneousstafffeecontrollerClearcurrententry() {
        MiscellaneousStaffFeeController bean = miscellaneousStaffFeeControllerProvider.getObject();
        bean.clearCurrentEntry();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.MiscellaneousStaffFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/miscellaneousStaffFeeController/feeAmount")
    public ResponseEntity<Double> apiMiscellaneousstafffeecontrollerFeeamount() {
        MiscellaneousStaffFeeController bean = miscellaneousStaffFeeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFeeAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.MiscellaneousStaffFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/miscellaneousStaffFeeController/feeDescription")
    public ResponseEntity<String> apiMiscellaneousstafffeecontrollerFeedescription() {
        MiscellaneousStaffFeeController bean = miscellaneousStaffFeeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFeeDescription());
    }

    // delegates to the retained backing bean com.divudi.bean.common.MiscellaneousStaffFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/miscellaneousStaffFeeController/clearForm")
    public ResponseEntity<Void> apiMiscellaneousstafffeecontrollerClearform() {
        MiscellaneousStaffFeeController bean = miscellaneousStaffFeeControllerProvider.getObject();
        bean.clearForm();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.MiscellaneousStaffFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/miscellaneousStaffFeeController/fromDate")
    public ResponseEntity<Date> apiMiscellaneousstafffeecontrollerFromdate() {
        MiscellaneousStaffFeeController bean = miscellaneousStaffFeeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.MiscellaneousStaffFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/miscellaneousStaffFeeController/toDate")
    public ResponseEntity<Date> apiMiscellaneousstafffeecontrollerTodate() {
        MiscellaneousStaffFeeController bean = miscellaneousStaffFeeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.MiscellaneousStaffFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/miscellaneousStaffFeeController/totalAmount")
    public ResponseEntity<Double> apiMiscellaneousstafffeecontrollerTotalamount() {
        MiscellaneousStaffFeeController bean = miscellaneousStaffFeeControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.MiscellaneousStaffFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/miscellaneousStaffFeeController/navigateToMiscellaneousBillReport")
    public ResponseEntity<Void> apiMiscellaneousstafffeecontrollerNavigatetomiscellaneousbillreport() {
        MiscellaneousStaffFeeController bean = miscellaneousStaffFeeControllerProvider.getObject();
        bean.navigateToMiscellaneousBillReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.MiscellaneousStaffFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/miscellaneousStaffFeeController/finalizeBill")
    public ResponseEntity<Void> apiMiscellaneousstafffeecontrollerFinalizebill() {
        MiscellaneousStaffFeeController bean = miscellaneousStaffFeeControllerProvider.getObject();
        bean.finalizeBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.MiscellaneousStaffFeeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/miscellaneousStaffFeeController/currentBill")
    public ResponseEntity<MiscellaneousStaffFeeControllerCurrentBillView> apiMiscellaneousstafffeecontrollerCurrentbill() {
        MiscellaneousStaffFeeController bean = miscellaneousStaffFeeControllerProvider.getObject();
        return ResponseEntity.ok(toMiscellaneousStaffFeeControllerCurrentBillView(bean.getCurrentBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record MiscellaneousStaffFeeControllerCurrentBillView(String deptId) {}

    private static MiscellaneousStaffFeeControllerCurrentBillView toMiscellaneousStaffFeeControllerCurrentBillView(Bill source) {
        return source == null ? null : new MiscellaneousStaffFeeControllerCurrentBillView(source.getDeptId());
    }
}
