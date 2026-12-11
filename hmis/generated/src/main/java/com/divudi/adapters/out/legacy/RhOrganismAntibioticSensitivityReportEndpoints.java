package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.OrganismAntibioticSensitivityReport;
import com.divudi.adapters.out.legacy.bean.lab.OrganismAntibioticSensitivityReport.SensitivityRow;
import com.divudi.core.entity.Patient;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOrganismAntibioticSensitivityReportEndpoints {

    private final ObjectProvider<OrganismAntibioticSensitivityReport> organismAntibioticSensitivityReportProvider;

    public RhOrganismAntibioticSensitivityReportEndpoints(ObjectProvider<OrganismAntibioticSensitivityReport> organismAntibioticSensitivityReportProvider) {
        this.organismAntibioticSensitivityReportProvider = organismAntibioticSensitivityReportProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.OrganismAntibioticSensitivityReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/organismAntibioticSensitivityReport/currentDate")
    public ResponseEntity<Date> apiOrganismantibioticsensitivityreportCurrentdate() {
        OrganismAntibioticSensitivityReport bean = organismAntibioticSensitivityReportProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.OrganismAntibioticSensitivityReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/organismAntibioticSensitivityReport/toDate")
    public ResponseEntity<Date> apiOrganismantibioticsensitivityreportTodate() {
        OrganismAntibioticSensitivityReport bean = organismAntibioticSensitivityReportProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.OrganismAntibioticSensitivityReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/organismAntibioticSensitivityReport/patient")
    public ResponseEntity<OrganismAntibioticSensitivityReportPatientView> apiOrganismantibioticsensitivityreportPatient() {
        OrganismAntibioticSensitivityReport bean = organismAntibioticSensitivityReportProvider.getObject();
        return ResponseEntity.ok(toOrganismAntibioticSensitivityReportPatientView(bean.getPatient()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OrganismAntibioticSensitivityReportPatientView(String phn) {}

    private static OrganismAntibioticSensitivityReportPatientView toOrganismAntibioticSensitivityReportPatientView(Patient source) {
        return source == null ? null : new OrganismAntibioticSensitivityReportPatientView(source.getPhn());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.OrganismAntibioticSensitivityReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/organismAntibioticSensitivityReport/sensitivity")
    public ResponseEntity<String> apiOrganismantibioticsensitivityreportSensitivity() {
        OrganismAntibioticSensitivityReport bean = organismAntibioticSensitivityReportProvider.getObject();
        return ResponseEntity.ok(bean.getSensitivity());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.OrganismAntibioticSensitivityReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/organismAntibioticSensitivityReport/visitType")
    public ResponseEntity<String> apiOrganismantibioticsensitivityreportVisittype() {
        OrganismAntibioticSensitivityReport bean = organismAntibioticSensitivityReportProvider.getObject();
        return ResponseEntity.ok(bean.getVisitType());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.OrganismAntibioticSensitivityReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/organismAntibioticSensitivityReport/fromDate")
    public ResponseEntity<Date> apiOrganismantibioticsensitivityreportFromdate() {
        OrganismAntibioticSensitivityReport bean = organismAntibioticSensitivityReportProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.OrganismAntibioticSensitivityReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/organismAntibioticSensitivityReport/reportData")
    public ResponseEntity<List<OrganismAntibioticSensitivityReportReportDataView>> apiOrganismantibioticsensitivityreportReportdata() {
        OrganismAntibioticSensitivityReport bean = organismAntibioticSensitivityReportProvider.getObject();
        List<SensitivityRow> legacyItems = bean.getReportData();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toOrganismAntibioticSensitivityReportReportDataView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OrganismAntibioticSensitivityReportReportDataView(String antibiotic, String investigationName, String mrn, String patientLocation, String patientName, String remarks, String sampleId, String sensitivity, String specimen, String visitType) {}

    private static OrganismAntibioticSensitivityReportReportDataView toOrganismAntibioticSensitivityReportReportDataView(SensitivityRow source) {
        return source == null ? null : new OrganismAntibioticSensitivityReportReportDataView(source.getAntibiotic(), source.getInvestigationName(), source.getMrn(), source.getPatientLocation(), source.getPatientName(), source.getRemarks(), source.getSampleId(), source.getSensitivity(), source.getSpecimen(), source.getVisitType());
    }
}
