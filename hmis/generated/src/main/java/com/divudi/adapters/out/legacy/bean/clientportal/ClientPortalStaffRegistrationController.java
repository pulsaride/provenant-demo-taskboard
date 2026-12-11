package com.divudi.adapters.out.legacy.bean.clientportal;

import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;

import com.divudi.adapters.out.legacy.bean.common.SecurityController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.ClientAccountCreationChannel;
import com.divudi.core.entity.ClientAccount;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.divudi.adapters.out.legacy.core.facade.ClientAccountFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@Scope(value = "conversation", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class ClientPortalStaffRegistrationController implements Serializable {

    private static final int MAX_SEARCH_RESULTS = 50;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private ClientAccountFacade clientAccountFacade;

    private final SessionController sessionController;

    private final SecurityController securityController;

    private final WebUserController webUserController;

    private String searchPhone;

    private String searchPhn;

    private String searchName;

    private List<Patient> searchResults;

    private boolean searchAttempted;

    private Patient selectedPatient;

    private boolean duplicateAccountBlocked;

    private ClientAccount existingAccount;

    private String password;

    private String passwordConfirm;

    private boolean registrationComplete;

    public ClientPortalStaffRegistrationController(SessionController sessionController, SecurityController securityController, WebUserController webUserController) {
        this.sessionController = sessionController;
        this.securityController = securityController;
        this.webUserController = webUserController;
    }

    // TODO(body: retention_legacy_framework_type)
    private void clearMessages() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearMessages — see lower::lir's module docs");
    }

    public String navigateToStaffAssistedRegistration() {
        if (!webUserController.hasPrivilege("ClientPortalCreateAccount")) {
            JsfUtil.addErrorMessage("You do not have permission to create client portal accounts.");
            return null;
        }
        resetAll();
        return "/admin/client_portal/staff_assisted_registration?faces-redirect=true";
    }

    private void resetAll() {
        searchPhone = null;
        searchPhn = null;
        searchName = null;
        searchResults = null;
        searchAttempted = false;
        selectedPatient = null;
        duplicateAccountBlocked = false;
        existingAccount = null;
        password = null;
        passwordConfirm = null;
        registrationComplete = false;
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void search() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for search — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void selectPatient(Patient patient) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectPatient — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void register() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for register — see lower::lir's module docs");
    }

    public boolean isSearchResultsEmpty() {
        return (searchResults == null) || searchResults.isEmpty();
    }

    public String getSearchPhone() {
        return searchPhone;
    }

    public void setSearchPhone(String searchPhone) {
        this.searchPhone = searchPhone;
    }

    public String getSearchPhn() {
        return searchPhn;
    }

    public void setSearchPhn(String searchPhn) {
        this.searchPhn = searchPhn;
    }

    public String getSearchName() {
        return searchName;
    }

    public void setSearchName(String searchName) {
        this.searchName = searchName;
    }

    public List<Patient> getSearchResults() {
        if (searchResults == null) {
            return new ArrayList<>();
        }
        return searchResults;
    }

    public void setSearchResults(List<Patient> searchResults) {
        this.searchResults = searchResults;
    }

    public boolean isSearchAttempted() {
        return searchAttempted;
    }

    public void setSearchAttempted(boolean searchAttempted) {
        this.searchAttempted = searchAttempted;
    }

    public Patient getSelectedPatient() {
        return selectedPatient;
    }

    public void setSelectedPatient(Patient selectedPatient) {
        this.selectedPatient = selectedPatient;
    }

    public boolean isDuplicateAccountBlocked() {
        return duplicateAccountBlocked;
    }

    public void setDuplicateAccountBlocked(boolean duplicateAccountBlocked) {
        this.duplicateAccountBlocked = duplicateAccountBlocked;
    }

    public ClientAccount getExistingAccount() {
        return existingAccount;
    }

    public void setExistingAccount(ClientAccount existingAccount) {
        this.existingAccount = existingAccount;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPasswordConfirm() {
        return passwordConfirm;
    }

    public void setPasswordConfirm(String passwordConfirm) {
        this.passwordConfirm = passwordConfirm;
    }

    public boolean isRegistrationComplete() {
        return registrationComplete;
    }

    public void setRegistrationComplete(boolean registrationComplete) {
        this.registrationComplete = registrationComplete;
    }
}
