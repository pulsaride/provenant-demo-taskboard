package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.TwoFactorAuthController;
import com.divudi.core.entity.AuditEvent;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTwoFactorAuthControllerEndpoints {

    private final ObjectProvider<TwoFactorAuthController> twoFactorAuthControllerProvider;

    public RhTwoFactorAuthControllerEndpoints(ObjectProvider<TwoFactorAuthController> twoFactorAuthControllerProvider) {
        this.twoFactorAuthControllerProvider = twoFactorAuthControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorAuthController/setupBlockedMessage")
    public ResponseEntity<String> apiTwofactorauthcontrollerSetupblockedmessage() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSetupBlockedMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorAuthController/cancelLogin")
    public ResponseEntity<Void> apiTwofactorauthcontrollerCancellogin() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        bean.cancelLogin();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorAuthController/pendingUserName")
    public ResponseEntity<String> apiTwofactorauthcontrollerPendingusername() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPendingUserName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorAuthController/code")
    public ResponseEntity<String> apiTwofactorauthcontrollerCode() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCode());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorAuthController/confirmSelfSetup")
    public ResponseEntity<Void> apiTwofactorauthcontrollerConfirmselfsetup() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        bean.confirmSelfSetup();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorAuthController/lockedMessage")
    public ResponseEntity<String> apiTwofactorauthcontrollerLockedmessage() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLockedMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorAuthController/cancelSelfSetup")
    public ResponseEntity<Void> apiTwofactorauthcontrollerCancelselfsetup() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        bean.cancelSelfSetup();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorAuthController/loggedUserSetupWindowEnd")
    public ResponseEntity<Date> apiTwofactorauthcontrollerLoggedusersetupwindowend() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLoggedUserSetupWindowEnd());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorAuthController/verifyLoginCode")
    public ResponseEntity<Void> apiTwofactorauthcontrollerVerifylogincode() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        bean.verifyLoginCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorAuthController/startSelfSetup")
    public ResponseEntity<Void> apiTwofactorauthcontrollerStartselfsetup() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        bean.startSelfSetup();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorAuthController/selfSetupCode")
    public ResponseEntity<String> apiTwofactorauthcontrollerSelfsetupcode() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelfSetupCode());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/twoFactorAuthController/dismissLockedNotice")
    public ResponseEntity<Void> apiTwofactorauthcontrollerDismisslockednotice() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        bean.dismissLockedNotice();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/twoFactorAuthController/navigateToMyAuthenticator")
    public ResponseEntity<Void> apiTwofactorauthcontrollerNavigatetomyauthenticator() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        bean.navigateToMyAuthenticator();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorAuthController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorAuthController/authLogs")
    public ResponseEntity<List<TwoFactorAuthControllerAuthLogsView>> apiTwofactorauthcontrollerAuthlogs() {
        TwoFactorAuthController bean = twoFactorAuthControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getAuthLogs();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toTwoFactorAuthControllerAuthLogsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record TwoFactorAuthControllerAuthLogsView(String eventDataTime, String eventStatus, String eventTrigger, String ipAddress, Long webUserId) {}

    private static TwoFactorAuthControllerAuthLogsView toTwoFactorAuthControllerAuthLogsView(AuditEvent source) {
        return source == null ? null : new TwoFactorAuthControllerAuthLogsView(source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getIpAddress(), source.getWebUserId());
    }
}
