package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.LaboratoryManagementController;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.domain.core.data.lab.Priority;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhLaboratoryManagementControllerEndpoints {

    private final ObjectProvider<LaboratoryManagementController> laboratoryManagementControllerProvider;

    public RhLaboratoryManagementControllerEndpoints(ObjectProvider<LaboratoryManagementController> laboratoryManagementControllerProvider) {
        this.laboratoryManagementControllerProvider = laboratoryManagementControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/laboratoryManagementController/addIssueHistory")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerAddissuehistory() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.addIssueHistory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryManagementController/navigateToLaboratoryBills")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerNavigatetolaboratorybills() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.navigateToLaboratoryBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/bhtNo")
    public ResponseEntity<String> apiLaboratorymanagementcontrollerBhtno() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBhtNo());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/priority")
    public ResponseEntity<Priority> apiLaboratorymanagementcontrollerPriority() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPriority());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/printIndividualBarcodes")
    public ResponseEntity<Boolean> apiLaboratorymanagementcontrollerPrintindividualbarcodes() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPrintIndividualBarcodes());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryManagementController/navigateToInvestigation")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerNavigatetoinvestigation() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.navigateToInvestigation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryManagementController/makeNull")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerMakenull() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/filteringStatus")
    public ResponseEntity<String> apiLaboratorymanagementcontrollerFilteringstatus() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFilteringStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryManagementController/navigateToWorkSheet")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerNavigatetoworksheet() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.navigateToWorkSheet();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/investigationName")
    public ResponseEntity<String> apiLaboratorymanagementcontrollerInvestigationname() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvestigationName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/type")
    public ResponseEntity<String> apiLaboratorymanagementcontrollerType() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getType());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/toDate")
    public ResponseEntity<Date> apiLaboratorymanagementcontrollerTodate() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/billNo")
    public ResponseEntity<String> apiLaboratorymanagementcontrollerBillno() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillNo());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/patientName")
    public ResponseEntity<String> apiLaboratorymanagementcontrollerPatientname() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/laboratoryManagementController/navigateToBackFormPatientReportEditingView")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerNavigatetobackformpatientreporteditingview() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.navigateToBackFormPatientReportEditingView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryManagementController/navigateToSamples")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerNavigatetosamples() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.navigateToSamples();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/comment")
    public ResponseEntity<String> apiLaboratorymanagementcontrollerComment() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/sampleCollectionCancelReason")
    public ResponseEntity<String> apiLaboratorymanagementcontrollerSamplecollectioncancelreason() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSampleCollectionCancelReason());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/sampleRejectionComment")
    public ResponseEntity<String> apiLaboratorymanagementcontrollerSamplerejectioncomment() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSampleRejectionComment());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryManagementController/navigateToLaboratoryAdministration")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerNavigatetolaboratoryadministration() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.navigateToLaboratoryAdministration();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryManagementController/navigateToLaboratoryManagementDashboard")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerNavigatetolaboratorymanagementdashboard() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.navigateToLaboratoryManagementDashboard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/sampleId")
    public ResponseEntity<String> apiLaboratorymanagementcontrollerSampleid() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSampleId());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryManagementController/navigateToBackDashBoardFromWorkSheet")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerNavigatetobackdashboardfromworksheet() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.navigateToBackDashBoardFromWorkSheet();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/fromDate")
    public ResponseEntity<Date> apiLaboratorymanagementcontrollerFromdate() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryManagementController/navigateToReport")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerNavigatetoreport() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.navigateToReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/laboratoryManagementController/patientInvestigationStatus")
    public ResponseEntity<PatientInvestigationStatus> apiLaboratorymanagementcontrollerPatientinvestigationstatus() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientInvestigationStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryManagementController/processWorkSheet")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerProcessworksheet() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.processWorkSheet();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryManagementController/navigateToReportPrint")
    public ResponseEntity<Void> apiLaboratorymanagementcontrollerNavigatetoreportprint() {
        LaboratoryManagementController bean = laboratoryManagementControllerProvider.getObject();
        bean.navigateToReportPrint();
        return ResponseEntity.noContent().build();
    }
}
