package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.MedicationAdministrationController;
import com.divudi.domain.core.data.MedicationAdministrationStatus;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.clinical.MedicationAdministrationRecord;
import com.divudi.core.entity.clinical.Prescription;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhMedicationAdministrationControllerEndpoints {

    private final ObjectProvider<MedicationAdministrationController> medicationAdministrationControllerProvider;

    public RhMedicationAdministrationControllerEndpoints(ObjectProvider<MedicationAdministrationController> medicationAdministrationControllerProvider) {
        this.medicationAdministrationControllerProvider = medicationAdministrationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.MedicationAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/medicationAdministrationController/administrationStatuses")
    public ResponseEntity<List<Map<String, String>>> apiMedicationadministrationcontrollerAdministrationstatuses() {
        MedicationAdministrationController bean = medicationAdministrationControllerProvider.getObject();
        var optionSource = bean.getAdministrationStatuses();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getLabel());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.inward.MedicationAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/medicationAdministrationController/administerQty")
    public ResponseEntity<Double> apiMedicationadministrationcontrollerAdministerqty() {
        MedicationAdministrationController bean = medicationAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdministerQty());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.MedicationAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/medicationAdministrationController/administeringCfv")
    public ResponseEntity<MedicationAdministrationControllerAdministeringCfvView> apiMedicationadministrationcontrollerAdministeringcfv() {
        MedicationAdministrationController bean = medicationAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(toMedicationAdministrationControllerAdministeringCfvView(bean.getAdministeringCfv()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record MedicationAdministrationControllerAdministeringCfvView(MedicationAdministrationControllerAdministeringCfvPrescriptionView prescription) {}

    private static MedicationAdministrationControllerAdministeringCfvView toMedicationAdministrationControllerAdministeringCfvView(ClinicalFindingValue source) {
        return source == null ? null : new MedicationAdministrationControllerAdministeringCfvView(source.getPrescription() == null ? null : toMedicationAdministrationControllerAdministeringCfvPrescriptionView(source.getPrescription()));
    }

    public record MedicationAdministrationControllerAdministeringCfvPrescriptionView(String formattedPrescriptionWithoutIndoorOutdoor) {}

    private static MedicationAdministrationControllerAdministeringCfvPrescriptionView toMedicationAdministrationControllerAdministeringCfvPrescriptionView(Prescription source) {
        return source == null ? null : new MedicationAdministrationControllerAdministeringCfvPrescriptionView(source.getFormattedPrescriptionWithoutIndoorOutdoor());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.MedicationAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/medicationAdministrationController/administerComments")
    public ResponseEntity<String> apiMedicationadministrationcontrollerAdministercomments() {
        MedicationAdministrationController bean = medicationAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdministerComments());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.MedicationAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/medicationAdministrationController/retireReason")
    public ResponseEntity<String> apiMedicationadministrationcontrollerRetirereason() {
        MedicationAdministrationController bean = medicationAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRetireReason());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.MedicationAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/medicationAdministrationController/recordToRetire")
    public ResponseEntity<MedicationAdministrationControllerRecordToRetireView> apiMedicationadministrationcontrollerRecordtoretire() {
        MedicationAdministrationController bean = medicationAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(toMedicationAdministrationControllerRecordToRetireView(bean.getRecordToRetire()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record MedicationAdministrationControllerRecordToRetireView(String administeredAt, MedicationAdministrationControllerRecordToRetireItemView item, MedicationAdministrationStatus status) {}

    private static MedicationAdministrationControllerRecordToRetireView toMedicationAdministrationControllerRecordToRetireView(MedicationAdministrationRecord source) {
        return source == null ? null : new MedicationAdministrationControllerRecordToRetireView(source.getAdministeredAt() == null ? "" : String.valueOf(source.getAdministeredAt()), source.getItem() == null ? null : toMedicationAdministrationControllerRecordToRetireItemView(source.getItem()), source.getStatus());
    }

    public record MedicationAdministrationControllerRecordToRetireItemView(String name) {}

    private static MedicationAdministrationControllerRecordToRetireItemView toMedicationAdministrationControllerRecordToRetireItemView(Item source) {
        return source == null ? null : new MedicationAdministrationControllerRecordToRetireItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.MedicationAdministrationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/medicationAdministrationController/administerStatus")
    public ResponseEntity<MedicationAdministrationStatus> apiMedicationadministrationcontrollerAdministerstatus() {
        MedicationAdministrationController bean = medicationAdministrationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdministerStatus());
    }
}
