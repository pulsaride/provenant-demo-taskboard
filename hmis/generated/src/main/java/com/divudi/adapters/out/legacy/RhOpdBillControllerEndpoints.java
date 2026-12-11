package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.opd.OpdBillController;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.domain.core.data.lab.Priority;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOpdBillControllerEndpoints {

    private final ObjectProvider<OpdBillController> opdBillControllerProvider;

    public RhOpdBillControllerEndpoints(ObjectProvider<OpdBillController> opdBillControllerProvider) {
        this.opdBillControllerProvider = opdBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/toDate")
    public ResponseEntity<Date> apiOpdbillcontrollerTodate() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdBillController/navigateToOpdBillItemList")
    public ResponseEntity<Void> apiOpdbillcontrollerNavigatetoopdbillitemlist() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        bean.navigateToOpdBillItemList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/discount")
    public ResponseEntity<Double> apiOpdbillcontrollerDiscount() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/fromDate")
    public ResponseEntity<Date> apiOpdbillcontrollerFromdate() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/sessionDate")
    public ResponseEntity<Date> apiOpdbillcontrollerSessiondate() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSessionDate());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdBillController/navigateToNewInwardServiceBill")
    public ResponseEntity<Void> apiOpdbillcontrollerNavigatetonewinwardservicebill() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        bean.navigateToNewInwardServiceBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/indication")
    public ResponseEntity<String> apiOpdbillcontrollerIndication() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getIndication());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdBillController/navigateToOpdCancellationBillList")
    public ResponseEntity<Void> apiOpdbillcontrollerNavigatetoopdcancellationbilllist() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        bean.navigateToOpdCancellationBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdBillController/navigateToOpdBillPayments")
    public ResponseEntity<Void> apiOpdbillcontrollerNavigatetoopdbillpayments() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        bean.navigateToOpdBillPayments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/title")
    public ResponseEntity<List<Map<String, String>>> apiOpdbillcontrollerTitle() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        var optionSource = bean.getTitle();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/strTenderedValue")
    public ResponseEntity<String> apiOpdbillcontrollerStrtenderedvalue() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStrTenderedValue());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/netTotal")
    public ResponseEntity<Double> apiOpdbillcontrollerNettotal() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdBillController/navigateToOpdBatchBillList")
    public ResponseEntity<Void> apiOpdbillcontrollerNavigatetoopdbatchbilllist() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        bean.navigateToOpdBatchBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/comment")
    public ResponseEntity<String> apiOpdbillcontrollerComment() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdBillController/makeNull")
    public ResponseEntity<Void> apiOpdbillcontrollerMakenull() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/totalHospitalFee")
    public ResponseEntity<Double> apiOpdbillcontrollerTotalhospitalfee() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalHospitalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdBillController/navigateToOpdAnalyticsIndex")
    public ResponseEntity<Void> apiOpdbillcontrollerNavigatetoopdanalyticsindex() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        bean.navigateToOpdAnalyticsIndex();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/totalSaffFee")
    public ResponseEntity<Double> apiOpdbillcontrollerTotalsafffee() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalSaffFee());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/opdBillController/currentBillItemPriority")
    public ResponseEntity<Priority> apiOpdbillcontrollerCurrentbillitempriority() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentBillItemPriority());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/total")
    public ResponseEntity<Double> apiOpdbillcontrollerTotal() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/localNumber")
    public ResponseEntity<String> apiOpdbillcontrollerLocalnumber() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLocalNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/sex")
    public ResponseEntity<List<Map<String, String>>> apiOpdbillcontrollerSex() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        var optionSource = bean.getSex();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdBillController/navigateToViewOpdBatchBill")
    public ResponseEntity<Void> apiOpdbillcontrollerNavigatetoviewopdbatchbill() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        bean.navigateToViewOpdBatchBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/opdBillController/currentBillItemQty")
    public ResponseEntity<Double> apiOpdbillcontrollerCurrentbillitemqty() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentBillItemQty());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdBillController/navigateToOpdBillList")
    public ResponseEntity<Void> apiOpdbillcontrollerNavigatetoopdbilllist() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        bean.navigateToOpdBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/vat")
    public ResponseEntity<Double> apiOpdbillcontrollerVat() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVat());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdBillController/navigateToNewOpdBillFromToken")
    public ResponseEntity<Void> apiOpdbillcontrollerNavigatetonewopdbillfromtoken() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        bean.navigateToNewOpdBillFromToken();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillController/patientDetailsEditable")
    public ResponseEntity<Boolean> apiOpdbillcontrollerPatientdetailseditable() {
        OpdBillController bean = opdBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }
}
