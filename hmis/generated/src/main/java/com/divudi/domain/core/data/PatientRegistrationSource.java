package com.divudi.domain.core.data;

public enum PatientRegistrationSource {
    WALK_IN("Walk-in"),
    INWARD_ADMISSION("Inward Admission"),
    NEWBORN("Newborn"),
    CALL_CENTRE("Call Centre"),
    KIOSK("Kiosk"),
    ONLINE_SELF("Online / Self"),
    THIRD_PARTY_AGENT("Third Party Agent"),
    ON_ADMISSION_DEATH("On Admission Death"),
    ;

    private PatientRegistrationSource(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
