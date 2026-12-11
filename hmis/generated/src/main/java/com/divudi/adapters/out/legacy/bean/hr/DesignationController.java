package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.hr.Designation;
import com.divudi.adapters.out.legacy.core.facade.DesignationFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class DesignationController implements Serializable {

    public DesignationController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private DesignationFacade ejbFacade;

    List<Designation> selectedItems;

    private Designation current;

    private List<Designation> items = null;

    String selectText = "";

    public List<Designation> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from Designation c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public List<Designation> completeDesignation(String qry) {
        List<Designation> a = null;
        if (qry != null) {
            a = getFacade().findByJpql(("select c from Designation c where c.retired=false and (c.name) like '%" + qry.toUpperCase()) + "%' order by c.name");
        }
        if (a == null) {
            a = new ArrayList<Designation>();
        }
        return a;
    }

    public void prepareAdd() {
        current = new Designation();
    }

    public void setSelectedItems(List<Designation> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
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
        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public DesignationFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(DesignationFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Designation getCurrent() {
        if (current == null) {
            current = new Designation();
        }
        return current;
    }

    public void setCurrent(Designation current) {
        this.current = current;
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

    private DesignationFacade getFacade() {
        return ejbFacade;
    }

    public List<Designation> getItems() {
        if (items == null) {
            String j;
            j = "select d from Designation d where d.retired=false order by d.name";
            items = getFacade().findByJpql(j);
        }
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DesignationConverter {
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
