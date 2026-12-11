package com.divudi.adapters.out.legacy.service.otp;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.MessageType;
import com.divudi.domain.core.data.OtpChannel;
import com.divudi.domain.core.data.OtpPurpose;
import com.divudi.core.entity.OtpCode;
import com.divudi.core.entity.Sms;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.OtpCodeFacade;
import com.divudi.adapters.out.legacy.core.facade.SmsFacade;
import com.divudi.adapters.out.legacy.ejb.SmsManagerEjb;
import jakarta.inject.Inject;
import java.util.Date;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.domain.service.otp.OtpIssueResult;
import com.divudi.domain.service.otp.OtpVerifyResult;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Service
@Transactional(propagation = Propagation.REQUIRED)
public class OtpService {

    private static final Logger LOG = Logger.getLogger(OtpService.class.getName());

    public static final int CODE_LENGTH = 6;

    public static final int MAX_ATTEMPTS_PER_CODE = 5;

    private static final long ONE_HOUR_MS = 60L * 60L * 1000L;

    private static final int KEEP_DAYS = 30;

    private static final String DEV_LOG_PROPERTY = "hmis.otp.devLogCode";

    @Autowired
    @Lazy
    private OtpCodeFacade otpCodeFacade;

    @Autowired
    @Lazy
    private SmsFacade smsFacade;

    @Autowired
    @Lazy
    private SmsManagerEjb smsManagerEjb;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    public OtpIssueResult issueSmsCode(WebUser user, OtpPurpose purpose, String mobile, String signingKey, String requestIp, String userAgent) {
        if (user == null || user.getId() == null || purpose == null) {
            throw new IllegalArgumentException("User and purpose are required");
        }
        String e164 = OtpCodeUtil.normalizeMobile(mobile, allowedCountryCodes());
        if (e164 == null) {
            return OtpIssueResult.invalidMobile();
        }

        Date now = now();
        long cooldownSeconds = configOptionApplicationController.getTwoFactorSmsResendCooldownSeconds();
        List<Date> recent = otpCodeFacade.findCreatedTimesSince(user.getId(), new Date(now.getTime() - ONE_HOUR_MS));
        if (!recent.isEmpty()) {
            long sinceLastMs = now.getTime() - recent.get(recent.size() - 1).getTime();
            if (sinceLastMs < cooldownSeconds * 1000L) {
                return OtpIssueResult.rateLimited(ceilSeconds(cooldownSeconds * 1000L - sinceLastMs));
            }
            int maxPerHour = configOptionApplicationController.getTwoFactorSmsMaxCodesPerUserPerHour();
            if (recent.size() >= maxPerHour) {
                long freeAtMs = recent.get(recent.size() - maxPerHour).getTime() + ONE_HOUR_MS;
                return OtpIssueResult.rateLimited(ceilSeconds(freeAtMs - now.getTime()));
            }
        }
        long sentLastHour = otpCodeFacade.countByChannelSince(OtpChannel.SMS, new Date(now.getTime() - ONE_HOUR_MS));
        if (sentLastHour >= configOptionApplicationController.getTwoFactorSmsMaxPerHourForAllUsers()) {
            LOG.log(Level.WARNING, "OTP SMS hourly limit for all users reached ({0}); request refused", sentLastHour);
            return OtpIssueResult.rateLimited(cooldownSeconds);
        }

        for (OtpCode old : otpCodeFacade.findActive(user.getId(), purpose)) {
            old.setInvalidatedAt(now);
            otpCodeFacade.edit(old);
        }

        String code = OtpCodeUtil.generateNumericCode(CODE_LENGTH);
        int validitySeconds = configOptionApplicationController.getTwoFactorSmsValiditySeconds();
        Date expiresAt = new Date(now.getTime() + validitySeconds * 1000L);

        String sendTo = mobile.trim();
        Sms sms = new Sms();
        sms.setCreatedAt(now);
        sms.setCreater(user);
        sms.setReceipientNumber(sendTo);
        sms.setSmsType(MessageType.StaffTwoFactorOTP);
        sms.setPending(false);
        sms.setSendingMessage(buildMessage(code, validitySeconds));
        boolean sent;
        try {
            sent = smsManagerEjb.sendSms(sms);
        } catch (RuntimeException e) {
            LOG.log(Level.SEVERE, "OTP SMS gateway call failed for {0}", OtpCodeUtil.maskMobile(e164));
            sent = false;
        }
        // The stored copy never contains the code, so SMS logs and reports cannot reveal it
        sms.setSendingMessage(buildMessage(maskedCode(), validitySeconds));
        sms.setSentSuccessfully(sent);
        sms.setSendingFailed(!sent);
        if (sent) {
            sms.setSentAt(now);
        }
        smsFacade.create(sms);

        // Codes are logged only on a developer machine started with -Dhmis.otp.devLogCode=true
        boolean devLog = Boolean.getBoolean(DEV_LOG_PROPERTY);
        if (devLog) {
            LOG.log(Level.WARNING, "[DEV ONLY - hmis.otp.devLogCode] OTP for user {0} ({1}): {2}",
                    new Object[]{user.getName(), purpose, code});
        }

        OtpCode otp = new OtpCode();
        otp.setWebUser(user);
        otp.setPurpose(purpose);
        otp.setChannel(OtpChannel.SMS);
        otp.setIdentifier(sendTo);
        otp.setCodeHash(OtpCodeUtil.hash(signingKey, user.getId(), purpose.name(), code));
        otp.setCreatedAt(now);
        otp.setExpiresAt(expiresAt);
        otp.setRequestIp(truncate(requestIp, 255));
        otp.setUserAgent(truncate(userAgent, 500));
        otp.setSentSuccessfully(sent);
        otp.setSms(sms);
        if (!sent && !devLog) {
            // An undelivered code cannot be used; it still counts toward the limits
            otp.setInvalidatedAt(now);
        }
        otpCodeFacade.create(otp);

        if (!sent && !devLog) {
            return OtpIssueResult.sendFailed();
        }
        return OtpIssueResult.sent(expiresAt, cooldownSeconds);
    }

