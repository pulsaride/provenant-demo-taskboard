package com.divudi.core.data.inward;

public enum PatientEncounterComponentType {
    Performed_By("Performed By"),
    Assisted_by("Assisted By"),
    Ananesthesia_by("Anaesthesia By"),
    Item("Item"),
    Category("Category"),
    ;

    private PatientEncounterComponentType(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
