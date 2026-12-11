package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.hr.DayType;
import com.divudi.domain.core.data.hr.LeaveType;
import com.divudi.domain.core.data.hr.PaysheetComponentType;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.SalaryCycle;
import com.divudi.core.entity.hr.StaffPaysheetComponent;
import com.divudi.core.entity.hr.StaffSalary;
import com.divudi.core.entity.hr.StaffSalaryComponant;
import com.divudi.core.entity.hr.StaffShift;
import com.divudi.adapters.out.legacy.core.facade.StaffEmploymentFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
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
import java.text.DecimalFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class StaffSalaryAdvanceController implements Serializable {

    public StaffSalaryAdvanceController() {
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

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    public void save() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for save — see lower::lir's module docs");
    }

    public void fetchItems() {
        if (getSalaryCycle() == null) {
            JsfUtil.addErrorMessage("Please Select Salary Cycle");
            return;
        }
        String sql = ("SELECT ss FROM StaffSalary ss " + " WHERE ss.retired=false ") + " and ss.salaryCycle=:sc ";
        HashMap hm = new HashMap();
        hm.put("sc", getSalaryCycle());
        items = getStaffSalaryFacade().findByJpql(sql, hm);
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

    public StaffSalary getCurrent() {
        if (current == null) {
            current = new StaffSalary();
        }
        return current;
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

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public double getOverTimeValuePerMinute() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getOverTimeValuePerMinute — see lower::lir's module docs");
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

    // TODO(body: retention_calls_stubbed_member:calculateOverTimeMinute)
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

    // TODO(body: retention_calls_stubbed_member:calValue)
    private Double setHoliDayAllowance(PaysheetComponentType paysheetComponentType, DayType dayType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setHoliDayAllowance — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calValue)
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
                allownaceValue += staffSalaryComponant.getComponantValue();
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
        if ((getSalaryCycle().getSalaryAdvanceFromDate() == null) || (getSalaryCycle().getSalaryAdvanceToDate() == null)) {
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

    private double fetchAndSetSalaryAdvance() {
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
            return salaryComponant.getComponantValue();
        }
        return 0;
    }

    private StaffSalaryComponant fetchSalaryAdvance(Staff staff) {
        String sql = ((("select sc from StaffSalaryComponant sc " + " where sc.retired=false ") + " and sc.salaryCycle=:sc ") + " and sc.staff=:stf") + " and sc.staffPaysheetComponent.paysheetComponent.componentType=:ct";
        HashMap hm = new HashMap();
        hm.put("sc", getSalaryCycle());
        hm.put("stf", staff);
        hm.put("ct", PaysheetComponentType.Salary_Advance_Deduction);
        return staffSalaryComponantFacade.findFirstByJpql(sql, hm);
    }

    // TODO(body: retention_calls_stubbed_member:deleteSalaryComponent)
    public void deleteAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteAll — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    public void deleteSalaryComponent(StaffSalary staffSalary) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteSalaryComponent — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    public void generate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generate — see lower::lir's module docs");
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

    public void fetchStaffSalay() {
        String sql;
        HashMap hm = new HashMap();
        sql = ("SELECT ss FROM StaffSalary ss " + " WHERE ss.retired=false ") + " and ss.salaryCycle=:sc ";
        hm.put("sc", getSalaryCycle());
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
            sql += " and ss.staff.roster=:rs ";
            hm.put("rs", getReportKeyWord().getRoster());
        }
        sql += " order by ss.staff.codeInterger";
        items = getStaffSalaryFacade().findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:save)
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
