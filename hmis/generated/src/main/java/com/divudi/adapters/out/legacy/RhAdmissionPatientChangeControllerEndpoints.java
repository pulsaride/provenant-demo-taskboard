package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.AdmissionPatientChangeController;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAdmissionPatientChangeControllerEndpoints {

    private final ObjectProvider<AdmissionPatientChangeController> admissionPatientChangeControllerProvider;

    public RhAdmissionPatientChangeControllerEndpoints(ObjectProvider<AdmissionPatientChangeController> admissionPatientChangeControllerProvider) {
        this.admissionPatientChangeControllerProvider = admissionPatientChangeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionPatientChangeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionPatientChangeController/patient")
    public ResponseEntity<AdmissionPatientChangeControllerPatientView> apiAdmissionpatientchangecontrollerPatient() {
        AdmissionPatientChangeController bean = admissionPatientChangeControllerProvider.getObject();
        return ResponseEntity.ok(toAdmissionPatientChangeControllerPatientView(bean.getPatient()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AdmissionPatientChangeControllerPatientView(Long id, AdmissionPatientChangeControllerPatientPersonView person, String phn) {}

    private static AdmissionPatientChangeControllerPatientView toAdmissionPatientChangeControllerPatientView(Patient source) {
        return source == null ? null : new AdmissionPatientChangeControllerPatientView(source.getId(), source.getPerson() == null ? null : toAdmissionPatientChangeControllerPatientPersonView(source.getPerson()), source.getPhn());
    }

    public record AdmissionPatientChangeControllerPatientPersonView(String nameWithTitle) {}

    private static AdmissionPatientChangeControllerPatientPersonView toAdmissionPatientChangeControllerPatientPersonView(Person source) {
        return source == null ? null : new AdmissionPatientChangeControllerPatientPersonView(source.getNameWithTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionPatientChangeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionPatientChangeController/navigateToChangeAdmissionPatientFromProfile")
    public ResponseEntity<Void> apiAdmissionpatientchangecontrollerNavigatetochangeadmissionpatientfromprofile() {
        AdmissionPatientChangeController bean = admissionPatientChangeControllerProvider.getObject();
        bean.navigateToChangeAdmissionPatientFromProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionPatientChangeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionPatientChangeController/originalPatient")
    public ResponseEntity<AdmissionPatientChangeControllerOriginalPatientView> apiAdmissionpatientchangecontrollerOriginalpatient() {
        AdmissionPatientChangeController bean = admissionPatientChangeControllerProvider.getObject();
        return ResponseEntity.ok(toAdmissionPatientChangeControllerOriginalPatientView(bean.getOriginalPatient()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AdmissionPatientChangeControllerOriginalPatientView(Long id, AdmissionPatientChangeControllerOriginalPatientPersonView person, String phn) {}

    private static AdmissionPatientChangeControllerOriginalPatientView toAdmissionPatientChangeControllerOriginalPatientView(Patient source) {
        return source == null ? null : new AdmissionPatientChangeControllerOriginalPatientView(source.getId(), source.getPerson() == null ? null : toAdmissionPatientChangeControllerOriginalPatientPersonView(source.getPerson()), source.getPhn());
    }

    public record AdmissionPatientChangeControllerOriginalPatientPersonView(String nameWithTitle) {}

    private static AdmissionPatientChangeControllerOriginalPatientPersonView toAdmissionPatientChangeControllerOriginalPatientPersonView(Person source) {
        return source == null ? null : new AdmissionPatientChangeControllerOriginalPatientPersonView(source.getNameWithTitle());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionPatientChangeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionPatientChangeController/navigateToChangeAdmissionPatient")
    public ResponseEntity<Void> apiAdmissionpatientchangecontrollerNavigatetochangeadmissionpatient() {
        AdmissionPatientChangeController bean = admissionPatientChangeControllerProvider.getObject();
        bean.navigateToChangeAdmissionPatient();
        return ResponseEntity.noContent().build();
    }
}
