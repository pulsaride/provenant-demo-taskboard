package com.divudi.adapters.out.legacy.bean.clientportal;

import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.SecurityController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.MessageType;
import com.divudi.core.entity.ClientAccount;
import com.divudi.core.entity.Sms;
import com.divudi.adapters.out.legacy.core.facade.ClientAccountFacade;
import com.divudi.adapters.out.legacy.core.facade.SmsFacade;
import com.divudi.adapters.out.legacy.core.util.ClientPortalOtpGenerator;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.SmsManagerEjb;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@Scope(value = "conversation", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class ClientPortalPasswordResetController implements Serializable {

    @Autowired
    @Lazy
    private SmsFacade smsFacade;

    @Autowired
    @Lazy
    private SmsManagerEjb smsManager;

    @Autowired
    @Lazy
    private ClientAccountFacade clientAccountFacade;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final SessionController sessionController;

    private final SecurityController securityController;

    private String identifier;

    private List<ClientAccount> matchedAccounts;

    private ClientAccount selectedAccount;

    private boolean noAccountFound;

    private boolean emailResetUnsupported;

    private String enteredOtp;

    private String otp;

    private Date otpSentTime;

    private boolean otpSendSuccess;

    private boolean otpVerified;

    private Long verifiedSmsId;

    private String newPassword;

    private String newPasswordConfirm;

    private boolean resetComplete;

    public ClientPortalPasswordResetController(ConfigOptionApplicationController configOptionApplicationController, SessionController sessionController, SecurityController securityController) {
        this.configOptionApplicationController = configOptionApplicationController;
        this.sessionController = sessionController;
        this.securityController = securityController;
    }

    // TODO(body: retention_legacy_framework_type)
    private void clearMessages() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearMessages — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void findAccount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findAccount — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void selectAccount(ClientAccount account) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectAccount — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void sendOtp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendOtp — see lower::lir's module docs");
    }

    public String smsBody(String otpCode) {
        String template = configOptionApplicationController.getLongTextValueByKey("Client Portal - Custom SMS Body Message for Password Reset OTP");
        if (template != null && !template.trim().isEmpty()) {
            return template.replace("\\n", "\n").replace("{otp}", otpCode);
        }
        return "Your Client Portal password reset code is " + otpCode;
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void verifyOtp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for verifyOtp — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearMessages)
    public void resetPassword() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetPassword — see lower::lir's module docs");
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

    public boolean isMultipleMatch() {
        return ((otpVerified && (matchedAccounts != null)) && (matchedAccounts.size() > 1)) && (selectedAccount == null);
    }

    public String getIdentifier() {
        return identifier;
    }

    public void setIdentifier(String identifier) {
        this.identifier = identifier;
    }

    public List<ClientAccount> getMatchedAccounts() {
        if (matchedAccounts == null) {
            return new ArrayList<>();
        }
        return matchedAccounts;
    }

    public void setMatchedAccounts(List<ClientAccount> matchedAccounts) {
        this.matchedAccounts = matchedAccounts;
    }

    public ClientAccount getSelectedAccount() {
        return selectedAccount;
    }

    public void setSelectedAccount(ClientAccount selectedAccount) {
        this.selectedAccount = selectedAccount;
    }

    public boolean isNoAccountFound() {
        return noAccountFound;
    }

    public void setNoAccountFound(boolean noAccountFound) {
        this.noAccountFound = noAccountFound;
    }

    public boolean isEmailResetUnsupported() {
        return emailResetUnsupported;
    }

    public void setEmailResetUnsupported(boolean emailResetUnsupported) {
        this.emailResetUnsupported = emailResetUnsupported;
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

    public String getNewPassword() {
        return newPassword;
    }

    public void setNewPassword(String newPassword) {
        this.newPassword = newPassword;
    }

    public String getNewPasswordConfirm() {
        return newPasswordConfirm;
    }

    public void setNewPasswordConfirm(String newPasswordConfirm) {
        this.newPasswordConfirm = newPasswordConfirm;
    }

    public boolean isResetComplete() {
        return resetComplete;
    }

    public void setResetComplete(boolean resetComplete) {
        this.resetComplete = resetComplete;
    }
}
