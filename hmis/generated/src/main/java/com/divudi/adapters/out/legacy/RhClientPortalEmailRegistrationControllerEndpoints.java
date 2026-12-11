package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clientportal.ClientPortalEmailRegistrationController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhClientPortalEmailRegistrationControllerEndpoints {

    private final ObjectProvider<ClientPortalEmailRegistrationController> clientPortalEmailRegistrationControllerProvider;

    public RhClientPortalEmailRegistrationControllerEndpoints(ObjectProvider<ClientPortalEmailRegistrationController> clientPortalEmailRegistrationControllerProvider) {
        this.clientPortalEmailRegistrationControllerProvider = clientPortalEmailRegistrationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalEmailRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalEmailRegistrationController/emailAddress")
    public ResponseEntity<String> apiClientportalemailregistrationcontrollerEmailaddress() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalEmailRegistrationController bean = clientPortalEmailRegistrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEmailAddress());
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalEmailRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalEmailRegistrationController/verifyOtp")
    public ResponseEntity<Void> apiClientportalemailregistrationcontrollerVerifyotp(@RequestBody ClientPortalEmailRegistrationControllerVerifyOtpRequest body) {
        ConversationRuntime.ensureViewConversation();
        ClientPortalEmailRegistrationController bean = clientPortalEmailRegistrationControllerProvider.getObject();
        bean.setEmailAddress(body.emailAddress());
        bean.setEnteredOtp(body.enteredOtp());
        bean.setPassword(body.password());
        bean.setPasswordConfirm(body.passwordConfirm());
        bean.verifyOtp();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalEmailRegistrationControllerVerifyOtpRequest(String emailAddress, String enteredOtp, String password, String passwordConfirm) {}

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalEmailRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalEmailRegistrationController/register")
    public ResponseEntity<Void> apiClientportalemailregistrationcontrollerRegister(@RequestBody ClientPortalEmailRegistrationControllerRegisterRequest body) {
        ConversationRuntime.ensureViewConversation();
        ClientPortalEmailRegistrationController bean = clientPortalEmailRegistrationControllerProvider.getObject();
        bean.setEmailAddress(body.emailAddress());
        bean.setEnteredOtp(body.enteredOtp());
        bean.setPassword(body.password());
        bean.setPasswordConfirm(body.passwordConfirm());
        bean.register();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalEmailRegistrationControllerRegisterRequest(String emailAddress, String enteredOtp, String password, String passwordConfirm) {}

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalEmailRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalEmailRegistrationController/otpTimeoutMinutes")
    public ResponseEntity<Integer> apiClientportalemailregistrationcontrollerOtptimeoutminutes() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalEmailRegistrationController bean = clientPortalEmailRegistrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtpTimeoutMinutes());
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalEmailRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalEmailRegistrationController/sendOtp")
    public ResponseEntity<Void> apiClientportalemailregistrationcontrollerSendotp(@RequestBody ClientPortalEmailRegistrationControllerSendOtpRequest body) {
        ConversationRuntime.ensureViewConversation();
        ClientPortalEmailRegistrationController bean = clientPortalEmailRegistrationControllerProvider.getObject();
        bean.setEmailAddress(body.emailAddress());
        bean.setEnteredOtp(body.enteredOtp());
        bean.setPassword(body.password());
        bean.setPasswordConfirm(body.passwordConfirm());
        bean.sendOtp();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalEmailRegistrationControllerSendOtpRequest(String emailAddress, String enteredOtp, String password, String passwordConfirm) {}

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalEmailRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalEmailRegistrationController/otpLength")
    public ResponseEntity<Integer> apiClientportalemailregistrationcontrollerOtplength() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalEmailRegistrationController bean = clientPortalEmailRegistrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtpLength());
    }
}
