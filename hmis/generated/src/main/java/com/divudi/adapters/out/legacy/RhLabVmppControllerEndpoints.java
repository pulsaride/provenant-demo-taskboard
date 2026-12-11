package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.LabVmppController;
import com.divudi.core.data.dto.VmppDto;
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
public class RhLabVmppControllerEndpoints {

    private final ObjectProvider<LabVmppController> labVmppControllerProvider;

    public RhLabVmppControllerEndpoints(ObjectProvider<LabVmppController> labVmppControllerProvider) {
        this.labVmppControllerProvider = labVmppControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labVmppController/setFilterToInactive")
    public ResponseEntity<Void> apiLabvmppcontrollerSetfiltertoinactive() {
        LabVmppController bean = labVmppControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labVmppController/setFilterToAll")
    public ResponseEntity<Void> apiLabvmppcontrollerSetfiltertoall() {
        LabVmppController bean = labVmppControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labVmppController/vmppAuditEvents")
    public ResponseEntity<List<LabVmppControllerVmppAuditEventsView>> apiLabvmppcontrollerVmppauditevents() {
        LabVmppController bean = labVmppControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getVmppAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabVmppControllerVmppAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabVmppControllerVmppAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static LabVmppControllerVmppAuditEventsView toLabVmppControllerVmppAuditEventsView(AuditEvent source) {
        return source == null ? null : new LabVmppControllerVmppAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labVmppController/setFilterToActive")
    public ResponseEntity<Void> apiLabvmppcontrollerSetfiltertoactive() {
        LabVmppController bean = labVmppControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/labVmppController/labVmppListDtos")
    public ResponseEntity<List<LabVmppControllerLabVmppListDtosView>> apiLabvmppcontrollerLabvmpplistdtos() {
        LabVmppController bean = labVmppControllerProvider.getObject();
        List<VmppDto> legacyItems = bean.getLabVmppListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabVmppControllerLabVmppListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabVmppControllerLabVmppListDtosView(String code, Boolean inactive, String name, String vmpName) {}

    private static LabVmppControllerLabVmppListDtosView toLabVmppControllerLabVmppListDtosView(VmppDto source) {
        return source == null ? null : new LabVmppControllerLabVmppListDtosView(source.getCode(), source.getInactive(), source.getName(), source.getVmpName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labVmppController/fillVmppAuditEvents")
    public ResponseEntity<Void> apiLabvmppcontrollerFillvmppauditevents() {
        LabVmppController bean = labVmppControllerProvider.getObject();
        bean.fillVmppAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labVmppController/toggleVmppStatus")
    public ResponseEntity<Void> apiLabvmppcontrollerTogglevmppstatus() {
        LabVmppController bean = labVmppControllerProvider.getObject();
        bean.toggleVmppStatus();
        return ResponseEntity.noContent().build();
    }
}
