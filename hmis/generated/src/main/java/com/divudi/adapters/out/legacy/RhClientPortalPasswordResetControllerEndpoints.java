package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clientportal.ClientPortalPasswordResetController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhClientPortalPasswordResetControllerEndpoints {

    private final ObjectProvider<ClientPortalPasswordResetController> clientPortalPasswordResetControllerProvider;

    public RhClientPortalPasswordResetControllerEndpoints(ObjectProvider<ClientPortalPasswordResetController> clientPortalPasswordResetControllerProvider) {
        this.clientPortalPasswordResetControllerProvider = clientPortalPasswordResetControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPasswordResetController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalPasswordResetController/identifier")
    public ResponseEntity<String> apiClientportalpasswordresetcontrollerIdentifier() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPasswordResetController bean = clientPortalPasswordResetControllerProvider.getObject();
        return ResponseEntity.ok(bean.getIdentifier());
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPasswordResetController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalPasswordResetController/otpTimeoutMinutes")
    public ResponseEntity<Integer> apiClientportalpasswordresetcontrollerOtptimeoutminutes() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPasswordResetController bean = clientPortalPasswordResetControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtpTimeoutMinutes());
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPasswordResetController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalPasswordResetController/sendOtp")
    public ResponseEntity<Void> apiClientportalpasswordresetcontrollerSendotp(@RequestBody ClientPortalPasswordResetControllerSendOtpRequest body) {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPasswordResetController bean = clientPortalPasswordResetControllerProvider.getObject();
        bean.setEnteredOtp(body.enteredOtp());
        bean.setIdentifier(body.identifier());
        bean.setNewPassword(body.newPassword());
        bean.setNewPasswordConfirm(body.newPasswordConfirm());
        bean.sendOtp();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalPasswordResetControllerSendOtpRequest(String enteredOtp, String identifier, String newPassword, String newPasswordConfirm) {}

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPasswordResetController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalPasswordResetController/otpLength")
    public ResponseEntity<Integer> apiClientportalpasswordresetcontrollerOtplength() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPasswordResetController bean = clientPortalPasswordResetControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtpLength());
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPasswordResetController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalPasswordResetController/findAccount")
    public ResponseEntity<Void> apiClientportalpasswordresetcontrollerFindaccount(@RequestBody ClientPortalPasswordResetControllerFindAccountRequest body) {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPasswordResetController bean = clientPortalPasswordResetControllerProvider.getObject();
        bean.setEnteredOtp(body.enteredOtp());
        bean.setIdentifier(body.identifier());
        bean.setNewPassword(body.newPassword());
        bean.setNewPasswordConfirm(body.newPasswordConfirm());
        bean.findAccount();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalPasswordResetControllerFindAccountRequest(String enteredOtp, String identifier, String newPassword, String newPasswordConfirm) {}

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPasswordResetController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalPasswordResetController/resetPassword")
    public ResponseEntity<Void> apiClientportalpasswordresetcontrollerResetpassword(@RequestBody ClientPortalPasswordResetControllerResetPasswordRequest body) {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPasswordResetController bean = clientPortalPasswordResetControllerProvider.getObject();
        bean.setEnteredOtp(body.enteredOtp());
        bean.setIdentifier(body.identifier());
        bean.setNewPassword(body.newPassword());
        bean.setNewPasswordConfirm(body.newPasswordConfirm());
        bean.resetPassword();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalPasswordResetControllerResetPasswordRequest(String enteredOtp, String identifier, String newPassword, String newPasswordConfirm) {}

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalPasswordResetController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalPasswordResetController/verifyOtp")
    public ResponseEntity<Void> apiClientportalpasswordresetcontrollerVerifyotp(@RequestBody ClientPortalPasswordResetControllerVerifyOtpRequest body) {
        ConversationRuntime.ensureViewConversation();
        ClientPortalPasswordResetController bean = clientPortalPasswordResetControllerProvider.getObject();
        bean.setEnteredOtp(body.enteredOtp());
        bean.setIdentifier(body.identifier());
        bean.setNewPassword(body.newPassword());
        bean.setNewPasswordConfirm(body.newPasswordConfirm());
        bean.verifyOtp();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalPasswordResetControllerVerifyOtpRequest(String enteredOtp, String identifier, String newPassword, String newPasswordConfirm) {}
}
