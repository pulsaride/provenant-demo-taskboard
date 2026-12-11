package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.StaffShift;
import com.divudi.core.entity.hr.StaffShiftReplace;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class StaffShiftController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    StaffShiftFacade ejbFacade;

    Date fromDate;

    Date toDate;

    ReportKeyWord reportKeyWord;

    @Inject
    ShiftController shiftController;

    @Inject
    StaffController staffController;

    List<StaffShift> staffShifts;

    Staff staff;

    StaffShift staffshift;

    private boolean staffShiftRosterBackfillDone = false;

    Date date;

    @Autowired
    @Lazy
    StaffShiftFacade staffShiftFacade;

    @Inject
    SessionController sessionController;

    public void selectRosterListener() {
        shiftController.setCurrentRoster(getReportKeyWord().getRoster());
        staffController.setRoster(getReportKeyWord().getRoster());
    }

    public List<StaffShift> completeStaffShift(String qry) {
        if (qry == null) {
            return null;
        }
        List<StaffShift> lst;
        HashMap hm = new HashMap();
        String sql = ((("select c from StaffShift c " + " where c.retired=false ") + " and ((c.shift.name) like :q ") + " or (c.staff.person.name) like :q)") + " order by c.name";
        hm.put("q", ("%" + qry.toUpperCase()) + "%");
        lst = ejbFacade.findByJpql(sql, hm);
        return lst;
    }

    public void updateDayOfWeekStaffShift() {
        List<StaffShift> lst;
        HashMap hm = new HashMap();
        String sql = "select c from StaffShift c "
                + " where c.retired=false "
                + " and c.dayOfWeek is null "
                + " and c.shiftDate is not null ";
        lst = ejbFacade.findByJpql(sql);

        if (lst == null) {
            return;
        }

        for (StaffShift ss : lst) {
            Calendar cal = Calendar.getInstance();
            cal.setTime(ss.getShiftDate());
            ss.setDayOfWeek(cal.get(Calendar.DAY_OF_WEEK));
            staffShiftFacade.edit(ss);
        }
        //   ////// // System.out.println("lst = " + lst);
    }

    public void updateStaffShiftStartTimeAndEndTime() {
        List<StaffShift> lst;
        HashMap hm = new HashMap();
        String sql = "select c from StaffShift c "
                + " where c.retired=false "
                + " and c.shiftStartTime is not null"
                + " and c.shiftEndTime is not null ";
        lst = ejbFacade.findByJpql(sql);

        if (lst == null) {
            return;
        }

        for (StaffShift ss : lst) {
            ss.calShiftStartEndTime();
            staffShiftFacade.edit(ss);
        }
        //   ////// // System.out.println("lst = " + lst);
    }

    public void staffShiftListner(StaffShift staffShift) {
        reportKeyWord = null;
        date = staffShift.getShiftDate();
    }

    public void viewStaffShift(StaffShift sts) {
        staffshift = sts;
    }

    public void saveStaffShift() {
        if (staffshift != null) {
            getEjbFacade().edit(staffshift);
            JsfUtil.addSuccessMessage("Updated");
        }
    }

    public void save(StaffShift ss) {
        if (ss != null) {
            if (ss.getId() == null) {
                ss.setCreatedAt(new Date());
                ss.setCreater(sessionController.getLoggedUser());
                getEjbFacade().create(ss);
            } else {
                getEjbFacade().edit(ss);
            }
        }
    }

    public List<StaffShift> completeStaffShiftDateRoster(String qry) {
        HashMap hm = new HashMap();
        String sql = (((((((("select c from" + " StaffShift c,StaffLeave s") + " where  c.staff=s.staff") + " and c.retired=false ") + " and c.shiftDate= :dt ") + " and ((c.shift.name) like :q ") + " or (c.staff.person.name) like :q)") + " and s.retired=false ") + " and (s.fromDate >= c.shiftDate ") + " and s.toDate <= c.shiftDate)";
        hm.put("dt", date);
        hm.put("q", ("%" + qry.toUpperCase()) + "%");
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
        return staffShifts;
    }

    public void updateStaffShiftWithoutRoster() {
        if (staffShiftRosterBackfillDone) {
            return;
        }
        String jpql = (("UPDATE StaffShift ss " + "   SET ss.roster = ss.staff.roster ") + " WHERE ss.roster IS NULL ") + "   AND ss.staff.roster IS NOT NULL";
        ejbFacade.updateByJpql(jpql, new HashMap<>());
        staffShiftRosterBackfillDone = true;
    }

    public String navigateToShiftTable() {
        updateStaffShiftWithoutRoster();
        return "/hr/hr_shift_table?faces-redirect=true";
    }

    public String navigateToShiftTableFingerPrint() {
        updateStaffShiftWithoutRoster();
        return "/hr/hr_shift_table_finger_print?faces-redirect=true";
    }

    public void replace() {
        if (getReportKeyWord().getStaffShift() == null) {
            return;
        }
        StaffShiftReplace shiftReplace = new StaffShiftReplace();
        shiftReplace.copy(getReportKeyWord().getStaffShift());
        shiftReplace.setReferenceStaffShift(getReportKeyWord().getStaffShift());
        shiftReplace.setCreatedAt(new Date());
        shiftReplace.setCreater(sessionController.getLoggedUser());
        shiftReplace.setStaff(getReportKeyWord().getReplacingStaff());
        staffShiftFacade.create(shiftReplace);
    }

    public void createStaffShiftTablebyCreatedDate() {
        Date startTime = new Date();
        String sql;
        Map m = new HashMap();
        sql = " select ss from StaffShift ss where " + " ss.createdAt between :fd and :td ";
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:st ";
            m.put("st", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.roster.department=:dep ";
            m.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.roster.department.institution=:ins ";
            m.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:ros ";
            m.put("ros", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.staff.designation=:des ";
            m.put("des", getReportKeyWord().getDesignation());
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        staffShifts = getEjbFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createStaffShiftTablebyShiftDate() {
        Date startTime = new Date();
        String sql;
        Map m = new HashMap();
        sql = " select ss from StaffShift ss where " + " ss.shiftDate between :fd and :td ";
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:st ";
            m.put("st", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.roster.department=:dep ";
            m.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.roster.department.institution=:ins ";
            m.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:ros ";
            m.put("ros", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des ";
            m.put("des", getReportKeyWord().getDesignation());
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        staffShifts = getEjbFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void fetchLeavedStaffShift() {
        HashMap hm = new HashMap();
        String sql = ((((((((("select c from" + " StaffShift c,StaffLeave s") + " where c.retired=false ") + " and c.staff=s.staff ") + " and c.shiftDate between :fd and :td ") + " and c.shift=:sh") + " and c.staff=:stf ") + " and s.retired=false") + " and s.staff=:stf") + " and (s.fromDate >= c.shiftDate ") + " and s.toDate <= c.shiftDate)";
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        hm.put("sh", getReportKeyWord().getShift());
        hm.put("stf", getReportKeyWord().getStaff());
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void makeNull() {
        fromDate = null;
        toDate = null;
        reportKeyWord = null;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public StaffShift getStaffshift() {
        return staffshift;
    }

    public void setStaffshift(StaffShift staffshift) {
        this.staffshift = staffshift;
    }

    public StaffShiftFacade getStaffShiftFacade() {
        return staffShiftFacade;
    }

    public void setStaffShiftFacade(StaffShiftFacade staffShiftFacade) {
        this.staffShiftFacade = staffShiftFacade;
    }

    public ReportKeyWord getReportKeyWord() {
        if (reportKeyWord == null) {
            reportKeyWord = new ReportKeyWord();
        }
        return reportKeyWord;
    }

    public void setReportKeyWord(ReportKeyWord reportKeyWord) {
        this.reportKeyWord = reportKeyWord;
    }

    public StaffShiftFacade getEjbFacade() {
        return ejbFacade;
    }

    public void setEjbFacade(StaffShiftFacade ejbFacade) {
        this.ejbFacade = ejbFacade;
    }

    public ShiftController getShiftController() {
        return shiftController;
    }

    public void setShiftController(ShiftController shiftController) {
        this.shiftController = shiftController;
    }

    public StaffController getStaffController() {
        return staffController;
    }

    public void setStaffController(StaffController staffController) {
        this.staffController = staffController;
    }

    public List<StaffShift> getStaffShifts() {
        return staffShifts;
    }

    public void setStaffShifts(List<StaffShift> staffShifts) {
        this.staffShifts = staffShifts;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class StaffShiftControllerConverter {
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
