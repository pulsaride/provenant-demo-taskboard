package com.divudi.domain.service.otp;

import java.io.Serializable;

public class OtpVerifyResult implements Serializable {

    private OtpVerifyResult(Status status, String identifier) {
        this.status = status;
        this.identifier = identifier;
    }

    private static final long serialVersionUID = 1L;

    private final Status status;

    private final String identifier;

    public static OtpVerifyResult of(Status status) {
        return new OtpVerifyResult(status, null);
    }

    public static OtpVerifyResult verified(String identifier) {
        return new OtpVerifyResult(Status.VERIFIED, identifier);
    }

    public Status getStatus() {
        return status;
    }

    public boolean isVerified() {
        return status == Status.VERIFIED;
    }

    public String getIdentifier() {
        return identifier;
    }

    public enum Status {
        VERIFIED,
        INVALID,
        EXPIRED,
        NO_ACTIVE_CODE,
        TOO_MANY_ATTEMPTS,
        ;
    }
}
