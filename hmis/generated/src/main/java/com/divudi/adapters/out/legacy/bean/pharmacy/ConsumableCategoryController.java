package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.pharmacy.ConsumableCategory;
import com.divudi.adapters.out.legacy.core.facade.ConsumableCategoryFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.core.util.JsfUtil.PersistAction;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named(value = "consumableCategoryController")
@SessionScope
public class ConsumableCategoryController implements Serializable {

    public ConsumableCategoryController() {
    }

    @Autowired
    @Lazy
    private ConsumableCategoryFacade ejbFacade;

    private List<ConsumableCategory> items = null;

    private ConsumableCategory selected;

    public ConsumableCategory getSelected() {
        return selected;
    }

    public void setSelected(ConsumableCategory selected) {
        this.selected = selected;
    }

    protected void setEmbeddableKeys() {
    }

    protected void initializeEmbeddableKey() {
    }

    public ConsumableCategoryFacade getFacade() {
        return ejbFacade;
    }

    public ConsumableCategory prepareCreate() {
        selected = new ConsumableCategory();
        initializeEmbeddableKey();
        return selected;
    }

    // TODO(body: retention_calls_stubbed_member:persist)
    public void create() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for create — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:persist)
    public void update() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for update — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:persist)
    public void destroy() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for destroy — see lower::lir's module docs");
    }

    public List<ConsumableCategory> getItems() {
        if (items == null) {
            items = getFacade().findAll();
        }
        return items;
    }

    // TODO(body: ejb_exception_catch_not_carried)
    private void persist(PersistAction persistAction, String successMessage) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for persist — see lower::lir's module docs");
    }

    public ConsumableCategory getConsumableCategory(java.lang.Long id) {
        return getFacade().find(id);
    }

    public List<ConsumableCategory> getItemsAvailableSelectMany() {
        return getFacade().findAll();
    }

    public List<ConsumableCategory> getItemsAvailableSelectOne() {
        return getFacade().findAll();
    }

    private boolean errorCheck() {
        if (getSelected() != null) {
            if (getSelected().getCode() == null || getSelected().getCode().isEmpty()) {
                return false;
            } else {
                String sql;
                Map m = new HashMap();

                sql = " select c from ConsumableCategory c where "
                        + " c.retired=false "
                        + " and c.code=:code ";

                m.put("code", getSelected().getCode());
                List<ConsumableCategory> list = getFacade().findByJpql(sql, m);
                if (list.size() > 0) {
                    JsfUtil.addErrorMessage("Category Code " + getSelected().getCode() + " is alredy exsist.");
                    getSelected().setCode("");
                    return true;
                } else {
                    return false;
                }
            }
        }

        return false;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ConsumableCategoryControllerConverter {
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
