package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.LabAtmController;
import com.divudi.core.data.dto.AtmDto;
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
public class RhLabAtmControllerEndpoints {

    private final ObjectProvider<LabAtmController> labAtmControllerProvider;

    public RhLabAtmControllerEndpoints(ObjectProvider<LabAtmController> labAtmControllerProvider) {
        this.labAtmControllerProvider = labAtmControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAtmController/toggleAtmStatus")
    public ResponseEntity<Void> apiLabatmcontrollerToggleatmstatus() {
        LabAtmController bean = labAtmControllerProvider.getObject();
        bean.toggleAtmStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/labAtmController/labAtmListDtos")
    public ResponseEntity<List<LabAtmControllerLabAtmListDtosView>> apiLabatmcontrollerLabatmlistdtos() {
        LabAtmController bean = labAtmControllerProvider.getObject();
        List<AtmDto> legacyItems = bean.getLabAtmListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabAtmControllerLabAtmListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabAtmControllerLabAtmListDtosView(String code, String descreption, Boolean inactive, String name, String vtmName) {}

    private static LabAtmControllerLabAtmListDtosView toLabAtmControllerLabAtmListDtosView(AtmDto source) {
        return source == null ? null : new LabAtmControllerLabAtmListDtosView(source.getCode(), source.getDescreption(), source.getInactive(), source.getName(), source.getVtmName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAtmController/setFilterToAll")
    public ResponseEntity<Void> apiLabatmcontrollerSetfiltertoall() {
        LabAtmController bean = labAtmControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAtmController/setFilterToActive")
    public ResponseEntity<Void> apiLabatmcontrollerSetfiltertoactive() {
        LabAtmController bean = labAtmControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labAtmController/atmAuditEvents")
    public ResponseEntity<List<LabAtmControllerAtmAuditEventsView>> apiLabatmcontrollerAtmauditevents() {
        LabAtmController bean = labAtmControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getAtmAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabAtmControllerAtmAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabAtmControllerAtmAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static LabAtmControllerAtmAuditEventsView toLabAtmControllerAtmAuditEventsView(AuditEvent source) {
        return source == null ? null : new LabAtmControllerAtmAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAtmController/fillAtmAuditEvents")
    public ResponseEntity<Void> apiLabatmcontrollerFillatmauditevents() {
        LabAtmController bean = labAtmControllerProvider.getObject();
        bean.fillAtmAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAtmController/setFilterToInactive")
    public ResponseEntity<Void> apiLabatmcontrollerSetfiltertoinactive() {
        LabAtmController bean = labAtmControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }
}
