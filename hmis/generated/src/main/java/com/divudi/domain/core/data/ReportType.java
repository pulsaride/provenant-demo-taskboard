package com.divudi.domain.core.data;

public enum ReportType {
    GENARATE("Genarate"),
    INTERFACE("Interface"),
    UPLOAD("Upload"),
    OTHER("Other"),
    ;

    private ReportType(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
