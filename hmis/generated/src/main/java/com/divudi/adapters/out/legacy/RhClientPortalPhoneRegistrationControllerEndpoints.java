package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clientportal.ClientPortalPhoneRegistrationController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhClientPortalPhoneRegistrationControllerEndpoints {

    private final ObjectProvider<ClientPortalPhoneRegistrationController> clientPortalPhoneRegistrationControllerProvider;

    public RhClientPortalPhoneRegistrationControllerEndpoints(ObjectProvider<ClientPortalPhoneRegistrationController> clientPortalPhoneRegistrationControllerProvider) {
        this.clientPortalPhoneRegistrationControllerProvider = clientPortalPhoneRegistrationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPhoneRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalPhoneRegistrationController/phoneNumber")
    public ResponseEntity<String> apiClientportalphoneregistrationcontrollerPhonenumber() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPhoneRegistrationController bean = clientPortalPhoneRegistrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPhoneNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPhoneRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalPhoneRegistrationController/register")
    public ResponseEntity<Void> apiClientportalphoneregistrationcontrollerRegister(@RequestBody ClientPortalPhoneRegistrationControllerRegisterRequest body) {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPhoneRegistrationController bean = clientPortalPhoneRegistrationControllerProvider.getObject();
        bean.setEnteredOtp(body.enteredOtp());
        bean.setPassword(body.password());
        bean.setPasswordConfirm(body.passwordConfirm());
        bean.setPhoneNumber(body.phoneNumber());
        bean.register();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalPhoneRegistrationControllerRegisterRequest(String enteredOtp, String password, String passwordConfirm, String phoneNumber) {}

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPhoneRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalPhoneRegistrationController/verifyOtp")
    public ResponseEntity<Void> apiClientportalphoneregistrationcontrollerVerifyotp(@RequestBody ClientPortalPhoneRegistrationControllerVerifyOtpRequest body) {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPhoneRegistrationController bean = clientPortalPhoneRegistrationControllerProvider.getObject();
        bean.setEnteredOtp(body.enteredOtp());
        bean.setPassword(body.password());
        bean.setPasswordConfirm(body.passwordConfirm());
        bean.setPhoneNumber(body.phoneNumber());
        bean.verifyOtp();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalPhoneRegistrationControllerVerifyOtpRequest(String enteredOtp, String password, String passwordConfirm, String phoneNumber) {}

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPhoneRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalPhoneRegistrationController/sendOtp")
    public ResponseEntity<Void> apiClientportalphoneregistrationcontrollerSendotp(@RequestBody ClientPortalPhoneRegistrationControllerSendOtpRequest body) {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPhoneRegistrationController bean = clientPortalPhoneRegistrationControllerProvider.getObject();
        bean.setEnteredOtp(body.enteredOtp());
        bean.setPassword(body.password());
        bean.setPasswordConfirm(body.passwordConfirm());
        bean.setPhoneNumber(body.phoneNumber());
        bean.sendOtp();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalPhoneRegistrationControllerSendOtpRequest(String enteredOtp, String password, String passwordConfirm, String phoneNumber) {}

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPhoneRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalPhoneRegistrationController/otpLength")
    public ResponseEntity<Integer> apiClientportalphoneregistrationcontrollerOtplength() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPhoneRegistrationController bean = clientPortalPhoneRegistrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtpLength());
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPhoneRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalPhoneRegistrationController/otpTimeoutMinutes")
    public ResponseEntity<Integer> apiClientportalphoneregistrationcontrollerOtptimeoutminutes() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPhoneRegistrationController bean = clientPortalPhoneRegistrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtpTimeoutMinutes());
    }
}
