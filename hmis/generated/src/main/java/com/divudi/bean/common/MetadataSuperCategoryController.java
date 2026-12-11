package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Category;
import com.divudi.core.entity.MetadataCategory;
import com.divudi.core.entity.MetadataSuperCategory;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.MetadataSuperCategoryFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class MetadataSuperCategoryController implements Serializable {

    public MetadataSuperCategoryController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private MetadataSuperCategoryFacade ejbFacade;

    List<MetadataSuperCategory> selectedItems;

    private MetadataSuperCategory current;

    private List<MetadataSuperCategory> items = null;

    String selectText = "";

    Category category;

    String catName;

    @Autowired
    @Lazy
    CategoryFacade categoryFacade;

    public String getCatName() {
        return catName;
    }

    public void setCatName(String catName) {
        this.catName = catName;
    }

    public void addCatName() {
        if (current == null) {
            JsfUtil.addErrorMessage("Select Category");
            return;
        }
        if (catName.trim().equals("")) {
            JsfUtil.addErrorMessage("Enter Value");
            return;
        }
        MetadataCategory c = new MetadataCategory();
        c.setParentCategory(current);
        c.setCreatedAt(new Date());
        c.setCreater(getSessionController().getLoggedUser());
        c.setName(catName);
        catName = "";
        categoryFacade.create(c);
    }

    public void editMetadataCategory(Category mdc) {
        if (mdc == null) {
            ////// // System.out.println("mdc = " + mdc);
            return;
        }
        categoryFacade.edit(mdc);
        getMetadatingaCategories();
    }

    public List<Category> getMetadatingaCategories() {
        String jpql;
        jpql = "select m from MetadataCategory m where m.parentCategory=:pc order by m.name";
        Map m = new HashMap();
        m.put("pc", current);
        return categoryFacade.findByJpql(jpql, m);
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
        items = null;
    }

    public void removeItem() {
        current.setRetired(true);
        current.setRetirer(getSessionController().getLoggedUser());
        current.setRetiredAt(new Date());
        getEjbFacade().edit(getCurrent());
        getItems().remove(getCurrent());
    }

    public void prepareAdd() {
        current = new MetadataSuperCategory();
    }

    public void setSelectedItems(List<MetadataSuperCategory> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public String getSelectText() {
        return selectText;
    }

    private void recreateModel() {
        items = null;
        current = null;
    }

    public void saveSelected() {
        if (getCurrent().getId() != null && getCurrent().getId() > 0) {
            getFacade().edit(getCurrent());
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            getCurrent().setCreatedAt(new Date());
            getCurrent().setCreater(getSessionController().getLoggedUser());
            getFacade().create(getCurrent());
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        recreateModel();
        getItems();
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

    public void setSelectText(String selectText) {
        this.selectText = selectText;
    }

    public MetadataSuperCategoryFacade getEjbFacade() {
        return ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public MetadataSuperCategory getCurrent() {
        if (current == null) {
            current = new MetadataSuperCategory();
        }
        return current;
    }

    public void setCurrent(MetadataSuperCategory current) {
        this.current = current;
    }

    private MetadataSuperCategoryFacade getFacade() {
        return ejbFacade;
    }

    public List<MetadataSuperCategory> getItems() {
        if (items == null) {
            String temSql;
            temSql = "SELECT i FROM MetadataSuperCategory i where i.retired=false order by i.name";
            items = getFacade().findByJpql(temSql);
        }
        return items;
    }

    public List<MetadataSuperCategory> completeItems(String qry) {
        if (qry == null) {
            qry = "";
        }
        List<MetadataSuperCategory> temLst;
        String temSql;
        HashMap m = new HashMap();
        m.put("n", ("%" + qry.toUpperCase()) + "%");
        temSql = "SELECT i FROM MetadataSuperCategory i where i.retired=false and (i.name) like :n order by i.name";
        temLst = getFacade().findByJpql(temSql, m);
        return temLst;
    }

    public List<MetadataSuperCategory> getCategoryItems(Category cat) {
        List<MetadataSuperCategory> cis;
        String temSql;
        if (cat != null) {
            temSql = "SELECT i FROM MetadataSuperCategory i where i.retired=false and i.category=:cat order by i.name";
            Map m = new HashMap();
            m.put("cat", cat);
            cis = getFacade().findByJpql(temSql, m);
        } else {
            cis = new ArrayList<>();
        }
        return cis;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class MetadataSuperCategoryControllerConverter {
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
