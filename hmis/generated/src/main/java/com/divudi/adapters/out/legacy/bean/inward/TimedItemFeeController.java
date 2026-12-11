package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.inward.TimedItemDurationUnit;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.inward.TimedItem;
import com.divudi.core.entity.inward.TimedItemFee;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.TimedItemFacade;
import com.divudi.adapters.out.legacy.core.facade.TimedItemFeeFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.domain.service.inward.TimedItemFeeRuleException;
import com.divudi.adapters.out.legacy.service.inward.TimedItemFeeRules;
import jakarta.inject.Inject;
import jakarta.inject.Named;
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
public class TimedItemFeeController implements Serializable {

    public TimedItemFeeController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private TimedItemFacade ejbFacade;

    @Autowired
    @Lazy
    private TimedItemFeeFacade itemFeeFacade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private TimedItemFeeRules timedItemFeeRules;

    private List<TimedItemFee> fees;

    private TimedItem currentIx;

    private TimedItemFee currentFee;

    private TimedItemFee removingTimedItemFee;

    public List<Department> getInstitutionDepatrments() {
        List<Department> d;
        if (getCurrentFee().getInstitution() == null) {
            return new ArrayList<Department>();
        } else {
            String sql = "Select d From Department d where d.retired=false and d.institution=:ins";
            HashMap hm = new HashMap();
            hm.put("ins", getCurrentFee().getInstitution());
            d = getDepartmentFacade().findByJpql(sql, hm);
        }
        return d;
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
        boolean isNew = currentFee.getId() == null || currentFee.getId() == 0;
        try {
            currentFee.setSortOrder(timedItemFeeRules.applyToFee(currentFee, getCharges()));
        } catch (TimedItemFeeRuleException e) {
            JsfUtil.addErrorMessage(e.getMessage());
            return;
        }
        if (isNew) {
            currentFee.setCreatedAt(new Date());
            currentFee.setCreater(getSessionController().getLoggedUser());
            getTimedItemFeeFacade().create(currentFee);
            JsfUtil.addSuccessMessage("Fee Added");
        } else {
            getTimedItemFeeFacade().edit(currentFee);
            JsfUtil.addSuccessMessage("Fee Saved");
        }
        currentIx.setTotal(calTot());

        getEjbFacade().edit(currentIx);
        setCharges(null);
        currentFee = null;
    }

    private double calTot() {
        double tot = 0.0;

        for (TimedItemFee i : getCharges()) {
            tot += i.getFee();
        }
        return tot;
    }

    public TimedItemFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(TimedItemFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public TimedItem getCurrentIx() {
        return currentIx;
    }

    public void setCurrentIx(TimedItem ix) {
        this.currentIx = ix;
    }

    public void updateFee(TimedItemFee tif) {
        if (currentIx == null) {
            JsfUtil.addErrorMessage("Please select a Time Item");
            return;
        }
        if (tif.getName() == null) {
            JsfUtil.addErrorMessage("Please Enter Fee Name.");
            return;
        }
        // Same rules as saveCharge(), from the same place. The duration guard matters
        // more here: the row's Duration input is disabled while the row is a One Time
        // Fee, and a disabled input submits nothing — so switching a row to a
        // time-based unit could otherwise save a duration of 0, which prices every
        // block at zero. The slot-order guard closes the matching hole: editing a row's
        // Slot Order to one already in use makes the billing tier order ambiguous.
        try {
            timedItemFeeRules.validateDuration(tif.getDurationUnit(), tif.getDurationHours());
            timedItemFeeRules.validateSlotOrder(tif.getSortOrder(), getCharges(), tif.getId());
        } catch (TimedItemFeeRuleException e) {
            JsfUtil.addErrorMessage(e.getMessage());
            return;
        }
        tif.setEditedAt(new Date());
        tif.setCreater(getSessionController().getLoggedUser());
        getTimedItemFeeFacade().edit(tif);
        JsfUtil.addSuccessMessage("Fee Updated");
        currentIx.setTotal(calTot());
        getEjbFacade().edit(currentIx);
        JsfUtil.addSuccessMessage("Time Item Updated");
    }

    public void removeFee() {
        if (currentIx == null) {
            JsfUtil.addErrorMessage("Please select a investigation");
            return;
        }
        if (getRemovedTimedItemFee() == null) {
            JsfUtil.addErrorMessage("Please select one to remove");
            return;
        }

        if (getRemovedTimedItemFee().getId() == null || getRemovedTimedItemFee().getId() == 0) {
            JsfUtil.addErrorMessage("Nothing to remove");
            return;
        } else {
            getRemovedTimedItemFee().setRetired(true);
            getRemovedTimedItemFee().setRetirer(getSessionController().getLoggedUser());
            getRemovedTimedItemFee().setRetiredAt(new Date());
            getTimedItemFeeFacade().edit(getRemovedTimedItemFee()); // Flag as retired, so that will never appearing when calling from database
            fillCharges();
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

    private TimedItemFacade getFacade() {
        return ejbFacade;
    }

    public void fillCharges() {
        fees = new ArrayList<>();
        if ((currentIx != null) && (currentIx.getId() != null)) {
            HashMap hm = new HashMap();
            hm.put("it", getCurrentIx());
            fees = getTimedItemFeeFacade().findByJpql("select c from TimedItemFee c where c.retired = false and c.item=:it", hm);
        }
    }

    public List<TimedItemFee> getCharges() {
//        if (currentIx != null && currentIx.getId() != null) {
//            HashMap hm = new HashMap();
//            hm.put("it", getCurrentIx());
//            setCharges(getTimedItemFeeFacade().findByJpql("select c from TimedItemFee c where c.retired = false and c.item=:it", hm));
//        } else {
//            setCharges(new ArrayList<TimedItemFee>());
//        }
        if (fees == null) {
            fillCharges();
        }
        return fees;
    }

    public void setCharges(List<TimedItemFee> charges) {
        this.fees = charges;
    }

    public TimedItemFee getCurrentFee() {
        if (currentFee == null) {
            currentFee = new TimedItemFee();
            currentFee.setBooleanValue(true);
            currentFee.setDurationUnit(TimedItemDurationUnit.HOUR);
        }
        return currentFee;
    }

    public TimedItemDurationUnit[] getDurationUnits() {
        return TimedItemDurationUnit.values();
    }

    public void setCurrentFee(TimedItemFee currentFee) {
        this.currentFee = currentFee;
    }

    public TimedItemFeeFacade getTimedItemFeeFacade() {
        return itemFeeFacade;
    }

    public void setTimedItemFeeFacade(TimedItemFeeFacade itemFeeFacade) {
        this.itemFeeFacade = itemFeeFacade;
    }

    public TimedItemFee getRemovedTimedItemFee() {
        return removingTimedItemFee;
    }

    public void setRemovedTimedItemFee(TimedItemFee removedTimedItemFee) {
        this.removingTimedItemFee = removedTimedItemFee;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public TimedItemFeeFacade getItemFeeFacade() {
        return itemFeeFacade;
    }

    public void setItemFeeFacade(TimedItemFeeFacade itemFeeFacade) {
        this.itemFeeFacade = itemFeeFacade;
    }

    public List<TimedItemFee> getFees() {
        return fees;
    }

    public void setFees(List<TimedItemFee> fees) {
        this.fees = fees;
    }

    public TimedItemFee getRemovingTimedItemFee() {
        return removingTimedItemFee;
    }

    public void setRemovingTimedItemFee(TimedItemFee removingTimedItemFee) {
        this.removingTimedItemFee = removingTimedItemFee;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class TimedItemFeeConverter {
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
