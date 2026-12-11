package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.BillBhtController;
import com.divudi.domain.core.data.lab.Priority;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhBillBhtControllerEndpoints {

    private final ObjectProvider<BillBhtController> billBhtControllerProvider;

    public RhBillBhtControllerEndpoints(ObjectProvider<BillBhtController> billBhtControllerProvider) {
        this.billBhtControllerProvider = billBhtControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/printFormatFiveFiveCustom1")
    public ResponseEntity<Boolean> apiBillbhtcontrollerPrintformatfivefivecustom1() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPrintFormatFiveFiveCustom1());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billBhtController/navigateToNewBillFromPrintLabelsForInvestigations")
    public ResponseEntity<Void> apiBillbhtcontrollerNavigatetonewbillfromprintlabelsforinvestigations() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        bean.navigateToNewBillFromPrintLabelsForInvestigations();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/marginTotal")
    public ResponseEntity<Double> apiBillbhtcontrollerMargintotal() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMarginTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billBhtController/currentBillItemPriority")
    public ResponseEntity<Priority> apiBillbhtcontrollerCurrentbillitempriority() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentBillItemPriority());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billBhtController/navigateToAddServicesFromAdmissionProfile")
    public ResponseEntity<Void> apiBillbhtcontrollerNavigatetoaddservicesfromadmissionprofile() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        bean.navigateToAddServicesFromAdmissionProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/printFormatA4Printed")
    public ResponseEntity<Boolean> apiBillbhtcontrollerPrintformata4printed() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPrintFormatA4Printed());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/printFormatFiveFiveCustom3")
    public ResponseEntity<Boolean> apiBillbhtcontrollerPrintformatfivefivecustom3() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPrintFormatFiveFiveCustom3());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/printFormatFiveEightInch")
    public ResponseEntity<Boolean> apiBillbhtcontrollerPrintformatfiveeightinch() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPrintFormatFiveEightInch());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billBhtController/navigateToAddServiceFromMenu")
    public ResponseEntity<Void> apiBillbhtcontrollerNavigatetoaddservicefrommenu() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        bean.navigateToAddServiceFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/printFormatPos")
    public ResponseEntity<Boolean> apiBillbhtcontrollerPrintformatpos() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPrintFormatPos());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/netTotal")
    public ResponseEntity<Double> apiBillbhtcontrollerNettotal() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billBhtController/currentBillItemQty")
    public ResponseEntity<Double> apiBillbhtcontrollerCurrentbillitemqty() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentBillItemQty());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/discount")
    public ResponseEntity<Double> apiBillbhtcontrollerDiscount() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/printFormatA4")
    public ResponseEntity<Boolean> apiBillbhtcontrollerPrintformata4() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPrintFormatA4());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billBhtController/navigateToAddServicesFromMenu")
    public ResponseEntity<Void> apiBillbhtcontrollerNavigatetoaddservicesfrommenu() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        bean.navigateToAddServicesFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/vat")
    public ResponseEntity<Double> apiBillbhtcontrollerVat() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVat());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/vatPlusNetTotal")
    public ResponseEntity<Double> apiBillbhtcontrollerVatplusnettotal() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVatPlusNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/total")
    public ResponseEntity<Double> apiBillbhtcontrollerTotal() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.BillBhtController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billBhtController/printFormatFiveFivePrinted")
    public ResponseEntity<Boolean> apiBillbhtcontrollerPrintformatfivefiveprinted() {
        BillBhtController bean = billBhtControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPrintFormatFiveFivePrinted());
    }
}
