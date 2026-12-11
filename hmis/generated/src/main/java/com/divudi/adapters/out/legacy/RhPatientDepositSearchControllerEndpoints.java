package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.PatientDepositSearchController;
import com.divudi.core.data.dto.PatientDepositBillDto;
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
public class RhPatientDepositSearchControllerEndpoints {

    private final ObjectProvider<PatientDepositSearchController> patientDepositSearchControllerProvider;

    public RhPatientDepositSearchControllerEndpoints(ObjectProvider<PatientDepositSearchController> patientDepositSearchControllerProvider) {
        this.patientDepositSearchControllerProvider = patientDepositSearchControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositSearchController/patientDepositBillDtos")
    public ResponseEntity<List<PatientDepositSearchControllerPatientDepositBillDtosView>> apiPatientdepositsearchcontrollerPatientdepositbilldtos() {
        PatientDepositSearchController bean = patientDepositSearchControllerProvider.getObject();
        List<PatientDepositBillDto> legacyItems = bean.getPatientDepositBillDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientDepositSearchControllerPatientDepositBillDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientDepositSearchControllerPatientDepositBillDtosView(@JsonInclude(JsonInclude.Include.NON_NULL) Boolean cancelled, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledBillComments, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledBillCreatedAt, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledBillCreaterName, @JsonInclude(JsonInclude.Include.NON_NULL) String cancelledBillDeptId, @JsonInclude(JsonInclude.Include.NON_NULL) Long cancelledBillId, String comments, String createdAt, String createrName, String departmentName, String deptId, Long id, Double netTotal, String patientName, String patientPhn, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean refunded, @JsonInclude(JsonInclude.Include.NON_NULL) String refundedBillComments) {}

    private static PatientDepositSearchControllerPatientDepositBillDtosView toPatientDepositSearchControllerPatientDepositBillDtosView(PatientDepositBillDto source) {
        return source == null ? null : new PatientDepositSearchControllerPatientDepositBillDtosView(null, null, null, null, null, null, source.getComments(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getCreaterName(), source.getDepartmentName(), source.getDeptId(), source.getId(), source.getNetTotal(), source.getPatientName(), source.getPatientPhn(), null, null);
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientDepositSearchController/navigateToPatientDepositReturnSearch")
    public ResponseEntity<Void> apiPatientdepositsearchcontrollerNavigatetopatientdepositreturnsearch() {
        PatientDepositSearchController bean = patientDepositSearchControllerProvider.getObject();
        bean.navigateToPatientDepositReturnSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositSearchController/totalNetValue")
    public ResponseEntity<Double> apiPatientdepositsearchcontrollerTotalnetvalue() {
        PatientDepositSearchController bean = patientDepositSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalNetValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientDepositSearchController/navigateToPatientDepositSearch")
    public ResponseEntity<Void> apiPatientdepositsearchcontrollerNavigatetopatientdepositsearch() {
        PatientDepositSearchController bean = patientDepositSearchControllerProvider.getObject();
        bean.navigateToPatientDepositSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositSearchController/patientName")
    public ResponseEntity<String> apiPatientdepositsearchcontrollerPatientname() {
        PatientDepositSearchController bean = patientDepositSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientName());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositSearchController/billNo")
    public ResponseEntity<String> apiPatientdepositsearchcontrollerBillno() {
        PatientDepositSearchController bean = patientDepositSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillNo());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositSearchController/fromDate")
    public ResponseEntity<Date> apiPatientdepositsearchcontrollerFromdate() {
        PatientDepositSearchController bean = patientDepositSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.PatientDepositSearchController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientDepositSearchController/toDate")
    public ResponseEntity<Date> apiPatientdepositsearchcontrollerTodate() {
        PatientDepositSearchController bean = patientDepositSearchControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
