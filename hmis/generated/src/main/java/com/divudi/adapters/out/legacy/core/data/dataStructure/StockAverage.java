package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.Item;
import java.util.List;

public class StockAverage {

    private Item item;

    private List<InstitutionStock> institutionStocks;

    private double itemStockTotal;

    private double itemAverageTotal;

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public List<InstitutionStock> getInstitutionStocks() {
        return institutionStocks;
    }

    public void setInstitutionStocks(List<InstitutionStock> institutionStocks) {
        this.institutionStocks = institutionStocks;
    }

    public double getItemStockTotal() {
        return itemStockTotal;
    }

    public void setItemStockTotal(double itemStockTotal) {
        this.itemStockTotal = itemStockTotal;
    }

    public double getItemAverageTotal() {
        return itemAverageTotal;
    }

    public void setItemAverageTotal(double itemAverageTotal) {
        this.itemAverageTotal = itemAverageTotal;
    }
}
