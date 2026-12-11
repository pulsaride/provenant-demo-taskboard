package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.lab.InvestigationCategory;
import com.divudi.core.entity.lab.Machine;
import com.divudi.adapters.out.legacy.core.facade.InvestigationCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.MachineFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.Serializable;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class InvestigationCategoryController implements Serializable {

    public InvestigationCategoryController() {
    }

    @Autowired
    @Lazy
    private InvestigationCategoryFacade ejbFacade;

    @Autowired
    @Lazy
    MachineFacade machineFacade;

    @Inject
    SessionController sessionController;

    List<InvestigationCategory> selectedItems;

    private InvestigationCategory current;

    private List<InvestigationCategory> items = null;

    private List<Machine> machines;

    String selectText = "";

    int manageItemIndex = -1;

    public List<InvestigationCategory> getSelectedItems() {
        selectedItems = getFacade().findByJpql(("select c from InvestigationCategory c where c.retired=false and (c.name) like '%" + getSelectText().toUpperCase()) + "%' order by c.name");
        return selectedItems;
    }

    public void prepareAdd() {
        current = new InvestigationCategory();
    }

    public void setSelectedItems(List<InvestigationCategory> selectedItems) {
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

    public InvestigationCategoryFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(InvestigationCategoryFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public InvestigationCategory getCurrent() {
        if (current == null) {
            current = new InvestigationCategory();
        }
        return current;
    }

    public void setCurrent(InvestigationCategory current) {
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
    }

    private InvestigationCategoryFacade getFacade() {
        return ejbFacade;
    }

    public List<InvestigationCategory> getItems() {
        if (items == null) {
            items = fillItems();
        }
        return items;
    }

    public List<InvestigationCategory> getItemsWithServiceCategories() {
        if (items == null) {
            items = fillItemsWithServiceCategories();
        }
        return items;
    }

    public List<InvestigationCategory> fillItems() {
        String jpql = (("select c " + " from InvestigationCategory c ") + " where c.retired=:ret ") + " order by c.name";
        Map m = new HashMap();
        m.put("ret", false);
        return getFacade().findByJpql(jpql, m);
    }

    public List<InvestigationCategory> fillItemsWithServiceCategories() {
        String jpql = ("SELECT c FROM Category c " + "WHERE TYPE(c) IN (InvestigationCategory, ServiceCategory) ") + "ORDER BY c.name";
        Map m = new HashMap();
        return getFacade().findByJpql(jpql, m);
    }

    public InvestigationCategory findAndCreateCategoryByName(String qry) {
        InvestigationCategory c;
        String jpql;
        jpql = "select c from "
                + " InvestigationCategory c "
                + " where c.retired=:ret "
                + " and c.name=:name "
                + " order by c.name";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("name", qry);
        c = getFacade().findFirstByJpql(jpql, m);
        if(c==null){
            c = new InvestigationCategory();
            c.setName(qry);
            c.setCreatedAt(new Date());
            c.setCreater(sessionController.getLoggedUser());
            getFacade().create(c);
        }
        return c;
    }

    public List<Machine> getMachines() {
        machines = machineFacade.findAll("name", true);
        return machines;
    }

    public int getManageItemIndex() {
        return manageItemIndex;
    }

    public void setManageItemIndex(int manageItemIndex) {
        this.manageItemIndex = manageItemIndex;
    }

    public String navigateToInvestigations() {
        return "/admin/lims/manage_investigation.xhtml";
    }

    public String navigateToInvestigationFees() {
        return "/admin/lims/investigation_fee.xhtml?faces-redirect=true";
    }

    public String navigateToOpdServiceCategory() {
        return "/admin/items/opd_service_category.xhtml?faces-redirect=true";
    }

    @Deprecated
    public String navigateToAddInvestigationCategoryForAdmin() {
        prepareAdd();
        return "/admin/lims/investigation_category?faces-redirect=true";
    }

    @Deprecated
    public String navigateToEditInvestigationCategoryForAdmin() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return "";
        }
        return "/admin/lims/investigation_category?faces-redirect=true";
    }

    @Deprecated
    public String navigateToListInvestigationCategoriesForAdmin() {
        getItems();
        return "/admin/items/investigation_category_list?faces-redirect=true";
    }

    public String navigateToManageInvestigationCategoris() {
        prepareAdd();
        return "/admin/lims/manage_categories.xhtml?faces-redirect=true";
    }

    public String navigateToAddInvestigationCategory() {
        prepareAdd();
        return "/admin/lims/category?faces-redirect=true";
    }

    public String navigateToEditInvestigationCategory() {
        if (current == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return "";
        }
        return "/admin/lims/category?faces-redirect=true";
    }

    public String navigateToListInvestigationCategories() {
        getItems();
        return "/admin/lims/category_list?faces-redirect=true";
    }

    public String navigateToOpdServiceSubCategory() {
        return "/admin/items/opd_service_subcategory?faces-redirect=true";
    }

    public String navigateToItemsAndServices() {
        return "/admin/items/items.xhtml?faces-redirect=true";
    }

    public String navigateToItemsAndServiceCountsByDepartment() {
        return "/admin/items/item_counts_by_department.xhtml?faces-redirect=true";
    }

    public String navigateToItemsAndServiceCountsByInstitution() {
        return "/admin/items/item_counts_by_institution.xhtml?faces-redirect=true";
    }

    public String navigateToOpdService() {
        return "/admin/items/opd_service.xhtml?faces-redirect=true";
    }

    public String navigateToInwardService() {
        return "/admin/items/inward_service.xhtml?faces-redirect=true";
    }

    public String navigateToTheatreService() {
        return "/admin/items/theatre_service.xhtml?faces-redirect=true";
    }

    public String navigateToRelationships() {
        return "/admin/patients/relationships.xhtml?faces-redirect=true";
    }

    public String navigateToReligion() {
        return "/admin/items/religion.xhtml?faces-redirect=true";
    }

    public String navigateToNationality() {
        return "/admin/items/nationality.xhtml?faces-redirect=true";
    }

    public String navigateToOpdListToRemove() {
        return "/admin/items/opd_service_list_to_remove.xhtml?faces-redirect=true";
    }

    public String navigateToItemBulkDelete() {
        return "/admin/items/item_bulk_un_delete.xhtml?faces-redirect=true";
    }

    public String navigateToFormFormat() {
        return "/admin/items/form_format.xhtml?faces-redirect=true";
    }

    public String navigateToFormFormatCategory() {
        return "/admin/items/form_format_category.xhtml?faces-redirect=true";
    }

    public String navigateToInvestigationListToRemove() {
        return "/admin/items/investigation_list_to_remove.xhtml?faces-redirect=true";
    }

    public String navigateToInvestigationBulkUnDelete() {
        return "/admin/items/investigation_bulk_un_delete.xhtml?faces-redirect=true";
    }

    public String navigateToMetaDataSuperCategory() {
        return "/admin/items/metadata_super_category.xhtml?faces-redirect=true";
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String navigateToInvestigationFormat() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToInvestigationFormat — see lower::lir's module docs");
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class InvestigationCategoryControllerConverter {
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
