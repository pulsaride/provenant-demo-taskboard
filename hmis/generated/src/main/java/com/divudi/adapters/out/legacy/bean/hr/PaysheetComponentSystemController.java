package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.hr.PaysheetComponentType;
import com.divudi.core.entity.hr.PaysheetComponent;
import com.divudi.adapters.out.legacy.core.facade.PaysheetComponentFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class PaysheetComponentSystemController implements Serializable {

    public PaysheetComponentSystemController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private PaysheetComponentFacade ejbFacade;

    List<PaysheetComponent> selectedItems;

    private PaysheetComponent current;

    private List<PaysheetComponent> items = null;

    String selectText = "";

    public List<PaysheetComponent> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from PaysheetComponent c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public List<PaysheetComponent> completePaysheetComponent(String qry) {
        List<PaysheetComponent> a = null;
        if (qry != null) {
            a = getFacade().findByJpql(("select c from PaysheetComponent c where c.retired=false and (c.name) like '%" + qry.toUpperCase()) + "%' order by c.name");
        }
        if (a == null) {
            a = new ArrayList<PaysheetComponent>();
        }
        return a;
    }

    public void prepareAdd() {
        current = new PaysheetComponent();
    }

    public void setSelectedItems(List<PaysheetComponent> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    private boolean checkComponent() {
        String sql = "";
        sql = ("Select s From PaysheetComponent s " + " where s.retired=false ") + " and s.componentType in :ct ";
        HashMap hm = new HashMap();
        hm.put("ct", PaysheetComponentType.addition.getSystemDefinedComponents());
        PaysheetComponent tmp = getEjbFacade().findFirstByJpql(sql, hm);
        if (tmp != null) {
            return true;
        } else {
            return false;
        }
    }

    public void saveSelected() {
        // FIX: Added name validation. A blank name produces an empty row in the listbox.
        if (getCurrent().getName() == null || getCurrent().getName().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please enter a component name.");
            return;
        }

        // FIX: Added empty string check alongside null check. noSelectionOption on the
        // menu submits an empty string, not null, so the original null-only check
        // never triggered when the placeholder was selected.
        if (getCurrent().getComponentType() == null
                || getCurrent().getComponentType().toString().trim().isEmpty()) {
            JsfUtil.addErrorMessage("Pls Select Compnent Type");
            return;
        }

        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Save New Successfull");
        }
        recreateModel();
        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public PaysheetComponentFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(PaysheetComponentFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public PaysheetComponent getCurrent() {
        if (current == null) {
            current = new PaysheetComponent();
        }
        return current;
    }

    public void setCurrent(PaysheetComponent current) {
        this.current = current;
    }

    public boolean isNothingSelected() {
        return (current == null) || (current.getId() == null);
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(getSessionController().getLoggedUser());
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

    private PaysheetComponentFacade getFacade() {
        return ejbFacade;
    }

    public List<PaysheetComponent> getItems() {
        String sql = ("Select s from PaysheetComponent s" + " where s.retired=false ") + " and s.componentType in :tp ";
        HashMap hm = new HashMap();
        hm.put("tp", PaysheetComponentType.addition.getSystemDefinedComponents());
        items = ejbFacade.findByJpql(sql, hm);
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PaysheetComponentSystemConverter {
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
