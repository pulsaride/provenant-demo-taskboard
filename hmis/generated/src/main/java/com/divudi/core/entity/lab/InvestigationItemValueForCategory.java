package com.divudi.core.entity.lab;

import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;

import java.io.Serializable;

@Entity
public class InvestigationItemValueForCategory extends InvestigationItemValue implements Serializable {

    @ManyToOne
    private InvestigationItemValueCategory investigationItemValueCategory;

    public InvestigationItemValueCategory getInvestigationItemValueCategory() {
        return investigationItemValueCategory;
    }

    public void setInvestigationItemValueCategory(InvestigationItemValueCategory investigationItemValueCategory) {
        this.investigationItemValueCategory = investigationItemValueCategory;
    }
}
