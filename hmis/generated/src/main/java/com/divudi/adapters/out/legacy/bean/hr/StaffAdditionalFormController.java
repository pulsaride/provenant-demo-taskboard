package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.SystemTimeStamp;
import com.divudi.domain.core.data.hr.DayType;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.domain.core.data.hr.Times;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.AdditionalForm;
import com.divudi.core.entity.hr.HrForm;
import com.divudi.core.entity.hr.Roster;
import com.divudi.core.entity.hr.SalaryCycle;
import com.divudi.core.entity.hr.Shift;
import com.divudi.core.entity.hr.StaffSalary;
import com.divudi.core.entity.hr.StaffShift;
import com.divudi.core.entity.hr.StaffShiftExtra;
import com.divudi.adapters.out.legacy.core.facade.AdditionalFormFacade;
import com.divudi.adapters.out.legacy.core.facade.HrFormFacade;
import com.divudi.adapters.out.legacy.core.facade.SalaryCycleFacade;
import com.divudi.adapters.out.legacy.core.facade.ShiftFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named(value = "staffAdditionalFormController")
@SessionScope
public class StaffAdditionalFormController implements Serializable {

    public StaffAdditionalFormController() {
    }

    private AdditionalForm currentAdditionalForm;

    @Autowired
    @Lazy
    private AdditionalFormFacade additionalFormFacade;

    @Inject
    private SessionController sessionController;

    Date date;

    List<StaffShift> staffShifts;

    List<AditionalWithTime> aditionalWithTimes;

    @Autowired
    @Lazy
    StaffShiftFacade staffShiftFacade;

    @Autowired
    @Lazy
    SalaryCycleFacade salaryCycleFacade;

    SystemTimeStamp fromSystemTimeStamp;

    SystemTimeStamp toSystemTimeStamp;

    List<AdditionalForm> additionalForms;

    Department department;

    Staff staff;

    Staff approvedStaff;

    Date fromDate;

    Date toDate;

    double totalInTime;

    double totalOutTime;

    double totalAllTime;

    ReportKeyWord reportKeyWord;

    List<HrForm> hrForms;

    @Autowired
    @Lazy
    HrFormFacade hrFormFacade;

    @Inject
    PhDateController phDateController;

    boolean newStaffShift;

    @Autowired
    @Lazy
    ShiftFacade shiftFacade;

    List<Shift> shifts;

    public void timeSelectListener() {
        if (getCurrentAdditionalForm().getStaffShift() == null) {
            return;
        }

        Times times = getCurrentAdditionalForm().getTimes();
        if (times == null) {
            return;
        }

        if (times == Times.inTime && getCurrentAdditionalForm().getStaffShift().getShiftStartTime() != null) {
            getCurrentAdditionalForm().setToTime(getCurrentAdditionalForm().getStaffShift().getShiftStartTime());
            getToSystemTimeStamp().processTime(getCurrentAdditionalForm().getToTime());
            return;
        }

        if (times == Times.outTime && getCurrentAdditionalForm().getStaffShift().getShiftEndTime() != null) {
            getCurrentAdditionalForm().setFromTime(getCurrentAdditionalForm().getStaffShift().getShiftEndTime());
            getFromSystemTimeStamp().processTime(getCurrentAdditionalForm().getFromTime());
//            return;
        }
    }

    public void timeEnterListenerFrom() {
//        System.err.println("Starting From ");
        getCurrentAdditionalForm().setFromTime(getFromSystemTimeStamp().getTime());
//        System.err.println("Ending From ");
    }

    public void timeEnterListenerTo() {
        getCurrentAdditionalForm().setToTime(getToSystemTimeStamp().getTime());
    }

    public void timeSelectListenerFrom() {
//        System.err.println("Starting Select From ");
        getFromSystemTimeStamp().processTime(getCurrentAdditionalForm().getFromTime());
//        System.err.println("Ending Select From ");
    }

    public void timeSelectListenerTo() {
//        System.err.println("Starting Select To ");
        getToSystemTimeStamp().processTime(getCurrentAdditionalForm().getToTime());
//        System.err.println("Ending Select To ");
    }

