package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Category;
import com.divudi.core.entity.CategoryItem;
import com.divudi.adapters.out.legacy.core.facade.CategoryItemFacade;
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
public class CategoryItemController implements Serializable {

    public CategoryItemController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private CategoryItemFacade ejbFacade;

    private CategoryItem current;

    private List<CategoryItem> items = null;

    public void save(CategoryItem categoryItem) {
        if (categoryItem == null) {
            return;
        }
        if (categoryItem.getId() != null) {
            getFacade().edit(categoryItem);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            categoryItem.setCreatedAt(new Date());
            categoryItem.setCreater(sessionController.getLoggedUser());
            getFacade().create(categoryItem);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
    }

    public CategoryItemFacade getFacade() {
        return ejbFacade;
    }

    public CategoryItem getCurrent() {
        if (current == null) {
            current = new CategoryItem();
        }
        return current;
    }

    public void setCurrent(CategoryItem current) {
        this.current = current;
    }

    public void delete() {
        if (current != null) {
            current.setRetired(true);
            current.setRetiredAt(new Date());
            current.setRetirer(sessionController.getLoggedUser());
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
        getItems();
        current = null;
        getCurrent();
    }

    public List<CategoryItem> getItems() {
        if (items == null) {
            String j;
            j = (("select a " + " from CategoryItem a ") + " where a.retired=false ") + " order by a.name";
            items = getFacade().findByJpql(j);
        }
        return items;
    }

    public List<CategoryItem> fillCategoryItems(Category cat) {
        String j;
        j = ((("select a " + " from CategoryItem a ") + " where a.retired=false") + " and a.category=:cat ") + " order by a.name";
        Map m = new HashMap();
        m.put("cat", cat);
        items = getFacade().findByJpql(j, m);
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class CategoryItemConverter {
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
