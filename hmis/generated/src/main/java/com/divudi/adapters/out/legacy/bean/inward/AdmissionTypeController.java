package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.CategoryItemController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.CategoryItem;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.AdmissionTypeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class AdmissionTypeController implements Serializable {

    public AdmissionTypeController() {
    }

    @Inject
    SessionController sessionController;

    @Inject
    CategoryItemController categoryItemController;

    @Autowired
    @Lazy
    private AdmissionTypeFacade ejbFacade;

    private static final long serialVersionUID = 1L;

    List<AdmissionType> selectedItems;

    private AdmissionType current;

    private Item currentItem;

    private List<CategoryItem> categoryItemList;

    private List<AdmissionType> items = null;

    String selectText = "";

    public String navigateToManageAdmissionTypes() {
        return "/inward/inward_admission_type?faces-redirect=true";
    }

    public String navigateToManageAdmissionItemsAndFees() {
        return "/inward/inward_admission_items_and_fees?faces-redirect=true";
    }

    public List<AdmissionType> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from AdmissionType c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public void prepareAdd() {
        current = new AdmissionType();
    }

    public void addItemForAdmissionType() {
        if (current == null) {
            JsfUtil.addErrorMessage("No Admission Type");
            return;
        }
        if (currentItem == null) {
            JsfUtil.addErrorMessage("No Item");
            return;
        }
        CategoryItem ci = new CategoryItem();
        ci.setCategory(current);
        ci.setItem(currentItem);
        categoryItemController.save(ci);
        JsfUtil.addSuccessMessage("Added");
    }

    public void setSelectedItems(List<AdmissionType> selectedItems) {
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

    public AdmissionTypeFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(AdmissionTypeFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public AdmissionType getCurrent() {
        if (current == null) {
            current = new AdmissionType();
        }
        return current;
    }

    public void setCurrent(AdmissionType current) {
        this.current = current;
    }

    public void fillCategoryItems() {
        categoryItemList = categoryItemController.fillCategoryItems(current);
    }

    public void delete() {
        if (getCurrent() != null) {
            getCurrent().setRetired(true);
            getCurrent().setRetiredAt(new Date());
            getCurrent().setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(getCurrent());
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        recreateModel();
        getItems();
        current = null;
        getCurrent();
    }

    private AdmissionTypeFacade getFacade() {
        return ejbFacade;
    }

    public List<AdmissionType> getItems() {
        if (items == null) {
            String j;
            j = (("select t " + " from AdmissionType t ") + " where t.retired=false ") + " order by t.name";
            items = getFacade().findByJpql(j);
        }
        return items;
    }

    public Item getCurrentItem() {
        return currentItem;
    }

    public void setCurrentItem(Item currentItem) {
        this.currentItem = currentItem;
    }

    public List<CategoryItem> getCategoryItemList() {
        return categoryItemList;
    }

    public void setCategoryItemList(List<CategoryItem> categoryItemList) {
        this.categoryItemList = categoryItemList;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class AdmissionTypeControllerConverter {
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
