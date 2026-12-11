package com.divudi.domain.core.data.lab;

public enum SearchDateType {
    ORDERED_DATE("Ordered Date"),
    SAMPLE_GENERATED_DATE("Sample Generated Date"),
    SAMPLE_COLLECTED_DATE("Sample Collected Date"),
    SAMPLE_SENT_DATE("Sample Sent Date"),
    SAMPLE_ACCEPTED_DATE("Sample Accepted Date"),
    REPORT_AUTHORIZED("Report Authorized"),
    REPORT_PRINTED("Report Printed"),
    ;

    private SearchDateType(String label) {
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
