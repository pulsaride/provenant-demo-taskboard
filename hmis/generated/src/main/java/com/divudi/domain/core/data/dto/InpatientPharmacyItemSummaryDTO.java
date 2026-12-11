package com.divudi.domain.core.data.dto;

import java.io.Serializable;

public class InpatientPharmacyItemSummaryDTO implements Serializable {

    public InpatientPharmacyItemSummaryDTO() {
    }

    public InpatientPharmacyItemSummaryDTO(String itemName, String itemCode) {
        this.itemName = itemName;
        this.itemCode = itemCode;
    }

    private String itemName;

    private String itemCode;

    private double qty;

    private double total;

    private double margin;

    private double discount;

    private double netTotal;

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

    public double getQty() {
        return qty;
    }

    public void setQty(double qty) {
        this.qty = qty;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public double getMargin() {
        return margin;
    }

    public void setMargin(double margin) {
        this.margin = margin;
    }

    public double getDiscount() {
        return discount;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(double netTotal) {
        this.netTotal = netTotal;
    }
}
