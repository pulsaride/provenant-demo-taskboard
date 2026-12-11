package com.divudi.core.entity.lab;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.ManyToOne;

import com.divudi.domain.core.data.InvestigationReportType;
import com.divudi.domain.core.data.SymanticType;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Item;
import jakarta.persistence.EnumType;
import java.io.Serializable;

@Entity
public class Investigation extends Item implements Serializable {

    static final long serialVersionUID = 1L;

    @ManyToOne
    @Deprecated
    InvestigationCategory investigationCategory;

    @ManyToOne
    InvestigationTube investigationTube;

    @ManyToOne
    Sample sample;

    Double SampleVolume;

    boolean bypassSampleWorkflow;

    @Enumerated(value = EnumType.STRING)
    InvestigationReportType reportType;

    @Override
    public Category getCategory() {
        Category stored = super.getCategory();
        return stored != null ? stored : investigationCategory;
    }

    public Category getStoredCategory() {
        return super.getCategory();
    }

    public InvestigationCategory getInvestigationCategory() {
        return investigationCategory;
    }

    public void setInvestigationCategory(InvestigationCategory investigationCategory) {
        this.investigationCategory = investigationCategory;
    }

    public InvestigationTube getInvestigationTube() {
        return investigationTube;
    }

    public void setInvestigationTube(InvestigationTube investigationTube) {
        this.investigationTube = investigationTube;
    }

    public Sample getSample() {
        return sample;
    }

    public void setSample(Sample sample) {
        this.sample = sample;
    }

    public Double getSampleVolume() {
        return SampleVolume;
    }

    public void setSampleVolume(Double SampleVolume) {
        this.SampleVolume = SampleVolume;
    }

    public boolean isBypassSampleWorkflow() {
        return bypassSampleWorkflow;
    }

    public void setBypassSampleWorkflow(boolean bypassSampleWorkflow) {
        this.bypassSampleWorkflow = bypassSampleWorkflow;
    }

    public InvestigationReportType getReportType() {
        if (reportType == null) {
            reportType = InvestigationReportType.General;
        }
        return reportType;
    }

    public void setReportType(InvestigationReportType reportType) {
        this.reportType = reportType;
    }

    @Override
    public SymanticType getSymanticType() {
        return SymanticType.Laboratory_Procedure;
    }
}
