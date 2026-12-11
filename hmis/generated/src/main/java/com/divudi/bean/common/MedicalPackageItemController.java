package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Item;
import com.divudi.core.entity.MedicalPackage;
import com.divudi.core.entity.MedicalPackageFee;
import com.divudi.core.entity.MedicalPackageItem;
import com.divudi.core.entity.Service;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.MedicalPackageFacade;
import com.divudi.adapters.out.legacy.core.facade.MedicalPackageFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.MedicalPackageItemFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class MedicalPackageItemController implements Serializable {

    public MedicalPackageItemController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private MedicalPackageItemFacade ejbFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private MedicalPackageFacade packegeFacade;

    @Autowired
    @Lazy
    private MedicalPackageFeeFacade packageFeeFacade;

    @Inject
    SessionController sessionController;

    private MedicalPackageItem current;

    private List<MedicalPackageItem> items = null;

    private List<MedicalPackageFee> charges;

    MedicalPackage currentMedicalPackage;

    private Item currentItem;

    private MedicalPackageFee currentFee;

    private Double total = 0.0;

    private List<Item> filteredItems;

    List<Item> serviceItems;

    public List<Item> getServiceItems() {
        if (serviceItems == null) {
            String temSql;
            HashMap h = new HashMap();
            temSql = "SELECT i FROM Item i where (type(i)=:t1 or type(i)=:t2 ) and i.retired=false order by i.department.name";
            h.put("t1", Investigation.class);
            h.put("t2", Service.class);
            serviceItems = getItemFacade().findByJpql(temSql, h, TemporalType.TIME);

        }

        return serviceItems;
    }

    public void updateFee() {
        if (getCurrentMedicalPackage() == null) {
            JsfUtil.addErrorMessage("Please select a package");
            return;
        }
        if (getCurrentItem() == null) {
            JsfUtil.addErrorMessage("Please select an item");
            return;
        }

        getFacade().edit(getCurrent());
        JsfUtil.addSuccessMessage("savedFeeSuccessfully");
        saveCharge();
        //recreateModel();
        getItems();
    }

    public void saveCharge() {
        for (MedicalPackageFee f : getCharges()) {
            f.setItem(getCurrent().getItem());
            if (f.getId() == null || f.getId() == 0) {
                f.setCreatedAt(new Date());
                f.setCreater(getSessionController().getLoggedUser());
                getMedicalPackageFeeFacade().create(f);
            } else {
                getMedicalPackageFeeFacade().edit(f);
            }
        }
    }

    public MedicalPackage getCurrentMedicalPackage() {
        return currentMedicalPackage;
    }

    public void setCurrentMedicalPackage(MedicalPackage currentMedicalPackage) {
        this.currentMedicalPackage = currentMedicalPackage;
    }

    public void removeFee() {
        try {

            if (getCurrentFee().getId() == null || getCurrentFee().getId() == 0) {
                getCharges().remove(getCurrentFee());
            } else {
                //Hear, it has an id. so previous saved one. If we removed from the list, then it is still there in the
                //databse. Next time when it is called from the database, it will appear. So take it from the database
                //and mark them as retired
                getCurrentFee().getId();
                getCurrentFee().setRetired(true);
                getCurrentFee().setRetirer(getSessionController().getLoggedUser());
                getCurrentFee().setRetiredAt(new Date());
                getMedicalPackageFeeFacade().edit(getCurrentFee()); // Flag as retired, so that will never appearing when calling from database
                getCharges().remove(getCurrentFee());
            }
            calculateTotalFee();
            setCurrent(getCurrent());
        } catch (Exception e) {
            //////// // System.out.println(e.getMessage());
        }
    }

    private boolean checkPackageItem() {
        for (MedicalPackageItem i : getItems()) {
            //////// // System.out.println("a : " + i.getItem().getId());
            //////// // System.out.println("b : " + getCurrentItem().getId());
            if (i.getItem().getId() == getCurrentItem().getId()) {
                //////// // System.out.println("c : " + i.getItem().getId());
                //////// // System.out.println("d : " + getCurrentItem().getId());
                return true;
            }
        }

        return false;
    }

    public void addToPackage() {
        if (getCurrentMedicalPackage() == null) {
            JsfUtil.addErrorMessage("Please select a package");
            return;
        }
        if (getCurrentItem() == null) {
            JsfUtil.addErrorMessage("Please select an item");
            return;
        }

        if (checkPackageItem()) {
            JsfUtil.addErrorMessage("Please item already exist in this package");
            return;
        }

        MedicalPackageItem pi = new MedicalPackageItem();

        pi.setPackege(getCurrentMedicalPackage());
        pi.setItem(getCurrentItem());
        pi.setCreatedAt(new Date());
        pi.setCreater(sessionController.getLoggedUser());
        getFacade().create(pi);
        JsfUtil.addSuccessMessage("Added");
        recreateModel();
    }

    public void removeFromPackage() {
        if (getCurrentMedicalPackage() == null) {
            JsfUtil.addErrorMessage("Please select a package");
            return;
        }
        if (getCurrent() == null) {
            JsfUtil.addErrorMessage("Please select an item");
            return;
        }

        getCurrent().setRetired(true);
        getCurrent().setRetirer(getSessionController().getLoggedUser());
        getCurrent().setRetiredAt(new Date());
        getFacade().edit(getCurrent());
        JsfUtil.addSuccessMessage("Item Removed");
        recreateModel();
    }

    public void prepareAdd() {
        current = new MedicalPackageItem();
    }

    public MedicalPackageItemFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(MedicalPackageItemFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public MedicalPackageItem getCurrent() {
        if (current == null) {
            current = new MedicalPackageItem();
            total = 0.0;
            currentFee = null;
        }
        return current;
    }

    public void setCurrent(MedicalPackageItem current) {
        this.current = current;
    }

    private MedicalPackageItemFacade getFacade() {
        return ejbFacade;
    }

    public List<MedicalPackageItem> getItems() {
        String temSql;
        if (getCurrentMedicalPackage() != null) {
            temSql = "SELECT i FROM MedicalPackageItem i where i.retired=false and i.packege.id = " + getCurrentMedicalPackage().getId();
            items = getFacade().findByJpql(temSql);
        } else {
            items = null;
        }
        if (items == null) {
            items = new ArrayList<>();
        }
        return items;
    }

    private void recreateModel() {
        total = 0.0;
        items = null;
        currentItem = null;
        currentFee = null;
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

    public void setItems(List<MedicalPackageItem> items) {
        this.items = items;
    }

    public ItemFacade getItemFacade() {
        return itemFacade;
    }

    public void setItemFacade(ItemFacade itemFacade) {
        this.itemFacade = itemFacade;
    }

    public Item getCurrentItem() {
        return currentItem;
    }

    public void setCurrentItem(Item currentItem) {
        this.currentItem = currentItem;
    }

    public MedicalPackageFacade getMedicalPackageFacade() {
        return packegeFacade;
    }

    public void setMedicalPackageFacade(MedicalPackageFacade packegeFacade) {
        this.packegeFacade = packegeFacade;
    }

    public MedicalPackageFee getCurrentFee() {
        if (currentFee == null) {
            currentFee = new MedicalPackageFee();
        }
        return currentFee;
    }

    public void addToFeeList() {
//        getCharges().add(getCurrentFee());

        if (getCurrentFee() != null) {
            getCurrentFee().setPackege(getCurrentMedicalPackage());
            getCurrentFee().setItem(getCurrent().getItem());
        }
        if (getCurrentFee().getId() == null || getCurrentFee().getId() == 0) {
            getCurrentFee().setCreatedAt(new Date());
            getCurrentFee().setCreater(getSessionController().getLoggedUser());
            getMedicalPackageFeeFacade().create(getCurrentFee());
        } else {
            getMedicalPackageFeeFacade().edit(getCurrentFee());
        }
        calculateTotalFee();
        currentFee = new MedicalPackageFee();
    }

    public void calculateTotalFee() {
        total = 0.0;
        for (MedicalPackageFee f : getCharges()) {
            total += f.getFee();
        }
        //getCurrent().setTotal(total);
        getCurrent().getItem().setTotal(total);
    }

    public void setCurrentFee(MedicalPackageFee currentFee) {
        this.currentFee = currentFee;
    }

    public List<MedicalPackageFee> getCharges() {
        if ((getCurrent() != null) && (getCurrent().getId() != null)) {
            String temp = (("SELECT  p from MedicalPackageFee p where p.retired=false and p.item.id=" + getCurrent().getItem().getId()) + "and p.packege.id=") + getCurrentMedicalPackage().getId();
            charges = getMedicalPackageFeeFacade().findByJpql(temp);
        }
        if (charges == null) {
            charges = new ArrayList<>();
        }
        return charges;
    }

    public void setCharges(List<MedicalPackageFee> charges) {
        this.charges = charges;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public MedicalPackageFeeFacade getMedicalPackageFeeFacade() {
        return packageFeeFacade;
    }

    public void setMedicalPackageFeeFacade(MedicalPackageFeeFacade packageFeeFacade) {
        this.packageFeeFacade = packageFeeFacade;
    }

    public List<Item> getFilteredItems() {
        return filteredItems;
    }

    public void setFilteredItems(List<Item> filteredItems) {
        this.filteredItems = filteredItems;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class MedicalPackageItemControllerConverter {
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
