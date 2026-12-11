package com.divudi.domain.core.data.inward;

public enum TimedItemDurationUnit {
    ONE_TIME,
    MINUTE,
    HOUR,
    DAY,
    ;

    public double getMinutesPerUnit() {
        switch (this) {
            case MINUTE:
                return 1.0;
            case DAY:
                return 60.0 * 24.0;
            case HOUR:
            default:
                return 60.0;
        }
    }

    public String getLabel() {
        switch (this) {
            case ONE_TIME:
                return "One Time Fee";
            case MINUTE:
                return "Per Minute";
            case DAY:
                return "Per Day";
            case HOUR:
            default:
                return "Per Hour";
        }
    }
}
