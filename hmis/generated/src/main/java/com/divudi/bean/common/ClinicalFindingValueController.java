package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.clinical.ClinicalFindingValueType;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.adapters.out.legacy.core.facade.ClinicalFindingValueFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class ClinicalFindingValueController implements Serializable {

    public ClinicalFindingValueController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private ClinicalFindingValueFacade ejbFacade;

    private ClinicalFindingValue current;

    private List<ClinicalFindingValue> items = null;

    public void prepareAdd() {
        current = new ClinicalFindingValue();
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public ClinicalFindingValueFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ClinicalFindingValueFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public ClinicalFindingValue getCurrent() {
        if (current == null) {
            current = new ClinicalFindingValue();
        }
        return current;
    }

    public void setCurrent(ClinicalFindingValue current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private ClinicalFindingValueFacade getFacade() {
        return ejbFacade;
    }

    public List<ClinicalFindingValue> getItems() {
        return items;
    }

    public List<ClinicalFindingValue> findClinicalFindingValues(Patient pt, ClinicalFindingValueType type) {
        if (items == null) {
            String j;
            j = ((("select a " + " from ClinicalFindingValue a ") + " where a.retired=:ret ") + " and a.patient=:pt ") + " and a.clinicalFindingValueType=:type";
            Map params = new HashMap();
            params.put("ret", false);
            params.put("pt", pt);
            params.put("type", type);
            items = getFacade().findByJpql(j, params);
        }
        return items;
    }

    public List<ClinicalFindingValue> findPatientAllergies(Patient pt) {
        String j = ((("select a " + " from ClinicalFindingValue a ") + " where a.retired=:ret ") + " and a.patient=:pt ") + " and a.clinicalFindingValueType in :types";
        Map params = new HashMap();
        params.put("ret", false);
        params.put("pt", pt);
        params.put("types", ClinicalFindingValueType.patientAllergyTypes());
        return getFacade().findByJpql(j, params);
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ClinicalFindingValueConverter {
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
