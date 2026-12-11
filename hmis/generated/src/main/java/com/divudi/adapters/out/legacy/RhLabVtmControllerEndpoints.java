package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.LabVtmController;
import com.divudi.core.data.dto.VtmDto;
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
public class RhLabVtmControllerEndpoints {

    private final ObjectProvider<LabVtmController> labVtmControllerProvider;

    public RhLabVtmControllerEndpoints(ObjectProvider<LabVtmController> labVtmControllerProvider) {
        this.labVtmControllerProvider = labVtmControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/labVtmController/labVtmListDtos")
    public ResponseEntity<List<LabVtmControllerLabVtmListDtosView>> apiLabvtmcontrollerLabvtmlistdtos() {
        LabVtmController bean = labVtmControllerProvider.getObject();
        List<VtmDto> legacyItems = bean.getLabVtmListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabVtmControllerLabVtmListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabVtmControllerLabVtmListDtosView(String code, String descreption, Boolean inactive, String instructions, String name) {}

    private static LabVtmControllerLabVtmListDtosView toLabVtmControllerLabVtmListDtosView(VtmDto source) {
        return source == null ? null : new LabVtmControllerLabVtmListDtosView(source.getCode(), source.getDescreption(), source.getInactive(), source.getInstructions(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labVtmController/toggleVtmStatus")
    public ResponseEntity<Void> apiLabvtmcontrollerTogglevtmstatus() {
        LabVtmController bean = labVtmControllerProvider.getObject();
        bean.toggleVtmStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labVtmController/setFilterToInactive")
    public ResponseEntity<Void> apiLabvtmcontrollerSetfiltertoinactive() {
        LabVtmController bean = labVtmControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labVtmController/fillVtmAuditEvents")
    public ResponseEntity<Void> apiLabvtmcontrollerFillvtmauditevents() {
        LabVtmController bean = labVtmControllerProvider.getObject();
        bean.fillVtmAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labVtmController/setFilterToActive")
    public ResponseEntity<Void> apiLabvtmcontrollerSetfiltertoactive() {
        LabVtmController bean = labVtmControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labVtmController/setFilterToAll")
    public ResponseEntity<Void> apiLabvtmcontrollerSetfiltertoall() {
        LabVtmController bean = labVtmControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labVtmController/vtmAuditEvents")
    public ResponseEntity<List<LabVtmControllerVtmAuditEventsView>> apiLabvtmcontrollerVtmauditevents() {
        LabVtmController bean = labVtmControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getVtmAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabVtmControllerVtmAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabVtmControllerVtmAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static LabVtmControllerVtmAuditEventsView toLabVtmControllerVtmAuditEventsView(AuditEvent source) {
        return source == null ? null : new LabVtmControllerVtmAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }
}
