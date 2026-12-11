package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.hr.Roster;
import com.divudi.core.entity.hr.Shift;
import com.divudi.core.entity.hr.ShiftStaffRequirement;
import com.divudi.adapters.out.legacy.core.facade.RosterFacade;
import com.divudi.adapters.out.legacy.core.facade.ShiftFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class ShiftController implements Serializable {

    public ShiftController() {
    }

    private Shift current;

    private Roster currentRoster;

    private List<Shift> shiftList;

    @Autowired
    @Lazy
    private ShiftFacade facade;

    @Autowired
    @Lazy
    private RosterFacade rosterFacade;

    @Inject
    private SessionController sessionController;

    boolean checked = false;

    List<Shift> shifts;

    private boolean errorCheck() {
        if (getCurrent().getRoster() == null) {
            JsfUtil.addErrorMessage("Select Roster");
            return true;
        }
        String name = getCurrent().getName();
        if ((name == null) || name.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Enter Name");
            return true;
        }
        if (getCurrent().getDayType() == null) {
            JsfUtil.addErrorMessage("Select Day Type");
            return true;
        }
        ShiftStaffRequirement sr = getCurrent().getStaffRequirement();
        if ((sr != null) && (((((((((isNegative(sr.getMondayCount()) || isNegative(sr.getTuesdayCount())) || isNegative(sr.getWednesdayCount())) || isNegative(sr.getThursdayCount())) || isNegative(sr.getFridayCount())) || isNegative(sr.getSaturdayCount())) || isNegative(sr.getSundayCount())) || isNegative(sr.getPoyaDayCount())) || isNegative(sr.getPublicHolidayCount())) || isNegative(sr.getMercantileHolidayCount()))) {
            JsfUtil.addErrorMessage("Staff count cannot be negative.");
            return true;
        }
        return false;
    }

    public List<Shift> completeShift(String qry) {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (("select c from Shift c " + " where c.retired=false ") + " and (c.name) like :q ") + " and (c.hideShift=false or c.hideShift is null) ";
        if (getCurrentRoster() != null) {
            sql += " and c.roster=:rs";
            hm.put("rs", getCurrentRoster());
        }
        sql += " order by c.name";
        hm.put("q", ("%" + qry.toUpperCase()) + "%");
        shifts = getFacade().findByJpql(sql, hm);
        return shifts;
    }

    public List<Shift> completeShiftAll(String qry) {
        String sql = "";
        HashMap hm = new HashMap();
        sql = ("select c from Shift c " + " where c.retired=false ") + " and (c.name) like :q ";
        if (getCurrentRoster() != null) {
            sql += " and c.roster=:rs";
            hm.put("rs", getCurrentRoster());
        }
        sql += " order by c.name";
        hm.put("q", ("%" + qry.toUpperCase()) + "%");
        shifts = getFacade().findByJpql(sql, hm);
        return shifts;
    }

    public List<Shift> getAvailableShifts() {
        if (shiftList == null) {
            return null;
        }

        if (current == null || current.getId() == null) {
            return shiftList;
        }

        return shiftList.stream()
                .filter(s -> s != null
                        && s.getId() != null
                        && !s.getId().equals(current.getId()))
                .collect(Collectors.toList());
    }

    public void saveSelected() {
        if (errorCheck()) {
            return;
        }
        
        if (
                getCurrent().getPreviousShift() != null && 
                getCurrent().getId() != null && 
                getCurrent().getPreviousShift().getId() != null && 
                getCurrent().getPreviousShift().getId().equals(getCurrent().getId())
        ) {
            JsfUtil.addErrorMessage("A shift cannot be its own previous shift.");
            return;
        }

        if (
                getCurrent().getNextShift() != null && 
                getCurrent().getId() != null && 
                getCurrent().getNextShift().getId() != null && 
                getCurrent().getNextShift().getId().equals(getCurrent().getId())
        ) {
            JsfUtil.addErrorMessage("A shift cannot be its own next shift.");
            return;
        }
        
        if (getCurrent().getId() != null) {
            getFacade().edit(current);
            JsfUtil.addSuccessMessage("Updated Successfully.");
        } else {
            current.setCreatedAt(new Date());
            current.setCreater(getSessionController().getLoggedUser());
            getFacade().create(current);
            JsfUtil.addSuccessMessage("Saved Successfully");
        }
        createShiftList();
        current = null;
    }

    private boolean isNegative(Integer value) {
        return (value != null) && (value < 0);
    }

    public void prepareAdd() {
        current = new Shift();
        current.setRoster(getCurrentRoster());
        current.setStaffRequirement(new ShiftStaffRequirement());
    }

    private void recreateModel() {
        currentRoster = null;
    }

    public void delete() {
        if (current == null || current.getId() == null) {
            JsfUtil.addErrorMessage("Nothing Selected");
            return;
        }

        Shift toDelete = current;

        toDelete.setRetired(true);
        toDelete.setRetiredAt(new Date());
        toDelete.setRetirer(getSessionController().getLoggedUser());
        getFacade().edit(toDelete);

        if (getCurrentRoster() != null && getCurrentRoster().getShiftList() != null) {
            getCurrentRoster().getShiftList().remove(toDelete);
            getRosterFacade().edit(getCurrentRoster());
        }

        JsfUtil.addSuccessMessage("Deleted Successfully");
        current = null;
        createShiftList();
    }

    public Shift getCurrent() {
        if (current == null) {
            current = new Shift();
            current.setRoster(getCurrentRoster());
            current.setStaffRequirement(new ShiftStaffRequirement());
        } else {
            if (current.getStaffRequirement() == null) {
                current.setStaffRequirement(new ShiftStaffRequirement());
            }
        }
        return current;
    }

    public void setCurrent(Shift current) {
        this.current = current;
    }

    public ShiftFacade getFacade() {
        return facade;
    }

    public void setFacade(ShiftFacade facade) {
        this.facade = facade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Roster getCurrentRoster() {
        return currentRoster;
    }

    public void setCurrentRoster(Roster currentRoster) {
        this.currentRoster = currentRoster;
        if (current != null) {
            current.setRoster(currentRoster);
            current.setPreviousShift(null);
            current.setNextShift(null);
        }
    }

    public RosterFacade getRosterFacade() {
        return rosterFacade;
    }

    public void setRosterFacade(RosterFacade rosterFacade) {
        this.rosterFacade = rosterFacade;
    }

    public boolean isChecked() {
        return checked;
    }

    public void setChecked(boolean checked) {
        this.checked = checked;
    }

    public void createShiftList() {
        if ((current != null) && (current.getRoster() != null)) {
            currentRoster = current.getRoster();
        }
        if (currentRoster == null) {
            shiftList = null;
            return;
        }
        String jpql = "Select s From Shift s where s.retired=false and s.roster=:rs";
        HashMap m = new HashMap();
        m.put("rs", currentRoster);
        shiftList = getFacade().findByJpql(jpql, m);
    }

    public void createShiftListReport() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        String sql = "Select s From Shift s " + " where s.retired=false ";
        if (checked) {
            sql += " and s.hideShift=false ";
        }
        sql += " order by s.roster.name ";
        shiftList = getFacade().findByJpql(sql);
    }

    public List<Shift> getShiftList() {
        return shiftList;
    }

    public void setShiftList(List<Shift> shiftList) {
        this.shiftList = shiftList;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class ShiftConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: retention_shadowed_type_name)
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
