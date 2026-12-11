package com.divudi.domain.core.data;

public enum PersonInstitutionType {
    Channelling,
    Opd,
    Inward,
    ;

    public String getLabel() {
        return this.toString();
    }
}
