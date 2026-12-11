package com.divudi.domain.core.data;

public enum AuditEventStatus {
    STARTED("Started"),
    COMPLETED("Completed"),
    FAILED("Failed"),
    ;

    private AuditEventStatus(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
