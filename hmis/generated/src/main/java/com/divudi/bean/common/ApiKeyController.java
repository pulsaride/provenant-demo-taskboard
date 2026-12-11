package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.ApiKeyType;
import com.divudi.core.entity.ApiKey;
import com.divudi.adapters.out.legacy.core.facade.ApiKeyFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class ApiKeyController implements Serializable {

    public ApiKeyController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private ApiKeyFacade ejbFacade;

    private ApiKey current;

    private ApiKey removing;

    private List<ApiKey> items = null;

    public String toManageMyApiKeys() {
        listMyApiKeys();
        return "/user_api_key?faces-redirect=true";
    }

    public ApiKeyType[] getApiKeyTypes() {
        return ApiKeyType.values();
    }

    public void listMyApiKeys() {
        String j;
        j = (((("select a " + " from ApiKey a ") + " where a.retired=false ") + " and a.webUser=:wu ") + " and a.dateOfExpiary > :ed ") + " order by a.dateOfExpiary";
        Map m = new HashMap();
        m.put("wu", sessionController.getLoggedUser());
        m.put("ed", new Date());
        items = getFacade().findByJpql(j, m, TemporalType.DATE);
    }

    public boolean isValidKey(String key) {
        if (key == null || key.trim().isEmpty()) {
            return false;
        }
        ApiKey k = findApiKey(key);
        if (k == null) {
            return false;
        }
        if (k.isRetired()) {
            return false;
        }
        if (k.getDateOfExpiary().before(new Date())) {
            return false;
        }
        if (k.getKeyType() == ApiKeyType.Config) {
            return true;
        }
        if (k.getWebUser() == null) {
            return false;
        }
        if (k.getWebUser().isRetired()) {
            return false;
        }
        if (!k.getWebUser().isActivated()) {
            return false;
        }

        return true;
    }

    public ApiKey findApiKey(String keyValue) {
        String j;
        j = ("select a " + " from ApiKey a ") + " where a.keyValue=:kv";
        Map m = new HashMap();
        m.put("kv", keyValue);
        return getFacade().findFirstByJpql(j, m);
    }

    public void prepareAdd() {
        createNewApiKey();
    }

    public void createNewApiKey() {
        UUID uuid = UUID.randomUUID();
        current = new ApiKey();
        current.setWebUser(sessionController.getLoggedUser());
        current.setInstitution(sessionController.getInstitution());
        current.setKeyType(ApiKeyType.Token);
        current.setKeyValue(uuid.toString());
        Calendar c = Calendar.getInstance();
        c.add(Calendar.MONTH, 1);
        current.setDateOfExpiary(c.getTime());
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (getCurrent().getKeyValue() == null || getCurrent().getKeyValue().isEmpty()) {
            JsfUtil.addErrorMessage("Please enter Key Value");
            return;
        }

        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        listMyApiKeys();
        setCurrent(null);
        getCurrent();
    }

    public ApiKeyFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ApiKeyFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public ApiKey getCurrent() {
        if (current == null) {
            createNewApiKey();
        }
        return current;
    }

    public void setCurrent(ApiKey current) {
        this.current = current;
    }

    public void delete() {
        if (removing != null) {
            removing.setRetired(true);
            removing.setRetiredAt(new Date());
            removing.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(removing);
            JsfUtil.addSuccessMessage("Removed Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        listMyApiKeys();
        removing = null;
    }

    private ApiKeyFacade getFacade() {
        return ejbFacade;
    }

    public List<ApiKey> getItems() {
        return items;
    }

    public ApiKey getRemoving() {
        return removing;
    }

    public void setRemoving(ApiKey removing) {
        this.removing = removing;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ApiKeyConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
