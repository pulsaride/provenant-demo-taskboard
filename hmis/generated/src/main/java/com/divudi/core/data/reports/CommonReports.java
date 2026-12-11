package com.divudi.core.data.reports;

public enum CommonReports implements IReportType {
    LAB_DASHBOARD("Lab Dashboard"),
    OPD_REPORTS("OPD Reports"),
    LAB_REPORTS("Lab Reports"),
    ;

    private CommonReports(String displayName) {
        this.displayName = displayName;
    }

    private final String displayName;

    @Override
    public String getDisplayName() {
        return displayName;
    }

    @Override
    public String getReportType() {
        return this.getClass().getSimpleName();
    }

    @Override
    public String getReportName() {
        return this.name();
    }
}
