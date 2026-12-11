package com.divudi.domain.core.data;

public enum MedicationAdministrationStatus {
    GIVEN("Given"),
    REFUSED("Refused"),
    HELD("Held"),
    ;

    private MedicationAdministrationStatus(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
