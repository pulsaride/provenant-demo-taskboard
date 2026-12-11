package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.PastPatientEncounterController;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.clinical.Prescription;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhPastPatientEncounterControllerEndpoints {

    private final ObjectProvider<PastPatientEncounterController> pastPatientEncounterControllerProvider;
    private final ApplicationGates gates;

    public RhPastPatientEncounterControllerEndpoints(ObjectProvider<PastPatientEncounterController> pastPatientEncounterControllerProvider, ApplicationGates gates) {
        this.pastPatientEncounterControllerProvider = pastPatientEncounterControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PastPatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pastPatientEncounterController/encounterProcedures")
    public ResponseEntity<List<PastPatientEncounterControllerEncounterProceduresView>> apiPastpatientencountercontrollerEncounterprocedures() {
        PastPatientEncounterController bean = pastPatientEncounterControllerProvider.getObject();
        List<ClinicalFindingValue> legacyItems = bean.getEncounterProcedures();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPastPatientEncounterControllerEncounterProceduresView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PastPatientEncounterControllerEncounterProceduresView(PastPatientEncounterControllerEncounterProceduresItemValueView itemValue, String lobValue) {}

    private static PastPatientEncounterControllerEncounterProceduresView toPastPatientEncounterControllerEncounterProceduresView(ClinicalFindingValue source) {
        return source == null ? null : new PastPatientEncounterControllerEncounterProceduresView(source.getItemValue() == null ? null : toPastPatientEncounterControllerEncounterProceduresItemValueView(source.getItemValue()), source.getLobValue());
    }

    public record PastPatientEncounterControllerEncounterProceduresItemValueView(String name) {}

    private static PastPatientEncounterControllerEncounterProceduresItemValueView toPastPatientEncounterControllerEncounterProceduresItemValueView(Item source) {
        return source == null ? null : new PastPatientEncounterControllerEncounterProceduresItemValueView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PastPatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pastPatientEncounterController/current")
    public ResponseEntity<PastPatientEncounterControllerCurrentView> apiPastpatientencountercontrollerCurrent() {
        PastPatientEncounterController bean = pastPatientEncounterControllerProvider.getObject();
        return ResponseEntity.ok(toPastPatientEncounterControllerCurrentView(bean.getCurrent(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PastPatientEncounterControllerCurrentView(@JsonInclude(JsonInclude.Include.NON_NULL) Double bmi, @JsonInclude(JsonInclude.Include.NON_NULL) String comments, Long dbp, @JsonInclude(JsonInclude.Include.NON_NULL) Double height, @JsonInclude(JsonInclude.Include.NON_NULL) Integer pfr, @JsonInclude(JsonInclude.Include.NON_NULL) Long pr, @JsonInclude(JsonInclude.Include.NON_NULL) Integer respiratoryRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double saturation, @JsonInclude(JsonInclude.Include.NON_NULL) Long sbp, @JsonInclude(JsonInclude.Include.NON_NULL) Double weight) {}

    private static PastPatientEncounterControllerCurrentView toPastPatientEncounterControllerCurrentView(PatientEncounter source, ApplicationGates gates) {
        return source == null ? null : new PastPatientEncounterControllerCurrentView(gates.g65() ? (source.getBmi()) : null, gates.g65() ? (source.getComments()) : null, source.getDbp(), gates.g65() ? (source.getHeight()) : null, gates.g65() ? (source.getPfr()) : null, gates.g65() ? (source.getPr()) : null, gates.g65() ? (source.getRespiratoryRate()) : null, gates.g65() ? (source.getSaturation()) : null, gates.g65() ? (source.getSbp()) : null, gates.g65() ? (source.getWeight()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PastPatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pastPatientEncounterController/encounterPlanOfActions")
    public ResponseEntity<List<PastPatientEncounterControllerEncounterPlanOfActionsView>> apiPastpatientencountercontrollerEncounterplanofactions() {
        PastPatientEncounterController bean = pastPatientEncounterControllerProvider.getObject();
        List<ClinicalFindingValue> legacyItems = bean.getEncounterPlanOfActions();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPastPatientEncounterControllerEncounterPlanOfActionsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PastPatientEncounterControllerEncounterPlanOfActionsView(PastPatientEncounterControllerEncounterPlanOfActionsItemValueView itemValue, String lobValue) {}

    private static PastPatientEncounterControllerEncounterPlanOfActionsView toPastPatientEncounterControllerEncounterPlanOfActionsView(ClinicalFindingValue source) {
        return source == null ? null : new PastPatientEncounterControllerEncounterPlanOfActionsView(source.getItemValue() == null ? null : toPastPatientEncounterControllerEncounterPlanOfActionsItemValueView(source.getItemValue()), source.getLobValue());
    }

    public record PastPatientEncounterControllerEncounterPlanOfActionsItemValueView(String name) {}

    private static PastPatientEncounterControllerEncounterPlanOfActionsItemValueView toPastPatientEncounterControllerEncounterPlanOfActionsItemValueView(Item source) {
        return source == null ? null : new PastPatientEncounterControllerEncounterPlanOfActionsItemValueView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PastPatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pastPatientEncounterController/navigateToViewPastEncounter")
    public ResponseEntity<Void> apiPastpatientencountercontrollerNavigatetoviewpastencounter() {
        PastPatientEncounterController bean = pastPatientEncounterControllerProvider.getObject();
        bean.navigateToViewPastEncounter();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PastPatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pastPatientEncounterController/encounterMedicines")
    public ResponseEntity<List<PastPatientEncounterControllerEncounterMedicinesView>> apiPastpatientencountercontrollerEncountermedicines() {
        PastPatientEncounterController bean = pastPatientEncounterControllerProvider.getObject();
        List<ClinicalFindingValue> legacyItems = bean.getEncounterMedicines();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPastPatientEncounterControllerEncounterMedicinesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PastPatientEncounterControllerEncounterMedicinesView(PastPatientEncounterControllerEncounterMedicinesPrescriptionView prescription) {}

    private static PastPatientEncounterControllerEncounterMedicinesView toPastPatientEncounterControllerEncounterMedicinesView(ClinicalFindingValue source) {
        return source == null ? null : new PastPatientEncounterControllerEncounterMedicinesView(source.getPrescription() == null ? null : toPastPatientEncounterControllerEncounterMedicinesPrescriptionView(source.getPrescription()));
    }

    public record PastPatientEncounterControllerEncounterMedicinesPrescriptionView(String formattedPrescription) {}

    private static PastPatientEncounterControllerEncounterMedicinesPrescriptionView toPastPatientEncounterControllerEncounterMedicinesPrescriptionView(Prescription source) {
        return source == null ? null : new PastPatientEncounterControllerEncounterMedicinesPrescriptionView(source.getFormattedPrescription());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PastPatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pastPatientEncounterController/encounterDiagnoses")
    public ResponseEntity<List<PastPatientEncounterControllerEncounterDiagnosesView>> apiPastpatientencountercontrollerEncounterdiagnoses() {
        PastPatientEncounterController bean = pastPatientEncounterControllerProvider.getObject();
        List<ClinicalFindingValue> legacyItems = bean.getEncounterDiagnoses();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPastPatientEncounterControllerEncounterDiagnosesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PastPatientEncounterControllerEncounterDiagnosesView(PastPatientEncounterControllerEncounterDiagnosesItemValueView itemValue, String lobValue) {}

    private static PastPatientEncounterControllerEncounterDiagnosesView toPastPatientEncounterControllerEncounterDiagnosesView(ClinicalFindingValue source) {
        return source == null ? null : new PastPatientEncounterControllerEncounterDiagnosesView(source.getItemValue() == null ? null : toPastPatientEncounterControllerEncounterDiagnosesItemValueView(source.getItemValue()), source.getLobValue());
    }

    public record PastPatientEncounterControllerEncounterDiagnosesItemValueView(String name) {}

    private static PastPatientEncounterControllerEncounterDiagnosesItemValueView toPastPatientEncounterControllerEncounterDiagnosesItemValueView(Item source) {
        return source == null ? null : new PastPatientEncounterControllerEncounterDiagnosesItemValueView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PastPatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pastPatientEncounterController/encounterInvestigations")
    public ResponseEntity<List<PastPatientEncounterControllerEncounterInvestigationsView>> apiPastpatientencountercontrollerEncounterinvestigations() {
        PastPatientEncounterController bean = pastPatientEncounterControllerProvider.getObject();
        List<ClinicalFindingValue> legacyItems = bean.getEncounterInvestigations();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPastPatientEncounterControllerEncounterInvestigationsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PastPatientEncounterControllerEncounterInvestigationsView(PastPatientEncounterControllerEncounterInvestigationsItemValueView itemValue, String lobValue) {}

    private static PastPatientEncounterControllerEncounterInvestigationsView toPastPatientEncounterControllerEncounterInvestigationsView(ClinicalFindingValue source) {
        return source == null ? null : new PastPatientEncounterControllerEncounterInvestigationsView(source.getItemValue() == null ? null : toPastPatientEncounterControllerEncounterInvestigationsItemValueView(source.getItemValue()), source.getLobValue());
    }

    public record PastPatientEncounterControllerEncounterInvestigationsItemValueView(String name) {}

    private static PastPatientEncounterControllerEncounterInvestigationsItemValueView toPastPatientEncounterControllerEncounterInvestigationsItemValueView(Item source) {
        return source == null ? null : new PastPatientEncounterControllerEncounterInvestigationsItemValueView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PastPatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pastPatientEncounterController/removeEncounterImage")
    public ResponseEntity<Void> apiPastpatientencountercontrollerRemoveencounterimage() {
        PastPatientEncounterController bean = pastPatientEncounterControllerProvider.getObject();
        bean.removeEncounterImage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PastPatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pastPatientEncounterController/encounterImages")
    public ResponseEntity<List<PastPatientEncounterControllerEncounterImagesView>> apiPastpatientencountercontrollerEncounterimages() {
        PastPatientEncounterController bean = pastPatientEncounterControllerProvider.getObject();
        List<ClinicalFindingValue> legacyItems = bean.getEncounterImages();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPastPatientEncounterControllerEncounterImagesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PastPatientEncounterControllerEncounterImagesView(Long id) {}

    private static PastPatientEncounterControllerEncounterImagesView toPastPatientEncounterControllerEncounterImagesView(ClinicalFindingValue source) {
        return source == null ? null : new PastPatientEncounterControllerEncounterImagesView(source.getId());
    }
}
