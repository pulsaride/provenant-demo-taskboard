package com.divudi.domain.core.data;

public enum RequestCategory {
    CANCELLATION("Cancellation"),
    REFUND("Refund"),
    EDIT("Edit"),
    ADJUSTMENT("Adjustment"),
    APROVEL("Approval"),
    ;

    private RequestCategory(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
