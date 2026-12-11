package com.divudi.domain.core.data.dto.itemrequest;

import java.io.Serializable;

public class ItemRequestLineDTO implements Serializable {

    public ItemRequestLineDTO() {
    }

    private Long itemId;

    private double qty;

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public double getQty() {
        return qty;
    }

    public void setQty(double qty) {
        this.qty = qty;
    }
}
