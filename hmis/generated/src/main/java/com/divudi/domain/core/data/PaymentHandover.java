package com.divudi.domain.core.data;

public enum PaymentHandover {
    FLOATS("Floats"),
    FLOAT_OUT("Float Sent (Cash)"),
    FLOAT_IN("Net Float (Cash)"),
    USER_COLLECTED("Collected by User"),
    OTHER_USERS_COLLECTED_AND_HANDED_OVER("Collected by Other Users and Handed Over"),
    ;

    private PaymentHandover(String description) {
        this.description = description;
    }

    private final String description;

    public String getDescription() {
        return description;
    }
}
