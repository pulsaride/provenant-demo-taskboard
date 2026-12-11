package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.BillPackageMedicalController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhBillPackageMedicalControllerEndpoints {

    private final ObjectProvider<BillPackageMedicalController> billPackageMedicalControllerProvider;

    public RhBillPackageMedicalControllerEndpoints(ObjectProvider<BillPackageMedicalController> billPackageMedicalControllerProvider) {
        this.billPackageMedicalControllerProvider = billPackageMedicalControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageMedicalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billPackageMedicalController/navigateToReportOpdPackage")
    public ResponseEntity<Void> apiBillpackagemedicalcontrollerNavigatetoreportopdpackage() {
        BillPackageMedicalController bean = billPackageMedicalControllerProvider.getObject();
        bean.navigateToReportOpdPackage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageMedicalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billPackageMedicalController/createOtherPackageBillItems")
    public ResponseEntity<Void> apiBillpackagemedicalcontrollerCreateotherpackagebillitems() {
        BillPackageMedicalController bean = billPackageMedicalControllerProvider.getObject();
        bean.createOtherPackageBillItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageMedicalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageMedicalController/total")
    public ResponseEntity<Double> apiBillpackagemedicalcontrollerTotal() {
        BillPackageMedicalController bean = billPackageMedicalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageMedicalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageMedicalController/canceledBillTotal")
    public ResponseEntity<Double> apiBillpackagemedicalcontrollerCanceledbilltotal() {
        BillPackageMedicalController bean = billPackageMedicalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCanceledBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageMedicalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billPackageMedicalController/makeNull")
    public ResponseEntity<Void> apiBillpackagemedicalcontrollerMakenull() {
        BillPackageMedicalController bean = billPackageMedicalControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageMedicalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageMedicalController/refundedBillTotal")
    public ResponseEntity<Double> apiBillpackagemedicalcontrollerRefundedbilltotal() {
        BillPackageMedicalController bean = billPackageMedicalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefundedBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageMedicalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageMedicalController/frmDate")
    public ResponseEntity<Date> apiBillpackagemedicalcontrollerFrmdate() {
        BillPackageMedicalController bean = billPackageMedicalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFrmDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageMedicalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billPackageMedicalController/navigateToReportOpdPackageBill")
    public ResponseEntity<Void> apiBillpackagemedicalcontrollerNavigatetoreportopdpackagebill() {
        BillPackageMedicalController bean = billPackageMedicalControllerProvider.getObject();
        bean.navigateToReportOpdPackageBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageMedicalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageMedicalController/toDate")
    public ResponseEntity<Date> apiBillpackagemedicalcontrollerTodate() {
        BillPackageMedicalController bean = billPackageMedicalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageMedicalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageMedicalController/billedBillTotal")
    public ResponseEntity<Double> apiBillpackagemedicalcontrollerBilledbilltotal() {
        BillPackageMedicalController bean = billPackageMedicalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBilledBillTotal());
    }
}
