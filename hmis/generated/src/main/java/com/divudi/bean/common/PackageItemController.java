package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PackageFee;
import com.divudi.core.entity.PackageItem;
import com.divudi.core.entity.Packege;
import com.divudi.core.entity.Service;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PackageFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.PackageItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PackegeFacade;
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
public class PackageItemController implements Serializable {

    public PackageItemController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private PackageItemFacade ejbFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private PackegeFacade packegeFacade;

    @Autowired
    @Lazy
    private PackageFeeFacade packageFeeFacade;

    @Autowired
    @Lazy
    PackageItemFacade packageItemFacade;

    @Inject
    SessionController sessionController;

    private PackageItem current;

    private List<PackageItem> items = null;

    private List<PackageFee> charges;

    Packege currentPackege;

    private Item currentItem;

    private PackageFee currentFee;

    private Double total = 0.0;

    private List<Item> filteredItems;

    List<Item> serviceItems;

    private Institution institution;

    private Department department;

    private boolean canRemovePackageItemfromPackage;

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

    public String navigateToPackageItemList() {
        return "/admin/pricing/package_item?faces-redirect=true";
    }

    public void updateFee() {
        if (getCurrentPackege() == null) {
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
        for (PackageFee f : getCharges()) {
            f.setItem(getCurrent().getItem());
            if (f.getId() == null || f.getId() == 0) {
                f.setCreatedAt(new Date());
                f.setCreater(getSessionController().getLoggedUser());
                getPackageFeeFacade().create(f);
            } else {
                getPackageFeeFacade().edit(f);
            }
        }
    }

    public Packege getCurrentPackege() {
        return currentPackege;
    }

    public void setCurrentPackege(Packege currentPackege) {
        this.currentPackege = currentPackege;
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
                getPackageFeeFacade().edit(getCurrentFee()); // Flag as retired, so that will never appearing when calling from database
                getCharges().remove(getCurrentFee());
            }
            calculateTotalFee();
            setCurrent(getCurrent());
        } catch (Exception e) {
            //////// // System.out.println(e.getMessage());
        }
    }

    public void addToPackage() {
        System.out.println("addToPackage");
        System.out.println("getCurrentPackege() = " + getCurrentPackege());
        if (getCurrentPackege() == null) {
            JsfUtil.addErrorMessage("Please select a package");
            return;
        }
        System.out.println("getCurrent() = " + getCurrent());
        if (getCurrent() == null) {
            JsfUtil.addErrorMessage("Please select an item");
            return;
        }
        System.out.println("getCurrent().getItem() = " + getCurrent().getItem());
        if (getCurrent().getItem() == null) {
            JsfUtil.addErrorMessage("Please select an item");
            return;
        }
        PackageItem pi = current;
        pi.setPackege(getCurrentPackege());
        if(pi.getId() != null){
            packageItemFacade.edit(pi);
        }else{
            pi.setCreatedAt(new Date());
            pi.setCreater(sessionController.getLoggedUser());
            packageItemFacade.create(pi);
        }
        JsfUtil.addSuccessMessage("Added");
        recreateModel();
    }

    public void EditPackageItem() {
        if (getCurrentPackege() == null) {
            JsfUtil.addErrorMessage("Please select a package");
            return;
        }
        if (getCurrent() == null) {
            JsfUtil.addErrorMessage("Please select an item");
            return;
        }else{
            getCurrent().getItem().setCanRemoveItemfromPackage(canRemovePackageItemfromPackage);
        }
        if(getCurrent().getId()==null){
            packageItemFacade.create(getCurrent());
        }else{
            packageItemFacade.edit(getCurrent());
        }

        recreateModel();
        getItems();

        JsfUtil.addSuccessMessage("Updated");
    }

    public void removeFromPackage() {
        if (getCurrentPackege() == null) {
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
        getItems();
    }

    public void prepareAdd() {
        current = new PackageItem();
    }

    public PackageItemFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(PackageItemFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public PackageItem getCurrent() {
        if (current == null) {
            current = new PackageItem();
            total = 0.0;
            currentFee = null;
        }
        return current;
    }

    public void setCurrent(PackageItem current) {
        this.current = current;
    }

    private PackageItemFacade getFacade() {
        return ejbFacade;
    }

    public void prepareToAddNew() {
        current = new PackageItem();
    }

    public void clearValus() {
        canRemovePackageItemfromPackage = false;
    }

    public List<PackageItem> getItems() {
        String temSql;
        if (getCurrentPackege() != null) {
            temSql = "SELECT i FROM PackageItem i where i.retired=false and i.packege.id = " + getCurrentPackege().getId();
            items = getFacade().findByJpql(temSql);
        } else {
            items = null;
        }
        if (items == null) {
            items = new ArrayList<PackageItem>();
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

    public void setItems(List<PackageItem> items) {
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

    public PackegeFacade getPackegeFacade() {
        return packegeFacade;
    }

    public void setPackegeFacade(PackegeFacade packegeFacade) {
        this.packegeFacade = packegeFacade;
    }

    public PackageFee getCurrentFee() {
        if (currentFee == null) {
            currentFee = new PackageFee();
        }
        return currentFee;
    }

    public void addToFeeList() {
//        getCharges().add(getCurrentFee());

        if (getCurrentFee() != null) {
            getCurrentFee().setPackege(getCurrentPackege());
            getCurrentFee().setItem(getCurrent().getItem());
        }
        if (getCurrentFee().getId() == null || getCurrentFee().getId() == 0) {
            getCurrentFee().setCreatedAt(new Date());
            getCurrentFee().setCreater(getSessionController().getLoggedUser());
            getPackageFeeFacade().create(getCurrentFee());
        } else {
            getPackageFeeFacade().edit(getCurrentFee());
        }
        calculateTotalFee();
        currentFee = new PackageFee();
    }

    public void calculateTotalFee() {
        total = 0.0;
        for (PackageFee f : getCharges()) {
            total += f.getFee();
        }
        //getCurrent().setTotal(total);
        getCurrent().getItem().setTotal(total);
    }

    public void setCurrentFee(PackageFee currentFee) {
        this.currentFee = currentFee;
    }

    public List<PackageFee> getCharges() {
        if ((getCurrent() != null) && (getCurrent().getId() != null)) {
            String temp = (("SELECT  p from PackageFee p where p.retired=false and p.item.id=" + getCurrent().getItem().getId()) + "and p.packege.id=") + getCurrentPackege().getId();
            charges = getPackageFeeFacade().findByJpql(temp);
        }
        if (charges == null) {
            charges = new ArrayList<PackageFee>();
        }
        return charges;
    }

    public void setCharges(List<PackageFee> charges) {
        this.charges = charges;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public PackageFeeFacade getPackageFeeFacade() {
        return packageFeeFacade;
    }

    public void setPackageFeeFacade(PackageFeeFacade packageFeeFacade) {
        this.packageFeeFacade = packageFeeFacade;
    }

    public List<Item> getFilteredItems() {
        return filteredItems;
    }

    public void setFilteredItems(List<Item> filteredItems) {
        this.filteredItems = filteredItems;
    }

    public boolean isCanRemovePackageItemfromPackage() {
        return canRemovePackageItemfromPackage;
    }

    public void setCanRemovePackageItemfromPackage(boolean canRemovePackageItemfromPackage) {
        this.canRemovePackageItemfromPackage = canRemovePackageItemfromPackage;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PackageItemControllerConverter {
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
