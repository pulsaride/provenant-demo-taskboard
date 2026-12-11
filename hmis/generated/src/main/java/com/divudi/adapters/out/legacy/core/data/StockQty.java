package com.divudi.adapters.out.legacy.core.data;

import com.divudi.core.entity.pharmacy.Stock;

public class StockQty {

    public StockQty(Stock stock, double qty) {
        this.stock = stock;
        this.qty = qty;
    }

    private Stock stock;

    private double qty;

    public Stock getStock() {
        return stock;
    }

    public void setStock(Stock stock) {
        this.stock = stock;
    }

    public double getQty() {
        return qty;
    }

    public void setQty(double qty) {
        this.qty = qty;
    }
}
