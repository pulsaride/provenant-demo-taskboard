package com.divudi.domain.service.pharmacy;

public class PharmacyPoCancellationException extends Exception {

    public PharmacyPoCancellationException(Reason reason, String message) {
        super(message);
        this.reason = reason;
    }

    private final Reason reason;

    public Reason getReason() {
        return reason;
    }

    public enum Reason {
        NOT_FOUND,
        NOT_APPROVAL_TYPE,
        ALREADY_CANCELLED,
        CONFIG_DISABLED,
        GRN_EXISTS,
        CANCELLATION_BILL,
        ;
    }
}
