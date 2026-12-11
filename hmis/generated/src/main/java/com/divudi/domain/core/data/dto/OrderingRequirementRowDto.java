package com.divudi.domain.core.data.dto;

import java.io.Serializable;

public class OrderingRequirementRowDto implements Serializable {

    public OrderingRequirementRowDto() {
    }

    public OrderingRequirementRowDto(Long itemId, String itemName, String code) {
        this.itemId = itemId;
        this.itemName = itemName;
        this.code = code;
    }

    private static final long serialVersionUID = 1L;

    public static final String DECISION_URGENT_ORDER = "Urgent Order";

    public static final String DECISION_ORDER = "Order";

    public static final String DECISION_NO_ORDER = "No Order";

    private Long itemId;

    private String itemName;

    private String code;

    private String lastSupplier;

    private double currentBalance;

    private double consumption;

    private double avgMonthlyConsumption;

    private int windowDays;

    private Double stockCover;

    private double targetStock;

    private double quantityToOrder;

    private double lastPurchaseRate;

    private double estimatedCost;

    private String decision;

    private boolean purchaseRateUnknown;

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

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getLastSupplier() {
        return lastSupplier;
    }

    public void setLastSupplier(String lastSupplier) {
        this.lastSupplier = lastSupplier;
    }

    public double getCurrentBalance() {
        return currentBalance;
    }

    public void setCurrentBalance(double currentBalance) {
        this.currentBalance = currentBalance;
    }

    public double getConsumption() {
        return consumption;
    }

    public void setConsumption(double consumption) {
        this.consumption = consumption;
    }

    public double getAvgMonthlyConsumption() {
        return avgMonthlyConsumption;
    }

    public void setAvgMonthlyConsumption(double avgMonthlyConsumption) {
        this.avgMonthlyConsumption = avgMonthlyConsumption;
    }

    public int getWindowDays() {
        return windowDays;
    }

    public void setWindowDays(int windowDays) {
        this.windowDays = windowDays;
    }

    public Double getStockCover() {
        return stockCover;
    }

    public void setStockCover(Double stockCover) {
        this.stockCover = stockCover;
    }

    public double getTargetStock() {
        return targetStock;
    }

    public void setTargetStock(double targetStock) {
        this.targetStock = targetStock;
    }

    public double getQuantityToOrder() {
        return quantityToOrder;
    }

    public void setQuantityToOrder(double quantityToOrder) {
        this.quantityToOrder = quantityToOrder;
    }

    public double getLastPurchaseRate() {
        return lastPurchaseRate;
    }

    public void setLastPurchaseRate(double lastPurchaseRate) {
        this.lastPurchaseRate = lastPurchaseRate;
    }

    public double getEstimatedCost() {
        return estimatedCost;
    }

    public void setEstimatedCost(double estimatedCost) {
        this.estimatedCost = estimatedCost;
    }

    public String getDecision() {
        return decision;
    }

    public void setDecision(String decision) {
        this.decision = decision;
    }

    public boolean isPurchaseRateUnknown() {
        return purchaseRateUnknown;
    }

    public void setPurchaseRateUnknown(boolean purchaseRateUnknown) {
        this.purchaseRateUnknown = purchaseRateUnknown;
    }

    public String getStockCoverDisplay() {
        if (stockCover == null) {
            return "-";
        }
        return String.format("%.1f", stockCover);
    }

    public boolean isUrgent() {
        return DECISION_URGENT_ORDER.equals(decision);
    }

    public boolean isOrder() {
        return DECISION_ORDER.equals(decision);
    }
}
