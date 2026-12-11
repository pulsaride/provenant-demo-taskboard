package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.Institution;
import java.util.List;

public class InstitutionStock {

    private List<DepartmentStock> depatmentStocks;

    private double institutionTotal;

    private double institutionAverage;

    private Institution institution;

    public List<DepartmentStock> getDepatmentStocks() {
        return depatmentStocks;
    }

    public void setDepatmentStocks(List<DepartmentStock> depatmentStocks) {
        this.depatmentStocks = depatmentStocks;
    }

    public double getInstitutionTotal() {
        return institutionTotal;
    }

    public void setInstitutionTotal(double institutionTotal) {
        this.institutionTotal = institutionTotal;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public double getInstitutionAverage() {
        return institutionAverage;
    }

    public void setInstitutionAverage(double institutionAverage) {
        this.institutionAverage = institutionAverage;
    }
}
