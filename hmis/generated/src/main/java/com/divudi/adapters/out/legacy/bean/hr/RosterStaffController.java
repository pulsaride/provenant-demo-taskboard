package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.Roster;
import com.divudi.adapters.out.legacy.core.facade.RosterFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
@Named
@SessionScope
public class RosterStaffController implements Serializable {

    public RosterStaffController() {
    }

    private Roster currentRoster;

    private Staff currentStaff;

    List<Staff> staffList;

    @Autowired
    @Lazy
    private RosterFacade rosterFacade;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void createStaff() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStaff — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createStaff)
    public void add() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for add — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createStaff)
    public void remove() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for remove — see lower::lir's module docs");
    }

    public Roster getCurrentRoster() {
        return currentRoster;
    }

    public void setCurrentRoster(Roster currentRoster) {
        this.currentRoster = currentRoster;
    }

    public Staff getCurrentStaff() {
        return currentStaff;
    }

    public void setCurrentStaff(Staff currentStaff) {
        this.currentStaff = currentStaff;
    }

    public RosterFacade getRosterFacade() {
        return rosterFacade;
    }

    public void setRosterFacade(RosterFacade rosterFacade) {
        this.rosterFacade = rosterFacade;
    }

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    public List<Staff> getStaffList() {
        return staffList;
    }

    public void setStaffList(List<Staff> staffList) {
        this.staffList = staffList;
    }
}
