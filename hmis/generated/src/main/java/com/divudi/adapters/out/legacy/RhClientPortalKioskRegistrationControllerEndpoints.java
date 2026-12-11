package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clientportal.ClientPortalKioskRegistrationController;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhClientPortalKioskRegistrationControllerEndpoints {

    private final ObjectProvider<ClientPortalKioskRegistrationController> clientPortalKioskRegistrationControllerProvider;

    public RhClientPortalKioskRegistrationControllerEndpoints(ObjectProvider<ClientPortalKioskRegistrationController> clientPortalKioskRegistrationControllerProvider) {
        this.clientPortalKioskRegistrationControllerProvider = clientPortalKioskRegistrationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalKioskRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalKioskRegistrationController/phoneNumber")
    public ResponseEntity<String> apiClientportalkioskregistrationcontrollerPhonenumber() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalKioskRegistrationController bean = clientPortalKioskRegistrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPhoneNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalKioskRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalKioskRegistrationController/titles")
    public ResponseEntity<List<Map<String, String>>> apiClientportalkioskregistrationcontrollerTitles() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalKioskRegistrationController bean = clientPortalKioskRegistrationControllerProvider.getObject();
        var optionSource = bean.getTitles();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalKioskRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalKioskRegistrationController/otpLength")
    public ResponseEntity<Integer> apiClientportalkioskregistrationcontrollerOtplength() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalKioskRegistrationController bean = clientPortalKioskRegistrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtpLength());
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalKioskRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalKioskRegistrationController/otpTimeoutMinutes")
    public ResponseEntity<Integer> apiClientportalkioskregistrationcontrollerOtptimeoutminutes() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalKioskRegistrationController bean = clientPortalKioskRegistrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOtpTimeoutMinutes());
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalKioskRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalKioskRegistrationController/sexValues")
    public ResponseEntity<List<Map<String, String>>> apiClientportalkioskregistrationcontrollerSexvalues() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalKioskRegistrationController bean = clientPortalKioskRegistrationControllerProvider.getObject();
        var optionSource = bean.getSexValues();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalKioskRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/clientPortalKioskRegistrationController/emailAddress")
    public ResponseEntity<String> apiClientportalkioskregistrationcontrollerEmailaddress() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalKioskRegistrationController bean = clientPortalKioskRegistrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEmailAddress());
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalKioskRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalKioskRegistrationController/updateSexByTitle")
    public ResponseEntity<Void> apiClientportalkioskregistrationcontrollerUpdatesexbytitle() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalKioskRegistrationController bean = clientPortalKioskRegistrationControllerProvider.getObject();
        bean.updateSexByTitle();
        return ResponseEntity.noContent().build();
    }
}
