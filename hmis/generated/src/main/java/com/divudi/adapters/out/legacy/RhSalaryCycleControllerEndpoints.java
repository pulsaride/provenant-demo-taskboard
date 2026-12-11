package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.hr.SalaryCycleController;
import com.divudi.core.entity.hr.StaffSalary;
import com.divudi.core.entity.hr.StaffSalaryComponant;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhSalaryCycleControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<SalaryCycleController> salaryCycleControllerProvider;

    public RhSalaryCycleControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<SalaryCycleController> salaryCycleControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.salaryCycleControllerProvider = salaryCycleControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/deductionalComponentTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerDeductionalcomponenttotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDeductionalComponentTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/holyDayAllowancesTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerHolydayallowancestotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHolyDayAllowancesTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/basicVal")
    public ResponseEntity<Double> apiSalarycyclecontrollerBasicval() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBasicVal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/extraDutyValueTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerExtradutyvaluetotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getExtraDutyValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/noPayBasic")
    public ResponseEntity<Double> apiSalarycyclecontrollerNopaybasic() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNoPayBasic());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/fillStaffPayRollNew")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffpayrollnew(@RequestBody SalaryCycleControllerFillStaffPayRollNewRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        var convertedCurrent = SalaryCycleEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getSalaryCycles();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.fillStaffPayRollNew();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerFillStaffPayRollNewRequest(String current) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/adjustmentToAllowancesTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerAdjustmenttoallowancestotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdjustmentToAllowancesTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/basicValueTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerBasicvaluetotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBasicValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/epfCompanyValueTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerEpfcompanyvaluetotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEpfCompanyValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/transTotAll")
    public ResponseEntity<Double> apiSalarycyclecontrollerTranstotall() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTransTotAll());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/adjustAll")
    public ResponseEntity<Double> apiSalarycyclecontrollerAdjustall() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdjustAll());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/epfDeduct")
    public ResponseEntity<Double> apiSalarycyclecontrollerEpfdeduct() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEpfDeduct());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/epfComVal")
    public ResponseEntity<Double> apiSalarycyclecontrollerEpfcomval() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEpfComVal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/delete")
    public ResponseEntity<Void> apiSalarycyclecontrollerDelete(@RequestBody SalaryCycleControllerDeleteRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueCurrentDayOffPhFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueCurrentDayOffPhFromDate = LegacyCalendarDates.parsePattern(body.currentDayOffPhFromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueCurrentDayOffPhFromDate, null, null);
        java.util.Date dateValueCurrentDayOffPhToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueCurrentDayOffPhToDate = LegacyCalendarDates.parsePattern(body.currentDayOffPhToDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueCurrentDayOffPhToDate, null, null);
        java.util.Date dateValueCurrentSalaryAdvanceFromDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateFormat();
        dateValueCurrentSalaryAdvanceFromDate = LegacyCalendarDates.parsePattern(body.currentSalaryAdvanceFromDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryAdvanceFromDate, null, null);
        java.util.Date dateValueCurrentSalaryAdvanceToDate = null;
        var datePattern3PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern3 = datePattern3PH0 == null ? null : datePattern3PH0.getLongDateFormat();
        dateValueCurrentSalaryAdvanceToDate = LegacyCalendarDates.parsePattern(body.currentSalaryAdvanceToDate(), datePattern3);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryAdvanceToDate, null, null);
        java.util.Date dateValueCurrentSalaryFromDate = null;
        var datePattern4PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern4 = datePattern4PH0 == null ? null : datePattern4PH0.getLongDateFormat();
        dateValueCurrentSalaryFromDate = LegacyCalendarDates.parsePattern(body.currentSalaryFromDate(), datePattern4);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryFromDate, null, null);
        java.util.Date dateValueCurrentSalaryToDate = null;
        var datePattern5PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern5 = datePattern5PH0 == null ? null : datePattern5PH0.getLongDateFormat();
        dateValueCurrentSalaryToDate = LegacyCalendarDates.parsePattern(body.currentSalaryToDate(), datePattern5);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryToDate, null, null);
        java.util.Date dateValueCurrentWorkedFromDate = null;
        var datePattern6PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern6 = datePattern6PH0 == null ? null : datePattern6PH0.getLongDateTimeFormat();
        dateValueCurrentWorkedFromDate = LegacyCalendarDates.parsePattern(body.currentWorkedFromDate(), datePattern6);
        LegacyCalendarDates.checkRange(dateValueCurrentWorkedFromDate, null, null);
        java.util.Date dateValueCurrentWorkedToDate = null;
        var datePattern7PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern7 = datePattern7PH0 == null ? null : datePattern7PH0.getLongDateTimeFormat();
        dateValueCurrentWorkedToDate = LegacyCalendarDates.parsePattern(body.currentWorkedToDate(), datePattern7);
        LegacyCalendarDates.checkRange(dateValueCurrentWorkedToDate, null, null);
        bean.getCurrent().setDayOffPhFromDate(dateValueCurrentDayOffPhFromDate);
        bean.getCurrent().setDayOffPhToDate(dateValueCurrentDayOffPhToDate);
        bean.getCurrent().setSalaryAdvanceFromDate(dateValueCurrentSalaryAdvanceFromDate);
        bean.getCurrent().setSalaryAdvanceToDate(dateValueCurrentSalaryAdvanceToDate);
        bean.getCurrent().setSalaryFromDate(dateValueCurrentSalaryFromDate);
        bean.getCurrent().setSalaryToDate(dateValueCurrentSalaryToDate);
        bean.getCurrent().setWorkedFromDate(dateValueCurrentWorkedFromDate);
        bean.getCurrent().setWorkedToDate(dateValueCurrentWorkedToDate);
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerDeleteRequest(String currentDayOffPhFromDate, String currentDayOffPhToDate, String currentSalaryAdvanceFromDate, String currentSalaryAdvanceToDate, String currentSalaryFromDate, String currentSalaryToDate, String currentWorkedFromDate, String currentWorkedToDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/fillStaffAndSalaryComponents")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffandsalarycomponents(@RequestBody SalaryCycleControllerFillStaffAndSalaryComponentsRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        var convertedCurrent = SalaryCycleEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getSalaryCycles();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.fillStaffAndSalaryComponents();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerFillStaffAndSalaryComponentsRequest(String current) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/tranGrossSal")
    public ResponseEntity<Double> apiSalarycyclecontrollerTrangrosssal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTranGrossSal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/prepareAdd")
    public ResponseEntity<Void> apiSalarycyclecontrollerPrepareadd(@RequestBody SalaryCycleControllerPrepareAddRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueCurrentDayOffPhFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueCurrentDayOffPhFromDate = LegacyCalendarDates.parsePattern(body.currentDayOffPhFromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueCurrentDayOffPhFromDate, null, null);
        java.util.Date dateValueCurrentDayOffPhToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueCurrentDayOffPhToDate = LegacyCalendarDates.parsePattern(body.currentDayOffPhToDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueCurrentDayOffPhToDate, null, null);
        java.util.Date dateValueCurrentSalaryAdvanceFromDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateFormat();
        dateValueCurrentSalaryAdvanceFromDate = LegacyCalendarDates.parsePattern(body.currentSalaryAdvanceFromDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryAdvanceFromDate, null, null);
        java.util.Date dateValueCurrentSalaryAdvanceToDate = null;
        var datePattern3PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern3 = datePattern3PH0 == null ? null : datePattern3PH0.getLongDateFormat();
        dateValueCurrentSalaryAdvanceToDate = LegacyCalendarDates.parsePattern(body.currentSalaryAdvanceToDate(), datePattern3);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryAdvanceToDate, null, null);
        java.util.Date dateValueCurrentSalaryFromDate = null;
        var datePattern4PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern4 = datePattern4PH0 == null ? null : datePattern4PH0.getLongDateFormat();
        dateValueCurrentSalaryFromDate = LegacyCalendarDates.parsePattern(body.currentSalaryFromDate(), datePattern4);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryFromDate, null, null);
        java.util.Date dateValueCurrentSalaryToDate = null;
        var datePattern5PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern5 = datePattern5PH0 == null ? null : datePattern5PH0.getLongDateFormat();
        dateValueCurrentSalaryToDate = LegacyCalendarDates.parsePattern(body.currentSalaryToDate(), datePattern5);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryToDate, null, null);
        java.util.Date dateValueCurrentWorkedFromDate = null;
        var datePattern6PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern6 = datePattern6PH0 == null ? null : datePattern6PH0.getLongDateTimeFormat();
        dateValueCurrentWorkedFromDate = LegacyCalendarDates.parsePattern(body.currentWorkedFromDate(), datePattern6);
        LegacyCalendarDates.checkRange(dateValueCurrentWorkedFromDate, null, null);
        java.util.Date dateValueCurrentWorkedToDate = null;
        var datePattern7PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern7 = datePattern7PH0 == null ? null : datePattern7PH0.getLongDateTimeFormat();
        dateValueCurrentWorkedToDate = LegacyCalendarDates.parsePattern(body.currentWorkedToDate(), datePattern7);
        LegacyCalendarDates.checkRange(dateValueCurrentWorkedToDate, null, null);
        bean.getCurrent().setDayOffPhFromDate(dateValueCurrentDayOffPhFromDate);
        bean.getCurrent().setDayOffPhToDate(dateValueCurrentDayOffPhToDate);
        bean.getCurrent().setSalaryAdvanceFromDate(dateValueCurrentSalaryAdvanceFromDate);
        bean.getCurrent().setSalaryAdvanceToDate(dateValueCurrentSalaryAdvanceToDate);
        bean.getCurrent().setSalaryFromDate(dateValueCurrentSalaryFromDate);
        bean.getCurrent().setSalaryToDate(dateValueCurrentSalaryToDate);
        bean.getCurrent().setWorkedFromDate(dateValueCurrentWorkedFromDate);
        bean.getCurrent().setWorkedToDate(dateValueCurrentWorkedToDate);
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerPrepareAddRequest(String currentDayOffPhFromDate, String currentDayOffPhToDate, String currentSalaryAdvanceFromDate, String currentSalaryAdvanceToDate, String currentSalaryFromDate, String currentSalaryToDate, String currentWorkedFromDate, String currentWorkedToDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/fillStaffPayRollBlockedDepartmentWise")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffpayrollblockeddepartmentwise(@RequestBody SalaryCycleControllerFillStaffPayRollBlockedDepartmentWiseRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        var convertedCurrent = SalaryCycleEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getSalaryCycles();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.fillStaffPayRollBlockedDepartmentWise();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerFillStaffPayRollBlockedDepartmentWiseRequest(String current) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/fillStaffPayRollDepartmentWise")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffpayrolldepartmentwise(@RequestBody SalaryCycleControllerFillStaffPayRollDepartmentWiseRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        var convertedCurrent = SalaryCycleEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getSalaryCycles();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.fillStaffPayRollDepartmentWise();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerFillStaffPayRollDepartmentWiseRequest(String current) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/saveSelected")
    public ResponseEntity<Void> apiSalarycyclecontrollerSaveselected(@RequestBody SalaryCycleControllerSaveSelectedRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueCurrentDayOffPhFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueCurrentDayOffPhFromDate = LegacyCalendarDates.parsePattern(body.currentDayOffPhFromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueCurrentDayOffPhFromDate, null, null);
        java.util.Date dateValueCurrentDayOffPhToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueCurrentDayOffPhToDate = LegacyCalendarDates.parsePattern(body.currentDayOffPhToDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueCurrentDayOffPhToDate, null, null);
        java.util.Date dateValueCurrentSalaryAdvanceFromDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateFormat();
        dateValueCurrentSalaryAdvanceFromDate = LegacyCalendarDates.parsePattern(body.currentSalaryAdvanceFromDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryAdvanceFromDate, null, null);
        java.util.Date dateValueCurrentSalaryAdvanceToDate = null;
        var datePattern3PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern3 = datePattern3PH0 == null ? null : datePattern3PH0.getLongDateFormat();
        dateValueCurrentSalaryAdvanceToDate = LegacyCalendarDates.parsePattern(body.currentSalaryAdvanceToDate(), datePattern3);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryAdvanceToDate, null, null);
        java.util.Date dateValueCurrentSalaryFromDate = null;
        var datePattern4PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern4 = datePattern4PH0 == null ? null : datePattern4PH0.getLongDateFormat();
        dateValueCurrentSalaryFromDate = LegacyCalendarDates.parsePattern(body.currentSalaryFromDate(), datePattern4);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryFromDate, null, null);
        java.util.Date dateValueCurrentSalaryToDate = null;
        var datePattern5PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern5 = datePattern5PH0 == null ? null : datePattern5PH0.getLongDateFormat();
        dateValueCurrentSalaryToDate = LegacyCalendarDates.parsePattern(body.currentSalaryToDate(), datePattern5);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryToDate, null, null);
        java.util.Date dateValueCurrentWorkedFromDate = null;
        var datePattern6PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern6 = datePattern6PH0 == null ? null : datePattern6PH0.getLongDateTimeFormat();
        dateValueCurrentWorkedFromDate = LegacyCalendarDates.parsePattern(body.currentWorkedFromDate(), datePattern6);
        LegacyCalendarDates.checkRange(dateValueCurrentWorkedFromDate, null, null);
        java.util.Date dateValueCurrentWorkedToDate = null;
        var datePattern7PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern7 = datePattern7PH0 == null ? null : datePattern7PH0.getLongDateTimeFormat();
        dateValueCurrentWorkedToDate = LegacyCalendarDates.parsePattern(body.currentWorkedToDate(), datePattern7);
        LegacyCalendarDates.checkRange(dateValueCurrentWorkedToDate, null, null);
        bean.getCurrent().setDayOffPhFromDate(dateValueCurrentDayOffPhFromDate);
        bean.getCurrent().setDayOffPhToDate(dateValueCurrentDayOffPhToDate);
        bean.getCurrent().setSalaryAdvanceFromDate(dateValueCurrentSalaryAdvanceFromDate);
        bean.getCurrent().setSalaryAdvanceToDate(dateValueCurrentSalaryAdvanceToDate);
        bean.getCurrent().setSalaryFromDate(dateValueCurrentSalaryFromDate);
        bean.getCurrent().setSalaryToDate(dateValueCurrentSalaryToDate);
        bean.getCurrent().setWorkedFromDate(dateValueCurrentWorkedFromDate);
        bean.getCurrent().setWorkedToDate(dateValueCurrentWorkedToDate);
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerSaveSelectedRequest(String currentDayOffPhFromDate, String currentDayOffPhToDate, String currentSalaryAdvanceFromDate, String currentSalaryAdvanceToDate, String currentSalaryFromDate, String currentSalaryToDate, String currentWorkedFromDate, String currentWorkedToDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/fillStaffPayRollBlockedSelectedStaff")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffpayrollblockedselectedstaff() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        bean.fillStaffPayRollBlockedSelectedStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/mercAll")
    public ResponseEntity<Double> apiSalarycyclecontrollerMercall() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMercAll());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/salaryCycleController/fillStaffPayRoll")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffpayroll(@RequestBody SalaryCycleControllerFillStaffPayRollRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        var convertedCurrent = SalaryCycleEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getSalaryCycles();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.fillStaffPayRoll();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerFillStaffPayRollRequest(String current) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/fillStaffSalaryByDepartment")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffsalarybydepartment(@RequestBody SalaryCycleControllerFillStaffSalaryByDepartmentRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        var convertedCurrent = SalaryCycleEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getSalaryCycles();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.fillStaffSalaryByDepartment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerFillStaffSalaryByDepartmentRequest(String current) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/adjustmentToBasicTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerAdjustmenttobasictotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdjustmentToBasicTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/etfCompanValueTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerEtfcompanvaluetotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEtfCompanValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/fillStaffPayRollBlockedNew")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffpayrollblockednew(@RequestBody SalaryCycleControllerFillStaffPayRollBlockedNewRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        var convertedCurrent = SalaryCycleEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getSalaryCycles();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.fillStaffPayRollBlockedNew();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerFillStaffPayRollBlockedNewRequest(String current) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/noPayValueTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerNopayvaluetotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNoPayValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/etfStaffValueTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerEtfstaffvaluetotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEtfStaffValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/noPayValAll")
    public ResponseEntity<Double> apiSalarycyclecontrollerNopayvalall() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNoPayValAll());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/listAllSalaryCycles")
    public ResponseEntity<Void> apiSalarycyclecontrollerListallsalarycycles(@RequestBody SalaryCycleControllerListAllSalaryCyclesRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueCurrentDayOffPhFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueCurrentDayOffPhFromDate = LegacyCalendarDates.parsePattern(body.currentDayOffPhFromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueCurrentDayOffPhFromDate, null, null);
        java.util.Date dateValueCurrentDayOffPhToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueCurrentDayOffPhToDate = LegacyCalendarDates.parsePattern(body.currentDayOffPhToDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueCurrentDayOffPhToDate, null, null);
        java.util.Date dateValueCurrentSalaryAdvanceFromDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateFormat();
        dateValueCurrentSalaryAdvanceFromDate = LegacyCalendarDates.parsePattern(body.currentSalaryAdvanceFromDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryAdvanceFromDate, null, null);
        java.util.Date dateValueCurrentSalaryAdvanceToDate = null;
        var datePattern3PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern3 = datePattern3PH0 == null ? null : datePattern3PH0.getLongDateFormat();
        dateValueCurrentSalaryAdvanceToDate = LegacyCalendarDates.parsePattern(body.currentSalaryAdvanceToDate(), datePattern3);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryAdvanceToDate, null, null);
        java.util.Date dateValueCurrentSalaryFromDate = null;
        var datePattern4PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern4 = datePattern4PH0 == null ? null : datePattern4PH0.getLongDateFormat();
        dateValueCurrentSalaryFromDate = LegacyCalendarDates.parsePattern(body.currentSalaryFromDate(), datePattern4);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryFromDate, null, null);
        java.util.Date dateValueCurrentSalaryToDate = null;
        var datePattern5PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern5 = datePattern5PH0 == null ? null : datePattern5PH0.getLongDateFormat();
        dateValueCurrentSalaryToDate = LegacyCalendarDates.parsePattern(body.currentSalaryToDate(), datePattern5);
        LegacyCalendarDates.checkRange(dateValueCurrentSalaryToDate, null, null);
        java.util.Date dateValueCurrentWorkedFromDate = null;
        var datePattern6PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern6 = datePattern6PH0 == null ? null : datePattern6PH0.getLongDateTimeFormat();
        dateValueCurrentWorkedFromDate = LegacyCalendarDates.parsePattern(body.currentWorkedFromDate(), datePattern6);
        LegacyCalendarDates.checkRange(dateValueCurrentWorkedFromDate, null, null);
        java.util.Date dateValueCurrentWorkedToDate = null;
        var datePattern7PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern7 = datePattern7PH0 == null ? null : datePattern7PH0.getLongDateTimeFormat();
        dateValueCurrentWorkedToDate = LegacyCalendarDates.parsePattern(body.currentWorkedToDate(), datePattern7);
        LegacyCalendarDates.checkRange(dateValueCurrentWorkedToDate, null, null);
        bean.getCurrent().setDayOffPhFromDate(dateValueCurrentDayOffPhFromDate);
        bean.getCurrent().setDayOffPhToDate(dateValueCurrentDayOffPhToDate);
        bean.getCurrent().setSalaryAdvanceFromDate(dateValueCurrentSalaryAdvanceFromDate);
        bean.getCurrent().setSalaryAdvanceToDate(dateValueCurrentSalaryAdvanceToDate);
        bean.getCurrent().setSalaryFromDate(dateValueCurrentSalaryFromDate);
        bean.getCurrent().setSalaryToDate(dateValueCurrentSalaryToDate);
        bean.getCurrent().setWorkedFromDate(dateValueCurrentWorkedFromDate);
        bean.getCurrent().setWorkedToDate(dateValueCurrentWorkedToDate);
        bean.listAllSalaryCycles();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerListAllSalaryCyclesRequest(String currentDayOffPhFromDate, String currentDayOffPhToDate, String currentSalaryAdvanceFromDate, String currentSalaryAdvanceToDate, String currentSalaryFromDate, String currentSalaryToDate, String currentWorkedFromDate, String currentWorkedToDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/etfComVal")
    public ResponseEntity<Double> apiSalarycyclecontrollerEtfcomval() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEtfComVal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/fillStaffPayRollrosterWise")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffpayrollrosterwise(@RequestBody SalaryCycleControllerFillStaffPayRollrosterWiseRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        var convertedCurrent = SalaryCycleEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getSalaryCycles();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.fillStaffPayRollrosterWise();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerFillStaffPayRollrosterWiseRequest(String current) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/fillStaffPayRollBlockedrosterWise")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffpayrollblockedrosterwise(@RequestBody SalaryCycleControllerFillStaffPayRollBlockedrosterWiseRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        var convertedCurrent = SalaryCycleEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getSalaryCycles();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.fillStaffPayRollBlockedrosterWise();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerFillStaffPayRollBlockedrosterWiseRequest(String current) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/staffSalarysGroup")
    public ResponseEntity<List<SalaryCycleControllerStaffSalarysGroupView>> apiSalarycyclecontrollerStaffsalarysgroup() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        List<StaffSalary> legacyItems = bean.getStaffSalarysGroup();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toSalaryCycleControllerStaffSalarysGroupView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SalaryCycleControllerStaffSalarysGroupView(double adjustmentToAllowance, double adjustmentToBasic, double basicValue, double dayOffAllowance, String departmentString, double epfCompanyValue, double epfStaffValue, double etfCompanyValue, double merchantileAllowanceValue, double noPayValueAllowance, double noPayValueBasic, double poyaAllowanceValue, String rosterString, double sleepingDayAllowance, double transEpfEtfDiductableSalary, double transGrossSalary, double transNetSalry, List<SalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsAdditionView> transStaffSalaryComponantsAddition, List<SalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsSubtractionView> transStaffSalaryComponantsSubtraction, double transTotalAllowance, double transTotalDeduction) {}

    private static SalaryCycleControllerStaffSalarysGroupView toSalaryCycleControllerStaffSalarysGroupView(StaffSalary source) {
        return source == null ? null : new SalaryCycleControllerStaffSalarysGroupView(source.getAdjustmentToAllowance(), source.getAdjustmentToBasic(), source.getBasicValue(), source.getDayOffAllowance(), source.getDepartmentString(), source.getEpfCompanyValue(), source.getEpfStaffValue(), source.getEtfCompanyValue(), source.getMerchantileAllowanceValue(), source.getNoPayValueAllowance(), source.getNoPayValueBasic(), source.getPoyaAllowanceValue(), source.getRosterString(), source.getSleepingDayAllowance(), source.getTransEpfEtfDiductableSalary(), source.getTransGrossSalary(), source.getTransNetSalry(), source.getTransStaffSalaryComponantsAddition() == null ? null : source.getTransStaffSalaryComponantsAddition().stream().map(item -> toSalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsAdditionView(item)).toList(), source.getTransStaffSalaryComponantsSubtraction() == null ? null : source.getTransStaffSalaryComponantsSubtraction().stream().map(item -> toSalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsSubtractionView(item)).toList(), source.getTransTotalAllowance(), source.getTransTotalDeduction());
    }

    public record SalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsAdditionView(double componantValue) {}

    private static SalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsAdditionView toSalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsAdditionView(StaffSalaryComponant source) {
        return source == null ? null : new SalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsAdditionView(source.getComponantValue());
    }

    public record SalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsSubtractionView(double componantValue) {}

    private static SalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsSubtractionView toSalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsSubtractionView(StaffSalaryComponant source) {
        return source == null ? null : new SalaryCycleControllerStaffSalarysGroupTransStaffSalaryComponantsSubtractionView(source.getComponantValue());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/dayOffValueTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerDayoffvaluetotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDayOffValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/overTimeValueTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerOvertimevaluetotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOverTimeValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/salaryCycles")
    public ResponseEntity<List<Map<String, String>>> apiSalarycyclecontrollerSalarycycles() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        var optionSource = bean.getSalaryCycles();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", SalaryCycleEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/transTotDeduct")
    public ResponseEntity<Double> apiSalarycyclecontrollerTranstotdeduct() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTransTotDeduct());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/epfStaffVal")
    public ResponseEntity<Double> apiSalarycyclecontrollerEpfstaffval() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEpfStaffVal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/dayOffAll")
    public ResponseEntity<Double> apiSalarycyclecontrollerDayoffall() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDayOffAll());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/transNetSal")
    public ResponseEntity<Double> apiSalarycyclecontrollerTransnetsal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTransNetSal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/fillStaffPayRollSelectedStaff")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffpayrollselectedstaff() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        bean.fillStaffPayRollSelectedStaff();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/salaryCycleController/fillStaffPayRollBlocked")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffpayrollblocked(@RequestBody SalaryCycleControllerFillStaffPayRollBlockedRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        var convertedCurrent = SalaryCycleEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getSalaryCycles();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.fillStaffPayRollBlocked();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerFillStaffPayRollBlockedRequest(String current) {}

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/poyaAll")
    public ResponseEntity<Double> apiSalarycyclecontrollerPoyaall() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPoyaAll());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/adjstBasic")
    public ResponseEntity<Double> apiSalarycyclecontrollerAdjstbasic() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdjstBasic());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/epfStaffValueTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerEpfstaffvaluetotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEpfStaffValueTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/additionalComponentTotal")
    public ResponseEntity<Double> apiSalarycyclecontrollerAdditionalcomponenttotal() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdditionalComponentTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/salaryCycleController/brVal")
    public ResponseEntity<Double> apiSalarycyclecontrollerBrval() {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBrVal());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.SalaryCycleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/salaryCycleController/fillStaffSalary")
    public ResponseEntity<Void> apiSalarycyclecontrollerFillstaffsalary(@RequestBody SalaryCycleControllerFillStaffSalaryRequest body) {
        SalaryCycleController bean = salaryCycleControllerProvider.getObject();
        var convertedCurrent = SalaryCycleEntityConverter.asObject(body.current(), bean);
        {
            var allowedOptions = bean.getSalaryCycles();
            if (convertedCurrent != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrent))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCurrent(convertedCurrent);
        bean.fillStaffSalary();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SalaryCycleControllerFillStaffSalaryRequest(String current) {}
}
