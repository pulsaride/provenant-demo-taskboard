package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.hr.StaffShiftController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStaffShiftControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<StaffShiftController> staffShiftControllerProvider;

    public RhStaffShiftControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<StaffShiftController> staffShiftControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.staffShiftControllerProvider = staffShiftControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffShiftController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffShiftController/createStaffShiftTablebyCreatedDate")
    public ResponseEntity<Void> apiStaffshiftcontrollerCreatestaffshifttablebycreateddate(@RequestBody StaffShiftControllerCreateStaffShiftTablebyCreatedDateRequest body) {
        StaffShiftController bean = staffShiftControllerProvider.getObject();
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
        bean.createStaffShiftTablebyCreatedDate();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StaffShiftControllerCreateStaffShiftTablebyCreatedDateRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.StaffShiftController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffShiftController/fromDate")
    public ResponseEntity<Date> apiStaffshiftcontrollerFromdate() {
        StaffShiftController bean = staffShiftControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffShiftController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/staffShiftController/updateStaffShiftWithoutRoster")
    public ResponseEntity<Void> apiStaffshiftcontrollerUpdatestaffshiftwithoutroster() {
        StaffShiftController bean = staffShiftControllerProvider.getObject();
        bean.updateStaffShiftWithoutRoster();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffShiftController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffShiftController/createStaffShiftTablebyShiftDate")
    public ResponseEntity<Void> apiStaffshiftcontrollerCreatestaffshifttablebyshiftdate(@RequestBody StaffShiftControllerCreateStaffShiftTablebyShiftDateRequest body) {
        StaffShiftController bean = staffShiftControllerProvider.getObject();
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
        bean.createStaffShiftTablebyShiftDate();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StaffShiftControllerCreateStaffShiftTablebyShiftDateRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.StaffShiftController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/staffShiftController/toDate")
    public ResponseEntity<Date> apiStaffshiftcontrollerTodate() {
        StaffShiftController bean = staffShiftControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffShiftController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffShiftController/navigateToShiftTableFingerPrint")
    public ResponseEntity<Void> apiStaffshiftcontrollerNavigatetoshifttablefingerprint() {
        StaffShiftController bean = staffShiftControllerProvider.getObject();
        bean.navigateToShiftTableFingerPrint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffShiftController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffShiftController/updateStaffShiftStartTimeAndEndTime")
    public ResponseEntity<Void> apiStaffshiftcontrollerUpdatestaffshiftstarttimeandendtime() {
        StaffShiftController bean = staffShiftControllerProvider.getObject();
        bean.updateStaffShiftStartTimeAndEndTime();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.StaffShiftController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/staffShiftController/selectRosterListener")
    public ResponseEntity<Void> apiStaffshiftcontrollerSelectrosterlistener() {
        StaffShiftController bean = staffShiftControllerProvider.getObject();
        bean.selectRosterListener();
        return ResponseEntity.noContent().build();
    }
}
