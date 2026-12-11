package com.divudi.domain.core.data;

public enum AppointmentScheduleType {
    TIME_BASED("Time Based", "TB"),
    DATE_BASED("Date Based", "DB"),
    ;

    private AppointmentScheduleType(String displayName, String code) {
        this.displayName = displayName;
        this.code = code;
    }

    private final String displayName;

    private final String code;

    public String getDisplayName() {
        return displayName;
    }

    public String getCode() {
        return code;
    }
}
