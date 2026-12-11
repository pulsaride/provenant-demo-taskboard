package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clientportal.ClientPortalStaffRegistrationController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhClientPortalStaffRegistrationControllerEndpoints {

    private final ObjectProvider<ClientPortalStaffRegistrationController> clientPortalStaffRegistrationControllerProvider;

    public RhClientPortalStaffRegistrationControllerEndpoints(ObjectProvider<ClientPortalStaffRegistrationController> clientPortalStaffRegistrationControllerProvider) {
        this.clientPortalStaffRegistrationControllerProvider = clientPortalStaffRegistrationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalStaffRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalStaffRegistrationController/search")
    public ResponseEntity<Void> apiClientportalstaffregistrationcontrollerSearch(@RequestBody ClientPortalStaffRegistrationControllerSearchRequest body) {
        ConversationRuntime.ensureViewConversation();
        ClientPortalStaffRegistrationController bean = clientPortalStaffRegistrationControllerProvider.getObject();
        bean.setPassword(body.password());
        bean.setPasswordConfirm(body.passwordConfirm());
        bean.setSearchName(body.searchName());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.search();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalStaffRegistrationControllerSearchRequest(String password, String passwordConfirm, String searchName, String searchPhn, String searchPhone) {}

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalStaffRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalStaffRegistrationController/register")
    public ResponseEntity<Void> apiClientportalstaffregistrationcontrollerRegister(@RequestBody ClientPortalStaffRegistrationControllerRegisterRequest body) {
        ConversationRuntime.ensureViewConversation();
        ClientPortalStaffRegistrationController bean = clientPortalStaffRegistrationControllerProvider.getObject();
        bean.setPassword(body.password());
        bean.setPasswordConfirm(body.passwordConfirm());
        bean.setSearchName(body.searchName());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.register();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalStaffRegistrationControllerRegisterRequest(String password, String passwordConfirm, String searchName, String searchPhn, String searchPhone) {}

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalStaffRegistrationController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/clientPortalStaffRegistrationController/navigateToStaffAssistedRegistration")
    public ResponseEntity<Void> apiClientportalstaffregistrationcontrollerNavigatetostaffassistedregistration() {
        ConversationRuntime.ensureViewConversation();
        ClientPortalStaffRegistrationController bean = clientPortalStaffRegistrationControllerProvider.getObject();
        bean.navigateToStaffAssistedRegistration();
        return ResponseEntity.noContent().build();
    }
}
