package com.divudi.domain.core.data.dataStructure;

import com.divudi.domain.core.data.hr.ExtraDutyType;

public class ExtraDutyCount {

    private ExtraDutyType extraDutyType;

    private double count;

    public ExtraDutyType getExtraDutyType() {
        return extraDutyType;
    }

    public void setExtraDutyType(ExtraDutyType extraDutyType) {
        this.extraDutyType = extraDutyType;
    }

    public double getCount() {
        return count;
    }

    public void setCount(double count) {
        this.count = count;
    }
}
