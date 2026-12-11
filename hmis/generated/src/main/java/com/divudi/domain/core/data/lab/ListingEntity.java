package com.divudi.domain.core.data.lab;

public enum ListingEntity {
    BILLS("Bills"),
    WORK_SHEET("Work Sheet"),
    BILL_ITEMS("Bill Items"),
    PATIENT_INVESTIGATIONS("Patient Investigations"),
    PATIENT_SAMPLES("Patient Samples"),
    PATIENT_SAMPLES_INDIVIDUAL("IndividualPatient Samples"),
    PATIENT_REPORTS("Patient Reports"),
    VIEW_BARCODE("View Barcodes"),
    BILL_BARCODES("Bill Barcodes"),
    PATIENT_SAMPLE_RUNS("Patient Sample Runs"),
    REPORT_PRINT("Patient Reports Print"),
    ;

    private ListingEntity(String label) {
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
