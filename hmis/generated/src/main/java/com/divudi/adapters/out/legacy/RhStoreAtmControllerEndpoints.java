package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreAtmController;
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
public class RhStoreAtmControllerEndpoints {

    private final ObjectProvider<StoreAtmController> storeAtmControllerProvider;

    public RhStoreAtmControllerEndpoints(ObjectProvider<StoreAtmController> storeAtmControllerProvider) {
        this.storeAtmControllerProvider = storeAtmControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAtmController/setFilterToAll")
    public ResponseEntity<Void> apiStoreatmcontrollerSetfiltertoall() {
        StoreAtmController bean = storeAtmControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/storeAtmController/atmAuditEvents")
    public ResponseEntity<List<StoreAtmControllerAtmAuditEventsView>> apiStoreatmcontrollerAtmauditevents() {
        StoreAtmController bean = storeAtmControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getAtmAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreAtmControllerAtmAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreAtmControllerAtmAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static StoreAtmControllerAtmAuditEventsView toStoreAtmControllerAtmAuditEventsView(AuditEvent source) {
        return source == null ? null : new StoreAtmControllerAtmAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAtmController/setFilterToActive")
    public ResponseEntity<Void> apiStoreatmcontrollerSetfiltertoactive() {
        StoreAtmController bean = storeAtmControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeAtmController/storeAtmListDtos")
    public ResponseEntity<List<StoreAtmControllerStoreAtmListDtosView>> apiStoreatmcontrollerStoreatmlistdtos() {
        StoreAtmController bean = storeAtmControllerProvider.getObject();
        List<AtmDto> legacyItems = bean.getStoreAtmListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreAtmControllerStoreAtmListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreAtmControllerStoreAtmListDtosView(String code, String descreption, Boolean inactive, String name, String vtmName) {}

    private static StoreAtmControllerStoreAtmListDtosView toStoreAtmControllerStoreAtmListDtosView(AtmDto source) {
        return source == null ? null : new StoreAtmControllerStoreAtmListDtosView(source.getCode(), source.getDescreption(), source.getInactive(), source.getName(), source.getVtmName());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAtmController/fillAtmAuditEvents")
    public ResponseEntity<Void> apiStoreatmcontrollerFillatmauditevents() {
        StoreAtmController bean = storeAtmControllerProvider.getObject();
        bean.fillAtmAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAtmController/setFilterToInactive")
    public ResponseEntity<Void> apiStoreatmcontrollerSetfiltertoinactive() {
        StoreAtmController bean = storeAtmControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAtmController/toggleAtmStatus")
    public ResponseEntity<Void> apiStoreatmcontrollerToggleatmstatus() {
        StoreAtmController bean = storeAtmControllerProvider.getObject();
        bean.toggleAtmStatus();
        return ResponseEntity.noContent().build();
    }
}
