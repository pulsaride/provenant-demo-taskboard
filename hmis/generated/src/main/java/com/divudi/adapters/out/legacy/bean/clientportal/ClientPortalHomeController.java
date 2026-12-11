package com.divudi.adapters.out.legacy.bean.clientportal;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.core.entity.Institution;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import jakarta.inject.Named;
import java.io.Serializable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@RequestScope
public class ClientPortalHomeController implements Serializable {

    private final ClientPortalSessionController clientPortalSessionController;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    private Institution institution;

    public ClientPortalHomeController(ClientPortalSessionController clientPortalSessionController) {
        this.clientPortalSessionController = clientPortalSessionController;
    }

    public Institution getInstitution() {
        if (institution == null) {
            institution = institutionFacade.findDefaultInstitution();
        }
        return institution;
    }

    public String logout() {
        clientPortalSessionController.logout();
        return "/client_portal/login?faces-redirect=true";
    }
}
