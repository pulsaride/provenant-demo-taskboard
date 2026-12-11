package com.divudi.domain.core.data;

public enum AppointmentType {
    IP_APPOINTMENT("Inpatient Appointment", "IPA"),
    IP_APPOINTMENT_CANCELATION("Cancel Inpatient Appointment", "IPA/CAN"),
    ;

    private AppointmentType(String displayName, String code) {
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
