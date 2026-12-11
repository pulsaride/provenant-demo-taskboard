package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.PatientDepositBalanceReportController;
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
public class RhPatientDepositBalanceReportControllerEndpoints {

    private final ObjectProvider<PatientDepositBalanceReportController> patientDepositBalanceReportControllerProvider;

    public RhPatientDepositBalanceReportControllerEndpoints(ObjectProvider<PatientDepositBalanceReportController> patientDepositBalanceReportControllerProvider) {
        this.patientDepositBalanceReportControllerProvider = patientDepositBalanceReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositBalanceReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientDepositBalanceReportController/navigateToPatientDepositBalanceReport")
    public ResponseEntity<Void> apiPatientdepositbalancereportcontrollerNavigatetopatientdepositbalancereport() {
        PatientDepositBalanceReportController bean = patientDepositBalanceReportControllerProvider.getObject();
        bean.navigateToPatientDepositBalanceReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositBalanceReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositBalanceReportController/reportDate")
    public ResponseEntity<Date> apiPatientdepositbalancereportcontrollerReportdate() {
        PatientDepositBalanceReportController bean = patientDepositBalanceReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositBalanceReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositBalanceReportController/totalBalance")
    public ResponseEntity<Double> apiPatientdepositbalancereportcontrollerTotalbalance() {
        PatientDepositBalanceReportController bean = patientDepositBalanceReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositBalanceReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositBalanceReportController/patientDepositBalanceDtos")
    public ResponseEntity<List<PatientDepositBalanceReportControllerPatientDepositBalanceDtosView>> apiPatientdepositbalancereportcontrollerPatientdepositbalancedtos() {
        PatientDepositBalanceReportController bean = patientDepositBalanceReportControllerProvider.getObject();
        List<PatientDepositBalanceDto> legacyItems = bean.getPatientDepositBalanceDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientDepositBalanceReportControllerPatientDepositBalanceDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientDepositBalanceReportControllerPatientDepositBalanceDtosView(Double balance, String departmentName, String institutionName, String patientName, String patientPhn, String siteName) {}

    private static PatientDepositBalanceReportControllerPatientDepositBalanceDtosView toPatientDepositBalanceReportControllerPatientDepositBalanceDtosView(PatientDepositBalanceDto source) {
        return source == null ? null : new PatientDepositBalanceReportControllerPatientDepositBalanceDtosView(source.getBalance(), source.getDepartmentName(), source.getInstitutionName(), source.getPatientName(), source.getPatientPhn(), source.getSiteName());
    }
}
