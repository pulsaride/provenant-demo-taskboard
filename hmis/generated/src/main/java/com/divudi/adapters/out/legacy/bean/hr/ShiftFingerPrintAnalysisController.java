package com.divudi.adapters.out.legacy.bean.hr;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ShiftTable;
import com.divudi.domain.core.data.hr.DayType;
import com.divudi.adapters.out.legacy.core.data.hr.FingerPrintComparator;
import com.divudi.domain.core.data.hr.FingerPrintRecordType;
import com.divudi.domain.core.data.hr.LeaveType;
import com.divudi.domain.core.data.hr.Times;
import com.divudi.core.entity.Form;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.AdditionalForm;
import com.divudi.core.entity.hr.FingerPrintRecord;
import com.divudi.core.entity.hr.FingerPrintRecordHistory;
import com.divudi.core.entity.hr.HrForm;
import com.divudi.core.entity.hr.Roster;
import com.divudi.core.entity.hr.StaffLeave;
import com.divudi.core.entity.hr.StaffShift;
import com.divudi.core.entity.hr.StaffShiftExtra;
import com.divudi.adapters.out.legacy.core.facade.FingerPrintRecordFacade;
import com.divudi.adapters.out.legacy.core.facade.FingerPrintRecordHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.FormFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffLeaveFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffShiftFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.HumanResourceBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: humanResourceBean: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class ShiftFingerPrintAnalysisController implements Serializable {

    public ShiftFingerPrintAnalysisController() {
    }

    @Autowired
    @Lazy
    StaffShiftFacade staffShiftFacade;

    @Autowired
    @Lazy
    FingerPrintRecordFacade fingerPrintRecordFacade;

    @Autowired
    @Lazy
    StaffLeaveFacade staffLeaveFacade;

    @Autowired
    @Lazy
    FormFacade formFacade;

    @Inject
    SessionController sessionController;

    @Inject
    StaffLeaveApplicationFormController staffLeaveApplicationFormController;

    @Inject
    StaffAdditionalFormController staffAdditionalFormController;

    @Inject
    ShiftTableController shiftTableController;

    DayType dayType;

    Date fromDate;

    Date toDate;

    Roster roster;

    boolean flag;

    boolean backButtonIsActive;

    String backButtonPage;

    List<ShiftTable> shiftTables;

    private List<String> errorMessage = null;

    @Inject
    PhDateController phDateController;

    @Inject
    StaffLeaveFromLateAndEarlyController staffLeaveFromLateAndEarlyController;

    @Autowired
    @Lazy
    FingerPrintRecordHistoryFacade fingerPrintRecordHistoryFacade;

    Staff staff;

    public String back() {
        backButtonIsActive = false;
        String t = backButtonPage;
        backButtonPage = "";
        return t;
    }

    public boolean isFlag() {
        return flag;
    }

    public void setFlag(boolean flag) {
        this.flag = flag;
    }

    public void toStaffLeaveApplicationFormController() {
        staffLeaveApplicationFormController.setStaff(staff);
        staffLeaveApplicationFormController.setFromDate(fromDate);
        staffLeaveApplicationFormController.setToDate(toDate);
    }

    public void toStaffAdditionalFormController() {
        staffAdditionalFormController.setStaff(staff);
        staffAdditionalFormController.setFromDate(fromDate);
        staffAdditionalFormController.setToDate(toDate);
    }

    public void toShiftTableController() {
        shiftTableController.setFromDate(fromDate);
        shiftTableController.setToDate(toDate);
        shiftTableController.setStaff(staff);
        shiftTableController.setRoster(roster);
    }

    public StaffLeaveFacade getStaffLeaveFacade() {
        return staffLeaveFacade;
    }

    public void setStaffLeaveFacade(StaffLeaveFacade staffLeaveFacade) {
        this.staffLeaveFacade = staffLeaveFacade;
    }

    public DayType getDayType() {
        return dayType;
    }

    public void setDayType(DayType dayType) {
        this.dayType = dayType;
    }

    public FormFacade getFormFacade() {
        return formFacade;
    }

    public void setFormFacade(FormFacade formFacade) {
        this.formFacade = formFacade;
    }

    public void restTimeStamp(FingerPrintRecord fingerPrintRecord) {
        if (fingerPrintRecord == null) {
            return;
        }
        if (fingerPrintRecord.getLoggedRecord() != null) {
            fingerPrintRecord.setRecordTimeStamp(fingerPrintRecord.getLoggedRecord().getRecordTimeStamp());
        } else {
            fingerPrintRecord.setRecordTimeStamp(null);
        }
    }

    public void makeTableNull() {
        shiftTables = null;
        errorMessage = null;
    }

    public void checkFromdateBeforeToDate(StaffShift staffShift) {
        Calendar cal1 = Calendar.getInstance();
        Calendar cal2 = Calendar.getInstance();
        cal1.setTime(staffShift.getShiftStartTime());
        cal2.setTime(staffShift.getShiftEndTime());
        if (cal1.getTimeInMillis() > cal2.getTimeInMillis()) {
            JsfUtil.addErrorMessage("To Date Must Be lager Than From Date");
            return;
        }
    }

    public void calDayCount(StaffShift staffShift) {
        Calendar cal1 = Calendar.getInstance();
        Calendar cal2 = Calendar.getInstance();
        cal1.setTime(staffShift.getShiftStartTime());
        cal2.setTime(staffShift.getShiftEndTime());
        Long daycount = (cal1.getTimeInMillis() - cal2.getTimeInMillis()) / (((1000 * 60) * 60) * 24);
        if (daycount > 2) {
            JsfUtil.addErrorMessage("Date Must Be less Than 2 Days");
            return;
        }
    }

    public void listenStart(StaffShift staffShift) {
        if (staffShift == null) {
            return;
        }

        if (staffShift.getStartRecord() == null) {
            return;
        }

        if (staffShift.getStartRecord().getLoggedRecord() != null) {
            return;
        }

        if (staffShift.getShift() != null
                && staffShift.getLeaveType() != null
                && !staffShift.getLeaveType().isFullDayLeave()
                && staffShift.getEndRecord() != null
                && staffShift.getEndRecord().getRecordTimeStamp() != null) {

            Calendar cal = Calendar.getInstance();
            cal.setTime(staffShift.getEndRecord().getRecordTimeStamp());
            cal.add(Calendar.HOUR, 0 - (int) staffShift.getShift().getLeaveHourHalf());
            staffShift.getStartRecord().setRecordTimeStamp(cal.getTime());
            return;
        }

//        checkFromdateBeforeToDate(staffShift);
//        calDayCount(staffShift);
        staffShift.getStartRecord().setRecordTimeStamp(staffShift.getShiftStartTime());
//        fingerPrintRecordFacade.edit(staffShift.getStartRecord());
//        staffShiftFacade.edit(staffShift);
    }

    public void listenEnd(StaffShift staffShift) {
        if (staffShift == null) {
            return;
        }
    
        if (staffShift.getEndRecord() == null) {
            return;
        }
    
        if (staffShift.getEndRecord().getLoggedRecord() != null) {
            return;
        }

        if (staffShift.getShift() != null
                && staffShift.getLeaveType() != null
                && !staffShift.getLeaveType().isFullDayLeave()
                && staffShift.getStartRecord() != null
                && staffShift.getStartRecord().getRecordTimeStamp() != null) {

            Calendar cal = Calendar.getInstance();
            cal.setTime(staffShift.getStartRecord().getRecordTimeStamp());
            cal.add(Calendar.HOUR, (int) staffShift.getShift().getLeaveHourHalf());
            staffShift.getEndRecord().setRecordTimeStamp(cal.getTime());
            return;
        }

//        checkFromdateBeforeToDate(staffShift);
//        calDayCount(staffShift);
        staffShift.getEndRecord().setRecordTimeStamp(staffShift.getShiftEndTime());

//        fingerPrintRecordFacade.edit(staffShift.getEndRecord());
//        staffShiftFacade.edit(staffShift);
    }

    public void listenClear(StaffShift staffShift) {
        staffShift.getEndRecord().setRetired(true);
        getFingerPrintRecordFacade().edit(staffShift.getEndRecord());
        staffShift.setEndRecord(null);

        staffShift.getStartRecord().setRetired(true);
        getFingerPrintRecordFacade().edit(staffShift.getStartRecord());
        staffShift.setStartRecord(null);

        getStaffShiftFacade().edit(staffShift);
    }

    public void selectRosterLstener() {
        makeTableNull();
    }

    private boolean errorCheck() {
        return (getFromDate() == null) || (getToDate() == null);
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    private void fetchTimeFromAddiationalFrom(StaffShift ss, FingerPrintRecord fingerPrintRecordIn, FingerPrintRecord fingerPrintRecordOut, Set<FingerPrintRecord> fingerPrintRecords, HrForm additionalForm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchTimeFromAddiationalFrom — see lower::lir's module docs");
    }

    public void fetchAndSetDayType(StaffShift ss) {
        if ((ss.getDayType() == DayType.Extra) || (ss.getDayType() == DayType.DayOff)) {
            return;
        }
        ss.setDayType(null);
        DayType dtp = phDateController.getHolidayType(ss.getShiftDate());
        ss.setDayType(dtp);
        if (dtp == null) {
            if (ss.getShift() != null) {
                ss.setDayType(ss.getShift().getDayType());
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    private void fetchAndSetStaffLeave(StaffShift ss) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchAndSetStaffLeave — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    public void createShiftTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createShiftTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    public void createShiftTableByStaff() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createShiftTableByStaff — see lower::lir's module docs");
    }

    private List<Form> fetchAdditionalForm(StaffShift staffShift) {
        String sql = ("select s from AdditionalForm s " + " where s.retired=false ") + " and s.staffShift=:stf";
        HashMap hm = new HashMap();
        hm.put("stf", staffShift);
        List<Form> list = formFacade.findByJpql(sql, hm);
        if (list == null) {
            return null;
        } else {
            return list;
        }
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    private void setShiftTableData(StaffShift ss) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setShiftTableData — see lower::lir's module docs");
    }

    private void checkLeave(StaffShift ss) {
        LeaveType leaveType = ss.getLeaveType();
        boolean flagLeave = false;
        if (leaveType != null && leaveType.isFullDayLeave()) {
            flagLeave = true;
        }

        if (flagLeave) {
            if (ss.getStartRecord() != null && ss.getStartRecord().getRecordTimeStamp() != null) {
                ss.getStartRecord().setRecordTimeStamp(null);
            }
            if (ss.getEndRecord() != null && ss.getEndRecord().getRecordTimeStamp() != null) {
                ss.getEndRecord().setRecordTimeStamp(null);
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    public void createShiftTableAdditional() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createShiftTableAdditional — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    public void createShiftTableAdditionalByStaff() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createShiftTableAdditionalByStaff — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    public void createShiftTableReset() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createShiftTableReset — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    public void createShiftTableResetByStaff() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createShiftTableResetByStaff — see lower::lir's module docs");
    }

    public void fingerPrintSelectListenerStartRecord(StaffShift staffShift) {
        if (staffShift == null) {
            return;
        }
        if ((staffShift.getStartRecord() != null) && (staffShift.getStartRecord().getStaffShift() != null)) {
            JsfUtil.addErrorMessage("This record associated with anther staff shift");
            return;
        }
        FingerPrintRecord fingerPrintRecord = staffShift.getStartRecord();
        if (fingerPrintRecord != null) {
            fingerPrintRecord.setTimes(Times.inTime);
        }
    }

    public void fingerPrintSelectListenerEndRecord(StaffShift staffShift) {
        if (staffShift == null) {
            return;
        }
        if ((staffShift.getEndRecord() != null) && (staffShift.getEndRecord().getStaffShift() != null)) {
            JsfUtil.addErrorMessage("This record associated with anther staff shift");
            return;
        }
        FingerPrintRecord fingerPrintRecord = staffShift.getEndRecord();
        if (fingerPrintRecord != null) {
            fingerPrintRecord.setTimes(Times.outTime);
        }
    }

    private FingerPrintRecord createFingerPrint(StaffShift staffShift, FingerPrintRecordType fingerPrintRecordType, Times times) {
        FingerPrintRecord fpr = new FingerPrintRecord();
        fpr.setCreatedAt(new Date());
        fpr.setCreater(getSessionController().getLoggedUser());
        fpr.setFingerPrintRecordType(fingerPrintRecordType);
        fpr.setStaff(staffShift.getStaff());
        fpr.setStaffShift(staffShift);
        fpr.setTimes(times);
        fpr.setTransNew(true);
        fpr.setComments(("(NEW " + times.toString()) + " )");
        fingerPrintRecordFacade.create(fpr);
        return fpr;
    }

    // TODO(body: retention_calls_stubbed_member:getHumanResourceBean)
    private boolean errorCheckForSave(StaffShift ss, ShiftTable shiftTable) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for errorCheckForSave — see lower::lir's module docs");
    }

    public PhDateController getPhDateController() {
        return phDateController;
    }

    public void setPhDateController(PhDateController phDateController) {
        this.phDateController = phDateController;
    }

    public StaffLeaveFromLateAndEarlyController getStaffLeaveFromLateAndEarlyController() {
        return staffLeaveFromLateAndEarlyController;
    }

    public void setStaffLeaveFromLateAndEarlyController(StaffLeaveFromLateAndEarlyController staffLeaveFromLateAndEarlyController) {
        this.staffLeaveFromLateAndEarlyController = staffLeaveFromLateAndEarlyController;
    }

    public FingerPrintRecordHistoryFacade getFingerPrintRecordHistoryFacade() {
        return fingerPrintRecordHistoryFacade;
    }

    public void setFingerPrintRecordHistoryFacade(FingerPrintRecordHistoryFacade fingerPrintRecordHistoryFacade) {
        this.fingerPrintRecordHistoryFacade = fingerPrintRecordHistoryFacade;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    private void saveHistory(FingerPrintRecord fingerPrintRecord) {
        if (fingerPrintRecord == null) {
            return;
        }

        boolean flag = false;
        FingerPrintRecord fetchFingerPrintRecord = fingerPrintRecord.getId() != null ? fingerPrintRecordFacade.find(fingerPrintRecord.getId()) : null;

        if (fetchFingerPrintRecord == null) {
            flag = true;
        }

        if (fetchFingerPrintRecord != null) {
            Date date1 = fetchFingerPrintRecord.getRecordTimeStamp();
            Date date2 = fingerPrintRecord.getRecordTimeStamp();


            if (!Objects.equals(date1, date2)) {
                flag = true;
            }
        }

        if (flag) {
            FingerPrintRecordHistory fingerPrintRecordHistory = new FingerPrintRecordHistory();
            fingerPrintRecordHistory.setFingerPrintRecord(fingerPrintRecord);
            fingerPrintRecordHistory.setCreatedAt(new Date());
            fingerPrintRecordHistory.setCreater(sessionController.getLoggedUser());
            //Changes
            Date before = fetchFingerPrintRecord != null ? fetchFingerPrintRecord.getRecordTimeStamp() : null;

            fingerPrintRecordHistory.setBeforeChange(before);
            fingerPrintRecordHistory.setAfterChange(fingerPrintRecord.getRecordTimeStamp());
            fingerPrintRecordHistory.setStaff(fingerPrintRecord.getStaff());
            fingerPrintRecordHistory.setStaffShift(fingerPrintRecord.getStaffShift());
            if (fingerPrintRecord.getStaff() != null) {
                fingerPrintRecordHistory.setRoster(fingerPrintRecord.getStaff().getRoster());
            }
            if (fingerPrintRecord.getStaffShift() != null) {
                fingerPrintRecordHistory.setShift(fingerPrintRecord.getStaffShift().getShift());
            }
            if (fingerPrintRecord.getId() == null) {
                fingerPrintRecordFacade.create(fingerPrintRecord);
            }
            fingerPrintRecordHistoryFacade.create(fingerPrintRecordHistory);
        }
    }

    // TODO(body: retention_calls_stubbed_member:humanResourceBean)
    public void save() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for save — see lower::lir's module docs");
    }

    public boolean isBackButtonIsActive() {
        return backButtonIsActive;
    }

    public void setBackButtonIsActive(boolean backButtonIsActive) {
        this.backButtonIsActive = backButtonIsActive;
    }

    public String getBackButtonPage() {
        return backButtonPage;
    }

    public void setBackButtonPage(String backButtonPage) {
        this.backButtonPage = backButtonPage;
    }

    public FingerPrintRecordFacade getFingerPrintRecordFacade() {
        return fingerPrintRecordFacade;
    }

    public void setFingerPrintRecordFacade(FingerPrintRecordFacade fingerPrintRecordFacade) {
        this.fingerPrintRecordFacade = fingerPrintRecordFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public StaffShiftFacade getStaffShiftFacade() {
        return staffShiftFacade;
    }

    public void setStaffShiftFacade(StaffShiftFacade staffShiftFacade) {
        this.staffShiftFacade = staffShiftFacade;
    }

    public List<ShiftTable> getShiftTables() {
        return shiftTables;
    }

    public void setShiftTables(List<ShiftTable> shiftTables) {
        this.shiftTables = shiftTables;
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public HumanResourceBean getHumanResourceBean() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getHumanResourceBean — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:humanResourceBean)
    public void setHumanResourceBean(HumanResourceBean humanResourceBean) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setHumanResourceBean — see lower::lir's module docs");
    }

    public Roster getRoster() {
        return roster;
    }

    public void setRoster(Roster roster) {
        this.roster = roster;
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

    public List<String> getErrorMessage() {
        if (errorMessage == null) {
            errorMessage = new ArrayList<>();
        }
        return errorMessage;
    }

    public void setErrorMessage(List<String> errorMessage) {
        this.errorMessage = errorMessage;
    }
}
