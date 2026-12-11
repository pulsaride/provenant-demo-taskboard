package com.divudi.domain.core.data.hr;

public enum Relationship {
    NextOfKin("Next of Kin", "Next of Kin"),
    Guardian("Guardian", "Dependent"),
    Dependent("Dependent", "Guardian"),
    Spouse("Spouse", "Spouse"),
    Parent("Parent", "Child"),
    Child("Child", "Parent"),
    Sibling("Sibling", "Sibling"),
    EmergencyContact("Emergency Contact", "Emergency Contact"),
    Other("Other", "Other"),
    ;

    private Relationship(String label, String inverseLabel) {
        this.label = label;
        this.inverseLabel = inverseLabel;
    }

    private final String label;

    private final String inverseLabel;

    public String getLabel() {
        return label;
    }

    public String getInverseLabel() {
        return inverseLabel;
    }
}
