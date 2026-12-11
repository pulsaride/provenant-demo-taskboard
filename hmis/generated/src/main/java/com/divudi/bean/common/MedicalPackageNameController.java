package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Item;
import com.divudi.core.entity.MedicalPackage;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.MedicalPackageFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class MedicalPackageNameController implements Serializable {

    public MedicalPackageNameController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private MedicalPackageFacade ejbFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Inject
    SessionController sessionController;

    private MedicalPackage current;

    private List<MedicalPackage> items = null;

    private List<Item> itemList = null;

    public List<MedicalPackage> completePack(String query) {
        List<MedicalPackage> suggestions;
        String sql;
        if (query == null) {
            suggestions = new ArrayList<>();
        } else {
            sql = ((((("select p from MedicalPackage p where p.retired=false" + " and (p.inactive=false or p.inactive is null)") + "and ((p.name) like '%") + query.toUpperCase()) + "%'or  (p.code) like '%") + query.toUpperCase()) + "%' ) order by p.name";
            suggestions = getFacade().findByJpql(sql);
        }
        return suggestions;
    }

    public void prepareAdd() {
        current = new MedicalPackage();
    }

    public MedicalPackageFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(MedicalPackageFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public MedicalPackage getCurrent() {
        if (current == null) {
            current = new MedicalPackage();
        }
        return current;
    }

    public void setCurrent(MedicalPackage current) {
        this.current = current;
    }

    private MedicalPackageFacade getFacade() {
        return ejbFacade;
    }

    public List<MedicalPackage> getItems() {
        String temSql;
        temSql = "SELECT i FROM MedicalPackage i where i.retired=false order by i.name";
        items = getFacade().findByJpql(temSql);
        if (items == null) {
            items = new ArrayList<>();
        }
        return items;
    }

    public List<MedicalPackage> getWithoutInactiveItems() {
        String temSql;
        temSql = ("SELECT i FROM MedicalPackage i where i.retired=false " + " and (i.inactive=false or i.inactive is null) ") + " order by i.name";
        items = getFacade().findByJpql(temSql);
        if (items == null) {
            items = new ArrayList<>();
        }
        return items;
    }

    private void recreateModel() {
        itemList = null;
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

    public void setItems(List<MedicalPackage> items) {
        this.items = items;
    }

    public ItemFacade getItemFacade() {
        return itemFacade;
    }

    public void setItemFacade(ItemFacade itemFacade) {
        this.itemFacade = itemFacade;
    }

    public List<Item> getItemList() {
        if (itemList == null) {
            itemList = new ArrayList<>();
        }
        return itemList;
    }

    public void setItemList(List<Item> itemList) {
        this.itemList = itemList;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class MedicalPackageNameControllerConverter {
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
