package com.divudi.domain.core.data;

public enum BillCategory {
    BILL("Bill"),
    PREBILL("Prebill"),
    CANCELLATION("Cancellation"),
    PAYMENTS("Payments"),
    REFUND("Refund"),
    ;

    private BillCategory(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
