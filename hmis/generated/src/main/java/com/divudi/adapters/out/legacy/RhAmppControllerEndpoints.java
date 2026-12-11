package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.AmppController;
import com.divudi.core.data.dto.AmppDto;
import com.divudi.core.entity.AuditEvent;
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
public class RhAmppControllerEndpoints {

    private final ObjectProvider<AmppController> amppControllerProvider;

    public RhAmppControllerEndpoints(ObjectProvider<AmppController> amppControllerProvider) {
        this.amppControllerProvider = amppControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/amppController/amppAuditEvents")
    public ResponseEntity<List<AmppControllerAmppAuditEventsView>> apiAmppcontrollerAmppauditevents() {
        AmppController bean = amppControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getAmppAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAmppControllerAmppAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AmppControllerAmppAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static AmppControllerAmppAuditEventsView toAmppControllerAmppAuditEventsView(AuditEvent source) {
        return source == null ? null : new AmppControllerAmppAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/amppController/pharmacyAmppListDtos")
    public ResponseEntity<List<AmppControllerPharmacyAmppListDtosView>> apiAmppcontrollerPharmacyampplistdtos() {
        AmppController bean = amppControllerProvider.getObject();
        List<AmppDto> legacyItems = bean.getPharmacyAmppListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAmppControllerPharmacyAmppListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AmppControllerPharmacyAmppListDtosView(String ampName, String code, Double dblValue, Boolean inactive, String name, String packUnitName) {}

    private static AmppControllerPharmacyAmppListDtosView toAmppControllerPharmacyAmppListDtosView(AmppDto source) {
        return source == null ? null : new AmppControllerPharmacyAmppListDtosView(source.getAmpName(), source.getCode(), source.getDblValue(), source.getInactive(), source.getName(), source.getPackUnitName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/amppController/setFilterToInactive")
    public ResponseEntity<Void> apiAmppcontrollerSetfiltertoinactive() {
        AmppController bean = amppControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/amppController/refreshAuditEvents")
    public ResponseEntity<Void> apiAmppcontrollerRefreshauditevents() {
        AmppController bean = amppControllerProvider.getObject();
        bean.refreshAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/amppController/toggleAmppStatus")
    public ResponseEntity<Void> apiAmppcontrollerToggleamppstatus() {
        AmppController bean = amppControllerProvider.getObject();
        bean.toggleAmppStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/amppController/setFilterToActive")
    public ResponseEntity<Void> apiAmppcontrollerSetfiltertoactive() {
        AmppController bean = amppControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/amppController/setFilterToAll")
    public ResponseEntity<Void> apiAmppcontrollerSetfiltertoall() {
        AmppController bean = amppControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }
}
