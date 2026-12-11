package com.divudi.domain.core.data.dto;

import java.io.Serializable;
import java.util.Date;

public class StockTakeUnmatchedRowDTO implements Serializable {

    public StockTakeUnmatchedRowDTO() {
    }

    private int rowNo;

    private String code;

    private String name;

    private String batchNo;

    private Date expiryDate;

    private Double quantity;

    private Double purchaseRate;

    private Double retailRate;

    private Double costRate;

    private Long itemId;

    private String itemName;

    private String reason;

    private boolean resolvable;

    private boolean addAsNewBatch;

    public int getRowNo() {
        return rowNo;
    }

    public void setRowNo(int rowNo) {
        this.rowNo = rowNo;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getBatchNo() {
        return batchNo;
    }

    public void setBatchNo(String batchNo) {
        this.batchNo = batchNo;
    }

    public Date getExpiryDate() {
        return expiryDate;
    }

    public void setExpiryDate(Date expiryDate) {
        this.expiryDate = expiryDate;
    }

    public Double getQuantity() {
        return quantity;
    }

    public void setQuantity(Double quantity) {
        this.quantity = quantity;
    }

    public Double getPurchaseRate() {
        return purchaseRate;
    }

    public void setPurchaseRate(Double purchaseRate) {
        this.purchaseRate = purchaseRate;
    }

    public Double getRetailRate() {
        return retailRate;
    }

    public void setRetailRate(Double retailRate) {
        this.retailRate = retailRate;
    }

    public Double getCostRate() {
        return costRate;
    }

    public void setCostRate(Double costRate) {
        this.costRate = costRate;
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public String getItemName() {
        return itemName;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public boolean isResolvable() {
        return resolvable;
    }

    public void setResolvable(boolean resolvable) {
        this.resolvable = resolvable;
    }

    public boolean isAddAsNewBatch() {
        return addAsNewBatch;
    }

    public void setAddAsNewBatch(boolean addAsNewBatch) {
        this.addAsNewBatch = addAsNewBatch;
    }
}
