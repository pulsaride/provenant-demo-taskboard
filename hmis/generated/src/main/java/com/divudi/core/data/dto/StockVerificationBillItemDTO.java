package com.divudi.core.data.dto;

import java.io.Serializable;

public class StockVerificationBillItemDTO implements Serializable {

    public StockVerificationBillItemDTO() {
    }

    public StockVerificationBillItemDTO(Long billItemId, String itemCode, String batchNo, Double stockQty) {
        this.billItemId = billItemId;
        this.itemCode = itemCode;
        this.batchNo = batchNo;
        this.stockQty = stockQty;
    }

    private static final long serialVersionUID = 1L;

    private Long billItemId;

    private String itemCode;

    private String batchNo;

    private Double stockQty;

    public Long getBillItemId() {
        return billItemId;
    }

    public void setBillItemId(Long billItemId) {
        this.billItemId = billItemId;
    }

    public String getItemCode() {
        return itemCode;
    }

    public void setItemCode(String itemCode) {
        this.itemCode = itemCode;
    }

    public String getBatchNo() {
        return batchNo;
    }

    public void setBatchNo(String batchNo) {
        this.batchNo = batchNo;
    }

    public Double getStockQty() {
        return stockQty;
    }

    public void setStockQty(Double stockQty) {
        this.stockQty = stockQty;
    }

    public String getCodeBatchKey() {
        return buildCodeBatchKey(itemCode, batchNo);
    }

    private static String buildCodeBatchKey(String code, String batch) {
        return (code != null ? code.toLowerCase() : "") + "|" +
               (batch != null ? batch.toLowerCase() : "");
    }

    @Override
    public String toString() {
        return "StockVerificationBillItemDTO{" +
                "billItemId=" + billItemId +
                ", itemCode='" + itemCode + '\'' +
                ", batchNo='" + batchNo + '\'' +
                ", stockQty=" + stockQty +
                '}';
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;

        StockVerificationBillItemDTO that = (StockVerificationBillItemDTO) obj;
        return billItemId != null ? billItemId.equals(that.billItemId) : that.billItemId == null;
    }

    @Override
    public int hashCode() {
        return billItemId != null ? billItemId.hashCode() : 0;
    }
}
