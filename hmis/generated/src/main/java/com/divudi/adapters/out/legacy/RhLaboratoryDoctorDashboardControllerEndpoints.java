package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.LaboratoryDoctorDashboardController;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhLaboratoryDoctorDashboardControllerEndpoints {

    private final ObjectProvider<LaboratoryDoctorDashboardController> laboratoryDoctorDashboardControllerProvider;

    public RhLaboratoryDoctorDashboardControllerEndpoints(ObjectProvider<LaboratoryDoctorDashboardController> laboratoryDoctorDashboardControllerProvider) {
        this.laboratoryDoctorDashboardControllerProvider = laboratoryDoctorDashboardControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryDoctorDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryDoctorDashboardController/toDate")
    public ResponseEntity<Date> apiLaboratorydoctordashboardcontrollerTodate() {
        LaboratoryDoctorDashboardController bean = laboratoryDoctorDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryDoctorDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryDoctorDashboardController/sampleId")
    public ResponseEntity<String> apiLaboratorydoctordashboardcontrollerSampleid() {
        LaboratoryDoctorDashboardController bean = laboratoryDoctorDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSampleId());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryDoctorDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryDoctorDashboardController/fromDate")
    public ResponseEntity<Date> apiLaboratorydoctordashboardcontrollerFromdate() {
        LaboratoryDoctorDashboardController bean = laboratoryDoctorDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryDoctorDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryDoctorDashboardController/makeNull")
    public ResponseEntity<Void> apiLaboratorydoctordashboardcontrollerMakenull() {
        LaboratoryDoctorDashboardController bean = laboratoryDoctorDashboardControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryDoctorDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryDoctorDashboardController/billNo")
    public ResponseEntity<String> apiLaboratorydoctordashboardcontrollerBillno() {
        LaboratoryDoctorDashboardController bean = laboratoryDoctorDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillNo());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryDoctorDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryDoctorDashboardController/patientName")
    public ResponseEntity<String> apiLaboratorydoctordashboardcontrollerPatientname() {
        LaboratoryDoctorDashboardController bean = laboratoryDoctorDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryDoctorDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryDoctorDashboardController/investigationName")
    public ResponseEntity<String> apiLaboratorydoctordashboardcontrollerInvestigationname() {
        LaboratoryDoctorDashboardController bean = laboratoryDoctorDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvestigationName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryDoctorDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryDoctorDashboardController/patientInvestigationStatus")
    public ResponseEntity<PatientInvestigationStatus> apiLaboratorydoctordashboardcontrollerPatientinvestigationstatus() {
        LaboratoryDoctorDashboardController bean = laboratoryDoctorDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientInvestigationStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryDoctorDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryDoctorDashboardController/type")
    public ResponseEntity<String> apiLaboratorydoctordashboardcontrollerType() {
        LaboratoryDoctorDashboardController bean = laboratoryDoctorDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getType());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryDoctorDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/laboratoryDoctorDashboardController/bhtNo")
    public ResponseEntity<String> apiLaboratorydoctordashboardcontrollerBhtno() {
        LaboratoryDoctorDashboardController bean = laboratoryDoctorDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBhtNo());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LaboratoryDoctorDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/laboratoryDoctorDashboardController/navigateToDoctorDashboard")
    public ResponseEntity<Void> apiLaboratorydoctordashboardcontrollerNavigatetodoctordashboard() {
        LaboratoryDoctorDashboardController bean = laboratoryDoctorDashboardControllerProvider.getObject();
        bean.navigateToDoctorDashboard();
        return ResponseEntity.noContent().build();
    }
}
