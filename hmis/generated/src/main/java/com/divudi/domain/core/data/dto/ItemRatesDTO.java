package com.divudi.domain.core.data.dto;

import java.io.Serializable;

public class ItemRatesDTO implements Serializable {

    public ItemRatesDTO() {
    }

    public ItemRatesDTO(double purchaseRate, double retailRate, double costRate) {
        this.purchaseRate = purchaseRate;
        this.retailRate = retailRate;
        this.costRate = costRate;
    }

    private double purchaseRate;

    private double retailRate;

    private double costRate;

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

    public double getCostRate() {
        return costRate;
    }

    public void setCostRate(double costRate) {
        this.costRate = costRate;
    }
}
