package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clientportal.ClientPortalHomeController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhClientPortalHomeControllerEndpoints {

    private final ObjectProvider<ClientPortalHomeController> clientPortalHomeControllerProvider;

    public RhClientPortalHomeControllerEndpoints(ObjectProvider<ClientPortalHomeController> clientPortalHomeControllerProvider) {
        this.clientPortalHomeControllerProvider = clientPortalHomeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalHomeController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @PostMapping("/api/clientPortalHomeController/logout")
    public ResponseEntity<Void> apiClientportalhomecontrollerLogout() {
        ClientPortalHomeController bean = clientPortalHomeControllerProvider.getObject();
        bean.logout();
        return ResponseEntity.noContent().build();
    }
}
