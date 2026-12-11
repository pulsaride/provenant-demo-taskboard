package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Item;
import com.divudi.core.entity.lab.ItemForItem;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemForItemFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class ItemForItemController implements Serializable {

    public ItemForItemController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private ItemForItemFacade ejbFacade;

    @Autowired
    @Lazy
    ItemFacade itemFacade;

    private ItemForItem current;

    Item parentItem;

    Item childItem;

    private List<ItemForItem> items = null;

    PatientInvestigation patientIx;

    public PatientInvestigation getPatientIx() {
        return patientIx;
    }

    public void setPatientIx(PatientInvestigation patientIx) {
        this.patientIx = patientIx;
        setParentItem(patientIx.getInvestigation());
    }

    public Item getChildItem() {
        return childItem;
    }

    public void setChildItem(Item childItem) {
        this.childItem = childItem;
    }

    public Item getParentItem() {
        return parentItem;
    }

    public void setParentItem(Item parentItem) {
        this.parentItem = parentItem;
    }

    public void prepareAdd() {
        current = new ItemForItem();
    }

    private void recreateModel() {
        items = null;
    }

    public List<Item> getItemsForParentItem(Item i) {
        String jpql;
        Map params = new HashMap();
        params.put("it", i);
        jpql = "select c.childItem from ItemForItem c where c.retired=false and c.parentItem=:it order by c.childItem.name ";
        List<Item> cis = getItemFacade().findByJpql(jpql, params);
        if (cis == null) {
            cis = new ArrayList<>();
        }
        return cis;
    }

    public void addItem() {
        if (parentItem == null || childItem == null) {
            JsfUtil.addErrorMessage("Please select");
            return;
        }
        ItemForItem temIi = new ItemForItem();
        temIi.setParentItem(parentItem);
        temIi.setChildItem(childItem);
        temIi.setCreatedAt(Calendar.getInstance().getTime());
        temIi.setCreater(getSessionController().getLoggedUser());
        getFacade().create(temIi);
        setChildItem(null);
    }

    public ItemForItem addItemForItem(Item parentItemToAdd, Item childItemToAdd) {
        if (parentItemToAdd == null || childItemToAdd == null) {
            JsfUtil.addErrorMessage("Please select");
            return null;
        }
        ItemForItem addingIi = new ItemForItem();
        addingIi.setParentItem(parentItemToAdd);
        addingIi.setChildItem(childItemToAdd);
        addingIi.setCreatedAt(Calendar.getInstance().getTime());
        addingIi.setCreater(getSessionController().getLoggedUser());
        getFacade().create(addingIi);
        return addingIi;
    }

    public ItemForItem findItemForItem(Item parentItemToAdd, Item childItemToAdd) {
        if ((parentItemToAdd == null) || (childItemToAdd == null)) {
            JsfUtil.addErrorMessage("Please select");
            return null;
        }
        ItemForItem addingIi = null;
        String jpql = ((("select ii " + " from ItemForItem ii ") + " where ii.retired=:ret ") + " and ii.parentItem=:pi ") + " and ii.childItem=:ci ";
        Map params = new HashMap();
        params.put("ret", false);
        params.put("pi", parentItemToAdd);
        params.put("ci", childItemToAdd);
        addingIi = getFacade().findFirstByJpql(jpql, params);
        return addingIi;
    }

    public void removeItem() {
        if (current == null) {
            JsfUtil.addErrorMessage("Please select one to remove");
            return;
        }
        current.setRetired(true);
        current.setRetiredAt(new Date());
        current.setRetirer(getSessionController().getLoggedUser());
        getFacade().edit(current);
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

    public void save(ItemForItem saving) {
        if (saving != null && getCurrent().getId() > 0) {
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

    public ItemForItemFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ItemForItemFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public ItemForItem getCurrent() {
        return current;
    }

    public void setCurrent(ItemForItem current) {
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

    private ItemForItemFacade getFacade() {
        return ejbFacade;
    }

    public List<ItemForItem> getItems() {
        if ((getParentItem() != null) && (getParentItem().getId() != null)) {
            items = getFacade().findByJpql(("select c from ItemForItem c where c.retired=false and c.parentItem.id = " + getParentItem().getId()) + " ");
        }
        if (items == null) {
            items = new ArrayList<ItemForItem>();
        }
        return items;
    }

    public List<ItemForItem> findItemsForParent(Item parentItem) {
        if (parentItem == null) {
            JsfUtil.addErrorMessage("Please select a parent item.");
            return Collections.emptyList();
        }
        String jpql = "SELECT ii FROM ItemForItem ii WHERE ii.retired = :ret AND ii.parentItem = :pi";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("pi", parentItem);
        List<ItemForItem> childItems = getFacade().findByJpql(jpql, params);
        return childItems;
    }

    public ItemFacade getItemFacade() {
        return itemFacade;
    }

    public void setItemFacade(ItemFacade itemFacade) {
        this.itemFacade = itemFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ItemForItemControllerConverter {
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
