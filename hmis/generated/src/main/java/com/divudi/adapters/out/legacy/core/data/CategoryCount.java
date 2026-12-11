package com.divudi.adapters.out.legacy.core.data;

import java.util.List;
import com.divudi.core.data.ItemCount;

public class CategoryCount {

    public CategoryCount(String category, List<ItemCount> items, Long total) {
        this.category = category;
        this.items = items;
        this.total = total;
    }

    public CategoryCount() {
    }

    private String category;

    private List<ItemCount> items;

    private Long total;

    private Integer serialNo;

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public List<ItemCount> getItems() {
        return items;
    }

    public void setItems(List<ItemCount> items) {
        this.items = items;
    }

    public Long getTotal() {
        return total;
    }

    public void setTotal(Long total) {
        this.total = total;
    }

    public Integer getSerialNo() {
        return serialNo;
    }

    public void setSerialNo(Integer serialNo) {
        this.serialNo = serialNo;
    }
}
