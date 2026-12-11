package com.divudi.core.data.reports;

import com.divudi.core.data.reports.Report;

public enum ManagementReports implements IReportType {
    REFERRING_DOCTOR_WISE_REVENUE_REPORT("Referring Doctor Wise Revenue Report"),
    ;

    private ManagementReports(String displayName) {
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
