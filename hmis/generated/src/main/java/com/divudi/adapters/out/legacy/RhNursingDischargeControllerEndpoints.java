package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.NursingDischargeController;
import com.divudi.core.data.dto.PendingLabInvestigationDTO;
import com.divudi.core.data.dto.PendingPharmacyItemDTO;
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
public class RhNursingDischargeControllerEndpoints {

    private final ObjectProvider<NursingDischargeController> nursingDischargeControllerProvider;

    public RhNursingDischargeControllerEndpoints(ObjectProvider<NursingDischargeController> nursingDischargeControllerProvider) {
        this.nursingDischargeControllerProvider = nursingDischargeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.NursingDischargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/nursingDischargeController/loadPendingLabInvestigations")
    public ResponseEntity<Void> apiNursingdischargecontrollerLoadpendinglabinvestigations(@RequestBody NursingDischargeControllerLoadPendingLabInvestigationsRequest body) {
        NursingDischargeController bean = nursingDischargeControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { var h0 = bean.getCurrentEncounter(); Object leaf = h0 == null ? null : h0.getNursingDischarged(); controlDisabled0 = Boolean.TRUE.equals(leaf); }
        if (!controlDisabled0) { bean.getCurrentEncounter().setNursingDischargeNotes(body.currentEncounterNursingDischargeNotes()); }
        bean.loadPendingLabInvestigations();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record NursingDischargeControllerLoadPendingLabInvestigationsRequest(String currentEncounterNursingDischargeNotes) {}

    // delegates to the retained backing bean com.divudi.bean.inward.NursingDischargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/nursingDischargeController/cancelNursingDischarge")
    public ResponseEntity<Void> apiNursingdischargecontrollerCancelnursingdischarge(@RequestBody NursingDischargeControllerCancelNursingDischargeRequest body) {
        NursingDischargeController bean = nursingDischargeControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { var h0 = bean.getCurrentEncounter(); Object leaf = h0 == null ? null : h0.getNursingDischarged(); controlDisabled0 = Boolean.TRUE.equals(leaf); }
        if (!controlDisabled0) { bean.getCurrentEncounter().setNursingDischargeNotes(body.currentEncounterNursingDischargeNotes()); }
        bean.cancelNursingDischarge();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record NursingDischargeControllerCancelNursingDischargeRequest(String currentEncounterNursingDischargeNotes) {}

    // delegates to the retained backing bean com.divudi.bean.inward.NursingDischargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/nursingDischargeController/confirmNursingDischarge")
    public ResponseEntity<Void> apiNursingdischargecontrollerConfirmnursingdischarge(@RequestBody NursingDischargeControllerConfirmNursingDischargeRequest body) {
        NursingDischargeController bean = nursingDischargeControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { var h0 = bean.getCurrentEncounter(); Object leaf = h0 == null ? null : h0.getNursingDischarged(); controlDisabled0 = Boolean.TRUE.equals(leaf); }
        if (!controlDisabled0) { bean.getCurrentEncounter().setNursingDischargeNotes(body.currentEncounterNursingDischargeNotes()); }
        bean.confirmNursingDischarge();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record NursingDischargeControllerConfirmNursingDischargeRequest(String currentEncounterNursingDischargeNotes) {}

    // delegates to the retained backing bean com.divudi.bean.inward.NursingDischargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/nursingDischargeController/pendingPharmacyItems")
    public ResponseEntity<List<NursingDischargeControllerPendingPharmacyItemsView>> apiNursingdischargecontrollerPendingpharmacyitems() {
        NursingDischargeController bean = nursingDischargeControllerProvider.getObject();
        List<PendingPharmacyItemDTO> legacyItems = bean.getPendingPharmacyItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toNursingDischargeControllerPendingPharmacyItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record NursingDischargeControllerPendingPharmacyItemsView(String billDate, String billNumber, String pendingTypeLabel, String requestedBy, String requestedTo) {}

    private static NursingDischargeControllerPendingPharmacyItemsView toNursingDischargeControllerPendingPharmacyItemsView(PendingPharmacyItemDTO source) {
        return source == null ? null : new NursingDischargeControllerPendingPharmacyItemsView(source.getBillDate() == null ? "" : String.valueOf(source.getBillDate()), source.getBillNumber(), source.getPendingTypeLabel(), source.getRequestedBy(), source.getRequestedTo());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.NursingDischargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/nursingDischargeController/cancelPhysicalDischarge")
    public ResponseEntity<Void> apiNursingdischargecontrollerCancelphysicaldischarge() {
        NursingDischargeController bean = nursingDischargeControllerProvider.getObject();
        bean.cancelPhysicalDischarge();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.NursingDischargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/nursingDischargeController/loadPendingPharmacyItems")
    public ResponseEntity<Void> apiNursingdischargecontrollerLoadpendingpharmacyitems(@RequestBody NursingDischargeControllerLoadPendingPharmacyItemsRequest body) {
        NursingDischargeController bean = nursingDischargeControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { var h0 = bean.getCurrentEncounter(); Object leaf = h0 == null ? null : h0.getNursingDischarged(); controlDisabled0 = Boolean.TRUE.equals(leaf); }
        if (!controlDisabled0) { bean.getCurrentEncounter().setNursingDischargeNotes(body.currentEncounterNursingDischargeNotes()); }
        bean.loadPendingPharmacyItems();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record NursingDischargeControllerLoadPendingPharmacyItemsRequest(String currentEncounterNursingDischargeNotes) {}

    // delegates to the retained backing bean com.divudi.bean.inward.NursingDischargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/nursingDischargeController/pendingLabInvestigations")
    public ResponseEntity<List<NursingDischargeControllerPendingLabInvestigationsView>> apiNursingdischargecontrollerPendinglabinvestigations() {
        NursingDischargeController bean = nursingDischargeControllerProvider.getObject();
        List<PendingLabInvestigationDTO> legacyItems = bean.getPendingLabInvestigations();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toNursingDischargeControllerPendingLabInvestigationsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record NursingDischargeControllerPendingLabInvestigationsView(String investigationName, String orderedAt, String statusLabel) {}

    private static NursingDischargeControllerPendingLabInvestigationsView toNursingDischargeControllerPendingLabInvestigationsView(PendingLabInvestigationDTO source) {
        return source == null ? null : new NursingDischargeControllerPendingLabInvestigationsView(source.getInvestigationName(), source.getOrderedAt() == null ? "" : String.valueOf(source.getOrderedAt()), source.getStatusLabel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.NursingDischargeController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/nursingDischargeController/confirmPhysicalDischarge")
    public ResponseEntity<Void> apiNursingdischargecontrollerConfirmphysicaldischarge() {
        NursingDischargeController bean = nursingDischargeControllerProvider.getObject();
        bean.confirmPhysicalDischarge();
        return ResponseEntity.noContent().build();
    }
}
