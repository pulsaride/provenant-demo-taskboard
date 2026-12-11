package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.BillFee;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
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
@SessionScope
public class BillFeeController implements Serializable {

    public BillFeeController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private BillFeeFacade ejbFacade;

    List<BillFee> selectedItems;

    private BillFee current;

    private List<BillFee> items = null;

    String selectText = "";

    public List<BillFee> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from BillFee c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public void prepareAdd() {
        current = new BillFee();
    }

    public void setSelectedItems(List<BillFee> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public void edit(BillFee billFee) {
        getFacade().edit(billFee);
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

    public void save(BillFee billFee) {
        if (billFee == null) {
            return;
        }
        if (billFee.getId() == null) {
            if (billFee.getCreatedAt() == null) {
                billFee.setCreatedAt(new Date());
            }
            if (billFee.getCreater() == null) {
                billFee.setCreater(sessionController.getLoggedUser());
            }
            getFacade().create(billFee);
        } else {
            getFacade().edit(billFee);
        }
    }

    public void save(List<BillFee> billFees) {
        if (billFees == null || billFees.isEmpty()) {
            return;
        }
        for (BillFee billFee : billFees) {
            save(billFee);
        }
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public BillFeeFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(BillFeeFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public BillFee getCurrent() {
        return current;
    }

    public void setCurrent(BillFee current) {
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

    private BillFeeFacade getFacade() {
        return ejbFacade;
    }

    public List<BillFee> getItems() {
        items = getFacade().findAll("name", true);
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class BillFeeConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
        Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        String getStringKey(Long value) {
            if (value == null) {
                return null;
            }
            return value.toString();
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class BillFeeControllerConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
        Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        String getStringKey(Long value) {
            if (value == null) {
                return null;
            }
            return value.toString();
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
