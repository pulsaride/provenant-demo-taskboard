package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.VmpController;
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
public class RhVmpControllerEndpoints {

    private final ObjectProvider<VmpController> vmpControllerProvider;

    public RhVmpControllerEndpoints(ObjectProvider<VmpController> vmpControllerProvider) {
        this.vmpControllerProvider = vmpControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/vmpController/vmpAuditEvents")
    public ResponseEntity<List<VmpControllerVmpAuditEventsView>> apiVmpcontrollerVmpauditevents() {
        VmpController bean = vmpControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getVmpAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toVmpControllerVmpAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record VmpControllerVmpAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static VmpControllerVmpAuditEventsView toVmpControllerVmpAuditEventsView(AuditEvent source) {
        return source == null ? null : new VmpControllerVmpAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vmpController/navigateToListAllVmps")
    public ResponseEntity<Void> apiVmpcontrollerNavigatetolistallvmps() {
        VmpController bean = vmpControllerProvider.getObject();
        bean.navigateToListAllVmps();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/vmpController/fillVmpAuditEvents")
    public ResponseEntity<Void> apiVmpcontrollerFillvmpauditevents() {
        VmpController bean = vmpControllerProvider.getObject();
        bean.fillVmpAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/vmpController/pharmacyVmpListDtos")
    public ResponseEntity<List<VmpControllerPharmacyVmpListDtosView>> apiVmpcontrollerPharmacyvmplistdtos() {
        VmpController bean = vmpControllerProvider.getObject();
        List<VmpDto> legacyItems = bean.getPharmacyVmpListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toVmpControllerPharmacyVmpListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record VmpControllerPharmacyVmpListDtosView(String code, String descreption, String dosageFormName, Boolean inactive, String name, String vtmName) {}

    private static VmpControllerPharmacyVmpListDtosView toVmpControllerPharmacyVmpListDtosView(VmpDto source) {
        return source == null ? null : new VmpControllerPharmacyVmpListDtosView(source.getCode(), source.getDescreption(), source.getDosageFormName(), source.getInactive(), source.getName(), source.getVtmName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vmpController/setFilterToAll")
    public ResponseEntity<Void> apiVmpcontrollerSetfiltertoall() {
        VmpController bean = vmpControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vmpController/cleanceVMPs")
    public ResponseEntity<Void> apiVmpcontrollerCleancevmps(@RequestBody String body) {
        VmpController bean = vmpControllerProvider.getObject();
        bean.setBulkText(body);
        bean.cleanceVMPs();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/vmpController/bulkText")
    public ResponseEntity<String> apiVmpcontrollerBulktext() {
        VmpController bean = vmpControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBulkText());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vmpController/toggleVmpStatus")
    public ResponseEntity<Void> apiVmpcontrollerTogglevmpstatus() {
        VmpController bean = vmpControllerProvider.getObject();
        bean.toggleVmpStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vmpController/setFilterToInactive")
    public ResponseEntity<Void> apiVmpcontrollerSetfiltertoinactive() {
        VmpController bean = vmpControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vmpController/prepareAdd")
    public ResponseEntity<Void> apiVmpcontrollerPrepareadd() {
        VmpController bean = vmpControllerProvider.getObject();
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vmpController/setFilterToActive")
    public ResponseEntity<Void> apiVmpcontrollerSetfiltertoactive() {
        VmpController bean = vmpControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vmpController/edit")
    public ResponseEntity<Void> apiVmpcontrollerEdit() {
        VmpController bean = vmpControllerProvider.getObject();
        bean.edit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vmpController/delete")
    public ResponseEntity<Void> apiVmpcontrollerDelete() {
        VmpController bean = vmpControllerProvider.getObject();
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VmpController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vmpController/cancel")
    public ResponseEntity<Void> apiVmpcontrollerCancel() {
        VmpController bean = vmpControllerProvider.getObject();
        bean.cancel();
        return ResponseEntity.noContent().build();
    }
}
