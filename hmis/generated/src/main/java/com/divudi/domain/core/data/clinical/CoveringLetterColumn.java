package com.divudi.domain.core.data.clinical;

public enum CoveringLetterColumn {
    REF_NO("Ref No"),
    DATE("Date"),
    PATIENT("Patient"),
    POLICY_NO("Policy No"),
    AMOUNT("Bill Amount"),
    COMPANY_AMOUNT("Company Amount"),
    ;

    private CoveringLetterColumn(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
