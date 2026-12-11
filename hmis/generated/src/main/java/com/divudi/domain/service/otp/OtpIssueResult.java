package com.divudi.domain.service.otp;

import java.io.Serializable;
import java.util.Date;

public class OtpIssueResult implements Serializable {

    private OtpIssueResult(Status status, long retryAfterSeconds, Date expiresAt) {
        this.status = status;
        this.retryAfterSeconds = retryAfterSeconds;
        this.expiresAt = expiresAt;
    }

    private static final long serialVersionUID = 1L;

    private final Status status;

    private final long retryAfterSeconds;

    private final Date expiresAt;

    public static OtpIssueResult sent(Date expiresAt, long cooldownSeconds) {
        return new OtpIssueResult(Status.SENT, cooldownSeconds, expiresAt);
    }

    public static OtpIssueResult sendFailed() {
        return new OtpIssueResult(Status.SEND_FAILED, 0, null);
    }

    public static OtpIssueResult rateLimited(long retryAfterSeconds) {
        return new OtpIssueResult(Status.RATE_LIMITED, Math.max(1, retryAfterSeconds), null);
    }

    public static OtpIssueResult invalidMobile() {
        return new OtpIssueResult(Status.INVALID_MOBILE, 0, null);
    }

    public Status getStatus() {
        return status;
    }

    public boolean isSent() {
        return status == Status.SENT;
    }

    public long getRetryAfterSeconds() {
        return retryAfterSeconds;
    }

    public Date getExpiresAt() {
        return expiresAt;
    }

    public enum Status {
        SENT,
        SEND_FAILED,
        RATE_LIMITED,
        INVALID_MOBILE,
        ;
    }
}
