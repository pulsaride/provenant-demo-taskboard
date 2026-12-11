package com.divudi.domain.core.data.inward;

public enum EncounterRegistrationFlag {
    STANDARD("Standard"),
    ON_ADMISSION_DEATH("On Admission Death"),
    RAPID_TEMP_AE("Provisional Emergency"),
    ;

    private EncounterRegistrationFlag(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
