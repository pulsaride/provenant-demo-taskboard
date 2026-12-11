package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.LabAmpController;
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
public class RhLabAmpControllerEndpoints {

    private final ObjectProvider<LabAmpController> labAmpControllerProvider;

    public RhLabAmpControllerEndpoints(ObjectProvider<LabAmpController> labAmpControllerProvider) {
        this.labAmpControllerProvider = labAmpControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/labAmpController/generateCode")
    public ResponseEntity<Void> apiLabampcontrollerGeneratecode() {
        LabAmpController bean = labAmpControllerProvider.getObject();
        bean.generateCode();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmpController/delete")
    public ResponseEntity<Void> apiLabampcontrollerDelete() {
        LabAmpController bean = labAmpControllerProvider.getObject();
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/labAmpController/labAmpListDtos")
    public ResponseEntity<List<LabAmpControllerLabAmpListDtosView>> apiLabampcontrollerLabamplistdtos() {
        LabAmpController bean = labAmpControllerProvider.getObject();
        List<AmpDto> legacyItems = bean.getLabAmpListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabAmpControllerLabAmpListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabAmpControllerLabAmpListDtosView(Boolean allowFractions, String barcode, String categoryName, String code, Boolean consumptionAllowed, Boolean discountAllowed, String dosageFormName, Boolean inactive, String name, int numberOfDaysToMarkAsShortExpiary, Boolean refundsAllowed, String vmpName) {}

    private static LabAmpControllerLabAmpListDtosView toLabAmpControllerLabAmpListDtosView(AmpDto source) {
        return source == null ? null : new LabAmpControllerLabAmpListDtosView(source.getAllowFractions(), source.getBarcode(), source.getCategoryName(), source.getCode(), source.getConsumptionAllowed(), source.getDiscountAllowed(), source.getDosageFormName(), source.getInactive(), source.getName(), source.getNumberOfDaysToMarkAsShortExpiary(), source.getRefundsAllowed(), source.getVmpName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmpController/setFilterToInactive")
    public ResponseEntity<Void> apiLabampcontrollerSetfiltertoinactive() {
        LabAmpController bean = labAmpControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmpController/edit")
    public ResponseEntity<Void> apiLabampcontrollerEdit() {
        LabAmpController bean = labAmpControllerProvider.getObject();
        bean.edit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmpController/setFilterToActive")
    public ResponseEntity<Void> apiLabampcontrollerSetfiltertoactive() {
        LabAmpController bean = labAmpControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmpController/setFilterToAll")
    public ResponseEntity<Void> apiLabampcontrollerSetfiltertoall() {
        LabAmpController bean = labAmpControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmpController/toggleAmpStatus")
    public ResponseEntity<Void> apiLabampcontrollerToggleampstatus() {
        LabAmpController bean = labAmpControllerProvider.getObject();
        bean.toggleAmpStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmpController/cancel")
    public ResponseEntity<Void> apiLabampcontrollerCancel() {
        LabAmpController bean = labAmpControllerProvider.getObject();
        bean.cancel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmpController/refreshAuditEvents")
    public ResponseEntity<Void> apiLabampcontrollerRefreshauditevents() {
        LabAmpController bean = labAmpControllerProvider.getObject();
        bean.refreshAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labAmpController/ampAuditEvents")
    public ResponseEntity<List<LabAmpControllerAmpAuditEventsView>> apiLabampcontrollerAmpauditevents() {
        LabAmpController bean = labAmpControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getAmpAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabAmpControllerAmpAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabAmpControllerAmpAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, String ipAddress, Long webUserId) {}

    private static LabAmpControllerAmpAuditEventsView toLabAmpControllerAmpAuditEventsView(AuditEvent source) {
        return source == null ? null : new LabAmpControllerAmpAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabAmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labAmpController/prepareAdd")
    public ResponseEntity<Void> apiLabampcontrollerPrepareadd() {
        LabAmpController bean = labAmpControllerProvider.getObject();
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }
}
