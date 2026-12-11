package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.PatientReportUploadController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientReportUploadControllerEndpoints {

    private final ObjectProvider<PatientReportUploadController> patientReportUploadControllerProvider;

    public RhPatientReportUploadControllerEndpoints(ObjectProvider<PatientReportUploadController> patientReportUploadControllerProvider) {
        this.patientReportUploadControllerProvider = patientReportUploadControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportUploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientReportUploadController/reportApproval")
    public ResponseEntity<Void> apiPatientreportuploadcontrollerReportapproval() {
        PatientReportUploadController bean = patientReportUploadControllerProvider.getObject();
        bean.reportApproval();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportUploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientReportUploadController/uploadReport")
    public ResponseEntity<Void> apiPatientreportuploadcontrollerUploadreport() {
        PatientReportUploadController bean = patientReportUploadControllerProvider.getObject();
        bean.uploadReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportUploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientReportUploadController/reportApprovalCancel")
    public ResponseEntity<Void> apiPatientreportuploadcontrollerReportapprovalcancel() {
        PatientReportUploadController bean = patientReportUploadControllerProvider.getObject();
        bean.reportApprovalCancel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportUploadController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientReportUploadController/removeUploadedFile")
    public ResponseEntity<Void> apiPatientreportuploadcontrollerRemoveuploadedfile() {
        PatientReportUploadController bean = patientReportUploadControllerProvider.getObject();
        bean.removeUploadedFile();
        return ResponseEntity.noContent().build();
    }
}
