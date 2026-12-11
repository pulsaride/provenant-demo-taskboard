package com.divudi.domain.core.data;

public enum SpecificPatientStatus {
    NORMAL("Normal Person"),
    VIP("Very Important Person"),
    VVIP("Very Very Important Person"),
    STAFF("Staff Member"),
    ;

    private SpecificPatientStatus(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
