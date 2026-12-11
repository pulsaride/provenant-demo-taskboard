package com.divudi.domain.core.data;

public enum PaymentContext {
    PURCHASES("Purchases"),
    ACCEPTING_PAYMENTS("Accepting Payments"),
    ACCEPTING_PAYMENTS_FOR_CHANNELLING("Accepting Payments for Channelling"),
    CREDIT_SETTLEMENTS("Credit Settlements"),
    ;

    private PaymentContext(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
