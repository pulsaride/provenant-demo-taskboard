package com.divudi.domain.core.data;

public enum RequestStatus {
    PENDING("Pending"),
    UNDER_REVIEW("Under Review"),
    APPROVED("Approved"),
    REJECTED("Rejected"),
    COMPLETED("Completed"),
    CANCELLED("Cancelled"),
    EXPIRED("Expired"),
    ;

    private RequestStatus(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