    public boolean errorCheckAdditionalForm() {
        if (getCurrentAdditionalForm() == null) {
            JsfUtil.addErrorMessage("Nothing to Delete");
            return true;
        }
        if (getCurrentAdditionalForm().getRetireComments() == null) {
            JsfUtil.addErrorMessage("Nothing to Delete");
            return true;
        }
        if (getCurrentAdditionalForm().getStaffShift() == null) {
            JsfUtil.addErrorMessage("Nothing to Delete");
            return true;
        }
        return false;
    }

    public void onDateSelect() {
        getCurrentAdditionalForm().setFromTime(date);
        getCurrentAdditionalForm().setToTime(date);

        getFromSystemTimeStamp().processTime(date);
        getToSystemTimeStamp().processTime(date);
    }

    public void deleteAdditionalForm() {
        if (getCurrentAdditionalForm() != null) {
            if (getCurrentAdditionalForm().getStaffShift() != null) {
                getCurrentAdditionalForm().getStaffShift().resetExtraTime();

                if (getCurrentAdditionalForm().getStaffShift() instanceof StaffShiftExtra) {
                    getCurrentAdditionalForm().getStaffShift().setRetired(true);
                    getCurrentAdditionalForm().getStaffShift().setRetirer(sessionController.getLoggedUser());
                }

                if (getCurrentAdditionalForm().getStaffShift().getReferenceStaffShift() != null) {
                    getCurrentAdditionalForm().getStaffShift().getReferenceStaffShift().setRetired(false);
                    staffShiftFacade.edit(getCurrentAdditionalForm().getStaffShift().getReferenceStaffShift());
                }

                staffShiftFacade.edit(getCurrentAdditionalForm().getStaffShift());
            }

            currentAdditionalForm.setRetired(true);
            currentAdditionalForm.setRetirer(getSessionController().getLoggedUser());
            currentAdditionalForm.setRetiredAt(new Date());
            getAdditionalFormFacade().edit(currentAdditionalForm);
            JsfUtil.addSuccessMessage("Sucessfuly Deleted.");
            clear();
        } else {
            JsfUtil.addErrorMessage("Nothing to Delete");
        }
    }

    public List<StaffShift> fetchStaffShiftWithShiftAdditional(Date d, Staff staff) {
        String sql;
        HashMap hm = new HashMap();
        sql = ((((("select st From StaffShift st " + " where st.retired=false ") + " and st.additionalForm is not null") + " and st.shiftDate=:dt ") + " and st.staff=:rs") + " and st.shift is not null") + " order by st.staff.codeInterger";
        hm.put("dt", d);
        hm.put("rs", staff);
        List<StaffShift> tmp = getStaffShiftFacade().findByJpqlWithoutCache(sql, hm, TemporalType.DATE);
        return tmp;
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

    public String createKeyWord(Map m) {
        String sql = "";
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and a.staffShift.staff.workingDepartment.institution=:ins ";
            m.put("ins", getReportKeyWord().getInstitution());
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and a.staffShift.staff.workingDepartment=:dept ";
            m.put("dept", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getTimes() != null) {
            sql += " and a.times=:t ";
            m.put("t", getReportKeyWord().getTimes());
        }

        if (getReportKeyWord().getDayTypes() != null && !Arrays.asList(getReportKeyWord().getDayTypes()).isEmpty()) {
            sql += " and a.staffShift.dayType in :dtp ";
            m.put("dtp", Arrays.asList(getReportKeyWord().getDayTypes()));
        }

        if (getReportKeyWord().getStaff() != null) {
            sql += " and a.staffShift.staff=:st ";
            m.put("st", getReportKeyWord().getStaff());
        }

        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and a.staffShift.staff.staffCategory=:stCat ";
            m.put("stCat", getReportKeyWord().getStaffCategory());
        }

        if (getReportKeyWord().getDesignation() != null) {
            sql += " and a.staffShift.staff.designation=:des ";
            m.put("des", getReportKeyWord().getDesignation());
        }

        if (getReportKeyWord().getRoster() != null) {
            sql += " and a.staffShift.roster=:rs ";
            m.put("rs", getReportKeyWord().getRoster());
        }

        return sql;
    }

