package com.divudi.domain.core.data;

public enum AppointmentStatus {
    PENDING("Pending"),
    COMPLETE("Complete"),
    CANCEL("Cancel"),
    ;

    private AppointmentStatus(String name) {
        this.name = name;
    }

    private final String name;

    public String getName() {
        return name;
    }
}
