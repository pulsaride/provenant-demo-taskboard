package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.SessionController;

import com.divudi.core.entity.lab.PatientSampleComponant;
import com.divudi.adapters.out.legacy.core.facade.PatientSampleComponantFacade;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class PatientSampleComponentController implements Serializable {

    public PatientSampleComponentController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private PatientSampleComponantFacade ejbFacade;

    private PatientSampleComponant current;

    private List<PatientSampleComponant> items = null;

    private List<PatientSampleComponant> itemsSelected = null;

    public PatientSampleComponantFacade getEjbFacade() {
        return ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public PatientSampleComponant getCurrent() {
        return current;
    }

    public void setCurrent(PatientSampleComponant current) {
        this.current = current;
    }

    public List<PatientSampleComponant> getItems() {
        return items;
    }

    public void setItems(List<PatientSampleComponant> items) {
        this.items = items;
    }

    public List<PatientSampleComponant> getItemsSelected() {
        return itemsSelected;
    }

    public void setItemsSelected(List<PatientSampleComponant> itemsSelected) {
        this.itemsSelected = itemsSelected;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PatientSampleComponentConverter {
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
