package com.divudi.domain.core.data.table;

public class String2Value4Transfer {

    public String2Value4Transfer() {
    }

    public String2Value4Transfer(String fromDepartment, String toDepartment, Double transferValue, Double purchaseValue, Double retailValue, Double costValue) {
        this.fromDepartment = fromDepartment;
        this.toDepartment = toDepartment;
        this.transferValue = transferValue;
        this.purchaseValue = purchaseValue;
        this.retailValue = retailValue;
        this.costValue = costValue;
    }

    private String fromDepartment;

    private String toDepartment;

    private Double transferValue = 0.0;

    private Double purchaseValue = 0.0;

    private Double retailValue = 0.0;

    private Double costValue = 0.0;

    public String getFromDepartment() {
        return fromDepartment;
    }

    public void setFromDepartment(String fromDepartment) {
        this.fromDepartment = fromDepartment;
    }

    public String getToDepartment() {
        return toDepartment;
    }

    public void setToDepartment(String toDepartment) {
        this.toDepartment = toDepartment;
    }

    public Double getTransferValue() {
        return transferValue;
    }

    public void setTransferValue(Double transferValue) {
        this.transferValue = transferValue;
    }

    public Double getPurchaseValue() {
        return purchaseValue;
    }

    public void setPurchaseValue(Double purchaseValue) {
        this.purchaseValue = purchaseValue;
    }

    public Double getRetailValue() {
        return retailValue;
    }

    public void setRetailValue(Double retailValue) {
        this.retailValue = retailValue;
    }

    public Double getCostValue() {
        return costValue;
    }

    public void setCostValue(Double costValue) {
        this.costValue = costValue;
    }
}
