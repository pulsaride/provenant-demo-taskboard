package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.hr.LeaveType;
import com.divudi.core.entity.hr.Grade;
import com.divudi.core.entity.hr.StaffLeave;
import com.divudi.adapters.out.legacy.core.facade.StaffLeaveFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.HumanResourceBean;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
@Named
@SessionScope
public class StaffLeaveController implements Serializable {

    public StaffLeaveController() {
    }

    private StaffLeave current;

    List<StaffLeave> staffLeaves;

    @Autowired
    @Lazy
    private StaffLeaveFacade staffLeaveFacade;

    public void createLeave() {
        staffLeaves = getHumanResourceBean().getStaffLeave(getCurrent().getStaff(), CommonFunctions.getFirstDayOfYear(new Date()), CommonFunctions.getLastDayOfYear(new Date()));
    }

    public LeaveType[] getLeaveType() {
        return LeaveType.values();
    }

    private boolean errorCheck() {
        if (getCurrent().getLeaveType() == null) {
            JsfUtil.addErrorMessage("Please select Leave Type");
            return true;
        }
        return false;
    }

    public void save() {
        if (errorCheck()) {
            return;
        }

        getStaffLeaveFacade().create(getCurrent());
        current = null;
        JsfUtil.addSuccessMessage("Staff Leave Added");
    }

    public void clear() {
        current = null;
    }

    public StaffLeave getCurrent() {
        if (current == null) {
            current = new StaffLeave();
        }
        return current;
    }

    public void setCurrent(StaffLeave current) {
        this.current = current;
    }

    public StaffLeaveFacade getStaffLeaveFacade() {
        return staffLeaveFacade;
    }

    public void setStaffLeaveFacade(StaffLeaveFacade staffLeaveFacade) {
        this.staffLeaveFacade = staffLeaveFacade;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public HumanResourceBean getHumanResourceBean() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getHumanResourceBean — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void setHumanResourceBean(HumanResourceBean humanResourceBean) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setHumanResourceBean — see lower::lir's module docs");
    }

    public List<StaffLeave> getStaffLeaves() {
        return staffLeaves;
    }

    public void setStaffLeaves(List<StaffLeave> staffLeaves) {
        this.staffLeaves = staffLeaves;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class LeaveConverter {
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
