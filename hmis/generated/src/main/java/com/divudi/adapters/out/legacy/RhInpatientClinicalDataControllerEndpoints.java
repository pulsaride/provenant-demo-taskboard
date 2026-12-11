package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InpatientClinicalDataController;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.clinical.Prescription;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInpatientClinicalDataControllerEndpoints {

    private final ObjectProvider<InpatientClinicalDataController> inpatientClinicalDataControllerProvider;

    public RhInpatientClinicalDataControllerEndpoints(ObjectProvider<InpatientClinicalDataController> inpatientClinicalDataControllerProvider) {
        this.inpatientClinicalDataControllerProvider = inpatientClinicalDataControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inpatientClinicalDataController/sendDocumentEmail")
    public ResponseEntity<Void> apiInpatientclinicaldatacontrollerSenddocumentemail(@RequestBody String body) {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        bean.setEmailRecipient(body);
        bean.sendDocumentEmail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientClinicalDataController/encounterImages")
    public ResponseEntity<List<InpatientClinicalDataControllerEncounterImagesView>> apiInpatientclinicaldatacontrollerEncounterimages() {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        List<ClinicalFindingValue> legacyItems = bean.getEncounterImages();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInpatientClinicalDataControllerEncounterImagesView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InpatientClinicalDataControllerEncounterImagesView(Long id) {}

    private static InpatientClinicalDataControllerEncounterImagesView toInpatientClinicalDataControllerEncounterImagesView(ClinicalFindingValue source) {
        return source == null ? null : new InpatientClinicalDataControllerEncounterImagesView(source.getId());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientClinicalDataController/encounterPrescreption")
    public ResponseEntity<InpatientClinicalDataControllerEncounterPrescreptionView> apiInpatientclinicaldatacontrollerEncounterprescreption() {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        return ResponseEntity.ok(toInpatientClinicalDataControllerEncounterPrescreptionView(bean.getEncounterPrescreption()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InpatientClinicalDataControllerEncounterPrescreptionView(String lobValue) {}

    private static InpatientClinicalDataControllerEncounterPrescreptionView toInpatientClinicalDataControllerEncounterPrescreptionView(ClinicalFindingValue source) {
        return source == null ? null : new InpatientClinicalDataControllerEncounterPrescreptionView(source.getLobValue());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inpatientClinicalDataController/newClinicalAssessment")
    public ResponseEntity<Void> apiInpatientclinicaldatacontrollerNewclinicalassessment() {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        bean.newClinicalAssessment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientClinicalDataController/diagnosisComments")
    public ResponseEntity<String> apiInpatientclinicaldatacontrollerDiagnosiscomments() {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiagnosisComments());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientClinicalDataController/selectedEncounterCreditCompanyId")
    public ResponseEntity<Long> apiInpatientclinicaldatacontrollerSelectedencountercreditcompanyid() {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedEncounterCreditCompanyId());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientClinicalDataController/newDose")
    public ResponseEntity<Double> apiInpatientclinicaldatacontrollerNewdose() {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewDose());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientClinicalDataController/omissionReason")
    public ResponseEntity<String> apiInpatientclinicaldatacontrollerOmissionreason() {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOmissionReason());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientClinicalDataController/encounters")
    public ResponseEntity<List<InpatientClinicalDataControllerEncountersView>> apiInpatientclinicaldatacontrollerEncounters() {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        List<PatientEncounter> legacyItems = bean.getEncounters();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInpatientClinicalDataControllerEncountersView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InpatientClinicalDataControllerEncountersView(String bmiFormatted, String bp, String comments, String encounterDate) {}

    private static InpatientClinicalDataControllerEncountersView toInpatientClinicalDataControllerEncountersView(PatientEncounter source) {
        return source == null ? null : new InpatientClinicalDataControllerEncountersView(source.getBmiFormatted(), source.getBp(), source.getComments(), source.getEncounterDate() == null ? "" : String.valueOf(source.getEncounterDate()));
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientClinicalDataController/emailRecipient")
    public ResponseEntity<String> apiInpatientclinicaldatacontrollerEmailrecipient() {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEmailRecipient());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientClinicalDataController/selectedWardMedicineToOmit")
    public ResponseEntity<InpatientClinicalDataControllerSelectedWardMedicineToOmitView> apiInpatientclinicaldatacontrollerSelectedwardmedicinetoomit() {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        return ResponseEntity.ok(toInpatientClinicalDataControllerSelectedWardMedicineToOmitView(bean.getSelectedWardMedicineToOmit()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InpatientClinicalDataControllerSelectedWardMedicineToOmitView(InpatientClinicalDataControllerSelectedWardMedicineToOmitPrescriptionView prescription) {}

    private static InpatientClinicalDataControllerSelectedWardMedicineToOmitView toInpatientClinicalDataControllerSelectedWardMedicineToOmitView(ClinicalFindingValue source) {
        return source == null ? null : new InpatientClinicalDataControllerSelectedWardMedicineToOmitView(source.getPrescription() == null ? null : toInpatientClinicalDataControllerSelectedWardMedicineToOmitPrescriptionView(source.getPrescription()));
    }

    public record InpatientClinicalDataControllerSelectedWardMedicineToOmitPrescriptionView(String formattedPrescription) {}

    private static InpatientClinicalDataControllerSelectedWardMedicineToOmitPrescriptionView toInpatientClinicalDataControllerSelectedWardMedicineToOmitPrescriptionView(Prescription source) {
        return source == null ? null : new InpatientClinicalDataControllerSelectedWardMedicineToOmitPrescriptionView(source.getFormattedPrescription());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inpatientClinicalDataController/clinicalAssessments")
    public ResponseEntity<List<InpatientClinicalDataControllerClinicalAssessmentsView>> apiInpatientclinicaldatacontrollerClinicalassessments() {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        List<PatientEncounter> legacyItems = bean.getClinicalAssessments();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toInpatientClinicalDataControllerClinicalAssessmentsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record InpatientClinicalDataControllerClinicalAssessmentsView(String bp, String comments, InpatientClinicalDataControllerClinicalAssessmentsDepartmentView department, String encounterDateTime, Long pr, Double saturation, Double temperature) {}

    private static InpatientClinicalDataControllerClinicalAssessmentsView toInpatientClinicalDataControllerClinicalAssessmentsView(PatientEncounter source) {
        return source == null ? null : new InpatientClinicalDataControllerClinicalAssessmentsView(source.getBp(), source.getComments(), source.getDepartment() == null ? null : toInpatientClinicalDataControllerClinicalAssessmentsDepartmentView(source.getDepartment()), source.getEncounterDateTime() == null ? "" : String.valueOf(source.getEncounterDateTime()), source.getPr(), source.getSaturation(), source.getTemperature());
    }

    public record InpatientClinicalDataControllerClinicalAssessmentsDepartmentView(String name) {}

    private static InpatientClinicalDataControllerClinicalAssessmentsDepartmentView toInpatientClinicalDataControllerClinicalAssessmentsDepartmentView(Department source) {
        return source == null ? null : new InpatientClinicalDataControllerClinicalAssessmentsDepartmentView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InpatientClinicalDataController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inpatientClinicalDataController/removeEncounterImage")
    public ResponseEntity<Void> apiInpatientclinicaldatacontrollerRemoveencounterimage() {
        InpatientClinicalDataController bean = inpatientClinicalDataControllerProvider.getObject();
        bean.removeEncounterImage();
        return ResponseEntity.noContent().build();
    }
}
