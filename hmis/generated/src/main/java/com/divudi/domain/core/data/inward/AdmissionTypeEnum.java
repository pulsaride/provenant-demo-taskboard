package com.divudi.domain.core.data.inward;

public enum AdmissionTypeEnum {
    Admission("Inward Stay"),
    DayCase("Day Case"),
    ;

    private AdmissionTypeEnum(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
