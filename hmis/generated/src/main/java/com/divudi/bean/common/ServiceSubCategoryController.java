package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Category;
import com.divudi.core.entity.ServiceSubCategory;
import com.divudi.adapters.out.legacy.core.facade.ServiceSubCategoryFacade;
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

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class ServiceSubCategoryController implements Serializable {

    public ServiceSubCategoryController() {
        current = new ServiceSubCategory();
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private ServiceSubCategoryFacade ejbFacade;

    List<ServiceSubCategory> selectedItems;

    private ServiceSubCategory current;

    private Category parentCategory;

    private List<ServiceSubCategory> items = null;

    String selectText = "";

    public List<ServiceSubCategory> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from ServiceSubCategory c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public void prepareAdd() {
        current = new ServiceSubCategory();
    }

    public void setSelectedItems(List<ServiceSubCategory> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
        current = new ServiceSubCategory();
    }

    public void saveSelected() {
        if (getParentCategory() == null) {
            JsfUtil.addErrorMessage("Select Parent Catogorfy");
            return;
        }

        getCurrent().setParentCategory(getParentCategory());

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

    public ServiceSubCategoryFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ServiceSubCategoryFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public ServiceSubCategory getCurrent() {
        return current;
    }

    public void setCurrent(ServiceSubCategory current) {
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

    private ServiceSubCategoryFacade getFacade() {
        return ejbFacade;
    }

    public List<ServiceSubCategory> getItems() {
        if (getParentCategory() == null) {
            return new ArrayList<>();
        }
        String sql = ("SELECT sb from ServiceSubCategory sb " + " WHERE sb.retired=false ") + " AND sb.parentCategory=:parent";
        HashMap hm = new HashMap();
        hm.put("parent", getParentCategory());
        items = getFacade().findByJpql(sql, hm);
        if (items == null) {
            return new ArrayList<>();
        }
        return items;
    }

    public Category getParentCategory() {
        return parentCategory;
    }

    public void setParentCategory(Category parentCategory) {
        this.parentCategory = parentCategory;
        current = new ServiceSubCategory();
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ServiceSubCategoryControllerConverter {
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
