package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.InvestigationWiseReport;
import com.divudi.adapters.out.legacy.bean.lab.InvestigationWiseReport.InvestigationWiseRow;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInvestigationWiseReportEndpoints {

    private final ObjectProvider<InvestigationWiseReport> investigationWiseReportProvider;

    public RhInvestigationWiseReportEndpoints(ObjectProvider<InvestigationWiseReport> investigationWiseReportProvider) {
        this.investigationWiseReportProvider = investigationWiseReportProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationWiseReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationWiseReport/fromDate")
    public ResponseEntity<Date> apiInvestigationwisereportFromdate() {
        InvestigationWiseReport bean = investigationWiseReportProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationWiseReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationWiseReport/reportData")
    public ResponseEntity<List<InvestigationWiseReportReportDataView>> apiInvestigationwisereportReportdata() {
        InvestigationWiseReport bean = investigationWiseReportProvider.getObject();
        List<InvestigationWiseRow> legacyItems = bean.getReportData();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInvestigationWiseReportReportDataView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InvestigationWiseReportReportDataView(String age, String createdAt, String gender, String investigationName, String laboratoryName, String mrn, String patientName, String visitType) {}

    private static InvestigationWiseReportReportDataView toInvestigationWiseReportReportDataView(InvestigationWiseRow source) {
        return source == null ? null : new InvestigationWiseReportReportDataView(source.getAge(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getGender(), source.getInvestigationName(), source.getLaboratoryName(), source.getMrn(), source.getPatientName(), source.getVisitType());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationWiseReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationWiseReport/toDate")
    public ResponseEntity<Date> apiInvestigationwisereportTodate() {
        InvestigationWiseReport bean = investigationWiseReportProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationWiseReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationWiseReport/visitType")
    public ResponseEntity<String> apiInvestigationwisereportVisittype() {
        InvestigationWiseReport bean = investigationWiseReportProvider.getObject();
        return ResponseEntity.ok(bean.getVisitType());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.InvestigationWiseReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/investigationWiseReport/gender")
    public ResponseEntity<String> apiInvestigationwisereportGender() {
        InvestigationWiseReport bean = investigationWiseReportProvider.getObject();
        return ResponseEntity.ok(bean.getGender());
    }
}
