package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.core.entity.pharmacy.DiscardCategory;
import com.divudi.adapters.out.legacy.core.facade.DiscardCategoryFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class DiscardCategoryController implements Serializable {

    public DiscardCategoryController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    private WebUserController webUserController;

    @Autowired
    @Lazy
    private DiscardCategoryFacade ejbFacade;

    List<DiscardCategory> selectedItems;

    private DiscardCategory current;

    private List<DiscardCategory> items = null;

    String selectText = "";

    public void prepareAdd() {
        current = new DiscardCategory();
    }

    public void setSelectedItems(List<DiscardCategory> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
    }

    public void saveSelected() {
        if (!webUserController.hasPrivilege("PharmacyDiscardCategoryManage")) {
            JsfUtil.addErrorMessage("You do not have the privilege to manage issue categories.");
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
        fillDiscardCategories();
        getItems();
    }

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public DiscardCategoryFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(DiscardCategoryFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public DiscardCategory getCurrent() {
        if (current == null) {
            current = new DiscardCategory();
        }
        return current;
    }

    public void setCurrent(DiscardCategory current) {
        this.current = current;
    }

    public void delete() {
        if (!webUserController.hasPrivilege("PharmacyDiscardCategoryManage")) {
            JsfUtil.addErrorMessage("You do not have the privilege to manage issue categories.");
            return;
        }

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
        fillDiscardCategories();
        getCurrent();
    }

    private DiscardCategoryFacade getFacade() {
        return ejbFacade;
    }

    public void fillDiscardCategories() {
        String j;
        j = "select c "
                + " from DiscardCategory c "
                + " where c.retired=false "
                + " order by c.name";
        items = getFacade().findByJpql(j);
        if (items!=null && !items.isEmpty()){
            current = items.get(0);
        }
        if (items == null){
            items = new ArrayList<>();
        }
    }

    public List<DiscardCategory> getItems() {
        if (items == null) {
            items = new ArrayList<>();
        }
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class DiscardCategoryControllerConverter {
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
