package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.data.FeeType;
import com.divudi.core.entity.Fee;
import com.divudi.adapters.out.legacy.core.facade.FeeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SuppressWarnings(value = "serial")
@SessionScope
public class FeeController implements Serializable {

    public FeeController() {
    }

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private FeeFacade ejbFacade;

    List<Fee> selectedItems;

    private Fee current;

    private List<Fee> items = null;

    String selectText = "";

    public List<Fee> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from Fee c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public void prepareAdd() {
        current = new Fee();
    }

    public void setSelectedItems(List<Fee> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public Fee findFee(String name) {
        String jpql = "select f "
                + " from Fee f "
                + " where f.retired=:ret "
                + " and f.name=:name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", name);
        Fee fee = getFacade().findFirstByJpql(jpql, m);
        if (fee != null) {
            return fee;
        }
        fee = new Fee();
        fee.setCreatedAt(new Date());
        fee.setCreater(sessionController.getLoggedUser());
        fee.setFeeType(FeeType.Staff);
        getFacade().create(fee);
        return fee;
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

    public FeeFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(FeeFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Fee getCurrent() {
        return current;
    }

    public void setCurrent(Fee current) {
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

    private FeeFacade getFacade() {
        return ejbFacade;
    }

    public List<Fee> getItems() {
        items = getFacade().findAll("name", true);
        return items;
    }

    public String navigateToAdminFee() {
        return "/admin/pricing/index?faces-redirect=true";
    }

    public String navigateToAdminDiscounts() {
        return "/admin/pricing/admin_discounts?faces-redirect=true";
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class FeeControllerConverter {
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
