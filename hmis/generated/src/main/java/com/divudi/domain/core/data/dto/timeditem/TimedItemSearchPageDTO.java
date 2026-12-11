package com.divudi.domain.core.data.dto.timeditem;

import java.util.List;

public class TimedItemSearchPageDTO {

    public TimedItemSearchPageDTO() {
    }

    public TimedItemSearchPageDTO(List<TimedItemSearchResultDTO> items, long total, int limit, int offset) {
        this.items = items;
        this.total = total;
        this.limit = limit;
        this.offset = offset;
    }

    private List<TimedItemSearchResultDTO> items;

    private long total;

    private int limit;

    private int offset;

    public List<TimedItemSearchResultDTO> getItems() {
        return items;
    }

    public void setItems(List<TimedItemSearchResultDTO> items) {
        this.items = items;
    }

    public long getTotal() {
        return total;
    }

    public void setTotal(long total) {
        this.total = total;
    }

    public int getLimit() {
        return limit;
    }

    public void setLimit(int limit) {
        this.limit = limit;
    }

    public int getOffset() {
        return offset;
    }

    public void setOffset(int offset) {
        this.offset = offset;
    }
}
