package com.divudi.domain.core.data.analytics;

public enum ReportTemplateColumn {
    DATE("Date"),
    TIME("Time"),
    BILLTYPE("Bill Type"),
    INSTITUTION("Institution"),
    DEPARTMENT("Department"),
    BILLED_VALUE("Billed Value"),
    RETURNED_VALUE("Returned Value"),
    CANCELLED_VALUE("Cancelled Value"),
    ;

    private ReportTemplateColumn(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
