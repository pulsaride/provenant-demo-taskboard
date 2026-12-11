package com.divudi.adapters.out.legacy.bean.clientportal;

import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;

import com.divudi.bean.common.ApplicationController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.SecurityController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.ClientAccountCreationChannel;
import com.divudi.domain.core.data.MessageType;
import com.divudi.domain.core.data.PatientRegistrationSource;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.core.entity.AppEmail;
import com.divudi.core.entity.ClientAccount;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Sms;
import com.divudi.adapters.out.legacy.core.facade.ClientAccountFacade;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.SmsFacade;
import com.divudi.domain.core.util.ClientPortalIpAllowlist;
import com.divudi.adapters.out.legacy.core.util.ClientPortalMatcher;
import com.divudi.adapters.out.legacy.core.util.ClientPortalOtpGenerator;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.EmailManagerEjb;
import com.divudi.adapters.out.legacy.ejb.SmsManagerEjb;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Named;
import jakarta.servlet.http.HttpServletRequest;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@Scope(value = "conversation", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class ClientPortalKioskRegistrationController implements Serializable {

    @Autowired
    @Lazy
    private SmsFacade smsFacade;

    @Autowired
    @Lazy
    private SmsManagerEjb smsManager;

    @Autowired
    @Lazy
    private EmailFacade emailFacade;

    @Autowired
    @Lazy
    private EmailManagerEjb emailManagerEjb;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private ClientAccountFacade clientAccountFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final SessionController sessionController;

    private final SecurityController securityController;

    private final ApplicationController applicationController;

    private boolean ipAllowed;

    private ContactType contactType = ContactType.PHONE;

    private String phoneNumber;

    private String emailAddress;

    private String enteredOtp;

    private String otp;

    private Date otpSentTime;

    private boolean otpSendSuccess;

    private boolean otpVerified;

    private List<Patient> matchedPatients;

    private ClientPortalMatcher.MatchResult matchResult;

    private Patient selectedPatient;

    private boolean creatingNewPatient;

    private Patient newPatient;

    private String password;

    private String passwordConfirm;

    private boolean registrationComplete;

    private boolean duplicateAccountBlocked;

    public ClientPortalKioskRegistrationController(ConfigOptionApplicationController configOptionApplicationController, SessionController sessionController, SecurityController securityController, ApplicationController applicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
        this.sessionController = sessionController;
        this.securityController = securityController;
        this.applicationController = applicationController;
    }

    @PostConstruct
    public void init() {
        String requestIp = resolveRequestIp();
        String allowedIpsCsv = configOptionApplicationController.getLongTextValueByKey("Client Portal - Kiosk Allowed IPs", "");
        ipAllowed = ClientPortalIpAllowlist.isAllowed(requestIp, allowedIpsCsv);
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    private String resolveRequestIp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resolveRequestIp — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getMessages)
    private void clearMessages() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearMessages — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void switchContactType(ContactType type) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for switchContactType — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void sendOtp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendOtp — see lower::lir's module docs");
    }

    private void sendPhoneOtp() {
        if (phoneNumber == null || phoneNumber.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Mobile number is required.");
            return;
        }
        if (!phoneNumber.trim().matches("^(07[0-9]{8}|\\+[1-9][0-9]{6,14})$")) {
            JsfUtil.addErrorMessage("Invalid mobile number. Enter a local number (e.g. 0712345678) or international format with country code (e.g. +447911123456).");
            return;
        }

        otp = ClientPortalOtpGenerator.generate(getOtpLength());
        otpSendSuccess = false;

        Sms sms = new Sms();
        sms.setCreatedAt(new Date());
        sms.setCreater(sessionController.getLoggedUser());
        sms.setReceipientNumber(phoneNumber);
        sms.setSendingMessage(smsBody(otp));
        sms.setPending(false);
        sms.setSmsType(MessageType.ClientPortalRegistrationOTP);
        sms.setOtp(otp);
        smsFacade.create(sms);

        Boolean sent = smsManager.sendSms(sms);
        // As in ClientPortalPhoneRegistrationController: no SMS gateway configured
        // locally always returns false; advance regardless so local dev/testing works.
        otpSendSuccess = true;
        otpSentTime = new Date();
        if (Boolean.TRUE.equals(sent)) {
            JsfUtil.addSuccessMessage("OTP sent successfully.");
        } else {
            JsfUtil.addErrorMessage("OTP SMS failed to send.");
        }
        sms.setSentSuccessfully(sent);
        smsFacade.edit(sms);
    }

    // TODO(body: retention_calls_stubbed_member:sendEmail)
    private void sendEmailOtp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendEmailOtp — see lower::lir's module docs");
    }

    public String smsBody(String otpCode) {
        String template = configOptionApplicationController.getLongTextValueByKey("Client Portal - Custom SMS Body Message for Send OTP");
        if (template != null && !template.trim().isEmpty()) {
            return template.replace("\\n", "\n").replace("{otp}", otpCode);
        }
        return "Your Client Portal registration code is " + otpCode;
    }

    public String emailBody(String otpCode) {
        String template = configOptionApplicationController.getLongTextValueByKey("Client Portal - Custom Email Body Message for Send OTP");
        if (template != null && !template.trim().isEmpty()) {
            return template.replace("\\n", "\n").replace("{otp}", otpCode);
        }
        return "Your Client Portal registration code is " + otpCode;
    }

    public String emailSubject() {
        String subject = configOptionApplicationController.getLongTextValueByKey("Client Portal - Custom Email Subject for Send OTP");
        if (subject != null && !subject.trim().isEmpty()) {
            return subject;
        }
        return "Your Client Portal Registration Code";
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void verifyOtp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for verifyOtp — see lower::lir's module docs");
    }

    private void verifyPhoneOtp() {
        String jpql = "select s from Sms s where s.retired=false and s.receipientNumber=:mobile and s.smsType=:type order by s.id desc";
        Map<String, Object> params = new HashMap<>();
        params.put("mobile", phoneNumber);
        params.put("type", MessageType.ClientPortalRegistrationOTP);
        Sms lastSms = smsFacade.findFirstByJpql(jpql, params);

        if (lastSms == null) {
            JsfUtil.addErrorMessage("No OTP request found. Please request a new OTP.");
            return;
        }

        long ageMs = System.currentTimeMillis() - lastSms.getCreatedAt().getTime();
        if (ageMs > getOtpTimeoutMinutes() * 60_000L) {
            JsfUtil.addErrorMessage("OTP has expired. Please request a new OTP.");
            resetOtpState();
            return;
        }

        if (enteredOtp == null || enteredOtp.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Enter the authentication code.");
            return;
        }
        if (lastSms.getOtp() == null || !enteredOtp.equalsIgnoreCase(lastSms.getOtp())) {
            JsfUtil.addErrorMessage("Enter correct authentication code.");
            enteredOtp = null;
            return;
        }

        // Single-use: consume the OTP so a captured/observed code can't be replayed.
        lastSms.setOtp(null);
        smsFacade.edit(lastSms);

        otpVerified = true;
        findMatchingPatientsByPhone();
    }

    private void verifyEmailOtp() {
        String jpql = "select e from AppEmail e where e.retired=false and e.receipientEmail=:email and e.messageType=:type order by e.id desc";
        Map<String, Object> params = new HashMap<>();
        params.put("email", emailAddress);
        params.put("type", MessageType.ClientPortalEmailRegistrationOTP);
        AppEmail lastEmail = emailFacade.findFirstByJpql(jpql, params);

        if (lastEmail == null) {
            JsfUtil.addErrorMessage("No OTP request found. Please request a new OTP.");
            return;
        }

        long ageMs = System.currentTimeMillis() - lastEmail.getCreatedAt().getTime();
        if (ageMs > getOtpTimeoutMinutes() * 60_000L) {
            JsfUtil.addErrorMessage("OTP has expired. Please request a new OTP.");
            resetOtpState();
            return;
        }

        if (enteredOtp == null || enteredOtp.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Enter the authentication code.");
            return;
        }
        if (lastEmail.getOtp() == null || !enteredOtp.equalsIgnoreCase(lastEmail.getOtp())) {
            JsfUtil.addErrorMessage("Enter correct authentication code.");
            enteredOtp = null;
            return;
        }

        // Single-use: consume the OTP so a captured/observed code can't be replayed.
        lastEmail.setOtp(null);
        emailFacade.edit(lastEmail);

        otpVerified = true;
        findMatchingPatientsByEmail();
    }

    private void resetOtpState() {
        otp = null;
        enteredOtp = null;
        otpSentTime = null;
        otpSendSuccess = false;
    }

    private void findMatchingPatientsByPhone() {
        Long phoneAsLong = CommonFunctions.convertStringToLongOrZero(phoneNumber);
        String jpql = "select p from Patient p where p.retired=false and p.patientPhoneNumber=:pp";
        Map<String, Object> params = new HashMap<>();
        params.put("pp", phoneAsLong);
        matchedPatients = patientFacade.findByJpql(jpql, params);
        classifyMatches();
    }

    private void findMatchingPatientsByEmail() {
        String jpql = "select p from Patient p where p.retired=false and p.person.email=:email";
        Map<String, Object> params = new HashMap<>();
        params.put("email", emailAddress);
        matchedPatients = patientFacade.findByJpql(jpql, params);
        classifyMatches();
    }

    private void classifyMatches() {
        matchResult = ClientPortalMatcher.classify(matchedPatients);
        switch (matchResult) {
            case NO_MATCH:
                startNewPatient();
                break;
            case SINGLE_MATCH:
                selectPatientProfile(matchedPatients.get(0));
                break;
            case MULTIPLE_MATCH:
                // rendered as a list for selectPatientProfile(Patient)
                break;
            default:
                break;
        }
    }

    private void startNewPatient() {
        creatingNewPatient = true;
        newPatient = new Patient();
        newPatient.setPerson(new Person());
        if (contactType == ContactType.PHONE) {
            newPatient.getPerson().setPhone(phoneNumber);
            newPatient.getPerson().setMobile(phoneNumber);
        } else {
            newPatient.getPerson().setEmail(emailAddress);
        }
    }

    public void updateSexByTitle() {
        if (newPatient == null || newPatient.getPerson() == null || newPatient.getPerson().getTitle() == null) {
            return;
        }
        Title title = newPatient.getPerson().getTitle();
        switch (title) {
            case Mrs:
            case Ms:
            case Miss:
            case DrMrs:
            case DrMs:
            case DrMiss:
            case ProfMrs:
                newPatient.getPerson().setSex(Sex.Female);
                break;
            case Mr:
            case Master:
                newPatient.getPerson().setSex(Sex.Male);
                break;
            default:
                break;
        }
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void saveNewPatient() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveNewPatient — see lower::lir's module docs");
    }

    public void selectPatientProfile(Patient patient) {
        this.selectedPatient = patient;
        checkDuplicateAccount();
    }

    private void checkDuplicateAccount() {
        if ((selectedPatient == null) || (selectedPatient.getPerson() == null)) {
            return;
        }
        ClientAccount existing = clientAccountFacade.findByPerson(selectedPatient.getPerson().getId());
        duplicateAccountBlocked = existing != null;
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void register() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for register — see lower::lir's module docs");
    }

    public int getOtpLength() {
        Long configured = configOptionApplicationController.getLongValueByKey("Client Portal - OTP Length", 6L);
        if (configured == null || configured < 4L || configured > 12L) {
            return 6;
        }
        return configured.intValue();
    }

    public int getOtpTimeoutMinutes() {
        return configOptionApplicationController.getIntegerValueByKey("Client Portal - OTP Timeout Minutes", 2);
    }

    public long getOtpExpiryEpochMs() {
        if (otpSentTime == null) {
            return 0;
        }
        return otpSentTime.getTime() + ((long) getOtpTimeoutMinutes() * 60 * 1000L);
    }

    public boolean isIpAllowed() {
        return ipAllowed;
    }

    public ContactType getContactType() {
        return contactType;
    }

    public void setContactType(ContactType contactType) {
        this.contactType = contactType;
    }

    public boolean isPhoneChannel() {
        return contactType == ContactType.PHONE;
    }

    public boolean isEmailChannel() {
        return contactType == ContactType.EMAIL;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getEmailAddress() {
        return emailAddress;
    }

    public void setEmailAddress(String emailAddress) {
        this.emailAddress = emailAddress;
    }

    public String getEnteredOtp() {
        return enteredOtp;
    }

    public void setEnteredOtp(String enteredOtp) {
        this.enteredOtp = enteredOtp;
    }

    public boolean isOtpSendSuccess() {
        return otpSendSuccess;
    }

    public void setOtpSendSuccess(boolean otpSendSuccess) {
        this.otpSendSuccess = otpSendSuccess;
    }

    public boolean isOtpVerified() {
        return otpVerified;
    }

    public void setOtpVerified(boolean otpVerified) {
        this.otpVerified = otpVerified;
    }

    public List<Patient> getMatchedPatients() {
        if (matchedPatients == null) {
            return new ArrayList<>();
        }
        return matchedPatients;
    }

    public void setMatchedPatients(List<Patient> matchedPatients) {
        this.matchedPatients = matchedPatients;
    }

    public ClientPortalMatcher.MatchResult getMatchResult() {
        return matchResult;
    }

    public void setMatchResult(ClientPortalMatcher.MatchResult matchResult) {
        this.matchResult = matchResult;
    }

    public boolean isMultipleMatch() {
        return matchResult == ClientPortalMatcher.MatchResult.MULTIPLE_MATCH;
    }

    public boolean isCreatingNewPatient() {
        return creatingNewPatient;
    }

    public void setCreatingNewPatient(boolean creatingNewPatient) {
        this.creatingNewPatient = creatingNewPatient;
    }

    public Patient getNewPatient() {
        return newPatient;
    }

    public void setNewPatient(Patient newPatient) {
        this.newPatient = newPatient;
    }

    public Title[] getTitles() {
        return Title.values();
    }

    public Sex[] getSexValues() {
        return Sex.values();
    }

    public Patient getSelectedPatient() {
        return selectedPatient;
    }

    public void setSelectedPatient(Patient selectedPatient) {
        this.selectedPatient = selectedPatient;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPasswordConfirm() {
        return passwordConfirm;
    }

    public void setPasswordConfirm(String passwordConfirm) {
        this.passwordConfirm = passwordConfirm;
    }

    public boolean isRegistrationComplete() {
        return registrationComplete;
    }

    public void setRegistrationComplete(boolean registrationComplete) {
        this.registrationComplete = registrationComplete;
    }

    public boolean isDuplicateAccountBlocked() {
        return duplicateAccountBlocked;
    }

    public void setDuplicateAccountBlocked(boolean duplicateAccountBlocked) {
        this.duplicateAccountBlocked = duplicateAccountBlocked;
    }

    public enum ContactType {
        PHONE,
        EMAIL,
        ;
    }
}
