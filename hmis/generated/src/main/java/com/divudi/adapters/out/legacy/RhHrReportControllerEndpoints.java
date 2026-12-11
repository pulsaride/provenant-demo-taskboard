package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.hr.HrReportController;
import com.divudi.adapters.out.legacy.bean.hr.SalaryCycleController;
import com.divudi.domain.core.data.hr.DayType;
import com.divudi.domain.core.data.hr.LeaveType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.hr.Designation;
import com.divudi.core.entity.hr.Grade;
import com.divudi.core.entity.hr.HrForm;
import com.divudi.core.entity.hr.Roster;
import com.divudi.core.entity.hr.Shift;
import com.divudi.core.entity.hr.StaffCategory;
import com.divudi.core.entity.hr.StaffLeave;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhHrReportControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<HrReportController> hrReportControllerProvider;
    private final ObjectProvider<SalaryCycleController> salaryCycleControllerProvider;

    public RhHrReportControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<HrReportController> hrReportControllerProvider, ObjectProvider<SalaryCycleController> salaryCycleControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.hrReportControllerProvider = hrReportControllerProvider;
        this.salaryCycleControllerProvider = salaryCycleControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/lieuEntitle")
    public ResponseEntity<Double> apiHrreportcontrollerLieuentitle() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLieuEntitle());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/staffLeaveSystem")
    public ResponseEntity<List<HrReportControllerStaffLeaveSystemView>> apiHrreportcontrollerStaffleavesystem() {
        HrReportController bean = hrReportControllerProvider.getObject();
        List<StaffLeave> legacyItems = bean.getStaffLeaveSystem();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toHrReportControllerStaffLeaveSystemView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record HrReportControllerStaffLeaveSystemView(HrReportControllerStaffLeaveSystemFormView form, Long id, String leaveDate, LeaveType leaveType, double qty) {}

    private static HrReportControllerStaffLeaveSystemView toHrReportControllerStaffLeaveSystemView(StaffLeave source) {
        return source == null ? null : new HrReportControllerStaffLeaveSystemView(source.getForm() == null ? null : toHrReportControllerStaffLeaveSystemFormView(source.getForm()), source.getId(), source.getLeaveDate() == null ? "" : String.valueOf(source.getLeaveDate()), source.getLeaveType(), source.getQty());
    }

    public record HrReportControllerStaffLeaveSystemFormView(String comments) {}

    private static HrReportControllerStaffLeaveSystemFormView toHrReportControllerStaffLeaveSystemFormView(HrForm source) {
        return source == null ? null : new HrReportControllerStaffLeaveSystemFormView(source.getComments());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/nopayEntitle")
    public ResponseEntity<Double> apiHrreportcontrollerNopayentitle() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNopayEntitle());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/shiftLists")
    public ResponseEntity<List<HrReportControllerShiftListsView>> apiHrreportcontrollerShiftlists() {
        HrReportController bean = hrReportControllerProvider.getObject();
        List<Shift> legacyItems = bean.getShiftLists();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toHrReportControllerShiftListsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record HrReportControllerShiftListsView(DayType dayType, double durationMin, @JsonInclude(JsonInclude.Include.NON_NULL) String endingTime, boolean firstShift, boolean halfShift, boolean hideShift, boolean lastShift, double leaveHourFull, double leaveHourHalf, String name, HrReportControllerShiftListsNextShiftView nextShift, HrReportControllerShiftListsPreviousShiftView previousShift, HrReportControllerShiftListsRosterView roster, @JsonInclude(JsonInclude.Include.NON_NULL) String startingTime) {}

    private static HrReportControllerShiftListsView toHrReportControllerShiftListsView(Shift source) {
        return source == null ? null : new HrReportControllerShiftListsView(source.getDayType(), source.getDurationMin(), null, source.isFirstShift(), source.isHalfShift(), source.isHideShift(), source.isLastShift(), source.getLeaveHourFull(), source.getLeaveHourHalf(), source.getName(), source.getNextShift() == null ? null : toHrReportControllerShiftListsNextShiftView(source.getNextShift()), source.getPreviousShift() == null ? null : toHrReportControllerShiftListsPreviousShiftView(source.getPreviousShift()), source.getRoster() == null ? null : toHrReportControllerShiftListsRosterView(source.getRoster()), null);
    }

    public record HrReportControllerShiftListsNextShiftView(String name) {}

    private static HrReportControllerShiftListsNextShiftView toHrReportControllerShiftListsNextShiftView(Shift source) {
        return source == null ? null : new HrReportControllerShiftListsNextShiftView(source.getName());
    }

    public record HrReportControllerShiftListsPreviousShiftView(String name) {}

    private static HrReportControllerShiftListsPreviousShiftView toHrReportControllerShiftListsPreviousShiftView(Shift source) {
        return source == null ? null : new HrReportControllerShiftListsPreviousShiftView(source.getName());
    }

    public record HrReportControllerShiftListsRosterView(String name) {}

    private static HrReportControllerShiftListsRosterView toHrReportControllerShiftListsRosterView(Roster source) {
        return source == null ? null : new HrReportControllerShiftListsRosterView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffShiftHistory")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffshifthistory(@RequestBody HrReportControllerCreateStaffShiftHistoryRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffShiftHistory();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffShiftHistoryRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/resetSystemLeave")
    public ResponseEntity<Void> apiHrreportcontrollerResetsystemleave() {
        HrReportController bean = hrReportControllerProvider.getObject();
        bean.resetSystemLeave();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/merchantileCountTotal")
    public ResponseEntity<Double> apiHrreportcontrollerMerchantilecounttotal() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMerchantileCountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/updateStaffPaysheetComponent")
    public ResponseEntity<Void> apiHrreportcontrollerUpdatestaffpaysheetcomponent() {
        HrReportController bean = hrReportControllerProvider.getObject();
        bean.updateStaffPaysheetComponent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/maternity2Utilized")
    public ResponseEntity<Double> apiHrreportcontrollerMaternity2utilized() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMaternity2Utilized());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/chequeNo")
    public ResponseEntity<String> apiHrreportcontrollerChequeno() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getChequeNo());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totaldayOffAllowance")
    public ResponseEntity<Double> apiHrreportcontrollerTotaldayoffallowance() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotaldayOffAllowance());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/maternity1Entitle")
    public ResponseEntity<Double> apiHrreportcontrollerMaternity1entitle() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMaternity1Entitle());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalPhOtMin")
    public ResponseEntity<Double> apiHrreportcontrollerTotalphotmin() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPhOtMin());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/makeNull")
    public ResponseEntity<Void> apiHrreportcontrollerMakenull() {
        HrReportController bean = hrReportControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createFingerPrintHistory")
    public ResponseEntity<Void> apiHrreportcontrollerCreatefingerprinthistory(@RequestBody HrReportControllerCreateFingerPrintHistoryRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createFingerPrintHistory();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateFingerPrintHistoryRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/hrReportController/updateLateLeaveData")
    public ResponseEntity<Void> apiHrreportcontrollerUpdatelateleavedata() {
        HrReportController bean = hrReportControllerProvider.getObject();
        bean.updateLateLeaveData();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/salaryNotGeneratedStaffs")
    public ResponseEntity<List<HrReportControllerSalaryNotGeneratedStaffsView>> apiHrreportcontrollerSalarynotgeneratedstaffs() {
        HrReportController bean = hrReportControllerProvider.getObject();
        List<Staff> legacyItems = bean.getSalaryNotGeneratedStaffs();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toHrReportControllerSalaryNotGeneratedStaffsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record HrReportControllerSalaryNotGeneratedStaffsView(Integer codeInterger, HrReportControllerSalaryNotGeneratedStaffsDesignationView designation, HrReportControllerSalaryNotGeneratedStaffsGradeView grade, HrReportControllerSalaryNotGeneratedStaffsPersonView person, HrReportControllerSalaryNotGeneratedStaffsRosterView roster, HrReportControllerSalaryNotGeneratedStaffsStaffCategoryView staffCategory) {}

    private static HrReportControllerSalaryNotGeneratedStaffsView toHrReportControllerSalaryNotGeneratedStaffsView(Staff source) {
        return source == null ? null : new HrReportControllerSalaryNotGeneratedStaffsView(source.getCodeInterger(), source.getDesignation() == null ? null : toHrReportControllerSalaryNotGeneratedStaffsDesignationView(source.getDesignation()), source.getGrade() == null ? null : toHrReportControllerSalaryNotGeneratedStaffsGradeView(source.getGrade()), source.getPerson() == null ? null : toHrReportControllerSalaryNotGeneratedStaffsPersonView(source.getPerson()), source.getRoster() == null ? null : toHrReportControllerSalaryNotGeneratedStaffsRosterView(source.getRoster()), source.getStaffCategory() == null ? null : toHrReportControllerSalaryNotGeneratedStaffsStaffCategoryView(source.getStaffCategory()));
    }

    public record HrReportControllerSalaryNotGeneratedStaffsDesignationView(String name) {}

    private static HrReportControllerSalaryNotGeneratedStaffsDesignationView toHrReportControllerSalaryNotGeneratedStaffsDesignationView(Designation source) {
        return source == null ? null : new HrReportControllerSalaryNotGeneratedStaffsDesignationView(source.getName());
    }

    public record HrReportControllerSalaryNotGeneratedStaffsGradeView(String name) {}

    private static HrReportControllerSalaryNotGeneratedStaffsGradeView toHrReportControllerSalaryNotGeneratedStaffsGradeView(Grade source) {
        return source == null ? null : new HrReportControllerSalaryNotGeneratedStaffsGradeView(source.getName());
    }

    public record HrReportControllerSalaryNotGeneratedStaffsPersonView(String name, String nameWithTitle) {}

    private static HrReportControllerSalaryNotGeneratedStaffsPersonView toHrReportControllerSalaryNotGeneratedStaffsPersonView(Person source) {
        return source == null ? null : new HrReportControllerSalaryNotGeneratedStaffsPersonView(source.getName(), source.getNameWithTitle());
    }

    public record HrReportControllerSalaryNotGeneratedStaffsRosterView(String name) {}

    private static HrReportControllerSalaryNotGeneratedStaffsRosterView toHrReportControllerSalaryNotGeneratedStaffsRosterView(Roster source) {
        return source == null ? null : new HrReportControllerSalaryNotGeneratedStaffsRosterView(source.getName());
    }

    public record HrReportControllerSalaryNotGeneratedStaffsStaffCategoryView(String name) {}

    private static HrReportControllerSalaryNotGeneratedStaffsStaffCategoryView toHrReportControllerSalaryNotGeneratedStaffsStaffCategoryView(StaffCategory source) {
        return source == null ? null : new HrReportControllerSalaryNotGeneratedStaffsStaffCategoryView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createMonthEndWorkTimeReportForMonth")
    public ResponseEntity<Void> apiHrreportcontrollerCreatemonthendworktimereportformonth(@RequestBody HrReportControllerCreateMonthEndWorkTimeReportForMonthRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SalaryCycleController salaryCycleControllerBean = salaryCycleControllerProvider.getObject();
        var convertedSalaryCycle = SalaryCycleEntityConverter.asObject(body.salaryCycle(), salaryCycleControllerBean);
        {
            var allowedOptions = salaryCycleControllerBean.getSalaryCycles();
            if (convertedSalaryCycle != null && (allowedOptions == null || !allowedOptions.contains(convertedSalaryCycle))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSalaryCycle(convertedSalaryCycle);
        bean.createMonthEndWorkTimeReportForMonth();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateMonthEndWorkTimeReportForMonthRequest(String salaryCycle) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createMonthEndWorkTimeReportNoPay")
    public ResponseEntity<Void> apiHrreportcontrollerCreatemonthendworktimereportnopay(@RequestBody HrReportControllerCreateMonthEndWorkTimeReportNoPayRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createMonthEndWorkTimeReportNoPay();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateMonthEndWorkTimeReportNoPayRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/medicalEntitle")
    public ResponseEntity<Double> apiHrreportcontrollerMedicalentitle() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMedicalEntitle());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/toDate")
    public ResponseEntity<Date> apiHrreportcontrollerTodate() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalOffdyOtValue")
    public ResponseEntity<Double> apiHrreportcontrollerTotaloffdyotvalue() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalOffdyOtValue());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/casualEntitle")
    public ResponseEntity<Double> apiHrreportcontrollerCasualentitle() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCasualEntitle());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/approve")
    public ResponseEntity<Void> apiHrreportcontrollerApprove(@RequestBody HrReportControllerApproveRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.approve();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerApproveRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/annualEntitle")
    public ResponseEntity<Double> apiHrreportcontrollerAnnualentitle() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAnnualEntitle());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/casualUtilized")
    public ResponseEntity<Double> apiHrreportcontrollerCasualutilized() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCasualUtilized());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/nopayUtilized")
    public ResponseEntity<Double> apiHrreportcontrollerNopayutilized() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNopayUtilized());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/maternity2Entitle")
    public ResponseEntity<Double> apiHrreportcontrollerMaternity2entitle() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMaternity2Entitle());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createMonthEndStaffShiftReport")
    public ResponseEntity<Void> apiHrreportcontrollerCreatemonthendstaffshiftreport(@RequestBody HrReportControllerCreateMonthEndStaffShiftReportRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createMonthEndStaffShiftReport();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateMonthEndStaffShiftReportRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/hold")
    public ResponseEntity<Boolean> apiHrreportcontrollerHold() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isHold());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/blocked")
    public ResponseEntity<Boolean> apiHrreportcontrollerBlocked() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBlocked());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffShiftLieAllowed")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffshiftlieallowed(@RequestBody HrReportControllerCreateStaffShiftLieAllowedRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffShiftLieAllowed();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffShiftLieAllowedRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createMonthEndWorkTimeReportBySalaryGenerationMethod")
    public ResponseEntity<Void> apiHrreportcontrollerCreatemonthendworktimereportbysalarygenerationmethod(@RequestBody HrReportControllerCreateMonthEndWorkTimeReportBySalaryGenerationMethodRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createMonthEndWorkTimeReportBySalaryGenerationMethod();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateMonthEndWorkTimeReportBySalaryGenerationMethodRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalAttendance")
    public ResponseEntity<Double> apiHrreportcontrollerTotalattendance() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAttendance());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffShiftOnlyOt")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffshiftonlyot(@RequestBody HrReportControllerCreateStaffShiftOnlyOtRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setDayTypesSelected(body.dayTypesSelected());
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffShiftOnlyOt();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffShiftOnlyOtRequest(DayType[] dayTypesSelected, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffShift")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffshift(@RequestBody HrReportControllerCreateStaffShiftRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffShift();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffShiftRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/total")
    public ResponseEntity<Double> apiHrreportcontrollerTotal() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/annualUtilized")
    public ResponseEntity<Double> apiHrreportcontrollerAnnualutilized() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAnnualUtilized());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalRatePerMinut")
    public ResponseEntity<Double> apiHrreportcontrollerTotalrateperminut() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRatePerMinut());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalOffDayOtMin")
    public ResponseEntity<Double> apiHrreportcontrollerTotaloffdayotmin() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalOffDayOtMin());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalValue")
    public ResponseEntity<Double> apiHrreportcontrollerTotalvalue() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalValue());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffShiftLateOut")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffshiftlateout(@RequestBody HrReportControllerCreateStaffShiftLateOutRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffShiftLateOut();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffShiftLateOutRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalBasicValue")
    public ResponseEntity<Double> apiHrreportcontrollerTotalbasicvalue() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBasicValue());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffWorkingTimeBelow28")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffworkingtimebelow28(@RequestBody HrReportControllerCreateStaffWorkingTimeBelow28Request body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffWorkingTimeBelow28();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffWorkingTimeBelow28Request(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffShiftLateIn")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffshiftlatein(@RequestBody HrReportControllerCreateStaffShiftLateInRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffShiftLateIn();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffShiftLateInRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffWorkingTime")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffworkingtime(@RequestBody HrReportControllerCreateStaffWorkingTimeRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffWorkingTime();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffWorkingTimeRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/hrReportController/updateAutomaticData")
    public ResponseEntity<Void> apiHrreportcontrollerUpdateautomaticdata() {
        HrReportController bean = hrReportControllerProvider.getObject();
        bean.updateAutomaticData();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalOvertimeMinit")
    public ResponseEntity<Double> apiHrreportcontrollerTotalovertimeminit() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalOvertimeMinit());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createMonthEndReport")
    public ResponseEntity<Void> apiHrreportcontrollerCreatemonthendreport(@RequestBody HrReportControllerCreateMonthEndReportRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createMonthEndReport();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateMonthEndReportRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffListAll")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestafflistall() {
        HrReportController bean = hrReportControllerProvider.getObject();
        bean.createStaffListAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createFingerPrintApproved")
    public ResponseEntity<Void> apiHrreportcontrollerCreatefingerprintapproved(@RequestBody HrReportControllerCreateFingerPrintApprovedRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createFingerPrintApproved();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateFingerPrintApprovedRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createFingerPrintRecordAll")
    public ResponseEntity<Void> apiHrreportcontrollerCreatefingerprintrecordall(@RequestBody HrReportControllerCreateFingerPrintRecordAllRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createFingerPrintRecordAll();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateFingerPrintRecordAllRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalExtraDutyNormalMinute")
    public ResponseEntity<Double> apiHrreportcontrollerTotalextradutynormalminute() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalExtraDutyNormalMinute());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/medicalUtilized")
    public ResponseEntity<Double> apiHrreportcontrollerMedicalutilized() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMedicalUtilized());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createFingerPrintNotApproved")
    public ResponseEntity<Void> apiHrreportcontrollerCreatefingerprintnotapproved(@RequestBody HrReportControllerCreateFingerPrintNotApprovedRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createFingerPrintNotApproved();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateFingerPrintNotApprovedRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/maternity1Utilized")
    public ResponseEntity<Double> apiHrreportcontrollerMaternity1utilized() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMaternity1Utilized());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/poyaCountTotal")
    public ResponseEntity<Double> apiHrreportcontrollerPoyacounttotal() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPoyaCountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/updateHoliday")
    public ResponseEntity<Void> apiHrreportcontrollerUpdateholiday() {
        HrReportController bean = hrReportControllerProvider.getObject();
        bean.updateHoliday();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/dutyLeaveEntitle")
    public ResponseEntity<Double> apiHrreportcontrollerDutyleaveentitle() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDutyLeaveEntitle());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/reset")
    public ResponseEntity<Void> apiHrreportcontrollerReset(@RequestBody HrReportControllerResetRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SalaryCycleController salaryCycleControllerBean = salaryCycleControllerProvider.getObject();
        var convertedSalaryCycle = SalaryCycleEntityConverter.asObject(body.salaryCycle(), salaryCycleControllerBean);
        {
            var allowedOptions = salaryCycleControllerBean.getSalaryCycles();
            if (convertedSalaryCycle != null && (allowedOptions == null || !allowedOptions.contains(convertedSalaryCycle))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSalaryCycle(convertedSalaryCycle);
        bean.reset();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerResetRequest(String salaryCycle) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffWrokedDetail")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffwrokeddetail(@RequestBody HrReportControllerCreateStaffWrokedDetailRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SalaryCycleController salaryCycleControllerBean = salaryCycleControllerProvider.getObject();
        var convertedSalaryCycle = SalaryCycleEntityConverter.asObject(body.salaryCycle(), salaryCycleControllerBean);
        {
            var allowedOptions = salaryCycleControllerBean.getSalaryCycles();
            if (convertedSalaryCycle != null && (allowedOptions == null || !allowedOptions.contains(convertedSalaryCycle))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSalaryCycle(convertedSalaryCycle);
        bean.createStaffWrokedDetail();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffWrokedDetailRequest(String salaryCycle) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createFingerPrintRecordLogged")
    public ResponseEntity<Void> apiHrreportcontrollerCreatefingerprintrecordlogged(@RequestBody HrReportControllerCreateFingerPrintRecordLoggedRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createFingerPrintRecordLogged();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateFingerPrintRecordLoggedRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/lieuUtilized")
    public ResponseEntity<Double> apiHrreportcontrollerLieuutilized() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLieuUtilized());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffLeaveDetail")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffleavedetail(@RequestBody HrReportControllerCreateStaffLeaveDetailRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffLeaveDetail();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffLeaveDetailRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/dutyLeaveUtilized")
    public ResponseEntity<Double> apiHrreportcontrollerDutyleaveutilized() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDutyLeaveUtilized());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalTransNetSalary")
    public ResponseEntity<Double> apiHrreportcontrollerTotaltransnetsalary() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalTransNetSalary());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totaldayOffCount")
    public ResponseEntity<Double> apiHrreportcontrollerTotaldayoffcount() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotaldayOffCount());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalPhOtValue")
    public ResponseEntity<Double> apiHrreportcontrollerTotalphotvalue() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalPhOtValue());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffShiftEarlyIn")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffshiftearlyin(@RequestBody HrReportControllerCreateStaffShiftEarlyInRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffShiftEarlyIn();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffShiftEarlyInRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/selectDepartments")
    public ResponseEntity<List<HrReportControllerSelectDepartmentsView>> apiHrreportcontrollerSelectdepartments() {
        HrReportController bean = hrReportControllerProvider.getObject();
        List<Department> legacyItems = bean.getSelectDepartments();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toHrReportControllerSelectDepartmentsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record HrReportControllerSelectDepartmentsView(String departmentCode, HrReportControllerSelectDepartmentsInstitutionView institution, String name) {}

    private static HrReportControllerSelectDepartmentsView toHrReportControllerSelectDepartmentsView(Department source) {
        return source == null ? null : new HrReportControllerSelectDepartmentsView(source.getDepartmentCode(), source.getInstitution() == null ? null : toHrReportControllerSelectDepartmentsInstitutionView(source.getInstitution()), source.getName());
    }

    public record HrReportControllerSelectDepartmentsInstitutionView(String name) {}

    private static HrReportControllerSelectDepartmentsInstitutionView toHrReportControllerSelectDepartmentsInstitutionView(Institution source) {
        return source == null ? null : new HrReportControllerSelectDepartmentsInstitutionView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffList")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestafflist() {
        HrReportController bean = hrReportControllerProvider.getObject();
        bean.createStaffList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffShiftEarlyOut")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffshiftearlyout(@RequestBody HrReportControllerCreateStaffShiftEarlyOutRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffShiftEarlyOut();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffShiftEarlyOutRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalOverTime")
    public ResponseEntity<Double> apiHrreportcontrollerTotalovertime() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalOverTime());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffShiftLieAllowedWorked")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffshiftlieallowedworked(@RequestBody HrReportControllerCreateStaffShiftLieAllowedWorkedRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffShiftLieAllowedWorked();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffShiftLieAllowedWorkedRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/salaryGeneratedStaffs")
    public ResponseEntity<List<HrReportControllerSalaryGeneratedStaffsView>> apiHrreportcontrollerSalarygeneratedstaffs() {
        HrReportController bean = hrReportControllerProvider.getObject();
        List<Staff> legacyItems = bean.getSalaryGeneratedStaffs();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toHrReportControllerSalaryGeneratedStaffsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record HrReportControllerSalaryGeneratedStaffsView(Integer codeInterger, HrReportControllerSalaryGeneratedStaffsDesignationView designation, HrReportControllerSalaryGeneratedStaffsGradeView grade, HrReportControllerSalaryGeneratedStaffsPersonView person, HrReportControllerSalaryGeneratedStaffsRosterView roster, HrReportControllerSalaryGeneratedStaffsStaffCategoryView staffCategory) {}

    private static HrReportControllerSalaryGeneratedStaffsView toHrReportControllerSalaryGeneratedStaffsView(Staff source) {
        return source == null ? null : new HrReportControllerSalaryGeneratedStaffsView(source.getCodeInterger(), source.getDesignation() == null ? null : toHrReportControllerSalaryGeneratedStaffsDesignationView(source.getDesignation()), source.getGrade() == null ? null : toHrReportControllerSalaryGeneratedStaffsGradeView(source.getGrade()), source.getPerson() == null ? null : toHrReportControllerSalaryGeneratedStaffsPersonView(source.getPerson()), source.getRoster() == null ? null : toHrReportControllerSalaryGeneratedStaffsRosterView(source.getRoster()), source.getStaffCategory() == null ? null : toHrReportControllerSalaryGeneratedStaffsStaffCategoryView(source.getStaffCategory()));
    }

    public record HrReportControllerSalaryGeneratedStaffsDesignationView(String name) {}

    private static HrReportControllerSalaryGeneratedStaffsDesignationView toHrReportControllerSalaryGeneratedStaffsDesignationView(Designation source) {
        return source == null ? null : new HrReportControllerSalaryGeneratedStaffsDesignationView(source.getName());
    }

    public record HrReportControllerSalaryGeneratedStaffsGradeView(String name) {}

    private static HrReportControllerSalaryGeneratedStaffsGradeView toHrReportControllerSalaryGeneratedStaffsGradeView(Grade source) {
        return source == null ? null : new HrReportControllerSalaryGeneratedStaffsGradeView(source.getName());
    }

    public record HrReportControllerSalaryGeneratedStaffsPersonView(String name, String nameWithTitle) {}

    private static HrReportControllerSalaryGeneratedStaffsPersonView toHrReportControllerSalaryGeneratedStaffsPersonView(Person source) {
        return source == null ? null : new HrReportControllerSalaryGeneratedStaffsPersonView(source.getName(), source.getNameWithTitle());
    }

    public record HrReportControllerSalaryGeneratedStaffsRosterView(String name) {}

    private static HrReportControllerSalaryGeneratedStaffsRosterView toHrReportControllerSalaryGeneratedStaffsRosterView(Roster source) {
        return source == null ? null : new HrReportControllerSalaryGeneratedStaffsRosterView(source.getName());
    }

    public record HrReportControllerSalaryGeneratedStaffsStaffCategoryView(String name) {}

    private static HrReportControllerSalaryGeneratedStaffsStaffCategoryView toHrReportControllerSalaryGeneratedStaffsStaffCategoryView(StaffCategory source) {
        return source == null ? null : new HrReportControllerSalaryGeneratedStaffsStaffCategoryView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/poyaAllowanceValueTotal")
    public ResponseEntity<Double> apiHrreportcontrollerPoyaallowancevaluetotal() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPoyaAllowanceValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createFingerPrintRecordNoShiftSetted")
    public ResponseEntity<Void> apiHrreportcontrollerCreatefingerprintrecordnoshiftsetted(@RequestBody HrReportControllerCreateFingerPrintRecordNoShiftSettedRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createFingerPrintRecordNoShiftSetted();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateFingerPrintRecordNoShiftSettedRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/dayTypesSelected")
    public ResponseEntity<DayType[]> apiHrreportcontrollerDaytypesselected() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDayTypesSelected());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/listnerCheckStaffRetierd")
    public ResponseEntity<Void> apiHrreportcontrollerListnercheckstaffretierd() {
        HrReportController bean = hrReportControllerProvider.getObject();
        bean.listnerCheckStaffRetierd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/noPayValueBasicTotal")
    public ResponseEntity<Double> apiHrreportcontrollerNopayvaluebasictotal() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNoPayValueBasicTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createShiftTable")
    public ResponseEntity<Void> apiHrreportcontrollerCreateshifttable() {
        HrReportController bean = hrReportControllerProvider.getObject();
        bean.createShiftTable();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/merchantileAllowanceValueTotal")
    public ResponseEntity<Double> apiHrreportcontrollerMerchantileallowancevaluetotal() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMerchantileAllowanceValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createMonthEndWorkTimeReport")
    public ResponseEntity<Void> apiHrreportcontrollerCreatemonthendworktimereport(@RequestBody HrReportControllerCreateMonthEndWorkTimeReportRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createMonthEndWorkTimeReport();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateMonthEndWorkTimeReportRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/noPayValueAllowanceTotal")
    public ResponseEntity<Double> apiHrreportcontrollerNopayvalueallowancetotal() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNoPayValueAllowanceTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalRatePerMinutPhOt")
    public ResponseEntity<Double> apiHrreportcontrollerTotalrateperminutphot() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRatePerMinutPhOt());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/noPayCountTotal")
    public ResponseEntity<Double> apiHrreportcontrollerNopaycounttotal() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNoPayCountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/lateNoPayCountTotal")
    public ResponseEntity<Double> apiHrreportcontrollerLatenopaycounttotal() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLateNoPayCountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/hrReportController/updateOverTimeValuePerSecond")
    public ResponseEntity<Void> apiHrreportcontrollerUpdateovertimevaluepersecond() {
        HrReportController bean = hrReportControllerProvider.getObject();
        bean.updateOverTimeValuePerSecond();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalTransEpfEtfDiductableSalary")
    public ResponseEntity<Double> apiHrreportcontrollerTotaltransepfetfdiductablesalary() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalTransEpfEtfDiductableSalary());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffShiftWorked")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffshiftworked(@RequestBody HrReportControllerCreateStaffShiftWorkedRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffShiftWorked();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffShiftWorkedRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/fromDate")
    public ResponseEntity<Date> apiHrreportcontrollerFromdate() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/hrReportController/totalOtValue")
    public ResponseEntity<Double> apiHrreportcontrollerTotalotvalue() {
        HrReportController bean = hrReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalOtValue());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/createStaffShiftExtra")
    public ResponseEntity<Void> apiHrreportcontrollerCreatestaffshiftextra(@RequestBody HrReportControllerCreateStaffShiftExtraRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createStaffShiftExtra();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerCreateStaffShiftExtraRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.HrReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/hrReportController/back")
    public ResponseEntity<Void> apiHrreportcontrollerBack(@RequestBody HrReportControllerBackRequest body) {
        HrReportController bean = hrReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.back();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record HrReportControllerBackRequest(String fromDate, String toDate) {}
}
