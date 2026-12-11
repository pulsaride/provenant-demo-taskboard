package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.pharmacy.VirtualProductIngredient;
import com.divudi.adapters.out.legacy.core.facade.VirtualProductIngredientFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class VtmInVmpController implements Serializable {

    public VtmInVmpController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private VirtualProductIngredientFacade ejbFacade;

    List<VirtualProductIngredient> selectedItems;

    private VirtualProductIngredient current;

    private List<VirtualProductIngredient> items = null;

    String selectText = "";

    public void prepareAdd() {
        current = new VirtualProductIngredient();
    }

    public void setSelectedItems(List<VirtualProductIngredient> selectedItems) {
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
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
    }

    public void save(VirtualProductIngredient v) {
        if (v.getId() != null) {
            getFacade().edit(v);
        } else {
            getFacade().create(v);
        }
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public VirtualProductIngredientFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(VirtualProductIngredientFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public VirtualProductIngredient getCurrent() {
        return current;
    }

    public void setCurrent(VirtualProductIngredient current) {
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

    private VirtualProductIngredientFacade getFacade() {
        return ejbFacade;
    }

    public List<VirtualProductIngredient> getItems() {
        if (items == null) {
            String j;
            j = (("select v " + " from VirtualProductIngredient v ") + " where v.retired=false ") + " order by v.id";
            items = getFacade().findByJpql(j);
        }
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class VtmInVmpControllerConverter {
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
