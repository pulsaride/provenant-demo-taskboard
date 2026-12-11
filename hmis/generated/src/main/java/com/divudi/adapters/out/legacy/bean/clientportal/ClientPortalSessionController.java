package com.divudi.adapters.out.legacy.bean.clientportal;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.ClientAccount;
import jakarta.inject.Named;
import java.io.Serializable;

@Named
@SessionScope
public class ClientPortalSessionController implements Serializable {

    private static final long serialVersionUID = 1L;

    private ClientAccount loggedInAccount;

    public void login(ClientAccount account) {
        this.loggedInAccount = account;
    }

    public void logout() {
        this.loggedInAccount = null;
    }

    public boolean isLoggedIn() {
        return loggedInAccount != null;
    }

    public ClientAccount getLoggedInAccount() {
        return loggedInAccount;
    }

    public void setLoggedInAccount(ClientAccount loggedInAccount) {
        this.loggedInAccount = loggedInAccount;
    }
}
