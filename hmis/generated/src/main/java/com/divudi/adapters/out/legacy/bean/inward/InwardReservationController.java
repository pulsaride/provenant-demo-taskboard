package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.AppointmentStatus;
import com.divudi.core.data.DepartmentType;
import com.divudi.adapters.out.legacy.core.data.dto.ReservationDTO;
import com.divudi.adapters.out.legacy.core.data.inward.InwardReservationEvent;
import com.divudi.core.entity.Appointment;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.channel.SessionInstance;
import com.divudi.core.entity.inward.Reservation;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.ReservationFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.faces.application.FacesMessage;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.time.ZoneId;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ui_component_library_type_not_emitted: reservationModel: ScheduleModel)
// TODO(field: ui_component_library_type_not_emitted: sEvent: ScheduleEvent<?>)
// TODO(field: ui_component_library_type_not_emitted: theatreScheduleModel: ScheduleModel)
@Named
@SessionScope
public class InwardReservationController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.AppointmentFacade appointmentFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    ReservationFacade reservationFacade;

    private final SessionController sessionController;

    private final WebUserController webUserController;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private PatientEncounter patientEncounter;

    Date fromDate;

    Date toDate;

    private String serverTimeZone = ZoneId.systemDefault().toString();

    private List<Reservation> selectedReservations;

    private InwardReservationEvent event = new InwardReservationEvent();

    private ReservationDTO currentReservationDTO;

    private List<Reservation> theatreReservations;

    private AppointmentStatus calanderStatus = null;

    public InwardReservationController(SessionController sessionController, WebUserController webUserController, ConfigOptionApplicationController configOptionApplicationController) {
        this.sessionController = sessionController;
        this.webUserController = webUserController;
        this.configOptionApplicationController = configOptionApplicationController;
    }
    // TODO(methods_dropped_legacy_signature: onEventSelectCal, onDateSelect, onEventMove, onEventResize, getReservationModel, setReservationModel, getsEvent, setsEvent, getTheatreScheduleModel)

    private ReservationDTO convertToReservationDTO(Appointment apt) {
        Appointment reloadAppointment = appointmentFacade.find(apt.getId());
        if (reloadAppointment == null) {
            return null;
        }
        Reservation res = findReservationForAppointment(reloadAppointment);
        
        // 1. Resolve start and end dates first
        Date start = res != null ? res.getReservedFrom() : combineDateAndTime(reloadAppointment.getAppointmentDate(), reloadAppointment.getAppointmentTimeFrom());
        Date end = res != null ? res.getReservedTo() : combineDateAndTime(reloadAppointment.getAppointmentDate(), reloadAppointment.getAppointmentTimeTo());

        // 2. Instantiate ReservationDTO with the normalized end date
        currentReservationDTO = new ReservationDTO(
                reloadAppointment.getId(), 
                start, 
                normalizeEndDate(start, end), // Safely checks for nulls/invalids
                reloadAppointment.getAppointmentNumber(), 
                reloadAppointment.getCreatedAt(), 
                res != null && res.getRoom() != null ? res.getRoom().getName() : "N/A", 
                reloadAppointment.getPatient().getPerson().getTitle(), 
                reloadAppointment.getPatient().getPerson().getName(), 
                reloadAppointment.getPatient().getPerson().getDob(), 
                reloadAppointment.getPatient().getPerson().getSex() != null ? reloadAppointment.getPatient().getPerson().getSex().getLabel() : "", 
                reloadAppointment.getPatient().getPerson().getMobile(),
                reloadAppointment.getBill() != null && reloadAppointment.getBill().getReferredBy() != null && reloadAppointment.getBill().getReferredBy().getPerson() != null ? reloadAppointment.getBill().getReferredBy().getPerson().getTitle() : null,
                reloadAppointment.getBill() != null && reloadAppointment.getBill().getReferredBy() != null && reloadAppointment.getBill().getReferredBy().getPerson() != null ? reloadAppointment.getBill().getReferredBy().getPerson().getName() : "",
                reloadAppointment.getStatus()
        );
        return currentReservationDTO;
    }

    private Date normalizeEndDate(Date startDate, Date endDate) {
        if (startDate == null) {
            return endDate;
        }
        if (endDate == null || !endDate.after(startDate)) {
            return new Date(startDate.getTime() + 3600000L); // 1-hour fallback duration
        }
        return endDate;
    }

    private Reservation findReservationForAppointment(Appointment apt) {
        if (apt == null) {
            return null;
        }
        String jpql = "SELECT r FROM Reservation r WHERE r.retired = :ret AND r.appointment = :apt";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("apt", apt);
        return reservationFacade.findFirstByJpql(jpql, m);
    }

    private Date combineDateAndTime(Date date, Date time) {
        if (date == null) {
            return time;
        }
        if (time == null) {
            return date;
        }
        java.util.Calendar calendar = java.util.Calendar.getInstance();
        calendar.setTime(date);
        int year = calendar.get(java.util.Calendar.YEAR);
        int month = calendar.get(java.util.Calendar.MONTH);
        int day = calendar.get(java.util.Calendar.DAY_OF_MONTH);
        calendar.setTime(time);
        calendar.set(java.util.Calendar.YEAR, year);
        calendar.set(java.util.Calendar.MONTH, month);
        calendar.set(java.util.Calendar.DAY_OF_MONTH, day);
        return calendar.getTime();
    }

    // TODO(body: retention_calls_stubbed_member:findReservations)
    public String navigateToReservationCalendarFromMenu() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReservationCalendarFromMenu — see lower::lir's module docs");
    }

    // onEventSelectCal() not reproduced: its real signature needs org.primefaces.event.SelectEvent — no equivalent in the target stack.

    // onDateSelect() not reproduced: its real signature needs org.primefaces.event.SelectEvent — no equivalent in the target stack.

    // onEventMove() not reproduced: its real signature needs org.primefaces.event.schedule.ScheduleEntryMoveEvent — no equivalent in the target stack.

    // onEventResize() not reproduced: its real signature needs org.primefaces.event.schedule.ScheduleEntryResizeEvent — no equivalent in the target stack.

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    private void addMessage(FacesMessage message) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addMessage — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    public void findReservations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findReservations — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type)
    public void generateReservationsEvents(List<Appointment> appointments) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReservationsEvents — see lower::lir's module docs");
    }

    private String generateColor(String seed) {
        int hash = seed.hashCode(); // Create a hash from the seed (e.g., room name)
        int hue = Math.abs(hash) % 360; // Map hash to a hue value (0-359)
        int saturation = 70 + (Math.abs(hash) % 30); // Ensure high saturation (70-100)
        int lightness = 50; // Set a fixed lightness for vibrancy

        // Return HSL color in CSS format
        return "hsl(" + hue + ", " + saturation + "%, " + lightness + "%)";
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    // getReservationModel() not reproduced: its real signature needs org.primefaces.model.ScheduleModel — no equivalent in the target stack.

    // setReservationModel() not reproduced: its real signature needs org.primefaces.model.ScheduleModel — no equivalent in the target stack.

    public String getServerTimeZone() {
        return serverTimeZone;
    }

    public void setServerTimeZone(String serverTimeZone) {
        this.serverTimeZone = serverTimeZone;
    }

    public List<Reservation> getSelectedReservations() {
        return selectedReservations;
    }

    public void setSelectedReservations(List<Reservation> selectedReservations) {
        this.selectedReservations = selectedReservations;
    }

    // getsEvent() not reproduced: its real signature needs org.primefaces.model.ScheduleEvent — no equivalent in the target stack.

    // setsEvent() not reproduced: its real signature needs org.primefaces.model.ScheduleEvent — no equivalent in the target stack.

    public InwardReservationEvent getEvent() {
        return event;
    }

    public void setEvent(InwardReservationEvent event) {
        this.event = event;
    }

    public ReservationDTO getCurrentReservationDTO() {
        return currentReservationDTO;
    }

    public void setCurrentReservationDTO(ReservationDTO currentReservationDTO) {
        this.currentReservationDTO = currentReservationDTO;
    }

    public AppointmentStatus getCalanderStatus() {
        return calanderStatus;
    }

    public void setCalanderStatus(AppointmentStatus calanderStatus) {
        this.calanderStatus = calanderStatus;
    }

    // TODO(body: retention_calls_stubbed_member:findTheatreReservations)
    public String navigateToTheatreScheduleCalendar() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToTheatreScheduleCalendar — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateTheatreScheduleEvents)
    public void findTheatreReservations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findTheatreReservations — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type)
    private void generateTheatreScheduleEvents(List<Reservation> reservations) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateTheatreScheduleEvents — see lower::lir's module docs");
    }

    // getTheatreScheduleModel() not reproduced: its real signature needs org.primefaces.model.ScheduleModel — no equivalent in the target stack.

    public List<Reservation> getTheatreReservations() {
        if (theatreReservations == null) {
            theatreReservations = new java.util.ArrayList<>();
        }
        return theatreReservations;
    }
}
