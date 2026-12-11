package com.divudi.domain.core.data.dto;

import java.io.Serializable;
import java.util.Date;

public class ExpiryItemStockListDto implements Serializable {

    public ExpiryItemStockListDto() {
    }

    public ExpiryItemStockListDto(Long stockId, String departmentName, String categoryCode, String categoryName, String itemCode, String itemName, String uom, String itemType, Long batchNumber, Date expiryDate, Double costRate, Double retailRate, Double stockQuantity) {
        this.stockId = stockId;
        this.departmentName = departmentName;
        this.categoryCode = categoryCode;
        this.categoryName = categoryName;
        this.itemCode = itemCode;
        this.itemName = itemName;
        this.uom = uom;
        this.itemType = itemType;
        this.batchNumber = batchNumber;
        this.expiryDate = expiryDate;
        this.costRate = costRate;
        this.retailRate = retailRate;
        this.stockQuantity = stockQuantity;

        // Calculate values
        this.valueAtCostRate = (costRate != null && stockQuantity != null) ? costRate * stockQuantity : 0.0;
        this.valueAtRetailRate = (retailRate != null && stockQuantity != null) ? retailRate * stockQuantity : 0.0;
    }

    public ExpiryItemStockListDto(Long stockId, String departmentName, String categoryCode, String categoryName, String itemCode, String itemName, String uom, String itemType, Long batchNumber, Date expiryDate, Double costRate, Double retailRate, Double stockQuantity, String dosageFormName) {
        this(stockId, departmentName, categoryCode, categoryName, itemCode, itemName, uom, itemType, batchNumber, expiryDate, costRate, retailRate, stockQuantity);
        this.dosageFormName = dosageFormName;
        System.out.println("Creating ExpiryItemStockListDto with dosage form: " + stockId);
    }

    public ExpiryItemStockListDto(Long stockId, String departmentName, String categoryCode, String categoryName, String itemCode, String itemName, String uom, String itemType, Long batchNumber, Date expiryDate, Double costRate, Double retailRate, Double stockQuantity, String dosageFormName, String batchNo) {
        this(stockId, departmentName, categoryCode, categoryName, itemCode, itemName, uom, itemType, batchNumber, expiryDate, costRate, retailRate, stockQuantity);
        this.dosageFormName = dosageFormName;
        this.batchNo = batchNo;
    }

    private static final long serialVersionUID = 1L;

    private Long stockId;

    private String departmentName;

    private String categoryCode;

    private String categoryName;

    private String itemCode;

    private String itemName;

    private String uom;

    private String itemType;

    private Long batchNumber;

    private String batchNo;

    private Date expiryDate;

    private Double costRate;

    private Double retailRate;

    private Double stockQuantity;

    private String dosageFormName;

    private Double valueAtCostRate;

    private Double valueAtRetailRate;

    public Long getStockId() {
        return stockId;
    }

    public void setStockId(Long stockId) {
        this.stockId = stockId;
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }

    public String getCategoryCode() {
        return categoryCode;
    }

    public void setCategoryCode(String categoryCode) {
        this.categoryCode = categoryCode;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public String getItemCode() {
        return itemCode;
    }

    public void setItemCode(String itemCode) {
        this.itemCode = itemCode;
    }

    public String getItemName() {
        return itemName;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public String getUom() {
        return uom;
    }

    public void setUom(String uom) {
        this.uom = uom;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public String getBatchNo() {
        return batchNo;
    }

    public void setBatchNo(String batchNo) {
        this.batchNo = batchNo;
    }

    public Long getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(Long batchNumber) {
        this.batchNumber = batchNumber;
    }

    public Date getExpiryDate() {
        return expiryDate;
    }

    public void setExpiryDate(Date expiryDate) {
        this.expiryDate = expiryDate;
    }

    public Double getCostRate() {
        return costRate;
    }

    public void setCostRate(Double costRate) {
        this.costRate = costRate;
        // Recalculate value when rate changes
        this.valueAtCostRate = (costRate != null && stockQuantity != null) ? costRate * stockQuantity : 0.0;
    }

    public Double getRetailRate() {
        return retailRate;
    }

    public void setRetailRate(Double retailRate) {
        this.retailRate = retailRate;
        // Recalculate value when rate changes
        this.valueAtRetailRate = (retailRate != null && stockQuantity != null) ? retailRate * stockQuantity : 0.0;
    }

    public Double getStockQuantity() {
        return stockQuantity;
    }

    public void setStockQuantity(Double stockQuantity) {
        this.stockQuantity = stockQuantity;
        // Recalculate values when quantity changes
        this.valueAtCostRate = (costRate != null && stockQuantity != null) ? costRate * stockQuantity : 0.0;
        this.valueAtRetailRate = (retailRate != null && stockQuantity != null) ? retailRate * stockQuantity : 0.0;
    }

    public Double getValueAtCostRate() {
        return valueAtCostRate;
    }

    public void setValueAtCostRate(Double valueAtCostRate) {
        this.valueAtCostRate = valueAtCostRate;
    }

    public Double getValueAtRetailRate() {
        return valueAtRetailRate;
    }

    public void setValueAtRetailRate(Double valueAtRetailRate) {
        this.valueAtRetailRate = valueAtRetailRate;
    }

    public String getDosageFormName() {
        return dosageFormName;
    }

    public void setDosageFormName(String dosageFormName) {
        this.dosageFormName = dosageFormName;
    }
}
