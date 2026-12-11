package com.divudi.core.data.dto;

import com.divudi.core.entity.Department;
import java.io.Serializable;

public class PharmacyTransferReceiveByDepartmentDTO implements Serializable {

    public PharmacyTransferReceiveByDepartmentDTO() {
    }

    public PharmacyTransferReceiveByDepartmentDTO(Department fromDepartment, Double quantity) {
        this.fromDepartment = fromDepartment;
        this.quantity = quantity;
    }

    private static final long serialVersionUID = 1L;

    private Department fromDepartment;

    private Double quantity;

    public Department getFromDepartment() {
        return fromDepartment;
    }

    public void setFromDepartment(Department fromDepartment) {
        this.fromDepartment = fromDepartment;
    }

    public Double getQuantity() {
        return quantity;
    }

    public void setQuantity(Double quantity) {
        this.quantity = quantity;
    }

    @Override
    public String toString() {
        return "PharmacyTransferReceiveByDepartmentDTO{" +
                "fromDepartment=" + fromDepartment +
                ", quantity=" + quantity +
                '}';
    }
}
