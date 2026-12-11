package com.divudi.core.data.dto;

import java.io.Serializable;

public class CategoryDayEndReportDto implements Serializable {

    public CategoryDayEndReportDto() {
    }

    public CategoryDayEndReportDto(String categoryName, String subCategoryName, double cashValue, double creditValue, long billCount) {
        this.categoryName = categoryName;
        this.subCategoryName = subCategoryName;
        this.cashValue = cashValue;
        this.creditValue = creditValue;
        this.totalValue = cashValue + creditValue;
        this.billCount = billCount;
    }

    public CategoryDayEndReportDto(String categoryName, double totalValue, long billCount) {
        this.categoryName = categoryName;
        this.totalValue = totalValue;
        this.billCount = billCount;
    }

    public CategoryDayEndReportDto(String categoryName, String billType, String paymentMethod, double totalValue, long billCount) {
        this.categoryName = categoryName;
        this.billType = billType;
        this.paymentMethod = paymentMethod;
        this.totalValue = totalValue;
        this.billCount = billCount;
    }

    private String categoryName;

    private String subCategoryName;

    private double cashValue;

    private double creditValue;

    private double totalValue;

    private String billType;

    private String paymentMethod;

    private long billCount;

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public String getSubCategoryName() {
        return subCategoryName;
    }

    public void setSubCategoryName(String subCategoryName) {
        this.subCategoryName = subCategoryName;
    }

    public double getCashValue() {
        return cashValue;
    }

    public void setCashValue(double cashValue) {
        this.cashValue = cashValue;
    }

    public double getCreditValue() {
        return creditValue;
    }

    public void setCreditValue(double creditValue) {
        this.creditValue = creditValue;
    }

    public double getTotalValue() {
        return totalValue;
    }

    public void setTotalValue(double totalValue) {
        this.totalValue = totalValue;
    }

    public String getBillType() {
        return billType;
    }

    public void setBillType(String billType) {
        this.billType = billType;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public long getBillCount() {
        return billCount;
    }

    public void setBillCount(long billCount) {
        this.billCount = billCount;
    }
}
