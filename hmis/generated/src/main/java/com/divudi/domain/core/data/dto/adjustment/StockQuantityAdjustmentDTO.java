package com.divudi.domain.core.data.dto.adjustment;

import java.io.Serializable;

public class StockQuantityAdjustmentDTO implements Serializable {

    public StockQuantityAdjustmentDTO() {
    }

    public StockQuantityAdjustmentDTO(Long stockId, Double newQuantity, String comment, Long departmentId) {
        this.stockId = stockId;
        this.newQuantity = newQuantity;
        this.comment = comment;
        this.departmentId = departmentId;
    }

    private Long stockId;

    private Double newQuantity;

    private String comment;

    private Long departmentId;

    public Long getStockId() {
        return stockId;
    }

    public void setStockId(Long stockId) {
        this.stockId = stockId;
    }

    public Double getNewQuantity() {
        return newQuantity;
    }

    public void setNewQuantity(Double newQuantity) {
        this.newQuantity = newQuantity;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public Long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(Long departmentId) {
        this.departmentId = departmentId;
    }
}
