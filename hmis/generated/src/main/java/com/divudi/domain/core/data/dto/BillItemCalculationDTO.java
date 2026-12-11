package com.divudi.domain.core.data.dto;

import java.io.Serializable;

public class BillItemCalculationDTO implements Serializable {

    public BillItemCalculationDTO() {
    }

    public BillItemCalculationDTO(Long billItemId, Double originalQty, Double billedIssued, Double cancelledIssued) {
        this.billItemId = billItemId;
        this.originalQty = originalQty != null ? originalQty : 0.0;
        this.billedIssuedQty = billedIssued != null ? billedIssued : 0.0;
        this.cancelledIssuedQty = cancelledIssued != null ? cancelledIssued : 0.0;
        
        // Calculate derived fields
        this.netIssuedQty = Math.abs(this.billedIssuedQty) - Math.abs(this.cancelledIssuedQty);
        this.remainingQty = this.originalQty - this.netIssuedQty;
        
        // Ensure remaining quantity is not negative
        if (this.remainingQty < 0) {
            this.remainingQty = 0.0;
        }
    }

    private Long billItemId;

    private Double originalQty;

    private Double billedIssuedQty;

    private Double cancelledIssuedQty;

    private Double netIssuedQty;

    private Double remainingQty;

    public Long getBillItemId() {
        return billItemId;
    }

    public void setBillItemId(Long billItemId) {
        this.billItemId = billItemId;
    }

    public Double getOriginalQty() {
        return originalQty;
    }

    public void setOriginalQty(Double originalQty) {
        this.originalQty = originalQty;
    }

    public Double getBilledIssuedQty() {
        return billedIssuedQty;
    }

    public void setBilledIssuedQty(Double billedIssuedQty) {
        this.billedIssuedQty = billedIssuedQty;
    }

    public Double getCancelledIssuedQty() {
        return cancelledIssuedQty;
    }

    public void setCancelledIssuedQty(Double cancelledIssuedQty) {
        this.cancelledIssuedQty = cancelledIssuedQty;
    }

    public Double getNetIssuedQty() {
        return netIssuedQty;
    }

    public void setNetIssuedQty(Double netIssuedQty) {
        this.netIssuedQty = netIssuedQty;
    }

    public Double getRemainingQty() {
        return remainingQty;
    }

    public void setRemainingQty(Double remainingQty) {
        this.remainingQty = remainingQty;
    }

    public boolean hasRemainingQty() {
        return (remainingQty != null) && (remainingQty > 0.001);
    }

    public boolean isFullyIssued() {
        return !hasRemainingQty();
    }

    @Override
    public String toString() {
        return "BillItemCalculationDTO{" +
                "billItemId=" + billItemId +
                ", originalQty=" + originalQty +
                ", billedIssuedQty=" + billedIssuedQty +
                ", cancelledIssuedQty=" + cancelledIssuedQty +
                ", netIssuedQty=" + netIssuedQty +
                ", remainingQty=" + remainingQty +
                '}';
    }
}
