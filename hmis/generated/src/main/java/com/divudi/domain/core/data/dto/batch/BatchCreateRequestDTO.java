package com.divudi.domain.core.data.dto.batch;

import java.io.Serializable;
import java.util.Date;

public class BatchCreateRequestDTO implements Serializable {

    public BatchCreateRequestDTO() {
    }

    public BatchCreateRequestDTO(Long itemId, String batchNo, Date expiryDate, Double retailRate, Double purchaseRate, Double costRate, Double wholesaleRate, Long departmentId, String comment) {
        this.itemId = itemId;
        this.batchNo = batchNo;
        this.expiryDate = expiryDate;
        this.retailRate = retailRate;
        this.purchaseRate = purchaseRate;
        this.costRate = costRate;
        this.wholesaleRate = wholesaleRate;
        this.departmentId = departmentId;
        this.comment = comment;
    }

    private Long itemId;

    private String batchNo;

    private Date expiryDate;

    private Double retailRate;

    private Double purchaseRate;

    private Double costRate;

    private Double wholesaleRate;

    private Long departmentId;

    private String comment;

    private Boolean allowPastExpiry;

    private Double initialQuantity;

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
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

    public Double getRetailRate() {
        return retailRate;
    }

    public void setRetailRate(Double retailRate) {
        this.retailRate = retailRate;
    }

    public Double getPurchaseRate() {
        return purchaseRate;
    }

    public void setPurchaseRate(Double purchaseRate) {
        this.purchaseRate = purchaseRate;
    }

    public Double getCostRate() {
        return costRate;
    }

    public void setCostRate(Double costRate) {
        this.costRate = costRate;
    }

    public Double getWholesaleRate() {
        return wholesaleRate;
    }

    public void setWholesaleRate(Double wholesaleRate) {
        this.wholesaleRate = wholesaleRate;
    }

    public Long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(Long departmentId) {
        this.departmentId = departmentId;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public Boolean getAllowPastExpiry() {
        return allowPastExpiry;
    }

    public void setAllowPastExpiry(Boolean allowPastExpiry) {
        this.allowPastExpiry = allowPastExpiry;
    }

    public Double getInitialQuantity() {
        return initialQuantity;
    }

    public void setInitialQuantity(Double initialQuantity) {
        this.initialQuantity = initialQuantity;
    }
}
