package com.divudi.domain.core.data.dto.admissioncharge;

import java.util.List;

public class AdmissionChargeItemPageDTO {

    public AdmissionChargeItemPageDTO() {
    }

    public AdmissionChargeItemPageDTO(List<AdmissionChargeItemDTO> items, long total, int limit, int offset) {
        this.items = items;
        this.total = total;
        this.limit = limit;
        this.offset = offset;
    }

    private List<AdmissionChargeItemDTO> items;

    private long total;

    private int limit;

    private int offset;

    public List<AdmissionChargeItemDTO> getItems() {
        return items;
    }

    public void setItems(List<AdmissionChargeItemDTO> items) {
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
