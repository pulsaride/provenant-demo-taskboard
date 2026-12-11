package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.hr.LeaveType;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.entity.Form;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.LeaveForm;
import com.divudi.core.entity.hr.LeaveFormSystem;
import com.divudi.core.entity.hr.SalaryCycle;
import com.divudi.core.entity.hr.StaffLeave;
import com.divudi.core.entity.hr.StaffLeaveEntitle;
import com.divudi.core.entity.hr.StaffSalary;
import com.divudi.core.entity.hr.StaffShift;
import com.divudi.adapters.out.legacy.core.facade.LeaveFormFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffLeaveEntitleFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffLeaveFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.FinalVariables;
import com.divudi.adapters.out.legacy.ejb.HumanResourceBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.EnumType;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named(value = "staffLeaveApplicationFormController")
@SessionScope
public class StaffLeaveApplicationFormController implements Serializable {

    public StaffLeaveApplicationFormController() {
    }

    LeaveForm currentLeaveForm;

    @Autowired
    @Lazy
    StaffLeaveFacade staffLeaveFacade;

    @Autowired
    @Lazy
    LeaveFormFacade leaveFormFacade;

    @Inject
    SessionController sessionController;

    @Inject
    StaffAdditionalFormController staffAdditionalFormController;

    List<LeaveForm> leaveForms;

    Staff approvedStaff;

    Staff staff;

    Date fromDate;

    Date toDate;

    @Enumerated(value = EnumType.STRING)
    LeaveType leaveType;

    double leaveEntitle;

    double leaved;

    @Autowired
    @Lazy
    FinalVariables finalVariables;

    ReportKeyWord reportKeyWord;

    StaffLeave staffLeave;

    List<StaffLeave> staffLeaves;

    boolean withOutretRierd;

    @Autowired
    @Lazy
    StaffLeaveEntitleFacade staffLeaveEntitleFacade;

    @Autowired
    @Lazy
    StaffShiftFacade staffShiftFacade;

    List<StaffShift> staffShifts;

    List<StaffShift> staffShiftsLie;

    StaffShift[] staffShiftsArray;

    @Inject
    PhDateController phDateController;

    public ReportKeyWord getReportKeyWord() {
        if (reportKeyWord == null) {
            reportKeyWord = new ReportKeyWord();
        }
        return reportKeyWord;
    }

    public void setReportKeyWord(ReportKeyWord reportKeyWord) {
        this.reportKeyWord = reportKeyWord;
    }

    public StaffShiftFacade getStaffShiftFacade() {
        return staffShiftFacade;
    }

    public void setStaffShiftFacade(StaffShiftFacade staffShiftFacade) {
        this.staffShiftFacade = staffShiftFacade;
    }

    public double getLeaveEntitle() {
        return leaveEntitle;
    }

    public void setLeaveEntitle(double leaveEntitle) {
        this.leaveEntitle = leaveEntitle;
    }

    public double getLeaved() {
        return leaved;
    }

    public void setLeaved(double leaved) {
        this.leaved = leaved;
    }

    public PhDateController getPhDateController() {
        return phDateController;
    }

    public void setPhDateController(PhDateController phDateController) {
        this.phDateController = phDateController;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public HumanResourceBean getHumanResourceBean() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getHumanResourceBean — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void setHumanResourceBean(HumanResourceBean humanResourceBean) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setHumanResourceBean — see lower::lir's module docs");
    }

    public StaffShift[] getStaffShiftsArray() {
        return staffShiftsArray;
    }

    public void setStaffShiftsArray(StaffShift[] staffShiftsArray) {
        this.staffShiftsArray = staffShiftsArray;
    }

