package com.divudi.adapters.in.rest;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhClinicControllerEndpoints {

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/clinicController/navigateToClinicDisplay")
    public ResponseEntity<?> apiCliniccontrollerNavigatetoclinicdisplay() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/clinicController/navigateToClinicDisplay (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/clinicController/feeTotalForSelectedBill")
    public ResponseEntity<?> apiCliniccontrollerFeetotalforselectedbill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/clinicController/feeTotalForSelectedBill (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/clinicController/navigateToClinicSchedule")
    public ResponseEntity<?> apiCliniccontrollerNavigatetoclinicschedule() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/clinicController/navigateToClinicSchedule (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/clinicController/navigateToClinicCalendar")
    public ResponseEntity<?> apiCliniccontrollerNavigatetocliniccalendar() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/clinicController/navigateToClinicCalendar (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/clinicController/navigateToClinicQueue")
    public ResponseEntity<?> apiCliniccontrollerNavigatetoclinicqueue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/clinicController/navigateToClinicQueue (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/clinicController/navigateToClinicReports")
    public ResponseEntity<?> apiCliniccontrollerNavigatetoclinicreports() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/clinicController/navigateToClinicReports (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/clinicController/navigateBackToBookingsFromBillSession")
    public ResponseEntity<?> apiCliniccontrollerNavigatebacktobookingsfrombillsession() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/clinicController/navigateBackToBookingsFromBillSession (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/clinicController/feeNetTotalForSelectedBill")
    public ResponseEntity<?> apiCliniccontrollerFeenettotalforselectedbill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/clinicController/feeNetTotalForSelectedBill (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/clinicController/itemsAvailableToAddToBooking")
    public ResponseEntity<?> apiCliniccontrollerItemsavailabletoaddtobooking() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/clinicController/itemsAvailableToAddToBooking (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/clinicController/navigateToClinicSessions")
    public ResponseEntity<?> apiCliniccontrollerNavigatetoclinicsessions() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/clinicController/navigateToClinicSessions (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/clinicController/listAndFilterSessionInstances")
    public ResponseEntity<?> apiCliniccontrollerListandfiltersessioninstances() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/clinicController/listAndFilterSessionInstances (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/clinicController/feeDiscountForSelectedBill")
    public ResponseEntity<?> apiCliniccontrollerFeediscountforselectedbill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/clinicController/feeDiscountForSelectedBill (bean_lifecycle_callback_not_carried)");
    }
}
