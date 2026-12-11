package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.PatientEncounterController;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPatientEncounterControllerEndpoints {

    private final ObjectProvider<PatientEncounterController> patientEncounterControllerProvider;

    public RhPatientEncounterControllerEndpoints(ObjectProvider<PatientEncounterController> patientEncounterControllerProvider) {
        this.patientEncounterControllerProvider = patientEncounterControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientEncounterController/removeEncounterImage")
    public ResponseEntity<Void> apiPatientencountercontrollerRemoveencounterimage() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        bean.removeEncounterImage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/chartString")
    public ResponseEntity<String> apiPatientencountercontrollerChartstring() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getChartString());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/patientProcedures")
    public ResponseEntity<List<PatientEncounterControllerPatientProceduresView>> apiPatientencountercontrollerPatientprocedures() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        List<ClinicalFindingValue> legacyItems = bean.getPatientProcedures();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientEncounterControllerPatientProceduresView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientEncounterControllerPatientProceduresView(PatientEncounterControllerPatientProceduresItemValueView itemValue, String stringValue) {}

    private static PatientEncounterControllerPatientProceduresView toPatientEncounterControllerPatientProceduresView(ClinicalFindingValue source) {
        return source == null ? null : new PatientEncounterControllerPatientProceduresView(source.getItemValue() == null ? null : toPatientEncounterControllerPatientProceduresItemValueView(source.getItemValue()), source.getStringValue());
    }

    public record PatientEncounterControllerPatientProceduresItemValueView(String name) {}

    private static PatientEncounterControllerPatientProceduresItemValueView toPatientEncounterControllerPatientProceduresItemValueView(Item source) {
        return source == null ? null : new PatientEncounterControllerPatientProceduresItemValueView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/prescriptionWarningMessage")
    public ResponseEntity<String> apiPatientencountercontrollerPrescriptionwarningmessage() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPrescriptionWarningMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientEncounterController/generatePatientJourneyTimeline")
    public ResponseEntity<Void> apiPatientencountercontrollerGeneratepatientjourneytimeline() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        bean.generatePatientJourneyTimeline();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/channelBills")
    public ResponseEntity<List<PatientEncounterControllerChannelBillsView>> apiPatientencountercontrollerChannelbills() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        List<Bill> legacyItems = bean.getChannelBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientEncounterControllerChannelBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientEncounterControllerChannelBillsView(String billDate, Long id, double netTotal) {}

    private static PatientEncounterControllerChannelBillsView toPatientEncounterControllerChannelBillsView(Bill source) {
        return source == null ? null : new PatientEncounterControllerChannelBillsView(source.getBillDate() == null ? "" : String.valueOf(source.getBillDate()), source.getId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/diagnosisComments")
    public ResponseEntity<String> apiPatientencountercontrollerDiagnosiscomments() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiagnosisComments());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/encounterPrescreption")
    public ResponseEntity<PatientEncounterControllerEncounterPrescreptionView> apiPatientencountercontrollerEncounterprescreption() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        return ResponseEntity.ok(toPatientEncounterControllerEncounterPrescreptionView(bean.getEncounterPrescreption()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientEncounterControllerEncounterPrescreptionView(String lobValue) {}

    private static PatientEncounterControllerEncounterPrescreptionView toPatientEncounterControllerEncounterPrescreptionView(ClinicalFindingValue source) {
        return source == null ? null : new PatientEncounterControllerEncounterPrescreptionView(source.getLobValue());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientEncounterController/navigateToListInstitutionEncounters")
    public ResponseEntity<Void> apiPatientencountercontrollerNavigatetolistinstitutionencounters() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        bean.navigateToListInstitutionEncounters();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/pharmacyDepartments")
    public ResponseEntity<List<Map<String, String>>> apiPatientencountercontrollerPharmacydepartments() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        var optionSource = bean.getPharmacyDepartments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/medicalCertificateToDate")
    public ResponseEntity<Date> apiPatientencountercontrollerMedicalcertificatetodate() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMedicalCertificateToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/toDate")
    public ResponseEntity<Date> apiPatientencountercontrollerTodate() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/medicalCertificateFromDate")
    public ResponseEntity<Date> apiPatientencountercontrollerMedicalcertificatefromdate() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMedicalCertificateFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/fromDate")
    public ResponseEntity<Date> apiPatientencountercontrollerFromdate() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/opdBills")
    public ResponseEntity<List<PatientEncounterControllerOpdBillsView>> apiPatientencountercontrollerOpdbills() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        List<Bill> legacyItems = bean.getOpdBills();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientEncounterControllerOpdBillsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientEncounterControllerOpdBillsView(String billDate, String billTime, String deptId, Long id, double netTotal) {}

    private static PatientEncounterControllerOpdBillsView toPatientEncounterControllerOpdBillsView(Bill source) {
        return source == null ? null : new PatientEncounterControllerOpdBillsView(source.getBillDate() == null ? "" : String.valueOf(source.getBillDate()), source.getBillTime() == null ? "" : String.valueOf(source.getBillTime()), source.getDeptId(), source.getId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.clinical.PatientEncounterController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientEncounterController/encounterImages")
    public ResponseEntity<List<PatientEncounterControllerEncounterImagesView>> apiPatientencountercontrollerEncounterimages() {
        PatientEncounterController bean = patientEncounterControllerProvider.getObject();
        List<ClinicalFindingValue> legacyItems = bean.getEncounterImages();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientEncounterControllerEncounterImagesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientEncounterControllerEncounterImagesView(Long id) {}

    private static PatientEncounterControllerEncounterImagesView toPatientEncounterControllerEncounterImagesView(ClinicalFindingValue source) {
        return source == null ? null : new PatientEncounterControllerEncounterImagesView(source.getId());
    }
}
