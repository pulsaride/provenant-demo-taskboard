package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.AtmController;
import com.divudi.core.data.dto.AtmDto;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Atm;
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
public class RhAtmControllerEndpoints {

    private final ObjectProvider<AtmController> atmControllerProvider;

    public RhAtmControllerEndpoints(ObjectProvider<AtmController> atmControllerProvider) {
        this.atmControllerProvider = atmControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/atmController/setFilterToAll")
    public ResponseEntity<Void> apiAtmcontrollerSetfiltertoall() {
        AtmController bean = atmControllerProvider.getObject();
        bean.setFilterToAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/atmController/setFilterToActive")
    public ResponseEntity<Void> apiAtmcontrollerSetfiltertoactive() {
        AtmController bean = atmControllerProvider.getObject();
        bean.setFilterToActive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/atmController/navigateToListAllAtms")
    public ResponseEntity<Void> apiAtmcontrollerNavigatetolistallatms() {
        AtmController bean = atmControllerProvider.getObject();
        bean.navigateToListAllAtms();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/atmController/fillAtmAuditEvents")
    public ResponseEntity<Void> apiAtmcontrollerFillatmauditevents() {
        AtmController bean = atmControllerProvider.getObject();
        bean.fillAtmAuditEvents();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/atmController/pharmacyAtmListDtos")
    public ResponseEntity<List<AtmControllerPharmacyAtmListDtosView>> apiAtmcontrollerPharmacyatmlistdtos() {
        AtmController bean = atmControllerProvider.getObject();
        List<AtmDto> legacyItems = bean.getPharmacyAtmListDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAtmControllerPharmacyAtmListDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AtmControllerPharmacyAtmListDtosView(String code, String descreption, Boolean inactive, String name, String vtmName) {}

    private static AtmControllerPharmacyAtmListDtosView toAtmControllerPharmacyAtmListDtosView(AtmDto source) {
        return source == null ? null : new AtmControllerPharmacyAtmListDtosView(source.getCode(), source.getDescreption(), source.getInactive(), source.getName(), source.getVtmName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AtmController (one Spring-managed instance per call)
    @GetMapping("/api/atmController/items")
    public ResponseEntity<List<AtmControllerItemsView>> apiAtmcontrollerItems() {
        AtmController bean = atmControllerProvider.getObject();
        List<Atm> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAtmControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AtmControllerItemsView(String name, AtmControllerItemsVtmView vtm) {}

    private static AtmControllerItemsView toAtmControllerItemsView(Atm source) {
        return source == null ? null : new AtmControllerItemsView(source.getName(), source.getVtm() == null ? null : toAtmControllerItemsVtmView(source.getVtm()));
    }

    public record AtmControllerItemsVtmView(String name) {}

    private static AtmControllerItemsVtmView toAtmControllerItemsVtmView(Item source) {
        return source == null ? null : new AtmControllerItemsVtmView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/atmController/setFilterToInactive")
    public ResponseEntity<Void> apiAtmcontrollerSetfiltertoinactive() {
        AtmController bean = atmControllerProvider.getObject();
        bean.setFilterToInactive();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/atmController/atmAuditEvents")
    public ResponseEntity<List<AtmControllerAtmAuditEventsView>> apiAtmcontrollerAtmauditevents() {
        AtmController bean = atmControllerProvider.getObject();
        List<AuditEvent> legacyItems = bean.getAtmAuditEvents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAtmControllerAtmAuditEventsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AtmControllerAtmAuditEventsView(String difference, String eventDataTime, String eventStatus, String eventTrigger, Long id, String ipAddress, Long webUserId) {}

    private static AtmControllerAtmAuditEventsView toAtmControllerAtmAuditEventsView(AuditEvent source) {
        return source == null ? null : new AtmControllerAtmAuditEventsView(source.getDifference(), source.getEventDataTime() == null ? "" : String.valueOf(source.getEventDataTime()), source.getEventStatus(), source.getEventTrigger(), source.getId(), source.getIpAddress(), source.getWebUserId());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.AtmController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/atmController/toggleAtmStatus")
    public ResponseEntity<Void> apiAtmcontrollerToggleatmstatus() {
        AtmController bean = atmControllerProvider.getObject();
        bean.toggleAtmStatus();
        return ResponseEntity.noContent().build();
    }
}
