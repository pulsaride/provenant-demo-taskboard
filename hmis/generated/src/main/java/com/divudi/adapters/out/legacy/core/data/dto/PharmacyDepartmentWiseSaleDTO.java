package com.divudi.adapters.out.legacy.core.data.dto;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.entity.Department;
import java.io.Serializable;

public class PharmacyDepartmentWiseSaleDTO implements Serializable {

    public PharmacyDepartmentWiseSaleDTO() {
    }

    public PharmacyDepartmentWiseSaleDTO(Department department, BillTypeAtomic billTypeAtomic, Double quantity) {
        this.department = department;
        this.billTypeAtomic = billTypeAtomic;
        this.quantity = quantity;
    }

    private static final long serialVersionUID = 1L;

    private Department department;

    private BillTypeAtomic billTypeAtomic;

    private Double quantity;

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public BillTypeAtomic getBillTypeAtomic() {
        return billTypeAtomic;
    }

    public void setBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        this.billTypeAtomic = billTypeAtomic;
    }

    public Double getQuantity() {
        return quantity;
    }

    public void setQuantity(Double quantity) {
        this.quantity = quantity;
    }

    @Override
    public String toString() {
        return "PharmacyDepartmentWiseSaleDTO{"
                + "department=" + (department == null ? null : department.getName())
                + ", billTypeAtomic=" + billTypeAtomic
                + ", quantity=" + quantity
                + '}';
    }
}
