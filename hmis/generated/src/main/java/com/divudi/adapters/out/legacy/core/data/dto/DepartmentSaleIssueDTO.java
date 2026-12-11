package com.divudi.adapters.out.legacy.core.data.dto;

import com.divudi.core.entity.Department;
import java.io.Serializable;

public class DepartmentSaleIssueDTO implements Serializable {

    public DepartmentSaleIssueDTO() {
    }

    public DepartmentSaleIssueDTO(Department department, Double retailSaleQty, Double wholesaleSaleQty, Double inpatientIssueQty) {
        this.department = department;
        this.retailSaleQty = retailSaleQty;
        this.wholesaleSaleQty = wholesaleSaleQty;
        this.inpatientIssueQty = inpatientIssueQty;
    }

    private static final long serialVersionUID = 1L;

    private Department department;

    private Double retailSaleQty;

    private Double wholesaleSaleQty;

    private Double inpatientIssueQty;

    public Double getTotalQty() {
        double total = 0.0;
        if (retailSaleQty != null) {
            total += retailSaleQty;
        }
        if (wholesaleSaleQty != null) {
            total += wholesaleSaleQty;
        }
        if (inpatientIssueQty != null) {
            total += inpatientIssueQty;
        }
        return total;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Double getRetailSaleQty() {
        return retailSaleQty;
    }

    public void setRetailSaleQty(Double retailSaleQty) {
        this.retailSaleQty = retailSaleQty;
    }

    public Double getWholesaleSaleQty() {
        return wholesaleSaleQty;
    }

    public void setWholesaleSaleQty(Double wholesaleSaleQty) {
        this.wholesaleSaleQty = wholesaleSaleQty;
    }

    public Double getInpatientIssueQty() {
        return inpatientIssueQty;
    }

    public void setInpatientIssueQty(Double inpatientIssueQty) {
        this.inpatientIssueQty = inpatientIssueQty;
    }

    @Override
    public String toString() {
        return "DepartmentSaleIssueDTO{"
                + "department=" + (department != null ? department.getName() : "null")
                + ", retailSaleQty=" + retailSaleQty
                + ", wholesaleSaleQty=" + wholesaleSaleQty
                + ", inpatientIssueQty=" + inpatientIssueQty
                + ", totalQty=" + getTotalQty()
                + '}';
    }
}
