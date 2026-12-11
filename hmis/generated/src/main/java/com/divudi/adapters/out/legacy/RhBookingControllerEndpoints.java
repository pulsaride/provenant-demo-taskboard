package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.BookingController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.ServiceSession;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.channel.AppointmentActivity;
import com.divudi.core.entity.channel.SessionInstance;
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
public class RhBookingControllerEndpoints {

    private final ObjectProvider<BookingController> bookingControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<PaymentSchemeController> paymentSchemeControllerProvider;

    public RhBookingControllerEndpoints(ObjectProvider<BookingController> bookingControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<PaymentSchemeController> paymentSchemeControllerProvider) {
        this.bookingControllerProvider = bookingControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.paymentSchemeControllerProvider = paymentSchemeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingController/fillBillSessions")
    public ResponseEntity<Void> apiBookingcontrollerFillbillsessions() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.fillBillSessions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/navigateToChannelQueueFromConsultantRoom")
    public ResponseEntity<Void> apiBookingcontrollerNavigatetochannelqueuefromconsultantroom() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.navigateToChannelQueueFromConsultantRoom();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/saveSelectedSessionInstance")
    public ResponseEntity<Void> apiBookingcontrollerSaveselectedsessioninstance() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.saveSelectedSessionInstance();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingController/removeReportPatient")
    public ResponseEntity<Void> apiBookingcontrollerRemovereportpatient() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.removeReportPatient();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingController/listnerStaffListForRowSelect")
    public ResponseEntity<Void> apiBookingcontrollerListnerstafflistforrowselect() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.listnerStaffListForRowSelect();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/selectedServiceSession")
    public ResponseEntity<BookingControllerSelectedServiceSessionView> apiBookingcontrollerSelectedservicesession() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(toBookingControllerSelectedServiceSessionView(bean.getSelectedServiceSession()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookingControllerSelectedServiceSessionView(BookingControllerSelectedServiceSessionOriginatingSessionView originatingSession) {}

    private static BookingControllerSelectedServiceSessionView toBookingControllerSelectedServiceSessionView(ServiceSession source) {
        return source == null ? null : new BookingControllerSelectedServiceSessionView(source.getOriginatingSession() == null ? null : toBookingControllerSelectedServiceSessionOriginatingSessionView(source.getOriginatingSession()));
    }

    public record BookingControllerSelectedServiceSessionOriginatingSessionView(double totalFee, double totalFfee) {}

    private static BookingControllerSelectedServiceSessionOriginatingSessionView toBookingControllerSelectedServiceSessionOriginatingSessionView(ServiceSession source) {
        return source == null ? null : new BookingControllerSelectedServiceSessionOriginatingSessionView(source.getTotalFee(), source.getTotalFfee());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/markAsNotArrived")
    public ResponseEntity<Void> apiBookingcontrollerMarkasnotarrived() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.markAsNotArrived();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/listnerStaffRowSelect")
    public ResponseEntity<Void> apiBookingcontrollerListnerstaffrowselect(@RequestBody BookingControllerListnerStaffRowSelectRequest body) {
        BookingController bean = bookingControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueSessionStartingDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueSessionStartingDate = LegacyCalendarDates.parsePattern(body.sessionStartingDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueSessionStartingDate, null, null);
        bean.setSelectTextSpeciality(body.selectTextSpeciality());
        bean.setSessionStartingDate(dateValueSessionStartingDate);
        bean.listnerStaffRowSelect();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BookingControllerListnerStaffRowSelectRequest(String selectTextSpeciality, String sessionStartingDate) {}

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: served_getter_body_stubbed: /api/bookingController/feeDiscountForBooking -> com.divudi.bean.channel.BookingController.getFeeDiscountForBooking)
    @GetMapping("/api/bookingController/feeDiscountForBooking")
    public ResponseEntity<?> apiBookingcontrollerFeediscountforbooking() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/bookingController/feeDiscountForBooking (served_getter_body_stubbed)");
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/navigateToAllPatientView")
    public ResponseEntity<Void> apiBookingcontrollerNavigatetoallpatientview() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.navigateToAllPatientView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/navigateToAllDoctorView")
    public ResponseEntity<Void> apiBookingcontrollerNavigatetoalldoctorview() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.navigateToAllDoctorView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingController/navigateToChannelBookingFromMenu")
    public ResponseEntity<Void> apiBookingcontrollerNavigatetochannelbookingfrommenu() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.navigateToChannelBookingFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/markSessionInstanceAsStarted")
    public ResponseEntity<Void> apiBookingcontrollerMarksessioninstanceasstarted() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.markSessionInstanceAsStarted();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/reloadSessionInstance")
    public ResponseEntity<Void> apiBookingcontrollerReloadsessioninstance() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.reloadSessionInstance();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/sessionInstanceFilter")
    public ResponseEntity<String> apiBookingcontrollerSessioninstancefilter() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSessionInstanceFilter());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/fromDate")
    public ResponseEntity<Date> apiBookingcontrollerFromdate() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingController/markToRefundUndo")
    public ResponseEntity<Void> apiBookingcontrollerMarktorefundundo() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.markToRefundUndo();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/netFeeTotalForBooking")
    public ResponseEntity<Double> apiBookingcontrollerNetfeetotalforbooking() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetFeeTotalForBooking());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/markSessionInstanceAsCompleted")
    public ResponseEntity<Void> apiBookingcontrollerMarksessioninstanceascompleted() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.markSessionInstanceAsCompleted();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/markAsArrived")
    public ResponseEntity<Void> apiBookingcontrollerMarkasarrived() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.markAsArrived();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/completeSelectedBillSession")
    public ResponseEntity<Void> apiBookingcontrollerCompleteselectedbillsession() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.completeSelectedBillSession();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/itemsAvailableToAddToBooking")
    public ResponseEntity<List<Map<String, String>>> apiBookingcontrollerItemsavailabletoaddtobooking() {
        BookingController bean = bookingControllerProvider.getObject();
        var optionSource = bean.getItemsAvailableToAddToBooking();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", ItemEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/markHolidayForSessionInstances")
    public ResponseEntity<Void> apiBookingcontrollerMarkholidayforsessioninstances() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.markHolidayForSessionInstances(true);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/appointmentActivity")
    public ResponseEntity<BookingControllerAppointmentActivityView> apiBookingcontrollerAppointmentactivity() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(toBookingControllerAppointmentActivityView(bean.getAppointmentActivity()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookingControllerAppointmentActivityView(String name) {}

    private static BookingControllerAppointmentActivityView toBookingControllerAppointmentActivityView(AppointmentActivity source) {
        return source == null ? null : new BookingControllerAppointmentActivityView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/sessionStartingDate")
    public ResponseEntity<Date> apiBookingcontrollerSessionstartingdate() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSessionStartingDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/addReportPatient")
    public ResponseEntity<Void> apiBookingcontrollerAddreportpatient() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.addReportPatient();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingController/patientAttendUndo")
    public ResponseEntity<Void> apiBookingcontrollerPatientattendundo() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.patientAttendUndo();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiBookingcontrollerPaymentmethod() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/selectTextSpeciality")
    public ResponseEntity<String> apiBookingcontrollerSelecttextspeciality() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectTextSpeciality());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/navigateBackToManageSessionQueueAtConsultantRoom")
    public ResponseEntity<Void> apiBookingcontrollerNavigatebacktomanagesessionqueueatconsultantroom() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.navigateBackToManageSessionQueueAtConsultantRoom();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingController/changeListener")
    public ResponseEntity<Void> apiBookingcontrollerChangelistener(@RequestBody BookingControllerChangeListenerRequest body) {
        BookingController bean = bookingControllerProvider.getObject();
        PaymentSchemeController paymentSchemeControllerBean = paymentSchemeControllerProvider.getObject();
        var convertedPaymentScheme = PaymentSchemeEntityConverter.asObject(body.paymentScheme(), paymentSchemeControllerBean);
        {
            var allowedOptions = paymentSchemeControllerBean.getPaymentSchemesForChannel();
            if (convertedPaymentScheme != null && (allowedOptions == null || !allowedOptions.contains(convertedPaymentScheme))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setPaymentScheme(convertedPaymentScheme);
        bean.changeListener();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BookingControllerChangeListenerRequest(String paymentScheme) {}

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/reopenSessionInstance")
    public ResponseEntity<Void> apiBookingcontrollerReopensessioninstance() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.reopenSessionInstance();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/navigateToChannelDisplayFromMenu")
    public ResponseEntity<Void> apiBookingcontrollerNavigatetochanneldisplayfrommenu() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.navigateToChannelDisplayFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookingController/tenderedAmount")
    public ResponseEntity<Double> apiBookingcontrollerTenderedamount() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTenderedAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/foriegn")
    public ResponseEntity<Boolean> apiBookingcontrollerForiegn() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.isForiegn());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookingController/balance")
    public ResponseEntity<Double> apiBookingcontrollerBalance() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/paySelectedSession")
    public ResponseEntity<Void> apiBookingcontrollerPayselectedsession() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.paySelectedSession();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/errorText")
    public ResponseEntity<String> apiBookingcontrollerErrortext() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getErrorText());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/serealNo")
    public ResponseEntity<Integer> apiBookingcontrollerSerealno() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSerealNo());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/navigateToManageBooking")
    public ResponseEntity<Void> apiBookingcontrollerNavigatetomanagebooking() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.navigateToManageBooking();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/listnerStaffListForSpecilitySelectedText")
    public ResponseEntity<Void> apiBookingcontrollerListnerstafflistforspecilityselectedtext(@RequestBody BookingControllerListnerStaffListForSpecilitySelectedTextRequest body) {
        BookingController bean = bookingControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueSessionStartingDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueSessionStartingDate = LegacyCalendarDates.parsePattern(body.sessionStartingDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueSessionStartingDate, null, null);
        bean.setSelectTextSpeciality(body.selectTextSpeciality());
        bean.setSessionStartingDate(dateValueSessionStartingDate);
        bean.listnerStaffListForSpecilitySelectedText();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BookingControllerListnerStaffListForSpecilitySelectedTextRequest(String selectTextSpeciality, String sessionStartingDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bookingController/sessionInstanceByDoctor")
    public ResponseEntity<List<BookingControllerSessionInstanceByDoctorView>> apiBookingcontrollerSessioninstancebydoctor() {
        BookingController bean = bookingControllerProvider.getObject();
        List<SessionInstance> legacyItems = bean.getSessionInstanceByDoctor();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBookingControllerSessionInstanceByDoctorView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BookingControllerSessionInstanceByDoctorView(Long id, String name, String sessionDate, BookingControllerSessionInstanceByDoctorStaffView staff, String startingTime) {}

    private static BookingControllerSessionInstanceByDoctorView toBookingControllerSessionInstanceByDoctorView(SessionInstance source) {
        return source == null ? null : new BookingControllerSessionInstanceByDoctorView(source.getId(), source.getName(), source.getSessionDate() == null ? "" : String.valueOf(source.getSessionDate()), source.getStaff() == null ? null : toBookingControllerSessionInstanceByDoctorStaffView(source.getStaff()), source.getStartingTime() == null ? "" : String.valueOf(source.getStartingTime()));
    }

    public record BookingControllerSessionInstanceByDoctorStaffView(String name) {}

    private static BookingControllerSessionInstanceByDoctorStaffView toBookingControllerSessionInstanceByDoctorStaffView(Staff source) {
        return source == null ? null : new BookingControllerSessionInstanceByDoctorStaffView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/patientAttend")
    public ResponseEntity<Void> apiBookingcontrollerPatientattend() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.patientAttend();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingController/navigateToAddBooking")
    public ResponseEntity<Void> apiBookingcontrollerNavigatetoaddbooking() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.navigateToAddBooking();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/navigateToChannelQueueFromMenu")
    public ResponseEntity<Void> apiBookingcontrollerNavigatetochannelqueuefrommenu() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.navigateToChannelQueueFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/bookingController/agentRefNo")
    public ResponseEntity<String> apiBookingcontrollerAgentrefno() {
        BookingController bean = bookingControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAgentRefNo());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bookingController/filterSessionInstances")
    public ResponseEntity<Void> apiBookingcontrollerFiltersessioninstances(@RequestBody String body) {
        BookingController bean = bookingControllerProvider.getObject();
        bean.setSessionInstanceFilter(body);
        bean.filterSessionInstances();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/markToRefund")
    public ResponseEntity<Void> apiBookingcontrollerMarktorefund() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.markToRefund();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.BookingController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/bookingController/makeNull")
    public ResponseEntity<Void> apiBookingcontrollerMakenull() {
        BookingController bean = bookingControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }
}
