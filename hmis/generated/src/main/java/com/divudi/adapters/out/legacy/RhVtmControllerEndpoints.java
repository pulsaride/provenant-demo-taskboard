package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.VtmController;
import com.divudi.core.data.dto.VtmDto;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.pharmacy.Vtm;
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
public class RhVtmControllerEndpoints {

    private final ObjectProvider<VtmController> vtmControllerProvider;

    public RhVtmControllerEndpoints(ObjectProvider<VtmController> vtmControllerProvider) {
        this.vtmControllerProvider = vtmControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/vtmController/setFilterToInactive")
    public ResponseEntity<Void> apiVtmcontrollerSetfiltertoinactive() {
        VtmController bean = vtmControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vtmController/cleanceVTMs")
    public ResponseEntity<Void> apiVtmcontrollerCleancevtms(@RequestBody String body) {
        VtmController bean = vtmControllerProvider.getObject();
        bean.setBulkText(body);
        bean.cleanceVTMs();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/vtmController/fillVtmAuditEvents")
    public ResponseEntity<Void> apiVtmcontrollerFillvtmauditevents() {
        VtmController bean = vtmControllerProvider.getObject();
        bean.fillVtmAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/vtmController/items")
    public ResponseEntity<List<VtmControllerItemsView>> apiVtmcontrollerItems() {
        VtmController bean = vtmControllerProvider.getObject();
        List<Vtm> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toVtmControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record VtmControllerItemsView(String code, String name) {}

    private static VtmControllerItemsView toVtmControllerItemsView(Vtm source) {
        return source == null ? null : new VtmControllerItemsView(source.getCode(), source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/vtmController/vtmAuditEvents")
    public ResponseEntity<List<VtmControllerVtmAuditEventsView>> apiVtmcontrollerVtmauditevents() {
        VtmController bean = vtmControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getVtmAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toVtmControllerVtmAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record VtmControllerVtmAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static VtmControllerVtmAuditEventsView toVtmControllerVtmAuditEventsView(AuditEvent source) {
        return source == null ? null : new VtmControllerVtmAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/vtmController/toggleVtmStatus")
    public ResponseEntity<Void> apiVtmcontrollerTogglevtmstatus() {
        VtmController bean = vtmControllerProvider.getObject();
        bean.toggleVtmStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/vtmController/setFilterToActive")
    public ResponseEntity<Void> apiVtmcontrollerSetfiltertoactive() {
        VtmController bean = vtmControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/vtmController/bulkText")
    public ResponseEntity<String> apiVtmcontrollerBulktext() {
        VtmController bean = vtmControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBulkText());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/vtmController/navigateToListAllVtms")
    public ResponseEntity<Void> apiVtmcontrollerNavigatetolistallvtms() {
        VtmController bean = vtmControllerProvider.getObject();
        bean.navigateToListAllVtms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/vtmController/setFilterToAll")
    public ResponseEntity<Void> apiVtmcontrollerSetfiltertoall() {
        VtmController bean = vtmControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.VtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/vtmController/pharmacyVtmListDtos")
    public ResponseEntity<List<VtmControllerPharmacyVtmListDtosView>> apiVtmcontrollerPharmacyvtmlistdtos() {
        VtmController bean = vtmControllerProvider.getObject();
        List<VtmDto> legacyItems = bean.getPharmacyVtmListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toVtmControllerPharmacyVtmListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record VtmControllerPharmacyVtmListDtosView(String code, String descreption, Boolean inactive, String instructions, String name) {}

    private static VtmControllerPharmacyVtmListDtosView toVtmControllerPharmacyVtmListDtosView(VtmDto source) {
        return source == null ? null : new VtmControllerPharmacyVtmListDtosView(source.getCode(), source.getDescreption(), source.getInactive(), source.getInstructions(), source.getName());
    }
}
