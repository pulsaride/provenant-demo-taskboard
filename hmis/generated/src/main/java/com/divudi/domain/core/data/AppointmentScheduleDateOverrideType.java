package com.divudi.domain.core.data;

public enum AppointmentScheduleDateOverrideType {
    BLOCKED("Blocked", "BLK"),
    CUSTOM_LIMIT("Custom Limit", "CUS"),
    CUSTOM_TIME("Custom Time", "TIM"),
    ;

    private AppointmentScheduleDateOverrideType(String displayName, String code) {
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
