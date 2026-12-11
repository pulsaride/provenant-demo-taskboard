package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.PatientDepositHistoryReportController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientDepositHistoryReportControllerEndpoints {

    private final ObjectProvider<PatientDepositHistoryReportController> patientDepositHistoryReportControllerProvider;

    public RhPatientDepositHistoryReportControllerEndpoints(ObjectProvider<PatientDepositHistoryReportController> patientDepositHistoryReportControllerProvider) {
        this.patientDepositHistoryReportControllerProvider = patientDepositHistoryReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositHistoryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositHistoryReportController/totalDebit")
    public ResponseEntity<Double> apiPatientdeposithistoryreportcontrollerTotaldebit() {
        PatientDepositHistoryReportController bean = patientDepositHistoryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDebit());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositHistoryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositHistoryReportController/toDate")
    public ResponseEntity<Date> apiPatientdeposithistoryreportcontrollerTodate() {
        PatientDepositHistoryReportController bean = patientDepositHistoryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositHistoryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientDepositHistoryReportController/navigateToPatientDepositHistoriesReport")
    public ResponseEntity<Void> apiPatientdeposithistoryreportcontrollerNavigatetopatientdeposithistoriesreport() {
        PatientDepositHistoryReportController bean = patientDepositHistoryReportControllerProvider.getObject();
        bean.navigateToPatientDepositHistoriesReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositHistoryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositHistoryReportController/totalCredit")
    public ResponseEntity<Double> apiPatientdeposithistoryreportcontrollerTotalcredit() {
        PatientDepositHistoryReportController bean = patientDepositHistoryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCredit());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositHistoryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositHistoryReportController/fromDate")
    public ResponseEntity<Date> apiPatientdeposithistoryreportcontrollerFromdate() {
        PatientDepositHistoryReportController bean = patientDepositHistoryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
