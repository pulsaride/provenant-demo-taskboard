package com.divudi.core.data.dataStructure;

import com.divudi.core.entity.Item;

public class PharmacyStockRow {

    public PharmacyStockRow() {
    }

    public PharmacyStockRow(String name, Double qty, Double freeQty) {
        this.name = name;
        this.qty = qty;
        this.freeQty = freeQty;
    }

    public PharmacyStockRow(Item item, Double qty, Double purchaseValue, Double saleValue) {
        this.qty = qty;
        this.purchaseValue = purchaseValue;
        this.saleValue = saleValue;
        this.item = item;
    }

    public PharmacyStockRow(String code, String name, Double qty, Double purchaseValue, Double saleValue) {
        this.code = code;
        this.name = name;
        this.qty = qty;
        this.purchaseValue = purchaseValue;
        this.saleValue = saleValue;
    }

    public PharmacyStockRow(String vmpName, String code, String name, Double qty, Double purchaseValue, Double saleValue) {
        this.vmpName = vmpName;
        this.code = code;
        this.name = name;
        this.qty = qty;
        this.purchaseValue = purchaseValue;
        this.saleValue = saleValue;
    }

    String code;

    String name;

    private String vmpName;

    Double qty;

    Double freeQty;

    Double purchaseValue;

    Double saleValue;

    Item item;

    public Double getFreeQty() {
        return freeQty;
    }

    public void setFreeQty(Double freeQty) {
        this.freeQty = freeQty;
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

    public Double getQty() {
        return qty;
    }

    public void setQty(Double qty) {
        this.qty = qty;
    }

    public Double getPurchaseValue() {
        return purchaseValue;
    }

    public void setPurchaseValue(Double purchaseValue) {
        this.purchaseValue = purchaseValue;
    }

    public Double getSaleValue() {
        return saleValue;
    }

    public void setSaleValue(Double saleValue) {
        this.saleValue = saleValue;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public String getVmpName() {
        return vmpName;
    }

    public void setVmpName(String vmpName) {
        this.vmpName = vmpName;
    }
}