    public void fetchStaffShift() {
        String sql = ((("Select s from StaffShift s" + " where s.retired=false") + " and s.lieuQtyUtilized=0 ") + " and s.staff=:stf ") + " and s.shiftDate between :f and :t";
        HashMap hm = new HashMap();
        hm.put("stf", getCurrentLeaveForm().getStaff());
        hm.put("f", getCurrentLeaveForm().getFromDate());
        hm.put("t", getCurrentLeaveForm().getToDate());
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public List<StaffShift> getStaffShiftsLie() {
        return staffShiftsLie;
    }

    public void setStaffShiftsLie(List<StaffShift> staffShiftsLie) {
        this.staffShiftsLie = staffShiftsLie;
    }

    public void fetchStaffShiftLie() {
        String sql = ((("Select s from StaffShift s" + " where s.retired=false") + " and s.lieuAllowed=true") + " and (s.lieuQty>s.lieuQtyUtilized)") + " and s.staff=:stf ";
        HashMap hm = new HashMap();
        hm.put("stf", getCurrentLeaveForm().getStaff());
        staffShiftsLie = staffShiftFacade.findByJpql(sql, hm);
    }

    public void fetchStaffShiftLateInErlyOut() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (("select ss from StaffShift ss " + " where ss.retired=false ") + " and ss.consideredForLateEarlyAttendance=false ") + "  and ss.staff=:stf ";
        hm.put("stf", getCurrentLeaveForm().getStaff());
        if (getReportKeyWord().getFrom() != 0) {
            sql += " and (ss.lateInVarified>= :frm " + " or ss.earlyOutVarified>= :frm) ";
            hm.put("frm", getReportKeyWord().getFrom());
        }
        if (getReportKeyWord().getTo() != 0) {
            sql += " and (ss.lateInVarified<= :to " + " or ss.earlyOutVarified<= :to) ";
            hm.put("to", getReportKeyWord().getTo());
        }
        staffShifts = staffShiftFacade.findByJpql(sql, hm, 10);
    }

    public FinalVariables getFinalVariables() {
        return finalVariables;
    }

    public void setFinalVariables(FinalVariables finalVariables) {
        this.finalVariables = finalVariables;
    }

    public StaffLeaveEntitleFacade getStaffLeaveEntitleFacade() {
        return staffLeaveEntitleFacade;
    }

    public void setStaffLeaveEntitleFacade(StaffLeaveEntitleFacade staffLeaveEntitleFacade) {
        this.staffLeaveEntitleFacade = staffLeaveEntitleFacade;
    }

    public List<StaffShift> getStaffShifts() {
        return staffShifts;
    }

    public void setStaffShifts(List<StaffShift> staffShifts) {
        this.staffShifts = staffShifts;
    }

    public StaffLeaveEntitle fetchLeaveEntitle(Staff staff, LeaveType leaveType, Date frm, Date td) {
        List<LeaveType> list = leaveType.getLeaveTypes();
        String sql = ((((("select  ss " + " from StaffLeaveEntitle ss ") + " where ss.retired=false ") + " and ss.staff=:stf ") + " and ss.fromDate<=:frm  ") + " and ss.toDate>=:frm ") + " and ss.leaveType in :ltp ";
        HashMap hm = new HashMap();
        hm.put("stf", staff);
        hm.put("ltp", list);
        hm.put("frm", frm);
        StaffLeaveEntitle stf = staffLeaveEntitleFacade.findFirstByJpql(sql, hm, TemporalType.DATE);
        return stf;
    }

    public StaffLeaveEntitle fetchLeaveEntitle(Staff staff, LeaveType leaveType, Date frm) {
        String sql = (((("select  ss " + " from StaffLeaveEntitle ss ") + " where ss.retired=false ") + " and ss.staff=:stf ") + " and ss.fromDate<=:frm  ") + " and ss.leaveType =:ltp ";
        HashMap hm = new HashMap();
        hm.put("stf", staff);
        hm.put("ltp", leaveType);
        hm.put("frm", frm);
        StaffLeaveEntitle stf = staffLeaveEntitleFacade.findFirstByJpql(sql, hm, TemporalType.DATE);
        return stf;
    }

    public StaffLeaveEntitle fetchLeaveEntitle(Staff staff, LeaveType leaveType) {
        String sql = ((("select  ss " + " from StaffLeaveEntitle ss ") + " where ss.retired=false ") + " and ss.staff=:stf ") + " and ss.leaveType =:ltp ";
        HashMap hm = new HashMap();
        hm.put("stf", staff);
        hm.put("ltp", leaveType);
        StaffLeaveEntitle stf = staffLeaveEntitleFacade.findFirstByJpql(sql, hm);
        return stf;
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void calLeaveCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calLeaveCount — see lower::lir's module docs");
    }

    public StaffLeaveFacade getStaffLeaveFacade() {
        return staffLeaveFacade;
    }

    public void setStaffLeaveFacade(StaffLeaveFacade staffLeaveFacade) {
        this.staffLeaveFacade = staffLeaveFacade;
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public boolean errorCheck() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for errorCheck — see lower::lir's module docs");
    }

