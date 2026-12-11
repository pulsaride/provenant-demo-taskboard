package com.divudi.domain.core.data.dto;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

public class TransferReceiveItemRowDto implements Serializable {

    public TransferReceiveItemRowDto() {
    }

    private static final long serialVersionUID = 1L;

    private int serialNo;

    private String itemName;

    private String itemCode;

    private String batchNo;

    private Date dateOfExpire;

    private double rate;

    private double netRate;

    private double issuedQty;

    private double remainingUnits;

    private BigDecimal receivingQty;

    private double value;

    private Long issuedBillItemId;

    private Long staffStockId;

    private Long itemBatchId;

    private Long itemId;

    private Long ampItemId;

    private String departmentType;

    private double unitsPerPack;

    private double purchaseRate;

    private double retailRate;

    private double wholesaleRate;

    private double costRate;

    private double batchRetailRate;

    private double batchPurchaseRate;

    private double batchWholesaleRate;

    private Double batchCostRate;

    private BigDecimal grossRate;

    public int getSerialNo() {
        return serialNo;
    }

    public void setSerialNo(int serialNo) {
        this.serialNo = serialNo;
    }

    public String getItemName() {
        return itemName;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public String getItemCode() {
        return itemCode;
    }

    public void setItemCode(String itemCode) {
        this.itemCode = itemCode;
    }

    public String getBatchNo() {
        return batchNo;
    }

    public void setBatchNo(String batchNo) {
        this.batchNo = batchNo;
    }

    public Date getDateOfExpire() {
        return dateOfExpire;
    }

    public void setDateOfExpire(Date dateOfExpire) {
        this.dateOfExpire = dateOfExpire;
    }

    public double getRate() {
        return rate;
    }

    public void setRate(double rate) {
        this.rate = rate;
    }

    public double getNetRate() {
        return netRate;
    }

    public void setNetRate(double netRate) {
        this.netRate = netRate;
    }

    public double getIssuedQty() {
        return issuedQty;
    }

    public void setIssuedQty(double issuedQty) {
        this.issuedQty = issuedQty;
    }

    public double getRemainingUnits() {
        return remainingUnits;
    }

    public void setRemainingUnits(double remainingUnits) {
        this.remainingUnits = remainingUnits;
    }

    public BigDecimal getReceivingQty() {
        return receivingQty;
    }

    public void setReceivingQty(BigDecimal receivingQty) {
        this.receivingQty = receivingQty;
    }

    public double getValue() {
        return value;
    }

    public void setValue(double value) {
        this.value = value;
    }

    public Long getIssuedBillItemId() {
        return issuedBillItemId;
    }

    public void setIssuedBillItemId(Long issuedBillItemId) {
        this.issuedBillItemId = issuedBillItemId;
    }

    public Long getStaffStockId() {
        return staffStockId;
    }

    public void setStaffStockId(Long staffStockId) {
        this.staffStockId = staffStockId;
    }

    public Long getItemBatchId() {
        return itemBatchId;
    }

    public void setItemBatchId(Long itemBatchId) {
        this.itemBatchId = itemBatchId;
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public Long getAmpItemId() {
        return ampItemId;
    }

    public void setAmpItemId(Long ampItemId) {
        this.ampItemId = ampItemId;
    }

    public String getDepartmentType() {
        return departmentType;
    }

    public void setDepartmentType(String departmentType) {
        this.departmentType = departmentType;
    }

    public double getUnitsPerPack() {
        return unitsPerPack;
    }

    public void setUnitsPerPack(double unitsPerPack) {
        this.unitsPerPack = unitsPerPack;
    }

    public double getPurchaseRate() {
        return purchaseRate;
    }

    public void setPurchaseRate(double purchaseRate) {
        this.purchaseRate = purchaseRate;
    }

    public double getRetailRate() {
        return retailRate;
    }

    public void setRetailRate(double retailRate) {
        this.retailRate = retailRate;
    }

    public double getWholesaleRate() {
        return wholesaleRate;
    }

    public void setWholesaleRate(double wholesaleRate) {
        this.wholesaleRate = wholesaleRate;
    }

    public double getCostRate() {
        return costRate;
    }

    public void setCostRate(double costRate) {
        this.costRate = costRate;
    }

    public double getBatchRetailRate() {
        return batchRetailRate;
    }

    public void setBatchRetailRate(double batchRetailRate) {
        this.batchRetailRate = batchRetailRate;
    }

    public double getBatchPurchaseRate() {
        return batchPurchaseRate;
    }

    public void setBatchPurchaseRate(double batchPurchaseRate) {
        this.batchPurchaseRate = batchPurchaseRate;
    }

    public double getBatchWholesaleRate() {
        return batchWholesaleRate;
    }

    public void setBatchWholesaleRate(double batchWholesaleRate) {
        this.batchWholesaleRate = batchWholesaleRate;
    }

    public Double getBatchCostRate() {
        return batchCostRate;
    }

    public void setBatchCostRate(Double batchCostRate) {
        this.batchCostRate = batchCostRate;
    }

    public BigDecimal getGrossRate() {
        return grossRate;
    }

    public void setGrossRate(BigDecimal grossRate) {
        this.grossRate = grossRate;
    }
}
