package com.divudi.adapters.out.legacy.core.data.dto;

import com.divudi.core.entity.Department;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

public class PharmacyDepartmentWiseSaleGroupDTO implements Serializable {

    public PharmacyDepartmentWiseSaleGroupDTO() {
    }

    public PharmacyDepartmentWiseSaleGroupDTO(Department department) {
        this.department = department;
    }

    private static final long serialVersionUID = 1L;

    private Department department;

    private List<PharmacyDepartmentWiseSaleDTO> rows = new ArrayList<>();

    private Double departmentTotal = 0.0;

    public void addRow(PharmacyDepartmentWiseSaleDTO row) {
        if (row == null) {
            return;
        }
        rows.add(row);
        if (row.getQuantity() != null) {
            departmentTotal += row.getQuantity();
        }
    }

    public String getDepartmentName() {
        if ((department == null) || (department.getName() == null)) {
            return "Not Specified";
        }
        return department.getName();
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public List<PharmacyDepartmentWiseSaleDTO> getRows() {
        return rows;
    }

    public void setRows(List<PharmacyDepartmentWiseSaleDTO> rows) {
        this.rows = rows;
    }

    public Double getDepartmentTotal() {
        return departmentTotal;
    }

    public void setDepartmentTotal(Double departmentTotal) {
        this.departmentTotal = departmentTotal;
    }

    @Override
    public String toString() {
        return "PharmacyDepartmentWiseSaleGroupDTO{"
                + "department=" + getDepartmentName()
                + ", rows=" + rows.size()
                + ", departmentTotal=" + departmentTotal
                + '}';
    }
}
