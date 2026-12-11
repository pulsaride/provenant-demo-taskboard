package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clientportal.ClientPortalSessionController;
import com.divudi.core.entity.ClientAccount;
import com.divudi.core.entity.Person;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhClientPortalSessionControllerEndpoints {

    private final ObjectProvider<ClientPortalSessionController> clientPortalSessionControllerProvider;

    public RhClientPortalSessionControllerEndpoints(ObjectProvider<ClientPortalSessionController> clientPortalSessionControllerProvider) {
        this.clientPortalSessionControllerProvider = clientPortalSessionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clientportal.ClientPortalSessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/clientPortalSessionController/loggedInAccount")
    public ResponseEntity<ClientPortalSessionControllerLoggedInAccountView> apiClientportalsessioncontrollerLoggedinaccount() {
        ClientPortalSessionController bean = clientPortalSessionControllerProvider.getObject();
        return ResponseEntity.ok(toClientPortalSessionControllerLoggedInAccountView(bean.getLoggedInAccount()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ClientPortalSessionControllerLoggedInAccountView(ClientPortalSessionControllerLoggedInAccountPersonView person) {}

    private static ClientPortalSessionControllerLoggedInAccountView toClientPortalSessionControllerLoggedInAccountView(ClientAccount source) {
        return source == null ? null : new ClientPortalSessionControllerLoggedInAccountView(source.getPerson() == null ? null : toClientPortalSessionControllerLoggedInAccountPersonView(source.getPerson()));
    }

    public record ClientPortalSessionControllerLoggedInAccountPersonView(String nameWithTitle) {}

    private static ClientPortalSessionControllerLoggedInAccountPersonView toClientPortalSessionControllerLoggedInAccountPersonView(Person source) {
        return source == null ? null : new ClientPortalSessionControllerLoggedInAccountPersonView(source.getNameWithTitle());
    }
}
