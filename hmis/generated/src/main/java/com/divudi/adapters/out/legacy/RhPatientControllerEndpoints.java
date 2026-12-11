package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.clinical.ClinicalEntityController;
import com.divudi.bean.common.AreaController;
import com.divudi.bean.common.BillController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.PatientController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.Sex;
import com.divudi.domain.core.data.SpecificPatientStatus;
import com.divudi.core.data.Title;
import com.divudi.domain.core.data.dataStructure.YearMonthDay;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhPatientControllerEndpoints {

    private final ObjectProvider<ClinicalEntityController> clinicalEntityControllerProvider;
    private final ObjectProvider<AreaController> areaControllerProvider;
    private final ObjectProvider<BillController> billControllerProvider;
    private final ObjectProvider<ItemController> itemControllerProvider;
    private final ObjectProvider<PatientController> patientControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ApplicationGates gates;

    public RhPatientControllerEndpoints(ObjectProvider<ClinicalEntityController> clinicalEntityControllerProvider, ObjectProvider<AreaController> areaControllerProvider, ObjectProvider<BillController> billControllerProvider, ObjectProvider<ItemController> itemControllerProvider, ObjectProvider<PatientController> patientControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ApplicationGates gates) {
        this.clinicalEntityControllerProvider = clinicalEntityControllerProvider;
        this.areaControllerProvider = areaControllerProvider;
        this.billControllerProvider = billControllerProvider;
        this.itemControllerProvider = itemControllerProvider;
        this.patientControllerProvider = patientControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchMembershipCardNo")
    public ResponseEntity<String> apiPatientcontrollerSearchmembershipcardno() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchMembershipCardNo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientController/navigatePatientAdmit")
    public ResponseEntity<Void> apiPatientcontrollerNavigatepatientadmit() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigatePatientAdmit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/patientController/ageYearComponant")
    public ResponseEntity<Integer> apiPatientcontrollerAgeyearcomponant() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAgeYearComponant());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchPatientAddress")
    public ResponseEntity<String> apiPatientcontrollerSearchpatientaddress() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchPatientAddress());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchPhn")
    public ResponseEntity<String> apiPatientcontrollerSearchphn() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchPhn());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/toSearchPatient")
    public ResponseEntity<Void> apiPatientcontrollerTosearchpatient() {
        PatientController bean = patientControllerProvider.getObject();
        bean.toSearchPatient();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/searchFamilyByNIC")
    public ResponseEntity<Void> apiPatientcontrollerSearchfamilybynic(@RequestBody PatientControllerSearchFamilyByNICRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchMembershipCardNo(body.searchMembershipCardNo());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientAddress(body.searchPatientAddress());
        bean.setSearchText(body.searchText());
        bean.searchFamilyByNIC();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerSearchFamilyByNICRequest(String searchMembershipCardNo, String searchNic, String searchPatientAddress, String searchText) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/toOpdBilling")
    public ResponseEntity<Void> apiPatientcontrollerToopdbilling() {
        PatientController bean = patientControllerProvider.getObject();
        bean.toOpdBilling();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/toChannelling")
    public ResponseEntity<Void> apiPatientcontrollerTochannelling() {
        PatientController bean = patientControllerProvider.getObject();
        bean.toChannelling();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchName")
    public ResponseEntity<String> apiPatientcontrollerSearchname() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientController/navigateToOpdPatientProfile")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoopdpatientprofile() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToOpdPatientProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/checkBeforeSavePatient")
    public ResponseEntity<?> apiPatientcontrollerCheckbeforesavepatient(@RequestBody PatientControllerCheckBeforeSavePatientRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        ItemController itemControllerBean = itemControllerProvider.getObject();
        AreaController areaControllerBean = areaControllerProvider.getObject();
        ClinicalEntityController clinicalEntityControllerBean = clinicalEntityControllerProvider.getObject();
        BillController billControllerBean = billControllerProvider.getObject();
        boolean controlReadonly0 = true;
        if (controlReadonly0) { Object leaf = bean.isMrnAutoGenerationEnabled(); controlReadonly0 = Boolean.TRUE.equals(leaf); }
        boolean controlRequired1 = true;
        if (controlRequired1) { var h0 = sessionControllerBean.getDepartmentPreference(); Object leaf = h0 == null ? null : h0.isNeedAreaForPatientRegistration(); controlRequired1 = Boolean.TRUE.equals(leaf); }
        boolean controlDisabled2 = true;
        if (controlDisabled2) { Object leaf = bean.isReGenerateePhn(); controlDisabled2 = !Boolean.TRUE.equals(leaf); }
        var convertedCurrentPersonArea = AreaEntityConverter.asObject(body.currentPersonArea(), areaControllerBean);
        var convertedCurrentPersonBloodGroup = ItemEntityConverter.asObject(body.currentPersonBloodGroup(), itemControllerBean);
        var convertedCurrentPersonCivilStatus = ItemEntityConverter.asObject(body.currentPersonCivilStatus(), itemControllerBean);
        var convertedCurrentPersonOccupation = ItemEntityConverter.asObject(body.currentPersonOccupation(), itemControllerBean);
        var convertedCurrentPersonRace = ItemEntityConverter.asObject(body.currentPersonRace(), itemControllerBean);
        var convertedCurrentPersonReligion = ItemEntityConverter.asObject(body.currentPersonReligion(), itemControllerBean);
        java.util.Date dateValueCurrentPersonDob = null;
        var datePattern12PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern12 = datePattern12PH0 == null ? null : datePattern12PH0.getLongDateFormat();
        dateValueCurrentPersonDob = LegacyCalendarDates.parsePattern(body.currentPersonDob(), datePattern12);
        java.util.Date datePattern12MaxValue = sessionControllerBean.getCurrentDate();
        LegacyCalendarDates.checkRange(dateValueCurrentPersonDob, null, datePattern12MaxValue);
        {
            var allowedOptions = clinicalEntityControllerBean.getBloodGroup();
            if (convertedCurrentPersonBloodGroup != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonBloodGroup))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = clinicalEntityControllerBean.getCivilStatus();
            if (convertedCurrentPersonCivilStatus != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonCivilStatus))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = clinicalEntityControllerBean.getOccupation();
            if (convertedCurrentPersonOccupation != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonOccupation))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = clinicalEntityControllerBean.getRaces();
            if (convertedCurrentPersonRace != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonRace))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = clinicalEntityControllerBean.getReligion();
            if (convertedCurrentPersonReligion != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonReligion))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = billControllerBean.getSex();
            if (body.currentPersonSex() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPersonSex()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = billControllerBean.getTitle();
            if (body.currentPersonTitle() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPersonTitle()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = bean.getAllPatientSpecificLabels();
            if (body.currentSpecificStatus() != null && (allowedOptions == null || !allowedOptions.contains(body.currentSpecificStatus()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if ((controlRequired1) && (body.currentPersonArea() == null || body.currentPersonArea().isEmpty())) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        bean.validateMobile("patientController.validateMobile", body.currentPhoneNumberStringTransient() == null ? "" : body.currentPhoneNumberStringTransient());
        bean.validateMobile("patientController.validateMobile", body.currentMobileNumberStringTransient() == null ? "" : body.currentMobileNumberStringTransient());
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        if (!controlReadonly0) { bean.getCurrent().setCode(body.currentCode()); }
        bean.getCurrent().setComments(body.currentComments());
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g1528();
        boolean gateAgain6 = gates.g1513();
        boolean gateAgain7 = gates.g1525();
        if (gates.g23() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5 && gateAgain6 && gateAgain7) { bean.getCurrent().setCreditLimit(body.currentCreditLimit()); }
        bean.getCurrent().setHasAnAccount(body.currentHasAnAccount());
        bean.getCurrent().setMobileNumberStringTransient(body.currentMobileNumberStringTransient());
        bean.getCurrent().getPerson().setAddress(body.currentPersonAddress());
        bean.getCurrent().getPerson().setAgeDaysComponent(body.currentPersonAgeDaysComponent());
        bean.getCurrent().getPerson().setAgeMonthsComponent(body.currentPersonAgeMonthsComponent());
        bean.getCurrent().getPerson().setAgeYearsComponent(body.currentPersonAgeYearsComponent());
        bean.getCurrent().getPerson().setArea(convertedCurrentPersonArea);
        bean.getCurrent().getPerson().setBloodGroup(convertedCurrentPersonBloodGroup);
        bean.getCurrent().getPerson().setCivilStatus(convertedCurrentPersonCivilStatus);
        bean.getCurrent().getPerson().setDob(dateValueCurrentPersonDob);
        bean.getCurrent().getPerson().setEmail(body.currentPersonEmail());
        bean.getCurrent().getPerson().setForeigner(body.currentPersonForeigner());
        bean.getCurrent().getPerson().setFullName(body.currentPersonFullName());
        bean.getCurrent().getPerson().setName(body.currentPersonName());
        bean.getCurrent().getPerson().setNameWithInitials(body.currentPersonNameWithInitials());
        bean.getCurrent().getPerson().setNic(body.currentPersonNic());
        bean.getCurrent().getPerson().setOccupation(convertedCurrentPersonOccupation);
        bean.getCurrent().getPerson().setRace(convertedCurrentPersonRace);
        bean.getCurrent().getPerson().setReligion(convertedCurrentPersonReligion);
        bean.getCurrent().getPerson().setSex(body.currentPersonSex());
        bean.getCurrent().getPerson().setTitle(body.currentPersonTitle());
        if (!controlDisabled2) { bean.getCurrent().setPhn(body.currentPhn()); }
        bean.getCurrent().setPhoneNumberStringTransient(body.currentPhoneNumberStringTransient());
        bean.getCurrent().setSpecificStatus(body.currentSpecificStatus());
        bean.getCurrent().setSpecificStatusComment(body.currentSpecificStatusComment());
        bean.checkBeforeSavePatient();
        return ResponseEntity.ok(new CommandAnswer(UiEffects.current().messages(), UiEffects.current().open(), UiEffects.current().close(), UiEffects.current().updates(), null, null, UiEffects.current().widgets(), UiEffects.current().redirectView("/faces/opd/patient.xhtml", "src/main/webapp/opd/patient.xhtml")));
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerCheckBeforeSavePatientRequest(String currentCode, String currentComments, Double currentCreditLimit, Boolean currentHasAnAccount, String currentMobileNumberStringTransient, String currentPersonAddress, int currentPersonAgeDaysComponent, int currentPersonAgeMonthsComponent, int currentPersonAgeYearsComponent, String currentPersonArea, String currentPersonBloodGroup, String currentPersonCivilStatus, String currentPersonDob, String currentPersonEmail, boolean currentPersonForeigner, String currentPersonFullName, String currentPersonName, String currentPersonNameWithInitials, String currentPersonNic, String currentPersonOccupation, String currentPersonRace, String currentPersonReligion, Sex currentPersonSex, Title currentPersonTitle, String currentPhn, String currentPhoneNumberStringTransient, SpecificPatientStatus currentSpecificStatus, String currentSpecificStatusComment) {}

    /** A JSF global message the page command queued (severity code and literal summary). */
    public record FacesGlobalMessage(String severity, String summary) {}

    /** What a page command asked the client to do: messages, a dialog to open or close, ids to re-render. */
    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    public record CommandAnswer(List<UiEffects.Message> messages, UiEffects.Open dialogOpen, UiEffects.Close dialogClose, List<String> update, String outcome, java.util.Map<String, Object> values, List<UiEffects.Widget> dialogWidgets, String redirect) {
        public CommandAnswer(List<UiEffects.Message> messages, UiEffects.Open dialogOpen, UiEffects.Close dialogClose, List<String> update, String outcome, java.util.Map<String, Object> values) {
            this(messages, dialogOpen, dialogClose, update, outcome, values, null, null);
        }
        public CommandAnswer(List<UiEffects.Message> messages, UiEffects.Open dialogOpen, UiEffects.Close dialogClose, List<String> update, String outcome, java.util.Map<String, Object> values, List<UiEffects.Widget> dialogWidgets) {
            this(messages, dialogOpen, dialogClose, update, outcome, values, dialogWidgets, null);
        }
        public CommandAnswer(List<UiEffects.Message> messages, UiEffects.Open dialogOpen, UiEffects.Close dialogClose, List<String> update, String outcome, java.util.Map<String, Object> values, String redirect) {
            this(messages, dialogOpen, dialogClose, update, outcome, values, null, redirect);
        }
    }
    /** The post-listener values of the properties a flow listener provably wrote (API-DEF-90). */
    private static java.util.Map<String, Object> echoValues(Object... pairs) {
        java.util.Map<String, Object> values = new java.util.LinkedHashMap<>();
        for (int i = 0; i < pairs.length; i += 2) { values.put((String) pairs[i], pairs[i + 1]); }
        return values;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientController/navigateToSearchPatients")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetosearchpatients() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToSearchPatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientController/deleteFamilyMembershipAndMembers")
    public ResponseEntity<Void> apiPatientcontrollerDeletefamilymembershipandmembers() {
        PatientController bean = patientControllerProvider.getObject();
        bean.deleteFamilyMembershipAndMembers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToInpatientDashboard")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoinpatientdashboard() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToInpatientDashboard();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToEmrEditPatient")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoemreditpatient() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToEmrEditPatient();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientController/searchPatientForPatientDepost")
    public ResponseEntity<Void> apiPatientcontrollerSearchpatientforpatientdepost(@RequestBody PatientControllerSearchPatientForPatientDepostRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchMrn(body.searchMrn());
        bean.setSearchName(body.searchName());
        bean.setSearchPhone(body.searchPhone());
        bean.searchPatientForPatientDepost();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerSearchPatientForPatientDepostRequest(String searchMrn, String searchName, String searchPhone) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToOpdBillFromOpdPatient")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoopdbillfromopdpatient(@RequestBody String body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setBlacklistComment(body);
        bean.navigateToOpdBillFromOpdPatient();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToPharmacyRetailSaleFromOpdPatient")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetopharmacyretailsalefromopdpatient(@RequestBody String body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setBlacklistComment(body);
        bean.navigateToPharmacyRetailSaleFromOpdPatient();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/reportKeyWord")
    public ResponseEntity<PatientControllerReportKeyWordView> apiPatientcontrollerReportkeyword() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(toPatientControllerReportKeyWordView(bean.getReportKeyWord()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientControllerReportKeyWordView(boolean additionalDetails) {}

    private static PatientControllerReportKeyWordView toPatientControllerReportKeyWordView(ReportKeyWord source) {
        return source == null ? null : new PatientControllerReportKeyWordView(source.isAdditionalDetails());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientController/checkForPossibleDuplicatePatients")
    public ResponseEntity<Void> apiPatientcontrollerCheckforpossibleduplicatepatients() {
        PatientController bean = patientControllerProvider.getObject();
        bean.checkForPossibleDuplicatePatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToBillingForCashierFromPatientProfile")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetobillingforcashierfrompatientprofile(@RequestBody PatientControllerNavigateToBillingForCashierFromPatientProfileRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.navigateToBillingForCashierFromPatientProfile();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerNavigateToBillingForCashierFromPatientProfileRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToSearchCorporateMembership")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetosearchcorporatemembership() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToSearchCorporateMembership();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchMrn")
    public ResponseEntity<String> apiPatientcontrollerSearchmrn() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchMrn());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToNewOpdVisitFromSearch")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetonewopdvisitfromsearch() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToNewOpdVisitFromSearch();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/quickSearchPhoneNumber")
    public ResponseEntity<String> apiPatientcontrollerQuicksearchphonenumber() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getQuickSearchPhoneNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/clearSearchDetails")
    public ResponseEntity<Void> apiPatientcontrollerClearsearchdetails(@RequestBody PatientControllerClearSearchDetailsRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.clearSearchDetails();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerClearSearchDetailsRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToCapturePatientPhoto")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetocapturepatientphoto() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToCapturePatientPhoto();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchPatientPhoneNumber")
    public ResponseEntity<String> apiPatientcontrollerSearchpatientphonenumber() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchPatientPhoneNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToNewDataEntryForm")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetonewdataentryform() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToNewDataEntryForm();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/searchCorporateFamilyMember")
    public ResponseEntity<Void> apiPatientcontrollerSearchcorporatefamilymember(@RequestBody String body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchText(body);
        bean.searchCorporateFamilyMember();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:unread_mechanism_evidence)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/patientController/patientDetailsEditable")
    public ResponseEntity<Boolean> apiPatientcontrollerPatientdetailseditable() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchPatientCode")
    public ResponseEntity<String> apiPatientcontrollerSearchpatientcode() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchPatientCode());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/toQueue")
    public ResponseEntity<Void> apiPatientcontrollerToqueue() {
        PatientController bean = patientControllerProvider.getObject();
        bean.toQueue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/searchByPatientPhoneNumberForPatientLookup")
    public ResponseEntity<Void> apiPatientcontrollerSearchbypatientphonenumberforpatientlookup(@RequestBody String body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchPatientPhoneNumber(body);
        bean.searchByPatientPhoneNumberForPatientLookup();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/saveAndNavigateToAdmissionProfile")
    public ResponseEntity<?> apiPatientcontrollerSaveandnavigatetoadmissionprofile(@RequestBody PatientControllerSaveAndNavigateToAdmissionProfileRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        ItemController itemControllerBean = itemControllerProvider.getObject();
        AreaController areaControllerBean = areaControllerProvider.getObject();
        ClinicalEntityController clinicalEntityControllerBean = clinicalEntityControllerProvider.getObject();
        BillController billControllerBean = billControllerProvider.getObject();
        boolean controlReadonly0 = true;
        if (controlReadonly0) { Object leaf = bean.isMrnAutoGenerationEnabled(); controlReadonly0 = Boolean.TRUE.equals(leaf); }
        boolean controlRequired1 = true;
        if (controlRequired1) { var h0 = sessionControllerBean.getDepartmentPreference(); Object leaf = h0 == null ? null : h0.isNeedAreaForPatientRegistration(); controlRequired1 = Boolean.TRUE.equals(leaf); }
        boolean controlDisabled2 = true;
        if (controlDisabled2) { Object leaf = bean.isReGenerateePhn(); controlDisabled2 = !Boolean.TRUE.equals(leaf); }
        var convertedCurrentPersonArea = AreaEntityConverter.asObject(body.currentPersonArea(), areaControllerBean);
        var convertedCurrentPersonBloodGroup = ItemEntityConverter.asObject(body.currentPersonBloodGroup(), itemControllerBean);
        var convertedCurrentPersonCivilStatus = ItemEntityConverter.asObject(body.currentPersonCivilStatus(), itemControllerBean);
        var convertedCurrentPersonOccupation = ItemEntityConverter.asObject(body.currentPersonOccupation(), itemControllerBean);
        var convertedCurrentPersonRace = ItemEntityConverter.asObject(body.currentPersonRace(), itemControllerBean);
        var convertedCurrentPersonReligion = ItemEntityConverter.asObject(body.currentPersonReligion(), itemControllerBean);
        java.util.Date dateValueCurrentPersonDob = null;
        var datePattern12PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern12 = datePattern12PH0 == null ? null : datePattern12PH0.getLongDateFormat();
        dateValueCurrentPersonDob = LegacyCalendarDates.parsePattern(body.currentPersonDob(), datePattern12);
        java.util.Date datePattern12MaxValue = sessionControllerBean.getCurrentDate();
        LegacyCalendarDates.checkRange(dateValueCurrentPersonDob, null, datePattern12MaxValue);
        {
            var allowedOptions = clinicalEntityControllerBean.getBloodGroup();
            if (convertedCurrentPersonBloodGroup != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonBloodGroup))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = clinicalEntityControllerBean.getCivilStatus();
            if (convertedCurrentPersonCivilStatus != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonCivilStatus))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = clinicalEntityControllerBean.getOccupation();
            if (convertedCurrentPersonOccupation != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonOccupation))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = clinicalEntityControllerBean.getRaces();
            if (convertedCurrentPersonRace != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonRace))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = clinicalEntityControllerBean.getReligion();
            if (convertedCurrentPersonReligion != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonReligion))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = billControllerBean.getSex();
            if (body.currentPersonSex() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPersonSex()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = billControllerBean.getTitle();
            if (body.currentPersonTitle() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPersonTitle()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = bean.getAllPatientSpecificLabels();
            if (body.currentSpecificStatus() != null && (allowedOptions == null || !allowedOptions.contains(body.currentSpecificStatus()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if ((controlRequired1) && (body.currentPersonArea() == null || body.currentPersonArea().isEmpty())) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.currentPersonTitle() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.currentPersonName() == null || body.currentPersonName().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        bean.validateMobile("patientController.validateMobile", body.currentPhoneNumberStringTransient() == null ? "" : body.currentPhoneNumberStringTransient());
        bean.validateMobile("patientController.validateMobile", body.currentMobileNumberStringTransient() == null ? "" : body.currentMobileNumberStringTransient());
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        if (!controlReadonly0) { bean.getCurrent().setCode(body.currentCode()); }
        bean.getCurrent().setComments(body.currentComments());
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g1528();
        boolean gateAgain6 = gates.g1513();
        boolean gateAgain7 = gates.g1525();
        if (gates.g23() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5 && gateAgain6 && gateAgain7) { bean.getCurrent().setCreditLimit(body.currentCreditLimit()); }
        bean.getCurrent().setHasAnAccount(body.currentHasAnAccount());
        bean.getCurrent().setMobileNumberStringTransient(body.currentMobileNumberStringTransient());
        bean.getCurrent().getPerson().setAddress(body.currentPersonAddress());
        bean.getCurrent().getPerson().setAgeDaysComponent(body.currentPersonAgeDaysComponent());
        bean.getCurrent().getPerson().setAgeMonthsComponent(body.currentPersonAgeMonthsComponent());
        bean.getCurrent().getPerson().setAgeYearsComponent(body.currentPersonAgeYearsComponent());
        bean.getCurrent().getPerson().setArea(convertedCurrentPersonArea);
        bean.getCurrent().getPerson().setBloodGroup(convertedCurrentPersonBloodGroup);
        bean.getCurrent().getPerson().setCivilStatus(convertedCurrentPersonCivilStatus);
        bean.getCurrent().getPerson().setDob(dateValueCurrentPersonDob);
        bean.getCurrent().getPerson().setEmail(body.currentPersonEmail());
        bean.getCurrent().getPerson().setForeigner(body.currentPersonForeigner());
        bean.getCurrent().getPerson().setFullName(body.currentPersonFullName());
        bean.getCurrent().getPerson().setName(body.currentPersonName());
        bean.getCurrent().getPerson().setNameWithInitials(body.currentPersonNameWithInitials());
        bean.getCurrent().getPerson().setNic(body.currentPersonNic());
        bean.getCurrent().getPerson().setOccupation(convertedCurrentPersonOccupation);
        bean.getCurrent().getPerson().setRace(convertedCurrentPersonRace);
        bean.getCurrent().getPerson().setReligion(convertedCurrentPersonReligion);
        bean.getCurrent().getPerson().setSex(body.currentPersonSex());
        bean.getCurrent().getPerson().setTitle(body.currentPersonTitle());
        if (!controlDisabled2) { bean.getCurrent().setPhn(body.currentPhn()); }
        bean.getCurrent().setPhoneNumberStringTransient(body.currentPhoneNumberStringTransient());
        bean.getCurrent().setSpecificStatus(body.currentSpecificStatus());
        bean.getCurrent().setSpecificStatusComment(body.currentSpecificStatusComment());
        bean.saveAndNavigateToAdmissionProfile();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerSaveAndNavigateToAdmissionProfileRequest(String currentCode, String currentComments, Double currentCreditLimit, Boolean currentHasAnAccount, String currentMobileNumberStringTransient, String currentPersonAddress, int currentPersonAgeDaysComponent, int currentPersonAgeMonthsComponent, int currentPersonAgeYearsComponent, String currentPersonArea, String currentPersonBloodGroup, String currentPersonCivilStatus, String currentPersonDob, String currentPersonEmail, boolean currentPersonForeigner, String currentPersonFullName, String currentPersonName, String currentPersonNameWithInitials, String currentPersonNic, String currentPersonOccupation, String currentPersonRace, String currentPersonReligion, Sex currentPersonSex, Title currentPersonTitle, String currentPhn, String currentPhoneNumberStringTransient, SpecificPatientStatus currentSpecificStatus, String currentSpecificStatusComment) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/yearMonthDay")
    public ResponseEntity<PatientControllerYearMonthDayView> apiPatientcontrollerYearmonthday() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(toPatientControllerYearMonthDayView(bean.getYearMonthDay()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientControllerYearMonthDayView(String day, String month, String year) {}

    private static PatientControllerYearMonthDayView toPatientControllerYearMonthDayView(YearMonthDay source) {
        return source == null ? null : new PatientControllerYearMonthDayView(source.getDay(), source.getMonth(), source.getYear());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/deletePatient")
    public ResponseEntity<Void> apiPatientcontrollerDeletepatient(@RequestBody String body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setBlacklistComment(body);
        bean.deletePatient();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/toDate")
    public ResponseEntity<Date> apiPatientcontrollerTodate() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToAddNewPatientForOptician")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoaddnewpatientforoptician(@RequestBody PatientControllerNavigateToAddNewPatientForOpticianRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.navigateToAddNewPatientForOptician();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerNavigateToAddNewPatientForOpticianRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/allPatientSpecificLabels")
    public ResponseEntity<List<Map<String, String>>> apiPatientcontrollerAllpatientspecificlabels() {
        PatientController bean = patientControllerProvider.getObject();
        var optionSource = bean.getAllPatientSpecificLabels();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToSearchIndividualMembership")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetosearchindividualmembership() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToSearchIndividualMembership();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/searchFamilyByAddress")
    public ResponseEntity<Void> apiPatientcontrollerSearchfamilybyaddress(@RequestBody PatientControllerSearchFamilyByAddressRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchMembershipCardNo(body.searchMembershipCardNo());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientAddress(body.searchPatientAddress());
        bean.setSearchText(body.searchText());
        bean.searchFamilyByAddress();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerSearchFamilyByAddressRequest(String searchMembershipCardNo, String searchNic, String searchPatientAddress, String searchText) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/searchPersons")
    public ResponseEntity<Void> apiPatientcontrollerSearchpersons(@RequestBody PatientControllerSearchPersonsRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.searchPersons();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerSearchPersonsRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/toAdmit")
    public ResponseEntity<Void> apiPatientcontrollerToadmit() {
        PatientController bean = patientControllerProvider.getObject();
        bean.toAdmit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToInwardAppointmentFromPatientProfile")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoinwardappointmentfrompatientprofile(@RequestBody PatientControllerNavigateToInwardAppointmentFromPatientProfileRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.navigateToInwardAppointmentFromPatientProfile();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerNavigateToInwardAppointmentFromPatientProfileRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/specificPatientStatus")
    public ResponseEntity<SpecificPatientStatus> apiPatientcontrollerSpecificpatientstatus() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSpecificPatientStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/searchFamily")
    public ResponseEntity<Void> apiPatientcontrollerSearchfamily(@RequestBody PatientControllerSearchFamilyRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchMembershipCardNo(body.searchMembershipCardNo());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientAddress(body.searchPatientAddress());
        bean.setSearchText(body.searchText());
        bean.searchFamily();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerSearchFamilyRequest(String searchMembershipCardNo, String searchNic, String searchPatientAddress, String searchText) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/clearDataForPatientDeposite")
    public ResponseEntity<Void> apiPatientcontrollerCleardataforpatientdeposite() {
        PatientController bean = patientControllerProvider.getObject();
        bean.clearDataForPatientDeposite();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/blackListStatus")
    public ResponseEntity<Boolean> apiPatientcontrollerBlackliststatus() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBlackListStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchPhone")
    public ResponseEntity<String> apiPatientcontrollerSearchphone() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchPhone());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/patient")
    public ResponseEntity<PatientControllerPatientView> apiPatientcontrollerPatient() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(toPatientControllerPatientView(bean.getPatient()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientControllerPatientView(PatientControllerPatientPersonView person, String phn) {}

    private static PatientControllerPatientView toPatientControllerPatientView(Patient source) {
        return source == null ? null : new PatientControllerPatientView(source.getPerson() == null ? null : toPatientControllerPatientPersonView(source.getPerson()), source.getPhn());
    }

    public record PatientControllerPatientPersonView(String ageAsString, String mobile, String nameWithTitle, String phone, Sex sex) {}

    private static PatientControllerPatientPersonView toPatientControllerPatientPersonView(Person source) {
        return source == null ? null : new PatientControllerPatientPersonView(source.getAgeAsString(), source.getMobile(), source.getNameWithTitle(), source.getPhone(), source.getSex());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/searchPatientForOpd")
    public ResponseEntity<Void> apiPatientcontrollerSearchpatientforopd(@RequestBody PatientControllerSearchPatientForOpdRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.searchPatientForOpd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerSearchPatientForOpdRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientController/navigateToInactivePatients")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoinactivepatients() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToInactivePatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToPharamecyBilling")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetopharamecybilling() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToPharamecyBilling();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToAddNewCorporateMembership")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoaddnewcorporatemembership() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToAddNewCorporateMembership();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToAddNewIndividualMembership")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoaddnewindividualmembership() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToAddNewIndividualMembership();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/password")
    public ResponseEntity<String> apiPatientcontrollerPassword() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPassword());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/cancelBill")
    public ResponseEntity<PatientControllerCancelBillView> apiPatientcontrollerCancelbill() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(toPatientControllerCancelBillView(bean.getCancelBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientControllerCancelBillView(String comments) {}

    private static PatientControllerCancelBillView toPatientControllerCancelBillView(Bill source) {
        return source == null ? null : new PatientControllerCancelBillView(source.getComments());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientController/listnerForPaymentMethodChange")
    public ResponseEntity<Void> apiPatientcontrollerListnerforpaymentmethodchange() {
        PatientController bean = patientControllerProvider.getObject();
        bean.listnerForPaymentMethodChange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/patientController/ageDateComponant")
    public ResponseEntity<Integer> apiPatientcontrollerAgedatecomponant() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAgeDateComponant());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/searchFamilyByChhName")
    public ResponseEntity<Void> apiPatientcontrollerSearchfamilybychhname(@RequestBody PatientControllerSearchFamilyByChhNameRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchMembershipCardNo(body.searchMembershipCardNo());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientAddress(body.searchPatientAddress());
        bean.setSearchText(body.searchText());
        bean.searchFamilyByChhName();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerSearchFamilyByChhNameRequest(String searchMembershipCardNo, String searchNic, String searchPatientAddress, String searchText) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToManageIndividualMembership")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetomanageindividualmembership() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToManageIndividualMembership();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToPatientProfileFromAdmissionProfile")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetopatientprofilefromadmissionprofile() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToPatientProfileFromAdmissionProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToManageFamilyMembership")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetomanagefamilymembership() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToManageFamilyMembership();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchNic")
    public ResponseEntity<String> apiPatientcontrollerSearchnic() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchNic());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/fromDate")
    public ResponseEntity<Date> apiPatientcontrollerFromdate() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/listAllPatients")
    public ResponseEntity<Void> apiPatientcontrollerListallpatients() {
        PatientController bean = patientControllerProvider.getObject();
        bean.listAllPatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/convertOldPersonPhoneToPatientPhoneLong")
    public ResponseEntity<Void> apiPatientcontrollerConvertoldpersonphonetopatientphonelong() {
        PatientController bean = patientControllerProvider.getObject();
        bean.convertOldPersonPhoneToPatientPhoneLong();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToCollectingCenterBillingFromPatientProfile")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetocollectingcenterbillingfrompatientprofile(@RequestBody String body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setBlacklistComment(body);
        bean.navigateToCollectingCenterBillingFromPatientProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToSearchFamilyMembership")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetosearchfamilymembership() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToSearchFamilyMembership();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToSaleFromOpticianRepair")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetosalefromopticianrepair(@RequestBody PatientControllerNavigateToSaleFromOpticianRepairRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.navigateToSaleFromOpticianRepair();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerNavigateToSaleFromOpticianRepairRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientController/navigateToOpdPatientEditFromId")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoopdpatienteditfromid() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToOpdPatientEditFromId();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToOpticianProfile")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoopticianprofile(@RequestBody PatientControllerNavigateToOpticianProfileRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.navigateToOpticianProfile();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerNavigateToOpticianProfileRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToAddNewPatientForOpd")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoaddnewpatientforopd(@RequestBody PatientControllerNavigateToAddNewPatientForOpdRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.navigateToAddNewPatientForOpd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerNavigateToAddNewPatientForOpdRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/searchFamilyMember")
    public ResponseEntity<Void> apiPatientcontrollerSearchfamilymember(@RequestBody String body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchText(body);
        bean.searchFamilyMember();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchedPersons")
    public ResponseEntity<List<PatientControllerSearchedPersonsView>> apiPatientcontrollerSearchedpersons() {
        PatientController bean = patientControllerProvider.getObject();
        List<Person> legacyItems = bean.getSearchedPersons();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPatientControllerSearchedPersonsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PatientControllerSearchedPersonsView(String address, String ageAsString, String mobile, String name, String phone, @JsonInclude(JsonInclude.Include.NON_NULL) Sex sex) {}

    private static PatientControllerSearchedPersonsView toPatientControllerSearchedPersonsView(Person source) {
        return source == null ? null : new PatientControllerSearchedPersonsView(source.getAddress(), source.getAgeAsString(), source.getMobile(), source.getName(), source.getPhone(), null);
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToAdmitFromPatientProfile")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoadmitfrompatientprofile(@RequestBody PatientControllerNavigateToAdmitFromPatientProfileRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.navigateToAdmitFromPatientProfile();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerNavigateToAdmitFromPatientProfileRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToOpdPackageBillFromOpdPatient")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoopdpackagebillfromopdpatient(@RequestBody String body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setBlacklistComment(body);
        bean.navigateToOpdPackageBillFromOpdPatient();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/toAddNewPatient")
    public ResponseEntity<Void> apiPatientcontrollerToaddnewpatient(@RequestBody PatientControllerToAddNewPatientRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.toAddNewPatient();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerToAddNewPatientRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/blacklistComment")
    public ResponseEntity<String> apiPatientcontrollerBlacklistcomment() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBlacklistComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchSampleId")
    public ResponseEntity<String> apiPatientcontrollerSearchsampleid() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchSampleId());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/searchInactivePatients")
    public ResponseEntity<Void> apiPatientcontrollerSearchinactivepatients() {
        PatientController bean = patientControllerProvider.getObject();
        bean.searchInactivePatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/searchPatientForOptician")
    public ResponseEntity<Void> apiPatientcontrollerSearchpatientforoptician(@RequestBody PatientControllerSearchPatientForOpticianRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.searchPatientForOptician();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerSearchPatientForOpticianRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchPatientId")
    public ResponseEntity<String> apiPatientcontrollerSearchpatientid() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchPatientId());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/toRecords")
    public ResponseEntity<Void> apiPatientcontrollerTorecords() {
        PatientController bean = patientControllerProvider.getObject();
        bean.toRecords();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchText")
    public ResponseEntity<String> apiPatientcontrollerSearchtext() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchText());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/patientController/ageMonthComponant")
    public ResponseEntity<Integer> apiPatientcontrollerAgemonthcomponant() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAgeMonthComponant());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/toChangeMembershipOfSelectedPersons")
    public ResponseEntity<Void> apiPatientcontrollerTochangemembershipofselectedpersons() {
        PatientController bean = patientControllerProvider.getObject();
        bean.toChangeMembershipOfSelectedPersons();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToOpticianBilling")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoopticianbilling(@RequestBody PatientControllerNavigateToOpticianBillingRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setSearchBillId(body.searchBillId());
        bean.setSearchName(body.searchName());
        bean.setSearchNic(body.searchNic());
        bean.setSearchPatientCode(body.searchPatientCode());
        bean.setSearchPatientId(body.searchPatientId());
        bean.setSearchPhn(body.searchPhn());
        bean.setSearchPhone(body.searchPhone());
        bean.setSearchSampleId(body.searchSampleId());
        bean.navigateToOpticianBilling();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerNavigateToOpticianBillingRequest(String searchBillId, String searchName, String searchNic, String searchPatientCode, String searchPatientId, String searchPhn, String searchPhone, String searchSampleId) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/sexs")
    public ResponseEntity<List<Map<String, String>>> apiPatientcontrollerSexs() {
        PatientController bean = patientControllerProvider.getObject();
        var optionSource = bean.getSexs();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToConvertOldPatientPhoneNumbers")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoconvertoldpatientphonenumbers() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToConvertOldPatientPhoneNumbers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientController/navigateToOpdPatientEdit")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoopdpatientedit() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToOpdPatientEdit();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/toPharmacyBilling")
    public ResponseEntity<Void> apiPatientcontrollerTopharmacybilling() {
        PatientController bean = patientControllerProvider.getObject();
        bean.toPharmacyBilling();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/saveSelectedAndToFamily")
    public ResponseEntity<Void> apiPatientcontrollerSaveselectedandtofamily() {
        PatientController bean = patientControllerProvider.getObject();
        bean.saveSelectedAndToFamily();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientController/deleteFamilyMembership")
    public ResponseEntity<Void> apiPatientcontrollerDeletefamilymembership() {
        PatientController bean = patientControllerProvider.getObject();
        bean.deleteFamilyMembership();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/titles")
    public ResponseEntity<List<Map<String, String>>> apiPatientcontrollerTitles() {
        PatientController bean = patientControllerProvider.getObject();
        var optionSource = bean.getTitles();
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

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToPackageAdmitFromPatientProfile")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetopackageadmitfrompatientprofile(@RequestBody String body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setBlacklistComment(body);
        bean.navigateToPackageAdmitFromPatientProfile();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToAddNewFamilyMembership")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoaddnewfamilymembership() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToAddNewFamilyMembership();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/patientController/searchBillId")
    public ResponseEntity<String> apiPatientcontrollerSearchbillid() {
        PatientController bean = patientControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSearchBillId());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToOpdBilling")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetoopdbilling() {
        PatientController bean = patientControllerProvider.getObject();
        bean.navigateToOpdBilling();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/navigateToPatientRefundPayment")
    public ResponseEntity<Void> apiPatientcontrollerNavigatetopatientrefundpayment(@RequestBody String body) {
        PatientController bean = patientControllerProvider.getObject();
        bean.setBlacklistComment(body);
        bean.navigateToPatientRefundPayment();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/listAllMembers")
    public ResponseEntity<Void> apiPatientcontrollerListallmembers() {
        PatientController bean = patientControllerProvider.getObject();
        bean.listAllMembers();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/patientController/checkBeforeSaveAndGoToAdmission")
    public ResponseEntity<?> apiPatientcontrollerCheckbeforesaveandgotoadmission(@RequestBody PatientControllerCheckBeforeSaveAndGoToAdmissionRequest body) {
        PatientController bean = patientControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        ItemController itemControllerBean = itemControllerProvider.getObject();
        AreaController areaControllerBean = areaControllerProvider.getObject();
        ClinicalEntityController clinicalEntityControllerBean = clinicalEntityControllerProvider.getObject();
        BillController billControllerBean = billControllerProvider.getObject();
        boolean controlReadonly0 = true;
        if (controlReadonly0) { Object leaf = bean.isMrnAutoGenerationEnabled(); controlReadonly0 = Boolean.TRUE.equals(leaf); }
        boolean controlRequired1 = true;
        if (controlRequired1) { var h0 = sessionControllerBean.getDepartmentPreference(); Object leaf = h0 == null ? null : h0.isNeedAreaForPatientRegistration(); controlRequired1 = Boolean.TRUE.equals(leaf); }
        boolean controlDisabled2 = true;
        if (controlDisabled2) { Object leaf = bean.isReGenerateePhn(); controlDisabled2 = !Boolean.TRUE.equals(leaf); }
        var convertedCurrentPersonArea = AreaEntityConverter.asObject(body.currentPersonArea(), areaControllerBean);
        var convertedCurrentPersonBloodGroup = ItemEntityConverter.asObject(body.currentPersonBloodGroup(), itemControllerBean);
        var convertedCurrentPersonCivilStatus = ItemEntityConverter.asObject(body.currentPersonCivilStatus(), itemControllerBean);
        var convertedCurrentPersonOccupation = ItemEntityConverter.asObject(body.currentPersonOccupation(), itemControllerBean);
        var convertedCurrentPersonRace = ItemEntityConverter.asObject(body.currentPersonRace(), itemControllerBean);
        var convertedCurrentPersonReligion = ItemEntityConverter.asObject(body.currentPersonReligion(), itemControllerBean);
        java.util.Date dateValueCurrentPersonDob = null;
        var datePattern12PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern12 = datePattern12PH0 == null ? null : datePattern12PH0.getLongDateFormat();
        dateValueCurrentPersonDob = LegacyCalendarDates.parsePattern(body.currentPersonDob(), datePattern12);
        java.util.Date datePattern12MaxValue = sessionControllerBean.getCurrentDate();
        LegacyCalendarDates.checkRange(dateValueCurrentPersonDob, null, datePattern12MaxValue);
        {
            var allowedOptions = clinicalEntityControllerBean.getBloodGroup();
            if (convertedCurrentPersonBloodGroup != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonBloodGroup))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = clinicalEntityControllerBean.getCivilStatus();
            if (convertedCurrentPersonCivilStatus != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonCivilStatus))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = clinicalEntityControllerBean.getOccupation();
            if (convertedCurrentPersonOccupation != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonOccupation))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = clinicalEntityControllerBean.getRaces();
            if (convertedCurrentPersonRace != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonRace))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = clinicalEntityControllerBean.getReligion();
            if (convertedCurrentPersonReligion != null && (allowedOptions == null || !allowedOptions.contains(convertedCurrentPersonReligion))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = billControllerBean.getSex();
            if (body.currentPersonSex() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPersonSex()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = billControllerBean.getTitle();
            if (body.currentPersonTitle() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPersonTitle()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = bean.getAllPatientSpecificLabels();
            if (body.currentSpecificStatus() != null && (allowedOptions == null || !allowedOptions.contains(body.currentSpecificStatus()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if ((controlRequired1) && (body.currentPersonArea() == null || body.currentPersonArea().isEmpty())) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.currentPersonTitle() == null) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.currentPersonName() == null || body.currentPersonName().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        bean.validateMobile("patientController.validateMobile", body.currentPhoneNumberStringTransient() == null ? "" : body.currentPhoneNumberStringTransient());
        bean.validateMobile("patientController.validateMobile", body.currentMobileNumberStringTransient() == null ? "" : body.currentMobileNumberStringTransient());
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        if (!controlReadonly0) { bean.getCurrent().setCode(body.currentCode()); }
        bean.getCurrent().setComments(body.currentComments());
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g1528();
        boolean gateAgain6 = gates.g1513();
        boolean gateAgain7 = gates.g1525();
        if (gates.g23() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5 && gateAgain6 && gateAgain7) { bean.getCurrent().setCreditLimit(body.currentCreditLimit()); }
        bean.getCurrent().setHasAnAccount(body.currentHasAnAccount());
        bean.getCurrent().setMobileNumberStringTransient(body.currentMobileNumberStringTransient());
        bean.getCurrent().getPerson().setAddress(body.currentPersonAddress());
        bean.getCurrent().getPerson().setAgeDaysComponent(body.currentPersonAgeDaysComponent());
        bean.getCurrent().getPerson().setAgeMonthsComponent(body.currentPersonAgeMonthsComponent());
        bean.getCurrent().getPerson().setAgeYearsComponent(body.currentPersonAgeYearsComponent());
        bean.getCurrent().getPerson().setArea(convertedCurrentPersonArea);
        bean.getCurrent().getPerson().setBloodGroup(convertedCurrentPersonBloodGroup);
        bean.getCurrent().getPerson().setCivilStatus(convertedCurrentPersonCivilStatus);
        bean.getCurrent().getPerson().setDob(dateValueCurrentPersonDob);
        bean.getCurrent().getPerson().setEmail(body.currentPersonEmail());
        bean.getCurrent().getPerson().setForeigner(body.currentPersonForeigner());
        bean.getCurrent().getPerson().setFullName(body.currentPersonFullName());
        bean.getCurrent().getPerson().setName(body.currentPersonName());
        bean.getCurrent().getPerson().setNameWithInitials(body.currentPersonNameWithInitials());
        bean.getCurrent().getPerson().setNic(body.currentPersonNic());
        bean.getCurrent().getPerson().setOccupation(convertedCurrentPersonOccupation);
        bean.getCurrent().getPerson().setRace(convertedCurrentPersonRace);
        bean.getCurrent().getPerson().setReligion(convertedCurrentPersonReligion);
        bean.getCurrent().getPerson().setSex(body.currentPersonSex());
        bean.getCurrent().getPerson().setTitle(body.currentPersonTitle());
        if (!controlDisabled2) { bean.getCurrent().setPhn(body.currentPhn()); }
        bean.getCurrent().setPhoneNumberStringTransient(body.currentPhoneNumberStringTransient());
        bean.getCurrent().setSpecificStatus(body.currentSpecificStatus());
        bean.getCurrent().setSpecificStatusComment(body.currentSpecificStatusComment());
        bean.checkBeforeSaveAndGoToAdmission();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PatientControllerCheckBeforeSaveAndGoToAdmissionRequest(String currentCode, String currentComments, Double currentCreditLimit, Boolean currentHasAnAccount, String currentMobileNumberStringTransient, String currentPersonAddress, int currentPersonAgeDaysComponent, int currentPersonAgeMonthsComponent, int currentPersonAgeYearsComponent, String currentPersonArea, String currentPersonBloodGroup, String currentPersonCivilStatus, String currentPersonDob, String currentPersonEmail, boolean currentPersonForeigner, String currentPersonFullName, String currentPersonName, String currentPersonNameWithInitials, String currentPersonNic, String currentPersonOccupation, String currentPersonRace, String currentPersonReligion, Sex currentPersonSex, Title currentPersonTitle, String currentPhn, String currentPhoneNumberStringTransient, SpecificPatientStatus currentSpecificStatus, String currentSpecificStatusComment) {}

    // delegates to the retained backing bean com.divudi.bean.common.PatientController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/patientController/dobChangeListen")
    public ResponseEntity<Void> apiPatientcontrollerDobchangelisten() {
        PatientController bean = patientControllerProvider.getObject();
        bean.dobChangeListen();
        return ResponseEntity.noContent().build();
    }
}
