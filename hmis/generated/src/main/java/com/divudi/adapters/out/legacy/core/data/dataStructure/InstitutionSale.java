package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.Institution;
import java.util.List;

public class InstitutionSale {

    private List<DepartmentSale> departmentSales;

    private double institutionValue;

    private double institutionQty;

    private Institution institution;

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public List<DepartmentSale> getDepartmentSales() {
        return departmentSales;
    }

    public void setDepartmentSales(List<DepartmentSale> departmentSales) {
        this.departmentSales = departmentSales;
    }

    public double getInstitutionQty() {
        return institutionQty;
    }

    public void setInstitutionQty(double institutionQty) {
        this.institutionQty = institutionQty;
    }

    public double getInstitutionValue() {
        return institutionValue;
    }

    public void setInstitutionValue(double institutionValue) {
        this.institutionValue = institutionValue;
    }
}