    public void searchByCreatedDate() {
        Date startTime = new Date();
        String sql;
        Map m = new HashMap();
        sql = (" select a from AdditionalForm a where" + " a.retired=false ") + " and a.createdAt between :fd and :td ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        sql += createKeyWord(m);
        additionalForms = getAdditionalFormFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void calTotals(List<AdditionalForm> list) {
        for (AdditionalForm a : list) {
            totalInTime = 0.0;
            totalOutTime = 0.0;
            totalAllTime = 0.0;
            if (!(a.getTimes() == Times.All && (a.getStaffShift().getDayType() == DayType.Poya || a.getStaffShift().getDayType() == DayType.DayOff || a.getStaffShift().getDayType() == DayType.MurchantileHoliday))) {
//                totalInTime+=;
//                totalOutTime+=;
//                totalAllTime+=;
            }
        }
    }

    public void searchFormByCreatedDate() {
        Date startTime = new Date();
        String sql = "";
        Map m = new HashMap();
        sql = ((((" select a from HrForm a where " + " a.createdAt between :fd and :td") + " and ( a.staffShift.startRecord is null ") + " or  a.staffShift.endRecord is null ") + " or a.staffShift.startRecord.recordTimeStamp is null ") + " or a.staffShift.endRecord.recordTimeStamp is null ) ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        sql += createKeyWord(m);
        hrForms = hrFormFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void searchFormByShiftDate() {
        Date startTime = new Date();
        String sql = "";
        Map m = new HashMap();
        sql = ((" select a from HrForm a where " + " a.staffShift.shiftDate between :fd and :td") + " and (a.staffShift.startRecord.recordTimeStamp is null or") + " a.staffShift.endRecord.recordTimeStamp is null ) ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        sql += createKeyWord(m);
        hrForms = hrFormFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public List<HrForm> getHrForms() {
        return hrForms;
    }

    public void setHrForms(List<HrForm> hrForms) {
        this.hrForms = hrForms;
    }

    public void searchByShiftDate() {
        Date startTime = new Date();
        String sql;
        Map m = new HashMap();
        sql = (" select a from AdditionalForm a where " + " a.retired=false ") + " and a.staffShift.shiftDate between :fd and :td ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        sql += createKeyWord(m);
        additionalForms = getAdditionalFormFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void searchByApproveDate() {
        Date startTime = new Date();
        String sql;
        Map m = new HashMap();
        sql = (" select a from AdditionalForm a where " + " a.retired=false ") + " and a.approvedDate between :fd and :td ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        sql += createKeyWord(m);
        additionalForms = getAdditionalFormFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createAmmendmentTable() {
        Date startTime = new Date();

        String sql;
        Map m = new HashMap();

        sql = " select a from AdditionalForm a where "
                + " a.createdAt between :fd and :td";
//                + " and a.times=:tm ";

//        m.put("tm", Times.All);
        if (department != null) {
            sql += " and a.department=:dept ";
            m.put("dept", department);
        }

        if (staff != null) {
            sql += " and a.staff=:st ";
            m.put("st", staff);
        }

        if (approvedStaff != null) {
            sql += " and a.approvedStaff=:app ";
            m.put("app", approvedStaff);
        }

        m.put("fd", fromDate);
        m.put("td", toDate);

        additionalForms = getAdditionalFormFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        calMinitsAditional(additionalForms);
    }

    public void calMinitsAditional(List<AdditionalForm> additionalForms) {
        aditionalWithTimes = new ArrayList<>();
        for (AdditionalForm a : additionalForms) {
            AditionalWithTime awt = new AditionalWithTime();
            if (a.getFromTime() != null && a.getToTime() != null) {
                Calendar frmCal = Calendar.getInstance();
                frmCal.setTime(a.getFromTime());
                ////// // System.out.println("frmCal = " + frmCal);
                Calendar toCal = Calendar.getInstance();
                frmCal.setTime(a.getToTime());
                ////// // System.out.println("toCal = " + toCal);
                ////// // System.out.println("toCal.getTimeInMillis() = " + toCal.getTimeInMillis());
                ////// // System.out.println("frmCal.getTimeInMillis() = " + frmCal.getTimeInMillis());
                ////// // System.out.println("toCal.getTimeInMillis()-frmCal.getTimeInMillis() = " + (toCal.getTimeInMillis() - frmCal.getTimeInMillis()));
                long time = ((toCal.getTime().getTime() - frmCal.getTime().getTime()) / (1000 * 60));
                awt.setAf(a);
                awt.setTime(time);
                ////// // System.out.println("awt.getAf() = " + awt.getAf());
                ////// // System.out.println("awt.getTime() = " + awt.getTime());
                aditionalWithTimes.add(awt);
            }
        }
    }

    public void update(HrForm hrForm) {
        hrFormFacade.edit(hrForm);
    }

    public void createAmmendmentTableApprovedDate() {
        Date startTime = new Date();

        String sql;
        Map m = new HashMap();

        sql = " select a from AdditionalForm a where "
                + " a.approvedAt between :fd and :td ";

        if (department != null) {
            sql += " and a.department=:dept ";
            m.put("dept", department);
        }

        if (staff != null) {
            sql += " and a.staff=:st ";
            m.put("st", staff);
        }

        if (approvedStaff != null) {
            sql += " and a.approvedStaff=:app ";
            m.put("app", approvedStaff);
        }

        m.put("fd", fromDate);
        m.put("td", toDate);

        additionalForms = getAdditionalFormFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        calMinitsAditional(additionalForms);
    }

    public void createAmmendmentTableShiftDate() {
        Date startTime = new Date();

        String sql;
        Map m = new HashMap();

        sql = " select a from AdditionalForm a where "
                + " a.staffShift.shiftDate between :fd and :td ";

        if (department != null) {
            sql += " and a.department=:dept ";
            m.put("dept", department);
        }

        if (staff != null) {
            sql += " and a.staff=:st ";
            m.put("st", staff);
        }

        if (approvedStaff != null) {
            sql += " and a.approvedStaff=:app ";
            m.put("app", approvedStaff);
        }

        m.put("fd", fromDate);
        m.put("td", toDate);

        additionalForms = getAdditionalFormFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        calMinitsAditional(additionalForms);
    }

    public void createAmmendmentTableShiftDateExtraShift() {
        String sql;
        Map m = new HashMap();
        sql = (" select a from AdditionalForm a where " + " a.staffShift.shiftDate between :fd and :td ") + " and a.times!=:tm";
        m.put("tm", Times.All);
        if (department != null) {
            sql += " and a.department=:dept ";
            m.put("dept", department);
        }
        if (staff != null) {
            sql += " and a.staff=:st ";
            m.put("st", staff);
        }
        if (approvedStaff != null) {
            sql += " and a.approvedStaff=:app ";
            m.put("app", approvedStaff);
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        additionalForms = getAdditionalFormFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createAmmendmentTableShiftDateAdditionalShift() {
        String sql;
        Map m = new HashMap();
        sql = ((" select a from AdditionalForm a where " + " a.staffShift.shiftDate between :fd and :td ") + " and a.times=:tm") + " and a.staffShift.shift.dayType=:dtp";
        m.put("dtp", DayType.Extra);
        m.put("tm", Times.All);
        if (department != null) {
            sql += " and a.department=:dept ";
            m.put("dept", department);
        }
        if (staff != null) {
            sql += " and a.staff=:st ";
            m.put("st", staff);
        }
        if (approvedStaff != null) {
            sql += " and a.approvedStaff=:app ";
            m.put("app", approvedStaff);
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        additionalForms = getAdditionalFormFacade().findByJpql(sql, m, TemporalType.DATE);
    }

    public void createAmmendmentTableShiftDateAdditionalShiftDayOff() {
        String sql;
        Map m = new HashMap();
        sql = ((" select a from AdditionalForm a where " + " a.staffShift.shiftDate between :fd and :td ") + " and a.times=:tm ") + " and a.staffShift.shift.dayType!=:dtp";
        m.put("dtp", DayType.Extra);
        m.put("tm", Times.All);
        if (department != null) {
            sql += " and a.department=:dept ";
            m.put("dept", department);
        }
        if (staff != null) {
            sql += " and a.staff=:st ";
            m.put("st", staff);
        }
        if (approvedStaff != null) {
            sql += " and a.approvedStaff=:app ";
            m.put("app", approvedStaff);
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        additionalForms = getAdditionalFormFacade().findByJpql(sql, m, TemporalType.DATE);
    }

    public void viewAdditionalForm(AdditionalForm additionalForm) {
        date = additionalForm.getFromTime();
        fetchStaffShift(date, additionalForm.getStaff());
        currentAdditionalForm = additionalForm;
//        shift = currentAdditionalForm.getStaffShift().getShift();
    }

    public void fetchStaffShift() {
        HashMap hm = new HashMap();
        String sql = "select c from "
                + " StaffShift c"
                + " where c.retired=false "
                + " and type(c)!=:cl "
                + " and c.shift is not null "
                //                + " and c.shift.dayType!=:dtp1 "
                //                + " and c.shift.dayType!=:dtp2 "
                + " and c.shiftDate =:dt "
                + " and c.staff=:stf ";

//        hm.put("dtp1", DayType.DayOff);
//        hm.put("dtp2", DayType.SleepingDay);
        hm.put("cl", StaffShiftExtra.class);
        hm.put("dt", getDate());
        hm.put("stf", getCurrentAdditionalForm().getStaff());

        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);

        hm.clear();
        sql = "select c from "
                + " StaffShiftExtra c"
                + " where c.retired=false "
                + " and c.shiftDate =:dt "
                + " and c.staff=:stf ";
        hm.put("dt", getDate());
        hm.put("stf", getCurrentAdditionalForm().getStaff());

        staffShifts.addAll(staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE));
    }

    public void fetchStaffShiftNotNormal() {
        HashMap hm = new HashMap();
        String sql = "select c from "
                + " StaffShift c"
                + " where c.retired=false "
                + " and type(c)!=:cl "
                + " and c.shift is not null "
                + " and c.shift.dayType in :dtp "
                + " and c.shiftDate =:dt "
                + " and c.staff=:stf ";

        hm.put("dtp", Arrays.asList(new DayType[]{DayType.DayOff, DayType.Poya, DayType.PublicHoliday, DayType.MurchantileHoliday}));
        hm.put("cl", StaffShiftExtra.class);
        hm.put("dt", getDate());
        hm.put("stf", getCurrentAdditionalForm().getStaff());

        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void fetchStaffShift(Date date, Staff staff) {
        HashMap hm = new HashMap();
        String sql = ((("select c from " + " StaffShift c") + " where c.retired=false ") + " and c.shiftDate=:dt ") + " and c.staff=:stf ";
        hm.put("dt", date);
        hm.put("stf", staff);
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public List<StaffShift> getStaffShifts() {
        return staffShifts;
    }

    public void setStaffShifts(List<StaffShift> staffShifts) {
        this.staffShifts = staffShifts;
    }

    public StaffShiftFacade getStaffShiftFacade() {
        return staffShiftFacade;
    }

    public void setStaffShiftFacade(StaffShiftFacade staffShiftFacade) {
        this.staffShiftFacade = staffShiftFacade;
    }

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public void clear() {
        currentAdditionalForm = null;
        staffShifts = null;
        date = null;
        newStaffShift = false;
        additionalForms = null;
    }

    public String navigateToExtraTime() {
        clear();
        return "/hr/hr_form_staff_additional_extra?faces-redirect=true";
    }

    public String navigateToExtraShift() {
        clear();
        return "/hr/hr_form_staff_additional_shift?faces-redirect=true";
    }

    public String navigateToExtraShiftDayOff() {
        clear();
        return "/hr/hr_form_staff_additional_shift_day_off?faces-redirect=true";
    }

    public boolean errorCheckExtra() {
        if (currentAdditionalForm.getStaff() == null) {
            JsfUtil.addErrorMessage("Please Enter Staff");
            return true;
        }
        if (currentAdditionalForm.getStaffShift() == null) {
            JsfUtil.addErrorMessage("Please Enter Staff Shift");
            return true;
        }
        if (currentAdditionalForm.getCode().isEmpty()) {
            JsfUtil.addErrorMessage("Please Enter Form Number");
            return true;
        }
        if (currentAdditionalForm.getFromTime() == null) {
            JsfUtil.addErrorMessage("Please Select From Time");
            return true;
        }
        if (currentAdditionalForm.getToTime() == null) {
            JsfUtil.addErrorMessage("Please Select From Time");
            return true;
        }
        double timePeriodMinutes = CommonFunctions.dateDifferenceInMinutes(currentAdditionalForm.getFromTime(), currentAdditionalForm.getToTime());
        if ((timePeriodMinutes < 0) || (timePeriodMinutes > 1440)) {
            JsfUtil.addErrorMessage("Please Check  From Time and To Time Range");
            return true;
        }
        if (currentAdditionalForm.getApprovedStaff() == null) {
            JsfUtil.addErrorMessage("Please Select Approved Person");
            return true;
        }
        if (currentAdditionalForm.getTimes() == null) {
            JsfUtil.addErrorMessage("Please Select Time Type");
            return true;
        }
        if (date == null) {
            JsfUtil.addErrorMessage("Please Select Date");
            return true;
        }
        if ((getCurrentAdditionalForm().getTimes() != Times.All) && (currentAdditionalForm.getStaffShift() == null)) {
            JsfUtil.addErrorMessage("Please Select Staff Shiftt");
            return true;
        }
        if ((getCurrentAdditionalForm().getTimes() == Times.All) && (currentAdditionalForm.getStaffShift() != null)) {
            JsfUtil.addErrorMessage("Please Un Select Staff Shiftt");
            return true;
        }
        return false;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public boolean errorCheckShiftDayOff() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for errorCheckShiftDayOff — see lower::lir's module docs");
    }

    public boolean errorCheckShift() {
        if (currentAdditionalForm.getStaff() == null) {
            JsfUtil.addErrorMessage("Please Enter Staff");
            return true;
        }
        if (currentAdditionalForm.getCode().isEmpty()) {
            JsfUtil.addErrorMessage("Please Enter Form Number");
            return true;
        }
        if (currentAdditionalForm.getFromTime() == null) {
            JsfUtil.addErrorMessage("Please Select From Time");
            return true;
        }
        if (currentAdditionalForm.getToTime() == null) {
            JsfUtil.addErrorMessage("Please Select From Time");
            return true;
        }
        double timePeriodMinutes = CommonFunctions.dateDifferenceInMinutes(currentAdditionalForm.getFromTime(), currentAdditionalForm.getToTime());
        if ((timePeriodMinutes <= 0) || (timePeriodMinutes > 1440)) {
            JsfUtil.addErrorMessage("Please Check  From Time and To Time Range");
            return true;
        }
        if (currentAdditionalForm.getApprovedStaff() == null) {
            JsfUtil.addErrorMessage("Please Select Approved Person");
            return true;
        }
        if (currentAdditionalForm.getApprovedAt() == null) {
            JsfUtil.addErrorMessage("Please Select Approved Date");
            return true;
        }
        if ((currentAdditionalForm.getComments() == null) || "".equals(currentAdditionalForm.getComments())) {
            JsfUtil.addErrorMessage("Please Add Comment");
            return true;
        }
        if (date == null) {
            JsfUtil.addErrorMessage("Please Select Date");
            return true;
        }
        return false;
    }

    public SalaryCycle fetchCurrentSalaryCycle(Date d) {
        String sql;
        Map m = new HashMap();
        sql = (("select c from SalaryCycle c " + " where c.retired=false ") + " and c.dayOffPhFromDate<:d ") + " and c.dayOffPhToDate>:d ";
        m.put("d", d);
        return salaryCycleFacade.findFirstByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void saveAdditionalFormExtra() {
        if (errorCheckExtra()) {
            return;
        }

        currentAdditionalForm.setCreatedAt(new Date());
        currentAdditionalForm.setCreater(getSessionController().getLoggedUser());
        if (currentAdditionalForm.getId() == null) {
            getAdditionalFormFacade().create(currentAdditionalForm);
        } else {
            getAdditionalFormFacade().edit(currentAdditionalForm);
        }

        currentAdditionalForm.getStaffShift().resetExtraTime();
        currentAdditionalForm.getStaffShift().setAdditionalForm(currentAdditionalForm);
        staffShiftFacade.edit(currentAdditionalForm.getStaffShift());

        JsfUtil.addSuccessMessage("Sucessfully Saved");
        clear();
    }

    public boolean isNewStaffShift() {
        return newStaffShift;
    }

    public void setNewStaffShift(boolean newStaffShift) {
        this.newStaffShift = newStaffShift;
    }

    // TODO(body: retention_calls_stubbed_member:errorCheckShiftDayOff)
    public void saveAdditionalFormShiftDayOff() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveAdditionalFormShiftDayOff — see lower::lir's module docs");
    }

    public void saveAdditionalFormShift() {
        if (errorCheckShift()) {
            return;
        }

        Shift shift = null;

        shift = fetchShift(currentAdditionalForm.getStaff().getRoster(), DayType.Extra);

        currentAdditionalForm.setTimes(Times.All);
        currentAdditionalForm.setCreatedAt(new Date());
        currentAdditionalForm.setCreater(getSessionController().getLoggedUser());
        if (currentAdditionalForm.getId() == null) {
            getAdditionalFormFacade().create(currentAdditionalForm);
        } else {
            getAdditionalFormFacade().edit(currentAdditionalForm);
        }

        StaffShiftExtra staffShiftExtra = new StaffShiftExtra();
        staffShiftFacade.create(staffShiftExtra);

        if (currentAdditionalForm.getStaffShift() != null) {
            staffShiftExtra.copy(currentAdditionalForm.getStaffShift());

            if (staffShiftExtra.getPreviousStaffShift() != null) {
                staffShiftExtra.getPreviousStaffShift().setNextStaffShift(staffShiftExtra);

                staffShiftFacade.edit(staffShiftExtra.getPreviousStaffShift());
            }

            staffShiftExtra.setReferenceStaffShift(currentAdditionalForm.getStaffShift());

            currentAdditionalForm.getStaffShift().setRetired(true);
            currentAdditionalForm.getStaffShift().setRetiredAt(new Date());
            currentAdditionalForm.getStaffShift().setRetirer(sessionController.getLoggedUser());
            staffShiftFacade.edit(currentAdditionalForm.getStaffShift());
        }
//        } else {

        staffShiftExtra.setStaff(currentAdditionalForm.getStaff());
        staffShiftExtra.setRoster(currentAdditionalForm.getStaff().getRoster());

        if (shift != null) {
            staffShiftExtra.setShift(shift);
        }
//        }

        staffShiftExtra.setDayType(DayType.Extra);
        staffShiftExtra.setCreatedAt(new Date());
        staffShiftExtra.setCreater(sessionController.getLoggedUser());
        staffShiftExtra.setAdditionalForm(currentAdditionalForm);
        staffShiftExtra.setShiftDate(date);
        staffShiftExtra.setShiftStartTime(currentAdditionalForm.getFromTime());
        staffShiftExtra.setShiftEndTime(currentAdditionalForm.getToTime());

        staffShiftFacade.edit(staffShiftExtra);

        currentAdditionalForm.setStaffShift(staffShiftExtra);
        additionalFormFacade.edit(currentAdditionalForm);

        JsfUtil.addSuccessMessage("Sucessfully Saved");
        clear();
    }

    private Shift fetchShift(Roster roster, DayType dayType) {
        if ((dayType == null) || (roster == null)) {
            return null;
        }
        String sql = (("select s from  Shift s " + " where s.retired=false ") + " and s.roster=:rs") + " and s.dayType=:dtp ";
        HashMap hm = new HashMap();
        hm.put("rs", roster);
        hm.put("dtp", dayType);
        Shift sh = shiftFacade.findFirstByJpql(sql, hm, TemporalType.DATE);
        if (sh == null) {
            sh = new Shift();
            sh.setCreatedAt(new Date());
            sh.setCreater(sessionController.getLoggedUser());
            sh.setDayType(dayType);
            sh.setRoster(roster);
            sh.setName(dayType.toString());
            sh.setStartingTime(null);
            sh.setEndingTime(null);
            shiftFacade.create(sh);
        }
        return sh;
    }

    private Shift fetchShift(Roster roster, DayType dayType, Staff staff) {
        if ((dayType == null) || (roster == null)) {
            return null;
        }
        String sql = ((("select s from  Shift s " + " where s.retired=false ") + " and s.roster=:rs") + " and s.dayType=:dtp ") + " and s.staff=:stf";
        HashMap hm = new HashMap();
        hm.put("rs", roster);
        hm.put("dtp", dayType);
        Shift sh = shiftFacade.findFirstByJpql(sql, hm, TemporalType.DATE);
        if (sh == null) {
            sh = new Shift();
            sh.setCreatedAt(new Date());
            sh.setCreater(sessionController.getLoggedUser());
            sh.setDayType(dayType);
            sh.setRoster(roster);
            sh.setName(dayType.toString());
            sh.setStartingTime(null);
            sh.setEndingTime(null);
            shiftFacade.create(sh);
        }
        return sh;
    }

    private Shift fetchShift(Roster roster) {
        if (roster == null) {
            return null;
        }
        String sql = (("select s from  Shift s " + " where s.retired=false ") + " and s.roster=:rs") + " and (s.dayType=:dtp1 or s.dayType=:dtp2 )";
        HashMap hm = new HashMap();
        hm.put("rs", roster);
        hm.put("dtp1", DayType.DayOff);
        hm.put("dtp2", DayType.SleepingDay);
        Shift sh = shiftFacade.findFirstByJpql(sql, hm, TemporalType.DATE);
        return sh;
    }

    private Shift fetchShift(Roster roster, Date date) {
        if (roster == null) {
            return null;
        }
        String sql = (("select s from  Shift s " + " where s.retired=false ") + " and s.roster=:rs") + " and (s.dayType=:dtp1 or s.dayType=:dtp2 )";
        HashMap hm = new HashMap();
        hm.put("rs", roster);
        hm.put("dtp1", DayType.DayOff);
        hm.put("dtp2", DayType.SleepingDay);
        Shift sh = shiftFacade.findFirstByJpql(sql, hm, TemporalType.DATE);
        return sh;
    }

    public PhDateController getPhDateController() {
        return phDateController;
    }

    public void setPhDateController(PhDateController phDateController) {
        this.phDateController = phDateController;
    }

    public ShiftFacade getShiftFacade() {
        return shiftFacade;
    }

    public void setShiftFacade(ShiftFacade shiftFacade) {
        this.shiftFacade = shiftFacade;
    }

    public List<Shift> getShifts() {
        return shifts;
    }

    public void setShifts(List<Shift> shifts) {
        this.shifts = shifts;
    }

    public AdditionalForm getCurrentAdditionalForm() {
        if (currentAdditionalForm == null) {
            currentAdditionalForm = new AdditionalForm();
        }
        return currentAdditionalForm;
    }

    public void setCurrentAdditionalForm(AdditionalForm currentAdditionalForm) {
        this.currentAdditionalForm = currentAdditionalForm;
    }

    public AdditionalFormFacade getAdditionalFormFacade() {
        return additionalFormFacade;
    }

    public void setAdditionalFormFacade(AdditionalFormFacade additionalFormFacade) {
        this.additionalFormFacade = additionalFormFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public List<AdditionalForm> getAdditionalForms() {
        return additionalForms;
    }

    public void setAdditionalForms(List<AdditionalForm> additionalForms) {
        this.additionalForms = additionalForms;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public Staff getApprovedStaff() {
        return approvedStaff;
    }

    public void setApprovedStaff(Staff approvedStaff) {
        this.approvedStaff = approvedStaff;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfMonth(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfMonth(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public SystemTimeStamp getFromSystemTimeStamp() {
        if (fromSystemTimeStamp == null) {
            fromSystemTimeStamp = new SystemTimeStamp();
        }
        return fromSystemTimeStamp;
    }

    public void setFromSystemTimeStamp(SystemTimeStamp fromSystemTimeStamp) {
        this.fromSystemTimeStamp = fromSystemTimeStamp;
    }

    public SystemTimeStamp getToSystemTimeStamp() {
        if (toSystemTimeStamp == null) {
            toSystemTimeStamp = new SystemTimeStamp();
        }
        return toSystemTimeStamp;
    }

    public void setToSystemTimeStamp(SystemTimeStamp toSystemTimeStamp) {
        this.toSystemTimeStamp = toSystemTimeStamp;
    }

    public List<AditionalWithTime> getAditionalWithTimes() {
        return aditionalWithTimes;
    }

    public void setAditionalWithTimes(List<AditionalWithTime> aditionalWithTimes) {
        this.aditionalWithTimes = aditionalWithTimes;
    }

    public double getTotalInTime() {
        return totalInTime;
    }

    public void setTotalInTime(double totalInTime) {
        this.totalInTime = totalInTime;
    }

    public double getTotalOutTime() {
        return totalOutTime;
    }

    public void setTotalOutTime(double totalOutTime) {
        this.totalOutTime = totalOutTime;
    }

    public double getTotalAllTime() {
        return totalAllTime;
    }

    public void setTotalAllTime(double totalAllTime) {
        this.totalAllTime = totalAllTime;
    }

    public class AditionalWithTime {
        AdditionalForm af;
        long time;

        public AdditionalForm getAf() {
            return af;
        }

        public void setAf(AdditionalForm af) {
            this.af = af;
        }

        public long getTime() {
            return time;
        }

        public void setTime(long time) {
            this.time = time;
        }
    }
}
