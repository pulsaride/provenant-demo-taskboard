package com.divudi.adapters.out.legacy.bean.clientportal;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.adapters.out.legacy.bean.common.SecurityController;
import com.divudi.core.entity.ClientAccount;
import com.divudi.adapters.out.legacy.core.facade.ClientAccountFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@RequestScope
public class ClientPortalLoginController implements Serializable {

    @Autowired
    @Lazy
    private ClientAccountFacade clientAccountFacade;

    private final ClientPortalSessionController clientPortalSessionController;

    private String identifier;

    private String password;

    public ClientPortalLoginController(ClientPortalSessionController clientPortalSessionController) {
        this.clientPortalSessionController = clientPortalSessionController;
    }

    // TODO(body: retention_legacy_framework_type)
    private void clearMessages() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearMessages — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public String login() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for login — see lower::lir's module docs");
    }

    public void logout() {
        clientPortalSessionController.logout();
        identifier = null;
        password = null;
    }

    public boolean isLoggedIn() {
        return clientPortalSessionController.isLoggedIn();
    }

    public ClientAccount getLoggedInAccount() {
        return clientPortalSessionController.getLoggedInAccount();
    }

    public String getIdentifier() {
        return identifier;
    }

    public void setIdentifier(String identifier) {
        this.identifier = identifier;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
