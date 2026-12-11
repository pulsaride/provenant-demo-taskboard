package com.divudi.domain.core.data;

public enum ServiceType {
    OPD("Outpatient Department"),
    PROFESSIONAL_PAYMENT("Professional Payment"),
    PHARMACY("Pharmacy"),
    STORE("Store"),
    CHANNELLING("Channelling"),
    COLLECTING_CENTRE("Collecting Centre"),
    OTHER("Other"),
    SETTLEMENT("Settlement"),
    INWARD("Inward"),
    INWARD_SERVICE("Inward SERVICE"),
    PATIENT_DEPOSIT("PATIENT DEPOSIT"),
    COMPANY_CREDIT("COMPANY CREDIT"),
    AGENCY("Agency"),
    ;

    private ServiceType(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
