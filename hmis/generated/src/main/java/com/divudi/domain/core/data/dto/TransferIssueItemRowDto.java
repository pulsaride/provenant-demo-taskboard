package com.divudi.domain.core.data.dto;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

public class TransferIssueItemRowDto implements Serializable {

    public TransferIssueItemRowDto() {
    }

    private static final long serialVersionUID = 1L;

    private int serialNo;

    private String itemName;

    private String itemCode;

    private String batchNo;

    private Date dateOfExpire;

    private Long requestedBillItemId;

    private Long itemId;

    private Long ampItemId;

    private String itemDtype;

    private String departmentType;

    private double unitsPerPack = 1.0;

    private Long deptStockId;

    private Long itemBatchId;

    private double availableStock;

    private double requestedQty;

    private double alreadyIssuedQty;

    private double remainingQty;

    private BigDecimal issuingQty;

    private BigDecimal grossRate;

    private double lineTotal;

    private double purchaseRate;

    private double retailRate;

    private double wholesaleRate;

    private double costRate;

    private double batchRetailRate;

    private double batchPurchaseRate;

    private double batchWholesaleRate;

    private Double batchCostRate;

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

    public Long getRequestedBillItemId() {
        return requestedBillItemId;
    }

    public void setRequestedBillItemId(Long requestedBillItemId) {
        this.requestedBillItemId = requestedBillItemId;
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

    public String getItemDtype() {
        return itemDtype;
    }

    public void setItemDtype(String itemDtype) {
        this.itemDtype = itemDtype;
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

    public Long getDeptStockId() {
        return deptStockId;
    }

    public void setDeptStockId(Long deptStockId) {
        this.deptStockId = deptStockId;
    }

    public Long getItemBatchId() {
        return itemBatchId;
    }

    public void setItemBatchId(Long itemBatchId) {
        this.itemBatchId = itemBatchId;
    }

    public double getAvailableStock() {
        return availableStock;
    }

    public void setAvailableStock(double availableStock) {
        this.availableStock = availableStock;
    }

    public double getRequestedQty() {
        return requestedQty;
    }

    public void setRequestedQty(double requestedQty) {
        this.requestedQty = requestedQty;
    }

    public double getAlreadyIssuedQty() {
        return alreadyIssuedQty;
    }

    public void setAlreadyIssuedQty(double alreadyIssuedQty) {
        this.alreadyIssuedQty = alreadyIssuedQty;
    }

    public double getRemainingQty() {
        return remainingQty;
    }

    public void setRemainingQty(double remainingQty) {
        this.remainingQty = remainingQty;
    }

    public BigDecimal getIssuingQty() {
        return issuingQty;
    }

    public void setIssuingQty(BigDecimal issuingQty) {
        this.issuingQty = issuingQty;
    }

    public BigDecimal getGrossRate() {
        return grossRate;
    }

    public void setGrossRate(BigDecimal grossRate) {
        this.grossRate = grossRate;
    }

    public double getLineTotal() {
        return lineTotal;
    }

    public void setLineTotal(double lineTotal) {
        this.lineTotal = lineTotal;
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
}
