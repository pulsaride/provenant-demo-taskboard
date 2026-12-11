package com.divudi.adapters.out.legacy.bean.store;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.pharmacy.AssetCategory;
import com.divudi.core.entity.pharmacy.StoreItemCategory;
import com.divudi.adapters.out.legacy.core.facade.AssetCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.StoreItemCategoryFacade;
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
public class StoreItemCategoryController implements Serializable {

    public StoreItemCategoryController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private StoreItemCategoryFacade ejbFacade;

    @Autowired
    @Lazy
    AssetCategoryFacade assetCategoryFacade;

    private StoreItemCategory current;

    private List<StoreItemCategory> items = null;

    public List<StoreItemCategory> completeCategory(String qry) {
        List<StoreItemCategory> a = null;
        Map m = new HashMap();
        m.put("n", ("%" + qry) + "%");
        String sql = "select c from StoreItemCategory c where " + " c.retired=false and ((c.name) like :n) order by c.name";
        a = getFacade().findByJpql(sql, m, 20);
        if (a == null) {
            a = new ArrayList<>();
        }
        return a;
    }

    public List<AssetCategory> completeAssetCategory(String qry) {
        List<AssetCategory> a = null;
        Map m = new HashMap();
        m.put("n", ("%" + qry) + "%");
        String sql = "select c from AssetCategory c where " + " c.retired=false and ((c.name) like :n) order by c.name";
        a = getAssetCategoryFacade().findByJpql(sql, m, 20);
        if (a == null) {
            a = new ArrayList<>();
        }
        return a;
    }

    public void prepareAdd() {
        current = new StoreItemCategory();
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

    public StoreItemCategoryFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(StoreItemCategoryFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public StoreItemCategory getCurrent() {
        if (current == null) {
            current = new StoreItemCategory();
        }
        return current;
    }

    public AssetCategoryFacade getAssetCategoryFacade() {
        return assetCategoryFacade;
    }

    public void setAssetCategoryFacade(AssetCategoryFacade assetCategoryFacade) {
        this.assetCategoryFacade = assetCategoryFacade;
    }

    public void setCurrent(StoreItemCategory current) {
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

    private StoreItemCategoryFacade getFacade() {
        return ejbFacade;
    }

    public List<StoreItemCategory> getItems() {
        if (items == null) {
            String j;
            j = "select c from StoreItemCategory c where c.retired=false order by c.name";
            items = getFacade().findByJpql(j);
        }
        return items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class StoreItemCategoryControllerConverter {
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
