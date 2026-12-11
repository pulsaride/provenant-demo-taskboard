package com.divudi.domain.core.data.dto.pharmacy;

import java.util.Date;

public class GrnApproveLineData extends GrnLineData {

    private Date expiryDate;

    private String batchNo;

    private long poBillItemId;

    private double poReceivedQty;

    private double poReceivedFreeQty;

    private double costRatePerUnit;

    private double purchaseRatePerUnit;

    private double retailRatePerUnit;

    public Date getExpiryDate() {
        return expiryDate;
    }

    public void setExpiryDate(Date expiryDate) {
        this.expiryDate = expiryDate;
    }

    public String getBatchNo() {
        return batchNo;
    }

    public void setBatchNo(String batchNo) {
        this.batchNo = batchNo;
    }

    public long getPoBillItemId() {
        return poBillItemId;
    }

    public void setPoBillItemId(long poBillItemId) {
        this.poBillItemId = poBillItemId;
    }

    public double getPoReceivedQty() {
        return poReceivedQty;
    }

    public void setPoReceivedQty(double poReceivedQty) {
        this.poReceivedQty = poReceivedQty;
    }

    public double getPoReceivedFreeQty() {
        return poReceivedFreeQty;
    }

    public void setPoReceivedFreeQty(double poReceivedFreeQty) {
        this.poReceivedFreeQty = poReceivedFreeQty;
    }

    public double getCostRatePerUnit() {
        return costRatePerUnit;
    }

    public void setCostRatePerUnit(double costRatePerUnit) {
        this.costRatePerUnit = costRatePerUnit;
    }

    public double getPurchaseRatePerUnit() {
        return purchaseRatePerUnit;
    }

    public void setPurchaseRatePerUnit(double purchaseRatePerUnit) {
        this.purchaseRatePerUnit = purchaseRatePerUnit;
    }

    public double getRetailRatePerUnit() {
        return retailRatePerUnit;
    }

    public void setRetailRatePerUnit(double retailRatePerUnit) {
        this.retailRatePerUnit = retailRatePerUnit;
    }
}
