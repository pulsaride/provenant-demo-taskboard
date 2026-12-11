package com.divudi.core.data.dto;

import java.io.Serializable;
import java.util.Date;

public class PharmacyItemPoDTO implements Serializable {

    public PharmacyItemPoDTO() {
    }

    public PharmacyItemPoDTO(Long billId, String billDeptId, Date billCreatedAt, String supplierName, String creatorName, String itemName, Double qty, Double freeQty, Double completedQty, Double completedFreeQty) {
        this.billId = billId;
        this.billDeptId = billDeptId;
        this.billCreatedAt = billCreatedAt;
        this.supplierName = supplierName;
        this.creatorName = creatorName;
        this.itemName = itemName;
        this.qty = qty;
        this.freeQty = freeQty;
        this.completedQty = completedQty;
        this.completedFreeQty = completedFreeQty;
    }

    public PharmacyItemPoDTO(Long billId, String billDeptId, Date billCreatedAt, String supplierName, String creatorName, String itemName, Double qty, Double freeQty, Double completedQty, Double completedFreeQty, Double remainingQty, Double remainingFreeQty) {
        this.billId = billId;
        this.billDeptId = billDeptId;
        this.billCreatedAt = billCreatedAt;
        this.supplierName = supplierName;
        this.creatorName = creatorName;
        this.itemName = itemName;
        this.qty = qty;
        this.freeQty = freeQty;
        this.completedQty = completedQty;
        this.completedFreeQty = completedFreeQty;
        this.remainingQty = remainingQty;
        this.remainingFreeQty = remainingFreeQty;
    }

    private static final long serialVersionUID = 1L;

    private Long billId;

    private String billDeptId;

    private Date billCreatedAt;

    private String supplierName;

    private String creatorName;

    private String itemName;

    private Double qty;

    private Double freeQty;

    private Double completedFreeQty;

    private Double completedQty;

    private Double remainingFreeQty;

    private Double remainingQty;

    public Long getBillId() {
        return billId;
    }

    public void setBillId(Long billId) {
        this.billId = billId;
    }

    public String getBillDeptId() {
        return billDeptId;
    }

    public void setBillDeptId(String billDeptId) {
        this.billDeptId = billDeptId;
    }

    public Date getBillCreatedAt() {
        return billCreatedAt;
    }

    public void setBillCreatedAt(Date billCreatedAt) {
        this.billCreatedAt = billCreatedAt;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getCreatorName() {
        return creatorName;
    }

    public void setCreatorName(String creatorName) {
        this.creatorName = creatorName;
    }

    public String getItemName() {
        return itemName;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public Double getQty() {
        return qty;
    }

    public void setQty(Double qty) {
        this.qty = qty;
    }

    public Double getFreeQty() {
        return freeQty;
    }

    public void setFreeQty(Double freeQty) {
        this.freeQty = freeQty;
    }

    public Double getCompletedFreeQty() {
        return completedFreeQty;
    }

    public void setCompletedFreeQty(Double completedFreeQty) {
        this.completedFreeQty = completedFreeQty;
    }

    public Double getCompletedQty() {
        return completedQty;
    }

    public void setCompletedQty(Double completedQty) {
        this.completedQty = completedQty;
    }

    public Double getRemainingFreeQty() {
        return remainingFreeQty;
    }

    public void setRemainingFreeQty(Double remainingFreeQty) {
        this.remainingFreeQty = remainingFreeQty;
    }

    public Double getRemainingQty() {
        return remainingQty;
    }

    public void setRemainingQty(Double remainingQty) {
        this.remainingQty = remainingQty;
    }
}
