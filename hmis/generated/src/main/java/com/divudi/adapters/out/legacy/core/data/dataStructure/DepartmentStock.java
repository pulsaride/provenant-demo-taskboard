package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.Department;

public class DepartmentStock {

    private Department department;

    private double stock;

    private double average;

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public double getStock() {
        return stock;
    }

    public void setStock(double stock) {
        this.stock = stock;
    }

    public double getAverage() {
        return average;
    }

    public void setAverage(double average) {
        this.average = average;
    }
}
