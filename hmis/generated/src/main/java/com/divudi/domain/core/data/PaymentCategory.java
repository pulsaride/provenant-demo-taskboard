package com.divudi.domain.core.data;

public enum PaymentCategory {
    CREDIT_COLLECTION("Credit Collection"),
    NON_CREDIT_COLLECTION("Non-Credit Collection"),
    NON_CREDIT_SPEND("Cash Spend"),
    CREDIT_SPEND("Non-Cash Spend"),
    NO_PAYMENT("No Payment Involved"),
    OTHER("Other"),
    ;

    private PaymentCategory(String description) {
        this.description = description;
    }

    private final String description;

    public String getDescription() {
        return description;
    }
}
