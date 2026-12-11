package com.divudi.domain.core.data.dto;

import java.io.Serializable;

public class InpatientPharmacyDepartmentSummaryDTO implements Serializable {

    public InpatientPharmacyDepartmentSummaryDTO() {
    }

    public InpatientPharmacyDepartmentSummaryDTO(String departmentName) {
        this.departmentName = departmentName;
    }

    private String departmentName;

    private double qty;

    private double total;

    private double margin;

    private double discount;

    private double netTotal;

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }

    public double getQty() {
        return qty;
    }

    public void setQty(double qty) {
        this.qty = qty;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public double getMargin() {
        return margin;
    }

    public void setMargin(double margin) {
        this.margin = margin;
    }

    public double getDiscount() {
        return discount;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(double netTotal) {
        this.netTotal = netTotal;
    }
}
