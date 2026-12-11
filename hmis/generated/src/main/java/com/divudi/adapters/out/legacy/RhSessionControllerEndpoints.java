package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.ApplicationInstitution;
import com.divudi.domain.core.data.ItemListingStrategy;
import com.divudi.domain.core.data.PaperType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.RestAuthenticationType;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.UserPreference;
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
public class RhSessionControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ApplicationGates gates;

    public RhSessionControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ApplicationGates gates) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.enumControllerProvider = enumControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/currentDate")
    public ResponseEntity<Date> apiSessioncontrollerCurrentdate() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/loginForChannelingTabView")
    public ResponseEntity<?> apiSessioncontrollerLoginforchannelingtabview(@RequestBody SessionControllerLoginForChannelingTabViewRequest body) {
        SessionController bean = sessionControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.userName() == null || body.userName().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.password() == null || body.password().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setPassword(body.password());
        bean.setUserName(body.userName());
        bean.loginForChannelingTabView();
        return ResponseEntity.ok(new CommandAnswer(UiEffects.current().messages(), UiEffects.current().open(), UiEffects.current().close(), UiEffects.current().updates(), null, null));
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SessionControllerLoginForChannelingTabViewRequest(String password, String userName) {}

    /** A JSF global message the page command queued (severity code and literal summary). */
    public record FacesGlobalMessage(String severity, String summary) {}

    /** What a page command asked the client to do: messages, a dialog to open or close, ids to re-render. */
    @JsonInclude(JsonInclude.Include.NON_EMPTY)
    public record CommandAnswer(List<UiEffects.Message> messages, UiEffects.Open dialogOpen, UiEffects.Close dialogClose, List<String> update, String outcome, java.util.Map<String, Object> values) {}
    /** The post-listener values of the properties a flow listener provably wrote (API-DEF-90). */
    private static java.util.Map<String, Object> echoValues(Object... pairs) {
        java.util.Map<String, Object> values = new java.util.LinkedHashMap<>();
        for (int i = 0; i < pairs.length; i += 2) { values.put((String) pairs[i], pairs[i + 1]); }
        return values;
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/loginActionWithoutDepartment")
    public ResponseEntity<?> apiSessioncontrollerLoginactionwithoutdepartment(@RequestBody SessionControllerLoginActionWithoutDepartmentRequest body) {
        SessionController bean = sessionControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.userName() == null || body.userName().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.password() == null || body.password().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setPassword(body.password());
        bean.setUserName(body.userName());
        bean.loginActionWithoutDepartment();
        return ResponseEntity.ok(new CommandAnswer(UiEffects.current().messages(), UiEffects.current().open(), UiEffects.current().close(), UiEffects.current().updates(), null, null));
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SessionControllerLoginActionWithoutDepartmentRequest(String password, String userName) {}

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/sessionController/logout")
    public ResponseEntity<CommandAnswer> apiSessioncontrollerLogout() {
        SessionController bean = sessionControllerProvider.getObject();
        bean.logout();
        return ResponseEntity.ok(new CommandAnswer(UiEffects.current().messages(), UiEffects.current().open(), UiEffects.current().close(), UiEffects.current().updates(), null, null));
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/createFirstLogin")
    public ResponseEntity<?> apiSessioncontrollerCreatefirstlogin(@RequestBody SessionControllerCreateFirstLoginRequest body) {
        SessionController bean = sessionControllerProvider.getObject();
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.institutionName() == null || body.institutionName().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.departmentName() == null || body.departmentName().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.userName() == null || body.userName().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.password() == null || body.password().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setDepartmentName(body.departmentName());
        bean.setInstitutionName(body.institutionName());
        bean.setPassword(body.password());
        bean.setUserName(body.userName());
        bean.createFirstLogin();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SessionControllerCreateFirstLoginRequest(String departmentName, String institutionName, String password, String userName) {}

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/loggedSite")
    public ResponseEntity<SessionControllerLoggedSiteView> apiSessioncontrollerLoggedsite() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(toSessionControllerLoggedSiteView(bean.getLoggedSite(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SessionControllerLoggedSiteView(@JsonInclude(JsonInclude.Include.NON_NULL) String name) {}

    private static SessionControllerLoggedSiteView toSessionControllerLoggedSiteView(Institution source, ApplicationGates gates) {
        return source == null ? null : new SessionControllerLoggedSiteView(gates.g10() ? (source.getName()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/acceptOnlineBookingForAllSessions")
    public ResponseEntity<Void> apiSessioncontrollerAcceptonlinebookingforallsessions(@RequestBody SessionControllerAcceptOnlineBookingForAllSessionsRequest body) {
        SessionController bean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = enumControllerBean.getCcItemListingStrategys();
            if (body.currentPreferenceCcItemListingStrategy() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceCcItemListingStrategy()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaperTypes();
            if (body.currentPreferenceChannelBillPaperType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceChannelBillPaperType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsForChannel();
            if (body.currentPreferenceChannellingPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceChannellingPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getInwardItemListingStrategys();
            if (body.currentPreferenceInwardItemListingStrategy() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceInwardItemListingStrategy()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getItemListingStrategys();
            if (body.currentPreferenceOpdItemListingStrategy() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceOpdItemListingStrategy()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = bean.getLoggableDepartments();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaperTypes();
            if (body.departmentPreferencePharmacyBillPaperType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.departmentPreferencePharmacyBillPaperType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrentPreference().setApplicationInstitution(body.currentPreferenceApplicationInstitution());
        bean.getCurrentPreference().setBhtNumberWithOutAdmissionType(body.currentPreferenceBhtNumberWithOutAdmissionType());
        bean.getCurrentPreference().setBhtNumberWithYear(body.currentPreferenceBhtNumberWithYear());
        bean.getCurrentPreference().setCanSettleOpdBillWithInvestigationsWithoutReferringDoctor(body.currentPreferenceCanSettleOpdBillWithInvestigationsWithoutReferringDoctor());
        bean.getCurrentPreference().setCcItemListingStrategy(body.currentPreferenceCcItemListingStrategy());
        bean.getCurrentPreference().setChannelBillDouble(body.currentPreferenceChannelBillDouble());
        bean.getCurrentPreference().setChannelBillPaperType(body.currentPreferenceChannelBillPaperType());
        bean.getCurrentPreference().setChannelSettleWithoutPatientPhoneNumber(body.currentPreferenceChannelSettleWithoutPatientPhoneNumber());
        bean.getCurrentPreference().setChannelWithOutReferenceNumber(body.currentPreferenceChannelWithOutReferenceNumber());
        bean.getCurrentPreference().setChannelingBillHeaderTemplate(body.currentPreferenceChannelingBillHeaderTemplate());
        bean.getCurrentPreference().setChannellingPaymentMethod(body.currentPreferenceChannellingPaymentMethod());
        bean.getCurrentPreference().setCheckPaymentSchemeValidation(body.currentPreferenceCheckPaymentSchemeValidation());
        bean.getCurrentPreference().setDepNumGenFromToDepartment(body.currentPreferenceDepNumGenFromToDepartment());
        bean.getCurrentPreference().setFamilyMembership(body.currentPreferenceFamilyMembership());
        bean.getCurrentPreference().setFiveFivePaperWithHeadings(body.currentPreferenceFiveFivePaperWithHeadings());
        bean.getCurrentPreference().setGenarateOpdTokenNumbersToCounterWise(body.currentPreferenceGenarateOpdTokenNumbersToCounterWise());
        bean.getCurrentPreference().setGrnBillDetailed(body.currentPreferenceGrnBillDetailed());
        bean.getCurrentPreference().setInpatientFinalBillPrintHeader(body.currentPreferenceInpatientFinalBillPrintHeader());
        bean.getCurrentPreference().setInwardAddServiceBillTimeCheck(body.currentPreferenceInwardAddServiceBillTimeCheck());
        bean.getCurrentPreference().setInwardChangeAdmissionFee(body.currentPreferenceInwardChangeAdmissionFee());
        bean.getCurrentPreference().setInwardDepositBillTemplate(body.currentPreferenceInwardDepositBillTemplate());
        bean.getCurrentPreference().setInwardDepositCancelBillTemplate(body.currentPreferenceInwardDepositCancelBillTemplate());
        bean.getCurrentPreference().setInwardDepositPaymentBillPaper(body.currentPreferenceInwardDepositPaymentBillPaper());
        bean.getCurrentPreference().setInwardItemListingStrategy(body.currentPreferenceInwardItemListingStrategy());
        bean.getCurrentPreference().setInwardMoChargeCalculateInitialTime(body.currentPreferenceInwardMoChargeCalculateInitialTime());
        bean.getCurrentPreference().setInwardServiceBillPaperType(body.currentPreferenceInwardServiceBillPaperType());
        bean.getCurrentPreference().setLogoName(body.currentPreferenceLogoName());
        bean.getCurrentPreference().setMembershipExpires(body.currentPreferenceMembershipExpires());
        bean.getCurrentPreference().setMicroBiologyFont(body.currentPreferenceMicroBiologyFont());
        bean.getCurrentPreference().setNeedAreaForPatientRegistration(body.currentPreferenceNeedAreaForPatientRegistration());
        bean.getCurrentPreference().setNeedNicForPatientRegistration(body.currentPreferenceNeedNicForPatientRegistration());
        bean.getCurrentPreference().setNeedPhoneNumberForPatientRegistration(body.currentPreferenceNeedPhoneNumberForPatientRegistration());
        bean.getCurrentPreference().setNumberOfCCBillCopies(body.currentPreferenceNumberOfCCBillCopies());
        bean.getCurrentPreference().setNumberOfChannellingBillCopies(body.currentPreferenceNumberOfChannellingBillCopies());
        bean.getCurrentPreference().setNumberOfOPDBillCopies(body.currentPreferenceNumberOfOPDBillCopies());
        bean.getCurrentPreference().setOpdBillPaperType(body.currentPreferenceOpdBillPaperType());
        bean.getCurrentPreference().setOpdBillTemplate(body.currentPreferenceOpdBillTemplate());
        bean.getCurrentPreference().setOpdItemListingStrategy(body.currentPreferenceOpdItemListingStrategy());
        bean.getCurrentPreference().setOpdSettleWithoutCashTendered(body.currentPreferenceOpdSettleWithoutCashTendered());
        bean.getCurrentPreference().setOpdSettleWithoutPatientArea(body.currentPreferenceOpdSettleWithoutPatientArea());
        bean.getCurrentPreference().setOpdSettleWithoutPatientPhoneNumber(body.currentPreferenceOpdSettleWithoutPatientPhoneNumber());
        bean.getCurrentPreference().setOpdSettleWithoutReferralDetails(body.currentPreferenceOpdSettleWithoutReferralDetails());
        bean.getCurrentPreference().setPartialPaymentOfOpdBillsAllowed(body.currentPreferencePartialPaymentOfOpdBillsAllowed());
        bean.getCurrentPreference().setPartialPaymentOfOpdPreBillsAllowed(body.currentPreferencePartialPaymentOfOpdPreBillsAllowed());
        bean.getCurrentPreference().setPartialPaymentOfPharmacyBillsAllowed(body.currentPreferencePartialPaymentOfPharmacyBillsAllowed());
        bean.getCurrentPreference().setPharmacyBillPrabodha(body.currentPreferencePharmacyBillPrabodha());
        bean.getCurrentPreference().setPharmacyBillWithOutItem(body.currentPreferencePharmacyBillWithOutItem());
        bean.getCurrentPreference().setPharmayPurchaseWithLastRate(body.currentPreferencePharmayPurchaseWithLastRate());
        bean.getCurrentPreference().setPrintBarcodeInOpdBill(body.currentPreferencePrintBarcodeInOpdBill());
        bean.getCurrentPreference().setSendSmsOnChannelBooking(body.currentPreferenceSendSmsOnChannelBooking());
        bean.getCurrentPreference().setSendSmsOnChannelBookingCancellation(body.currentPreferenceSendSmsOnChannelBookingCancellation());
        bean.getCurrentPreference().setSendSmsOnChannelBookingCompletion(body.currentPreferenceSendSmsOnChannelBookingCompletion());
        bean.getCurrentPreference().setSendSmsOnChannelBookingDocterPayment(body.currentPreferenceSendSmsOnChannelBookingDocterPayment());
        bean.getCurrentPreference().setSendSmsOnChannelBookingNoShow(body.currentPreferenceSendSmsOnChannelBookingNoShow());
        bean.getCurrentPreference().setSendSmsOnChannelDoctorArrival(body.currentPreferenceSendSmsOnChannelDoctorArrival());
        bean.getCurrentPreference().setSentDailySmsSummeryForReferringDoctors(body.currentPreferenceSentDailySmsSummeryForReferringDoctors());
        bean.getCurrentPreference().setSentEmailWithInvestigationReportApproval(body.currentPreferenceSentEmailWithInvestigationReportApproval());
        bean.getCurrentPreference().setSentSmsWithInvestigationRequestApproval(body.currentPreferenceSentSmsWithInvestigationRequestApproval());
        bean.getCurrentPreference().setShowBarCodeInChannelBookingBill(body.currentPreferenceShowBarCodeInChannelBookingBill());
        bean.getCurrentPreference().setShowBillWiseDetails(body.currentPreferenceShowBillWiseDetails());
        bean.getCurrentPreference().setShowOnlyMarkedDoctors(body.currentPreferenceShowOnlyMarkedDoctors());
        bean.getCurrentPreference().setSmsTemplateForChannelBooking(body.currentPreferenceSmsTemplateForChannelBooking());
        bean.getCurrentPreference().setSmsTemplateForChannelBookingCancellation(body.currentPreferenceSmsTemplateForChannelBookingCancellation());
        bean.getCurrentPreference().setSmsTemplateForChannelBookingCompletion(body.currentPreferenceSmsTemplateForChannelBookingCompletion());
        bean.getCurrentPreference().setSmsTemplateForChannelBookingDoctorPayment(body.currentPreferenceSmsTemplateForChannelBookingDoctorPayment());
        bean.getCurrentPreference().setSmsTemplateForChannelBookingNoShow(body.currentPreferenceSmsTemplateForChannelBookingNoShow());
        bean.getCurrentPreference().setSmsTemplateForChannelDoctorArrival(body.currentPreferenceSmsTemplateForChannelDoctorArrival());
        bean.getCurrentPreference().setTranferNetTotalbyRetailRate(body.currentPreferenceTranferNetTotalbyRetailRate());
        bean.setDepartment(convertedDepartment);
        bean.getDepartmentPreference().setPharmacyBillPaperType(body.departmentPreferencePharmacyBillPaperType());
        bean.getDepartmentPreference().setPharmacyWholesaleBillTemplate(body.departmentPreferencePharmacyWholesaleBillTemplate());
        bean.acceptOnlineBookingForAllSessions(true);
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SessionControllerAcceptOnlineBookingForAllSessionsRequest(ApplicationInstitution currentPreferenceApplicationInstitution, boolean currentPreferenceBhtNumberWithOutAdmissionType, boolean currentPreferenceBhtNumberWithYear, Boolean currentPreferenceCanSettleOpdBillWithInvestigationsWithoutReferringDoctor, ItemListingStrategy currentPreferenceCcItemListingStrategy, boolean currentPreferenceChannelBillDouble, PaperType currentPreferenceChannelBillPaperType, boolean currentPreferenceChannelSettleWithoutPatientPhoneNumber, boolean currentPreferenceChannelWithOutReferenceNumber, String currentPreferenceChannelingBillHeaderTemplate, PaymentMethod currentPreferenceChannellingPaymentMethod, boolean currentPreferenceCheckPaymentSchemeValidation, boolean currentPreferenceDepNumGenFromToDepartment, boolean currentPreferenceFamilyMembership, boolean currentPreferenceFiveFivePaperWithHeadings, boolean currentPreferenceGenarateOpdTokenNumbersToCounterWise, boolean currentPreferenceGrnBillDetailed, String currentPreferenceInpatientFinalBillPrintHeader, boolean currentPreferenceInwardAddServiceBillTimeCheck, boolean currentPreferenceInwardChangeAdmissionFee, String currentPreferenceInwardDepositBillTemplate, String currentPreferenceInwardDepositCancelBillTemplate, PaperType currentPreferenceInwardDepositPaymentBillPaper, ItemListingStrategy currentPreferenceInwardItemListingStrategy, boolean currentPreferenceInwardMoChargeCalculateInitialTime, PaperType currentPreferenceInwardServiceBillPaperType, String currentPreferenceLogoName, boolean currentPreferenceMembershipExpires, String currentPreferenceMicroBiologyFont, boolean currentPreferenceNeedAreaForPatientRegistration, boolean currentPreferenceNeedNicForPatientRegistration, boolean currentPreferenceNeedPhoneNumberForPatientRegistration, Integer currentPreferenceNumberOfCCBillCopies, Integer currentPreferenceNumberOfChannellingBillCopies, Integer currentPreferenceNumberOfOPDBillCopies, PaperType currentPreferenceOpdBillPaperType, String currentPreferenceOpdBillTemplate, ItemListingStrategy currentPreferenceOpdItemListingStrategy, boolean currentPreferenceOpdSettleWithoutCashTendered, boolean currentPreferenceOpdSettleWithoutPatientArea, boolean currentPreferenceOpdSettleWithoutPatientPhoneNumber, boolean currentPreferenceOpdSettleWithoutReferralDetails, boolean currentPreferencePartialPaymentOfOpdBillsAllowed, boolean currentPreferencePartialPaymentOfOpdPreBillsAllowed, boolean currentPreferencePartialPaymentOfPharmacyBillsAllowed, boolean currentPreferencePharmacyBillPrabodha, boolean currentPreferencePharmacyBillWithOutItem, boolean currentPreferencePharmayPurchaseWithLastRate, Boolean currentPreferencePrintBarcodeInOpdBill, boolean currentPreferenceSendSmsOnChannelBooking, boolean currentPreferenceSendSmsOnChannelBookingCancellation, boolean currentPreferenceSendSmsOnChannelBookingCompletion, boolean currentPreferenceSendSmsOnChannelBookingDocterPayment, boolean currentPreferenceSendSmsOnChannelBookingNoShow, boolean currentPreferenceSendSmsOnChannelDoctorArrival, Boolean currentPreferenceSentDailySmsSummeryForReferringDoctors, Boolean currentPreferenceSentEmailWithInvestigationReportApproval, Boolean currentPreferenceSentSmsWithInvestigationRequestApproval, boolean currentPreferenceShowBarCodeInChannelBookingBill, boolean currentPreferenceShowBillWiseDetails, boolean currentPreferenceShowOnlyMarkedDoctors, String currentPreferenceSmsTemplateForChannelBooking, String currentPreferenceSmsTemplateForChannelBookingCancellation, String currentPreferenceSmsTemplateForChannelBookingCompletion, String currentPreferenceSmsTemplateForChannelBookingDoctorPayment, String currentPreferenceSmsTemplateForChannelBookingNoShow, String currentPreferenceSmsTemplateForChannelDoctorArrival, boolean currentPreferenceTranferNetTotalbyRetailRate, String department, PaperType departmentPreferencePharmacyBillPaperType, String departmentPreferencePharmacyWholesaleBillTemplate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/loggableDepartments")
    public ResponseEntity<List<Map<String, String>>> apiSessioncontrollerLoggabledepartments() {
        SessionController bean = sessionControllerProvider.getObject();
        var optionSource = bean.getLoggableDepartments();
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

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/sessionController/loggableSubDepartments")
    public ResponseEntity<List<Map<String, String>>> apiSessioncontrollerLoggablesubdepartments() {
        SessionController bean = sessionControllerProvider.getObject();
        var optionSource = bean.getLoggableSubDepartments();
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

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/navigateToManageOwnWebUserPreferences")
    public ResponseEntity<Void> apiSessioncontrollerNavigatetomanageownwebuserpreferences() {
        SessionController bean = sessionControllerProvider.getObject();
        bean.navigateToManageOwnWebUserPreferences();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/changePassword")
    public ResponseEntity<Void> apiSessioncontrollerChangepassword(@RequestBody SessionControllerChangePasswordRequest body) {
        SessionController bean = sessionControllerProvider.getObject();
        bean.setNewPasswordConfirm(body.newPasswordConfirm());
        bean.setOldPassword(body.oldPassword());
        bean.setPassword(body.password());
        bean.changePassword();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SessionControllerChangePasswordRequest(String newPasswordConfirm, String oldPassword, String password) {}

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/applicationPreference")
    public ResponseEntity<SessionControllerApplicationPreferenceView> apiSessioncontrollerApplicationpreference() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(toSessionControllerApplicationPreferenceView(bean.getApplicationPreference(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SessionControllerApplicationPreferenceView(@JsonInclude(JsonInclude.Include.NON_NULL) String inwardAddmissionStatemenetEnglish, @JsonInclude(JsonInclude.Include.NON_NULL) String inwardAddmissionStatemenetSinhala, @JsonInclude(JsonInclude.Include.NON_NULL) String loggingHeader, @JsonInclude(JsonInclude.Include.NON_NULL) String loggingText, @JsonInclude(JsonInclude.Include.NON_NULL) String logoUrl, @JsonInclude(JsonInclude.Include.NON_NULL) String smsMessageParameterName, @JsonInclude(JsonInclude.Include.NON_NULL) String smsPassword, @JsonInclude(JsonInclude.Include.NON_NULL) String smsPasswordParameterName, @JsonInclude(JsonInclude.Include.NON_NULL) String smsPhoneNumberParameterName, @JsonInclude(JsonInclude.Include.NON_NULL) String smsUserAlias, @JsonInclude(JsonInclude.Include.NON_NULL) String smsUserAliasParameterName, @JsonInclude(JsonInclude.Include.NON_NULL) String smsUsername, @JsonInclude(JsonInclude.Include.NON_NULL) String smsUsernameParameterName) {}

    private static SessionControllerApplicationPreferenceView toSessionControllerApplicationPreferenceView(UserPreference source, ApplicationGates gates) {
        return source == null ? null : new SessionControllerApplicationPreferenceView(gates.g62() ? (source.getInwardAddmissionStatemenetEnglish()) : null, gates.g63() ? (source.getInwardAddmissionStatemenetSinhala()) : null, gates.g7() ? (source.getLoggingHeader()) : null, gates.g8() ? (source.getLoggingText()) : null, gates.g9() ? (source.getLogoUrl()) : null, gates.g1023() ? (source.getSmsMessageParameterName()) : null, gates.g1023() ? (source.getSmsPassword()) : null, gates.g1023() ? (source.getSmsPasswordParameterName()) : null, gates.g1023() ? (source.getSmsPhoneNumberParameterName()) : null, gates.g1023() ? (source.getSmsUserAlias()) : null, gates.g1023() ? (source.getSmsUserAliasParameterName()) : null, gates.g1023() ? (source.getSmsUsername()) : null, gates.g1023() ? (source.getSmsUsernameParameterName()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/sessionController/generateOpdBillTemplate")
    public ResponseEntity<Void> apiSessioncontrollerGenerateopdbilltemplate(@RequestBody SessionControllerGenerateOpdBillTemplateRequest body) {
        SessionController bean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = enumControllerBean.getCcItemListingStrategys();
            if (body.currentPreferenceCcItemListingStrategy() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceCcItemListingStrategy()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaperTypes();
            if (body.currentPreferenceChannelBillPaperType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceChannelBillPaperType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsForChannel();
            if (body.currentPreferenceChannellingPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceChannellingPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getInwardItemListingStrategys();
            if (body.currentPreferenceInwardItemListingStrategy() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceInwardItemListingStrategy()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getItemListingStrategys();
            if (body.currentPreferenceOpdItemListingStrategy() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceOpdItemListingStrategy()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = bean.getLoggableDepartments();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaperTypes();
            if (body.departmentPreferencePharmacyBillPaperType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.departmentPreferencePharmacyBillPaperType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrentPreference().setApplicationInstitution(body.currentPreferenceApplicationInstitution());
        bean.getCurrentPreference().setBhtNumberWithOutAdmissionType(body.currentPreferenceBhtNumberWithOutAdmissionType());
        bean.getCurrentPreference().setBhtNumberWithYear(body.currentPreferenceBhtNumberWithYear());
        bean.getCurrentPreference().setCanSettleOpdBillWithInvestigationsWithoutReferringDoctor(body.currentPreferenceCanSettleOpdBillWithInvestigationsWithoutReferringDoctor());
        bean.getCurrentPreference().setCcItemListingStrategy(body.currentPreferenceCcItemListingStrategy());
        bean.getCurrentPreference().setChannelBillDouble(body.currentPreferenceChannelBillDouble());
        bean.getCurrentPreference().setChannelBillPaperType(body.currentPreferenceChannelBillPaperType());
        bean.getCurrentPreference().setChannelSettleWithoutPatientPhoneNumber(body.currentPreferenceChannelSettleWithoutPatientPhoneNumber());
        bean.getCurrentPreference().setChannelWithOutReferenceNumber(body.currentPreferenceChannelWithOutReferenceNumber());
        bean.getCurrentPreference().setChannelingBillHeaderTemplate(body.currentPreferenceChannelingBillHeaderTemplate());
        bean.getCurrentPreference().setChannellingPaymentMethod(body.currentPreferenceChannellingPaymentMethod());
        bean.getCurrentPreference().setCheckPaymentSchemeValidation(body.currentPreferenceCheckPaymentSchemeValidation());
        bean.getCurrentPreference().setDepNumGenFromToDepartment(body.currentPreferenceDepNumGenFromToDepartment());
        bean.getCurrentPreference().setFamilyMembership(body.currentPreferenceFamilyMembership());
        bean.getCurrentPreference().setFiveFivePaperWithHeadings(body.currentPreferenceFiveFivePaperWithHeadings());
        bean.getCurrentPreference().setGenarateOpdTokenNumbersToCounterWise(body.currentPreferenceGenarateOpdTokenNumbersToCounterWise());
        bean.getCurrentPreference().setGrnBillDetailed(body.currentPreferenceGrnBillDetailed());
        bean.getCurrentPreference().setInpatientFinalBillPrintHeader(body.currentPreferenceInpatientFinalBillPrintHeader());
        bean.getCurrentPreference().setInwardAddServiceBillTimeCheck(body.currentPreferenceInwardAddServiceBillTimeCheck());
        bean.getCurrentPreference().setInwardChangeAdmissionFee(body.currentPreferenceInwardChangeAdmissionFee());
        bean.getCurrentPreference().setInwardDepositBillTemplate(body.currentPreferenceInwardDepositBillTemplate());
        bean.getCurrentPreference().setInwardDepositCancelBillTemplate(body.currentPreferenceInwardDepositCancelBillTemplate());
        bean.getCurrentPreference().setInwardDepositPaymentBillPaper(body.currentPreferenceInwardDepositPaymentBillPaper());
        bean.getCurrentPreference().setInwardItemListingStrategy(body.currentPreferenceInwardItemListingStrategy());
        bean.getCurrentPreference().setInwardMoChargeCalculateInitialTime(body.currentPreferenceInwardMoChargeCalculateInitialTime());
        bean.getCurrentPreference().setInwardServiceBillPaperType(body.currentPreferenceInwardServiceBillPaperType());
        bean.getCurrentPreference().setLogoName(body.currentPreferenceLogoName());
        bean.getCurrentPreference().setMembershipExpires(body.currentPreferenceMembershipExpires());
        bean.getCurrentPreference().setMicroBiologyFont(body.currentPreferenceMicroBiologyFont());
        bean.getCurrentPreference().setNeedAreaForPatientRegistration(body.currentPreferenceNeedAreaForPatientRegistration());
        bean.getCurrentPreference().setNeedNicForPatientRegistration(body.currentPreferenceNeedNicForPatientRegistration());
        bean.getCurrentPreference().setNeedPhoneNumberForPatientRegistration(body.currentPreferenceNeedPhoneNumberForPatientRegistration());
        bean.getCurrentPreference().setNumberOfCCBillCopies(body.currentPreferenceNumberOfCCBillCopies());
        bean.getCurrentPreference().setNumberOfChannellingBillCopies(body.currentPreferenceNumberOfChannellingBillCopies());
        bean.getCurrentPreference().setNumberOfOPDBillCopies(body.currentPreferenceNumberOfOPDBillCopies());
        bean.getCurrentPreference().setOpdBillPaperType(body.currentPreferenceOpdBillPaperType());
        bean.getCurrentPreference().setOpdBillTemplate(body.currentPreferenceOpdBillTemplate());
        bean.getCurrentPreference().setOpdItemListingStrategy(body.currentPreferenceOpdItemListingStrategy());
        bean.getCurrentPreference().setOpdSettleWithoutCashTendered(body.currentPreferenceOpdSettleWithoutCashTendered());
        bean.getCurrentPreference().setOpdSettleWithoutPatientArea(body.currentPreferenceOpdSettleWithoutPatientArea());
        bean.getCurrentPreference().setOpdSettleWithoutPatientPhoneNumber(body.currentPreferenceOpdSettleWithoutPatientPhoneNumber());
        bean.getCurrentPreference().setOpdSettleWithoutReferralDetails(body.currentPreferenceOpdSettleWithoutReferralDetails());
        bean.getCurrentPreference().setPartialPaymentOfOpdBillsAllowed(body.currentPreferencePartialPaymentOfOpdBillsAllowed());
        bean.getCurrentPreference().setPartialPaymentOfOpdPreBillsAllowed(body.currentPreferencePartialPaymentOfOpdPreBillsAllowed());
        bean.getCurrentPreference().setPartialPaymentOfPharmacyBillsAllowed(body.currentPreferencePartialPaymentOfPharmacyBillsAllowed());
        bean.getCurrentPreference().setPharmacyBillPrabodha(body.currentPreferencePharmacyBillPrabodha());
        bean.getCurrentPreference().setPharmacyBillWithOutItem(body.currentPreferencePharmacyBillWithOutItem());
        bean.getCurrentPreference().setPharmayPurchaseWithLastRate(body.currentPreferencePharmayPurchaseWithLastRate());
        bean.getCurrentPreference().setPrintBarcodeInOpdBill(body.currentPreferencePrintBarcodeInOpdBill());
        bean.getCurrentPreference().setSendSmsOnChannelBooking(body.currentPreferenceSendSmsOnChannelBooking());
        bean.getCurrentPreference().setSendSmsOnChannelBookingCancellation(body.currentPreferenceSendSmsOnChannelBookingCancellation());
        bean.getCurrentPreference().setSendSmsOnChannelBookingCompletion(body.currentPreferenceSendSmsOnChannelBookingCompletion());
        bean.getCurrentPreference().setSendSmsOnChannelBookingDocterPayment(body.currentPreferenceSendSmsOnChannelBookingDocterPayment());
        bean.getCurrentPreference().setSendSmsOnChannelBookingNoShow(body.currentPreferenceSendSmsOnChannelBookingNoShow());
        bean.getCurrentPreference().setSendSmsOnChannelDoctorArrival(body.currentPreferenceSendSmsOnChannelDoctorArrival());
        bean.getCurrentPreference().setSentDailySmsSummeryForReferringDoctors(body.currentPreferenceSentDailySmsSummeryForReferringDoctors());
        bean.getCurrentPreference().setSentEmailWithInvestigationReportApproval(body.currentPreferenceSentEmailWithInvestigationReportApproval());
        bean.getCurrentPreference().setSentSmsWithInvestigationRequestApproval(body.currentPreferenceSentSmsWithInvestigationRequestApproval());
        bean.getCurrentPreference().setShowBarCodeInChannelBookingBill(body.currentPreferenceShowBarCodeInChannelBookingBill());
        bean.getCurrentPreference().setShowBillWiseDetails(body.currentPreferenceShowBillWiseDetails());
        bean.getCurrentPreference().setShowOnlyMarkedDoctors(body.currentPreferenceShowOnlyMarkedDoctors());
        bean.getCurrentPreference().setSmsTemplateForChannelBooking(body.currentPreferenceSmsTemplateForChannelBooking());
        bean.getCurrentPreference().setSmsTemplateForChannelBookingCancellation(body.currentPreferenceSmsTemplateForChannelBookingCancellation());
        bean.getCurrentPreference().setSmsTemplateForChannelBookingCompletion(body.currentPreferenceSmsTemplateForChannelBookingCompletion());
        bean.getCurrentPreference().setSmsTemplateForChannelBookingDoctorPayment(body.currentPreferenceSmsTemplateForChannelBookingDoctorPayment());
        bean.getCurrentPreference().setSmsTemplateForChannelBookingNoShow(body.currentPreferenceSmsTemplateForChannelBookingNoShow());
        bean.getCurrentPreference().setSmsTemplateForChannelDoctorArrival(body.currentPreferenceSmsTemplateForChannelDoctorArrival());
        bean.getCurrentPreference().setTranferNetTotalbyRetailRate(body.currentPreferenceTranferNetTotalbyRetailRate());
        bean.setDepartment(convertedDepartment);
        bean.getDepartmentPreference().setPharmacyBillPaperType(body.departmentPreferencePharmacyBillPaperType());
        bean.getDepartmentPreference().setPharmacyWholesaleBillTemplate(body.departmentPreferencePharmacyWholesaleBillTemplate());
        bean.generateOpdBillTemplate();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SessionControllerGenerateOpdBillTemplateRequest(ApplicationInstitution currentPreferenceApplicationInstitution, boolean currentPreferenceBhtNumberWithOutAdmissionType, boolean currentPreferenceBhtNumberWithYear, Boolean currentPreferenceCanSettleOpdBillWithInvestigationsWithoutReferringDoctor, ItemListingStrategy currentPreferenceCcItemListingStrategy, boolean currentPreferenceChannelBillDouble, PaperType currentPreferenceChannelBillPaperType, boolean currentPreferenceChannelSettleWithoutPatientPhoneNumber, boolean currentPreferenceChannelWithOutReferenceNumber, String currentPreferenceChannelingBillHeaderTemplate, PaymentMethod currentPreferenceChannellingPaymentMethod, boolean currentPreferenceCheckPaymentSchemeValidation, boolean currentPreferenceDepNumGenFromToDepartment, boolean currentPreferenceFamilyMembership, boolean currentPreferenceFiveFivePaperWithHeadings, boolean currentPreferenceGenarateOpdTokenNumbersToCounterWise, boolean currentPreferenceGrnBillDetailed, String currentPreferenceInpatientFinalBillPrintHeader, boolean currentPreferenceInwardAddServiceBillTimeCheck, boolean currentPreferenceInwardChangeAdmissionFee, String currentPreferenceInwardDepositBillTemplate, String currentPreferenceInwardDepositCancelBillTemplate, PaperType currentPreferenceInwardDepositPaymentBillPaper, ItemListingStrategy currentPreferenceInwardItemListingStrategy, boolean currentPreferenceInwardMoChargeCalculateInitialTime, PaperType currentPreferenceInwardServiceBillPaperType, String currentPreferenceLogoName, boolean currentPreferenceMembershipExpires, String currentPreferenceMicroBiologyFont, boolean currentPreferenceNeedAreaForPatientRegistration, boolean currentPreferenceNeedNicForPatientRegistration, boolean currentPreferenceNeedPhoneNumberForPatientRegistration, Integer currentPreferenceNumberOfCCBillCopies, Integer currentPreferenceNumberOfChannellingBillCopies, Integer currentPreferenceNumberOfOPDBillCopies, PaperType currentPreferenceOpdBillPaperType, String currentPreferenceOpdBillTemplate, ItemListingStrategy currentPreferenceOpdItemListingStrategy, boolean currentPreferenceOpdSettleWithoutCashTendered, boolean currentPreferenceOpdSettleWithoutPatientArea, boolean currentPreferenceOpdSettleWithoutPatientPhoneNumber, boolean currentPreferenceOpdSettleWithoutReferralDetails, boolean currentPreferencePartialPaymentOfOpdBillsAllowed, boolean currentPreferencePartialPaymentOfOpdPreBillsAllowed, boolean currentPreferencePartialPaymentOfPharmacyBillsAllowed, boolean currentPreferencePharmacyBillPrabodha, boolean currentPreferencePharmacyBillWithOutItem, boolean currentPreferencePharmayPurchaseWithLastRate, Boolean currentPreferencePrintBarcodeInOpdBill, boolean currentPreferenceSendSmsOnChannelBooking, boolean currentPreferenceSendSmsOnChannelBookingCancellation, boolean currentPreferenceSendSmsOnChannelBookingCompletion, boolean currentPreferenceSendSmsOnChannelBookingDocterPayment, boolean currentPreferenceSendSmsOnChannelBookingNoShow, boolean currentPreferenceSendSmsOnChannelDoctorArrival, Boolean currentPreferenceSentDailySmsSummeryForReferringDoctors, Boolean currentPreferenceSentEmailWithInvestigationReportApproval, Boolean currentPreferenceSentSmsWithInvestigationRequestApproval, boolean currentPreferenceShowBarCodeInChannelBookingBill, boolean currentPreferenceShowBillWiseDetails, boolean currentPreferenceShowOnlyMarkedDoctors, String currentPreferenceSmsTemplateForChannelBooking, String currentPreferenceSmsTemplateForChannelBookingCancellation, String currentPreferenceSmsTemplateForChannelBookingCompletion, String currentPreferenceSmsTemplateForChannelBookingDoctorPayment, String currentPreferenceSmsTemplateForChannelBookingNoShow, String currentPreferenceSmsTemplateForChannelDoctorArrival, boolean currentPreferenceTranferNetTotalbyRetailRate, String department, PaperType departmentPreferencePharmacyBillPaperType, String departmentPreferencePharmacyWholesaleBillTemplate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/toManageApplicationPreferences")
    public ResponseEntity<Void> apiSessioncontrollerTomanageapplicationpreferences() {
        SessionController bean = sessionControllerProvider.getObject();
        bean.toManageApplicationPreferences();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/billNo")
    public ResponseEntity<String> apiSessioncontrollerBillno() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillNo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/sessionController/email")
    public ResponseEntity<String> apiSessioncontrollerEmail() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEmail());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/phoneNo")
    public ResponseEntity<String> apiSessioncontrollerPhoneno() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPhoneNo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/sessionController/newUserName")
    public ResponseEntity<String> apiSessioncontrollerNewusername() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewUserName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/loggedPreference")
    public ResponseEntity<SessionControllerLoggedPreferenceView> apiSessioncontrollerLoggedpreference() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(toSessionControllerLoggedPreferenceView(bean.getLoggedPreference(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SessionControllerLoggedPreferenceView(@JsonInclude(JsonInclude.Include.NON_NULL) String pharmacyBillFooter) {}

    private static SessionControllerLoggedPreferenceView toSessionControllerLoggedPreferenceView(UserPreference source, ApplicationGates gates) {
        return source == null ? null : new SessionControllerLoggedPreferenceView(gates.g56() ? (source.getPharmacyBillFooter()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/selectDepartment")
    public ResponseEntity<?> apiSessioncontrollerSelectdepartment(@RequestBody SessionControllerSelectDepartmentRequest body) {
        SessionController bean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = bean.getDepartments();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.department() == null || body.department().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setDepartment(convertedDepartment);
        bean.selectDepartment();
        return ResponseEntity.ok(new CommandAnswer(UiEffects.current().messages(), UiEffects.current().open(), UiEffects.current().close(), UiEffects.current().updates(), null, null));
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SessionControllerSelectDepartmentRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/sessionController/newPersonName")
    public ResponseEntity<String> apiSessioncontrollerNewpersonname() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNewPersonName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/sessionController/telNo")
    public ResponseEntity<String> apiSessioncontrollerTelno() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTelNo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/userName")
    public ResponseEntity<String> apiSessioncontrollerUsername() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUserName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/password")
    public ResponseEntity<String> apiSessioncontrollerPassword() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPassword());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/selectDepartmentForChannelingTabView")
    public ResponseEntity<?> apiSessioncontrollerSelectdepartmentforchannelingtabview(@RequestBody SessionControllerSelectDepartmentForChannelingTabViewRequest body) {
        SessionController bean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = bean.getDepartments();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        // TODO(required_default_message_text_not_carried: client_id_not_proven)
        if (body.department() == null || body.department().isEmpty()) { UiEffects.current().invalid(null, new jakarta.faces.application.FacesMessage(jakarta.faces.application.FacesMessage.SEVERITY_ERROR, null, null)); }
        if (UiEffects.current().validationFailed()) {
            return ResponseEntity.unprocessableEntity().body(new CommandAnswer(UiEffects.current().messages(), null, null, null, null, null));
        }
        bean.setDepartment(convertedDepartment);
        bean.selectDepartmentForChannelingTabView();
        return ResponseEntity.ok(new CommandAnswer(UiEffects.current().messages(), UiEffects.current().open(), UiEffects.current().close(), UiEffects.current().updates(), null, null));
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SessionControllerSelectDepartmentForChannelingTabViewRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/userPreference")
    public ResponseEntity<SessionControllerUserPreferenceView> apiSessioncontrollerUserpreference() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(toSessionControllerUserPreferenceView(bean.getUserPreference(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SessionControllerUserPreferenceView(@JsonInclude(JsonInclude.Include.NON_NULL) String pharmacyBillFooter) {}

    private static SessionControllerUserPreferenceView toSessionControllerUserPreferenceView(UserPreference source, ApplicationGates gates) {
        return source == null ? null : new SessionControllerUserPreferenceView(gates.g51() ? (source.getPharmacyBillFooter()) : null);
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: served_getter_body_stubbed: /api/sessionController/logoutPageUrl -> com.divudi.bean.common.SessionController.getLogoutPageUrl)
    @GetMapping("/api/sessionController/logoutPageUrl")
    public ResponseEntity<?> apiSessioncontrollerLogoutpageurl() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("getter body not carried for /api/sessionController/logoutPageUrl (served_getter_body_stubbed)");
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/sessionController/toLoginFromWeb")
    public ResponseEntity<Void> apiSessioncontrollerTologinfromweb() {
        SessionController bean = sessionControllerProvider.getObject();
        bean.toLoginFromWeb();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/toManageIntitutionPreferences")
    public ResponseEntity<Void> apiSessioncontrollerTomanageintitutionpreferences() {
        SessionController bean = sessionControllerProvider.getObject();
        bean.toManageIntitutionPreferences();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/departmentName")
    public ResponseEntity<String> apiSessioncontrollerDepartmentname() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDepartmentName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/update")
    public ResponseEntity<Void> apiSessioncontrollerUpdate() {
        SessionController bean = sessionControllerProvider.getObject();
        bean.update();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/navigateToLoginPage")
    public ResponseEntity<Void> apiSessioncontrollerNavigatetologinpage() {
        SessionController bean = sessionControllerProvider.getObject();
        bean.navigateToLoginPage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/sessionController/fillCurrentPreferences")
    public ResponseEntity<Void> apiSessioncontrollerFillcurrentpreferences(@RequestBody SessionControllerFillCurrentPreferencesRequest body) {
        SessionController bean = sessionControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        {
            var allowedOptions = enumControllerBean.getCcItemListingStrategys();
            if (body.currentPreferenceCcItemListingStrategy() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceCcItemListingStrategy()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaperTypes();
            if (body.currentPreferenceChannelBillPaperType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceChannelBillPaperType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsForChannel();
            if (body.currentPreferenceChannellingPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceChannellingPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getInwardItemListingStrategys();
            if (body.currentPreferenceInwardItemListingStrategy() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceInwardItemListingStrategy()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getItemListingStrategys();
            if (body.currentPreferenceOpdItemListingStrategy() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.currentPreferenceOpdItemListingStrategy()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = bean.getLoggableDepartments();
            if (convertedDepartment != null && (allowedOptions == null || !allowedOptions.contains(convertedDepartment))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = enumControllerBean.getPaperTypes();
            if (body.departmentPreferencePharmacyBillPaperType() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.departmentPreferencePharmacyBillPaperType()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getCurrentPreference().setApplicationInstitution(body.currentPreferenceApplicationInstitution());
        bean.getCurrentPreference().setBhtNumberWithOutAdmissionType(body.currentPreferenceBhtNumberWithOutAdmissionType());
        bean.getCurrentPreference().setBhtNumberWithYear(body.currentPreferenceBhtNumberWithYear());
        bean.getCurrentPreference().setCanSettleOpdBillWithInvestigationsWithoutReferringDoctor(body.currentPreferenceCanSettleOpdBillWithInvestigationsWithoutReferringDoctor());
        bean.getCurrentPreference().setCcItemListingStrategy(body.currentPreferenceCcItemListingStrategy());
        bean.getCurrentPreference().setChannelBillDouble(body.currentPreferenceChannelBillDouble());
        bean.getCurrentPreference().setChannelBillPaperType(body.currentPreferenceChannelBillPaperType());
        bean.getCurrentPreference().setChannelSettleWithoutPatientPhoneNumber(body.currentPreferenceChannelSettleWithoutPatientPhoneNumber());
        bean.getCurrentPreference().setChannelWithOutReferenceNumber(body.currentPreferenceChannelWithOutReferenceNumber());
        bean.getCurrentPreference().setChannelingBillHeaderTemplate(body.currentPreferenceChannelingBillHeaderTemplate());
        bean.getCurrentPreference().setChannellingPaymentMethod(body.currentPreferenceChannellingPaymentMethod());
        bean.getCurrentPreference().setCheckPaymentSchemeValidation(body.currentPreferenceCheckPaymentSchemeValidation());
        bean.getCurrentPreference().setDepNumGenFromToDepartment(body.currentPreferenceDepNumGenFromToDepartment());
        bean.getCurrentPreference().setFamilyMembership(body.currentPreferenceFamilyMembership());
        bean.getCurrentPreference().setFiveFivePaperWithHeadings(body.currentPreferenceFiveFivePaperWithHeadings());
        bean.getCurrentPreference().setGenarateOpdTokenNumbersToCounterWise(body.currentPreferenceGenarateOpdTokenNumbersToCounterWise());
        bean.getCurrentPreference().setGrnBillDetailed(body.currentPreferenceGrnBillDetailed());
        bean.getCurrentPreference().setInpatientFinalBillPrintHeader(body.currentPreferenceInpatientFinalBillPrintHeader());
        bean.getCurrentPreference().setInwardAddServiceBillTimeCheck(body.currentPreferenceInwardAddServiceBillTimeCheck());
        bean.getCurrentPreference().setInwardChangeAdmissionFee(body.currentPreferenceInwardChangeAdmissionFee());
        bean.getCurrentPreference().setInwardDepositBillTemplate(body.currentPreferenceInwardDepositBillTemplate());
        bean.getCurrentPreference().setInwardDepositCancelBillTemplate(body.currentPreferenceInwardDepositCancelBillTemplate());
        bean.getCurrentPreference().setInwardDepositPaymentBillPaper(body.currentPreferenceInwardDepositPaymentBillPaper());
        bean.getCurrentPreference().setInwardItemListingStrategy(body.currentPreferenceInwardItemListingStrategy());
        bean.getCurrentPreference().setInwardMoChargeCalculateInitialTime(body.currentPreferenceInwardMoChargeCalculateInitialTime());
        bean.getCurrentPreference().setInwardServiceBillPaperType(body.currentPreferenceInwardServiceBillPaperType());
        bean.getCurrentPreference().setLogoName(body.currentPreferenceLogoName());
        bean.getCurrentPreference().setMembershipExpires(body.currentPreferenceMembershipExpires());
        bean.getCurrentPreference().setMicroBiologyFont(body.currentPreferenceMicroBiologyFont());
        bean.getCurrentPreference().setNeedAreaForPatientRegistration(body.currentPreferenceNeedAreaForPatientRegistration());
        bean.getCurrentPreference().setNeedNicForPatientRegistration(body.currentPreferenceNeedNicForPatientRegistration());
        bean.getCurrentPreference().setNeedPhoneNumberForPatientRegistration(body.currentPreferenceNeedPhoneNumberForPatientRegistration());
        bean.getCurrentPreference().setNumberOfCCBillCopies(body.currentPreferenceNumberOfCCBillCopies());
        bean.getCurrentPreference().setNumberOfChannellingBillCopies(body.currentPreferenceNumberOfChannellingBillCopies());
        bean.getCurrentPreference().setNumberOfOPDBillCopies(body.currentPreferenceNumberOfOPDBillCopies());
        bean.getCurrentPreference().setOpdBillPaperType(body.currentPreferenceOpdBillPaperType());
        bean.getCurrentPreference().setOpdBillTemplate(body.currentPreferenceOpdBillTemplate());
        bean.getCurrentPreference().setOpdItemListingStrategy(body.currentPreferenceOpdItemListingStrategy());
        bean.getCurrentPreference().setOpdSettleWithoutCashTendered(body.currentPreferenceOpdSettleWithoutCashTendered());
        bean.getCurrentPreference().setOpdSettleWithoutPatientArea(body.currentPreferenceOpdSettleWithoutPatientArea());
        bean.getCurrentPreference().setOpdSettleWithoutPatientPhoneNumber(body.currentPreferenceOpdSettleWithoutPatientPhoneNumber());
        bean.getCurrentPreference().setOpdSettleWithoutReferralDetails(body.currentPreferenceOpdSettleWithoutReferralDetails());
        bean.getCurrentPreference().setPartialPaymentOfOpdBillsAllowed(body.currentPreferencePartialPaymentOfOpdBillsAllowed());
        bean.getCurrentPreference().setPartialPaymentOfOpdPreBillsAllowed(body.currentPreferencePartialPaymentOfOpdPreBillsAllowed());
        bean.getCurrentPreference().setPartialPaymentOfPharmacyBillsAllowed(body.currentPreferencePartialPaymentOfPharmacyBillsAllowed());
        bean.getCurrentPreference().setPharmacyBillPrabodha(body.currentPreferencePharmacyBillPrabodha());
        bean.getCurrentPreference().setPharmacyBillWithOutItem(body.currentPreferencePharmacyBillWithOutItem());
        bean.getCurrentPreference().setPharmayPurchaseWithLastRate(body.currentPreferencePharmayPurchaseWithLastRate());
        bean.getCurrentPreference().setPrintBarcodeInOpdBill(body.currentPreferencePrintBarcodeInOpdBill());
        bean.getCurrentPreference().setSendSmsOnChannelBooking(body.currentPreferenceSendSmsOnChannelBooking());
        bean.getCurrentPreference().setSendSmsOnChannelBookingCancellation(body.currentPreferenceSendSmsOnChannelBookingCancellation());
        bean.getCurrentPreference().setSendSmsOnChannelBookingCompletion(body.currentPreferenceSendSmsOnChannelBookingCompletion());
        bean.getCurrentPreference().setSendSmsOnChannelBookingDocterPayment(body.currentPreferenceSendSmsOnChannelBookingDocterPayment());
        bean.getCurrentPreference().setSendSmsOnChannelBookingNoShow(body.currentPreferenceSendSmsOnChannelBookingNoShow());
        bean.getCurrentPreference().setSendSmsOnChannelDoctorArrival(body.currentPreferenceSendSmsOnChannelDoctorArrival());
        bean.getCurrentPreference().setSentDailySmsSummeryForReferringDoctors(body.currentPreferenceSentDailySmsSummeryForReferringDoctors());
        bean.getCurrentPreference().setSentEmailWithInvestigationReportApproval(body.currentPreferenceSentEmailWithInvestigationReportApproval());
        bean.getCurrentPreference().setSentSmsWithInvestigationRequestApproval(body.currentPreferenceSentSmsWithInvestigationRequestApproval());
        bean.getCurrentPreference().setShowBarCodeInChannelBookingBill(body.currentPreferenceShowBarCodeInChannelBookingBill());
        bean.getCurrentPreference().setShowBillWiseDetails(body.currentPreferenceShowBillWiseDetails());
        bean.getCurrentPreference().setShowOnlyMarkedDoctors(body.currentPreferenceShowOnlyMarkedDoctors());
        bean.getCurrentPreference().setSmsTemplateForChannelBooking(body.currentPreferenceSmsTemplateForChannelBooking());
        bean.getCurrentPreference().setSmsTemplateForChannelBookingCancellation(body.currentPreferenceSmsTemplateForChannelBookingCancellation());
        bean.getCurrentPreference().setSmsTemplateForChannelBookingCompletion(body.currentPreferenceSmsTemplateForChannelBookingCompletion());
        bean.getCurrentPreference().setSmsTemplateForChannelBookingDoctorPayment(body.currentPreferenceSmsTemplateForChannelBookingDoctorPayment());
        bean.getCurrentPreference().setSmsTemplateForChannelBookingNoShow(body.currentPreferenceSmsTemplateForChannelBookingNoShow());
        bean.getCurrentPreference().setSmsTemplateForChannelDoctorArrival(body.currentPreferenceSmsTemplateForChannelDoctorArrival());
        bean.getCurrentPreference().setTranferNetTotalbyRetailRate(body.currentPreferenceTranferNetTotalbyRetailRate());
        bean.setDepartment(convertedDepartment);
        bean.getDepartmentPreference().setPharmacyBillPaperType(body.departmentPreferencePharmacyBillPaperType());
        bean.getDepartmentPreference().setPharmacyWholesaleBillTemplate(body.departmentPreferencePharmacyWholesaleBillTemplate());
        bean.fillCurrentPreferences();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SessionControllerFillCurrentPreferencesRequest(ApplicationInstitution currentPreferenceApplicationInstitution, boolean currentPreferenceBhtNumberWithOutAdmissionType, boolean currentPreferenceBhtNumberWithYear, Boolean currentPreferenceCanSettleOpdBillWithInvestigationsWithoutReferringDoctor, ItemListingStrategy currentPreferenceCcItemListingStrategy, boolean currentPreferenceChannelBillDouble, PaperType currentPreferenceChannelBillPaperType, boolean currentPreferenceChannelSettleWithoutPatientPhoneNumber, boolean currentPreferenceChannelWithOutReferenceNumber, String currentPreferenceChannelingBillHeaderTemplate, PaymentMethod currentPreferenceChannellingPaymentMethod, boolean currentPreferenceCheckPaymentSchemeValidation, boolean currentPreferenceDepNumGenFromToDepartment, boolean currentPreferenceFamilyMembership, boolean currentPreferenceFiveFivePaperWithHeadings, boolean currentPreferenceGenarateOpdTokenNumbersToCounterWise, boolean currentPreferenceGrnBillDetailed, String currentPreferenceInpatientFinalBillPrintHeader, boolean currentPreferenceInwardAddServiceBillTimeCheck, boolean currentPreferenceInwardChangeAdmissionFee, String currentPreferenceInwardDepositBillTemplate, String currentPreferenceInwardDepositCancelBillTemplate, PaperType currentPreferenceInwardDepositPaymentBillPaper, ItemListingStrategy currentPreferenceInwardItemListingStrategy, boolean currentPreferenceInwardMoChargeCalculateInitialTime, PaperType currentPreferenceInwardServiceBillPaperType, String currentPreferenceLogoName, boolean currentPreferenceMembershipExpires, String currentPreferenceMicroBiologyFont, boolean currentPreferenceNeedAreaForPatientRegistration, boolean currentPreferenceNeedNicForPatientRegistration, boolean currentPreferenceNeedPhoneNumberForPatientRegistration, Integer currentPreferenceNumberOfCCBillCopies, Integer currentPreferenceNumberOfChannellingBillCopies, Integer currentPreferenceNumberOfOPDBillCopies, PaperType currentPreferenceOpdBillPaperType, String currentPreferenceOpdBillTemplate, ItemListingStrategy currentPreferenceOpdItemListingStrategy, boolean currentPreferenceOpdSettleWithoutCashTendered, boolean currentPreferenceOpdSettleWithoutPatientArea, boolean currentPreferenceOpdSettleWithoutPatientPhoneNumber, boolean currentPreferenceOpdSettleWithoutReferralDetails, boolean currentPreferencePartialPaymentOfOpdBillsAllowed, boolean currentPreferencePartialPaymentOfOpdPreBillsAllowed, boolean currentPreferencePartialPaymentOfPharmacyBillsAllowed, boolean currentPreferencePharmacyBillPrabodha, boolean currentPreferencePharmacyBillWithOutItem, boolean currentPreferencePharmayPurchaseWithLastRate, Boolean currentPreferencePrintBarcodeInOpdBill, boolean currentPreferenceSendSmsOnChannelBooking, boolean currentPreferenceSendSmsOnChannelBookingCancellation, boolean currentPreferenceSendSmsOnChannelBookingCompletion, boolean currentPreferenceSendSmsOnChannelBookingDocterPayment, boolean currentPreferenceSendSmsOnChannelBookingNoShow, boolean currentPreferenceSendSmsOnChannelDoctorArrival, Boolean currentPreferenceSentDailySmsSummeryForReferringDoctors, Boolean currentPreferenceSentEmailWithInvestigationReportApproval, Boolean currentPreferenceSentSmsWithInvestigationRequestApproval, boolean currentPreferenceShowBarCodeInChannelBookingBill, boolean currentPreferenceShowBillWiseDetails, boolean currentPreferenceShowOnlyMarkedDoctors, String currentPreferenceSmsTemplateForChannelBooking, String currentPreferenceSmsTemplateForChannelBookingCancellation, String currentPreferenceSmsTemplateForChannelBookingCompletion, String currentPreferenceSmsTemplateForChannelBookingDoctorPayment, String currentPreferenceSmsTemplateForChannelBookingNoShow, String currentPreferenceSmsTemplateForChannelDoctorArrival, boolean currentPreferenceTranferNetTotalbyRetailRate, String department, PaperType departmentPreferencePharmacyBillPaperType, String departmentPreferencePharmacyWholesaleBillTemplate) {}

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/paginator")
    public ResponseEntity<Boolean> apiSessioncontrollerPaginator() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaginator());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/navigateToChangePasswordByUser")
    public ResponseEntity<Void> apiSessioncontrollerNavigatetochangepasswordbyuser() {
        SessionController bean = sessionControllerProvider.getObject();
        bean.navigateToChangePasswordByUser();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/sessionController/toManageDepartmentPreferences")
    public ResponseEntity<Void> apiSessioncontrollerTomanagedepartmentpreferences() {
        SessionController bean = sessionControllerProvider.getObject();
        bean.toManageDepartmentPreferences();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/sessionController/saveUserPreferences")
    public ResponseEntity<Void> apiSessioncontrollerSaveuserpreferences() {
        SessionController bean = sessionControllerProvider.getObject();
        bean.saveUserPreferences();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/currentPreference")
    public ResponseEntity<SessionControllerCurrentPreferenceView> apiSessioncontrollerCurrentpreference() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(toSessionControllerCurrentPreferenceView(bean.getCurrentPreference(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record SessionControllerCurrentPreferenceView(@JsonInclude(JsonInclude.Include.NON_NULL) Boolean allowtoChangePaymentMethodDuringPayment, @JsonInclude(JsonInclude.Include.NON_NULL) ApplicationInstitution applicationInstitution, boolean autodisplayMenu, boolean bhtNumberWithOutAdmissionType, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean bhtNumberWithYear, Boolean canSettleOpdBillWithInvestigationsWithoutReferringDoctor, ItemListingStrategy ccItemListingStrategy, @JsonInclude(JsonInclude.Include.NON_NULL) String changeTextCasesPatientName, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean channelBillDouble, @JsonInclude(JsonInclude.Include.NON_NULL) PaperType channelBillPaperType, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean channelDoctorArivalMsgSend, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean channelSettleWithoutPatientPhoneNumber, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean channelWithOutReferenceNumber, String channelingBillHeaderTemplate, @JsonInclude(JsonInclude.Include.NON_NULL) PaymentMethod channellingPaymentMethod, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean checkPaymentSchemeValidation, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean depNumGenFromToDepartment, @JsonInclude(JsonInclude.Include.NON_NULL) String emailRegex, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean familyMembership, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean fiveFivePaperWithHeadings, boolean genarateOpdTokenNumbersToCounterWise, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean grnBillDetailed, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean hasAwebsiteAsFrontEnd, String inpatientFinalBillPrintHeader, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean institutionRestrictedBilling, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean institutionSpecificItems, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean inwardAddServiceBillTimeCheck, @JsonInclude(JsonInclude.Include.NON_NULL) String inwardAddmissionStatemenetEnglish, @JsonInclude(JsonInclude.Include.NON_NULL) String inwardAddmissionStatemenetSinhala, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean inwardChangeAdmissionFee, @JsonInclude(JsonInclude.Include.NON_NULL) String inwardDepositBillTemplate, @JsonInclude(JsonInclude.Include.NON_NULL) String inwardDepositCancelBillTemplate, PaperType inwardDepositPaymentBillPaper, ItemListingStrategy inwardItemListingStrategy, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean inwardMoChargeCalculateInitialTime, PaperType inwardServiceBillPaperType, @JsonInclude(JsonInclude.Include.NON_NULL) String lengthOfOTPIndexes, @JsonInclude(JsonInclude.Include.NON_NULL) String loggingHeader, @JsonInclude(JsonInclude.Include.NON_NULL) String loggingText, @JsonInclude(JsonInclude.Include.NON_NULL) String logoName, @JsonInclude(JsonInclude.Include.NON_NULL) String logoUrl, @JsonInclude(JsonInclude.Include.NON_NULL) String longDateFormat, @JsonInclude(JsonInclude.Include.NON_NULL) String longDateTimeFormat, @JsonInclude(JsonInclude.Include.NON_NULL) String longTimeFormat, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean membershipExpires, @JsonInclude(JsonInclude.Include.NON_NULL) String microBiologyFont, @JsonInclude(JsonInclude.Include.NON_NULL) String mobileRegex, @JsonInclude(JsonInclude.Include.NON_NULL) String nameRegex, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean needAreaForPatientRegistration, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean needNicForPatientRegistration, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean needPhoneNumberForPatientRegistration, @JsonInclude(JsonInclude.Include.NON_NULL) String nicRegex, Integer numberOfCCBillCopies, Integer numberOfChannellingBillCopies, Integer numberOfOPDBillCopies, @JsonInclude(JsonInclude.Include.NON_NULL) PaperType opdBillPaperType, String opdBillTemplate, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean opdBillingAftershiftStart, ItemListingStrategy opdItemListingStrategy, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean opdSettleWithoutCashTendered, boolean opdSettleWithoutPatientArea, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean opdSettleWithoutPatientPhoneNumber, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean opdSettleWithoutReferralDetails, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean partialPaymentOfOpdBillsAllowed, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean partialPaymentOfOpdPreBillsAllowed, boolean partialPaymentOfPharmacyBillsAllowed, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean paymentMethodAllowedInInwardMatrix, @JsonInclude(JsonInclude.Include.NON_NULL) String pharmacyBillFooter, @JsonInclude(JsonInclude.Include.NON_NULL) String pharmacyBillHeader, @JsonInclude(JsonInclude.Include.NON_NULL) PaperType pharmacyBillPaperType, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean pharmacyBillPrabodha, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean pharmacyBillWithOutItem, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean pharmayPurchaseWithLastRate, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean printBarcodeInOpdBill, boolean sendSmsOnChannelBooking, boolean sendSmsOnChannelBookingCancellation, boolean sendSmsOnChannelBookingCompletion, boolean sendSmsOnChannelBookingDocterPayment, boolean sendSmsOnChannelBookingNoShow, boolean sendSmsOnChannelDoctorArrival, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean sentDailySmsSummeryForReferringDoctors, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean sentEmailWithInvestigationReportApproval, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean sentSmsWithInvestigationRequestApproval, @JsonInclude(JsonInclude.Include.NON_NULL) String shortDateFormat, @JsonInclude(JsonInclude.Include.NON_NULL) String shortDateTimeFormat, @JsonInclude(JsonInclude.Include.NON_NULL) String shortTimeFormat, boolean showBarCodeInChannelBookingBill, boolean showBillWiseDetails, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean showOnlyMarkedDoctors, @JsonInclude(JsonInclude.Include.NON_NULL) RestAuthenticationType smsAuthenticationType, @JsonInclude(JsonInclude.Include.NON_NULL) String smsMessageParameterName, @JsonInclude(JsonInclude.Include.NON_NULL) String smsPassword, @JsonInclude(JsonInclude.Include.NON_NULL) String smsPasswordParameterName, @JsonInclude(JsonInclude.Include.NON_NULL) String smsPhoneNumberParameterName, String smsTemplateForChannelBooking, String smsTemplateForChannelBookingCancellation, String smsTemplateForChannelBookingCompletion, String smsTemplateForChannelBookingDoctorPayment, String smsTemplateForChannelBookingNoShow, String smsTemplateForChannelDoctorArrival, @JsonInclude(JsonInclude.Include.NON_NULL) String smsTemplateForOpdBillSetting, @JsonInclude(JsonInclude.Include.NON_NULL) String smsUrl, @JsonInclude(JsonInclude.Include.NON_NULL) String smsUserAlias, @JsonInclude(JsonInclude.Include.NON_NULL) String smsUserAliasParameterName, @JsonInclude(JsonInclude.Include.NON_NULL) String smsUsername, @JsonInclude(JsonInclude.Include.NON_NULL) String smsUsernameParameterName, @JsonInclude(JsonInclude.Include.NON_NULL) String themeName, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean tranferNetTotalbyRetailRate) {}

    private static SessionControllerCurrentPreferenceView toSessionControllerCurrentPreferenceView(UserPreference source, ApplicationGates gates) {
        return source == null ? null : new SessionControllerCurrentPreferenceView(gates.g12() ? (source.isAllowtoChangePaymentMethodDuringPayment()) : null, gates.g1380() ? (source.getApplicationInstitution()) : null, source.isAutodisplayMenu(), source.isBhtNumberWithOutAdmissionType(), gates.g1380() ? (source.isBhtNumberWithYear()) : null, source.getCanSettleOpdBillWithInvestigationsWithoutReferringDoctor(), source.getCcItemListingStrategy(), gates.g12() ? (source.getChangeTextCasesPatientName()) : null, gates.g1380() ? (source.isChannelBillDouble()) : null, gates.g1380() ? (source.getChannelBillPaperType()) : null, null, gates.g1380() ? (source.isChannelSettleWithoutPatientPhoneNumber()) : null, gates.g1380() ? (source.isChannelWithOutReferenceNumber()) : null, source.getChannelingBillHeaderTemplate(), gates.g1380() ? (source.getChannellingPaymentMethod()) : null, gates.g1380() ? (source.isCheckPaymentSchemeValidation()) : null, gates.g1380() ? (source.isDepNumGenFromToDepartment()) : null, gates.g12() ? (source.getEmailRegex()) : null, gates.g1380() ? (source.isFamilyMembership()) : null, gates.g1380() ? (source.isFiveFivePaperWithHeadings()) : null, source.isGenarateOpdTokenNumbersToCounterWise(), gates.g1380() ? (source.isGrnBillDetailed()) : null, gates.g12() ? (source.isHasAwebsiteAsFrontEnd()) : null, source.getInpatientFinalBillPrintHeader(), gates.g12() ? (source.isInstitutionRestrictedBilling()) : null, gates.g12() ? (source.isInstitutionSpecificItems()) : null, gates.g1380() ? (source.isInwardAddServiceBillTimeCheck()) : null, gates.g12() ? (source.getInwardAddmissionStatemenetEnglish()) : null, gates.g12() ? (source.getInwardAddmissionStatemenetSinhala()) : null, gates.g1380() ? (source.isInwardChangeAdmissionFee()) : null, gates.g1380() ? (source.getInwardDepositBillTemplate()) : null, gates.g1380() ? (source.getInwardDepositCancelBillTemplate()) : null, source.getInwardDepositPaymentBillPaper(), source.getInwardItemListingStrategy(), gates.g1380() ? (source.isInwardMoChargeCalculateInitialTime()) : null, source.getInwardServiceBillPaperType(), gates.g12() ? (source.getLengthOfOTPIndexes()) : null, gates.g12() ? (source.getLoggingHeader()) : null, gates.g12() ? (source.getLoggingText()) : null, gates.g1380() ? (source.getLogoName()) : null, gates.g12() ? (source.getLogoUrl()) : null, gates.g12() ? (source.getLongDateFormat()) : null, gates.g12() ? (source.getLongDateTimeFormat()) : null, gates.g12() ? (source.getLongTimeFormat()) : null, gates.g1380() ? (source.isMembershipExpires()) : null, gates.g1380() ? (source.getMicroBiologyFont()) : null, gates.g12() ? (source.getMobileRegex()) : null, gates.g12() ? (source.getNameRegex()) : null, gates.g1380() ? (source.isNeedAreaForPatientRegistration()) : null, gates.g1380() ? (source.isNeedNicForPatientRegistration()) : null, gates.g1380() ? (source.isNeedPhoneNumberForPatientRegistration()) : null, gates.g12() ? (source.getNicRegex()) : null, source.getNumberOfCCBillCopies(), source.getNumberOfChannellingBillCopies(), source.getNumberOfOPDBillCopies(), gates.g1380() ? (source.getOpdBillPaperType()) : null, source.getOpdBillTemplate(), gates.g12() ? (source.isOpdBillingAftershiftStart()) : null, source.getOpdItemListingStrategy(), gates.g1380() ? (source.isOpdSettleWithoutCashTendered()) : null, source.isOpdSettleWithoutPatientArea(), gates.g1380() ? (source.isOpdSettleWithoutPatientPhoneNumber()) : null, gates.g1380() ? (source.isOpdSettleWithoutReferralDetails()) : null, gates.g1380() ? (source.isPartialPaymentOfOpdBillsAllowed()) : null, gates.g1380() ? (source.isPartialPaymentOfOpdPreBillsAllowed()) : null, source.isPartialPaymentOfPharmacyBillsAllowed(), null, gates.g12() ? (source.getPharmacyBillFooter()) : null, gates.g12() ? (source.getPharmacyBillHeader()) : null, gates.g12() ? (source.getPharmacyBillPaperType()) : null, gates.g1380() ? (source.isPharmacyBillPrabodha()) : null, gates.g1380() ? (source.isPharmacyBillWithOutItem()) : null, gates.g1380() ? (source.isPharmayPurchaseWithLastRate()) : null, gates.g1380() ? (source.getPrintBarcodeInOpdBill()) : null, source.isSendSmsOnChannelBooking(), source.isSendSmsOnChannelBookingCancellation(), source.isSendSmsOnChannelBookingCompletion(), source.isSendSmsOnChannelBookingDocterPayment(), source.isSendSmsOnChannelBookingNoShow(), source.isSendSmsOnChannelDoctorArrival(), gates.g1380() ? (source.getSentDailySmsSummeryForReferringDoctors()) : null, gates.g1380() ? (source.getSentEmailWithInvestigationReportApproval()) : null, gates.g1380() ? (source.getSentSmsWithInvestigationRequestApproval()) : null, gates.g12() ? (source.getShortDateFormat()) : null, gates.g12() ? (source.getShortDateTimeFormat()) : null, gates.g12() ? (source.getShortTimeFormat()) : null, source.isShowBarCodeInChannelBookingBill(), source.isShowBillWiseDetails(), gates.g1380() ? (source.isShowOnlyMarkedDoctors()) : null, gates.g12() ? (source.getSmsAuthenticationType()) : null, gates.g12() ? (source.getSmsMessageParameterName()) : null, gates.g12() ? (source.getSmsPassword()) : null, gates.g12() ? (source.getSmsPasswordParameterName()) : null, gates.g12() ? (source.getSmsPhoneNumberParameterName()) : null, source.getSmsTemplateForChannelBooking(), source.getSmsTemplateForChannelBookingCancellation(), source.getSmsTemplateForChannelBookingCompletion(), source.getSmsTemplateForChannelBookingDoctorPayment(), source.getSmsTemplateForChannelBookingNoShow(), source.getSmsTemplateForChannelDoctorArrival(), gates.g12() ? (source.getSmsTemplateForOpdBillSetting()) : null, gates.g12() ? (source.getSmsUrl()) : null, gates.g12() ? (source.getSmsUserAlias()) : null, gates.g12() ? (source.getSmsUserAliasParameterName()) : null, gates.g12() ? (source.getSmsUsername()) : null, gates.g12() ? (source.getSmsUsernameParameterName()) : null, gates.g12() ? (source.getThemeName()) : null, gates.g1380() ? (source.isTranferNetTotalbyRetailRate()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/passwordRequirementMessage")
    public ResponseEntity<String> apiSessioncontrollerPasswordrequirementmessage() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPasswordRequirementMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.common.SessionController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/sessionController/institutionName")
    public ResponseEntity<String> apiSessioncontrollerInstitutionname() {
        SessionController bean = sessionControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInstitutionName());
    }
}
