package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.VmppController;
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
public class RhVmppControllerEndpoints {

    private final ObjectProvider<VmppController> vmppControllerProvider;

    public RhVmppControllerEndpoints(ObjectProvider<VmppController> vmppControllerProvider) {
        this.vmppControllerProvider = vmppControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/vmppController/toggleVmppStatus")
    public ResponseEntity<Void> apiVmppcontrollerTogglevmppstatus() {
        VmppController bean = vmppControllerProvider.getObject();
        bean.toggleVmppStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/vmppController/vmppAuditEvents")
    public ResponseEntity<List<VmppControllerVmppAuditEventsView>> apiVmppcontrollerVmppauditevents() {
        VmppController bean = vmppControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getVmppAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toVmppControllerVmppAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record VmppControllerVmppAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static VmppControllerVmppAuditEventsView toVmppControllerVmppAuditEventsView(AuditEvent source) {
        return source == null ? null : new VmppControllerVmppAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/vmppController/setFilterToActive")
    public ResponseEntity<Void> apiVmppcontrollerSetfiltertoactive() {
        VmppController bean = vmppControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/vmppController/fillVmppAuditEvents")
    public ResponseEntity<Void> apiVmppcontrollerFillvmppauditevents() {
        VmppController bean = vmppControllerProvider.getObject();
        bean.fillVmppAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/vmppController/pharmacyVmppListDtos")
    public ResponseEntity<List<VmppControllerPharmacyVmppListDtosView>> apiVmppcontrollerPharmacyvmpplistdtos() {
        VmppController bean = vmppControllerProvider.getObject();
        List<VmppDto> legacyItems = bean.getPharmacyVmppListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toVmppControllerPharmacyVmppListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record VmppControllerPharmacyVmppListDtosView(String code, Double dblValue, Boolean inactive, String name, String packUnitName, String vmpName) {}

    private static VmppControllerPharmacyVmppListDtosView toVmppControllerPharmacyVmppListDtosView(VmppDto source) {
        return source == null ? null : new VmppControllerPharmacyVmppListDtosView(source.getCode(), source.getDblValue(), source.getInactive(), source.getName(), source.getPackUnitName(), source.getVmpName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/vmppController/setFilterToAll")
    public ResponseEntity<Void> apiVmppcontrollerSetfiltertoall() {
        VmppController bean = vmppControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/vmppController/setFilterToInactive")
    public ResponseEntity<Void> apiVmppcontrollerSetfiltertoinactive() {
        VmppController bean = vmppControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }
}
