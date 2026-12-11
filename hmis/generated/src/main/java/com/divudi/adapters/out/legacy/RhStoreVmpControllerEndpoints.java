package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreVmpController;
import com.divudi.core.data.dto.VmpDto;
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
public class RhStoreVmpControllerEndpoints {

    private final ObjectProvider<StoreVmpController> storeVmpControllerProvider;

    public RhStoreVmpControllerEndpoints(ObjectProvider<StoreVmpController> storeVmpControllerProvider) {
        this.storeVmpControllerProvider = storeVmpControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeVmpController/prepareAdd")
    public ResponseEntity<Void> apiStorevmpcontrollerPrepareadd() {
        StoreVmpController bean = storeVmpControllerProvider.getObject();
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/storeVmpController/vmpAuditEvents")
    public ResponseEntity<List<StoreVmpControllerVmpAuditEventsView>> apiStorevmpcontrollerVmpauditevents() {
        StoreVmpController bean = storeVmpControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getVmpAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreVmpControllerVmpAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreVmpControllerVmpAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static StoreVmpControllerVmpAuditEventsView toStoreVmpControllerVmpAuditEventsView(AuditEvent source) {
        return source == null ? null : new StoreVmpControllerVmpAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeVmpController/cancel")
    public ResponseEntity<Void> apiStorevmpcontrollerCancel() {
        StoreVmpController bean = storeVmpControllerProvider.getObject();
        bean.cancel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeVmpController/setFilterToAll")
    public ResponseEntity<Void> apiStorevmpcontrollerSetfiltertoall() {
        StoreVmpController bean = storeVmpControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeVmpController/fillVmpAuditEvents")
    public ResponseEntity<Void> apiStorevmpcontrollerFillvmpauditevents() {
        StoreVmpController bean = storeVmpControllerProvider.getObject();
        bean.fillVmpAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeVmpController/toggleVmpStatus")
    public ResponseEntity<Void> apiStorevmpcontrollerTogglevmpstatus() {
        StoreVmpController bean = storeVmpControllerProvider.getObject();
        bean.toggleVmpStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeVmpController/storeVmpListDtos")
    public ResponseEntity<List<StoreVmpControllerStoreVmpListDtosView>> apiStorevmpcontrollerStorevmplistdtos() {
        StoreVmpController bean = storeVmpControllerProvider.getObject();
        List<VmpDto> legacyItems = bean.getStoreVmpListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreVmpControllerStoreVmpListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreVmpControllerStoreVmpListDtosView(String code, String descreption, String dosageFormName, Boolean inactive, String name, String vtmName) {}

    private static StoreVmpControllerStoreVmpListDtosView toStoreVmpControllerStoreVmpListDtosView(VmpDto source) {
        return source == null ? null : new StoreVmpControllerStoreVmpListDtosView(source.getCode(), source.getDescreption(), source.getDosageFormName(), source.getInactive(), source.getName(), source.getVtmName());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeVmpController/setFilterToActive")
    public ResponseEntity<Void> apiStorevmpcontrollerSetfiltertoactive() {
        StoreVmpController bean = storeVmpControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeVmpController/delete")
    public ResponseEntity<Void> apiStorevmpcontrollerDelete() {
        StoreVmpController bean = storeVmpControllerProvider.getObject();
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeVmpController/setFilterToInactive")
    public ResponseEntity<Void> apiStorevmpcontrollerSetfiltertoinactive() {
        StoreVmpController bean = storeVmpControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeVmpController/edit")
    public ResponseEntity<Void> apiStorevmpcontrollerEdit() {
        StoreVmpController bean = storeVmpControllerProvider.getObject();
        bean.edit();
        return ResponseEntity.noContent().build();
    }
}
