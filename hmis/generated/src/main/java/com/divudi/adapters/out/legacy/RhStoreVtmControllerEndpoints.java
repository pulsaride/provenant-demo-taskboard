package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreVtmController;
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
public class RhStoreVtmControllerEndpoints {

    private final ObjectProvider<StoreVtmController> storeVtmControllerProvider;

    public RhStoreVtmControllerEndpoints(ObjectProvider<StoreVtmController> storeVtmControllerProvider) {
        this.storeVtmControllerProvider = storeVtmControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeVtmController/storeVtmListDtos")
    public ResponseEntity<List<StoreVtmControllerStoreVtmListDtosView>> apiStorevtmcontrollerStorevtmlistdtos() {
        StoreVtmController bean = storeVtmControllerProvider.getObject();
        List<VtmDto> legacyItems = bean.getStoreVtmListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreVtmControllerStoreVtmListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreVtmControllerStoreVtmListDtosView(String code, String descreption, Boolean inactive, String instructions, String name) {}

    private static StoreVtmControllerStoreVtmListDtosView toStoreVtmControllerStoreVtmListDtosView(VtmDto source) {
        return source == null ? null : new StoreVtmControllerStoreVtmListDtosView(source.getCode(), source.getDescreption(), source.getInactive(), source.getInstructions(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeVtmController/toggleVtmStatus")
    public ResponseEntity<Void> apiStorevtmcontrollerTogglevtmstatus() {
        StoreVtmController bean = storeVtmControllerProvider.getObject();
        bean.toggleVtmStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeVtmController/setFilterToActive")
    public ResponseEntity<Void> apiStorevtmcontrollerSetfiltertoactive() {
        StoreVtmController bean = storeVtmControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeVtmController/setFilterToInactive")
    public ResponseEntity<Void> apiStorevtmcontrollerSetfiltertoinactive() {
        StoreVtmController bean = storeVtmControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/storeVtmController/vtmAuditEvents")
    public ResponseEntity<List<StoreVtmControllerVtmAuditEventsView>> apiStorevtmcontrollerVtmauditevents() {
        StoreVtmController bean = storeVtmControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getVtmAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreVtmControllerVtmAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreVtmControllerVtmAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static StoreVtmControllerVtmAuditEventsView toStoreVtmControllerVtmAuditEventsView(AuditEvent source) {
        return source == null ? null : new StoreVtmControllerVtmAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeVtmController/setFilterToAll")
    public ResponseEntity<Void> apiStorevtmcontrollerSetfiltertoall() {
        StoreVtmController bean = storeVtmControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeVtmController/fillVtmAuditEvents")
    public ResponseEntity<Void> apiStorevtmcontrollerFillvtmauditevents() {
        StoreVtmController bean = storeVtmControllerProvider.getObject();
        bean.fillVtmAuditEvents();
        return ResponseEntity.noContent().build();
    }
}
