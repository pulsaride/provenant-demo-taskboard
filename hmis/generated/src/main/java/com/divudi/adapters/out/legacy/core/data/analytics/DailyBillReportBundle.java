package com.divudi.adapters.out.legacy.core.data.analytics;

import java.util.ArrayList;
import java.util.List;

public class DailyBillReportBundle {

    public DailyBillReportBundle() {
        this.billSummaries = new ArrayList<>();
    }

    private List<DailyBillTypeSummary> billSummaries;

    public void setBillSummaries(List<DailyBillTypeSummary> billSummaries) {
        this.billSummaries = billSummaries;
    }

    public List<DailyBillTypeSummary> getBillSummaries() {
        if (billSummaries == null) {
            billSummaries = new ArrayList<>();
        }
        return billSummaries;
    }

    public void addBillSummary(DailyBillTypeSummary summary) {
        this.billSummaries.add(summary);
    }
}
