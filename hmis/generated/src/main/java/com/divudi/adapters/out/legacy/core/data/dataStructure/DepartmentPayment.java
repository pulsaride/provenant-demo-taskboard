package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.Department;

public class DepartmentPayment {

    private Department department;

    private double totalPayment;

    String specility;

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public double getTotalPayment() {
        return totalPayment;
    }

    public void setTotalPayment(double totalPayment) {
        this.totalPayment = totalPayment;
    }

    public String getSpecility() {
        return specility;
    }

    public void setSpecility(String specility) {
        this.specility = specility;
    }
}
