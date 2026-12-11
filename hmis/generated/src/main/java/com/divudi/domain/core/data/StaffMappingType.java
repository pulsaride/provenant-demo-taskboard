package com.divudi.domain.core.data;

public enum StaffMappingType {
    SAMPLE_TRANSPORTER("Sample Transporter"),
    ;

    private StaffMappingType(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }

    @Override
    public String toString() {
        return label;
    }
}
