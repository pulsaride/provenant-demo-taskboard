package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Department;
import com.divudi.core.entity.Fee;
import com.divudi.core.entity.ItemFee;
import com.divudi.core.entity.Service;
import com.divudi.core.entity.Staff;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.FeeFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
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
public class ServiceFeeController implements Serializable {

    public ServiceFeeController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private ServiceFacade ejbFacade;

    @Autowired
    @Lazy
    private ItemFeeFacade itemFeeFacade;

    private List<ItemFee> fees;

    private Service currentIx;

    private ItemFee currentFee;

    private ItemFee removingItemFee;

    @Autowired
    @Lazy
    FeeFacade feeFacade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    public List<Staff> completeStaff(String query) {
        List<Staff> suggestions;
        String sql;
        if (query == null) {
            suggestions = new ArrayList<Staff>();
        } else {
            if (getCurrentFee().getSpeciality() == null) {
                sql = ((("select p from Staff p where p.retired=false and ((p.person.name) like '%" + query.toUpperCase()) + "%'or  (p.code) like '%") + query.toUpperCase()) + "%' ) order by p.person.name";
            } else {
                sql = ((((("select p from Staff p where p.speciality.id=" + getCurrentFee().getSpeciality().getId()) + " and p.retired=false and ((p.person.name) like '%") + query.toUpperCase()) + "%'or  (p.code) like '%") + query.toUpperCase()) + "%' ) order by p.person.name";
            }
            suggestions = getStaffFacade().findByJpql(sql);
        }
        return suggestions;
    }

    public List<Department> getInstitutionDepatrments() {
        List<Department> d;
        if (getCurrentFee().getInstitution() == null) {
            return new ArrayList<Department>();
        } else {
            String sql = "Select d From Department d where d.retired=false and d.institution.id=" + getCurrentFee().getInstitution().getId();
            d = getDepartmentFacade().findByJpql(sql);
        }
        return d;
    }

    public void makeAllNullForeignCharges() {
        for (Fee f : getFeeFacade().findByJpql("select f from Fee")) {
            if (f.getFfee() == 0.0) {
                f.setFfee(f.getFee());
                getFeeFacade().edit(f);
            }
        }
    }

    public List<ItemFee> getFees() {
        return fees;
    }

    public void setFees(List<ItemFee> fees) {
        this.fees = fees;
    }

    public ItemFee getRemovingItemFee() {
        return removingItemFee;
    }

    public void setRemovingItemFee(ItemFee removingItemFee) {
        this.removingItemFee = removingItemFee;
    }

    public FeeFacade getFeeFacade() {
        return feeFacade;
    }

    public void setFeeFacade(FeeFacade feeFacade) {
        this.feeFacade = feeFacade;
    }

    public void saveCharge() {
        if (currentIx == null) {
            JsfUtil.addErrorMessage("Please select a charge");
            return;
        }
        if (currentFee == null) {
            JsfUtil.addErrorMessage("Please select a charge");
            return;
        }
        currentFee.setItem(currentIx);
        if (currentFee.getId() == null || currentFee.getId() == 0) {
            currentFee.setCreatedAt(new Date());
            currentFee.setCreater(getSessionController().getLoggedUser());
            getItemFeeFacade().create(currentFee);
            JsfUtil.addSuccessMessage("Fee Added");
        } else {
            getItemFeeFacade().edit(currentFee);
            JsfUtil.addSuccessMessage("Fee Saved");
        }
        currentIx.setTotal(calTot());

        getEjbFacade().edit(currentIx);
        setCharges(null);
        currentFee = null;
    }

    private double calTot() {
        createCharges();
        double tot = 0.0;
        for (ItemFee i : getCharges()) {
            tot += i.getFee();
        }
        return tot;
    }

    public ServiceFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(ServiceFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Service getCurrentIx() {
        return currentIx;
    }

    public void setCurrentIx(Service ix) {
        this.currentIx = ix;
    }

    public void makeNullst(ItemFee itemFee) {
        itemFee.setSpeciality(null);
        itemFee.setStaff(null);
        itemFee.setFeeType(null);
        itemFeeFacade.edit(itemFee);
    }

    public void edit(ItemFee itemFee) {
        itemFee.setEditer(getSessionController().getLoggedUser());
        itemFee.setEditedAt(new Date());

        itemFeeFacade.edit(itemFee);

        itemFee.getItem().setTotal(calTot());
        ejbFacade.edit((Service) itemFee.getItem());
    }

    public void removeFee() {
        if (currentIx == null) {
            JsfUtil.addErrorMessage("Please select a investigation");
            return;
        }
        if (getRemovedItemFee() == null) {
            JsfUtil.addErrorMessage("Please select one to remove");
            return;
        }

        if (getRemovedItemFee().getId() == null || getRemovedItemFee().getId() == 0) {
            JsfUtil.addErrorMessage("Nothing to remove");
            return;
        } else {
            getRemovedItemFee().setRetired(true);
            getRemovedItemFee().setRetirer(getSessionController().getLoggedUser());
            getRemovedItemFee().setRetiredAt(new Date());
            getItemFeeFacade().edit(getRemovedItemFee()); // Flag as retired, so that will never appearing when calling from database

            currentIx.setTotal(calTot());
            getEjbFacade().edit(currentIx);

//            setCharges(null);
//            getCharges();
//            getCurrentIx().setTotal(calTot());
        }
    }

    public void delete() {
        if (currentIx != null) {
            currentIx.setRetired(true);
            currentIx.setRetiredAt(new Date());
            currentIx.setRetirer(getSessionController().getLoggedUser());
            getFacade().edit(currentIx);
            JsfUtil.addSuccessMessage("Deleted Successfully");
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }

        currentIx = null;
        setCharges(null);
    }

    private ServiceFacade getFacade() {
        return ejbFacade;
    }

    public void createCharges() {
        String sql = "select c from ItemFee c where c.retired = false and c.item.id = " + currentIx.getId();
        fees = itemFeeFacade.findByJpql(sql);
    }

    public void updateCharges() {
        //////// // System.out.println("updating service charges");
        for (ItemFee f : fees) {
            //////// // System.out.println("fe is " + f.getFee());
            if (f.getId() == null || f.getId() == 0) {
                getItemFeeFacade().create(f);
                //////// // System.out.println("fee created");
            } else {
                getItemFeeFacade().edit(f);
                //////// // System.out.println("fee saved");
            }
        }
        currentIx.setTotal(calTot());
        //////// // System.out.println("item saved. " + currentIx.getTotal());
        getEjbFacade().edit(currentIx);
    }

    public List<ItemFee> getCharges() {
        return fees;
    }

    public void setCharges(List<ItemFee> charges) {
        this.fees = charges;
    }

    public ItemFee getCurrentFee() {
        if (currentFee == null) {
            currentFee = new ItemFee();
        }
        return currentFee;
    }

    public void setCurrentFee(ItemFee currentFee) {
        this.currentFee = currentFee;
    }

    public ItemFeeFacade getItemFeeFacade() {
        return itemFeeFacade;
    }

    public void setItemFeeFacade(ItemFeeFacade itemFeeFacade) {
        this.itemFeeFacade = itemFeeFacade;
    }

    public ItemFee getRemovedItemFee() {
        return removingItemFee;
    }

    public void setRemovedItemFee(ItemFee removedItemFee) {
        this.removingItemFee = removedItemFee;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ItemFeeControllerConverter {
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
