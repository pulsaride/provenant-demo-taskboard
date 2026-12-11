package com.divudi.domain.core.data.dto.adjustment;

import java.io.Serializable;
import java.util.Date;

public class AdjustmentResponseDTO implements Serializable {

    public AdjustmentResponseDTO() {
    }

    public AdjustmentResponseDTO(Long billId, String billNumber, Long stockId, String stockType) {
        this.billId = billId;
        this.billNumber = billNumber;
        this.stockId = stockId;
        this.stockType = stockType;
    }

    private Long billId;

    private String billNumber;

    private Long stockId;

    private String stockType;

    private Double beforeValue;

    private Double afterValue;

    private String beforeText;

    private String afterText;

    private String comment;

    private Date adjustmentDate;

    public Long getBillId() {
        return billId;
    }

    public void setBillId(Long billId) {
        this.billId = billId;
    }

    public String getBillNumber() {
        return billNumber;
    }

    public void setBillNumber(String billNumber) {
        this.billNumber = billNumber;
    }

    public Long getStockId() {
        return stockId;
    }

    public void setStockId(Long stockId) {
        this.stockId = stockId;
    }

    public String getStockType() {
        return stockType;
    }

    public void setStockType(String stockType) {
        this.stockType = stockType;
    }

    public Double getBeforeValue() {
        return beforeValue;
    }

    public void setBeforeValue(Double beforeValue) {
        this.beforeValue = beforeValue;
    }

    public Double getAfterValue() {
        return afterValue;
    }

    public void setAfterValue(Double afterValue) {
        this.afterValue = afterValue;
    }

    public String getBeforeText() {
        return beforeText;
    }

    public void setBeforeText(String beforeText) {
        this.beforeText = beforeText;
    }

    public String getAfterText() {
        return afterText;
    }

    public void setAfterText(String afterText) {
        this.afterText = afterText;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public Date getAdjustmentDate() {
        return adjustmentDate;
    }

    public void setAdjustmentDate(Date adjustmentDate) {
        this.adjustmentDate = adjustmentDate;
    }
}
