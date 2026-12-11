package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.pharmacy.Make;
import com.divudi.adapters.out.legacy.core.facade.MakeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.core.util.JsfUtil.PersistAction;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named(value = "makeController")
@SessionScope
public class MakeController implements Serializable {

    public MakeController() {
    }

    @Autowired
    @Lazy
    private MakeFacade ejbFacade;

    @Inject
    SessionController sessionController;

    private List<Make> items = null;

    private Make selected;

    public Make getSelected() {
        return selected;
    }

    public void setSelected(Make selected) {
        this.selected = selected;
    }

    protected void setEmbeddableKeys() {
    }

    protected void initializeEmbeddableKey() {
    }

    private MakeFacade getFacade() {
        return ejbFacade;
    }

    public Make prepareCreate() {
        selected = new Make();
        initializeEmbeddableKey();
        return selected;
    }

    // TODO(body: retention_calls_stubbed_member:persist)
    public void create() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for create — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:persist)
    public void update() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for update — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:persist)
    public void destroy() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for destroy — see lower::lir's module docs");
    }

    public List<Make> getItems() {
        if (items == null) {
            String jpql;
            jpql = "Select m from Make m where m.retired=false order by m.name";
            items = getFacade().findByJpql(jpql);
        }
        return items;
    }

    // TODO(body: retention_calls_stubbed_member:persist)
    private void persist(PersistAction persistAction) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for persist — see lower::lir's module docs");
    }

    // TODO(body: ejb_exception_catch_not_carried)
    private void persist(PersistAction persistAction, String successMessage) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for persist — see lower::lir's module docs");
    }

    public Make getMake(java.lang.Long id) {
        return getFacade().find(id);
    }

    public List<Make> getItemsAvailableSelectMany() {
        return getFacade().findAll();
    }

    public List<Make> getItemsAvailableSelectOne() {
        return getFacade().findAll();
    }

    public MakeFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(MakeFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class MakeControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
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
