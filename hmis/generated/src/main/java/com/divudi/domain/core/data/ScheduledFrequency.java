package com.divudi.domain.core.data;

public enum ScheduledFrequency {
    Midnight("Midnight"),
    Hourly("Hourly"),
    WeekEnd("Week End"),
    MonthEnd("Month End"),
    YearEnd("Year End"),
    ;

    private ScheduledFrequency(String label) {
        this.label = label;
    }

    private final String label;

    public String getLabel() {
        return label;
    }
}