    public boolean checkingForLieLeave() {
        LeaveType ltp = currentLeaveForm.getLeaveType();
        StaffShift stf = currentLeaveForm.getStaffShift();
        if ((ltp == LeaveType.Lieu) || (ltp == LeaveType.LieuHalf)) {
            if (stf == null) {
                JsfUtil.addErrorMessage("Please Select Shift That Lie Entitled");
                return true;
            }
            Long datRang = CommonFunctions.getDayCount(getCurrentLeaveForm().getFromDate(), getCurrentLeaveForm().getToDate());
            if ((ltp == LeaveType.Lieu) && (stf.getLieuQtyUtilized() != 0)) {
                JsfUtil.addErrorMessage("You cant get Liue leave from this Shift");
                return true;
            }
            if ((ltp == LeaveType.LieuHalf) && (stf.getLieuQtyUtilized() == 1)) {
                JsfUtil.addErrorMessage("You cant get Liue leave from this Shift");
                return true;
            }
        }
        return false;
    }

    private List<StaffShift> fetchStaffShift(Date date, Staff staff) {
        String sql = (("select s from StaffShift s " + " where s.retired=false ") + " and s.shiftDate=:dt ") + " and s.staff=:st ";
        HashMap hm = new HashMap();
        hm.put("dt", date);
        hm.put("st", staff);
        return staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void addLeaveDataToStaffShift(Date date, Staff staff, LeaveType ltp) {
        List<StaffShift> list = fetchStaffShift(date, staff);
        if (list == null) {
            return;
        }

        for (StaffShift ss : list) {
            ss.resetLeaveData(getCurrentLeaveForm().getLeaveType());
            ss.calLeaveTime();
            ss.calLieu();
            ss.setLeaveForm(currentLeaveForm);
            ss.setLeaveType(ltp);
            staffShiftFacade.edit(ss);
        }
    }

    public void removeLeaveDataFromStaffShift(Date date, Staff staff) {
        List<StaffShift> list = fetchStaffShift(date, staff);
        if (list == null) {
            return;
        }

        for (StaffShift ss : list) {
            ss.resetLeaveData(getCurrentLeaveForm().getLeaveType());
            ss.setLeaveType(null);
            staffShiftFacade.edit(ss);
        }
    }

    private StaffLeave fetchStaffLeave(Date date, Staff staff, LeaveType leaveType) {
        String sql = ((("select s from StaffLeave s" + " where s.staff=:st") + " and s.retired=false ") + " and s.leaveDate=:dt ") + " and s.leaveType=:lt";
        HashMap hm = new HashMap();
        hm.put("st", staff);
        hm.put("dt", date);
        hm.put("lt", leaveType);
        return staffLeaveFacade.findFirstByJpql(sql, hm, TemporalType.DATE);
    }

    private void saveStaffLeaves() {
        Calendar nowDate = Calendar.getInstance();
        nowDate.setTime(getCurrentLeaveForm().getFromDate());
        Calendar toDateCal = Calendar.getInstance();
        toDateCal.setTime(getCurrentLeaveForm().getToDate());
        while (toDateCal.getTime().after(nowDate.getTime())
                || toDateCal.get(Calendar.DATE) == nowDate.get(Calendar.DATE)) {

            StaffLeave stfLeave = fetchStaffLeave(nowDate.getTime(), getCurrentLeaveForm().getStaff(), getCurrentLeaveForm().getLeaveType());
            if (stfLeave != null) {
                nowDate.add(Calendar.DATE, 1);
                continue;
            }

            stfLeave = new StaffLeave();
            stfLeave.setCreatedAt(new Date());
            stfLeave.setCreater(sessionController.getLoggedUser());
            stfLeave.setLeaveType(getCurrentLeaveForm().getLeaveType());
            stfLeave.setRoster(getCurrentLeaveForm().getStaff().getRoster());
            stfLeave.setStaff(getCurrentLeaveForm().getStaff());
            stfLeave.setLeaveDate(nowDate.getTime());
            stfLeave.setForm(getCurrentLeaveForm());
            stfLeave.calLeaveQty();
            staffLeaveFacade.create(stfLeave);
            addLeaveDataToStaffShift(stfLeave.getLeaveDate(), stfLeave.getStaff(), stfLeave.getLeaveType());
            nowDate.add(Calendar.DATE, 1);
        }

        StaffShift staffShift = getCurrentLeaveForm().getStaffShift();

        if (staffShift != null) {
            staffShift.processLieuQtyUtilized(getCurrentLeaveForm().getLeaveType());
        }
    }

    // TODO(body: retention_calls_stubbed_member:errorCheck)
    public void saveLeaveform() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveLeaveform — see lower::lir's module docs");
    }

