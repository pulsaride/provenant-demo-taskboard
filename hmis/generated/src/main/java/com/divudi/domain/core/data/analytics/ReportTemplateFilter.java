package com.divudi.domain.core.data.analytics;

public enum ReportTemplateFilter {
    DATE("Date"),
    FROM_DATE("From Date"),
    TO_DATE("To Date"),
    INSTITUTION("Institution"),
    DEPARTMENT("Department"),
    CREDIT_COMPANY("Credit Company"),
    FROM_INSTITUTION("From Institution"),
    FROM_DEPARTMENT("From Department"),
    TO_INSTITUTION("To Institution"),
    TO_DEPARTMENT("To Department"),
    ;

    private ReportTemplateFilter(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
