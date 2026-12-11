package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.Staff;
import com.divudi.adapters.out.legacy.core.facade.RosterFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class StaffGroupController implements Serializable {

    public StaffGroupController() {
    }

    private Staff currentStaff;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    @Autowired
    @Lazy
    private RosterFacade rosterFacade;

    @Inject
    private SessionController sessionController;

    private boolean checkGroup() {
        String sql = ("Select s From Staff s where s.retired=false and s.staffGroup is not null " + "and s.staffGroup.roster.retired=false and s.id=") + getCurrentStaff().getId();
        Staff s = getStaffFacade().findFirstByJpql(sql);
        return s != null;
    }

    public void add() {
        if (checkGroup()) {
            JsfUtil.addErrorMessage("This Staff allready in a Group");
            currentStaff = null;
            return;
        }
        currentStaff = null;
    }

    public void makeNull() {
        currentStaff = null;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Staff getCurrentStaff() {
        return currentStaff;
    }

    public void setCurrentStaff(Staff currentStaff) {
        this.currentStaff = currentStaff;
    }

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    public RosterFacade getRosterFacade() {
        return rosterFacade;
    }

    public void setRosterFacade(RosterFacade rosterFacade) {
        this.rosterFacade = rosterFacade;
    }
}
