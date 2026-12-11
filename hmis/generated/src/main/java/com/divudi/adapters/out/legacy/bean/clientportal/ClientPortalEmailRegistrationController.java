package com.divudi.adapters.out.legacy.bean.clientportal;

import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.SecurityController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.ClientAccountCreationChannel;
import com.divudi.domain.core.data.MessageType;
import com.divudi.core.entity.AppEmail;
import com.divudi.core.entity.ClientAccount;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.divudi.adapters.out.legacy.core.facade.ClientAccountFacade;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.util.ClientPortalMatcher;
import com.divudi.adapters.out.legacy.core.util.ClientPortalOtpGenerator;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.EmailManagerEjb;
import jakarta.inject.Named;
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
public class ClientPortalEmailRegistrationController implements Serializable {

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
    private ClientAccountFacade clientAccountFacade;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final SessionController sessionController;

    private final SecurityController securityController;

    private String emailAddress;

    private String enteredOtp;

    private String otp;

    private Date otpSentTime;

    private boolean otpSendSuccess;

    private boolean otpVerified;

    private List<Patient> matchedPatients;

    private ClientPortalMatcher.MatchResult matchResult;

    private Patient selectedPatient;

    private boolean noMatchRejected;

    private String password;

    private String passwordConfirm;

    private boolean registrationComplete;

    private boolean duplicateAccountBlocked;

    public ClientPortalEmailRegistrationController(ConfigOptionApplicationController configOptionApplicationController, SessionController sessionController, SecurityController securityController) {
        this.configOptionApplicationController = configOptionApplicationController;
        this.sessionController = sessionController;
        this.securityController = securityController;
    }

    // TODO(body: retention_legacy_framework_type)
    private void clearMessages() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearMessages — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void sendOtp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendOtp — see lower::lir's module docs");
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

    private void findMatchingPatients() {
        String jpql = "select p from Patient p where p.retired=false and p.person.email=:email";
        Map<String, Object> params = new HashMap<>();
        params.put("email", emailAddress);
        matchedPatients = patientFacade.findByJpql(jpql, params);

        matchResult = ClientPortalMatcher.classify(matchedPatients);
        switch (matchResult) {
            case NO_MATCH:
                noMatchRejected = true;
                JsfUtil.addErrorMessage("No existing patient record matches this email address. Please use the kiosk or ask staff to create your portal account.");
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

    public boolean isNoMatchRejected() {
        return noMatchRejected;
    }

    public void setNoMatchRejected(boolean noMatchRejected) {
        this.noMatchRejected = noMatchRejected;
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
}
