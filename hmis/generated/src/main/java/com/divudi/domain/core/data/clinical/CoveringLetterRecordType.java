package com.divudi.domain.core.data.clinical;

public enum CoveringLetterRecordType {
    Admission("Admissions"),
    OpdBill("OPD Credit Bills"),
    ;

    private CoveringLetterRecordType(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
