package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.PatientDepositHistoryController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.dto.PatientDepositHistoryDto;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhPatientDepositHistoryControllerEndpoints {

    private final ObjectProvider<PatientDepositHistoryController> patientDepositHistoryControllerProvider;

    public RhPatientDepositHistoryControllerEndpoints(ObjectProvider<PatientDepositHistoryController> patientDepositHistoryControllerProvider) {
        this.patientDepositHistoryControllerProvider = patientDepositHistoryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositHistoryController/fromDate")
    public ResponseEntity<Date> apiPatientdeposithistorycontrollerFromdate() {
        PatientDepositHistoryController bean = patientDepositHistoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositHistoryController/patient")
    public ResponseEntity<PatientDepositHistoryControllerPatientView> apiPatientdeposithistorycontrollerPatient() {
        PatientDepositHistoryController bean = patientDepositHistoryControllerProvider.getObject();
        return ResponseEntity.ok(toPatientDepositHistoryControllerPatientView(bean.getPatient()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientDepositHistoryControllerPatientView(PatientDepositHistoryControllerPatientPersonView person) {}

    private static PatientDepositHistoryControllerPatientView toPatientDepositHistoryControllerPatientView(Patient source) {
        return source == null ? null : new PatientDepositHistoryControllerPatientView(source.getPerson() == null ? null : toPatientDepositHistoryControllerPatientPersonView(source.getPerson()));
    }

    public record PatientDepositHistoryControllerPatientPersonView(String nameWithTitle) {}

    private static PatientDepositHistoryControllerPatientPersonView toPatientDepositHistoryControllerPatientPersonView(Person source) {
        return source == null ? null : new PatientDepositHistoryControllerPatientPersonView(source.getNameWithTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositHistoryController/toDate")
    public ResponseEntity<Date> apiPatientdeposithistorycontrollerTodate() {
        PatientDepositHistoryController bean = patientDepositHistoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientDepositHistoryController/navigateToPatientDepositHistory")
    public ResponseEntity<Void> apiPatientdeposithistorycontrollerNavigatetopatientdeposithistory() {
        PatientDepositHistoryController bean = patientDepositHistoryControllerProvider.getObject();
        bean.navigateToPatientDepositHistory();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositHistoryController/totalCredit")
    public ResponseEntity<Double> apiPatientdeposithistorycontrollerTotalcredit() {
        PatientDepositHistoryController bean = patientDepositHistoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCredit());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositHistoryController/patientDepositHistoryDtos")
    public ResponseEntity<List<PatientDepositHistoryControllerPatientDepositHistoryDtosView>> apiPatientdeposithistorycontrollerPatientdeposithistorydtos() {
        PatientDepositHistoryController bean = patientDepositHistoryControllerProvider.getObject();
        List<PatientDepositHistoryDto> legacyItems = bean.getPatientDepositHistoryDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientDepositHistoryControllerPatientDepositHistoryDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientDepositHistoryControllerPatientDepositHistoryDtosView(Double balanceAfterTransaction, Double balanceBeforeTransaction, String billNumber, BillTypeAtomic billTypeAtomic, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean cancelled, String createdAt, String departmentName, String institutionName, String patientPhn, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean refunded, String siteName, @JsonInclude(JsonInclude.Include.NON_NULL) Double transactionValue) {}

    private static PatientDepositHistoryControllerPatientDepositHistoryDtosView toPatientDepositHistoryControllerPatientDepositHistoryDtosView(PatientDepositHistoryDto source) {
        return source == null ? null : new PatientDepositHistoryControllerPatientDepositHistoryDtosView(source.getBalanceAfterTransaction(), source.getBalanceBeforeTransaction(), source.getBillNumber(), source.getBillTypeAtomic(), null, source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getDepartmentName(), source.getInstitutionName(), source.getPatientPhn(), null, source.getSiteName(), null);
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositHistoryController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositHistoryController/totalDebit")
    public ResponseEntity<Double> apiPatientdeposithistorycontrollerTotaldebit() {
        PatientDepositHistoryController bean = patientDepositHistoryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalDebit());
    }
}
