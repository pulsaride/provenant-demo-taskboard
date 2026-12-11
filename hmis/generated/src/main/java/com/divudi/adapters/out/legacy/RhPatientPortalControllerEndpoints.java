package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.PatientPortalController;
import com.divudi.core.entity.BillSession;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientPortalControllerEndpoints {

    private final ObjectProvider<PatientPortalController> patientPortalControllerProvider;

    public RhPatientPortalControllerEndpoints(ObjectProvider<PatientPortalController> patientPortalControllerProvider) {
        this.patientPortalControllerProvider = patientPortalControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.PatientPortalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/patientPortalController/otpTimeoutMinutes")
    public ResponseEntity<Integer> apiPatientportalcontrollerOtptimeoutminutes() {
        ConversationRuntime.ensureViewConversation();
        PatientPortalController bean = patientPortalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtpTimeoutMinutes());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.PatientPortalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/patientPortalController/channelSettlingBillSession")
    public ResponseEntity<PatientPortalControllerChannelSettlingBillSessionView> apiPatientportalcontrollerChannelsettlingbillsession() {
        ConversationRuntime.ensureViewConversation();
        PatientPortalController bean = patientPortalControllerProvider.getObject();
        return ResponseEntity.ok(toPatientPortalControllerChannelSettlingBillSessionView(bean.getChannelSettlingBillSession()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientPortalControllerChannelSettlingBillSessionView(int serialNo) {}

    private static PatientPortalControllerChannelSettlingBillSessionView toPatientPortalControllerChannelSettlingBillSessionView(BillSession source) {
        return source == null ? null : new PatientPortalControllerChannelSettlingBillSessionView(source.getSerialNo());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.PatientPortalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/patientPortalController/patientphoneNumber")
    public ResponseEntity<String> apiPatientportalcontrollerPatientphonenumber() {
        ConversationRuntime.ensureViewConversation();
        PatientPortalController bean = patientPortalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientphoneNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.PatientPortalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/patientPortalController/navigateBookingMenue")
    public ResponseEntity<Void> apiPatientportalcontrollerNavigatebookingmenue() {
        ConversationRuntime.ensureViewConversation();
        PatientPortalController bean = patientPortalControllerProvider.getObject();
        bean.navigateBookingMenue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.PatientPortalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientPortalController/updateSexByTitle")
    public ResponseEntity<Void> apiPatientportalcontrollerUpdatesexbytitle() {
        ConversationRuntime.ensureViewConversation();
        PatientPortalController bean = patientPortalControllerProvider.getObject();
        bean.updateSexByTitle();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.PatientPortalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/patientPortalController/selectedConsultant")
    public ResponseEntity<PatientPortalControllerSelectedConsultantView> apiPatientportalcontrollerSelectedconsultant() {
        ConversationRuntime.ensureViewConversation();
        PatientPortalController bean = patientPortalControllerProvider.getObject();
        return ResponseEntity.ok(toPatientPortalControllerSelectedConsultantView(bean.getSelectedConsultant()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientPortalControllerSelectedConsultantView(PatientPortalControllerSelectedConsultantPersonView person, PatientPortalControllerSelectedConsultantSpecialityView speciality) {}

    private static PatientPortalControllerSelectedConsultantView toPatientPortalControllerSelectedConsultantView(Staff source) {
        return source == null ? null : new PatientPortalControllerSelectedConsultantView(source.getPerson() == null ? null : toPatientPortalControllerSelectedConsultantPersonView(source.getPerson()), source.getSpeciality() == null ? null : toPatientPortalControllerSelectedConsultantSpecialityView(source.getSpeciality()));
    }

    public record PatientPortalControllerSelectedConsultantPersonView(String nameWithTitle) {}

    private static PatientPortalControllerSelectedConsultantPersonView toPatientPortalControllerSelectedConsultantPersonView(Person source) {
        return source == null ? null : new PatientPortalControllerSelectedConsultantPersonView(source.getNameWithTitle());
    }

    public record PatientPortalControllerSelectedConsultantSpecialityView(String name) {}

    private static PatientPortalControllerSelectedConsultantSpecialityView toPatientPortalControllerSelectedConsultantSpecialityView(Speciality source) {
        return source == null ? null : new PatientPortalControllerSelectedConsultantSpecialityView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.PatientPortalController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/patientPortalController/otpLength")
    public ResponseEntity<Integer> apiPatientportalcontrollerOtplength() {
        ConversationRuntime.ensureViewConversation();
        PatientPortalController bean = patientPortalControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtpLength());
    }
}
