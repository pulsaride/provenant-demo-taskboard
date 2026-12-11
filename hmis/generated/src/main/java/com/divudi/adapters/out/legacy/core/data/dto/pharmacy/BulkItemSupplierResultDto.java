package com.divudi.adapters.out.legacy.core.data.dto.pharmacy;

import java.io.Serializable;

public class BulkItemSupplierResultDto implements Serializable {

    public BulkItemSupplierResultDto() {
    }

    private static final long serialVersionUID = 1L;

    private Long supplierId;

    private Long itemId;

    private String outcome;

    private Integer code;

    private Long id;

    private String message;

    private ItemSupplierDto data;

    public Long getSupplierId() {
        return supplierId;
    }

    public void setSupplierId(Long supplierId) {
        this.supplierId = supplierId;
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public String getOutcome() {
        return outcome;
    }

    public void setOutcome(String outcome) {
        this.outcome = outcome;
    }

    public Integer getCode() {
        return code;
    }

    public void setCode(Integer code) {
        this.code = code;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public ItemSupplierDto getData() {
        return data;
    }

    public void setData(ItemSupplierDto data) {
        this.data = data;
    }
}
