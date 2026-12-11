package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardLaboratoryController;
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
public class RhInwardLaboratoryControllerEndpoints {

    private final ObjectProvider<InwardLaboratoryController> inwardLaboratoryControllerProvider;

    public RhInwardLaboratoryControllerEndpoints(ObjectProvider<InwardLaboratoryController> inwardLaboratoryControllerProvider) {
        this.inwardLaboratoryControllerProvider = inwardLaboratoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardLaboratoryController/navigateToInwardLaboratoryBills")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerNavigatetoinwardlaboratorybills() {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.navigateToInwardLaboratoryBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardLaboratoryController/searchPatientReports")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerSearchpatientreports(@RequestBody InwardLaboratoryControllerSearchPatientReportsRequest body) {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.setBhtNumber(body.bhtNumber());
        bean.setBillNumber(body.billNumber());
        bean.searchPatientReports();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardLaboratoryControllerSearchPatientReportsRequest(String bhtNumber, String billNumber) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardLaboratoryController/navigateToBackFromPatientReportPrintView")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerNavigatetobackfrompatientreportprintview() {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.navigateToBackFromPatientReportPrintView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardLaboratoryController/searchInwardLabBills")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerSearchinwardlabbills(@RequestBody InwardLaboratoryControllerSearchInwardLabBillsRequest body) {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.setBhtNumber(body.bhtNumber());
        bean.setBillNumber(body.billNumber());
        bean.searchInwardLabBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardLaboratoryControllerSearchInwardLabBillsRequest(String bhtNumber, String billNumber) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardLaboratoryController/clearFilters")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerClearfilters(@RequestBody InwardLaboratoryControllerClearFiltersRequest body) {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.setBhtNumber(body.bhtNumber());
        bean.setBillNumber(body.billNumber());
        bean.clearFilters();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardLaboratoryControllerClearFiltersRequest(String bhtNumber, String billNumber) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardLaboratoryController/billNumber")
    public ResponseEntity<String> apiInwardlaboratorycontrollerBillnumber() {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardLaboratoryController/reGenerateSampleForRejectSamples")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerRegeneratesampleforrejectsamples() {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.reGenerateSampleForRejectSamples();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardLaboratoryController/rejectSamples")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerRejectsamples() {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.rejectSamples();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardLaboratoryController/collectSamples")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerCollectsamples() {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.collectSamples();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardLaboratoryController/navigateToInwardLaboratoryReports")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerNavigatetoinwardlaboratoryreports() {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.navigateToInwardLaboratoryReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardLaboratoryController/sendSamplesToLab")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerSendsamplestolab() {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.sendSamplesToLab();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardLaboratoryController/bhtNumber")
    public ResponseEntity<String> apiInwardlaboratorycontrollerBhtnumber() {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBhtNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardLaboratoryController/inwardTypeDepartments")
    public ResponseEntity<List<Map<String, String>>> apiInwardlaboratorycontrollerInwardtypedepartments() {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        var optionSource = bean.getInwardTypeDepartments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardLaboratoryController/searchPatientSamples")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerSearchpatientsamples(@RequestBody InwardLaboratoryControllerSearchPatientSamplesRequest body) {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.setBhtNumber(body.bhtNumber());
        bean.setBillNumber(body.billNumber());
        bean.searchPatientSamples();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardLaboratoryControllerSearchPatientSamplesRequest(String bhtNumber, String billNumber) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardLaboratoryController/navigateToInwardLaboratoryDashboard")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerNavigatetoinwardlaboratorydashboard() {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.navigateToInwardLaboratoryDashboard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardLaboratoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardLaboratoryController/navigateToInwardLaboratorySamples")
    public ResponseEntity<Void> apiInwardlaboratorycontrollerNavigatetoinwardlaboratorysamples() {
        InwardLaboratoryController bean = inwardLaboratoryControllerProvider.getObject();
        bean.navigateToInwardLaboratorySamples();
        return ResponseEntity.noContent().build();
    }
}
