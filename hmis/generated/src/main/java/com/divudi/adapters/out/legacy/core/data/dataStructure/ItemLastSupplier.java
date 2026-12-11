package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;

public class ItemLastSupplier {

    public ItemLastSupplier() {
    }

    public ItemLastSupplier(Item item, Institution lastSupplier) {
        this.item = item;
        this.lastSupplier = lastSupplier;
    }

    private Item item;

    private Institution lastSupplier;

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public Institution getLastSupplier() {
        return lastSupplier;
    }

    public void setLastSupplier(Institution lastSupplier) {
        this.lastSupplier = lastSupplier;
    }
}
