package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreVmppController;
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
public class RhStoreVmppControllerEndpoints {

    private final ObjectProvider<StoreVmppController> storeVmppControllerProvider;

    public RhStoreVmppControllerEndpoints(ObjectProvider<StoreVmppController> storeVmppControllerProvider) {
        this.storeVmppControllerProvider = storeVmppControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeVmppController/setFilterToAll")
    public ResponseEntity<Void> apiStorevmppcontrollerSetfiltertoall() {
        StoreVmppController bean = storeVmppControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeVmppController/setFilterToActive")
    public ResponseEntity<Void> apiStorevmppcontrollerSetfiltertoactive() {
        StoreVmppController bean = storeVmppControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeVmppController/fillVmppAuditEvents")
    public ResponseEntity<Void> apiStorevmppcontrollerFillvmppauditevents() {
        StoreVmppController bean = storeVmppControllerProvider.getObject();
        bean.fillVmppAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeVmppController/toggleVmppStatus")
    public ResponseEntity<Void> apiStorevmppcontrollerTogglevmppstatus() {
        StoreVmppController bean = storeVmppControllerProvider.getObject();
        bean.toggleVmppStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeVmppController/storeVmppListDtos")
    public ResponseEntity<List<StoreVmppControllerStoreVmppListDtosView>> apiStorevmppcontrollerStorevmpplistdtos() {
        StoreVmppController bean = storeVmppControllerProvider.getObject();
        List<VmppDto> legacyItems = bean.getStoreVmppListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreVmppControllerStoreVmppListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreVmppControllerStoreVmppListDtosView(String code, Boolean inactive, String name, String vmpName) {}

    private static StoreVmppControllerStoreVmppListDtosView toStoreVmppControllerStoreVmppListDtosView(VmppDto source) {
        return source == null ? null : new StoreVmppControllerStoreVmppListDtosView(source.getCode(), source.getInactive(), source.getName(), source.getVmpName());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeVmppController/setFilterToInactive")
    public ResponseEntity<Void> apiStorevmppcontrollerSetfiltertoinactive() {
        StoreVmppController bean = storeVmppControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/storeVmppController/vmppAuditEvents")
    public ResponseEntity<List<StoreVmppControllerVmppAuditEventsView>> apiStorevmppcontrollerVmppauditevents() {
        StoreVmppController bean = storeVmppControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getVmppAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreVmppControllerVmppAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreVmppControllerVmppAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static StoreVmppControllerVmppAuditEventsView toStoreVmppControllerVmppAuditEventsView(AuditEvent source) {
        return source == null ? null : new StoreVmppControllerVmppAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }
}
