package com.divudi.domain.core.data.lab;

public enum CollectingCentreBillingType {
    AGENT_BILLING("Agent Billing"),
    HOSPITAL_BILLING("Hospital Billing"),
    ;

    private CollectingCentreBillingType(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
