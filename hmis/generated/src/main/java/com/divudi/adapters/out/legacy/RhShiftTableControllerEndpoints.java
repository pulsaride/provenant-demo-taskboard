package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.hr.RosterController;
import com.divudi.adapters.out.legacy.bean.hr.ShiftTableController;
import com.divudi.adapters.out.legacy.core.data.dataStructure.RosterCell;
import com.divudi.core.entity.hr.Shift;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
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
public class RhShiftTableControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<RosterController> rosterControllerProvider;
    private final ObjectProvider<ShiftTableController> shiftTableControllerProvider;
    private final ApplicationGates gates;

    public RhShiftTableControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<RosterController> rosterControllerProvider, ObjectProvider<ShiftTableController> shiftTableControllerProvider, ApplicationGates gates) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.rosterControllerProvider = rosterControllerProvider;
        this.shiftTableControllerProvider = shiftTableControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/shiftTableController/toDate")
    public ResponseEntity<Date> apiShifttablecontrollerTodate() {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/shiftTableController/generateAutoRoster")
    public ResponseEntity<Void> apiShifttablecontrollerGenerateautoroster(@RequestBody ShiftTableControllerGenerateAutoRosterRequest body) {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        RosterController rosterControllerBean = rosterControllerProvider.getObject();
        var convertedRoster = RosterEntityConverter.asObject(body.roster(), rosterControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern5PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern5 = datePattern5PH0 == null ? null : datePattern5PH0.getLongDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern5);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        {
            var allowedOptions = rosterControllerBean.getItems();
            if (convertedRoster != null && (allowedOptions == null || !allowedOptions.contains(convertedRoster))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFromDate(dateValueFromDate);
        bean.setRoster(convertedRoster);
        bean.setSelectedFilterStaffId(body.selectedFilterStaffId());
        bean.setSelectedShiftId(body.selectedShiftId());
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g1522();
        if (gates.g53() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.setStaffToAddId(body.staffToAddId()); }
        bean.setToDate(dateValueToDate);
        bean.generateAutoRoster();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ShiftTableControllerGenerateAutoRosterRequest(String fromDate, String roster, Long selectedFilterStaffId, Long selectedShiftId, Long staffToAddId, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/shiftTableController/fetchShiftTable")
    public ResponseEntity<Void> apiShifttablecontrollerFetchshifttable(@RequestBody ShiftTableControllerFetchShiftTableRequest body) {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        RosterController rosterControllerBean = rosterControllerProvider.getObject();
        var convertedRoster = RosterEntityConverter.asObject(body.roster(), rosterControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern5PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern5 = datePattern5PH0 == null ? null : datePattern5PH0.getLongDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern5);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        {
            var allowedOptions = rosterControllerBean.getItems();
            if (convertedRoster != null && (allowedOptions == null || !allowedOptions.contains(convertedRoster))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFromDate(dateValueFromDate);
        bean.setRoster(convertedRoster);
        bean.setSelectedFilterStaffId(body.selectedFilterStaffId());
        bean.setSelectedShiftId(body.selectedShiftId());
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g1522();
        if (gates.g53() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.setStaffToAddId(body.staffToAddId()); }
        bean.setToDate(dateValueToDate);
        bean.fetchShiftTable();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ShiftTableControllerFetchShiftTableRequest(String fromDate, String roster, Long selectedFilterStaffId, Long selectedShiftId, Long staffToAddId, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/shiftTableController/addingToShift")
    public ResponseEntity<ShiftTableControllerAddingToShiftView> apiShifttablecontrollerAddingtoshift() {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        return ResponseEntity.ok(toShiftTableControllerAddingToShiftView(bean.getAddingToShift()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ShiftTableControllerAddingToShiftView(String name) {}

    private static ShiftTableControllerAddingToShiftView toShiftTableControllerAddingToShiftView(Shift source) {
        return source == null ? null : new ShiftTableControllerAddingToShiftView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/shiftTableController/addingToCell")
    public ResponseEntity<ShiftTableControllerAddingToCellView> apiShifttablecontrollerAddingtocell() {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        return ResponseEntity.ok(toShiftTableControllerAddingToCellView(bean.getAddingToCell()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ShiftTableControllerAddingToCellView(String date) {}

    private static ShiftTableControllerAddingToCellView toShiftTableControllerAddingToCellView(RosterCell source) {
        return source == null ? null : new ShiftTableControllerAddingToCellView(source.getDate() == null ? "" : String.valueOf(source.getDate()));
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/shiftTableController/selectedShiftId")
    public ResponseEntity<Long> apiShifttablecontrollerSelectedshiftid() {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedShiftId());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/shiftTableController/save")
    public ResponseEntity<Void> apiShifttablecontrollerSave(@RequestBody ShiftTableControllerSaveRequest body) {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        RosterController rosterControllerBean = rosterControllerProvider.getObject();
        var convertedRoster = RosterEntityConverter.asObject(body.roster(), rosterControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern5PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern5 = datePattern5PH0 == null ? null : datePattern5PH0.getLongDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern5);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        {
            var allowedOptions = rosterControllerBean.getItems();
            if (convertedRoster != null && (allowedOptions == null || !allowedOptions.contains(convertedRoster))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFromDate(dateValueFromDate);
        bean.setRoster(convertedRoster);
        bean.setSelectedFilterStaffId(body.selectedFilterStaffId());
        bean.setSelectedShiftId(body.selectedShiftId());
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g1522();
        if (gates.g53() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.setStaffToAddId(body.staffToAddId()); }
        bean.setToDate(dateValueToDate);
        bean.save();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ShiftTableControllerSaveRequest(String fromDate, String roster, Long selectedFilterStaffId, Long selectedShiftId, Long staffToAddId, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/shiftTableController/staffToAddId")
    public ResponseEntity<Long> apiShifttablecontrollerStafftoaddid() {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStaffToAddId());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/shiftTableController/makeTableNull")
    public ResponseEntity<Void> apiShifttablecontrollerMaketablenull(@RequestBody ShiftTableControllerMakeTableNullRequest body) {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        RosterController rosterControllerBean = rosterControllerProvider.getObject();
        var convertedRoster = RosterEntityConverter.asObject(body.roster(), rosterControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        {
            var allowedOptions = rosterControllerBean.getItems();
            if (convertedRoster != null && (allowedOptions == null || !allowedOptions.contains(convertedRoster))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFromDate(dateValueFromDate);
        bean.setRoster(convertedRoster);
        bean.setToDate(dateValueToDate);
        bean.makeTableNull();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ShiftTableControllerMakeTableNullRequest(String fromDate, String roster, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/shiftTableController/fromDate")
    public ResponseEntity<Date> apiShifttablecontrollerFromdate() {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/shiftTableController/makeNull")
    public ResponseEntity<Void> apiShifttablecontrollerMakenull(@RequestBody ShiftTableControllerMakeNullRequest body) {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        RosterController rosterControllerBean = rosterControllerProvider.getObject();
        var convertedRoster = RosterEntityConverter.asObject(body.roster(), rosterControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern5PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern5 = datePattern5PH0 == null ? null : datePattern5PH0.getLongDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern5);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        {
            var allowedOptions = rosterControllerBean.getItems();
            if (convertedRoster != null && (allowedOptions == null || !allowedOptions.contains(convertedRoster))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setFromDate(dateValueFromDate);
        bean.setRoster(convertedRoster);
        bean.setSelectedFilterStaffId(body.selectedFilterStaffId());
        bean.setSelectedShiftId(body.selectedShiftId());
        bean.setStaffToAddId(body.staffToAddId());
        bean.setToDate(dateValueToDate);
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ShiftTableControllerMakeNullRequest(String fromDate, String roster, Long selectedFilterStaffId, Long selectedShiftId, Long staffToAddId, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/shiftTableController/selectedFilterStaffId")
    public ResponseEntity<Long> apiShifttablecontrollerSelectedfilterstaffid() {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedFilterStaffId());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/shiftTableController/onFilterStaffChange")
    public ResponseEntity<Void> apiShifttablecontrollerOnfilterstaffchange(@RequestBody Long body) {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        bean.setSelectedFilterStaffId(body);
        bean.onFilterStaffChange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftTableController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/shiftTableController/selectRosterLstener")
    public ResponseEntity<Void> apiShifttablecontrollerSelectrosterlstener(@RequestBody ShiftTableControllerSelectRosterLstenerRequest body) {
        ShiftTableController bean = shiftTableControllerProvider.getObject();
        RosterController rosterControllerBean = rosterControllerProvider.getObject();
        var convertedRoster = RosterEntityConverter.asObject(body.roster(), rosterControllerBean);
        {
            var allowedOptions = rosterControllerBean.getItems();
            if (convertedRoster != null && (allowedOptions == null || !allowedOptions.contains(convertedRoster))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setRoster(convertedRoster);
        bean.selectRosterLstener();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ShiftTableControllerSelectRosterLstenerRequest(String roster) {}
}
