package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.LabAmppController;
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
public class RhLabAmppControllerEndpoints {

    private final ObjectProvider<LabAmppController> labAmppControllerProvider;

    public RhLabAmppControllerEndpoints(ObjectProvider<LabAmppController> labAmppControllerProvider) {
        this.labAmppControllerProvider = labAmppControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/labAmppController/fillAmppAuditEvents")
    public ResponseEntity<Void> apiLabamppcontrollerFillamppauditevents() {
        LabAmppController bean = labAmppControllerProvider.getObject();
        bean.fillAmppAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmppController/toggleAmppStatus")
    public ResponseEntity<Void> apiLabamppcontrollerToggleamppstatus() {
        LabAmppController bean = labAmppControllerProvider.getObject();
        bean.toggleAmppStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmppController/setFilterToAll")
    public ResponseEntity<Void> apiLabamppcontrollerSetfiltertoall() {
        LabAmppController bean = labAmppControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/labAmppController/labAmppListDtos")
    public ResponseEntity<List<LabAmppControllerLabAmppListDtosView>> apiLabamppcontrollerLabampplistdtos() {
        LabAmppController bean = labAmppControllerProvider.getObject();
        List<AmppDto> legacyItems = bean.getLabAmppListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabAmppControllerLabAmppListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabAmppControllerLabAmppListDtosView(String ampName, String code, Double dblValue, Boolean inactive, String name, String packUnitName) {}

    private static LabAmppControllerLabAmppListDtosView toLabAmppControllerLabAmppListDtosView(AmppDto source) {
        return source == null ? null : new LabAmppControllerLabAmppListDtosView(source.getAmpName(), source.getCode(), source.getDblValue(), source.getInactive(), source.getName(), source.getPackUnitName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmppController/setFilterToInactive")
    public ResponseEntity<Void> apiLabamppcontrollerSetfiltertoinactive() {
        LabAmppController bean = labAmppControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmppController/setFilterToActive")
    public ResponseEntity<Void> apiLabamppcontrollerSetfiltertoactive() {
        LabAmppController bean = labAmppControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/labAmppController/amppAuditEvents")
    public ResponseEntity<List<LabAmppControllerAmppAuditEventsView>> apiLabamppcontrollerAmppauditevents() {
        LabAmppController bean = labAmppControllerProvider.getObject();
        bean.fillAmppAuditEvents();
        List<AuditEvent> legacyItems = bean.getAmppAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabAmppControllerAmppAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabAmppControllerAmppAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static LabAmppControllerAmppAuditEventsView toLabAmppControllerAmppAuditEventsView(AuditEvent source) {
        return source == null ? null : new LabAmppControllerAmppAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }
}
