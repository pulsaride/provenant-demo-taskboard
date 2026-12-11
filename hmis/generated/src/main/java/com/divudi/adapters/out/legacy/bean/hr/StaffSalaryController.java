package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.hr.DayType;
import com.divudi.domain.core.data.hr.LeaveType;
import com.divudi.domain.core.data.hr.PaysheetComponentType;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.HrForm;
import com.divudi.core.entity.hr.LeaveFormSystem;
import com.divudi.core.entity.hr.PaysheetComponent;
import com.divudi.core.entity.hr.SalaryCycle;
import com.divudi.core.entity.hr.StaffLeave;
import com.divudi.core.entity.hr.StaffLeaveSystem;
import com.divudi.core.entity.hr.StaffPaysheetComponent;
import com.divudi.core.entity.hr.StaffSalary;
import com.divudi.core.entity.hr.StaffSalaryComponant;
import com.divudi.core.entity.hr.StaffShift;
import com.divudi.adapters.out.legacy.core.facade.LeaveFormFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffEmploymentFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffLeaveFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffPaysheetComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffSalaryComponantFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffSalaryFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.FinalVariables;
import com.divudi.adapters.out.legacy.ejb.HumanResourceBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.DateFormat;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class StaffSalaryController implements Serializable {

    public StaffSalaryController() {
    }

    private StaffSalary current;

    List<StaffSalary> items;

    List<StaffSalary> getSelectedStaffSalaryList;

    @Autowired
    @Lazy
    private StaffSalaryFacade staffSalaryFacade;

    @Autowired
    @Lazy
    private StaffPaysheetComponentFacade staffPaysheetComponentFacade;

    @Autowired
    @Lazy
    private StaffSalaryComponantFacade staffSalaryComponantFacade;

    @Autowired
    @Lazy
    private StaffEmploymentFacade staffEmploymentFacade;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    @Inject
    private SessionController sessionController;

    @Inject
    private HrmVariablesController hrmVariablesController;

    @Inject
    private StaffController staffController;

    @Inject
    HrReportController hrReportController;

    SalaryCycle salaryCycle;

    boolean printPreview = false;

    @Autowired
    @Lazy
    StaffShiftFacade staffShiftFacade;

    @Inject
    SalaryCycleController salaryCycleController;

    @Autowired
    @Lazy
    FinalVariables finalVariables;

    @Inject
    StaffLeaveFromLateAndEarlyController staffLeaveFromLateAndEarlyController;

    @Autowired
    @Lazy
    LeaveFormFacade leaveFormFacade;

    @Autowired
    @Lazy
    StaffLeaveFacade staffLeaveFacade;

    ReportKeyWord reportKeyWord;
    // TODO(methods_dropped_legacy_signature: onEdit)

    public SalaryCycle getSalaryCycle() {
        return salaryCycle;
    }

    public void setSalaryCycle(SalaryCycle salaryCycle) {
        this.salaryCycle = salaryCycle;
    }

    public FinalVariables getFinalVariables() {
        return finalVariables;
    }

    public void setFinalVariables(FinalVariables finalVariables) {
        this.finalVariables = finalVariables;
    }

    public List<StaffSalary> getGetSelectedStaffSalaryList() {
        return getSelectedStaffSalaryList;
    }

    public void setGetSelectedStaffSalaryList(List<StaffSalary> getSelectedStaffSalaryList) {
        this.getSelectedStaffSalaryList = getSelectedStaffSalaryList;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public void printPreview() {
        printPreview = true;
    }

    public void recreateModel() {
        getSelectedStaffSalaryList = null;
        current = null;
        printPreview = false;
    }

    public void remove() {
        getCurrent().setRetired(true);
        getCurrent().setRetiredAt(new Date());
        getCurrent().setRetirer(getSessionController().getLoggedUser());

        getStaffSalaryFacade().edit(getCurrent());
        current = null;
    }

    public void save() {
//
//        if (errorCheck()) {
//            return;
//        }

        List<StaffSalaryComponant> list = getCurrent().getStaffSalaryComponants();

        if (getCurrent().getId() == null) {
            getCurrent().setInstitution(getCurrent().getStaff().getInstitution());
            getCurrent().setDepartment(getCurrent().getStaff().getWorkingDepartment());
            getCurrent().setSalaryCycle(salaryCycle);
            getCurrent().setCreatedAt(new Date());
            getCurrent().setCreater(getSessionController().getLoggedUser());
            getCurrent().setStaffSalaryComponants(null);
            getStaffSalaryFacade().create(getCurrent());
        } else {
            getStaffSalaryFacade().edit(getCurrent());
        }

        updateComponent(list);
//        updateStaffShifts();

        getCurrent().setStaffSalaryComponants(list);
        getStaffSalaryFacade().edit(getCurrent());

        // makeNull();
    }

    private void updateComponent(List<StaffSalaryComponant> list) {
        for (StaffSalaryComponant ssc : list) {
            ssc.setStaffSalary(getCurrent());
            if (ssc.getId() == null) {
                getStaffSalaryComponantFacade().create(ssc);
            } else {
                getStaffSalaryComponantFacade().edit(ssc);
            }
        }
    }

    public StaffShiftFacade getStaffShiftFacade() {
        return staffShiftFacade;
    }

    public void setStaffShiftFacade(StaffShiftFacade staffShiftFacade) {
        this.staffShiftFacade = staffShiftFacade;
    }

    // onEdit() not reproduced: its real signature needs org.primefaces.event.RowEditEvent — no equivalent in the target stack.

    public void makeNull() {
        current = null;
        items = null;
    }

    public void clear() {
        current = null;
        salaryCycle = null;
        items = null;

        getStaffController().makeNull();
    }

    public String navigateToSalaryAdvance() {
        clear();
        return "/hr/hr_staff_salary_advance?faces-redirect=true";
    }

    public String navigateToSalary() {
        clear();
        return "/hr/hr_staff_salary?faces-redirect=true";
    }

    public String navigateToSalarySpecial() {
        clear();
        return "/hr/hr_staff_salary_special?faces-redirect=true";
    }

    public String navigateToSalaryPrint() {
        clear();
        return "/hr/hr_staff_salary_print?faces-redirect=true";
    }

    public StaffSalary getCurrent() {
        if (current == null) {
            current = new StaffSalary();
        }
        return current;
    }

    public void onEditListener(StaffSalary staffSalary) {
        current = staffSalary;

        if (current == null) {
            return;
        }

        List<PaysheetComponent> paysheetComponentsAddition = salaryCycleController.fetchPaysheetComponents(PaysheetComponentType.addition.getUserDefinedComponentsAddidtionsWithPerformance(), getSalaryCycle());
        List<PaysheetComponent> paysheetComponentsSubstraction = salaryCycleController.fetchPaysheetComponents(PaysheetComponentType.subtraction.getUserDefinedComponentsDeductionsWithSalaryAdvance(), getSalaryCycle());

//        System.err.println("Add Size " + paysheetComponentsAddition.size());
//        System.err.println("Sub Size " + paysheetComponentsSubstraction.size());
        for (PaysheetComponent psc : paysheetComponentsAddition) {
            StaffSalaryComponant c = salaryCycleController.fetchSalaryComponents(getCurrent(), psc, false, getSalaryCycle());
//            getCurrent().getTransStaffSalaryComponantsAddition().add(c);

        }
        for (PaysheetComponent psc : paysheetComponentsSubstraction) {
            StaffSalaryComponant c = salaryCycleController.fetchSalaryComponents(getCurrent(), psc, false, getSalaryCycle());
//            getCurrent().getTransStaffSalaryComponantsSubtraction().add(c);

        }
    }

    public void onEditBlockedUpdate(StaffSalary staffSalary) {
        if (staffSalary == null) {
            return;
        }
        staffSalaryFacade.edit(staffSalary);
    }

    public void setCurrent(StaffSalary current) {
        this.current = current;
    }

    public StaffSalaryFacade getStaffSalaryFacade() {
        return staffSalaryFacade;
    }

    public void setStaffSalaryFacade(StaffSalaryFacade staffSalaryFacade) {
        this.staffSalaryFacade = staffSalaryFacade;
    }

    public void cycleSelectListener() {
        staffController.setToDate(salaryCycle.getSalaryToDate());
    }

    private boolean checkDateRange(Date date) {
        if (date == null) {
            return false;
        }
        if ((getSalaryCycle().getSalaryFromDate().getTime() <= date.getTime()) && (getSalaryCycle().getSalaryToDate().getTime() >= date.getTime())) {
            return true;
        }
        return false;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    private double calLeaveDays(Staff s) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calLeaveDays — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    private double calValue(double value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calValue — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    private double calValue(double value, double percentage) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calValue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calValue)
    private void setBasic() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setBasic — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calValue)
    private void setPerformaceAllovance() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPerformaceAllovance — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public Long calculateOverTimeMinute() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateOverTimeMinute — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public Long calculateOverTimeMinuteByDate(Staff s) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateOverTimeMinuteByDate — see lower::lir's module docs");
    }

    public double getBasicPerMinute() {
        for (StaffSalaryComponant staffSalaryComponant : getCurrent().getStaffSalaryComponants()) {
            if (staffSalaryComponant.getStaffPaysheetComponent() == null
                    || staffSalaryComponant.getStaffPaysheetComponent().getPaysheetComponent() == null) {
                continue;
            }

            if (staffSalaryComponant.getStaffPaysheetComponent().getPaysheetComponent().getComponentType() == PaysheetComponentType.BasicSalary
                    && staffSalaryComponant.getComponantValue() != 0) {
                return roundOff(staffSalaryComponant.getComponantValue() / (200 * 60));
            }
        }

        return 0;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public double getOverTimeValuePerMinute() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getOverTimeValuePerMinute — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateOverTimeMinuteByDate)
    public void setOT() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setOT — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    private StaffSalaryComponant createStaffSalaryComponant(PaysheetComponentType paysheetComponentType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStaffSalaryComponant — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createStaffSalaryComponant)
    private void setAdjustments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setAdjustments — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    private Long setExtraDuty(PaysheetComponentType paysheetComponentType, DayType dayType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setExtraDuty — see lower::lir's module docs");
    }

    private double roundOff(double d) {
        DecimalFormat newFormat = new DecimalFormat("#.##");
        try {
            return Double.valueOf(newFormat.format(d));
        } catch (Exception e) {
            return 0;
        }
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    private Double setHoliDayAllowance(PaysheetComponentType paysheetComponentType, DayType dayType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setHoliDayAllowance — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    private Double setDayOffSleepingDayAllowance(PaysheetComponentType paysheetComponentType, DayType dayType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setDayOffSleepingDayAllowance — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    private double setNoPay_Basic(double noPayCount) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setNoPay_Basic — see lower::lir's module docs");
    }

    public double calAllowanceValueForNoPay(List<StaffSalaryComponant> staffSalaryComponants) {
        if (staffSalaryComponants == null) {
            return 0;
        }

        double allownaceValue = 0;
        for (StaffSalaryComponant staffSalaryComponant : staffSalaryComponants) {
            if (staffSalaryComponant.getStaffPaysheetComponent() == null
                    || staffSalaryComponant.getStaffPaysheetComponent().getPaysheetComponent() == null) {
                continue;
            }

            if (staffSalaryComponant.getStaffPaysheetComponent().getPaysheetComponent().isIncludedForNoPay()
                    && staffSalaryComponant.getStaffPaysheetComponent().getPaysheetComponent().getComponentType() != PaysheetComponentType.BasicSalary
                    && staffSalaryComponant.getStaffPaysheetComponent().getPaysheetComponent().getComponentType().is(PaysheetComponentType.addition)) {
                if (staffSalaryComponant.getStaffPaysheetComponent().getPaysheetComponent().getComponentType() == PaysheetComponentType.PerformanceAllowance) {
                    double d = (staffSalaryComponant.getStaffPaysheetComponent().getStaffPaySheetComponentValue() * (staffSalaryComponant.getStaffPaysheetComponentPercentage().getStaffPaySheetComponentValue() / 100));
                    allownaceValue += d;
                } else {
                    allownaceValue += staffSalaryComponant.getStaffPaysheetComponent().getStaffPaySheetComponentValue();
                }
            }
        }

        return allownaceValue;
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    private double setNoPay_Allowance() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setNoPay_Allowance — see lower::lir's module docs");
    }

    private boolean dateCheck() {
        if (getSalaryCycle() == null) {
            JsfUtil.addErrorMessage("Please Select Salary Cycle");
            return true;
        }
        if ((getSalaryCycle().getSalaryFromDate() == null) || (getSalaryCycle().getSalaryToDate() == null)) {
            JsfUtil.addErrorMessage("Please Select Salary Date");
            return true;
        }
        if ((getSalaryCycle().getWorkedFromDate() == null) || (getSalaryCycle().getWorkedToDate() == null)) {
            JsfUtil.addErrorMessage("Please Select Over time Date");
            return true;
        }
        return false;
    }

    // TODO(body: retention_calls_stubbed_member:calValue)
    public void addSalaryComponent() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addSalaryComponent — see lower::lir's module docs");
    }

    private void fetchAndSetSalaryAdvance() {
        String sql = "select sc from StaffSalaryComponant sc "
                + " where sc.retired=false "
                + " and sc.salaryCycle=:sc "
                + " and sc.staff=:stf"
                + " and sc.staffPaysheetComponent.paysheetComponent.componentType=:ct";
        HashMap hm = new HashMap();
        hm.put("sc", getSalaryCycle());
        hm.put("stf", getCurrent().getStaff());
        hm.put("ct", PaysheetComponentType.Salary_Advance_Deduction);
        StaffSalaryComponant salaryComponant = staffSalaryComponantFacade.findFirstByJpql(sql, hm);

        if (salaryComponant != null) {
            getCurrent().getStaffSalaryComponants().add(salaryComponant);
        }
    }

    // TODO(body: retention_calls_stubbed_member:deleteSalaryComponent)
    public void deleteAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteAll — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    public void deleteSalaryComponent(StaffSalary staffSalary) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteSalaryComponent — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void calStaffLeaveFromLateIn(StaffShift stfCurrent, double fromTime, double toTime, Double shiftCount) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calStaffLeaveFromLateIn — see lower::lir's module docs");
    }

    public List<StaffShift> fetchStaffShiftForResetLateAndEarly(StaffShift stfCurrent) {
        String sql = (" Select s from  StaffShift s " + " where s.retired=false ") + " and s.referenceStaffShiftEarlyOut=:stf ";
        HashMap hm = new HashMap();
        hm.put("stf", stfCurrent);
        List<StaffShift> listReturn = new ArrayList<>();
        List<StaffShift> list = staffShiftFacade.findByJpql(sql, hm);
        if (list != null) {
            listReturn.addAll(list);
        }
        sql = (" Select s from  StaffShift s " + " where s.retired=false ") + " and s.referenceStaffShiftLateIn=:stf ";
        hm = new HashMap();
        hm.put("stf", stfCurrent);
        list = staffShiftFacade.findByJpql(sql, hm);
        if (list != null) {
            listReturn.addAll(list);
        }
        return listReturn;
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void calStaffLeaveFromEarlyOut(StaffShift stfCurrent, double fromTime, double toTime, Double shiftCount) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calStaffLeaveFromEarlyOut — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void calStaffLeaveFromEarlyOut(StaffShift stfCurrent, double fromTime) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calStaffLeaveFromEarlyOut — see lower::lir's module docs");
    }

    public void calStaffAutoLeaveReset(StaffShift stfCurrent) {
        LeaveFormSystem hr = staffLeaveFromLateAndEarlyController.fetchLeaveForm(stfCurrent, stfCurrent.getShiftDate(), stfCurrent.getShiftDate());
        if (hr != null) {

            hr.setRetired(true);
            hr.setRetiredAt(new Date());
            hr.setRetirer(sessionController.getLoggedUser());
            leaveFormFacade.edit(hr);

            StaffLeaveSystem staffLeaveSystem = staffLeaveFromLateAndEarlyController.fetchStaffLeaves(stfCurrent, hr);

            if (staffLeaveSystem != null) {
                staffLeaveSystem.setRetired(true);
                staffLeaveSystem.setRetiredAt(new Date());
                staffLeaveSystem.setRetirer(sessionController.getLoggedUser());
                staffLeaveFacade.edit(staffLeaveSystem);
                stfCurrent.resetLeaveData(staffLeaveSystem.getLeaveType());
            }

        } else {

            StaffLeaveSystem staffLeaveSystem = staffLeaveFromLateAndEarlyController.fetchStaffLeaves(stfCurrent);

            if (staffLeaveSystem != null) {
                staffLeaveSystem.setRetired(true);
                staffLeaveSystem.setRetiredAt(new Date());
                staffLeaveSystem.setRetirer(sessionController.getLoggedUser());
                staffLeaveFacade.edit(staffLeaveSystem);
                stfCurrent.resetLeaveData(staffLeaveSystem.getLeaveType());

                stfCurrent.resetLeaveData();
            }

        }

        stfCurrent.calLeaveTime();
        stfCurrent.setLeaveType(null);
        stfCurrent.setAutoLeave(false);
        stfCurrent.setConsiderForLateIn(false);
        stfCurrent.setConsiderForEarlyOut(false);
        staffShiftFacade.edit(stfCurrent);

        List<StaffShift> list = fetchStaffShiftForResetLateAndEarly(stfCurrent);
        if (list == null) {
            return;
        }
        for (StaffShift s : list) {
            s.setConsiderForEarlyOut(false);
            s.setConsiderForLateIn(false);
            staffShiftFacade.edit(s);
        }

//        System.err.println("Automatic Late In END " + stfCurrent.getStaff().getCodeInterger());
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void calStaffLeaveFromLateIn(StaffShift stfCurrent, double fromTime) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calStaffLeaveFromLateIn — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    private void resetAutoLeave(Staff staff, Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetAutoLeave — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    private void generateAutoLeave(Staff staff, Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateAutoLeave — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void generate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generate — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateAutoLeave)
    public void generateSpecial() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateSpecial — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateOverTimeMinuteByDate)
    public void generateForCheck() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateForCheck — see lower::lir's module docs");
    }

    public Date fetchLastAnalysDate(Staff s) {
        String sql;
        HashMap m = new HashMap();
        sql = (("Select max(ss.shiftDate) " + " from StaffShift ss ") + " where ss.retired=false ") + " and ss.staff=:stf ";
        m.put("stf", s);
        Date d = staffShiftFacade.findDateByJpql(sql, m);
        return d;
    }

    private void fetchAndSetBankData() {
        String sql = "Select s from StaffPaysheetComponent s"
                + " where s.retired=false "
                + " and s.paysheetComponent.componentType= :tp"
                + " and s.completed=false "
                + " and s.staff=:stf "
                + " and s.bankBranch is not null"
                + " and s.accountNo is not null ";
        HashMap hm = new HashMap();
        hm.put("stf", getCurrent().getStaff());
        hm.put("tp", PaysheetComponentType.LoanNetSalary);

        StaffPaysheetComponent staffPaysheetComponent = getStaffPaysheetComponentFacade().findFirstByJpql(sql, hm, TemporalType.DATE);
        if (staffPaysheetComponent != null) {
            getCurrent().setBankBranch(staffPaysheetComponent.getBankBranch());
            getCurrent().setAccountNo(staffPaysheetComponent.getAccountNo());

        } else {
            getCurrent().setBankBranch(getCurrent().getStaff().getBankBranch());
            getCurrent().setAccountNo(getCurrent().getStaff().getAccountNo());
        }

        getCurrent().setEpfBankBranch(getCurrent().getStaff().getEpfBankBranch());
        getCurrent().setEpfBankAccount(getCurrent().getStaff().getEpfAccountNo());
    }

    public SalaryCycleController getSalaryCycleController() {
        return salaryCycleController;
    }

    public void setSalaryCycleController(SalaryCycleController salaryCycleController) {
        this.salaryCycleController = salaryCycleController;
    }

    public StaffLeaveFromLateAndEarlyController getStaffLeaveFromLateAndEarlyController() {
        return staffLeaveFromLateAndEarlyController;
    }

    public void setStaffLeaveFromLateAndEarlyController(StaffLeaveFromLateAndEarlyController staffLeaveFromLateAndEarlyController) {
        this.staffLeaveFromLateAndEarlyController = staffLeaveFromLateAndEarlyController;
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

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void fetchStaffSalay() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchStaffSalay — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateStaffShift)
    public void saveSalary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSalary — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    private void updateStaffShift(Staff staff, Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateStaffShift — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    private void updateStaffShiftRedo(Staff staff, Date fromDate, Date toDate) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateStaffShiftRedo — see lower::lir's module docs");
    }

    public void createStaffSalaryTable() {
        if (getSalaryCycle() == null) {
            return;
        }
        String sql = (("Select s From StaffSalary s" + " where s.retired=false ") + " and s.salaryCycle.salaryFromDate>=:fd ") + " and s.salaryCycle.salaryToDate<=:td";
        HashMap hm = new HashMap<>();
        hm.put("fd", getSalaryCycle().getSalaryFromDate());
        hm.put("td", getSalaryCycle().getSalaryToDate());
        items = getStaffSalaryFacade().findByJpql(sql, hm, TemporalType.DATE);
    }

    public StaffSalary fetchStaffSalaryTable(Staff stf, Date fromDate, Date toDate) {
        String sql = ((("Select s From StaffSalary s" + " where s.retired=false") + " and s.staff=:stf ") + " and s.salaryCycle.salaryFromDate>=:fd ") + " and s.salaryCycle.salaryToDate<=:td";
        HashMap hm = new HashMap<>();
        hm.put("stf", stf);
        hm.put("fd", fromDate);
        hm.put("td", toDate);
        return getStaffSalaryFacade().findFirstByJpql(sql, hm, TemporalType.DATE);
    }

    public List<StaffSalary> getItems() {
        if (items == null) {
            items = new ArrayList<>();
        }
        return items;
    }

    public StaffPaysheetComponentFacade getStaffPaysheetComponentFacade() {
        return staffPaysheetComponentFacade;
    }

    public void setStaffPaysheetComponentFacade(StaffPaysheetComponentFacade staffPaysheetComponentFacade) {
        this.staffPaysheetComponentFacade = staffPaysheetComponentFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public HrmVariablesController getHrmVariablesController() {
        return hrmVariablesController;
    }

    public void setHrmVariablesController(HrmVariablesController hrmVariablesController) {
        this.hrmVariablesController = hrmVariablesController;
    }

    public StaffSalaryComponantFacade getStaffSalaryComponantFacade() {
        return staffSalaryComponantFacade;
    }

    public void setStaffSalaryComponantFacade(StaffSalaryComponantFacade staffSalaryComponantFacade) {
        this.staffSalaryComponantFacade = staffSalaryComponantFacade;
    }

    public StaffEmploymentFacade getStaffEmploymentFacade() {
        return staffEmploymentFacade;
    }

    public void setStaffEmploymentFacade(StaffEmploymentFacade staffEmploymentFacade) {
        this.staffEmploymentFacade = staffEmploymentFacade;
    }

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    public StaffController getStaffController() {
        return staffController;
    }

    public void setStaffController(StaffController staffController) {
        this.staffController = staffController;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public HumanResourceBean getHumanResourceBean() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getHumanResourceBean — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void setHumanResourceBean(HumanResourceBean humanResourceBean) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setHumanResourceBean — see lower::lir's module docs");
    }

    public void setItems(List<StaffSalary> items) {
        this.items = items;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class StaffSalaryConverter {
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
