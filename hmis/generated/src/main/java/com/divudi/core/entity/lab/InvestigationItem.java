package com.divudi.core.entity.lab;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.OneToMany;

import jakarta.persistence.CascadeType;
import jakarta.persistence.FetchType;
import java.io.Serializable;
import java.util.List;

@Entity
public class InvestigationItem extends ReportItem implements Serializable {

    @OneToMany(mappedBy = "investigationItem", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    List<InvestigationItemValue> investigationItemValues;

    public List<InvestigationItemValue> getInvestigationItemValues() {
        return investigationItemValues;
    }

    public void setInvestigationItemValues(List<InvestigationItemValue> investigationItemValues) {
        this.investigationItemValues = investigationItemValues;
    }
}
