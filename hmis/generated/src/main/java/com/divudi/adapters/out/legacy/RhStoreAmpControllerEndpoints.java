package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreAmpController;
import com.divudi.core.data.dto.AmpDto;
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
public class RhStoreAmpControllerEndpoints {

    private final ObjectProvider<StoreAmpController> storeAmpControllerProvider;

    public RhStoreAmpControllerEndpoints(ObjectProvider<StoreAmpController> storeAmpControllerProvider) {
        this.storeAmpControllerProvider = storeAmpControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeAmpController/createStoreItemsWithRetierd")
    public ResponseEntity<Void> apiStoreampcontrollerCreatestoreitemswithretierd() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        bean.createStoreItemsWithRetierd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmpController/edit")
    public ResponseEntity<Void> apiStoreampcontrollerEdit() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        bean.edit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmpController/cancel")
    public ResponseEntity<Void> apiStoreampcontrollerCancel() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        bean.cancel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmpController/delete")
    public ResponseEntity<Void> apiStoreampcontrollerDelete() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeAmpController/generateCode")
    public ResponseEntity<Void> apiStoreampcontrollerGeneratecode() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        bean.generateCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeAmpController/storeAmpListDtos")
    public ResponseEntity<List<StoreAmpControllerStoreAmpListDtosView>> apiStoreampcontrollerStoreamplistdtos() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        List<AmpDto> legacyItems = bean.getStoreAmpListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreAmpControllerStoreAmpListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreAmpControllerStoreAmpListDtosView(Boolean allowFractions, String barcode, String categoryName, String code, Boolean consumptionAllowed, Boolean discountAllowed, String dosageFormName, Boolean inactive, String name, int numberOfDaysToMarkAsShortExpiary, Boolean refundsAllowed, String vmpName) {}

    private static StoreAmpControllerStoreAmpListDtosView toStoreAmpControllerStoreAmpListDtosView(AmpDto source) {
        return source == null ? null : new StoreAmpControllerStoreAmpListDtosView(source.getAllowFractions(), source.getBarcode(), source.getCategoryName(), source.getCode(), source.getConsumptionAllowed(), source.getDiscountAllowed(), source.getDosageFormName(), source.getInactive(), source.getName(), source.getNumberOfDaysToMarkAsShortExpiary(), source.getRefundsAllowed(), source.getVmpName());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmpController/prepareAdd")
    public ResponseEntity<Void> apiStoreampcontrollerPrepareadd() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmpController/toggleAmpStatus")
    public ResponseEntity<Void> apiStoreampcontrollerToggleampstatus() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        bean.toggleAmpStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/storeAmpController/ampAuditEvents")
    public ResponseEntity<List<StoreAmpControllerAmpAuditEventsView>> apiStoreampcontrollerAmpauditevents() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getAmpAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreAmpControllerAmpAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreAmpControllerAmpAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, String ipAddress, Long webUserId) {}

    private static StoreAmpControllerAmpAuditEventsView toStoreAmpControllerAmpAuditEventsView(AuditEvent source) {
        return source == null ? null : new StoreAmpControllerAmpAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmpController/setFilterToActive")
    public ResponseEntity<Void> apiStoreampcontrollerSetfiltertoactive() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmpController/setFilterToInactive")
    public ResponseEntity<Void> apiStoreampcontrollerSetfiltertoinactive() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmpController/setFilterToAll")
    public ResponseEntity<Void> apiStoreampcontrollerSetfiltertoall() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeAmpController/refreshAuditEvents")
    public ResponseEntity<Void> apiStoreampcontrollerRefreshauditevents() {
        StoreAmpController bean = storeAmpControllerProvider.getObject();
        bean.refreshAuditEvents();
        return ResponseEntity.noContent().build();
    }
}
