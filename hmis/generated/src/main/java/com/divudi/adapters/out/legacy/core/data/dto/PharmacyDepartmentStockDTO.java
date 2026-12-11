package com.divudi.adapters.out.legacy.core.data.dto;

import com.divudi.core.entity.Department;
import java.io.Serializable;

public class PharmacyDepartmentStockDTO implements Serializable {

    public PharmacyDepartmentStockDTO() {
    }

    public PharmacyDepartmentStockDTO(Department department, Double qty) {
        this.department = department;
        this.qty = qty;
    }

    public PharmacyDepartmentStockDTO(String departmentName, String institutionName, String siteName, Double qty) {
        this.departmentName = departmentName;
        this.institutionName = institutionName;
        this.siteName = siteName;
        this.qty = qty;
    }

    private static final long serialVersionUID = 1L;

    private Department department;

    private Double qty;

    private String departmentName;

    private String institutionName;

    private String siteName;

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public String getInstitutionName() {
        return institutionName;
    }

    public String getSiteName() {
        return siteName;
    }

    public Double getQty() {
        return qty;
    }

    public void setQty(Double qty) {
        this.qty = qty;
    }

    @Override
    public String toString() {
        return "PharmacyDepartmentStockDTO{" +
                "department=" + (department != null ? department.getName() : departmentName) +
                ", qty=" + qty +
                '}';
    }
}
