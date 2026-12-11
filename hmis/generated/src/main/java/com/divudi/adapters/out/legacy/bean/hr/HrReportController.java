package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.core.data.MonthEndRecord;
import com.divudi.adapters.out.legacy.core.data.dataStructure.WeekDayWork;
import com.divudi.domain.core.data.hr.DayType;
import com.divudi.core.data.hr.DepartmentAttendance;
import com.divudi.domain.core.data.hr.FingerPrintRecordType;
import com.divudi.domain.core.data.hr.LeaveType;
import com.divudi.domain.core.data.hr.PaysheetComponentType;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.data.hr.StaffLeaveBallance;
import com.divudi.core.data.hr.StaffShiftAggrgation;
import com.divudi.core.entity.Consultant;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Form;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.FingerPrintRecord;
import com.divudi.core.entity.hr.FingerPrintRecordHistory;
import com.divudi.core.entity.hr.SalaryCycle;
import com.divudi.core.entity.hr.Shift;
import com.divudi.core.entity.hr.StaffLeave;
import com.divudi.core.entity.hr.StaffPaysheetComponent;
import com.divudi.core.entity.hr.StaffSalary;
import com.divudi.core.entity.hr.StaffSalaryComponant;
import com.divudi.core.entity.hr.StaffShift;
import com.divudi.core.entity.hr.StaffShiftExtra;
import com.divudi.core.entity.hr.StaffShiftHistory;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.FingerPrintRecordFacade;
import com.divudi.adapters.out.legacy.core.facade.FingerPrintRecordHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.FormFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.ShiftFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffLeaveFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffPaysheetComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffSalaryComponantFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffSalaryFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftHistoryFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.FinalVariables;
import com.divudi.adapters.out.legacy.ejb.HumanResourceBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.joda.time.LocalDate;
import org.joda.time.Period;
import org.joda.time.PeriodType;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class HrReportController implements Serializable {

    public HrReportController() {
    }

    @Autowired
    @Lazy
    StaffFacade staffFacade;

    @Autowired
    @Lazy
    StaffShiftFacade staffShiftFacade;

    @Autowired
    @Lazy
    ShiftFacade shiftFacade;

    @Autowired
    @Lazy
    FingerPrintRecordFacade fingerPrintRecordFacade;

    @Autowired
    @Lazy
    DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    FormFacade formFacade;

    @Autowired
    @Lazy
    InstitutionFacade institutionFacade;

    @Inject
    SessionController sessionController;

    @Inject
    ShiftFingerPrintAnalysisController shiftFingerPrintAnalysisController;

    @Inject
    StaffController staffController;

    @Inject
    HrReportController hrReportController;

    ReportKeyWord reportKeyWord;

    Date fromDate;

    Date toDate;

    Institution institution;

    double totalWorkedTime;

    DayType[] dayTypesSelected;

    List<StaffShift> staffShifts;

    List<StaffShift> staffShiftsHoliday;

    List<Staff> staffs;

    List<Shift> shiftLists;

    List<FingerPrintRecord> fingerPrintRecords;

    List<WeekDayWork> weekDayWorks;

    List<Department> selectDepartments;

    List<FingerPrintRecord> selectedFingerPrintRecords;

    List<OverTimeAllMonth> overTimeAllMonths;

    List<SummeryForMonth> summeryForMonths;

    List<BankViseSalaryAndOt> bankViseSalaryAndOts;

    List<Staff> salaryGeneratedStaffs;

    List<Staff> salaryNotGeneratedStaffs;

    List<SalaryAndDeletaedDetail> salaryAndDeletaedDetails;

    List<StaffGratuity> staffGratuitys;

    String backButtonPage;

    double total;

    private boolean blocked;

    private boolean hold;

    List<StaffLeave> staffLeaves;

    @Autowired
    @Lazy
    StaffLeaveFacade staffLeaveFacade;

    private List<StaffLeave> staffLeavesAnnual;

    private List<StaffLeave> staffLeavesCashual;

    private List<StaffLeave> staffLeavesNoPay;

    private List<StaffLeave> staffLeavesDutyLeave;

    private List<StaffLeave> staffLeavesMedical;

    private List<StaffLeave> staffLeavesMaternity1st;

    private List<StaffLeave> staffLeavesMaternity2nd;

    private List<StaffLeave> staffLeavesLieu;

    double annualEntitle;

    double annualUtilized;

    double casualEntitle;

    double casualUtilized;

    double nopayEntitle;

    double nopayUtilized;

    double dutyLeaveEntitle;

    double dutyLeaveUtilized;

    private double medicalEntitle;

    private double medicalUtilized;

    private double maternity1Entitle;

    private double maternity1Utilized;

    private double maternity2Entitle;

    private double maternity2Utilized;

    private double lieuEntitle;

    private double lieuUtilized;

    List<StaffShift> staffShiftExtraDuties;

    private List<StaffShift> staffShiftsNoPay;

    SalaryCycle salaryCycle;

    List<StaffShift> staffShiftsNormal;

    List<StaffShift> staffShiftsDayOff;

    List<StaffLeave> staffLeaveSystem;

    List<StaffLeaveBallance> staffLeaveBallances;

    double totalAttendance;

    private List<MonthEndRecord> monthEndRecords;

    List<StaffShiftAggrgation> staffShiftAggrgations;

    @Autowired
    @Lazy
    FinalVariables finalVariables;

    List<DepartmentAttendance> departmentAttendances;

    @Autowired
    @Lazy
    StaffPaysheetComponentFacade staffPaysheetComponentFacade;

    @Inject
    PhDateController phDateController;

    @Inject
    StaffSalaryController staffSalaryController;

    List<StaffSalary> staffSalarys;

    @Autowired
    @Lazy
    StaffSalaryFacade staffSalaryFacade;

    private boolean netSalary;

    private boolean otPayment;

    String chequeNo;

    List<StaffSalaryComponant> staffSalaryComponants;

    @Autowired
    @Lazy
    StaffSalaryComponantFacade staffSalaryComponantFacade;

    double totalOvertimeMinit = 0.0;

    double totalExtraDutyNormalMinute = 0.0;

    double totalRatePerMinut = 0.0;

    double totalOtValue = 0.0;

    double totalPhOtMin = 0.0;

    double totalRatePerMinutPhOt = 0.0;

    double totalPhOtValue = 0.0;

    double totalOffDayOtMin = 0.0;

    double totalRatePerMinuts = 0.0;

    double totalOffdyOtValue = 0.0;

    double totalValue = 0.0;

    double totalTransNetSalary = 0.0;

    double totalTransEpfEtfDiductableSalary = 0.0;

    double totalOverTime = 0.0;

    double totalofTotals = 0.0;

    double totaldayOffAllowance = 0.0;

    double totaldayOffCount = 0.0;

    double totalEpfStaffValue = 0.0;

    double totalEpfCompanyValue = 0.0;

    double totalEtfCompanyValue = 0.0;

    double totalBasicValue = 0.0;

    double merchantileAllowanceValueTotal = 0;

    double merchantileCountTotal = 0;

    double poyaAllowanceValueTotal = 0;

    double poyaCountTotal = 0;

    double lateNoPayAllovanceValueTotal = 0;

    double lateNoPayBasicValueTotal = 0;

    double noPayValueAllowanceTotal = 0;

    double noPayValueBasicTotal = 0;

    double lateNoPayCountTotal = 0;

    double noPayCountTotal = 0;

    List<StaffShiftHistory> staffShiftHistorys;

    @Autowired
    @Lazy
    StaffShiftHistoryFacade staffShiftHistoryFacade;

    List<FingerPrintRecordHistory> fingerPrintRecordHistorys;

    @Autowired
    @Lazy
    FingerPrintRecordHistoryFacade fingerPrintRecordHistoryFacade;
    // TODO(methods_dropped_legacy_signature: onEdit, getFile, setFile)

    // TODO(body: retention_calls_stubbed_member:createStaffLeaveDetail)
    public String fromStaffFingerprintAnalysisToStaffLeave(Date date, Staff staff) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fromStaffFingerprintAnalysisToStaffLeave — see lower::lir's module docs");
    }

    public void onEditBlockedUpdate(StaffSalary staffSalary) {
        if (staffSalary == null) {
            return;
        }
        staffSalaryFacade.edit(staffSalary);
    }

    // onEdit() not reproduced: its real signature needs org.primefaces.event.RowEditEvent — no equivalent in the target stack.

    public void listnerBlock(StaffSalary ss) {
        if (ss.isBlocked()) {
            ss.setHold(false);
            ss.setAccountNo(getSessionController().getInstitution().getAccountNo());
            ss.setBankBranch(getSessionController().getInstitution().getBankBranch());
        } else {
            ss.setAccountNo(ss.getStaff().getAccountNo());
            ss.setBankBranch(ss.getStaff().getBankBranch());
        }
    }

    public void listnerHold(StaffSalary ss) {
        if (ss.isHold()) {
            ss.setBlocked(false);
            ss.setAccountNo(getSessionController().getInstitution().getAccountNo());
            ss.setBankBranch(getSessionController().getInstitution().getBankBranch());
        } else {
            ss.setAccountNo(ss.getStaff().getAccountNo());
            ss.setBankBranch(ss.getStaff().getBankBranch());
        }
    }

    public DayType[] getDayTypesSelected() {
        return dayTypesSelected;
    }

    public void setDayTypesSelected(DayType[] dayTypesSelected) {
        this.dayTypesSelected = dayTypesSelected;
    }

    private void calculateWorkedTime() {
        totalWorkedTime = 0;

        for (StaffShift staffShift : staffShiftsNormal) {
            totalWorkedTime += staffShift.getWorkedWithinTimeFrameVarified();

        }
    }

    public double getTotalWorkedTime() {
        return totalWorkedTime;
    }

    public void setTotalWorkedTime(double totalWorkedTime) {
        this.totalWorkedTime = totalWorkedTime;
    }

    public PhDateController getPhDateController() {
        return phDateController;
    }

    public void setPhDateController(PhDateController phDateController) {
        this.phDateController = phDateController;
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public List<FingerPrintRecord> getSelectedFingerPrintRecords() {
        return selectedFingerPrintRecords;
    }

    public void setSelectedFingerPrintRecords(List<FingerPrintRecord> selectedFingerPrintRecords) {
        this.selectedFingerPrintRecords = selectedFingerPrintRecords;
    }

    public StaffSalaryFacade getStaffSalaryFacade() {
        return staffSalaryFacade;
    }

    public void setStaffSalaryFacade(StaffSalaryFacade staffSalaryFacade) {
        this.staffSalaryFacade = staffSalaryFacade;
    }

    public void delete(StaffLeave ss) {
        if (ss == null) {
            return;
        }

        Form form = ss.getForm();
        if (form != null) {
            form.setRetired(true);
            form.setRetiredAt(new Date());
            form.setRetireComments(ss.getRetireComments());
            form.setRetirer(sessionController.getLoggedUser());
            formFacade.edit(form);
        }

        ss.setRetired(true);
        ss.setRetiredAt(new Date());
        ss.setRetirer(sessionController.getLoggedUser());
        staffLeaveFacade.edit(ss);

        StaffShift staffShift = ss.getStaffShift();

        if (staffShift != null) {
            staffShift.setAutoLeave(false);
            staffShift.setConsiderForEarlyOut(false);
            staffShift.setConsiderForLateIn(false);
            staffShift.resetLeaveData(ss.getLeaveType());
            staffShift.calLeaveTime();
            staffShiftFacade.edit(staffShift);

            String sql = "Select s from StaffShift s "
                    + " where s.retired=false "
                    + " and s.referenceStaffShiftLateIn=:ref "
                    + " and s.considerForLateIn=true ";
            HashMap hm = new HashMap();
            hm.put("ref", staffShift);
            List<StaffShift> list = staffShiftFacade.findByJpql(sql, hm);
            if (list != null) {
                for (StaffShift s : list) {
                    s.setConsiderForLateIn(false);
                    staffShiftFacade.edit(s);
                }
            }

            sql = "Select s from StaffShift s "
                    + " where s.retired=false "
                    + " and s.referenceStaffShiftEarlyOut=:ref "
                    + " and s.considerForEarlyOut=true ";
            hm = new HashMap();
            hm.put("ref", staffShift);
            list = staffShiftFacade.findByJpql(sql, hm);
            if (list != null) {
                for (StaffShift s : list) {
                    s.setConsiderForEarlyOut(false);
                    staffShiftFacade.edit(s);
                }
            }

        }
    }

    public List<StaffShift> getStaffShiftsHoliday() {
        return staffShiftsHoliday;
    }

    public void setStaffShiftsHoliday(List<StaffShift> staffShiftsHoliday) {
        this.staffShiftsHoliday = staffShiftsHoliday;
    }

    public StaffPaysheetComponentFacade getStaffPaysheetComponentFacade() {
        return staffPaysheetComponentFacade;
    }

    public void setStaffPaysheetComponentFacade(StaffPaysheetComponentFacade staffPaysheetComponentFacade) {
        this.staffPaysheetComponentFacade = staffPaysheetComponentFacade;
    }

    public FormFacade getFormFacade() {
        return formFacade;
    }

    public void setFormFacade(FormFacade formFacade) {
        this.formFacade = formFacade;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public List<Department> getSelectDepartments() {
        return selectDepartments;
    }

    public void setSelectDepartments(List<Department> selectDepartments) {
        this.selectDepartments = selectDepartments;
    }

    public void crateDepartmentList() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        String sql = ((" select i from Department i " + " where i.retired=false ") + " and i.institution=:ins ") + " order by i.name ";
        HashMap hm = new HashMap();
        hm.put("ins", institution);
        selectDepartments = departmentFacade.findByJpql(sql, hm);
    }

    public List<WeekDayWork> getWeekDayWorks() {
        return weekDayWorks;
    }

    public void setWeekDayWorks(List<WeekDayWork> weekDayWorks) {
        this.weekDayWorks = weekDayWorks;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public HumanResourceBean getHumanResourceBean() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getHumanResourceBean — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void setHumanResourceBean(HumanResourceBean humanResourceBean) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setHumanResourceBean — see lower::lir's module docs");
    }

    public ShiftFacade getShiftFacade() {
        return shiftFacade;
    }

    public void setShiftFacade(ShiftFacade shiftFacade) {
        this.shiftFacade = shiftFacade;
    }

    public void createFingerPrintRecordLogged() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = createFingerPrintQuary(hm);
        sql += " and ss.fingerPrintRecordType=:ftp " + " and ss.verifiedRecord.staffShift is not null ";
        hm.put("ftp", FingerPrintRecordType.Logged);
        sql += " order by ss.staff.codeInterger,ss.recordTimeStamp ";
        fingerPrintRecords = fingerPrintRecordFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void createFingerPrintRecordAll() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = createFingerPrintQuary(hm);
        sql += " and ss.fingerPrintRecordType=:ftp ";
        hm.put("ftp", FingerPrintRecordType.Logged);
        sql += " order by ss.staff.codeInterger,ss.recordTimeStamp ";
        fingerPrintRecords = fingerPrintRecordFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    public List<Staff> getStaffs() {
        return staffs;
    }

    public void setStaffs(List<Staff> staffs) {
        this.staffs = staffs;
    }

    public void createFingerPrintRecordVarifiedAll() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = createFingerPrintQuary(hm);
        sql += " and ss.fingerPrintRecordType=:ftp " + " and ss.staffShift is not null ";
        hm.put("ftp", FingerPrintRecordType.Varified);
        sql += " order by ss.staff.codeInterger,ss.recordTimeStamp ";
        fingerPrintRecords = fingerPrintRecordFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void approve() {
        Date startTime = new Date();

        if (selectedFingerPrintRecords == null) {
            JsfUtil.addErrorMessage("Select Fingerprint");
            return;
        }

        for (FingerPrintRecord fpr : selectedFingerPrintRecords) {
            fpr.setApproved(true);
            fpr.setApprovedAt(new Date());
            fpr.setApprover(sessionController.getLoggedUser());
            fingerPrintRecordFacade.edit(fpr);
        }
    }

    public void createFingerPrintNotApproved() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = createFingerPrintQuary(hm);
        hm.put("to", CommonFunctions.getEndOfDay(toDate));
        sql += (" and ss.fingerPrintRecordType=:ftp " + " and ss.approved=false ") + " and ss.staffShift is not null ";
        hm.put("ftp", FingerPrintRecordType.Varified);
        sql += " order by ss.staff.codeInterger,ss.recordTimeStamp ";
        fingerPrintRecords = fingerPrintRecordFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public void createFingerPrintApproved() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = createFingerPrintQuary(hm);
        hm.put("to", CommonFunctions.getEndOfDay(toDate));
        sql += (" and ss.fingerPrintRecordType=:ftp " + " and ss.approved=true ") + " and ss.staffShift is not null ";
        hm.put("ftp", FingerPrintRecordType.Varified);
        sql += " order by ss.staff.codeInterger,ss.recordTimeStamp ";
        fingerPrintRecords = fingerPrintRecordFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public void createFingerPrintRecordVarifiedWithLogged() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = createFingerPrintQuary(hm);
        sql += (" and ss.fingerPrintRecordType=:ftp " + " and ss.staffShift is not null ") + " and ss.loggedRecord is not null ";
        hm.put("ftp", FingerPrintRecordType.Varified);
        sql += " order by ss.staff.codeInterger,ss.recordTimeStamp ";
        fingerPrintRecords = fingerPrintRecordFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void createFingerPrintRecordVarifiedWithOutLogged() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = createFingerPrintQuary(hm);
        sql += (((" and ss.fingerPrintRecordType=:ftp  " + " and ss.staffShift is not null ") + " and ss.loggedRecord is null ") + " and (ss.comments!=:nx") + " and ss.comments!=:pr)";
        hm.put("ftp", FingerPrintRecordType.Varified);
        hm.put("nx", "(NEW PREV)");
        hm.put("pr", "(NEW NEXT)");
        sql += " order by ss.staff.codeInterger,ss.recordTimeStamp ";
        fingerPrintRecords = fingerPrintRecordFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void createFingerPrintRecordNoShiftSetted() {
        Date startTime = new Date();
        HashMap hm = new HashMap();
        String sql = "";
        sql = ((("select ss from FingerPrintRecord ss " + " where ss.retired=false ") + " and ss.verifiedRecord.staffShift is null ") + " and ss.recordTimeStamp between :frm  and :to ") + " and ss.fingerPrintRecordType=:ftp";
        hm.put("ftp", FingerPrintRecordType.Logged);
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        sql += " order by ss.staff.codeInterger,ss.recordTimeStamp";
        fingerPrintRecords = fingerPrintRecordFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public void createFingerPrintQuary(String sql, HashMap hm) {
        sql = ("select ss from FingerPrintRecord ss" + " where ss.retired=false") + " and ss.recordTimeStamp between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getShift() != null) {
            sql += " and ss.staffShift.shift=:sh";
            hm.put("sh", getReportKeyWord().getShift());
        }
    }

    public String createFingerPrintQuary(HashMap hm) {
        String sql = "";
        sql = ("select ss from FingerPrintRecord ss" + " where ss.retired=false") + " and ss.recordTimeStamp between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getShift() != null) {
            sql += " and ss.staffShift.shift=:sh";
            hm.put("sh", getReportKeyWord().getShift());
        }
        return sql;
    }

    public void createStaffListAll() {
        String sql;
        HashMap hm = new HashMap();
        sql = (("select ss from Staff ss " + " where ss.retired=false ") + " and ss.codeInterger!=0 ") + " order by ss.codeInterger ";
        staffs = getStaffFacade().findByJpql(sql);
    }

    public void createStaffList() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        String sql;
        HashMap hm = new HashMap();
        sql = ("select ss from Staff ss " + " where ss.retired=false ") + " and ss.codeInterger!=0 ";
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.department=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staffCategory=:stfCat ";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getSpeciality() != null) {
            sql += " and ss.speciality=:spc ";
            hm.put("spc", getReportKeyWord().getSpeciality());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.designation=:des ";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        sql += " order by ss.codeInterger ";
        staffs = getStaffFacade().findByJpql(sql, hm);
    }

    public void createRetiedStaffs() {
        int i=0;
        if (getReportKeyWord().getString().equals("0")) {
            i=3;
        }
        if (getReportKeyWord().getString().equals("1")) {
            i=6;
        }
        if (getReportKeyWord().getString().equals("2")) {
            i=9;
        }
        if (getReportKeyWord().getString().equals("3")) {
            i=12;
        }
        //System.out.println("i = " + i);
        fetchCheckStaffRetierd(i);
    }

    public void listnerCheckStaffRetierd() {
        int months = 3;
        List<Staff> staffs = fetchCheckStaffRetierd(months);

        String st = "\n";
        for (Staff s : staffs) {
            st += s.getPerson().getName() + " - " + s.getCodeInterger() + ", \n";
        }
        //System.out.println("st = " + st);
        if (!staffs.isEmpty()) {
            JsfUtil.addErrorMessage("This Employes Retierd within " + months + " Months (" + st + ")");
        }
    }

    public List<Staff> fetchCheckStaffRetierd(int months) {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        Calendar f = Calendar.getInstance();
        f.setTime(new Date());
        f.set(Calendar.HOUR, 0);
        f.set(Calendar.MINUTE, 0);
        f.set(Calendar.SECOND, 0);
        Calendar t = Calendar.getInstance();
        t.setTime(new Date());
        t.add(Calendar.MONTH, months);
        t.set(Calendar.HOUR, 23);
        t.set(Calendar.MINUTE, 59);
        t.set(Calendar.SECOND, 59);
        String sql;
        HashMap m = new HashMap();
        sql = (("select ss from Staff ss " + " where ss.retired=false ") + " and ss.dateRetired between :fd and :td ") + " order by ss.codeInterger ";
        m.put("fd", f.getTime());
        m.put("td", t.getTime());
        staffs = getStaffFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
        return staffs;
    }

    public String createStaffShiftQuary(HashMap hm) {
        String sql = "";
        sql = ((("select ss from StaffShift ss " + " where ss.retired=false ") + " and ss.shift is not null ") + " and ss.workedWithinTimeFrameVarified!=0") + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getEmployeeStatus() != null) {
            sql += " and ss.staff.employeeStatus=:empStat ";
            hm.put("empStat", getReportKeyWord().getEmployeeStatus());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getShift() != null) {
            sql += " and ss.shift=:sh ";
            hm.put("sh", getReportKeyWord().getShift());
        }
        return sql;
    }

    public String createStaffSalaryQuary(HashMap hm) {
        String sql = "";
        sql = ("select ss from StaffSalary ss " + " where ss.retired=false ") + " and ss.salaryCycle=:scl ";
        if (blocked == true) {
            sql += " and ss.blocked=true";
        }
        if (hold == true) {
            sql += " and ss.hold=true";
        }
        hm.put("scl", getReportKeyWord().getSalaryCycle());
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getEmployeeStatus() != null) {
            sql += " and ss.staff.employeeStatus=:est ";
            hm.put("est", getReportKeyWord().getEmployeeStatus());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getBank() != null) {
            sql += " and ss.bankBranch=:bk ";
            hm.put("bk", getReportKeyWord().getBank());
        }
        if (getReportKeyWord().getInstitutionBank() != null) {
            sql += " and ss.bankBranch.institution=:insbk ";
            hm.put("insbk", getReportKeyWord().getInstitutionBank());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.department=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.staff.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        return sql;
    }

    public String createStaffSalaryQuaryEPF(HashMap hm) {
        String sql = "";
        sql = ("select ss from StaffSalary ss " + " where ss.retired=false ") + " and ss.salaryCycle=:scl ";
        if (blocked == true) {
            sql += " and ss.blocked=true ";
        } else {
            sql += " and (ss.blocked=false or ss.blocked is null) ";
        }
        if (hold == true) {
            sql += " and ss.hold=true";
        }
        hm.put("scl", getReportKeyWord().getSalaryCycle());
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getEmployeeStatus() != null) {
            sql += " and ss.staff.employeeStatus=:est ";
            hm.put("est", getReportKeyWord().getEmployeeStatus());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getBank() != null) {
            sql += " and ss.bankBranch=:bk ";
            hm.put("bk", getReportKeyWord().getBank());
        }
        if (getReportKeyWord().getInstitutionBank() != null) {
            sql += " and ss.bankBranch.institution=:insbk ";
            hm.put("insbk", getReportKeyWord().getInstitutionBank());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.department=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.staff.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        return sql;
    }

    public String createStaffSalaryDeletedQuary(HashMap hm, Staff s) {
        String sql = "";
        sql = ("select ss from StaffSalary ss " + " where ss.salaryCycle=:scl ") + " and ss.staff=:stf ";
        if (blocked == true) {
            sql += " and ss.blocked=true ";
        }
        if (hold == true) {
            sql += " and ss.hold=true ";
        }
        hm.put("scl", getReportKeyWord().getSalaryCycle());
        hm.put("stf", s);
        if (getReportKeyWord().getEmployeeStatus() != null) {
            sql += " and ss.staff.employeeStatus=:est ";
            hm.put("est", getReportKeyWord().getEmployeeStatus());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getBank() != null) {
            sql += " and ss.bankBranch=:bk ";
            hm.put("bk", getReportKeyWord().getBank());
        }
        if (getReportKeyWord().getInstitutionBank() != null) {
            sql += " and ss.bankBranch.institution=:insbk ";
            hm.put("insbk", getReportKeyWord().getInstitutionBank());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.department=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.staff.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        sql += " order by ss.staff.codeInterger ";
        return sql;
    }

    public List<Institution> getBanks() {
        Map m = new HashMap();
        String sql;
        sql = (("select distinct(ss.bankBranch.institution) from StaffSalary ss " + " where ss.retired=false ") + " and ss.salaryCycle=:scl ") + " and ss.bankBranch is not null ";
        m.put("scl", getReportKeyWord().getSalaryCycle());
        return institutionFacade.findByJpql(sql, m);
    }

    public void createBankSummeryTable() {
        bankViseSalaryAndOts = new ArrayList<>();
        //System.out.println("staffSalarys.size() = " + staffSalarys.size());
        totalTransNetSalary = 0.0;
        totalOverTime = 0.0;
        for (Institution b : getBanks()) {
            BankViseSalaryAndOt bvsao = new BankViseSalaryAndOt();

            if (b == null) {
                continue;
            }
            bvsao.setBank(b);
            bvsao.setStringBank(b.getName());
            //System.out.println("b = " + b);
            double nettotal = 0.0;
            double netot = 0.0;
            for (StaffSalary ss : staffSalarys) {
                if (ss.getBankBranch() == null) {
                    continue;
                }
                if (ss.getBankBranch().getInstitution() == null) {
                    continue;
                }
                if (ss.getBankBranch().getInstitution().equals(b)) {
                    if (otPayment && netSalary) {
                        nettotal += ss.getTransNetSalry();
                        netot += (ss.getTransExtraDutyValue() + ss.getOverTimeValue());
                    } else if (!otPayment && netSalary) {
                        nettotal += ss.getTransNetSalry();
                    } else if (otPayment && !netSalary) {
                        netot += (ss.getTransExtraDutyValue() + ss.getOverTimeValue());
                    }

                }
            }
            bvsao.setNetSalary(nettotal);
            bvsao.setNetOt(netot);
            if (bvsao.getBank() != null || (bvsao.getNetSalary() == 0.0 && bvsao.getNetOt() == 0.0)) {
                bankViseSalaryAndOts.add(bvsao);
            }
            totalTransNetSalary += bvsao.getNetSalary();
            totalOverTime += bvsao.getNetOt();
        }
        BankViseSalaryAndOt bvsaonull = new BankViseSalaryAndOt();
        bvsaonull.setStringBank("No Bank");
        bvsaonull.setBank(new Institution());
        double nettotal = 0.0;
        double netot = 0.0;
        for (StaffSalary ss : staffSalarys) {
            if (ss.getBankBranch() == null) {
                if (otPayment && netSalary) {
                    nettotal += ss.getTransNetSalry();
                    netot += (ss.getTransExtraDutyValue() + ss.getOverTimeValue());
                } else if (!otPayment && netSalary) {
                    nettotal += ss.getTransNetSalry();
                } else if (otPayment && !netSalary) {
                    netot += (ss.getTransExtraDutyValue() + ss.getOverTimeValue());
                }

            }
        }
        bvsaonull.setNetSalary(nettotal);
        bvsaonull.setNetOt(netot);
        if (bvsaonull.getBank() != null || (bvsaonull.getNetSalary() == 0.0 && bvsaonull.getNetOt() == 0.0)) {
            bankViseSalaryAndOts.add(bvsaonull);
        }
        totalTransNetSalary += bvsaonull.getNetSalary();
        totalOverTime += bvsaonull.getNetOt();
        //System.out.println("bankViseSalaryAndOts.size() = " + bankViseSalaryAndOts.size());
    }

    public String createStaffSalaryComponentQuary(HashMap hm) {
        String sql = "";
        sql = (("select ss from StaffSalaryComponant ss " + " where ss.retired=false ") + " and ss.salaryCycle=:scl ") + " and ss.staffSalary.blocked=false ";
        hm.put("scl", getReportKeyWord().getSalaryCycle());
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staffSalary.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getPaysheetComponent() != null) {
            sql += " and ss.staffPaysheetComponent.paysheetComponent=:pt ";
            hm.put("pt", getReportKeyWord().getPaysheetComponent());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staffSalary.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getBank() != null) {
            sql += " and ss.staffSalary.staff.bankBranch=:bk ";
            hm.put("bk", getReportKeyWord().getBank());
        }
        if (getReportKeyWord().getInstitutionBank() != null) {
            sql += " and ss.staffPaysheetComponent.bankBranch.institution=:ibk ";
            hm.put("ibk", getReportKeyWord().getInstitutionBank());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staffSalary.department=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staffSalary.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staffSalary.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.staffSalary.staff.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().isBool1()) {
            sql += " and ss.lastEditedAt is not null " + " and ss.lastEditor is not null ";
        }
        return sql;
    }

    public String createStaffSalaryComponentQuarySpe(HashMap hm) {
        String sql = "";
        sql = ("select ss from StaffSalaryComponant ss " + " where ss.retired=false ") + " and ss.staffSalary.blocked=false ";
        if (getReportKeyWord().getSalaryCycle() != null) {
            sql += " and ss.salaryCycle=:scl ";
            hm.put("scl", getReportKeyWord().getSalaryCycle());
        }
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staffSalary.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getPaysheetComponent() != null) {
            sql += " and ss.staffPaysheetComponent.paysheetComponent=:pt ";
            hm.put("pt", getReportKeyWord().getPaysheetComponent());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staffSalary.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getBank() != null) {
            sql += " and ss.staffSalary.staff.bankBranch=:bk ";
            hm.put("bk", getReportKeyWord().getBank());
        }
        if (getReportKeyWord().getInstitutionBank() != null) {
            sql += " and ss.staffPaysheetComponent.bankBranch.institution=:ibk ";
            hm.put("ibk", getReportKeyWord().getInstitutionBank());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staffSalary.department=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staffSalary.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staffSalary.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.staffSalary.staff.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().isBool1()) {
            sql += " and ss.lastEditedAt is not null " + " and ss.lastEditor is not null ";
        }
        return sql;
    }

    public List<Institution> createBanks() {
        Map hm = new HashMap();
        String sql = "";
        sql = ((((("select distinct(ss.staffPaysheetComponent.bankBranch.institution) " + " from StaffSalaryComponant ss ") + " where ss.retired=false ") + " and ss.salaryCycle=:scl ") + " and ss.staffSalary.blocked=false ") + " and ss.staffPaysheetComponent.bankBranch is not null ") + " and ss.staffPaysheetComponent.bankBranch.institution is not null ";
        hm.put("scl", getReportKeyWord().getSalaryCycle());
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staffSalary.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getPaysheetComponent() != null) {
            sql += " and ss.staffPaysheetComponent.paysheetComponent=:pt ";
            hm.put("pt", getReportKeyWord().getPaysheetComponent());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staffSalary.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staffSalary.department=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.staffSalary.staff.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        return institutionFacade.findByJpql(sql, hm);
    }

    public double createBankTotal(Institution i) {
        Map hm = new HashMap();
        String sql = "";
        sql = (((("select sum(ss.etfCompanyValue + ss.epfCompanyValue + ss.epfValue + ss.componantValue) " + " from StaffSalaryComponant ss ") + " where ss.retired=false ") + " and ss.salaryCycle=:scl ") + " and ss.staffSalary.blocked=false ") + " and ss.staffPaysheetComponent.bankBranch.institution=:i ";
        hm.put("i", i);
        hm.put("scl", getReportKeyWord().getSalaryCycle());
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staffSalary.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getPaysheetComponent() != null) {
            sql += " and ss.staffPaysheetComponent.paysheetComponent=:pt ";
            hm.put("pt", getReportKeyWord().getPaysheetComponent());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staffSalary.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staffSalary.department=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.staffSalary.staff.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        return staffSalaryComponantFacade.findDoubleByJpql(sql, hm);
    }

    public String createStaffShiftExtraQuary(HashMap hm) {
        String sql = "";
        sql = ("select ss from StaffShiftExtra ss " + " where ss.retired=false ") + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getShift() != null) {
            sql += " and ss.shift=:sh ";
            hm.put("sh", getReportKeyWord().getShift());
        }
        return sql;
    }

    public FingerPrintRecordFacade getFingerPrintRecordFacade() {
        return fingerPrintRecordFacade;
    }

    public void setFingerPrintRecordFacade(FingerPrintRecordFacade fingerPrintRecordFacade) {
        this.fingerPrintRecordFacade = fingerPrintRecordFacade;
    }

    public List<StaffLeave> getStaffLeaves() {
        return staffLeaves;
    }

    public void setStaffLeaves(List<StaffLeave> staffLeaves) {
        this.staffLeaves = staffLeaves;
    }

    public StaffLeaveFacade getStaffLeaveFacade() {
        return staffLeaveFacade;
    }

    public void setStaffLeaveFacade(StaffLeaveFacade staffLeaveFacade) {
        this.staffLeaveFacade = staffLeaveFacade;
    }

    public void createStaffLeave() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = ("select ss from StaffLeave ss " + " where ss.retired=false ") + " and ss.leaveDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getLeaveType() != null) {
            List<LeaveType> list = getReportKeyWord().getLeaveType().getLeaveTypes();
            sql += " and ss.leaveType in :ltp ";
            hm.put("ltp", list);
        }
        sql += " order by ss.form.code,ss.staff.codeInterger ";
        staffLeaves = staffLeaveFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void createStaffLeaveSystem() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = ("select ss from StaffLeaveSystem ss " + " where ss.retired=false ") + " and ss.leaveDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getLeaveType() != null) {
            List<LeaveType> list = getReportKeyWord().getLeaveType().getLeaveTypes();
            sql += " and ss.leaveType in :ltp ";
            hm.put("ltp", list);
        }
        sql += " order by ss.staff.codeInterger";
        staffLeaves = staffLeaveFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public List<StaffLeave> createStaffLeaveSystem(Staff s, Date fd, Date td) {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (("select ss from StaffLeaveSystem ss " + " where ss.retired=false ") + " and ss.leaveDate between :frm  and :to ") + " and ss.staff=:stf ";
        hm.put("stf", s);
        hm.put("frm", fd);
        hm.put("to", td);
        return staffLeaveFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double getAnnualEntitle() {
        return annualEntitle;
    }

    public void setAnnualEntitle(double annualEntitle) {
        this.annualEntitle = annualEntitle;
    }

    public double getAnnualUtilized() {
        return annualUtilized;
    }

    public void setAnnualUtilized(double annualUtilized) {
        this.annualUtilized = annualUtilized;
    }

    public List<Shift> getShiftLists() {
        return shiftLists;
    }

    public void setShiftLists(List<Shift> shiftLists) {
        this.shiftLists = shiftLists;
    }

    public List<StaffShift> getStaffShiftExtraDuties() {
        return staffShiftExtraDuties;
    }

    public void setStaffShiftExtraDuties(List<StaffShift> staffShiftExtraDuties) {
        this.staffShiftExtraDuties = staffShiftExtraDuties;
    }

    public SalaryCycle getSalaryCycle() {
        return salaryCycle;
    }

    public void setSalaryCycle(SalaryCycle salaryCycle) {
        this.salaryCycle = salaryCycle;
    }

    public List<StaffShift> getStaffShiftsNormal() {
        return staffShiftsNormal;
    }

    public void setStaffShiftsNormal(List<StaffShift> staffShiftsNormal) {
        this.staffShiftsNormal = staffShiftsNormal;
    }

    public List<StaffShift> getStaffShiftsDayOff() {
        return staffShiftsDayOff;
    }

    public void setStaffShiftsDayOff(List<StaffShift> staffShiftsDayOff) {
        this.staffShiftsDayOff = staffShiftsDayOff;
    }

    public void reset() {
        if (staffShiftsNormal != null) {
            for (StaffShift s : staffShiftsNormal) {
                if (s.isConsiderForEarlyOut()
                        || s.isConsiderForLateIn()
                        || s.isAutoLeave()) {
                    s.setConsiderForEarlyOut(false);
                    s.setConsiderForLateIn(false);
                    s.setAutoLeave(false);

                }
                s.setLeaveType(null);
                staffShiftFacade.edit(s);
            }
        }

        if (staffLeaveSystem != null) {
            for (StaffLeave s : staffLeaveSystem) {
                s.setRetired(true);
                s.setRetiredAt(new Date());
                s.setRetirer(sessionController.getLoggedUser());
                staffLeaveFacade.edit(s);
            }
        }
    }

    public void resetSystemLeave() {
        String sql = "select s from StaffLeaveSystem s "
                + " where s.retired=false";
        List<StaffLeave> list = staffLeaveFacade.findByJpql(sql);

        for (StaffLeave s : list) {
            if (s.getStaffShift() != null) {
                if (s.getStaffShift().isConsiderForEarlyOut()
                        || s.getStaffShift().isConsiderForLateIn()
                        || s.getStaffShift().isAutoLeave()) {
                    s.getStaffShift().setConsiderForEarlyOut(false);
                    s.getStaffShift().setConsiderForLateIn(false);
                    s.getStaffShift().setAutoLeave(false);

                }
                s.getStaffShift().setLeaveType(null);
                staffShiftFacade.edit(s.getStaffShift());
            }

            s.setRetired(true);
            s.setRetiredAt(new Date());
            s.setRetirer(sessionController.getLoggedUser());
            staffLeaveFacade.edit(s);

            if (s.getForm() != null) {
                s.getForm().setRetired(true);
                s.getForm().setRetiredAt(new Date());
                s.getForm().setRetirer(sessionController.getLoggedUser());
                formFacade.edit(s.getForm());
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void createStaffWrokedDetail() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStaffWrokedDetail — see lower::lir's module docs");
    }

    public List<StaffLeave> getStaffLeaveSystem() {
        return staffLeaveSystem;
    }

    public void setStaffLeaveSystem(List<StaffLeave> staffLeaveSystem) {
        this.staffLeaveSystem = staffLeaveSystem;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void createStaffLeaveDetail() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStaffLeaveDetail — see lower::lir's module docs");
    }

    public List<StaffLeave> createStaffLeave(LeaveType leaveType, Staff staff, Date fromDate, Date toDate) {
        if ((leaveType == null) || (staff == null)) {
            return null;
        }
        String sql = "";
        HashMap hm = new HashMap();
        sql = (((("select ss from StaffLeave ss " + " where ss.retired=false ") + " and ss.form.retired=false ") + " and ss.leaveDate between :frm  and :to ") + " and ss.staff=:stf") + " and ss.leaveType in :ltp ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        hm.put("stf", staff);
        hm.put("ltp", leaveType.getLeaveTypes());
        return staffLeaveFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public List<StaffLeaveBallance> getStaffLeaveBallances() {
        return staffLeaveBallances;
    }

    public void setStaffLeaveBallances(List<StaffLeaveBallance> staffLeaveBallances) {
        this.staffLeaveBallances = staffLeaveBallances;
    }

    public void createStaffLeaveAggregate() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = (("select new com.divudi.core.data.hr.StaffLeaveBallance(ss.staff,ss.leaveType,sum(ss.qty)) " + " from StaffLeave ss ") + " where ss.retired=false ") + " and ss.leaveDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getLeaveType() != null) {
            List<LeaveType> list = getReportKeyWord().getLeaveType().getLeaveTypes();
            sql += " and ss.leaveType in :ltp ";
            hm.put("ltp", list);
        }
        sql += " group by ss.staff,ss.leaveType" + " order by ss.staff.codeInterger,ss.leaveType ";
        staffLeaveBallances = (List<StaffLeaveBallance>) ((Object) (staffLeaveFacade.findAggregates(sql, hm, TemporalType.DATE)));
    }

    public void createStaffAttendanceAggregate() {
        Date startTime = new Date();

        String sql = "";

        HashMap hm = new HashMap();
        sql = "select new com.divudi.core.data.hr.DepartmentAttendance(ss.staff.workingDepartment,"
                + "FUNC('Date',ss.shiftDate),count(distinct(ss.staff))) "
                + " from StaffShift ss "
                + " where ss.retired=false "
                + " and (ss.startRecord.recordTimeStamp is not null "
                + " and ss.endRecord.recordTimeStamp is not null ) "
                + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);

        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }

        if (getReportKeyWord().getSex() != null) {
            sql += " and ss.staff.person.sex=:sx ";
            hm.put("sx", getReportKeyWord().getStaff());
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }

        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }

        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }

        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }

        sql += " group by FUNC('Date',ss.shiftDate),ss.staff.workingDepartment"
                + " order by ss.shiftDate,ss.staff.workingDepartment.name";

        departmentAttendances = (List<DepartmentAttendance>) (Object) staffLeaveFacade.findAggregates(sql, hm, TemporalType.DATE);
        calTotal();
    }

    public double getTotalAttendance() {
        return totalAttendance;
    }

    public void setTotalAttendance(double totalAttendance) {
        this.totalAttendance = totalAttendance;
    }

    private void calTotal() {
        totalAttendance = 0;

        if (departmentAttendances == null) {
            return;
        }
        for (DepartmentAttendance d : departmentAttendances) {
            totalAttendance += d.getPresent();
        }
    }

    private List<Staff> fetchStaff() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (("select distinct(ss.staff)" + " from StaffShift ss ") + " where ss.retired=false ") + " and ss.shiftStartTime between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        sql += " order by ss.staff.codeInterger";
        return staffFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    private List<Staff> fetchStaff(Date f, Date t) {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (("select distinct(ss.staff)" + " from StaffShift ss ") + " where ss.retired=false ") + " and ss.shiftStartTime between :frm  and :to ";
        hm.put("frm", f);
        hm.put("to", t);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        sql += " order by ss.staff.codeInterger";
        return staffFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    private long fetchWorkedDays(Staff staff) {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (((((((("select count(distinct(FUNC('Date',ss.shiftDate)))" + " from StaffShift ss ") + " where ss.retired=false") + " and ss.staff=:stf ") + " and (") + "   (ss.startRecord.recordTimeStamp is not null ") + "   and ss.endRecord.recordTimeStamp is not null)") + "   or ss.leaveType is not null") + " )") + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        hm.put("stf", staff);
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        return staffFacade.findLongByJpql(sql, hm, TemporalType.DATE);
    }

    public long fetchWorkedDays(Staff staff, Date fd, Date td) {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (((((((("select count(distinct(FUNC('Date',ss.shiftDate)))" + " from StaffShift ss ") + " where ss.retired=false") + " and ss.staff=:stf ") + " and (") + "   (ss.startRecord.recordTimeStamp is not null ") + "   and ss.endRecord.recordTimeStamp is not null)") + "   or ss.leaveType is not null") + " )") + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fd);
        hm.put("to", td);
        hm.put("stf", staff);
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        return staffFacade.findLongByJpql(sql, hm, TemporalType.DATE);
    }

    private void fetchWorkedTimeTemporary(Staff staff) {
        String sql = "";

//                + " sum(ss.workedWithinTimeFrameVarified+ss.leavedTime),"
//                + " sum(ss.extraTimeFromStartRecordVarified+ss.extraTimeFromEndRecordVarified),"
//                + " sum((ss.extraTimeFromStartRecordVarified+ss.extraTimeFromEndRecordVarified)*ss.multiplyingFactorOverTime*ss.overTimeValuePerSecond)
        HashMap hm = new HashMap();
        sql = "select ss from StaffShift ss "
                + " where ss.retired=false "
                + " and type(ss)!=:tp"
                + " and ss.staff=:stf"
                + " and ss.dayType not in :dtp "
                + " and ss.shiftDate between :frm  and :to ";
        //System.out.println("hm = " + hm);
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        hm.put("tp", StaffShiftExtra.class);
        hm.put("stf", staff);
        hm.put("dtp", Arrays.asList(new DayType[]{DayType.DayOff, DayType.MurchantileHoliday, DayType.SleepingDay, DayType.Poya}));

        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }

        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }

        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }

        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }

        sql += " order by ss.id ";
        //System.out.println("sql = " + sql);

        List<StaffShift> sss = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);

        for (StaffShift ss : sss) {
            //System.out.println("ss = " + ss.getId());
            //System.out.println("ss.workedWithinTimeFrameVarified() = " + ss.getWorkedWithinTimeFrameVarified());
            //System.out.println("ss.leavedTime = " + ss.getLeavedTime());
            //System.out.println("ss.extraTimeFromStartRecordVarified = " + ss.getExtraTimeFromStartRecordVarified());
            //System.out.println("ss.extraTimeFromEndRecordVarified = " + ss.getExtraTimeFromEndRecordVarified());
            //System.out.println("ss.multiplyingFactorOverTime = " + ss.getMultiplyingFactorOverTime());
        }
    }

    private List<Object[]> fetchWorkedTime(Staff staff) {
        String sql = "";

        HashMap hm = new HashMap();
        sql = "select ss.dayOfWeek,"
                + " sum(ss.workedWithinTimeFrameVarified+ss.leavedTime),"
                + " sum(ss.extraTimeFromStartRecordVarified+ss.extraTimeFromEndRecordVarified),"
                + " sum((ss.extraTimeFromStartRecordVarified+ss.extraTimeFromEndRecordVarified)*ss.multiplyingFactorOverTime*ss.overTimeValuePerSecond)"
                + " from StaffShift ss "
                + " where ss.retired=false "
                + " and type(ss)!=:tp"
                + " and ss.staff=:stf"
                //                + " and ss.leavedTime=0 "
                + " and ss.dayType not in :dtp "
                //                + " and ((ss.startRecord.recordTimeStamp is not null "
                //                + " and ss.endRecord.recordTimeStamp is not null) "
                //                + " or (ss.leaveType is not null) ) "
                + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        hm.put("tp", StaffShiftExtra.class);
        hm.put("stf", staff);
        hm.put("dtp", Arrays.asList(new DayType[]{DayType.DayOff, DayType.MurchantileHoliday, DayType.SleepingDay, DayType.Poya}));

        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }

        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }

        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }

        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }

        sql += " group by ss.dayOfWeek "
                + " order by ss.dayOfWeek,ss.staff.codeInterger ";
        return staffShiftFacade.findAggregates(sql, hm, TemporalType.TIMESTAMP);
    }

    private List<Object[]> fetchWorkedTimeByDateOnly(Staff staff) {
        String sql = "";

        HashMap hm = new HashMap();
        sql = "select ss.dayOfWeek,"
                + " sum(ss.workedWithinTimeFrameVarified+ss.leavedTime+ss.leavedTimeOther),"
                + " sum(ss.extraTimeFromStartRecordVarified+ss.extraTimeFromEndRecordVarified),"
                + " sum((ss.extraTimeFromStartRecordVarified+ss.extraTimeFromEndRecordVarified)*ss.multiplyingFactorOverTime*ss.overTimeValuePerSecond), "
                + " ss, "
                + " sum(ss.leavedTime+ss.leavedTimeOther)"
                + " from StaffShift ss "
                + " where ss.retired=false "
                + " and type(ss)!=:tp"
                + " and ss.staff=:stf"
                //                + " and ss.leavedTime=0 "
                + " and ss.dayType not in :dtp "
                //                + " and ((ss.startRecord.recordTimeStamp is not null "
                //                + " and ss.endRecord.recordTimeStamp is not null) "
                //                + " or (ss.leaveType is not null) ) "
                + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        hm.put("tp", StaffShiftExtra.class);
        hm.put("stf", staff);
        hm.put("dtp", Arrays.asList(new DayType[]{DayType.DayOff, DayType.MurchantileHoliday, DayType.SleepingDay, DayType.Poya}));

        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }

        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }

        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }

        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }

        sql += " group by ss.dayOfWeek "
                + " order by ss.dayOfWeek,ss.staff.codeInterger ";
        return staffShiftFacade.findAggregates(sql, hm, TemporalType.DATE);
    }

    private List<Object[]> fetchWorkedTimeByDateOnly(Staff staff, Date f, Date t) {
        String sql = "";

        HashMap hm = new HashMap();
        sql = "select ss.dayOfWeek,"
                + " sum(ss.workedWithinTimeFrameVarified+ss.leavedTime+ss.leavedTimeOther),"
                + " sum(ss.extraTimeFromStartRecordVarified+ss.extraTimeFromEndRecordVarified),"
                + " sum((ss.extraTimeFromStartRecordVarified+ss.extraTimeFromEndRecordVarified)*ss.multiplyingFactorOverTime*ss.overTimeValuePerSecond), "
                + " ss, "
                + " sum(ss.leavedTime+ss.leavedTimeOther),"
                + " sum(ss.workedWithinTimeFrameVarified),"
                + " sum(ss.dayOfWeek)"
                + " from StaffShift ss "
                + " where ss.retired=false "
                + " and type(ss)!=:tp"
                + " and ss.staff=:stf"
                //                + " and ss.leavedTime=0 "
                + " and ss.dayType not in :dtp "
                //                + " and ((ss.startRecord.recordTimeStamp is not null "
                //                + " and ss.endRecord.recordTimeStamp is not null) "
                //                + " or (ss.leaveType is not null) ) "
                + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", f);
        hm.put("to", t);
        hm.put("tp", StaffShiftExtra.class);
        hm.put("stf", staff);
        hm.put("dtp", Arrays.asList(new DayType[]{DayType.DayOff, DayType.MurchantileHoliday, DayType.SleepingDay, DayType.Poya}));

        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }

        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }

        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }

        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }

        sql += " group by ss.dayOfWeek "
                + " order by ss.dayOfWeek,ss.staff.codeInterger ";
        return staffShiftFacade.findAggregates(sql, hm, TemporalType.DATE);
    }

    private List<StaffShift> fetchWorkedShifts(Staff staff, Date f, Date t) {
        String sql = "";

        HashMap hm = new HashMap();
        sql = "select ss from StaffShift ss "
                + " where ss.retired=false "
                + " and type(ss)!=:tp"
                + " and ss.staff=:stf"
                + " and ss.dayType not in :dtp "
                + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", f);
        hm.put("to", t);
        hm.put("tp", StaffShiftExtra.class);
        hm.put("stf", staff);
        hm.put("dtp", Arrays.asList(new DayType[]{DayType.DayOff, DayType.MurchantileHoliday, DayType.SleepingDay, DayType.Poya}));

        sql += " order by ss.dayOfWeek,ss.staff.codeInterger ";
        return staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    private List<Object[]> fetchStaffShiftData() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = ((((((((((((((("select ss.staff," + " sum(ss.earlyInVarified),") + " sum(ss.earlyOutVarified),") + " sum(ss.workedWithinTimeFrameVarified),") + " sum(ss.workedOutSideTimeFrameVarified),") + " sum(ss.workedTimeVarified),") + " sum(ss.lateInVarified),") + " sum(ss.lateOutVarified),") + " sum(ss.extraTimeFromStartRecordVarified),") + " sum(ss.extraTimeFromEndRecordVarified),") + " sum(ss.extraTimeCompleteRecordVarified),") + "sum(ss.leavedTime),") + " sum(ss.leavedTimeNoPay),") + " sum(ss.leavedTimeOther)") + " from StaffShift ss ") + " where ss.retired=false ") + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        sql += " group by ss.staff " + " order by ss.staff.codeInterger";
        return staffShiftFacade.findAggregates(sql, hm, TemporalType.DATE);
    }

    private long fetchExtraDutyDays(Staff staff) {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (((("select count(distinct(FUNC('Date',ss.shiftDate)))" + " from StaffShift ss ") + " where ss.retired=false") + " and ss.staff=:stf ") + " and (ss.extraTimeFromStartRecordVarified+ss.extraTimeFromEndRecordVarified)>0") + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        hm.put("stf", staff);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        return staffFacade.findLongByJpql(sql, hm, TemporalType.DATE);
    }

    private long fetchExtraDutyDays(Staff staff, Date fd, Date td) {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (((("select count(distinct(FUNC('Date',ss.shiftDate)))" + " from StaffShift ss ") + " where ss.retired=false") + " and ss.staff=:stf ") + " and (ss.extraTimeFromStartRecordVarified+ss.extraTimeFromEndRecordVarified)>0") + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fd);
        hm.put("to", td);
        hm.put("stf", staff);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        return staffFacade.findLongByJpql(sql, hm, TemporalType.DATE);
    }

    private long fetchLateDays(Staff staff) {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (((("select count(distinct(FUNC('Date',ss.shiftDate)))" + " from StaffShift ss ") + " where ss.retired=false") + " and ss.staff=:stf ") + " and (ss.lateInVarified)>0 ") + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        hm.put("stf", staff);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        return staffFacade.findLongByJpql(sql, hm, TemporalType.DATE);
    }

    private long fetchLateDays(Staff staff, Date fd, Date td) {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (((("select count(distinct(FUNC('Date',ss.shiftDate)))" + " from StaffShift ss ") + " where ss.retired=false") + " and ss.staff=:stf ") + " and (ss.lateInVarified)>0 ") + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fd);
        hm.put("to", td);
        hm.put("stf", staff);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        return staffFacade.findLongByJpql(sql, hm, TemporalType.DATE);
    }

    private long fetchDayOff(Staff staff) {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (((("select count(distinct(FUNC('Date',ss.shiftDate)))" + " from StaffShift ss ") + " where ss.retired=false") + " and ss.staff=:stf ") + " and ss.shift.dayType=:dtp") + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        hm.put("stf", staff);
        hm.put("dtp", DayType.DayOff);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        return staffFacade.findLongByJpql(sql, hm, TemporalType.DATE);
    }

    private long fetchWorkedDays(Staff staff, DayType dayType, boolean fullShifts, boolean halfShift) {
        String sql = "";
        HashMap hm = new HashMap();
        sql = (((((("select count(distinct(FUNC('Date',ss.shiftDate)))" + " from StaffShift ss ") + " where ss.retired=false") + " and ss.staff=:stf ") + " and ss.dayType=:dtp") + " and ( ss.startRecord.recordTimeStamp is not null ") + " and ss.endRecord.recordTimeStamp is not null ) ") + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        hm.put("stf", staff);
        hm.put("dtp", dayType);
        if (fullShifts && halfShift) {
        } else {
            if (fullShifts) {
                sql += " and ss.shift.halfShift = false ";
            } else {
                if (halfShift) {
                    sql += " and ss.shift.halfShift = true ";
                }
            }
        }
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        return staffFacade.findLongByJpql(sql, hm, TemporalType.DATE);
    }

    private long fetchWorkedDays(Staff staff, DayType dayType, boolean fullShifts, boolean halfShift, Date fd, Date td, boolean leaveLeavePoya) {
        String sql = "";

        HashMap hm = new HashMap();
        sql = "select count(distinct(FUNC('Date',ss.shiftDate)))"
                + " from StaffShift ss "
                + " where ss.retired=false"
                + " and ss.staff=:stf "
                + " and ss.dayType=:dtp"
                + " and ( ss.startRecord.recordTimeStamp is not null "
                + " and ss.endRecord.recordTimeStamp is not null ) "
                //                + " or (ss.leaveType is not null) ) "
                + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fd);
        hm.put("to", td);
        hm.put("stf", staff);
        hm.put("dtp", dayType);
