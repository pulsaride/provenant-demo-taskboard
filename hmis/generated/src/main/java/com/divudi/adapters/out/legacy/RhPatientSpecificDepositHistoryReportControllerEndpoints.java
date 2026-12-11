package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.PatientSpecificDepositHistoryReportController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientSpecificDepositHistoryReportControllerEndpoints {

    private final ObjectProvider<PatientSpecificDepositHistoryReportController> patientSpecificDepositHistoryReportControllerProvider;

    public RhPatientSpecificDepositHistoryReportControllerEndpoints(ObjectProvider<PatientSpecificDepositHistoryReportController> patientSpecificDepositHistoryReportControllerProvider) {
        this.patientSpecificDepositHistoryReportControllerProvider = patientSpecificDepositHistoryReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientSpecificDepositHistoryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientSpecificDepositHistoryReportController/navigateToPatientSpecificDepositHistoriesReport")
    public ResponseEntity<Void> apiPatientspecificdeposithistoryreportcontrollerNavigatetopatientspecificdeposithistoriesreport() {
        PatientSpecificDepositHistoryReportController bean = patientSpecificDepositHistoryReportControllerProvider.getObject();
        bean.navigateToPatientSpecificDepositHistoriesReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientSpecificDepositHistoryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientSpecificDepositHistoryReportController/totalDebit")
    public ResponseEntity<Double> apiPatientspecificdeposithistoryreportcontrollerTotaldebit() {
        PatientSpecificDepositHistoryReportController bean = patientSpecificDepositHistoryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDebit());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientSpecificDepositHistoryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientSpecificDepositHistoryReportController/totalCredit")
    public ResponseEntity<Double> apiPatientspecificdeposithistoryreportcontrollerTotalcredit() {
        PatientSpecificDepositHistoryReportController bean = patientSpecificDepositHistoryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCredit());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientSpecificDepositHistoryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientSpecificDepositHistoryReportController/toDate")
    public ResponseEntity<Date> apiPatientspecificdeposithistoryreportcontrollerTodate() {
        PatientSpecificDepositHistoryReportController bean = patientSpecificDepositHistoryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientSpecificDepositHistoryReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientSpecificDepositHistoryReportController/fromDate")
    public ResponseEntity<Date> apiPatientspecificdeposithistoryreportcontrollerFromdate() {
        PatientSpecificDepositHistoryReportController bean = patientSpecificDepositHistoryReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
