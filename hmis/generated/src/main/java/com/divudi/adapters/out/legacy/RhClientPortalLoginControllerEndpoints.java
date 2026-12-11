package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clientportal.ClientPortalLoginController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhClientPortalLoginControllerEndpoints {

    private final ObjectProvider<ClientPortalLoginController> clientPortalLoginControllerProvider;

    public RhClientPortalLoginControllerEndpoints(ObjectProvider<ClientPortalLoginController> clientPortalLoginControllerProvider) {
        this.clientPortalLoginControllerProvider = clientPortalLoginControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalLoginController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalLoginController/logout")
    public ResponseEntity<Void> apiClientportallogincontrollerLogout(@RequestBody ClientPortalLoginControllerLogoutRequest body) {
        ClientPortalLoginController bean = clientPortalLoginControllerProvider.getObject();
        bean.setIdentifier(body.identifier());
        bean.setPassword(body.password());
        bean.logout();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalLoginControllerLogoutRequest(String identifier, String password) {}

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalLoginController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/clientPortalLoginController/login")
    public ResponseEntity<Void> apiClientportallogincontrollerLogin(@RequestBody ClientPortalLoginControllerLoginRequest body) {
        ClientPortalLoginController bean = clientPortalLoginControllerProvider.getObject();
        bean.setIdentifier(body.identifier());
        bean.setPassword(body.password());
        bean.login();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ClientPortalLoginControllerLoginRequest(String identifier, String password) {}
}
