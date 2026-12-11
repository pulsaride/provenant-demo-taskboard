package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.PatientReportController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientReportControllerEndpoints {

    private final ObjectProvider<PatientReportController> patientReportControllerProvider;

    public RhPatientReportControllerEndpoints(ObjectProvider<PatientReportController> patientReportControllerProvider) {
        this.patientReportControllerProvider = patientReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientReportController/sendEmailForPatientReport")
    public ResponseEntity<Void> apiPatientreportcontrollerSendemailforpatientreport(@RequestBody String body) {
        PatientReportController bean = patientReportControllerProvider.getObject();
        bean.setReceipientEmail(body);
        bean.sendEmailForPatientReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientReportController/organismNewName")
    public ResponseEntity<String> apiPatientreportcontrollerOrganismnewname() {
        PatientReportController bean = patientReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOrganismNewName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientReportController/smsNumber")
    public ResponseEntity<String> apiPatientreportcontrollerSmsnumber() {
        PatientReportController bean = patientReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSmsNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientReportController/groupName")
    public ResponseEntity<String> apiPatientreportcontrollerGroupname() {
        PatientReportController bean = patientReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGroupName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientReportController/showBackground")
    public ResponseEntity<Boolean> apiPatientreportcontrollerShowbackground() {
        PatientReportController bean = patientReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowBackground());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientReportController/sendSms")
    public ResponseEntity<Void> apiPatientreportcontrollerSendsms(@RequestBody PatientReportControllerSendSmsRequest body) {
        PatientReportController bean = patientReportControllerProvider.getObject();
        bean.setSmsMessage(body.smsMessage());
        bean.setSmsNumber(body.smsNumber());
        bean.sendSms();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientReportControllerSendSmsRequest(String smsMessage, String smsNumber) {}

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientReportController/sendEmail")
    public ResponseEntity<Void> apiPatientreportcontrollerSendemail() {
        PatientReportController bean = patientReportControllerProvider.getObject();
        bean.sendEmail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientReportController/createPDF")
    public ResponseEntity<Void> apiPatientreportcontrollerCreatepdf() {
        PatientReportController bean = patientReportControllerProvider.getObject();
        bean.createPDF();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientReportController/removePatientReport")
    public ResponseEntity<Void> apiPatientreportcontrollerRemovepatientreport(@RequestBody String body) {
        PatientReportController bean = patientReportControllerProvider.getObject();
        bean.setComment(body);
        bean.removePatientReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientReportController/receipientEmail")
    public ResponseEntity<String> apiPatientreportcontrollerReceipientemail() {
        PatientReportController bean = patientReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReceipientEmail());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/patientReportController/comment")
    public ResponseEntity<String> apiPatientreportcontrollerComment() {
        PatientReportController bean = patientReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.PatientReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientReportController/smsMessage")
    public ResponseEntity<String> apiPatientreportcontrollerSmsmessage() {
        PatientReportController bean = patientReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSmsMessage());
    }
}
