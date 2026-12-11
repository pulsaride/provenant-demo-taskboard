package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.LabVmpController;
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
public class RhLabVmpControllerEndpoints {

    private final ObjectProvider<LabVmpController> labVmpControllerProvider;

    public RhLabVmpControllerEndpoints(ObjectProvider<LabVmpController> labVmpControllerProvider) {
        this.labVmpControllerProvider = labVmpControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/labVmpController/prepareAdd")
    public ResponseEntity<Void> apiLabvmpcontrollerPrepareadd() {
        LabVmpController bean = labVmpControllerProvider.getObject();
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/labVmpController/delete")
    public ResponseEntity<Void> apiLabvmpcontrollerDelete() {
        LabVmpController bean = labVmpControllerProvider.getObject();
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/labVmpController/cancel")
    public ResponseEntity<Void> apiLabvmpcontrollerCancel() {
        LabVmpController bean = labVmpControllerProvider.getObject();
        bean.cancel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/labVmpController/fillVmpAuditEvents")
    public ResponseEntity<Void> apiLabvmpcontrollerFillvmpauditevents() {
        LabVmpController bean = labVmpControllerProvider.getObject();
        bean.fillVmpAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/labVmpController/edit")
    public ResponseEntity<Void> apiLabvmpcontrollerEdit() {
        LabVmpController bean = labVmpControllerProvider.getObject();
        bean.edit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/labVmpController/setFilterToActive")
    public ResponseEntity<Void> apiLabvmpcontrollerSetfiltertoactive() {
        LabVmpController bean = labVmpControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/labVmpController/setFilterToInactive")
    public ResponseEntity<Void> apiLabvmpcontrollerSetfiltertoinactive() {
        LabVmpController bean = labVmpControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/labVmpController/vmpAuditEvents")
    public ResponseEntity<List<LabVmpControllerVmpAuditEventsView>> apiLabvmpcontrollerVmpauditevents() {
        LabVmpController bean = labVmpControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getVmpAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabVmpControllerVmpAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabVmpControllerVmpAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static LabVmpControllerVmpAuditEventsView toLabVmpControllerVmpAuditEventsView(AuditEvent source) {
        return source == null ? null : new LabVmpControllerVmpAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/labVmpController/labVmpListDtos")
    public ResponseEntity<List<LabVmpControllerLabVmpListDtosView>> apiLabvmpcontrollerLabvmplistdtos() {
        LabVmpController bean = labVmpControllerProvider.getObject();
        List<VmpDto> legacyItems = bean.getLabVmpListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLabVmpControllerLabVmpListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LabVmpControllerLabVmpListDtosView(String code, String descreption, String dosageFormName, Boolean inactive, String name, String vtmName) {}

    private static LabVmpControllerLabVmpListDtosView toLabVmpControllerLabVmpListDtosView(VmpDto source) {
        return source == null ? null : new LabVmpControllerLabVmpListDtosView(source.getCode(), source.getDescreption(), source.getDosageFormName(), source.getInactive(), source.getName(), source.getVtmName());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/labVmpController/toggleVmpStatus")
    public ResponseEntity<Void> apiLabvmpcontrollerTogglevmpstatus() {
        LabVmpController bean = labVmpControllerProvider.getObject();
        bean.toggleVmpStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.lab.LabVmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/labVmpController/setFilterToAll")
    public ResponseEntity<Void> apiLabvmpcontrollerSetfiltertoall() {
        LabVmpController bean = labVmpControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }
}
