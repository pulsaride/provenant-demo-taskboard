package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.AppointmentController;
import com.divudi.domain.core.data.AppointmentStatus;
import com.divudi.domain.core.data.InwardAppointmentCategory;
import com.divudi.adapters.out.legacy.core.data.dto.ReservationDTO;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhAppointmentControllerEndpoints {

    private final ObjectProvider<AppointmentController> appointmentControllerProvider;
    private final ApplicationGates gates;

    public RhAppointmentControllerEndpoints(ObjectProvider<AppointmentController> appointmentControllerProvider, ApplicationGates gates) {
        this.appointmentControllerProvider = appointmentControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentController/reservationDTOs")
    public ResponseEntity<List<AppointmentControllerReservationDTOsView>> apiAppointmentcontrollerReservationdtos() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        List<ReservationDTO> legacyItems = bean.getReservationDTOs();
        boolean g982 = gates.g982();
        boolean g1463 = gates.g1463();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAppointmentControllerReservationDTOsView(legacyItem, g982, g1463)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AppointmentControllerReservationDTOsView(String appointmentDate, String appointmentNumber, String categoryName, @JsonInclude(JsonInclude.Include.NON_NULL) Long id, Boolean paid, String patientAgeShort, @JsonInclude(JsonInclude.Include.NON_NULL) String patientGender, @JsonInclude(JsonInclude.Include.NON_NULL) String patientMobile, String patientNameWithTitle, String procedureName, String reservedFrom, String reservedTo, String roomNo, @JsonInclude(JsonInclude.Include.NON_NULL) AppointmentStatus status) {}

    private static AppointmentControllerReservationDTOsView toAppointmentControllerReservationDTOsView(ReservationDTO source, boolean g982, boolean g1463) {
        return source == null ? null : new AppointmentControllerReservationDTOsView(source.getAppointmentDate() == null ? "" : String.valueOf(source.getAppointmentDate()), source.getAppointmentNumber(), source.getCategoryName(), g1463 ? (source.getId()) : null, source.getPaid(), source.getPatientAgeShort(), null, null, source.getPatientNameWithTitle(), source.getProcedureName(), source.getReservedFrom() == null ? "" : String.valueOf(source.getReservedFrom()), source.getReservedTo() == null ? "" : String.valueOf(source.getReservedTo()), source.getRoomNo(), g982 ? (source.getStatus()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentController/patientName")
    public ResponseEntity<String> apiAppointmentcontrollerPatientname() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/appointmentController/reservedToDate")
    public ResponseEntity<Date> apiAppointmentcontrollerReservedtodate() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReservedToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentController/fromDate")
    public ResponseEntity<Date> apiAppointmentcontrollerFromdate() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentController/patientDetailsEditable")
    public ResponseEntity<Boolean> apiAppointmentcontrollerPatientdetailseditable() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentController/toDate")
    public ResponseEntity<Date> apiAppointmentcontrollerTodate() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/appointmentController/makeNull")
    public ResponseEntity<Void> apiAppointmentcontrollerMakenull() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/appointmentController/reservedFromDate")
    public ResponseEntity<Date> apiAppointmentcontrollerReservedfromdate() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReservedFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentController/appointmentstatus")
    public ResponseEntity<AppointmentStatus> apiAppointmentcontrollerAppointmentstatus() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAppointmentstatus());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/appointmentController/onAppointmentCategoryChanged")
    public ResponseEntity<Void> apiAppointmentcontrollerOnappointmentcategorychanged(@RequestBody InwardAppointmentCategory body) {
        AppointmentController bean = appointmentControllerProvider.getObject();
        {
            var allowedOptions = bean.getAppointmentCategories();
            if (body != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setAppointmentCategory(body);
        bean.onAppointmentCategoryChanged();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentController/appointmentCategory")
    public ResponseEntity<InwardAppointmentCategory> apiAppointmentcontrollerAppointmentcategory() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAppointmentCategory());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentController/appointmentNo")
    public ResponseEntity<String> apiAppointmentcontrollerAppointmentno() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAppointmentNo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentController/appointmentCategories")
    public ResponseEntity<List<Map<String, String>>> apiAppointmentcontrollerAppointmentcategories() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        var optionSource = bean.getAppointmentCategories();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getDisplayName());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/appointmentController/navigateToInwardAppointmentFromMenu")
    public ResponseEntity<Void> apiAppointmentcontrollerNavigatetoinwardappointmentfrommenu() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        bean.navigateToInwardAppointmentFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/appointmentController/prepareNewBill")
    public ResponseEntity<Void> apiAppointmentcontrollerPreparenewbill() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        bean.prepareNewBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/appointmentController/navigateToAppointmentAdminFromMenu")
    public ResponseEntity<Void> apiAppointmentcontrollerNavigatetoappointmentadminfrommenu() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        bean.navigateToAppointmentAdminFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/appointmentController/navigateToSearchAppointmentsListFromMenu")
    public ResponseEntity<Void> apiAppointmentcontrollerNavigatetosearchappointmentslistfrommenu() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        bean.navigateToSearchAppointmentsListFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.AppointmentController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/appointmentController/comment")
    public ResponseEntity<String> apiAppointmentcontrollerComment() {
        AppointmentController bean = appointmentControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }
}
