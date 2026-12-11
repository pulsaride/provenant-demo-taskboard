package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.Privileges;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.AuditEventFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.core.util.TotpUtil;
import com.divudi.adapters.out.legacy.core.util.TwoFactorSecretCipher;
import com.divudi.adapters.out.legacy.service.AuditService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.SecurityController;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class TwoFactorAuthController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final int MAX_FAILED_ATTEMPTS = 5;

    private static final int QR_SIZE_PX = 200;

    public static final String LOCKED_MESSAGE = "Your account is locked after " + MAX_FAILED_ATTEMPTS
            + " invalid verification codes. Please contact an administrator to unlock it.";

    public static final String NOT_SET_UP_MESSAGE = "Two-factor login is not set up on this server. Ask the administrator.";

    public static final String NO_STAFF_MOBILE_MESSAGE = "Your staff record has no valid mobile number, so two-factor set-up cannot be done. "
            + "Ask an administrator to add your mobile number to your staff record.";

    public static final String SETUP_WINDOW_EXPIRED_MESSAGE = "The 24-hour period to set up two-factor login has ended. "
            + "Ask an administrator to reset your authenticator, then set it up again.";

    public static final long SETUP_WINDOW_MS = 24L * 60 * 60 * 1000;

    private static final long PENDING_LOGIN_TTL_MS = 10L * 60 * 1000;

    public static final String AUDIT_ENTITY_TYPE = "TwoFactorAuth";

    public static final String EVENT_REQUIRED_ON = "2FA Required Turned On";

    public static final String EVENT_REQUIRED_OFF = "2FA Required Turned Off";

    public static final String EVENT_SELF_SETUP = "2FA Self Setup";

    public static final String EVENT_FIRST_LOGIN_SETUP = "2FA First Login Setup";

    public static final String EVENT_ACCOUNT_LOCKED = "2FA Account Locked";

    public static final String EVENT_ACCOUNT_UNLOCKED = "2FA Account Unlocked";

    public static final String EVENT_AUTHENTICATOR_RESET = "2FA Authenticator Reset";

    public static final String EVENT_LOGIN_SUCCESS = "2FA Login Success";

    public static final String EVENT_LOGIN_FAILED = "2FA Login Failed";

    public static final String EVENT_SETUP_FAILED = "2FA Setup Failed";

    public static final String EVENT_SETUP_QR_RENEWED = "2FA Setup QR Renewed";

    public static final String EVENT_SETUP_CANCELLED_FAILED_ATTEMPTS = "2FA Setup Cancelled After Failed Attempts";

    public static final String EVENT_SMS_CODE_SENT = "2FA SMS Code Sent";

    public static final String EVENT_SMS_CODE_SEND_FAILED = "2FA SMS Code Send Failed";

    public static final String EVENT_SMS_RATE_LIMITED = "2FA SMS Code Rate Limited";

    public static final String EVENT_SMS_LOGIN_SUCCESS = "2FA SMS Login Success";

    public static final String EVENT_SMS_LOGIN_FAILED = "2FA SMS Login Failed";

    public static final String EVENT_MOBILE_VERIFIED = "2FA Mobile Verified";

    public static final String EVENT_MOBILE_VERIFICATION_FAILED = "2FA Mobile Verification Failed";

    public static final String EVENT_MOBILE_RESET = "2FA Mobile Reset";

    public static final String EVENT_SMS_ALLOWED_ON = "2FA SMS Code Allowed";

    public static final String EVENT_SMS_ALLOWED_OFF = "2FA SMS Code Not Allowed";

    public static final String EVENT_SETUP_PROOF_VERIFIED = "2FA Setup SMS Check Passed";

    public static final String EVENT_SETUP_PROOF_FAILED = "2FA Setup SMS Check Failed";

    public static final String EVENT_LOGIN_REFUSED_NO_KEY = "2FA Login Refused (server key)";

    public static final String EVENT_LOGIN_TIMED_OUT = "2FA Login Timed Out";

    public static final String EVENT_LOGIN_REFUSED_SERVICE_ACCOUNT = "Login Refused (service account)";

    public static final String SERVICE_ACCOUNT_WEB_LOGIN_MESSAGE = "This is a service account for system connections only. It cannot sign in here.";

    public static final String EVENT_SETUP_WINDOW_OPENED = "2FA Setup Window Opened";

    public static final String EVENT_SERVICE_ACCOUNT_ON = "2FA Service Account Flag Turned On";

    public static final String EVENT_SERVICE_ACCOUNT_OFF = "2FA Service Account Flag Turned Off";

    private static final int AUTH_LOG_LIMIT = 15;

    @Autowired
    @Lazy
    private WebUserFacade webUserFacade;

    @Autowired
    @Lazy
    private AuditEventFacade auditEventFacade;

    @Autowired
    @Lazy
    private AuditService auditService;

    @Inject
    private SessionController sessionController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private TwoFactorSmsController twoFactorSmsController;

    @Inject
    private WebUserController webUserController;

    private Long pendingUserId;

    private String pendingUserName;

    private long pendingStartedAt;

    private boolean loginTimedOutNotice;

    private boolean channelingTabView;

    private boolean accountLockedNotice;

    private String lockedUserName;

    private String code;

    private String selfSetupSecret;

    private String selfSetupCode;

    private int selfSetupFailedAttempts;

    private boolean reloginRequired;

    private boolean secondFactorVerified;

    private boolean setupProofed;

    private List<AuditEvent> authLogs;

    public boolean isTwoFactorEnabled() {
        return configOptionApplicationController.isAuthenticatorAppTwoFactorLoginEnabled();
    }

    public boolean isTwoFactorRequiredFor(WebUser u) {
        if (u == null || !isTwoFactorEnabled()) {
            return false;
        }
        if (u.isTwoFactorRequired()) {
            return true;
        }
        // "All users" cannot apply to a user who has no linked app and no valid staff-record mobile: such a user
        // could never set up (the first proof is an SMS to that mobile). They are listed when the switch is saved
        // (see namesOfUsersWithoutStaffMobile) and are not held out of the system.
        return configOptionApplicationController.isAuthenticatorAppTwoFactorLoginRequiredForAllUsers()
                && (isAppLinked(u) || twoFactorSmsController.hasUsableStaffMobile(u));
    }

    public List<String> namesOfUsersWithoutStaffMobile() {
        List<String> names = new ArrayList<>();
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        List<WebUser> all = webUserFacade.findByJpql("select u from WebUser u where u.retired=:ret and u.activated=true order by u.name", m);
        if (all == null) {
            return names;
        }
        for (WebUser u : all) {
            if (!u.isTwoFactorRequired() && !isAppLinked(u) && !twoFactorSmsController.hasUsableStaffMobile(u)) {
                names.add(u.getName());
            }
        }
        return names;
    }

    public void warnUsersWithoutStaffMobile() {
        List<String> names = namesOfUsersWithoutStaffMobile();
        if (names.isEmpty()) {
            return;
        }
        String shown = String.join(", ", names.size() > 25 ? names.subList(0, 25) : names);
        JsfUtil.addWarningMessage(names.size() + " user(s) have no valid mobile number on the staff record, so this switch does not cover them yet: "
                + shown + (names.size() > 25 ? ", ..." : "") + ". Add the mobile number to their staff record.");
    }

    public boolean hasUsableStaffMobile(WebUser u) {
        return twoFactorSmsController.hasUsableStaffMobile(u);
    }

    public Date setupWindowStartOf(WebUser u) {
        Date a = u == null ? null : u.getTwoFactorSetupWindowStartedAt();
        Date b = configOptionApplicationController.getTwoFactorSwitchesOnAt();
        if (a == null) {
            return b;
        }
        if (b == null) {
            return a;
        }
        return a.after(b) ? a : b;
    }

    public Date setupWindowEndOf(WebUser u) {
        Date start = setupWindowStartOf(u);
        return start == null ? null : new Date(start.getTime() + SETUP_WINDOW_MS);
    }

    public boolean isSetupWindowOpenFor(WebUser u) {
        if (!isTwoFactorRequiredFor(u)) {
            return true;
        }
        Date end = setupWindowEndOf(u);
        return end != null && new Date().before(end);
    }

    public void openSetupWindowInDb(WebUser subject) {
        if (subject == null || subject.getId() == null) {
            return;
        }
        Map<String, Object> p = new HashMap<>();
        p.put("id", subject.getId());
        p.put("t", new Date());
        webUserFacade.updateByJpql("update WebUser u set u.twoFactorSetupWindowStartedAt=:t where u.id=:id", p);
        logTwoFactorEvent(sessionController.getLoggedUser(), subject, EVENT_SETUP_WINDOW_OPENED);
        copyEnrollment(freshUser(subject.getId()), subject);
    }

    public void saveAdminFlags(WebUser subject, boolean openSetupWindow) {
        Map<String, Object> p = new HashMap<>();
        p.put("id", subject.getId());
        p.put("r", subject.isTwoFactorRequired());
        p.put("s", subject.isTwoFactorSmsAllowed());
        String window = "";
        if (openSetupWindow) {
            // Same statement as the flag, so a required user is never left without an open period
            window = ", u.twoFactorSetupWindowStartedAt=:now";
            p.put("now", new Date());
        }
        webUserFacade.updateByJpql("update WebUser u set u.twoFactorRequired=:r, u.twoFactorSmsAllowed=:s" + window
                + " where u.id=:id", p);
        if (openSetupWindow) {
            logTwoFactorEvent(sessionController.getLoggedUser(), subject, EVENT_SETUP_WINDOW_OPENED);
            copyEnrollment(freshUser(subject.getId()), subject);
        }
    }

    public void saveServiceAccountFlag(WebUser subject, boolean wasServiceAccount) {
        if (subject == null || subject.getId() == null || subject.isServiceAccount() == wasServiceAccount) {
            return;
        }
        Map<String, Object> p = new HashMap<>();
        p.put("id", subject.getId());
        p.put("f", subject.isServiceAccount());
        webUserFacade.updateByJpql("update WebUser u set u.serviceAccount=:f where u.id=:id", p);
        Map<String, Object> before = new HashMap<>();
        before.put("serviceAccount", wasServiceAccount);
        Map<String, Object> after = new HashMap<>();
        after.put("serviceAccount", subject.isServiceAccount());
        logTwoFactorEvent(sessionController.getLoggedUser(), subject,
                subject.isServiceAccount() ? EVENT_SERVICE_ACCOUNT_ON : EVENT_SERVICE_ACCOUNT_OFF, before, after);
    }

    public void logSetupWindowOpened(WebUser subject) {
        logTwoFactorEvent(sessionController.getLoggedUser(), subject, EVENT_SETUP_WINDOW_OPENED);
    }

    public String getSetupBlockedMessage() {
        if (!TwoFactorSecretCipher.isKeyConfigured()) {
            return NOT_SET_UP_MESSAGE;
        }
        WebUser u = loggedUserFromDb();
        if (u == null) {
            return null;
        }
        if (u.isTwoFactorLocked()) {
            return LOCKED_MESSAGE;
        }
        if (!isSetupWindowOpenFor(u)) {
            return SETUP_WINDOW_EXPIRED_MESSAGE;
        }
        if (!isSetupProofSatisfied() && !twoFactorSmsController.hasUsableStaffMobile(u)) {
            return NO_STAFF_MOBILE_MESSAGE;
        }
        return null;
    }

    public Date getLoggedUserSetupWindowEnd() {
        return setupWindowEndOf(loggedUserFromDb());
    }

    public static boolean isWebLoginRefusedForServiceAccount(WebUser u) {
        return (u != null) && u.isServiceAccount();
    }

    public void refuseWebLoginForServiceAccount(WebUser u) {
        logTwoFactorEvent(u, u, EVENT_LOGIN_REFUSED_SERVICE_ACCOUNT, null, null, "Refused");
        JsfUtil.addErrorMessage(SERVICE_ACCOUNT_WEB_LOGIN_MESSAGE);
    }

    public boolean isLoginRefusedForMissingKey(WebUser u) {
        if (u == null || !isTwoFactorEnabled() || TwoFactorSecretCipher.isKeyConfigured() || isSmsUsableFor(u)) {
            return false;
        }
        if (isAppLinked(u)) {
            return TwoFactorSecretCipher.isAnyGcmFormat(u.getTwoFactorSecret());
        }
        if (isFirstSmsLoginPossibleFor(u)) {
            // The first SMS login needs no key; the user is then held with the message at set-up
            return false;
        }
        return isTwoFactorRequiredFor(u);
    }

    public void refuseLoginForMissingKey(WebUser u) {
        logTwoFactorEvent(u, u, EVENT_LOGIN_REFUSED_NO_KEY, null, null, "Refused");
        JsfUtil.addErrorMessage(NOT_SET_UP_MESSAGE);
    }

    public boolean isCodeNeededAtLoginFor(WebUser u) {
        if (u == null || !isTwoFactorEnabled()) {
            return false;
        }
        return isAppLinked(u) || isSmsUsableFor(u) || isFirstSmsLoginPossibleFor(u);
    }

    private boolean isFirstSmsLoginPossibleFor(WebUser u) {
        return isSmsAllowedFor(u) && !u.isTwoFactorMobileVerified() && twoFactorSmsController.hasUsableStaffMobile(u);
    }

    private static boolean isAppLinked(WebUser u) {
        return ((u != null) && u.isTwoFactorEnrolled()) && (u.getTwoFactorSecret() != null);
    }

    public boolean isSmsUsableFor(WebUser u) {
        return isSmsAllowedFor(u) && u.isTwoFactorMobileVerified();
    }

    public boolean isSmsAllowedFor(WebUser u) {
        return (((u != null) && isTwoFactorEnabled()) && configOptionApplicationController.isTwoFactorSmsLoginEnabled()) && u.isTwoFactorSmsAllowed();
    }

    public boolean isSetupRequiredNow() {
        if (reloginRequired) {
            return true;
        }
        WebUser u = sessionController.getLoggedUser();
        return u != null && !u.isTwoFactorEnrolled() && !isSmsUsableFor(u) && isTwoFactorRequiredFor(u);
    }

    public boolean isReloginRequired() {
        return reloginRequired;
    }

    public void resetForNewLogin() {
        clearChallenge();
        loginTimedOutNotice = false;
        reloginRequired = false;
        secondFactorVerified = false;
        setupProofed = false;
        twoFactorSmsController.cancelSetupProof();
        twoFactorSmsController.cancelMobileVerification();
        selfSetupSecret = null;
        selfSetupCode = null;
        selfSetupFailedAttempts = 0;
    }

    public void markReloginRequired() {
        reloginRequired = true;
    }

    public void startChallenge(WebUser u) {
        pendingUserId = u.getId();
        pendingUserName = u.getName();
        pendingStartedAt = System.currentTimeMillis();
        code = null;
        boolean appLinked = isAppLinked(u);
        boolean smsUsable = isSmsUsableFor(u);
        // Allowed SMS but no verified mobile yet: the mobile is set up on this screen
        boolean mobileSetup = !smsUsable && isFirstSmsLoginPossibleFor(u);
        twoFactorSmsController.startChallenge(appLinked, smsUsable, mobileSetup);
    }

    public String verifyLoginCode() {
        WebUser u = findPendingUser();
        if (u == null) {
            return "";
        }
        if (!isAppLinked(u)) {
            code = null;
            JsfUtil.addErrorMessage("No authenticator app is linked to your account. Use the SMS code instead.");
            return "";
        }
        String secret = decryptSecret(u);
        if (secret == null) {
            // The stored secret cannot be read: this server has no key, or a different one. Not the user's
            // mistake, so no failed attempt is counted and the account is never locked.
            code = null;
            logTwoFactorEvent(u, u, EVENT_LOGIN_REFUSED_NO_KEY, null, null, "Refused");
            JsfUtil.addErrorMessage(NOT_SET_UP_MESSAGE);
            return "";
        }
        long step = TotpUtil.verify(secret, code, u.getTwoFactorLastUsedStep());
        code = null;
        if (step < 0) {
            recordFailedSecondFactor(u, EVENT_LOGIN_FAILED, "Invalid authenticator code.");
            return "";
        }
        // One atomic write claims the time step: a second request with the same code (sent at the same moment)
        // finds the step already taken and is refused
        if (!claimTimeStep(u.getId(), step, u.getTwoFactorSecret())) {
            recordFailedSecondFactor(u, EVENT_LOGIN_FAILED, "That code has already been used. Wait for the next code.");
            return "";
        }
        if (!TwoFactorSecretCipher.isCurrentFormat(u.getTwoFactorSecret())) {
            // A gcm1 value (read above) is stored again as gcm2, only if the value is unchanged
            String stored = TwoFactorSecretCipher.encrypt(secret, u.getId());
            if (stored != null) {
                Map<String, Object> p = new HashMap<>();
                p.put("id", u.getId());
                p.put("newSecret", stored);
                p.put("oldSecret", u.getTwoFactorSecret());
                webUserFacade.updateByJpql("update WebUser u set u.twoFactorSecret=:newSecret"
                        + " where u.id=:id and u.twoFactorSecret=:oldSecret", p);
            }
        }
        return completeLoginAfterSecondFactor(u, EVENT_LOGIN_SUCCESS);
    }

    private boolean claimTimeStep(Long userId, long step, String storedSecret) {
        Map<String, Object> p = new HashMap<>();
        p.put("id", userId);
        p.put("s", step);
        p.put("sec", storedSecret);
        return webUserFacade.updateByJpql(("update WebUser u set u.twoFactorLastUsedStep=:s" + " where u.id=:id and u.twoFactorSecret=:sec") + " and (u.twoFactorLastUsedStep is null or u.twoFactorLastUsedStep < :s)", p) == 1;
    }

    public WebUser freshUser(Long id) {
        Map<String, Object> p = new HashMap<>();
        p.put("id", id);
        return webUserFacade.findFirstByJpql("select u from WebUser u where u.id=:id", p, true);
    }

    public WebUser findPendingUser() {
        if (!isPending()) {
            return null;
        }
        // Read from the database, not the cache: a stale copy must not decide a second-step check
        WebUser u = freshUser(pendingUserId);
        if (u == null || u.isRetired()) {
            cancelLogin();
            JsfUtil.addErrorMessage("Login Failure. Please try again");
            return null;
        }
        if (u.isTwoFactorLocked()) {
            cancelLogin();
            showLockedNotice(u.getName());
            return null;
        }
        return u;
    }

    public void recordFailedSecondFactor(WebUser u, String auditTrigger, String message) {
        boolean locked = countFailedCode(u, auditTrigger);
        if (locked) {
            cancelLogin();
            showLockedNotice(u.getName());
        } else {
            JsfUtil.addErrorMessage(message + " " + (MAX_FAILED_ATTEMPTS - u.getTwoFactorFailedAttempts()) + " attempt(s) left.");
        }
    }

    public boolean countFailedCode(WebUser u, String auditTrigger) {
        boolean flippedLock = false;
        // The three UPDATEs cover every state of the row: not locked and this failure reaches the limit (lock and
        // count together); not locked and below the limit (count only); already locked (count only). Each is atomic
        // on the row, so exactly one matches; a pass that matches none lost a race to a parallel failure, so repeat.
        for (int pass = 0; pass < 5; pass++) {
            Map<String, Object> flip = new HashMap<>();
            flip.put("id", u.getId());
            flip.put("max", MAX_FAILED_ATTEMPTS);
            flip.put("now", new Date());
            if (webUserFacade.updateByJpql("update WebUser u set u.twoFactorLocked = true, u.twoFactorLockedAt = :now,"
                    + " u.twoFactorFailedAttempts = u.twoFactorFailedAttempts + 1"
                    + " where u.id=:id and u.twoFactorLocked = false and u.twoFactorFailedAttempts + 1 >= :max", flip) > 0) {
                flippedLock = true;
                break;
            }
            Map<String, Object> below = new HashMap<>();
            below.put("id", u.getId());
            below.put("max", MAX_FAILED_ATTEMPTS);
            if (webUserFacade.updateByJpql("update WebUser u set u.twoFactorFailedAttempts = u.twoFactorFailedAttempts + 1"
                    + " where u.id=:id and u.twoFactorLocked = false and u.twoFactorFailedAttempts + 1 < :max", below) > 0) {
                break;
            }
            Map<String, Object> locked = new HashMap<>();
            locked.put("id", u.getId());
            if (webUserFacade.updateByJpql("update WebUser u set u.twoFactorFailedAttempts = u.twoFactorFailedAttempts + 1"
                    + " where u.id=:id and u.twoFactorLocked = true", locked) > 0) {
                break;
            }
        }
        WebUser fresh = freshUser(u.getId());
        int failedAttempts = fresh == null ? MAX_FAILED_ATTEMPTS : fresh.getTwoFactorFailedAttempts();
        u.setTwoFactorFailedAttempts(failedAttempts);
        Map<String, Object> attempt = new HashMap<>();
        attempt.put("failedAttempts", failedAttempts);
        // The user trying is recorded as the actor
        logTwoFactorEvent(u, u, auditTrigger, null, attempt, "Failed");
        if (flippedLock) {
            logTwoFactorEvent(u, u, EVENT_ACCOUNT_LOCKED);
        }
        return fresh != null && fresh.isTwoFactorLocked();
    }

    public String completeLoginAfterSecondFactor(WebUser u, String auditTrigger) {
        // The code was checked for the pending login; if that login was cancelled or replaced meanwhile, do not finish it
        if (u == null || pendingUserId == null || !pendingUserId.equals(u.getId())) {
            JsfUtil.addErrorMessage("Login Failure. Please try again");
            return "";
        }
        if (isPendingExpired()) {
            // The deadline passed while this code was being checked
            clearChallenge();
            loginTimedOutNotice = true;
            JsfUtil.addErrorMessage("The sign-in took too long. Please sign in again.");
            return "";
        }
        // Clear the counter with one UPDATE (never on a locked account), then continue with a fresh copy so
        // the login does not write an old copy of this user back
        Map<String, Object> p = new HashMap<>();
        p.put("id", u.getId());
        webUserFacade.updateByJpql("update WebUser u set u.twoFactorFailedAttempts=0"
                + " where u.id=:id and u.twoFactorLocked=false", p);
        WebUser fresh = freshUser(u.getId());
        if (fresh == null || fresh.isTwoFactorLocked()) {
            cancelLogin();
            showLockedNotice(u.getName());
            return "";
        }
        u = fresh;
        boolean channeling = channelingTabView;
        clearChallenge();
        // A full password + code login ends any "sign in again" state from an earlier forced setup
        reloginRequired = false;
        String outcome = sessionController.completeTwoFactorLogin(u, channeling);
        if (outcome != null && !outcome.isEmpty()) {
            secondFactorVerified = true;
            logTwoFactorEvent(u, u, auditTrigger);
        }
        return outcome;
    }

    public void saveVerifiedLoginMobile(WebUser u, String mobile) {
        Map<String, Object> p = new HashMap<>();
        p.put("id", u.getId());
        p.put("m", mobile);
        p.put("t", new Date());
        webUserFacade.updateByJpql("update WebUser u set u.twoFactorMobile=:m, u.twoFactorMobileVerifiedAt=:t" + " where u.id=:id", p);
    }

    public void logSmsEvent(WebUser actor, WebUser subject, String trigger, Map<String, Object> details, String status) {
        logTwoFactorEvent(actor, subject, trigger, null, details, status);
    }

    public String cancelLogin() {
        clearChallenge();
        return "";
    }

    private void clearChallenge() {
        pendingUserId = null;
        pendingUserName = null;
        code = null;
        channelingTabView = false;
        twoFactorSmsController.clear();
    }

    public boolean isPending() {
        if (pendingUserId != null && isPendingExpired()) {
            // Waited too long for the code: the half-finished login is dropped on its own
            WebUser expired = webUserFacade.find(pendingUserId);
            logTwoFactorEvent(expired, expired, EVENT_LOGIN_TIMED_OUT, null, null, "Failed");
            clearChallenge();
            loginTimedOutNotice = true;
        }
        return pendingUserId != null;
    }

    private boolean isPendingExpired() {
        return (System.currentTimeMillis() - pendingStartedAt) > PENDING_LOGIN_TTL_MS;
    }

    public boolean isSetupProofSatisfied() {
        return secondFactorVerified || setupProofed;
    }

    public void markSetupProofed() {
        setupProofed = true;
    }

    public String navigateToMyAuthenticator() {
        selfSetupSecret = null;
        selfSetupCode = null;
        selfSetupFailedAttempts = 0;
        return "/user_authenticator?faces-redirect=true";
    }

    public void startSelfSetup() {
        if (isLoggedUserEnrolled()) {
            // Linking a new phone is done by an admin reset, not by the user
            JsfUtil.addErrorMessage("Your authenticator app is already linked. Ask an administrator to reset it.");
            return;
        }
        String blocked = getSetupBlockedMessage();
        if (blocked != null) {
            JsfUtil.addErrorMessage(blocked);
            return;
        }
        if (!isSetupProofSatisfied()) {
            // Password-only session: first a code to the staff-record mobile; a correct code calls this again
            twoFactorSmsController.startSetupProof();
            return;
        }
        selfSetupSecret = TotpUtil.generateSecret();
        selfSetupCode = null;
        selfSetupFailedAttempts = 0;
    }

    public void cancelSelfSetup() {
        selfSetupSecret = null;
        selfSetupCode = null;
        selfSetupFailedAttempts = 0;
    }

    public String confirmSelfSetup() {
        WebUser u = loggedUserFromDb();
        if (u == null || selfSetupSecret == null || !isSetupProofSatisfied()) {
            selfSetupSecret = null;
            JsfUtil.addErrorMessage("Start the setup again.");
            return null;
        }
        if (!isSetupWindowOpenFor(u)) {
            selfSetupSecret = null;
            JsfUtil.addErrorMessage(SETUP_WINDOW_EXPIRED_MESSAGE);
            return null;
        }
        long step = TotpUtil.verify(selfSetupSecret, selfSetupCode, null);
        selfSetupCode = null;
        if (step < 0) {
            selfSetupFailedAttempts++;
            Map<String, Object> attempt = new HashMap<>();
            attempt.put("failedAttempts", selfSetupFailedAttempts);
            logTwoFactorEvent(u, u, EVENT_SETUP_FAILED, null, attempt, "Failed");
            if (selfSetupFailedAttempts >= MAX_FAILED_ATTEMPTS) {
                // The password is already verified, so the account is not locked; the guessed QR is discarded
                // and the user is returned to the status screen to start the setup again
                selfSetupSecret = null;
                selfSetupFailedAttempts = 0;
                logTwoFactorEvent(u, u, EVENT_SETUP_CANCELLED_FAILED_ATTEMPTS);
                JsfUtil.addErrorMessage("Too many invalid codes. The setup has been cancelled. "
                        + "Delete the entry for this account from your app, then click Set Up Authenticator App to scan a new QR code.");
            } else {
                JsfUtil.addErrorMessage("Invalid authenticator code. Check the time on your phone and try again. "
                        + (MAX_FAILED_ATTEMPTS - selfSetupFailedAttempts) + " attempt(s) left before the setup is cancelled.");
            }
            return null;
        }
        selfSetupFailedAttempts = 0;
        String stored = TwoFactorSecretCipher.encrypt(selfSetupSecret, u.getId());
        if (stored == null) {
            JsfUtil.addErrorMessage(NOT_SET_UP_MESSAGE);
            return null;
        }
        boolean wasForcedSetup = isSetupRequiredNow();
        Map<String, Object> link = new HashMap<>();
        link.put("id", u.getId());
        link.put("sec", stored);
        link.put("now", new Date());
        link.put("step", step);
        // Only when no app is linked yet: two set-ups at the same moment cannot both win
        int linked = webUserFacade.updateByJpql("update WebUser u set u.twoFactorSecret=:sec, u.twoFactorEnrolled=true,"
                + " u.twoFactorEnrolledAt=:now, u.twoFactorLastUsedStep=:step"
                + " where u.id=:id and u.twoFactorEnrolled=false and u.twoFactorLocked=false", link);
        if (linked != 1) {
            selfSetupSecret = null;
            WebUser again = freshUser(u.getId());
            JsfUtil.addErrorMessage(again != null && again.isTwoFactorLocked() ? LOCKED_MESSAGE
                    : "Your authenticator app is already linked. Ask an administrator to reset it.");
            return null;
        }
        logTwoFactorEvent(u, u, wasForcedSetup ? EVENT_FIRST_LOGIN_SETUP : EVENT_SELF_SETUP);
        // Keep the session copy in step with the database
        copyEnrollment(freshUser(u.getId()), sessionController.getLoggedUser());
        selfSetupSecret = null;
        if (wasForcedSetup) {
            // The templates keep showing only this screen, which now logs the user out so the
            // first login with the new app is a full password and code login
            reloginRequired = true;
            return null;
        }
        JsfUtil.addSuccessMessage("Authenticator app linked.");
        return null;
    }

    public boolean isSelfSetupInProgress() {
        return selfSetupSecret != null;
    }

    public String getSelfSetupQrSvg() {
        WebUser u = sessionController.getLoggedUser();
        return qrSvg(selfSetupSecret, u == null ? "" : u.getName());
    }

    public String getSelfSetupSecretForDisplay() {
        return TotpUtil.formatSecretForDisplay(selfSetupSecret);
    }

    public boolean isLoggedUserEnrolled() {
        WebUser u = sessionController.getLoggedUser();
        return (u != null) && u.isTwoFactorEnrolled();
    }

    public boolean isLoggedUserRequired() {
        return isTwoFactorRequiredFor(sessionController.getLoggedUser());
    }

    public void resetAuthenticator(WebUser user) {
        if (!hasUserManagementPrivilege()) {
            return;
        }
        if (user == null || user.getId() == null) {
            JsfUtil.addErrorMessage("Select a user");
            return;
        }
        WebUser u = freshUser(user.getId());
        if (u.isTwoFactorLocked()) {
            JsfUtil.addErrorMessage("Unlock the account before resetting the authenticator.");
            return;
        }
        // One UPDATE (never on a locked account); the user has 24 hours from now to set up again
        Map<String, Object> rp = new HashMap<>();
        rp.put("id", u.getId());
        rp.put("now", new Date());
        int done = webUserFacade.updateByJpql("update WebUser u set u.twoFactorSecret=null, u.twoFactorEnrolled=false,"
                + " u.twoFactorEnrolledAt=null, u.twoFactorLastUsedStep=null, u.twoFactorSetupWindowStartedAt=:now"
                + " where u.id=:id and u.twoFactorLocked=false", rp);
        if (done != 1) {
            JsfUtil.addErrorMessage("Unlock the account before resetting the authenticator.");
            return;
        }
        logTwoFactorEvent(sessionController.getLoggedUser(), u, EVENT_AUTHENTICATOR_RESET);
        logTwoFactorEvent(sessionController.getLoggedUser(), u, EVENT_SETUP_WINDOW_OPENED);
        u = freshUser(u.getId());
        copyEnrollment(u, user);
        WebUser lu = sessionController.getLoggedUser();
        if (lu != null && user.getId().equals(lu.getId())) {
            copyEnrollment(u, lu);
        }
        JsfUtil.addSuccessMessage("Authenticator reset. The user will set it up again at next login.");
    }

    public void reopenSetupWindow(WebUser user) {
        if (!hasUserManagementPrivilege()) {
            return;
        }
        if (user == null || user.getId() == null) {
            JsfUtil.addErrorMessage("Select a user");
            return;
        }
        Map<String, Object> p = new HashMap<>();
        p.put("id", user.getId());
        p.put("now", new Date());
        int done = webUserFacade.updateByJpql("update WebUser u set u.twoFactorSetupWindowStartedAt=:now"
                + " where u.id=:id and u.twoFactorEnrolled=false", p);
        WebUser u = freshUser(user.getId());
        if (done != 1) {
            copyEnrollment(u, user);
            JsfUtil.addErrorMessage("This user has already linked an authenticator app. Nothing was changed.");
            return;
        }
        logTwoFactorEvent(sessionController.getLoggedUser(), u, EVENT_SETUP_WINDOW_OPENED);
        copyEnrollment(u, user);
        JsfUtil.addSuccessMessage("The user has 24 hours from now to set up.");
    }

    public void unlockAccount(WebUser user) {
        if (!hasUserManagementPrivilege()) {
            return;
        }
        if (user == null || user.getId() == null) {
            JsfUtil.addErrorMessage("Select a user");
            return;
        }
        WebUser u = freshUser(user.getId());
        Map<String, Object> up = new HashMap<>();
        up.put("id", u.getId());
        webUserFacade.updateByJpql("update WebUser u set u.twoFactorLocked=false, u.twoFactorLockedAt=null,"
                + " u.twoFactorFailedAttempts=0 where u.id=:id", up);
        logTwoFactorEvent(sessionController.getLoggedUser(), u, EVENT_ACCOUNT_UNLOCKED);
        u = freshUser(u.getId());
        copyEnrollment(u, user);
        JsfUtil.addSuccessMessage("Account unlocked.");
    }

    public void resetSmsMobile(WebUser user) {
        if (!hasUserManagementPrivilege()) {
            return;
        }
        if (user == null || user.getId() == null) {
            JsfUtil.addErrorMessage("Select a user");
            return;
        }
        WebUser u = freshUser(user.getId());
        if (u.isTwoFactorLocked()) {
            JsfUtil.addErrorMessage("Unlock the account before removing the verified mobile.");
            return;
        }
        Map<String, Object> mp = new HashMap<>();
        mp.put("id", u.getId());
        webUserFacade.updateByJpql("update WebUser u set u.twoFactorMobile=null, u.twoFactorMobileVerifiedAt=null"
                + " where u.id=:id", mp);
        logTwoFactorEvent(sessionController.getLoggedUser(), u, EVENT_MOBILE_RESET);
        u = freshUser(u.getId());
        copyEnrollment(u, user);
        WebUser lu = sessionController.getLoggedUser();
        if (lu != null && user.getId().equals(lu.getId())) {
            copyEnrollment(u, lu);
        }
        JsfUtil.addSuccessMessage("Verified mobile removed. The user must verify a mobile number again to use SMS codes.");
    }

    public boolean hasUserManagementPrivilege() {
        if (webUserController.hasPrivilege(Privileges.AdminManagingUsers.name())) {
            return true;
        }
        JsfUtil.addErrorMessage("You do not have the privilege to manage users.");
        return false;
    }

    public void logRequiredChange(WebUser subject, boolean wasRequired) {
        if (subject == null) {
            return;
        }
        Map<String, Object> before = new HashMap<>();
        before.put("twoFactorRequired", wasRequired);
        Map<String, Object> after = new HashMap<>();
        after.put("twoFactorRequired", subject.isTwoFactorRequired());
        logTwoFactorEvent(sessionController.getLoggedUser(), subject,
                subject.isTwoFactorRequired() ? EVENT_REQUIRED_ON : EVENT_REQUIRED_OFF, before, after);
    }

    public void logSmsAllowedChange(WebUser subject, boolean wasAllowed) {
        if (subject == null) {
            return;
        }
        Map<String, Object> before = new HashMap<>();
        before.put("twoFactorSmsAllowed", wasAllowed);
        Map<String, Object> after = new HashMap<>();
        after.put("twoFactorSmsAllowed", subject.isTwoFactorSmsAllowed());
        logTwoFactorEvent(sessionController.getLoggedUser(), subject,
                subject.isTwoFactorSmsAllowed() ? EVENT_SMS_ALLOWED_ON : EVENT_SMS_ALLOWED_OFF, before, after);
    }

    private void logTwoFactorEvent(WebUser actor, WebUser subject, String trigger) {
        logTwoFactorEvent(actor, subject, trigger, null, null);
    }

    private void logTwoFactorEvent(WebUser actor, WebUser subject, String trigger, Object before, Object after) {
        logTwoFactorEvent(actor, subject, trigger, before, after, null);
    }

    private void logTwoFactorEvent(WebUser actor, WebUser subject, String trigger, Object before, Object after, String eventStatus) {
        if (((actor == null) || (subject == null)) || (subject.getId() == null)) {
            return;
        }
        auditService.logAudit(before, after, actor, AUDIT_ENTITY_TYPE, trigger, subject.getId(), eventStatus);
    }

    public void loadAuthLogs(WebUser user) {
        authLogs = new ArrayList<>();
        if ((user == null) || (user.getId() == null)) {
            return;
        }
        String jpql = (("select a from AuditEvent a" + " where a.entityType=:et") + " and a.objectId=:uid") + " order by a.eventDataTime desc, a.id desc";
        Map<String, Object> m = new HashMap<>();
        m.put("et", AUDIT_ENTITY_TYPE);
        m.put("uid", user.getId());
        authLogs = auditEventFacade.findByJpql(jpql, m, AUTH_LOG_LIMIT);
    }

    public String userNameOf(Long webUserId) {
        if (webUserId == null) {
            return "";
        }
        WebUser u = webUserFacade.find(webUserId);
        return u == null ? "" : u.getName();
    }

    public List<AuditEvent> getAuthLogs() {
        return authLogs;
    }

    public static void copyEnrollment(WebUser from, WebUser to) {
        if ((from == null) || (to == null)) {
            return;
        }
        to.setTwoFactorSecret(from.getTwoFactorSecret());
        to.setTwoFactorEnrolled(from.isTwoFactorEnrolled());
        to.setTwoFactorEnrolledAt(from.getTwoFactorEnrolledAt());
        to.setTwoFactorLastUsedStep(from.getTwoFactorLastUsedStep());
        to.setTwoFactorFailedAttempts(from.getTwoFactorFailedAttempts());
        to.setTwoFactorLocked(from.isTwoFactorLocked());
        to.setTwoFactorLockedAt(from.getTwoFactorLockedAt());
        to.setTwoFactorMobile(from.getTwoFactorMobile());
        to.setTwoFactorMobileVerifiedAt(from.getTwoFactorMobileVerifiedAt());
        to.setTwoFactorSetupWindowStartedAt(from.getTwoFactorSetupWindowStartedAt());
    }

    private String decryptSecret(WebUser u) {
        String stored = u.getTwoFactorSecret();
        if (TwoFactorSecretCipher.isAnyGcmFormat(stored)) {
            return TwoFactorSecretCipher.decrypt(stored, u.getId());
        }
        if (TwoFactorSecretCipher.isKeyConfigured()) {
            return null;
        }
        return SecurityController.decryptLegacy(stored);
    }

    public boolean isSecretKeyConfigured() {
        return TwoFactorSecretCipher.isKeyConfigured();
    }

    private WebUser loggedUserFromDb() {
        WebUser lu = sessionController.getLoggedUser();
        if ((lu == null) || (lu.getId() == null)) {
            return null;
        }
        return freshUser(lu.getId());
    }

    private String qrSvg(String secret, String accountName) {
        if (secret == null) {
            return "";
        }
        String uri = TotpUtil.buildOtpAuthUri(configOptionApplicationController.getAuthenticatorAppIssuerName(), accountName, secret);
        return TotpUtil.toQrSvg(uri, QR_SIZE_PX);
    }

    public String getPendingUserName() {
        return pendingUserName;
    }

    public Long getPendingUserId() {
        return pendingUserId;
    }

    public int getMaxFailedAttempts() {
        return MAX_FAILED_ATTEMPTS;
    }

    public boolean isLoginTimedOutNotice() {
        return loginTimedOutNotice;
    }

    public boolean isAccountLockedNotice() {
        return accountLockedNotice;
    }

    public void showLockedNotice(String userName) {
        accountLockedNotice = true;
        lockedUserName = userName;
    }

    public String dismissLockedNotice() {
        accountLockedNotice = false;
        lockedUserName = null;
        return "";
    }

    public String getLockedUserName() {
        return lockedUserName;
    }

    public String getLockedMessage() {
        return LOCKED_MESSAGE;
    }

    public boolean isChannelingTabView() {
        return channelingTabView;
    }

    public void setChannelingTabView(boolean channelingTabView) {
        this.channelingTabView = channelingTabView;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getSelfSetupCode() {
        return selfSetupCode;
    }

    public void setSelfSetupCode(String selfSetupCode) {
        this.selfSetupCode = selfSetupCode;
    }
}
