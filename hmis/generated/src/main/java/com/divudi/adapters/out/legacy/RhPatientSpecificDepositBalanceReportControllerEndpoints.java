package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.PatientSpecificDepositBalanceReportController;
import com.divudi.core.data.dto.PatientDepositBalanceDto;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientSpecificDepositBalanceReportControllerEndpoints {

    private final ObjectProvider<PatientSpecificDepositBalanceReportController> patientSpecificDepositBalanceReportControllerProvider;

    public RhPatientSpecificDepositBalanceReportControllerEndpoints(ObjectProvider<PatientSpecificDepositBalanceReportController> patientSpecificDepositBalanceReportControllerProvider) {
        this.patientSpecificDepositBalanceReportControllerProvider = patientSpecificDepositBalanceReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientSpecificDepositBalanceReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientSpecificDepositBalanceReportController/reportDate")
    public ResponseEntity<Date> apiPatientspecificdepositbalancereportcontrollerReportdate() {
        PatientSpecificDepositBalanceReportController bean = patientSpecificDepositBalanceReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientSpecificDepositBalanceReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientSpecificDepositBalanceReportController/patientDepositBalanceDtos")
    public ResponseEntity<List<PatientSpecificDepositBalanceReportControllerPatientDepositBalanceDtosView>> apiPatientspecificdepositbalancereportcontrollerPatientdepositbalancedtos() {
        PatientSpecificDepositBalanceReportController bean = patientSpecificDepositBalanceReportControllerProvider.getObject();
        List<PatientDepositBalanceDto> legacyItems = bean.getPatientDepositBalanceDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientSpecificDepositBalanceReportControllerPatientDepositBalanceDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientSpecificDepositBalanceReportControllerPatientDepositBalanceDtosView(Double balance, String departmentName, String institutionName, String siteName) {}

    private static PatientSpecificDepositBalanceReportControllerPatientDepositBalanceDtosView toPatientSpecificDepositBalanceReportControllerPatientDepositBalanceDtosView(PatientDepositBalanceDto source) {
        return source == null ? null : new PatientSpecificDepositBalanceReportControllerPatientDepositBalanceDtosView(source.getBalance(), source.getDepartmentName(), source.getInstitutionName(), source.getSiteName());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientSpecificDepositBalanceReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientSpecificDepositBalanceReportController/totalBalance")
    public ResponseEntity<Double> apiPatientspecificdepositbalancereportcontrollerTotalbalance() {
        PatientSpecificDepositBalanceReportController bean = patientSpecificDepositBalanceReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientSpecificDepositBalanceReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientSpecificDepositBalanceReportController/navigateToPatientSpecificDepositBalanceReport")
    public ResponseEntity<Void> apiPatientspecificdepositbalancereportcontrollerNavigatetopatientspecificdepositbalancereport() {
        PatientSpecificDepositBalanceReportController bean = patientSpecificDepositBalanceReportControllerProvider.getObject();
        bean.navigateToPatientSpecificDepositBalanceReport();
        return ResponseEntity.noContent().build();
    }
}
