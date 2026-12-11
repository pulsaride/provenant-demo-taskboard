package com.divudi.adapters.out.legacy.core.data.lab;

import com.divudi.core.entity.lab.Investigation;

public class InvestigationWithCount {

    public InvestigationWithCount(Investigation investigation, Long iiCount) {
        this.investigation = investigation;
        this.iiCount = iiCount;
    }

    public InvestigationWithCount() {
    }

    Investigation investigation;

    Long iiCount;

    public Investigation getInvestigation() {
        return investigation;
    }

    public void setInvestigation(Investigation investigation) {
        this.investigation = investigation;
    }

    public Long getIiCount() {
        return iiCount;
    }

    public void setIiCount(Long iiCount) {
        this.iiCount = iiCount;
    }
}
