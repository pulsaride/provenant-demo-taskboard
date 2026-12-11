package com.divudi.domain.core.data;

public enum PettyCashType {
    STAFF("Staff"),
    DEPARTMENT("Department"),
    PERSON("Person"),
    NEWPERSON("New Person"),
    ;

    private PettyCashType(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
