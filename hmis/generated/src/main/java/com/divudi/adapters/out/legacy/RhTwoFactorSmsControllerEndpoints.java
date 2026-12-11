package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.TwoFactorSmsController;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhTwoFactorSmsControllerEndpoints {

    private final ObjectProvider<TwoFactorSmsController> twoFactorSmsControllerProvider;

    public RhTwoFactorSmsControllerEndpoints(ObjectProvider<TwoFactorSmsController> twoFactorSmsControllerProvider) {
        this.twoFactorSmsControllerProvider = twoFactorSmsControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorSmsController/setupProofCode")
    public ResponseEntity<String> apiTwofactorsmscontrollerSetupproofcode() {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSetupProofCode());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorSmsController/loggedUserMobileVerifiedAt")
    public ResponseEntity<Date> apiTwofactorsmscontrollerLoggedusermobileverifiedat() {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLoggedUserMobileVerifiedAt());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorSmsController/useAuthenticator")
    public ResponseEntity<Void> apiTwofactorsmscontrollerUseauthenticator(@RequestBody String body) {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        bean.setLoginMobileInput(body);
        bean.useAuthenticator();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorSmsController/startMobileVerification")
    public ResponseEntity<Void> apiTwofactorsmscontrollerStartmobileverification(@RequestBody String body) {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        bean.setMobileInput(body);
        bean.startMobileVerification();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorSmsController/loginMobileInput")
    public ResponseEntity<String> apiTwofactorsmscontrollerLoginmobileinput() {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLoginMobileInput());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorSmsController/sendLoginCode")
    public ResponseEntity<CommandAnswer> apiTwofactorsmscontrollerSendlogincode(@RequestBody String body) {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        bean.setLoginMobileInput(body);
        bean.sendLoginCode();
        return ResponseEntity.ok(new CommandAnswer(UiEffects.current().messages(), UiEffects.current().open(), UiEffects.current().close(), UiEffects.current().updates(), null, null));
    }

    /** A JSF global message the page command queued (severity code and literal summary). */
    public record FacesGlobalMessage(String severity, String summary) {}

    /** What a page command asked the client to do: messages, a dialog to open or close, ids to re-render. */
    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    public record CommandAnswer(List<UiEffects.Message> messages, UiEffects.Open dialogOpen, UiEffects.Close dialogClose, List<String> update, String outcome, java.util.Map<String, Object> values) {}
    /** The post-listener values of the properties a flow listener provably wrote (API-DEF-90). */
    private static java.util.Map<String, Object> echoValues(Object... pairs) {
        java.util.Map<String, Object> values = new java.util.LinkedHashMap<>();
        for (int i = 0; i < pairs.length; i += 2) { values.put((String) pairs[i], pairs[i + 1]); }
        return values;
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/twoFactorSmsController/cancelMobileVerification")
    public ResponseEntity<Void> apiTwofactorsmscontrollerCancelmobileverification(@RequestBody String body) {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        bean.setMobileInput(body);
        bean.cancelMobileVerification();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorSmsController/maskedMobile")
    public ResponseEntity<String> apiTwofactorsmscontrollerMaskedmobile() {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMaskedMobile());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorSmsController/setupProofSentToMasked")
    public ResponseEntity<String> apiTwofactorsmscontrollerSetupproofsenttomasked() {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSetupProofSentToMasked());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorSmsController/mobileCode")
    public ResponseEntity<String> apiTwofactorsmscontrollerMobilecode() {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMobileCode());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/twoFactorSmsController/confirmMobileVerification")
    public ResponseEntity<Void> apiTwofactorsmscontrollerConfirmmobileverification(@RequestBody String body) {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        bean.setMobileInput(body);
        bean.confirmMobileVerification();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorSmsController/chooseSms")
    public ResponseEntity<CommandAnswer> apiTwofactorsmscontrollerChoosesms(@RequestBody String body) {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        bean.setLoginMobileInput(body);
        bean.chooseSms();
        return ResponseEntity.ok(new CommandAnswer(UiEffects.current().messages(), UiEffects.current().open(), UiEffects.current().close(), UiEffects.current().updates(), null, null));
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/twoFactorSmsController/sendMobileVerificationCode")
    public ResponseEntity<CommandAnswer> apiTwofactorsmscontrollerSendmobileverificationcode(@RequestBody String body) {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        bean.setMobileInput(body);
        bean.sendMobileVerificationCode();
        return ResponseEntity.ok(new CommandAnswer(UiEffects.current().messages(), UiEffects.current().open(), UiEffects.current().close(), UiEffects.current().updates(), null, null));
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorSmsController/loggedUserMaskedMobile")
    public ResponseEntity<String> apiTwofactorsmscontrollerLoggedusermaskedmobile() {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLoggedUserMaskedMobile());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorSmsController/mobileSentToMasked")
    public ResponseEntity<String> apiTwofactorsmscontrollerMobilesenttomasked() {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMobileSentToMasked());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorSmsController/confirmSetupProofCode")
    public ResponseEntity<Void> apiTwofactorsmscontrollerConfirmsetupproofcode(@RequestBody String body) {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        bean.setMobileInput(body);
        bean.confirmSetupProofCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorSmsController/verifyLoginCode")
    public ResponseEntity<Void> apiTwofactorsmscontrollerVerifylogincode(@RequestBody String body) {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        bean.setLoginMobileInput(body);
        bean.verifyLoginCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorSmsController/sendSetupProofCode")
    public ResponseEntity<CommandAnswer> apiTwofactorsmscontrollerSendsetupproofcode(@RequestBody String body) {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        bean.setMobileInput(body);
        bean.sendSetupProofCode();
        return ResponseEntity.ok(new CommandAnswer(UiEffects.current().messages(), UiEffects.current().open(), UiEffects.current().close(), UiEffects.current().updates(), null, null));
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorSmsController/mobileInput")
    public ResponseEntity<String> apiTwofactorsmscontrollerMobileinput() {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMobileInput());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/twoFactorSmsController/cancelSetupProof")
    public ResponseEntity<Void> apiTwofactorsmscontrollerCancelsetupproof(@RequestBody String body) {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        bean.setMobileInput(body);
        bean.cancelSetupProof();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorSmsController/code")
    public ResponseEntity<String> apiTwofactorsmscontrollerCode() {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCode());
    }

    // delegates to the retained backing bean com.divudi.bean.common.TwoFactorSmsController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/twoFactorSmsController/loggedUserStaffMobileMasked")
    public ResponseEntity<String> apiTwofactorsmscontrollerLoggeduserstaffmobilemasked() {
        TwoFactorSmsController bean = twoFactorSmsControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLoggedUserStaffMobileMasked());
    }
}
