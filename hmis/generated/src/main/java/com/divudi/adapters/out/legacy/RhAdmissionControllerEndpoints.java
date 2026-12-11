package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.AdmissionController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.dataStructure.YearMonthDay;
import com.divudi.core.data.dto.PendingAppointmentDTO;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.core.entity.Appointment;
import com.divudi.core.entity.Bill;
import java.util.Date;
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
public class RhAdmissionControllerEndpoints {

    private final ObjectProvider<AdmissionController> admissionControllerProvider;

    public RhAdmissionControllerEndpoints(ObjectProvider<AdmissionController> admissionControllerProvider) {
        this.admissionControllerProvider = admissionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/bhtNumberCalculation")
    public ResponseEntity<Void> apiAdmissioncontrollerBhtnumbercalculation() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.bhtNumberCalculation();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/navigateToPharmacyBhtRequestFromMenu")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetopharmacybhtrequestfrommenu() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToPharmacyBhtRequestFromMenu();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/dateChangeListen")
    public ResponseEntity<Void> apiAdmissioncontrollerDatechangelisten(@RequestBody YearMonthDay body) {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.setYearMonthDay(body);
        bean.dateChangeListen();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/navigateToRoomVacancy")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoroomvacancy() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToRoomVacancy();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/navigateToAdmissionProfilePage")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoadmissionprofilepage() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToAdmissionProfilePage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/pendingAppointments")
    public ResponseEntity<List<AdmissionControllerPendingAppointmentsView>> apiAdmissioncontrollerPendingappointments() {
        AdmissionController bean = admissionControllerProvider.getObject();
        List<PendingAppointmentDTO> legacyItems = bean.getPendingAppointments();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAdmissionControllerPendingAppointmentsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AdmissionControllerPendingAppointmentsView(String appointmentDate, Long appointmentId, String appointmentNumber, String appointmentTimeFrom, Long billId, String paidLabel, String patientNameWithTitle, String patientPhone, String procedureName, String roomName, String typeLabel) {}

    private static AdmissionControllerPendingAppointmentsView toAdmissionControllerPendingAppointmentsView(PendingAppointmentDTO source) {
        return source == null ? null : new AdmissionControllerPendingAppointmentsView(source.getAppointmentDate() == null ? "" : String.valueOf(source.getAppointmentDate()), source.getAppointmentId(), source.getAppointmentNumber(), source.getAppointmentTimeFrom() == null ? "" : String.valueOf(source.getAppointmentTimeFrom()), source.getBillId(), source.getPaidLabel(), source.getPatientNameWithTitle(), source.getPatientPhone(), source.getProcedureName(), source.getRoomName(), source.getTypeLabel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToAppointmentDepositConversion")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoappointmentdepositconversion() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToAppointmentDepositConversion();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/fromDate")
    public ResponseEntity<Date> apiAdmissioncontrollerFromdate() {
        AdmissionController bean = admissionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToInpatientInvestigations")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoinpatientinvestigations() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToInpatientInvestigations();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToAddRoom")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoaddroom() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToAddRoom();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToPackageChange")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetopackagechange() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToPackageChange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/navigateToListChildAdmissions")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetolistchildadmissions() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToListChildAdmissions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/findLastUsedCreditCompanies")
    public ResponseEntity<Void> apiAdmissioncontrollerFindlastusedcreditcompanies() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.findLastUsedCreditCompanies();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToInpatientClinicalAssessmentList")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoinpatientclinicalassessmentlist() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToInpatientClinicalAssessmentList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/occupationForSearch")
    public ResponseEntity<String> apiAdmissioncontrollerOccupationforsearch() {
        AdmissionController bean = admissionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOccupationForSearch());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/convertAppointmentDepositToInwardDeposit")
    public ResponseEntity<Void> apiAdmissioncontrollerConvertappointmentdeposittoinwarddeposit() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.convertAppointmentDepositToInwardDeposit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/navigateToSearchAdmissions")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetosearchadmissions() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToSearchAdmissions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/markRapidTempAdmissionComplete")
    public ResponseEntity<Void> apiAdmissioncontrollerMarkrapidtempadmissioncomplete() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.markRapidTempAdmissionComplete();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToAddBabyAdmission")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoaddbabyadmission() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToAddBabyAdmission();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/navigateToListAdmissions")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetolistadmissions() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToListAdmissions();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToPharmacyBhtRequest")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetopharmacybhtrequest() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToPharmacyBhtRequest();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/patientIdentityNumberForSearch")
    public ResponseEntity<String> apiAdmissioncontrollerPatientidentitynumberforsearch() {
        AdmissionController bean = admissionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientIdentityNumberForSearch());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/patientPhoneNumberForSearch")
    public ResponseEntity<String> apiAdmissioncontrollerPatientphonenumberforsearch() {
        AdmissionController bean = admissionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientPhoneNumberForSearch());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/navigateToRoomChange")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoroomchange() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToRoomChange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToInpatientDiagnosisCard")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoinpatientdiagnosiscard() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToInpatientDiagnosisCard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/bhtNumberForSearch")
    public ResponseEntity<String> apiAdmissioncontrollerBhtnumberforsearch() {
        AdmissionController bean = admissionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBhtNumberForSearch());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToInpatientLetters")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoinpatientletters() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToInpatientLetters();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/navigateToGuardianRoomChange")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoguardianroomchange() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToGuardianRoomChange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/navigateToSearchInwardBills")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetosearchinwardbills() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToSearchInwardBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/navigateToBedBoard")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetobedboard() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToBedBoard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToInpatientDocuments")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoinpatientdocuments() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToInpatientDocuments();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/navigateToEditAdmission")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoeditadmission() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToEditAdmission();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/bhtText")
    public ResponseEntity<String> apiAdmissioncontrollerBhttext() {
        AdmissionController bean = admissionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBhtText());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/admissionStatusForSearch")
    public ResponseEntity<AdmissionStatus> apiAdmissioncontrollerAdmissionstatusforsearch() {
        AdmissionController bean = admissionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdmissionStatusForSearch());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToPatientRoomDetails")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetopatientroomdetails() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToPatientRoomDetails();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/pendingAppointmentConversion")
    public ResponseEntity<AdmissionControllerPendingAppointmentConversionView> apiAdmissioncontrollerPendingappointmentconversion() {
        AdmissionController bean = admissionControllerProvider.getObject();
        return ResponseEntity.ok(toAdmissionControllerPendingAppointmentConversionView(bean.getPendingAppointmentConversion()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AdmissionControllerPendingAppointmentConversionView(AdmissionControllerPendingAppointmentConversionBillView bill) {}

    private static AdmissionControllerPendingAppointmentConversionView toAdmissionControllerPendingAppointmentConversionView(Appointment source) {
        return source == null ? null : new AdmissionControllerPendingAppointmentConversionView(source.getBill() == null ? null : toAdmissionControllerPendingAppointmentConversionBillView(source.getBill()));
    }

    public record AdmissionControllerPendingAppointmentConversionBillView(String billDate, String deptId, PaymentMethod paymentMethod, double total) {}

    private static AdmissionControllerPendingAppointmentConversionBillView toAdmissionControllerPendingAppointmentConversionBillView(Bill source) {
        return source == null ? null : new AdmissionControllerPendingAppointmentConversionBillView(source.getBillDate() == null ? "" : String.valueOf(source.getBillDate()), source.getDeptId(), source.getPaymentMethod(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/admissionController/navigateToRoomOccupancy")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoroomoccupancy() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToRoomOccupancy();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToAddGuardianRoom")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoaddguardianroom() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToAddGuardianRoom();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/toDate")
    public ResponseEntity<Date> apiAdmissioncontrollerTodate() {
        AdmissionController bean = admissionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/patientNameForSearch")
    public ResponseEntity<String> apiAdmissioncontrollerPatientnameforsearch() {
        AdmissionController bean = admissionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientNameForSearch());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/toAdmitAMember")
    public ResponseEntity<Void> apiAdmissioncontrollerToadmitamember() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.toAdmitAMember();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/patientNumberForSearch")
    public ResponseEntity<String> apiAdmissioncontrollerPatientnumberforsearch() {
        AdmissionController bean = admissionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPatientNumberForSearch());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/admissionController/patientForiegner")
    public ResponseEntity<Boolean> apiAdmissioncontrollerPatientforiegner() {
        AdmissionController bean = admissionControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPatientForiegner());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.AdmissionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/admissionController/navigateToInpatientImages")
    public ResponseEntity<Void> apiAdmissioncontrollerNavigatetoinpatientimages() {
        AdmissionController bean = admissionControllerProvider.getObject();
        bean.navigateToInpatientImages();
        return ResponseEntity.noContent().build();
    }
}