    public void createleaveTable() {
        String sql;
        Map m = new HashMap();
        sql = (" select l from LeaveForm l " + " where ") + " l.createdAt between :fd and :td ";
        if (withOutretRierd) {
            sql += " and l.retired=false ";
        } else {
        }
        if (staff != null) {
            sql += " and l.staff=:st ";
            m.put("st", staff);
        }
        if (approvedStaff != null) {
            sql += " and l.approvedStaff=:app ";
            m.put("app", approvedStaff);
        }
        if (leaveType != null) {
            sql += " and l.leaveType=:lt ";
            m.put("lt", leaveType);
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        leaveForms = getLeaveFormFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createStaffleaveTable() {
        Date startTime = new Date();
        String sql;
        Map m = new HashMap();
        sql = " select l from StaffLeave l where " + " l.createdAt between :fd and :td ";
        if (staff != null) {
            sql += " and l.staff=:st ";
            m.put("st", staff);
        }
        if (approvedStaff != null) {
            sql += " and l.approvedStaff=:app ";
            m.put("app", approvedStaff);
        }
        if (leaveType != null) {
            sql += " and l.leaveType=:lt ";
            m.put("lt", leaveType);
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and l.roster=:ros ";
            m.put("ros", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and l.staff.designation=:des ";
            m.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and l.roster.department=:dep ";
            m.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and l.roster.department.institution=:ins ";
            m.put("ins", getReportKeyWord().getInstitution());
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        staffLeaves = getStaffLeaveFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createStaffleaveTablebyLeaveDate() {
        Date startTime = new Date();
        String sql;
        Map m = new HashMap();
        sql = " select l from StaffLeave l where " + " l.leaveDate between :fd and :td ";
        if (staff != null) {
            sql += " and l.staff=:st ";
            m.put("st", staff);
        }
        if (approvedStaff != null) {
            sql += " and l.approvedStaff=:app ";
            m.put("app", approvedStaff);
        }
        if (leaveType != null) {
            sql += " and l.leaveType=:lt ";
            m.put("lt", leaveType);
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and l.roster=:ros ";
            m.put("ros", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and l.staff.designation=:des ";
            m.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and l.roster.department=:dep ";
            m.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and l.roster.department.institution=:ins ";
            m.put("ins", getReportKeyWord().getInstitution());
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        staffLeaves = getStaffLeaveFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void saveStaffLeave() {
        if (staffLeave != null) {
            getStaffLeaveFacade().edit(staffLeave);
            JsfUtil.addSuccessMessage("Updated");
        }
    }

    public void createleaveTableApprovedDate() {
        String sql;
        Map m = new HashMap();
        sql = " select l from LeaveForm l where " + " l.approvedAt between :fd and :td ";
        if (withOutretRierd) {
            sql += " and l.retired=false ";
        } else {
        }
        if (staff != null) {
            sql += " and l.staff=:st ";
            m.put("st", staff);
        }
        if (approvedStaff != null) {
            sql += " and l.approvedStaff=:app ";
            m.put("app", approvedStaff);
        }
        if (leaveType != null) {
            sql += " and l.leaveType=:lt ";
            m.put("lt", leaveType);
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        leaveForms = getLeaveFormFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createleaveTableByShiftDate() {
        String sql;
        Map m = new HashMap();
        sql = " select l from LeaveForm l where " + " l.staffShift.shiftDate between :fd and :td ";
        if (staff != null) {
            sql += " and l.staff=:st ";
            m.put("st", staff);
        }
        if (approvedStaff != null) {
            sql += " and l.approvedStaff=:app ";
            m.put("app", approvedStaff);
        }
        if (leaveType != null) {
            sql += " and l.leaveType=:lt ";
            m.put("lt", leaveType);
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        leaveForms = getLeaveFormFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createleaveTableShiftDate() {
        String sql;
        Map m = new HashMap();

        sql = " select l from LeaveForm l where "
                + " ((l.fromDate between :fd and :td)"
                + " or(l.toDate between :fd and :td)) "
                + " and type(l)!=:class";

        if (withOutretRierd) {
            sql += " and l.retired=false ";
        } else {
//            sql+=" and l.retired=true ";
        }

        m.put("class", LeaveFormSystem.class);

        if (staff != null) {
            sql += " and l.staff=:st ";
            m.put("st", staff);
        }

        if (approvedStaff != null) {
            sql += " and l.approvedStaff=:app ";
            m.put("app", approvedStaff);
        }

        if (leaveType != null) {
            sql += " and l.leaveType=:lt ";
            m.put("lt", leaveType);
        }

        m.put("fd", fromDate);
        m.put("td", toDate);

        leaveForms = getLeaveFormFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void deleteStaffLeave(Form form) {
        String sql = "Select l from StaffLeave l where l.form=:frm ";
        HashMap nm = new HashMap();
        nm.put("frm", form);
        List<StaffLeave> list = staffLeaveFacade.findByJpql(sql, nm);
        for (StaffLeave stf : list) {
            stf.setRetired(true);
            stf.setRetiredAt(new Date());
            stf.setRetirer(sessionController.getLoggedUser());
            staffLeaveFacade.edit(stf);

            removeLeaveDataFromStaffShift(stf.getLeaveDate(), stf.getStaff());
        }
    }

    public boolean errorcheckDeleteLeaveFom() {
        if (currentLeaveForm == null) {
            JsfUtil.addErrorMessage("Nothing to Delete");
            return true;
        }
        if ((currentLeaveForm.getRetireComments() == null) || "".equals(currentLeaveForm.getRetireComments())) {
            JsfUtil.addErrorMessage("Enter a Comment");
            return true;
        }
        return false;
    }

    public void deleteLeaveForm() {
        if (errorcheckDeleteLeaveFom()) {
            return;
        }
        deleteStaffLeave(currentLeaveForm);
        currentLeaveForm.setRetired(true);
        currentLeaveForm.setRetirer(getSessionController().getLoggedUser());
        currentLeaveForm.setRetiredAt(new Date());
        getLeaveFormFacade().edit(currentLeaveForm);
        JsfUtil.addSuccessMessage("Sucessfuly Deleted.");
        clear();
    }

    // TODO(body: retention_calls_stubbed_member:calLeaveCount)
    public void viewLeaveForm(LeaveForm leaveForm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for viewLeaveForm — see lower::lir's module docs");
    }

    public void viewStaffLeave(StaffLeave leave) {
        staffLeave = leave;
    }

    public void clear() {
        currentLeaveForm = null;
        leaveEntitle = 0;
        leaved = 0;
        reportKeyWord = null;
    }

    public LeaveForm getCurrentLeaveForm() {
        if (currentLeaveForm == null) {
            currentLeaveForm = new LeaveForm();
        }
        return currentLeaveForm;
    }

    public void setCurrentLeaveForm(LeaveForm currentLeaveForm) {
        this.currentLeaveForm = currentLeaveForm;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public LeaveFormFacade getLeaveFormFacade() {
        return leaveFormFacade;
    }

    public void setLeaveFormFacade(LeaveFormFacade leaveFormFacade) {
        this.leaveFormFacade = leaveFormFacade;
    }

    public Staff getApprovedStaff() {
        return approvedStaff;
    }

    public void setApprovedStaff(Staff approvedStaff) {
        this.approvedStaff = approvedStaff;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = com.divudi.adapters.out.legacy.core.util.CommonFunctions.getStartOfMonth(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = com.divudi.adapters.out.legacy.core.util.CommonFunctions.getEndOfMonth(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public LeaveType getLeaveType() {
        return leaveType;
    }

    public void setLeaveType(LeaveType leaveType) {
        this.leaveType = leaveType;
    }

    public List<LeaveForm> getLeaveForms() {
        return leaveForms;
    }

    public void setLeaveForms(List<LeaveForm> leaveForms) {
        this.leaveForms = leaveForms;
    }

    public StaffLeave getStaffLeave() {
        return staffLeave;
    }

    public void setStaffLeave(StaffLeave staffLeave) {
        this.staffLeave = staffLeave;
    }

    public List<StaffLeave> getStaffLeaves() {
        return staffLeaves;
    }

    public void setStaffLeaves(List<StaffLeave> staffLeaves) {
        this.staffLeaves = staffLeaves;
    }

    public boolean isWithOutretRierd() {
        return withOutretRierd;
    }

    public void setWithOutretRierd(boolean withOutretRierd) {
        this.withOutretRierd = withOutretRierd;
    }
}
