package com.divudi.core.data.reports;

import com.divudi.core.data.reports.Report;

public enum SummaryReports implements IReportType {
    PHARMACY_INCOME_REPORT("Pharmacy Income Report"),
    DAILY_STOCK_BALANCE_REPORT("Daily Stock Balance Report"),
    PHARMACY_INCOME_AND_COST_REPORT("Pharmacy Income and Cost Report"),
    PHARMACY_MOVEMENT_OUT_REPORT("Pharmacy Movement Out Report"),
    BILL_TYPE_LIST_REPORT("Bill Type List Report"),
    PHARMACY_F9B_REPORT("Pharmacy F 9B Report"),
    ;

    private SummaryReports(String displayName) {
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