    public OtpVerifyResult verifyCode(WebUser user, OtpPurpose purpose, String enteredCode, String signingKey) {
        if (user == null || user.getId() == null || purpose == null) {
            return OtpVerifyResult.of(OtpVerifyResult.Status.NO_ACTIVE_CODE);
        }
        Long id = otpCodeFacade.findLatestActiveId(user.getId(), purpose);
        OtpCode otp = otpCodeFacade.findForUpdate(id);
        if (otp == null || !otp.isActive()) {
            return OtpVerifyResult.of(OtpVerifyResult.Status.NO_ACTIVE_CODE);
        }
        Date now = now();
        if (otp.getExpiresAt() == null || !now.before(otp.getExpiresAt())) {
            otp.setInvalidatedAt(now);
            otpCodeFacade.edit(otp);
            return OtpVerifyResult.of(OtpVerifyResult.Status.EXPIRED);
        }
        if (otp.getAttempts() >= MAX_ATTEMPTS_PER_CODE) {
            otp.setInvalidatedAt(now);
            otpCodeFacade.edit(otp);
            return OtpVerifyResult.of(OtpVerifyResult.Status.TOO_MANY_ATTEMPTS);
        }
        otp.setAttempts(otp.getAttempts() + 1);
        String code = OtpCodeUtil.cleanCode(enteredCode);
        boolean match = code != null
                && OtpCodeUtil.hashesMatch(otp.getCodeHash(), OtpCodeUtil.hash(signingKey, user.getId(), purpose.name(), code));
        if (match) {
            otp.setConsumedAt(now);
            otpCodeFacade.edit(otp);
            return OtpVerifyResult.verified(otp.getIdentifier());
        }
        if (otp.getAttempts() >= MAX_ATTEMPTS_PER_CODE) {
            otp.setInvalidatedAt(now);
        }
        otpCodeFacade.edit(otp);
        return OtpVerifyResult.of(OtpVerifyResult.Status.INVALID);
    }

    public void invalidateActiveCodes(WebUser user, OtpPurpose purpose) {
        if (user == null || user.getId() == null || purpose == null) {
            return;
        }
        Date now = now();
        for (OtpCode old : otpCodeFacade.findActive(user.getId(), purpose)) {
            old.setInvalidatedAt(now);
            otpCodeFacade.edit(old);
        }
    }

    public boolean isMobileAcceptable(String mobile) {
        return OtpCodeUtil.normalizeMobile(mobile, allowedCountryCodes()) != null;
    }

    public String normalizeMobile(String mobile) {
        return OtpCodeUtil.normalizeMobile(mobile, allowedCountryCodes());
    }

    public void deleteOldCodes() {
        try {
            Date before = new Date(now().getTime() - KEEP_DAYS * 24L * ONE_HOUR_MS);
            otpCodeFacade.deleteCreatedBefore(before);
        } catch (RuntimeException e) {
            LOG.log(Level.WARNING, "Deleting old one-time codes failed; will retry tomorrow", e);
        }
    }

    private String buildMessage(String code, int validitySeconds) {
        String template = configOptionApplicationController.getTwoFactorSmsMessageTemplate();
        long minutes = Math.max(1, Math.round(validitySeconds / 60.0));
        return template.replace("\\n", "\n").replace("{code}", code).replace("{app_name}", configOptionApplicationController.getAuthenticatorAppIssuerName()).replace("{minutes}", String.valueOf(minutes));
    }

    private static String maskedCode() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < CODE_LENGTH; i++) {
            sb.append('*');
        }
        return sb.toString();
    }

    private List<String> allowedCountryCodes() {
        return OtpCodeUtil.parseCountryCodes(configOptionApplicationController.getTwoFactorSmsAllowedCountryCodes());
    }

    private static long ceilSeconds(long ms) {
        return (ms + 999) / 1000;
    }

    private static String truncate(String s, int max) {
        if ((s == null) || (s.length() <= max)) {
            return s;
        }
        return s.substring(0, max);
    }

    protected Date now() {
        return new Date();
    }
}
