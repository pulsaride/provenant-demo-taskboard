package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.inward.InwardReservationController;
import com.divudi.domain.core.data.AppointmentStatus;
import com.divudi.adapters.out.legacy.core.data.dto.ReservationDTO;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhInwardReservationControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<InwardReservationController> inwardReservationControllerProvider;

    public RhInwardReservationControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<InwardReservationController> inwardReservationControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.inwardReservationControllerProvider = inwardReservationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReservationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReservationController/calanderStatus")
    public ResponseEntity<AppointmentStatus> apiInwardreservationcontrollerCalanderstatus() {
        InwardReservationController bean = inwardReservationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCalanderStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReservationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReservationController/fromDate")
    public ResponseEntity<Date> apiInwardreservationcontrollerFromdate() {
        InwardReservationController bean = inwardReservationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReservationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReservationController/navigateToTheatreScheduleCalendar")
    public ResponseEntity<Void> apiInwardreservationcontrollerNavigatetotheatreschedulecalendar() {
        InwardReservationController bean = inwardReservationControllerProvider.getObject();
        bean.navigateToTheatreScheduleCalendar();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReservationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReservationController/findReservations")
    public ResponseEntity<Void> apiInwardreservationcontrollerFindreservations(@RequestBody InwardReservationControllerFindReservationsRequest body) {
        InwardReservationController bean = inwardReservationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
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
        {
            var allowedOptions = enumControllerBean.getAppointmentStatus();
            if (body.calanderStatus() != null && (allowedOptions == null || !allowedOptions.contains(body.calanderStatus()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCalanderStatus(body.calanderStatus());
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.findReservations();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardReservationControllerFindReservationsRequest(AppointmentStatus calanderStatus, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReservationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardReservationController/findTheatreReservations")
    public ResponseEntity<Void> apiInwardreservationcontrollerFindtheatrereservations(@RequestBody InwardReservationControllerFindTheatreReservationsRequest body) {
        InwardReservationController bean = inwardReservationControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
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
        {
            var allowedOptions = enumControllerBean.getAppointmentStatus();
            if (body.calanderStatus() != null && (allowedOptions == null || !allowedOptions.contains(body.calanderStatus()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCalanderStatus(body.calanderStatus());
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.findTheatreReservations();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InwardReservationControllerFindTheatreReservationsRequest(AppointmentStatus calanderStatus, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReservationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/inwardReservationController/navigateToReservationCalendarFromMenu")
    public ResponseEntity<Void> apiInwardreservationcontrollerNavigatetoreservationcalendarfrommenu() {
        InwardReservationController bean = inwardReservationControllerProvider.getObject();
        bean.navigateToReservationCalendarFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReservationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReservationController/toDate")
    public ResponseEntity<Date> apiInwardreservationcontrollerTodate() {
        InwardReservationController bean = inwardReservationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardReservationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardReservationController/currentReservationDTO")
    public ResponseEntity<InwardReservationControllerCurrentReservationDTOView> apiInwardreservationcontrollerCurrentreservationdto() {
        InwardReservationController bean = inwardReservationControllerProvider.getObject();
        return ResponseEntity.ok(toInwardReservationControllerCurrentReservationDTOView(bean.getCurrentReservationDTO()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InwardReservationControllerCurrentReservationDTOView(String ageAndGender, String appointmentNumber, String patientMobile, String patientNameWithTitle, String refDoctorNameWithTitle, String reservedFrom, String reservedTo, String roomNo, @JsonInclude(JsonInclude.Include.NON_NULL) AppointmentStatus status) {}

    private static InwardReservationControllerCurrentReservationDTOView toInwardReservationControllerCurrentReservationDTOView(ReservationDTO source) {
        return source == null ? null : new InwardReservationControllerCurrentReservationDTOView(source.getAgeAndGender(), source.getAppointmentNumber(), source.getPatientMobile(), source.getPatientNameWithTitle(), source.getRefDoctorNameWithTitle(), source.getReservedFrom() == null ? "" : String.valueOf(source.getReservedFrom()), source.getReservedTo() == null ? "" : String.valueOf(source.getReservedTo()), source.getRoomNo(), null);
    }
}
