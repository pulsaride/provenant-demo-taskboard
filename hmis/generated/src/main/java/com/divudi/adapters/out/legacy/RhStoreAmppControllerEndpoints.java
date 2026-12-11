package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreAmppController;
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
public class RhStoreAmppControllerEndpoints {

    private final ObjectProvider<StoreAmppController> storeAmppControllerProvider;

    public RhStoreAmppControllerEndpoints(ObjectProvider<StoreAmppController> storeAmppControllerProvider) {
        this.storeAmppControllerProvider = storeAmppControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmppController/setFilterToActive")
    public ResponseEntity<Void> apiStoreamppcontrollerSetfiltertoactive() {
        StoreAmppController bean = storeAmppControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeAmppController/fillAmppAuditEvents")
    public ResponseEntity<Void> apiStoreamppcontrollerFillamppauditevents() {
        StoreAmppController bean = storeAmppControllerProvider.getObject();
        bean.fillAmppAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmppController/toggleAmppStatus")
    public ResponseEntity<Void> apiStoreamppcontrollerToggleamppstatus() {
        StoreAmppController bean = storeAmppControllerProvider.getObject();
        bean.toggleAmppStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeAmppController/storeAmppListDtos")
    public ResponseEntity<List<StoreAmppControllerStoreAmppListDtosView>> apiStoreamppcontrollerStoreampplistdtos() {
        StoreAmppController bean = storeAmppControllerProvider.getObject();
        List<AmppDto> legacyItems = bean.getStoreAmppListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreAmppControllerStoreAmppListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreAmppControllerStoreAmppListDtosView(String ampName, String code, Double dblValue, Boolean inactive, String name, String packUnitName) {}

    private static StoreAmppControllerStoreAmppListDtosView toStoreAmppControllerStoreAmppListDtosView(AmppDto source) {
        return source == null ? null : new StoreAmppControllerStoreAmppListDtosView(source.getAmpName(), source.getCode(), source.getDblValue(), source.getInactive(), source.getName(), source.getPackUnitName());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmppController/setFilterToAll")
    public ResponseEntity<Void> apiStoreamppcontrollerSetfiltertoall() {
        StoreAmppController bean = storeAmppControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmppController/setFilterToInactive")
    public ResponseEntity<Void> apiStoreamppcontrollerSetfiltertoinactive() {
        StoreAmppController bean = storeAmppControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmppController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeAmppController/amppAuditEvents")
    public ResponseEntity<List<StoreAmppControllerAmppAuditEventsView>> apiStoreamppcontrollerAmppauditevents() {
        StoreAmppController bean = storeAmppControllerProvider.getObject();
        bean.fillAmppAuditEvents();
        List<AuditEvent> legacyItems = bean.getAmppAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreAmppControllerAmppAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreAmppControllerAmppAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static StoreAmppControllerAmppAuditEventsView toStoreAmppControllerAmppAuditEventsView(AuditEvent source) {
        return source == null ? null : new StoreAmppControllerAmppAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }
}