//2246740
        if (dayType == DayType.Poya || dayType == DayType.MurchantileHoliday) {
            if (leaveLeavePoya) {
                sql += " and ss.lieuAllowed=true ";
            } else {
                sql += " and ss.lieuAllowed!=true ";
            }
        }
        if (dayType == DayType.DayOff) {
            sql += " and type(ss)=:class "; //only get add forms for day off
            hm.put("class", StaffShiftExtra.class);
        }
        if (fullShifts && halfShift) {

        } else if (fullShifts) {
            sql += " and ss.shift.halfShift = false ";
        } else if (halfShift) {
            sql += " and ss.shift.halfShift = true ";
        }

        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.staff.workingDepartment.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }

        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }

        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }

        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }

//        StaffShift ss;
//        sql += " group by FUNC('Date',ss.shiftDate)";
        return staffFacade.findLongByJpql(sql, hm, TemporalType.DATE);
    }

    private double fetchWorkedDays(Staff staff, DayType dayType) {
        long fs = fetchWorkedDays(staff, dayType, true, false);
        long hs = fetchWorkedDays(staff, dayType, false, true);
        double fullAndHald = fs + (hs * .5);
        return fullAndHald;
    }

    private double fetchWorkedDays(Staff staff, DayType dayType, Date fd, Date td, boolean leaveLeavePoya) {
        long fs = fetchWorkedDays(staff, dayType, true, false, fd, td, leaveLeavePoya);
        long hs = fetchWorkedDays(staff, dayType, false, true, fd, td, leaveLeavePoya);
        double fullAndHald = fs + (hs * .5);
        return fullAndHald;
    }

    public FinalVariables getFinalVariables() {
        return finalVariables;
    }

    public void setFinalVariables(FinalVariables finalVariables) {
        this.finalVariables = finalVariables;
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void createMonthEndReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createMonthEndReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void createMonthEndReportNew() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createMonthEndReportNew — see lower::lir's module docs");
    }

    public String fromWeekelyOverTimeReportToStaffFingerPrintAnalysis(Staff staff) {
        shiftFingerPrintAnalysisController.setFromDate(fromDate);
        shiftFingerPrintAnalysisController.setToDate(toDate);
        shiftFingerPrintAnalysisController.setStaff(staff);
        shiftFingerPrintAnalysisController.makeTableNull();
        shiftFingerPrintAnalysisController.createShiftTableByStaff();
        shiftFingerPrintAnalysisController.setBackButtonIsActive(true);
        shiftFingerPrintAnalysisController.setBackButtonPage("/hr/hr_report_month_end_work_time_miniuts");
        return "/hr/hr_shift_table_finger_print_by_staff";
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void createMonthEndWorkTimeReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createMonthEndWorkTimeReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createMonthEndWorkTimeReport)
    public void createMonthEndWorkTimeReportForMonth() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createMonthEndWorkTimeReportForMonth — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public List<WeekDayWork> createMonthEndWorkTimeReport(Date frDate, Date tDate, int j) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createMonthEndWorkTimeReport — see lower::lir's module docs");
    }

    public void setSummeryTableForMonth(OverTimeAllMonth otam, int count) {
        if (count == 1) {
            for (WeekDayWork weekDayWork : otam.getDayWorks()) {
                SummeryForMonth summeryForMonth = new SummeryForMonth();
                summeryForMonth.setStaff(weekDayWork.getStaff());
                summeryForMonth.setWeek1(weekDayWork.getTotal());
                summeryForMonth.setTotal(summeryForMonth.getTotal() + summeryForMonth.getWeek1());
                summeryForMonth.setOverTime(weekDayWork.getOverTime());
                summeryForMonth.setBasicPerSecond(weekDayWork.getBasicPerSecond());
                summeryForMonths.add(summeryForMonth);
            }
        } else {
            switch (count) {
                case 2:
                    int i = 0;
                    for (WeekDayWork weekDayWork : otam.getDayWorks()) {
                        summeryForMonths.get(i).setWeek2(weekDayWork.getTotal());
                        summeryForMonths.get(i).setTotal(summeryForMonths.get(i).getTotal() + summeryForMonths.get(i).getWeek2());
                        summeryForMonths.get(i).setOverTime(summeryForMonths.get(i).getOverTime() + weekDayWork.getOverTime());
                        i++;
                    }
                    break;
                case 3:
                    i = 0;
                    for (WeekDayWork weekDayWork : otam.getDayWorks()) {
                        summeryForMonths.get(i).setWeek3(weekDayWork.getTotal());
                        summeryForMonths.get(i).setTotal(summeryForMonths.get(i).getTotal() + summeryForMonths.get(i).getWeek3());
                        summeryForMonths.get(i).setOverTime(summeryForMonths.get(i).getOverTime() + weekDayWork.getOverTime());
                        i++;
                    }
                    break;
                case 4:
                    i = 0;
                    for (WeekDayWork weekDayWork : otam.getDayWorks()) {
                        summeryForMonths.get(i).setWeek4(weekDayWork.getTotal());
                        summeryForMonths.get(i).setTotal(summeryForMonths.get(i).getTotal() + summeryForMonths.get(i).getWeek4());
                        summeryForMonths.get(i).setOverTime(summeryForMonths.get(i).getOverTime() + weekDayWork.getOverTime());
                        i++;
                    }
                    break;
                case 5:
                    i = 0;
                    for (WeekDayWork weekDayWork : otam.getDayWorks()) {
                        summeryForMonths.get(i).setWeek5(weekDayWork.getTotal());
                        summeryForMonths.get(i).setTotal(summeryForMonths.get(i).getTotal() + summeryForMonths.get(i).getWeek5());
                        summeryForMonths.get(i).setOverTime(summeryForMonths.get(i).getOverTime() + weekDayWork.getOverTime());
                        i++;
                    }
                    break;
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void createMonthEndWorkTimeReportBySalaryGenerationMethod() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createMonthEndWorkTimeReportBySalaryGenerationMethod — see lower::lir's module docs");
    }

    public void createMonthEndStaffShiftReport() {
        Date startTime = new Date();

        List<Object[]> list = fetchStaffShiftData();
        staffShifts = new ArrayList<>();
        for (Object[] obj : list) {
            StaffShift s = new StaffShift();
            Staff staff = (Staff) obj[0];
            Double earlyInVarified = (Double) obj[1];
            Double earlyOutVarified = (Double) obj[2];
            Double workedWithinTimeFrameVarified = (Double) obj[3];
            Double workedOutSideTimeFrameVarified = (Double) obj[4];
            Double workedTimeVarified = (Double) obj[5];
            Double lateInVarified = (Double) obj[6];
            Double lateOutVarified = (Double) obj[7];
            Double extraTimeFromStartRecordVarified = (Double) obj[8];
            Double extraTimeFromEndRecordVarified = (Double) obj[9];
            Double extraTimeCompleteRecordVarified = (Double) obj[10];
            Double leavedTime = (Double) obj[11];
            Double leavedTimeNoPay = (Double) obj[12];
            Double leavedTimeOther = (Double) obj[13];

            s.setStaff(staff);
            s.setEarlyInVarified(earlyInVarified == null ? 0 : earlyInVarified);
            s.setEarlyOutVarified(earlyOutVarified == null ? 0 : earlyOutVarified);
            s.setWorkedWithinTimeFrameVarified(workedWithinTimeFrameVarified == null ? 0 : workedWithinTimeFrameVarified);
            s.setWorkedOutSideTimeFrameVarified(workedOutSideTimeFrameVarified == null ? 0 : workedOutSideTimeFrameVarified);
            s.setWorkedTimeVarified(workedTimeVarified == null ? 0 : workedTimeVarified);
            s.setLateInVarified(lateInVarified == null ? 0 : lateInVarified);
            s.setLateOutVarified(lateOutVarified == null ? 0 : lateOutVarified);
            s.setExtraTimeFromStartRecordVarified(extraTimeFromStartRecordVarified == null ? 0 : extraTimeFromStartRecordVarified);
            s.setExtraTimeFromEndRecordVarified(extraTimeFromEndRecordVarified == null ? 0 : extraTimeFromEndRecordVarified);
            s.setExtraTimeCompleteRecordVarified(extraTimeCompleteRecordVarified == null ? 0 : extraTimeCompleteRecordVarified);
            s.setLeavedTime(leavedTime == null ? 0 : leavedTime);
            s.setLeavedTimeNoPay(leavedTimeNoPay == null ? 0 : leavedTimeNoPay);
            s.setLeavedTimeOther(leavedTimeOther == null ? 0 : leavedTimeOther);

            staffShifts.add(s);
        }
    }

    public void createMonthEndWorkTimeReportNoPay() {
        Date startTime = new Date();

        Long dateCount = CommonFunctions.getDayCount(getFromDate(), getToDate());
        Long numOfWeeks = dateCount / 7;
        List<Staff> staffList = fetchStaff();
        weekDayWorks = new ArrayList<>();
        for (Staff stf : staffList) {
            WeekDayWork weekDayWork = new WeekDayWork();
            weekDayWork.setStaff(stf);
            List<Object[]> list = fetchWorkedTime(stf);

            for (Object[] obj : list) {
                Integer dayOfWeek = (Integer) obj[0];
                Double value = (Double) obj[1];

                if (value == null) {
                    value = 0.0;
                }

                if (dayOfWeek == null) {
                    dayOfWeek = -1;
                }
                switch (dayOfWeek) {
                    case Calendar.SUNDAY:
                        weekDayWork.setSunDay(value);
                        break;
                    case Calendar.MONDAY:
                        weekDayWork.setMonDay(value);
                        break;
                    case Calendar.TUESDAY:
                        weekDayWork.setTuesDay(value);
                        break;
                    case Calendar.WEDNESDAY:
                        weekDayWork.setWednesDay(value);
                        break;
                    case Calendar.THURSDAY:
                        weekDayWork.setThursDay(value);
                        break;
                    case Calendar.FRIDAY:
                        weekDayWork.setFriDay(value);
                        break;
                    case Calendar.SATURDAY:
                        weekDayWork.setSaturDay(value);
                        break;
                }

                weekDayWork.setTotal(weekDayWork.getTotal() + value);
            }

            double normalWorkTime = numOfWeeks * stf.getWorkingTimeForNoPayPerWeek() * 60 * 60;
            double noPays = weekDayWork.getTotal() - normalWorkTime;

            if (noPays < 0) {
                weekDayWork.setNoPay(noPays);
                weekDayWorks.add(weekDayWork);
            }

        }
    }

    public List<StaffShiftAggrgation> getStaffShiftAggrgations() {
        return staffShiftAggrgations;
    }

    public void setStaffShiftAggrgations(List<StaffShiftAggrgation> staffShiftAggrgations) {
        this.staffShiftAggrgations = staffShiftAggrgations;
    }

    public void createStaffWorkingTime() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = ((("select new com.divudi.core.data.hr.StaffShiftAggrgation(ss.staff," + "sum(ss.workedWithinTimeFrameVarified),sum(ss.leavedTime+ss.leavedTimeOther)) ") + " from StaffShift ss ") + " where ss.retired=false ") + " and ss.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        sql += " group by ss.staff " + " order by ss.staff.codeInterger";
        staffShiftAggrgations = (List<StaffShiftAggrgation>) ((Object) (staffLeaveFacade.findAggregates(sql, hm, TemporalType.DATE)));
    }

    public void createStaffWorkingTimeBelow28() {
        createStaffWorkingTime();
        if (staffShiftAggrgations == null) {
            return;
        }

        Long datRange = CommonFunctions.getDayCount(getFromDate(), getToDate());
        Long mul = datRange / 7;
        double maxLimitInSec = mul * finalVariables.getMinimumWorkingHourPerWeek() * 60 * 60;
        List<StaffShiftAggrgation> list = new ArrayList<>();

        for (StaffShiftAggrgation ssa : staffShiftAggrgations) {
            double sum = 0;

            if (ssa.getWorkingTime() != null) {
                sum += ssa.getWorkingTime();
            }

            if (ssa.getLeavedTime() != null) {
                sum += ssa.getLeavedTime();
            }

            if (sum < maxLimitInSec) {
                list.add(ssa);
            }
        }

        staffShiftAggrgations = list;
    }

    public List<DepartmentAttendance> getDepartmentAttendances() {
        return departmentAttendances;
    }

    public void setDepartmentAttendances(List<DepartmentAttendance> departmentAttendances) {
        this.departmentAttendances = departmentAttendances;
    }

    public void updateStaffPaySheetComponent() {
        String sql = " Select s"
                + "  From StaffPaysheetComponent s"
                + " where s.staffPaySheetComponentValue=0 ";

        List<StaffPaysheetComponent> list = staffPaysheetComponentFacade.findByJpql(sql);

        if (list == null) {
            return;
        }
        for (StaffPaysheetComponent spc : list) {
            spc.setStaffPaySheetComponentValue(spc.getStaffPaySheetComponentValue());
            staffPaysheetComponentFacade.edit(spc);
        }
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void updateOverTimeValuePerSecond() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateOverTimeValuePerSecond — see lower::lir's module docs");
    }

    public void updateHoliday() {
        String sql = "select s from StaffShift s"
                + " where s.startRecord.recordTimeStamp is not null "
                + " and s.endRecord.recordTimeStamp is not null";
        List<StaffShift> list = staffShiftFacade.findByJpql(sql);
        if (list == null) {
            return;
        }

        int i = 0;
        for (StaffShift ss : list) {

            //
            DayType dayType = ss.getDayType();

            //System.out.println("ss.getDayType() = " + ss.getDayType());

            ss.setDayType(null);

            DayType dtp;
            if (dayType != null || dayType == DayType.DayOff) {
                dtp = dayType;
            } else {
                dtp = phDateController.getHolidayType(ss.getShiftDate());
            }
            //

            ss.setDayType(dtp);
            if (dtp == null) {
                if (ss.getShift() != null) {
                    ss.setDayType(ss.getShift().getDayType());
                }
            } else {
            }
            staffShiftFacade.edit(ss);
        }
    }

    public void updateAutomaticData() {
        String sql = "select s from StaffLeaveSystem s ";

        List<StaffLeave> list = staffLeaveFacade.findByJpql(sql);
        if (list == null) {
            return;
        }

        for (StaffLeave ss : list) {
            ss.setRetired(true);
            ss.setRetireComments("Deleted By System");
            staffLeaveFacade.edit(ss);

            if (ss.getForm() != null) {
                ss.getForm().setRetired(true);
                ss.getForm().setRetireComments("Deleted By System");
                formFacade.edit(ss.getForm());
            }
        }

        sql = "select s from StaffShift s"
                + " where  (s.considerForEarlyOut=true "
                + " or s.considerForLateIn=true "
                + " or s.referenceStaffShiftLateIn is not null "
                + " or s.referenceStaffShiftEarlyOut is not null "
                + " or s.referenceStaffShift is not null )";

        List<StaffShift> list2 = staffShiftFacade.findByJpql(sql);
        if (list2 == null) {
            return;
        }

        for (StaffShift s : list2) {
            s.setConsiderForEarlyOut(false);
            s.setConsiderForLateIn(false);
            s.setAutoLeave(false);
            s.setLeaveType(null);
            staffShiftFacade.edit(s);
        }
    }

    public void updateStaffPaysheetComponent() {
        String sql = "select s from StaffPaysheetComponent s "
                + " where s.retired=false ";

        List<StaffPaysheetComponent> staffPaysheetComponents = staffPaysheetComponentFacade.findByJpql(sql);

        if (staffPaysheetComponents == null) {
            return;
        }

        for (StaffPaysheetComponent spc : staffPaysheetComponents) {
            if (spc.getStaffPaySheetComponentValue() != 0) {
                continue;
            }

            if (spc.getModifiedValue() != 0) {
                spc.setStaffPaySheetComponentValue(spc.getModifiedValue());
            } else {
                spc.setStaffPaySheetComponentValue(spc.getCreatedValue());
            }

            staffPaysheetComponentFacade.edit(spc);
        }
    }

    // TODO(body: retention_calls_stubbed_member:setOT)
    public void updateLateLeaveData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateLateLeaveData — see lower::lir's module docs");
    }

    public void createStaffShift() {
        Date startTime = new Date();
//        if(Arrays.asList(dayTypesSelected).isEmpty() ){
//            JsfUtil.addErrorMessage("Select Day Type");
//            return;
//        }
        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffShiftQuary(hm);
//        StaffShift ss = new StaffShift();
//        ss.getDayType();
        if (dayTypesSelected != null && !Arrays.asList(dayTypesSelected).isEmpty()) {
            sql += " and ss.dayType in :dts ";
            hm.put("dts", Arrays.asList(dayTypesSelected));
        }

        sql += " order by ss.staff.codeInterger,ss.shiftDate ";
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
        calWorkedTimeTotal(staffShifts);
    }

    private void calWorkedTimeTotal(List<StaffShift> list) {
        if (list == null) {
            return;
        }
        totalWorkedTime = 0;
        for (StaffShift s : list) {
            totalWorkedTime += s.getWorkedWithinTimeFrameVarified();
        }
    }

    public void createStaffShiftWorked() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffShiftQuary(hm);
        sql += " and ss.startRecord.recordTimeStamp is not null " + " and ss.endRecord.recordTimeStamp is not null ";
        sql += " order by ss.staff.codeInterger ";
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void createStaffShiftLieAllowed() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffShiftQuary(hm);
        sql += " and ss.lieuAllowed=true ";
        sql += " order by ss.staff.codeInterger ";
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void createStaffShiftLieAllowedWorked() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffShiftQuary(hm);
        sql += (" and ss.lieuAllowed=true " + "  and ss.startRecord.recordTimeStamp is not null ") + " and ss.endRecord.recordTimeStamp is not null ";
        sql += " order by ss.staff.codeInterger ";
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public List<StaffSalary> getStaffSalarys() {
        return staffSalarys;
    }

    public void setStaffSalarys(List<StaffSalary> staffSalarys) {
        this.staffSalarys = staffSalarys;
    }

    public void createStaffSalaryNetSalary() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        netSalary = true;
        otPayment = false;
        createStaffSalary();
    }

    public void createStaffSalaryNetSalarySummeryByBank() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        getReportKeyWord().setBank(null);
        getReportKeyWord().setInstitutionBank(null);
        createStaffSalaryNetSalary();
        createBankSummeryTable();
    }

    public void createStaffSalaryOtPayment() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        netSalary = false;
        otPayment = true;
        createStaffSalary();
    }

    public void createStaffSalaryOtPaymentSummeryByBank() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        getReportKeyWord().setBank(null);
        getReportKeyWord().setInstitutionBank(null);
        createStaffSalaryOtPayment();
        createBankSummeryTable();
    }

    public void createStaffSalaryNetAndOtPayment() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        netSalary = true;
        otPayment = true;
        createStaffSalary();
    }

    public void createStaffSalaryNetAndOtPaymentSummeryByBank() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        getReportKeyWord().setBank(null);
        getReportKeyWord().setInstitutionBank(null);
        createStaffSalaryNetAndOtPayment();
        createBankSummeryTable();
    }

    public void createStaffSalary() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        //System.out.println("Creating Staff Salary");
        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffSalaryQuary(hm);
        sql += " order by ss.staff.codeInterger ";
        //System.out.println("sql = " + sql);
        //System.out.println("hm = " + hm);
        staffSalarys = staffSalaryFacade.findByJpql(sql, hm, TemporalType.DATE);
        calTotalNoPay();
        calTableTotal(staffSalarys);
    }

    public void createStaffSalaryEPF() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        //System.out.println("Creating Staff Salary");
        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffSalaryQuaryEPF(hm);
        sql += " order by ss.staff.codeInterger ";
        //System.out.println("sql = " + sql);
        //System.out.println("hm = " + hm);
        staffSalarys = staffSalaryFacade.findByJpql(sql, hm, TemporalType.DATE);
        calTotalNoPay();
        calTableTotal(staffSalarys);
        fetchWorkDays(staffSalarys);
    }

    public void fetchWorkDays(List<StaffSalary> staffSalarys) {
        for (StaffSalary ss : staffSalarys) {
            //System.out.println("s.getPerson().getName() = " + ss.getStaff().getPerson().getName());
            ss.getStaff().setTransWorkedDays(hrReportController.fetchWorkedDays(ss.getStaff(), ss.getSalaryCycle().getDayOffPhFromDate(), ss.getSalaryCycle().getDayOffPhToDate()));
        }
    }

    public void createStaffSalaryGenereateOrNotStaffTable() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        salaryGeneratedStaffs = fetchOnlySalaryGeneratedStaff();
        staffController.setReportKeyWord(getReportKeyWord());
        staffController.createActiveStaffTable(getReportKeyWord().getSalaryCycle().getDayOffPhFromDate());
        salaryNotGeneratedStaffs = staffController.getStaffWithCode();
        salaryNotGeneratedStaffs.removeAll(salaryGeneratedStaffs);
    }

    public List<Staff> fetchOnlySalaryGeneratedStaff() {
        String sql;
        HashMap hm = new HashMap();
        sql = ("select ss.staff from StaffSalary ss " + " where ss.retired=false ") + " and ss.salaryCycle=:scl ";
        if (blocked == true) {
            sql += " and ss.blocked=true";
        }
        if (hold == true) {
            sql += " and ss.hold=true";
        }
        hm.put("scl", getReportKeyWord().getSalaryCycle());
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getEmployeeStatus() != null) {
            sql += " and ss.staff.employeeStatus=:est ";
            hm.put("est", getReportKeyWord().getEmployeeStatus());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and ss.institution=:ins ";
            hm.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getBank() != null) {
            sql += " and ss.bankBranch=:bk ";
            hm.put("bk", getReportKeyWord().getBank());
        }
        if (getReportKeyWord().getInstitutionBank() != null) {
            sql += " and ss.bankBranch.institution=:insbk ";
            hm.put("insbk", getReportKeyWord().getInstitutionBank());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.department=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.staff.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        sql += " order by ss.staff.codeInterger ";
        return getStaffFacade().findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public String getChequeNo() {
        return chequeNo;
    }

    public void setChequeNo(String chequeNo) {
        this.chequeNo = chequeNo;
    }

    public void update() {
        if (staffSalarys == null) {
            return;
        }

        for (StaffSalary staffSalary : staffSalarys) {
            if (netSalary && otPayment) {
                staffSalary.setChequeNumberSalaryAndOverTime(chequeNo);
            } else if (netSalary && !otPayment) {
                staffSalary.setChequeNumberSalary(chequeNo);
            } else if (!netSalary && otPayment) {
                staffSalary.setChequeNumberOverTime(chequeNo);
            }

            staffSalaryFacade.edit(staffSalary);
            JsfUtil.addSuccessMessage("Updated.");
        }
    }

    public void createStaffSalaryComponent() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffSalaryComponentQuary(hm);
        sql += " order by ss.staffSalary.staff.codeInterger ";
        staffSalaryComponants = staffSalaryComponantFacade.findByJpql(sql, hm, TemporalType.DATE);
        total = 0.0;
        for (StaffSalaryComponant ssc : staffSalaryComponants) {
            total += ssc.getComponantValue();
        }
    }

    public void createStaffSalaryComponentSpecial() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        if (getReportKeyWord().getSalaryCycle() == null) {
            if (getReportKeyWord().getStaff() == null || getReportKeyWord().getPaysheetComponent() == null) {
                JsfUtil.addErrorMessage("You Must Select Staff And Paysheet Component");
                return;
            }
        }

        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffSalaryComponentQuarySpe(hm);
        sql += " order by ss.staffSalary.staff.codeInterger ";
        staffSalaryComponants = staffSalaryComponantFacade.findByJpql(sql, hm, TemporalType.DATE);
        total = 0.0;
        for (StaffSalaryComponant ssc : staffSalaryComponants) {
            total += ssc.getComponantValue();
        }
    }

    public void createStaffSalaryComponentSummeryBankVise() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        if (getReportKeyWord().getPaysheetComponent() == null) {
            JsfUtil.addErrorMessage("Please Select Paysheet Component");
            return;
        }
        bankViseSalaryAndOts = new ArrayList<>();
        totalValue = 0.0;
        for (Institution i : createBanks()) {
            if (i != null) {
                double netTotal = createBankTotal(i);
                //System.out.println("i.getName() = " + i.getName());
                //System.out.println("netTotal = " + netTotal);
                BankViseSalaryAndOt bvsao = new BankViseSalaryAndOt();
                bvsao.setBank(i);
                bvsao.setNetSalary(netTotal);
                bankViseSalaryAndOts.add(bvsao);
                totalValue += netTotal;
            }
        }
    }

    public void createStaffSalaryDeletedReport() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        List<Staff> staffs = new ArrayList<>();
        salaryAndDeletaedDetails = new ArrayList<>();
        if (getReportKeyWord().getStaff() == null) {
            String s;
            HashMap m = new HashMap();
            s = "select p from Staff p "
                    + " where p.retired=false"
                    + " and type(p)!=:class"
                    + " and p.person.name is not null "
                    + " order by p.person.name";
            m.put("class", Consultant.class);
            staffs = getStaffFacade().findByJpql(s, m);
        } else {
            staffs.add(getReportKeyWord().getStaff());
        }
        //System.out.println("staffs.size() = " + staffs.size());
        for (Staff s : staffs) {
            SalaryAndDeletaedDetail sadd = new SalaryAndDeletaedDetail();
            List<StaffSalary> sSalarys = new ArrayList<>();
            String sql;
            HashMap hm = new HashMap();
            sql = createStaffSalaryDeletedQuary(hm, s);
            //System.out.println("sql = " + sql);
            //System.out.println("hm = " + hm);
            sSalarys = staffSalaryFacade.findByJpql(sql, hm, TemporalType.DATE);
            sadd.setStaff(s);
            sadd.setSalarys(sSalarys);
            salaryAndDeletaedDetails.add(sadd);
        }
    }

    public List<StaffSalaryComponant> getStaffSalaryComponants() {
        return staffSalaryComponants;
    }

    public void setStaffSalaryComponants(List<StaffSalaryComponant> staffSalaryComponants) {
        this.staffSalaryComponants = staffSalaryComponants;
    }

    public StaffSalaryComponantFacade getStaffSalaryComponantFacade() {
        return staffSalaryComponantFacade;
    }

    public void setStaffSalaryComponantFacade(StaffSalaryComponantFacade staffSalaryComponantFacade) {
        this.staffSalaryComponantFacade = staffSalaryComponantFacade;
    }

    public void calTableTotal(List<StaffSalary> stfSal) {
        totalOvertimeMinit = 0.0; //overTimeMinute
        totalExtraDutyNormalMinute = 0.0; //extraDutyNormalMinute
        totalRatePerMinut = 0.0;  //overTimeRatePerMinute*1.5
        totalOtValue = 0.0; //overTimeValue+ss.extraDutyNormalValue
        totalPhOtMin = 0.0; //extraDutyPoyaMinute+ss.extraDutyMerchantileMinute
        totalRatePerMinutPhOt = 0.0;  //ss.overTimeRatePerMinute*1.5
        totalPhOtValue = 0.0;//extraDutyMerchantileValue+ss.extraDutyPoyaValue
        totalOffDayOtMin = 0.0; //extraDutySleepingDayMinute+ss.extraDutyDayOffMinute
        totalRatePerMinuts = 0.0;  //overTimeRatePerMinute*2.5
        totalOffdyOtValue = 0.0;  //extraDutyDayOffValue+ss.extraDutySleepingDayValue
        totalValue = 0.0; //ss.overTimeValue+ss.extraDutyNormalValue+ss.extraDutyMerchantileValue+ss.extraDutyPoyaValue+ss.extraDutyDayOffValue+ss.extraDutySleepingDayValue
        totalTransNetSalary = 0.0;//total of transNetSalary
        totalTransEpfEtfDiductableSalary = 0.0;//total of epf etf deductuble salary
        totalOverTime = 0.0;//ss.transExtraDutyValue+ss.overTimeValue
        totalofTotals = 0.0;//ss.transExtraDutyValue+ss.overTimeValue+ss.transNetSalry
        totaldayOffAllowance = 0.0;
        totaldayOffCount = 0.0;
        totalEpfStaffValue = 0.0;
        totalEpfCompanyValue = 0.0;
        totalEtfCompanyValue = 0.0;
        totalBasicValue = 0.0;

        for (StaffSalary totStaffSalary : stfSal) {
            totalOvertimeMinit += totStaffSalary.getOverTimeMinute();
            totalExtraDutyNormalMinute += totStaffSalary.getExtraDutyNormalMinute();
            totalRatePerMinut += totStaffSalary.getRpmWithMutiplingFactor1_5();
            totalOtValue += totStaffSalary.getOverTimeValue() + totStaffSalary.getExtraDutyNormalValue();
            totalPhOtMin += totStaffSalary.getExtraDutyPoyaMinute() + totStaffSalary.getExtraDutyMerchantileMinute();
            totalRatePerMinutPhOt += totStaffSalary.getRpmWithMutiplingFactor1_5();
            totalPhOtValue += totStaffSalary.getExtraDutyMerchantileValue() + totStaffSalary.getExtraDutyPoyaValue();
            totalOffDayOtMin += totStaffSalary.getExtraDutySleepingDayMinute() + totStaffSalary.getExtraDutyDayOffMinute();
            totalRatePerMinuts += totStaffSalary.getRpmWithMutiplingFactor2_5();
            totalOffdyOtValue += totStaffSalary.getExtraDutyDayOffValue() + totStaffSalary.getExtraDutySleepingDayValue();
            totalValue += totStaffSalary.getOverTimeValue() + totStaffSalary.getExtraDutyNormalValue() + totStaffSalary.getExtraDutyMerchantileValue() + totStaffSalary.getExtraDutyPoyaValue() + totStaffSalary.getExtraDutyDayOffValue() + totStaffSalary.getExtraDutySleepingDayValue();
            totalTransNetSalary += totStaffSalary.getTransNetSalry();
            totalTransEpfEtfDiductableSalary += totStaffSalary.getTransEpfEtfDiductableSalary();
            totalOverTime += totStaffSalary.getTransExtraDutyValue() + totStaffSalary.getOverTimeValue();
            totalofTotals += totStaffSalary.getTransExtraDutyValue() + totStaffSalary.getOverTimeValue() + totStaffSalary.getTransNetSalry();
            totaldayOffAllowance += totStaffSalary.getDayOffAllowance();
            totaldayOffCount += totStaffSalary.getDayOffCount();
            totalEpfStaffValue += totStaffSalary.getEpfStaffValue();
            totalEpfCompanyValue += totStaffSalary.getEpfCompanyValue();
            totalEtfCompanyValue += totStaffSalary.getEtfCompanyValue();
            totalBasicValue += totStaffSalary.getBasicValue();

        }
    }

    private void calTotalNoPay() {
        if (staffSalarys == null) {
            return;
        }

        merchantileAllowanceValueTotal = 0;
        merchantileCountTotal = 0;
        poyaAllowanceValueTotal = 0;
        poyaCountTotal = 0;
        lateNoPayAllovanceValueTotal = 0;
        lateNoPayBasicValueTotal = 0;
        noPayValueAllowanceTotal = 0;
        noPayValueBasicTotal = 0;
        lateNoPayCountTotal = 0;
        noPayCountTotal = 0;

        for (StaffSalary s : staffSalarys) {
            merchantileAllowanceValueTotal += s.getMerchantileAllowanceValue();
            merchantileCountTotal += s.getMerchantileCount();
            poyaAllowanceValueTotal += s.getPoyaAllowanceValue();
            poyaCountTotal += s.getPoyaCount();
            lateNoPayAllovanceValueTotal += s.getLateNoPayAllovanceValue();
            lateNoPayBasicValueTotal += s.getLateNoPayBasicValue();
            noPayValueAllowanceTotal += s.getNoPayValueAllowance();
            noPayValueBasicTotal += s.getNoPayValueBasic();
            lateNoPayCountTotal += s.getLateNoPayCount();
            noPayCountTotal += s.getNoPayCount();

        }
    }

    public StaffSalaryController getStaffSalaryController() {
        return staffSalaryController;
    }

    public void setStaffSalaryController(StaffSalaryController staffSalaryController) {
        this.staffSalaryController = staffSalaryController;
    }

    public double getMerchantileAllowanceValueTotal() {
        return merchantileAllowanceValueTotal;
    }

    public void setMerchantileAllowanceValueTotal(double merchantileAllowanceValueTotal) {
        this.merchantileAllowanceValueTotal = merchantileAllowanceValueTotal;
    }

    public double getMerchantileCountTotal() {
        return merchantileCountTotal;
    }

    public void setMerchantileCountTotal(double merchantileCountTotal) {
        this.merchantileCountTotal = merchantileCountTotal;
    }

    public double getPoyaAllowanceValueTotal() {
        return poyaAllowanceValueTotal;
    }

    public void setPoyaAllowanceValueTotal(double poyaAllowanceValueTotal) {
        this.poyaAllowanceValueTotal = poyaAllowanceValueTotal;
    }

    public double getPoyaCountTotal() {
        return poyaCountTotal;
    }

    public void setPoyaCountTotal(double poyaCountTotal) {
        this.poyaCountTotal = poyaCountTotal;
    }

    public double getLateNoPayAllovanceValueTotal() {
        return lateNoPayAllovanceValueTotal;
    }

    public void setLateNoPayAllovanceValueTotal(double lateNoPayAllovanceValueTotal) {
        this.lateNoPayAllovanceValueTotal = lateNoPayAllovanceValueTotal;
    }

    public double getLateNoPayBasicValueTotal() {
        return lateNoPayBasicValueTotal;
    }

    public void setLateNoPayBasicValueTotal(double lateNoPayBasicValueTotal) {
        this.lateNoPayBasicValueTotal = lateNoPayBasicValueTotal;
    }

    public double getNoPayValueAllowanceTotal() {
        return noPayValueAllowanceTotal;
    }

    public void setNoPayValueAllowanceTotal(double noPayValueAllowanceTotal) {
        this.noPayValueAllowanceTotal = noPayValueAllowanceTotal;
    }

    public double getNoPayValueBasicTotal() {
        return noPayValueBasicTotal;
    }

    public void setNoPayValueBasicTotal(double noPayValueBasicTotal) {
        this.noPayValueBasicTotal = noPayValueBasicTotal;
    }

    public double getLateNoPayCountTotal() {
        return lateNoPayCountTotal;
    }

    public void setLateNoPayCountTotal(double lateNoPayCountTotal) {
        this.lateNoPayCountTotal = lateNoPayCountTotal;
    }

    public double getNoPayCountTotal() {
        return noPayCountTotal;
    }

    public void setNoPayCountTotal(double noPayCountTotal) {
        this.noPayCountTotal = noPayCountTotal;
    }

    public void createShiftTable() {
        String sql = "Select s From Shift s " + " where s.retired=false ";
        HashMap hm = new HashMap();
        if (getReportKeyWord().getRoster() != null) {
            sql += " and s.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        sql += " order by s.roster.id";
        shiftLists = getShiftFacade().findByJpql(sql, hm);
    }

    public void createStaffShiftExtra() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffShiftExtraQuary(hm);
        sql += " order by ss.staff.codeInterger ";
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void createStaffShiftLateIn() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffShiftQuary(hm);
        sql += " and ss.lateInLogged>0 " + " order by ss.staff.codeInterger ";
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void createStaffShiftOnlyOt() {
        Date startTime = new Date();

        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffShiftQuary(hm);

        if (dayTypesSelected != null && !Arrays.asList(dayTypesSelected).isEmpty()) {
            sql += " and ss.dayType in :dts ";
            hm.put("dts", Arrays.asList(dayTypesSelected));
        }

        sql += " and (ss.startRecord.allowedExtraDuty=true or "
                + " ss.endRecord.allowedExtraDuty=true )";
        sql += " and ss.startRecord.recordTimeStamp is not null "
                + " and ss.endRecord.recordTimeStamp is not null ";
        sql += " order by ss.staff.codeInterger ";
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void createStaffShiftEarlyIn() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffShiftQuary(hm);
        sql += " and ss.shiftStartTime  > ss.startRecord.recordTimeStamp";
        sql += " order by ss.staff.codeInterger ";
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public List<StaffShiftHistory> getStaffShiftHistorys() {
        return staffShiftHistorys;
    }

    public void setStaffShiftHistorys(List<StaffShiftHistory> staffShiftHistorys) {
        this.staffShiftHistorys = staffShiftHistorys;
    }

    public void createStaffShiftHistory() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = ("select ss from StaffShiftHistory ss " + " where ss.retired=false ") + " and ss.staffShift.shiftDate between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getShift() != null) {
            sql += " and ss.shift=:sh ";
            hm.put("sh", getReportKeyWord().getShift());
        }
        sql += " order by ss.staffShift.id,ss.staffShift.shiftDate";
        staffShiftHistorys = staffShiftHistoryFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public StaffShiftHistoryFacade getStaffShiftHistoryFacade() {
        return staffShiftHistoryFacade;
    }

    public void setStaffShiftHistoryFacade(StaffShiftHistoryFacade staffShiftHistoryFacade) {
        this.staffShiftHistoryFacade = staffShiftHistoryFacade;
    }

    public List<FingerPrintRecordHistory> getFingerPrintRecordHistorys() {
        return fingerPrintRecordHistorys;
    }

    public void setFingerPrintRecordHistorys(List<FingerPrintRecordHistory> fingerPrintRecordHistorys) {
        this.fingerPrintRecordHistorys = fingerPrintRecordHistorys;
    }

    public FingerPrintRecordHistoryFacade getFingerPrintRecordHistoryFacade() {
        return fingerPrintRecordHistoryFacade;
    }

    public void setFingerPrintRecordHistoryFacade(FingerPrintRecordHistoryFacade fingerPrintRecordHistoryFacade) {
        this.fingerPrintRecordHistoryFacade = fingerPrintRecordHistoryFacade;
    }

    public void createFingerPrintHistory() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = ("select ss from FingerPrintRecordHistory ss " + " where ss.retired=false ") + " and ss.beforeChange between :frm  and :to ";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        if (getReportKeyWord().getStaff() != null) {
            sql += " and ss.staff=:stf ";
            hm.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and ss.staff.workingDepartment=:dep ";
            hm.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and ss.staff.staffCategory=:stfCat";
            hm.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and ss.staff.designation=:des";
            hm.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and ss.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        if (getReportKeyWord().getShift() != null) {
            sql += " and ss.shift=:sh ";
            hm.put("sh", getReportKeyWord().getShift());
        }
        sql += " order by ss.fingerPrintRecord.id,ss.id";
        fingerPrintRecordHistorys = fingerPrintRecordHistoryFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public void createStaffShiftLateInEarlyOut() {
        Date startTime = new Date();
        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffShiftQuary(hm);
        sql += " and (ss.lateInVarified!=0" + " or ss.earlyOutVarified!=0)";
        if ((getReportKeyWord().getFrom() != 0) && (getReportKeyWord().getTo() != 0)) {
            sql += " and ((ss.lateInVarified>= :frmTime  and ss.lateInVarified<= :toTime) " + " or (ss.earlyOutVarified>= :frmTime and ss.earlyOutVarified<= :toTime )) ";
            hm.put("frmTime", getReportKeyWord().getFrom() * 60);
            hm.put("toTime", getReportKeyWord().getTo() * 60);
        } else {
            if ((getReportKeyWord().getFrom() != 0) && (getReportKeyWord().getTo() == 0)) {
                sql += " and ((ss.lateInVarified>= :frmTime) " + " or (ss.earlyOutVarified>= :frmTime)) ";
                hm.put("frmTime", getReportKeyWord().getFrom() * 60);
            } else {
                if ((getReportKeyWord().getFrom() == 0) && (getReportKeyWord().getTo() != 0)) {
                    sql += " and ((ss.lateInVarified<= :toTime) " + " or (ss.earlyOutVarified<= :toTime )) ";
                    hm.put("toTime", getReportKeyWord().getTo() * 60);
                }
            }
        }
        sql += " order by ss.staff.codeInterger";
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void createStaffShiftEarlyOut() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffShiftQuary(hm);
        sql += " and ss.earlyOutLogged>0 ";
        sql += " order by ss.staff.codeInterger";
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void createStaffShiftLateOut() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = createStaffShiftQuary(hm);
        sql += " and ss.shiftEndTime < ss.endRecord.recordTimeStamp";
        sql += " order by ss.staff.codeInterger";
        staffShifts = staffShiftFacade.findByJpql(sql, hm, TemporalType.DATE);
    }

    public void createGrativityList() {
        staffGratuitys = new ArrayList<>();
        total = 0.0;
        if (reportKeyWord.getSalaryCycle() == null) {
            JsfUtil.addErrorMessage("Select Salary Cycle");
            return;
        }
        List<StaffSalary> salarys = fillStaffSalary();
        for (StaffSalary s : salarys) {
            //System.out.println("*******s.getStaff().getPerson().getName() = " + s.getStaff().getPerson().getName());
            StaffGratuity gratuity = new StaffGratuity();
            gratuity.setSalary(s);
            if (s.getStaff().getDateJoined() == null) {
                gratuity.setComment("No Join Date.");
                staffGratuitys.add(gratuity);
                continue;
            }
            for (StaffSalaryComponant p : s.getStaffSalaryComponants()) {
                if (p.getStaffPaysheetComponent().getPaysheetComponent().getComponentType() == PaysheetComponentType.BasicSalary) {
                    s.setBasicVal(p.getStaffPaysheetComponent().getStaffPaySheetComponentValue());
                }
            }
            LocalDate JoinDate = new LocalDate(s.getStaff().getDateJoined());
            LocalDate toDate = new LocalDate(s.getSalaryCycle().getSalaryToDate());

            Period period = new Period(JoinDate, toDate, PeriodType.yearMonthDay());
            int years = period.getYears();
            //System.out.println("ageYears = " + years);
            int months = period.getMonths();
            //System.out.println("ageMonths = " + months);
            int days = period.getDays();
            //System.out.println("ageDays = " + days);
            //System.out.println("s.getBasicVal() = " + s.getBasicVal());
            double mon = months;
            //System.out.println("mon = " + mon);
            double monthinyears = mon / 12;
            //System.out.println("monthinyears = " + monthinyears);
            double grat = (((s.getBasicVal() / 2) * years) + ((s.getBasicVal() / 2) * monthinyears));
            //System.out.println("grat = " + grat);
            gratuity.setYears(years);
            gratuity.setMonths(months);
            gratuity.setDays(days);
            gratuity.setGratuity(grat);
            staffGratuitys.add(gratuity);
            total += grat;
        }
    }

    private List<StaffSalary> fillStaffSalary() {
        HashMap m = new HashMap();
        String sql;
        sql = ((("select spc from StaffSalary spc " + " where spc.retired=false ") + " and spc.salaryCycle=:sc ") + " and (spc.staff.dateLeft>:rd or spc.staff.dateLeft is null) ") + " and spc.blocked=false ";
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and spc.institution=:ins ";
            m.put("ins", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getDepartment() != null) {
            sql += " and spc.department=:dep ";
            m.put("dep", getReportKeyWord().getDepartment());
        }
        if (getReportKeyWord().getStaff() != null) {
            sql += " and spc.staff=:stf ";
            m.put("stf", getReportKeyWord().getStaff());
        }
        if (getReportKeyWord().getStaffCategory() != null) {
            sql += " and spc.staff.staffCategory=:stfCat ";
            m.put("stfCat", getReportKeyWord().getStaffCategory());
        }
        if (getReportKeyWord().getDesignation() != null) {
            sql += " and spc.staff.designation=:des ";
            m.put("des", getReportKeyWord().getDesignation());
        }
        if (getReportKeyWord().getRoster() != null) {
            sql += " and spc.staff.roster=:rs ";
            m.put("rs", getReportKeyWord().getRoster());
        }
        sql += " order by spc.staff.codeInterger ";
        m.put("sc", reportKeyWord.getSalaryCycle());
        m.put("rd", reportKeyWord.getSalaryCycle().getSalaryToDate());
        return staffSalaryFacade.findByJpql(sql, m);
    }

    public List<StaffGratuity> getStaffGratuitys() {
        return staffGratuitys;
    }

    public void setStaffGratuitys(List<StaffGratuity> staffGratuitys) {
        this.staffGratuitys = staffGratuitys;
    }

    public void makeNull() {
        reportKeyWord = null;
        staffShifts = null;
        fingerPrintRecords = null;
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

    public List<StaffShift> getStaffShifts() {
        return staffShifts;
    }

    public void setStaffShifts(List<StaffShift> staffShifts) {
        this.staffShifts = staffShifts;
    }

    public List<FingerPrintRecord> getFingerPrintRecords() {
        return fingerPrintRecords;
    }

    public void setFingerPrintRecords(List<FingerPrintRecord> fingerPrintRecords) {
        this.fingerPrintRecords = fingerPrintRecords;
    }

    public StaffShiftFacade getStaffShiftFacade() {
        return staffShiftFacade;
    }

    public void setStaffShiftFacade(StaffShiftFacade staffShiftFacade) {
        this.staffShiftFacade = staffShiftFacade;
    }

    public List<MonthEndRecord> getMonthEndRecords() {
        return monthEndRecords;
    }

    public void setMonthEndRecords(List<MonthEndRecord> monthEndRecords) {
        this.monthEndRecords = monthEndRecords;
    }

    public List<StaffLeave> getStaffLeavesAnnual() {
        return staffLeavesAnnual;
    }

    public void setStaffLeavesAnnual(List<StaffLeave> staffLeavesAnnual) {
        this.staffLeavesAnnual = staffLeavesAnnual;
    }

    public List<StaffLeave> getStaffLeavesCashual() {
        return staffLeavesCashual;
    }

    public void setStaffLeavesCashual(List<StaffLeave> staffLeavesCashual) {
        this.staffLeavesCashual = staffLeavesCashual;
    }

    public List<StaffLeave> getStaffLeavesNoPay() {
        return staffLeavesNoPay;
    }

    public void setStaffLeavesNoPay(List<StaffLeave> staffLeavesNoPay) {
        this.staffLeavesNoPay = staffLeavesNoPay;
    }

    public List<StaffLeave> getStaffLeavesDutyLeave() {
        return staffLeavesDutyLeave;
    }

    public void setStaffLeavesDutyLeave(List<StaffLeave> staffLeavesDutyLeave) {
        this.staffLeavesDutyLeave = staffLeavesDutyLeave;
    }

    public double getCasualEntitle() {
        return casualEntitle;
    }

    public void setCasualEntitle(double casualEntitle) {
        this.casualEntitle = casualEntitle;
    }

    public double getCasualUtilized() {
        return casualUtilized;
    }

    public void setCasualUtilized(double casualUtilized) {
        this.casualUtilized = casualUtilized;
    }

    public double getNopayEntitle() {
        return nopayEntitle;
    }

    public void setNopayEntitle(double nopayEntitle) {
        this.nopayEntitle = nopayEntitle;
    }

    public double getNopayUtilized() {
        return nopayUtilized;
    }

    public void setNopayUtilized(double nopayUtilized) {
        this.nopayUtilized = nopayUtilized;
    }

    public double getDutyLeaveEntitle() {
        return dutyLeaveEntitle;
    }

    public void setDutyLeaveEntitle(double dutyLeaveEntitle) {
        this.dutyLeaveEntitle = dutyLeaveEntitle;
    }

    public double getDutyLeaveUtilized() {
        return dutyLeaveUtilized;
    }

    public void setDutyLeaveUtilized(double dutyLeaveUtilized) {
        this.dutyLeaveUtilized = dutyLeaveUtilized;
    }

    public List<StaffLeave> getStaffLeavesMedical() {
        return staffLeavesMedical;
    }

    public void setStaffLeavesMedical(List<StaffLeave> staffLeavesMedical) {
        this.staffLeavesMedical = staffLeavesMedical;
    }

    public List<StaffLeave> getStaffLeavesMaternity1st() {
        return staffLeavesMaternity1st;
    }

    public void setStaffLeavesMaternity1st(List<StaffLeave> staffLeavesMaternity1st) {
        this.staffLeavesMaternity1st = staffLeavesMaternity1st;
    }

    public List<StaffLeave> getStaffLeavesMaternity2nd() {
        return staffLeavesMaternity2nd;
    }

    public void setStaffLeavesMaternity2nd(List<StaffLeave> staffLeavesMaternity2nd) {
        this.staffLeavesMaternity2nd = staffLeavesMaternity2nd;
    }

    public List<StaffLeave> getStaffLeavesLieu() {
        return staffLeavesLieu;
    }

    public void setStaffLeavesLieu(List<StaffLeave> staffLeavesLieu) {
        this.staffLeavesLieu = staffLeavesLieu;
    }

    public double getMedicalEntitle() {
        return medicalEntitle;
    }

    public void setMedicalEntitle(double medicalEntitle) {
        this.medicalEntitle = medicalEntitle;
    }

    public double getMedicalUtilized() {
        return medicalUtilized;
    }

    public void setMedicalUtilized(double medicalUtilized) {
        this.medicalUtilized = medicalUtilized;
    }

    public double getMaternity1Entitle() {
        return maternity1Entitle;
    }

    public void setMaternity1Entitle(double maternity1Entitle) {
        this.maternity1Entitle = maternity1Entitle;
    }

    public double getMaternity1Utilized() {
        return maternity1Utilized;
    }

    public void setMaternity1Utilized(double maternity1Utilized) {
        this.maternity1Utilized = maternity1Utilized;
    }

    public double getMaternity2Entitle() {
        return maternity2Entitle;
    }

    public void setMaternity2Entitle(double maternity2Entitle) {
        this.maternity2Entitle = maternity2Entitle;
    }

    public double getMaternity2Utilized() {
        return maternity2Utilized;
    }

    public void setMaternity2Utilized(double maternity2Utilized) {
        this.maternity2Utilized = maternity2Utilized;
    }

    public double getLieuEntitle() {
        return lieuEntitle;
    }

    public void setLieuEntitle(double lieuEntitle) {
        this.lieuEntitle = lieuEntitle;
    }

    public double getLieuUtilized() {
        return lieuUtilized;
    }

    public void setLieuUtilized(double lieuUtilized) {
        this.lieuUtilized = lieuUtilized;
    }

    public List<StaffShift> getStaffShiftsNoPay() {
        return staffShiftsNoPay;
    }

    public void setStaffShiftsNoPay(List<StaffShift> staffShiftsNoPay) {
        this.staffShiftsNoPay = staffShiftsNoPay;
    }

    public double getTotalOvertimeMinit() {
        return totalOvertimeMinit;
    }

    public void setTotalOvertimeMinit(double totalOvertimeMinit) {
        this.totalOvertimeMinit = totalOvertimeMinit;
    }

    public double getTotalExtraDutyNormalMinute() {
        return totalExtraDutyNormalMinute;
    }

    public void setTotalExtraDutyNormalMinute(double totalExtraDutyNormalMinute) {
        this.totalExtraDutyNormalMinute = totalExtraDutyNormalMinute;
    }

    public double getTotalRatePerMinut() {
        return totalRatePerMinut;
    }

    public void setTotalRatePerMinut(double totalRatePerMinut) {
        this.totalRatePerMinut = totalRatePerMinut;
    }

    public double getTotalOtValue() {
        return totalOtValue;
    }

    public void setTotalOtValue(double totalOtValue) {
        this.totalOtValue = totalOtValue;
    }

    public double getTotalPhOtMin() {
        return totalPhOtMin;
    }

    public void setTotalPhOtMin(double totalPhOtMin) {
        this.totalPhOtMin = totalPhOtMin;
    }

    public double getTotalRatePerMinutPhOt() {
        return totalRatePerMinutPhOt;
    }

    public void setTotalRatePerMinutPhOt(double totalRatePerMinutPhOt) {
        this.totalRatePerMinutPhOt = totalRatePerMinutPhOt;
    }

    public double getTotalPhOtValue() {
        return totalPhOtValue;
    }

    public void setTotalPhOtValue(double totalPhOtValue) {
        this.totalPhOtValue = totalPhOtValue;
    }

    public double getTotalOffDayOtMin() {
        return totalOffDayOtMin;
    }

    public void setTotalOffDayOtMin(double totalOffDayOtMin) {
        this.totalOffDayOtMin = totalOffDayOtMin;
    }

    public double getTotalRatePerMinuts() {
        return totalRatePerMinuts;
    }

    public void setTotalRatePerMinuts(double totalRatePerMinuts) {
        this.totalRatePerMinuts = totalRatePerMinuts;
    }

    public double getTotalOffdyOtValue() {
        return totalOffdyOtValue;
    }

    public void setTotalOffdyOtValue(double totalOffdyOtValue) {
        this.totalOffdyOtValue = totalOffdyOtValue;
    }

    public double getTotalValue() {
        return totalValue;
    }

    public void setTotalValue(double totalValue) {
        this.totalValue = totalValue;
    }

    public boolean isNetSalary() {
        return netSalary;
    }

    public void setNetSalary(boolean netSalary) {
        this.netSalary = netSalary;
    }

    public boolean isOtPayment() {
        return otPayment;
    }

    public void setOtPayment(boolean otPayment) {
        this.otPayment = otPayment;
    }

    public double getTotalTransNetSalary() {
        return totalTransNetSalary;
    }

    public void setTotalTransNetSalary(double totalTransNetSalary) {
        this.totalTransNetSalary = totalTransNetSalary;
    }

    public double getTotalOverTime() {
        return totalOverTime;
    }

    public void setTotalOverTime(double totalOverTime) {
        this.totalOverTime = totalOverTime;
    }

    public double getTotalofTotals() {
        return totalofTotals;
    }

    public void setTotalofTotals(double totalofTotals) {
        this.totalofTotals = totalofTotals;
    }

    public double getTotaldayOffAllowance() {
        return totaldayOffAllowance;
    }

    public void setTotaldayOffAllowance(double totaldayOffAllowance) {
        this.totaldayOffAllowance = totaldayOffAllowance;
    }

    public double getTotaldayOffCount() {
        return totaldayOffCount;
    }

    public void setTotaldayOffCount(double totaldayOffCount) {
        this.totaldayOffCount = totaldayOffCount;
    }

    public boolean isBlocked() {
        return blocked;
    }

    public void setBlocked(boolean blocked) {
        this.blocked = blocked;
    }

    public boolean isHold() {
        return hold;
    }

    public void setHold(boolean hold) {
        this.hold = hold;
    }

    public String getBackButtonPage() {
        return backButtonPage;
    }

    public void setBackButtonPage(String backButtonPage) {
        this.backButtonPage = backButtonPage;
    }

    public String back() {
        String s = backButtonPage;
        backButtonPage = null;
        return s;
    }

    public List<OverTimeAllMonth> getOverTimeAllMonths() {
        return overTimeAllMonths;
    }

    public void setOverTimeAllMonths(List<OverTimeAllMonth> overTimeAllMonths) {
        this.overTimeAllMonths = overTimeAllMonths;
    }

    public List<SummeryForMonth> getSummeryForMonths() {
        return summeryForMonths;
    }

    public void setSummeryForMonths(List<SummeryForMonth> summeryForMonths) {
        this.summeryForMonths = summeryForMonths;
    }

    public List<BankViseSalaryAndOt> getBankViseSalaryAndOts() {
        return bankViseSalaryAndOts;
    }

    public void setBankViseSalaryAndOts(List<BankViseSalaryAndOt> bankViseSalaryAndOts) {
        this.bankViseSalaryAndOts = bankViseSalaryAndOts;
    }

    public List<Staff> getSalaryGeneratedStaffs() {
        return salaryGeneratedStaffs;
    }

    public void setSalaryGeneratedStaffs(List<Staff> salaryGeneratedStaffs) {
        this.salaryGeneratedStaffs = salaryGeneratedStaffs;
    }

    public List<Staff> getSalaryNotGeneratedStaffs() {
        return salaryNotGeneratedStaffs;
    }

    public void setSalaryNotGeneratedStaffs(List<Staff> salaryNotGeneratedStaffs) {
        this.salaryNotGeneratedStaffs = salaryNotGeneratedStaffs;
    }

    public List<SalaryAndDeletaedDetail> getSalaryAndDeletaedDetails() {
        return salaryAndDeletaedDetails;
    }

    public void setSalaryAndDeletaedDetails(List<SalaryAndDeletaedDetail> salaryAndDeletaedDetails) {
        this.salaryAndDeletaedDetails = salaryAndDeletaedDetails;
    }

    public double getTotalEpfStaffValue() {
        return totalEpfStaffValue;
    }

    public void setTotalEpfStaffValue(double totalEpfStaffValue) {
        this.totalEpfStaffValue = totalEpfStaffValue;
    }

    public double getTotalEpfCompanyValue() {
        return totalEpfCompanyValue;
    }

    public void setTotalEpfCompanyValue(double totalEpfCompanyValue) {
        this.totalEpfCompanyValue = totalEpfCompanyValue;
    }

    public double getTotalEtfCompanyValue() {
        return totalEtfCompanyValue;
    }

    public void setTotalEtfCompanyValue(double totalEtfCompanyValue) {
        this.totalEtfCompanyValue = totalEtfCompanyValue;
    }

    public double getTotalBasicValue() {
        return totalBasicValue;
    }

    public void setTotalBasicValue(double totalBasicValue) {
        this.totalBasicValue = totalBasicValue;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public double getTotalTransEpfEtfDiductableSalary() {
        return totalTransEpfEtfDiductableSalary;
    }

    public void setTotalTransEpfEtfDiductableSalary(double totalTransEpfEtfDiductableSalary) {
        this.totalTransEpfEtfDiductableSalary = totalTransEpfEtfDiductableSalary;
    }

    public class OverTimeAllMonth {
        String dateRange;
        List<WeekDayWork> dayWorks;

        public String getDateRange() {
            return dateRange;
        }

        public void setDateRange(String dateRange) {
            this.dateRange = dateRange;
        }

        public List<WeekDayWork> getDayWorks() {
            return dayWorks;
        }

        public void setDayWorks(List<WeekDayWork> dayWorks) {
            this.dayWorks = dayWorks;
        }
    }

    public class SummeryForMonth {
        Staff staff;
        double week1;
        double week2;
        double week3;
        double week4;
        double week5;
        double total;
        double overTime;
        double basicPerSecond;

        public Staff getStaff() {
            return staff;
        }

        public void setStaff(Staff staff) {
            this.staff = staff;
        }

        public double getWeek1() {
            return week1;
        }

        public void setWeek1(double week1) {
            this.week1 = week1;
        }

        public double getWeek2() {
            return week2;
        }

        public void setWeek2(double week2) {
            this.week2 = week2;
        }

        public double getWeek3() {
            return week3;
        }

        public void setWeek3(double week3) {
            this.week3 = week3;
        }

        public double getWeek4() {
            return week4;
        }

        public void setWeek4(double week4) {
            this.week4 = week4;
        }

        public double getWeek5() {
            return week5;
        }

        public void setWeek5(double week5) {
            this.week5 = week5;
        }

        public double getTotal() {
            return total;
        }

        public void setTotal(double total) {
            this.total = total;
        }

        public double getOverTime() {
            return overTime;
        }

        public void setOverTime(double overTime) {
            this.overTime = overTime;
        }

        public double getBasicPerSecond() {
            return basicPerSecond;
        }

        public void setBasicPerSecond(double basicPerSecond) {
            this.basicPerSecond = basicPerSecond;
        }
    }

    public class BankViseSalaryAndOt {
        Institution bank;
        String stringBank;
        double netSalary;
        double netOt;

        public Institution getBank() {
            return bank;
        }

        public void setBank(Institution bank) {
            this.bank = bank;
        }

        public double getNetSalary() {
            return netSalary;
        }

        public void setNetSalary(double netSalary) {
            this.netSalary = netSalary;
        }

        public double getNetOt() {
            return netOt;
        }

        public void setNetOt(double netOt) {
            this.netOt = netOt;
        }

        public String getStringBank() {
            return stringBank;
        }

        public void setStringBank(String stringBank) {
            this.stringBank = stringBank;
        }
    }

    public class SalaryAndDeletaedDetail {
        Staff staff;
        List<StaffSalary> salarys;

        public Staff getStaff() {
            return staff;
        }

        public void setStaff(Staff staff) {
            this.staff = staff;
        }

        public List<StaffSalary> getSalarys() {
            return salarys;
        }

        public void setSalarys(List<StaffSalary> salarys) {
            this.salarys = salarys;
        }
    }

    public class StaffGratuity {
        private StaffSalary salary;
        private int Years;
        private int months;
        private int Days;
        private double gratuity;
        private String Comment;

        public StaffSalary getSalary() {
            return salary;
        }

        public void setSalary(StaffSalary salary) {
            this.salary = salary;
        }

        public int getYears() {
            return Years;
        }

        public void setYears(int Years) {
            this.Years = Years;
        }

        public int getMonths() {
            return months;
        }

        public void setMonths(int months) {
            this.months = months;
        }

        public int getDays() {
            return Days;
        }

        public void setDays(int Days) {
            this.Days = Days;
        }

        public double getGratuity() {
            return gratuity;
        }

        public void setGratuity(double gratuity) {
            this.gratuity = gratuity;
        }

        public String getComment() {
            return Comment;
        }

        public void setComment(String Comment) {
            this.Comment = Comment;
        }
    }
}
