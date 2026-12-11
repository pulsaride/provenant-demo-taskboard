package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.hr.StaffLeaveApplicationFormController;
import com.divudi.domain.core.data.hr.LeaveType;
import com.divudi.core.entity.hr.Shift;
import com.divudi.core.entity.hr.StaffShift;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffLeaveApplicationFormControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<StaffLeaveApplicationFormController> staffLeaveApplicationFormControllerProvider;

    public RhStaffLeaveApplicationFormControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<StaffLeaveApplicationFormController> staffLeaveApplicationFormControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.staffLeaveApplicationFormControllerProvider = staffLeaveApplicationFormControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveApplicationFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveApplicationFormController/toDate")
    public ResponseEntity<Date> apiStaffleaveapplicationformcontrollerTodate() {
        StaffLeaveApplicationFormController bean = staffLeaveApplicationFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveApplicationFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffLeaveApplicationFormController/createStaffleaveTablebyLeaveDate")
    public ResponseEntity<Void> apiStaffleaveapplicationformcontrollerCreatestaffleavetablebyleavedate(@RequestBody StaffLeaveApplicationFormControllerCreateStaffleaveTablebyLeaveDateRequest body) {
        StaffLeaveApplicationFormController bean = staffLeaveApplicationFormControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        {
            var allowedOptions = enumControllerBean.getLeaveType();
            if (body.leaveType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.leaveType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFromDate(dateValueFromDate);
        bean.setLeaveType(body.leaveType());
        bean.setToDate(dateValueToDate);
        bean.createStaffleaveTablebyLeaveDate();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StaffLeaveApplicationFormControllerCreateStaffleaveTablebyLeaveDateRequest(String fromDate, LeaveType leaveType, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveApplicationFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveApplicationFormController/leaveType")
    public ResponseEntity<LeaveType> apiStaffleaveapplicationformcontrollerLeavetype() {
        StaffLeaveApplicationFormController bean = staffLeaveApplicationFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLeaveType());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveApplicationFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveApplicationFormController/leaved")
    public ResponseEntity<Double> apiStaffleaveapplicationformcontrollerLeaved() {
        StaffLeaveApplicationFormController bean = staffLeaveApplicationFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLeaved());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveApplicationFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveApplicationFormController/fromDate")
    public ResponseEntity<Date> apiStaffleaveapplicationformcontrollerFromdate() {
        StaffLeaveApplicationFormController bean = staffLeaveApplicationFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveApplicationFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveApplicationFormController/leaveEntitle")
    public ResponseEntity<Double> apiStaffleaveapplicationformcontrollerLeaveentitle() {
        StaffLeaveApplicationFormController bean = staffLeaveApplicationFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLeaveEntitle());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveApplicationFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveApplicationFormController/staffShifts")
    public ResponseEntity<List<StaffLeaveApplicationFormControllerStaffShiftsView>> apiStaffleaveapplicationformcontrollerStaffshifts() {
        StaffLeaveApplicationFormController bean = staffLeaveApplicationFormControllerProvider.getObject();
        List<StaffShift> legacyItems = bean.getStaffShifts();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStaffLeaveApplicationFormControllerStaffShiftsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StaffLeaveApplicationFormControllerStaffShiftsView(StaffLeaveApplicationFormControllerStaffShiftsShiftView shift, String shiftEndTime, String shiftStartTime) {}

    private static StaffLeaveApplicationFormControllerStaffShiftsView toStaffLeaveApplicationFormControllerStaffShiftsView(StaffShift source) {
        return source == null ? null : new StaffLeaveApplicationFormControllerStaffShiftsView(source.getShift() == null ? null : toStaffLeaveApplicationFormControllerStaffShiftsShiftView(source.getShift()), source.getShiftEndTime() == null ? "" : String.valueOf(source.getShiftEndTime()), source.getShiftStartTime() == null ? "" : String.valueOf(source.getShiftStartTime()));
    }

    public record StaffLeaveApplicationFormControllerStaffShiftsShiftView(String name) {}

    private static StaffLeaveApplicationFormControllerStaffShiftsShiftView toStaffLeaveApplicationFormControllerStaffShiftsShiftView(Shift source) {
        return source == null ? null : new StaffLeaveApplicationFormControllerStaffShiftsShiftView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveApplicationFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffLeaveApplicationFormController/createStaffleaveTable")
    public ResponseEntity<Void> apiStaffleaveapplicationformcontrollerCreatestaffleavetable(@RequestBody StaffLeaveApplicationFormControllerCreateStaffleaveTableRequest body) {
        StaffLeaveApplicationFormController bean = staffLeaveApplicationFormControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        {
            var allowedOptions = enumControllerBean.getLeaveType();
            if (body.leaveType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.leaveType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFromDate(dateValueFromDate);
        bean.setLeaveType(body.leaveType());
        bean.setToDate(dateValueToDate);
        bean.createStaffleaveTable();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StaffLeaveApplicationFormControllerCreateStaffleaveTableRequest(String fromDate, LeaveType leaveType, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.StaffLeaveApplicationFormController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffLeaveApplicationFormController/withOutretRierd")
    public ResponseEntity<Boolean> apiStaffleaveapplicationformcontrollerWithoutretrierd() {
        StaffLeaveApplicationFormController bean = staffLeaveApplicationFormControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithOutretRierd());
    }
}
