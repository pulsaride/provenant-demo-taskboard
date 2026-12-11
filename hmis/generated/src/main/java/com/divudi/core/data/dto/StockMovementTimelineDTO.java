package com.divudi.core.data.dto;

import com.divudi.core.data.BillTypeAtomic;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

public class StockMovementTimelineDTO implements Serializable {

    public StockMovementTimelineDTO(Long stockHistoryId, Date movementAt, Long itemBatchId, String batchNo, double stockQty, double stockPurchaseValue, double stockSaleValue, Double itemStock, Double itemStockValueAtPurchaseRate, Double itemStockValueAtSaleRate, Long billId, String deptBillNo, BillTypeAtomic billTypeAtomic, double pbiQty, double pbiFreeQty, BigDecimal bifdQty) {
        this.stockHistoryId = stockHistoryId;
        this.movementAt = movementAt;
        this.itemBatchId = itemBatchId;
        this.batchNo = batchNo;
        this.stockQty = stockQty;
        this.stockPurchaseValue = stockPurchaseValue;
        this.stockSaleValue = stockSaleValue;
        this.itemStock = itemStock;
        this.itemStockValueAtPurchaseRate = itemStockValueAtPurchaseRate;
        this.itemStockValueAtSaleRate = itemStockValueAtSaleRate;
        this.billId = billId;
        this.deptBillNo = deptBillNo;
        this.billTypeAtomic = billTypeAtomic;
        this.pbiQty = pbiQty;
        this.pbiFreeQty = pbiFreeQty;
        this.bifdQty = bifdQty;
    }

    public StockMovementTimelineDTO(Long stockHistoryId, Date movementAt, Long itemBatchId, String batchNo, double stockQty, double stockPurchaseValue, double stockSaleValue, Double itemStock, Double itemStockValueAtPurchaseRate, Double itemStockValueAtSaleRate, Long billId, String deptBillNo, Date billDate, BillTypeAtomic billTypeAtomic, String fromDepartmentName, String toDepartmentName, String porterName, double pbiQty, double pbiFreeQty, BigDecimal bifdQty) {
        this(stockHistoryId, movementAt, itemBatchId, batchNo, stockQty, stockPurchaseValue, stockSaleValue, itemStock, itemStockValueAtPurchaseRate, itemStockValueAtSaleRate, billId, deptBillNo, billTypeAtomic, pbiQty, pbiFreeQty, bifdQty);
        this.billDate = billDate;
        this.fromDepartmentName = fromDepartmentName;
        this.toDepartmentName = toDepartmentName;
        this.porterName = porterName;
    }

    public StockMovementTimelineDTO() {
    }

    private static final long serialVersionUID = 1L;

    private Long stockHistoryId;

    private Date movementAt;

    private Long itemBatchId;

    private String batchNo;

    private double stockQty;

    private double stockPurchaseValue;

    private double stockSaleValue;

    private Double itemStock;

    private Double itemStockValueAtPurchaseRate;

    private Double itemStockValueAtSaleRate;

    private Long billId;

    private String deptBillNo;

    private BillTypeAtomic billTypeAtomic;

    private Date billDate;

    private String fromDepartmentName;

    private String toDepartmentName;

    private String porterName;

    private double pbiQty;

    private double pbiFreeQty;

    private BigDecimal bifdQty;

    public Long getStockHistoryId() {
        return stockHistoryId;
    }

    public void setStockHistoryId(Long stockHistoryId) {
        this.stockHistoryId = stockHistoryId;
    }

    public Date getMovementAt() {
        return movementAt;
    }

    public void setMovementAt(Date movementAt) {
        this.movementAt = movementAt;
    }

    public Long getItemBatchId() {
        return itemBatchId;
    }

    public void setItemBatchId(Long itemBatchId) {
        this.itemBatchId = itemBatchId;
    }

    public String getBatchNo() {
        return batchNo;
    }

    public void setBatchNo(String batchNo) {
        this.batchNo = batchNo;
    }

    public double getStockQty() {
        return stockQty;
    }

    public void setStockQty(double stockQty) {
        this.stockQty = stockQty;
    }

    public double getStockPurchaseValue() {
        return stockPurchaseValue;
    }

    public void setStockPurchaseValue(double stockPurchaseValue) {
        this.stockPurchaseValue = stockPurchaseValue;
    }

    public double getStockSaleValue() {
        return stockSaleValue;
    }

    public void setStockSaleValue(double stockSaleValue) {
        this.stockSaleValue = stockSaleValue;
    }

    public Double getItemStock() {
        return itemStock;
    }

    public void setItemStock(Double itemStock) {
        this.itemStock = itemStock;
    }

    public Double getItemStockValueAtPurchaseRate() {
        return itemStockValueAtPurchaseRate;
    }

    public void setItemStockValueAtPurchaseRate(Double itemStockValueAtPurchaseRate) {
        this.itemStockValueAtPurchaseRate = itemStockValueAtPurchaseRate;
    }

    public Double getItemStockValueAtSaleRate() {
        return itemStockValueAtSaleRate;
    }

    public void setItemStockValueAtSaleRate(Double itemStockValueAtSaleRate) {
        this.itemStockValueAtSaleRate = itemStockValueAtSaleRate;
    }

    public Long getBillId() {
        return billId;
    }

    public void setBillId(Long billId) {
        this.billId = billId;
    }

    public String getDeptBillNo() {
        return deptBillNo;
    }

    public void setDeptBillNo(String deptBillNo) {
        this.deptBillNo = deptBillNo;
    }

    public BillTypeAtomic getBillTypeAtomic() {
        return billTypeAtomic;
    }

    public void setBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        this.billTypeAtomic = billTypeAtomic;
    }

    public Date getBillDate() {
        return billDate;
    }

    public void setBillDate(Date billDate) {
        this.billDate = billDate;
    }

    public String getFromDepartmentName() {
        return fromDepartmentName;
    }

    public void setFromDepartmentName(String fromDepartmentName) {
        this.fromDepartmentName = fromDepartmentName;
    }

    public String getToDepartmentName() {
        return toDepartmentName;
    }

    public void setToDepartmentName(String toDepartmentName) {
        this.toDepartmentName = toDepartmentName;
    }

    public String getPorterName() {
        return porterName;
    }

    public void setPorterName(String porterName) {
        this.porterName = porterName;
    }

    public String getBillType() {
        return billTypeAtomic == null ? null : billTypeAtomic.getLabel();
    }

    public String getBillTypeAtomicName() {
        return billTypeAtomic == null ? null : billTypeAtomic.name();
    }

    public double getPbiQty() {
        return pbiQty;
    }

    public void setPbiQty(double pbiQty) {
        this.pbiQty = pbiQty;
    }

    public double getPbiFreeQty() {
        return pbiFreeQty;
    }

    public void setPbiFreeQty(double pbiFreeQty) {
        this.pbiFreeQty = pbiFreeQty;
    }

    public BigDecimal getBifdQty() {
        return bifdQty;
    }

    public void setBifdQty(BigDecimal bifdQty) {
        this.bifdQty = bifdQty;
    }
}
