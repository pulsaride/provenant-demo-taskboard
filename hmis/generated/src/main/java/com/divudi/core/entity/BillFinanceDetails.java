package com.divudi.core.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import jakarta.persistence.CascadeType;
import jakarta.persistence.GenerationType;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;

@Entity
public class BillFinanceDetails implements Serializable {

    public BillFinanceDetails() {
        createdAt = new Date();
    }

    public BillFinanceDetails(Bill bill) {
        this.bill = bill;
        createdAt = new Date();
    }

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(mappedBy = "billFinanceDetails", cascade = CascadeType.ALL)
    private Bill bill;

    @Column(precision = 20, scale = 4, nullable = true)
    private BigDecimal billDiscount;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal lineDiscount;

    @Column(precision = 20, scale = 4, nullable = true)
    private BigDecimal totalDiscount;

    @Column(precision = 20, scale = 4, nullable = true)
    private BigDecimal billExpense;

    @Column(precision = 20, scale = 4, nullable = true)
    private BigDecimal lineExpense;

    @Column(precision = 20, scale = 4, nullable = true)
    private BigDecimal totalExpense;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal billExpensesConsideredForCosting;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal billExpensesNotConsideredForCosting;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal billCostValue;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal lineCostValue;

    @Column(precision = 38, scale = 4, nullable = true)
    private BigDecimal totalCostValue;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalCostValueFree;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalCostValueNonFree;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal billTaxValue;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal itemTaxValue;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalTaxValue;

    @Column(precision = 20, scale = 4, nullable = true)
    private BigDecimal totalPurchaseValue;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalPurchaseValueFree;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalPurchaseValueNonFree;

    @Column(precision = 18, scale = 4, nullable = true)
    @Deprecated
    private BigDecimal totalOfFreeItemValues;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalOfFreeItemValuesFree;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalOfFreeItemValuesNonFree;

    @Column(precision = 20, scale = 4, nullable = true)
    private BigDecimal totalRetailSaleValue;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalRetailSaleValueFree;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalRetailSaleValueNonFree;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalWholesaleValue;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalWholesaleValueFree;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalWholesaleValueNonFree;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalBeforeAdjustmentValue;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalAfterAdjustmentValue;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalQuantity;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalFreeQuantity;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalQuantityInAtomicUnitOfMeasurement;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal totalFreeQuantityInAtomicUnitOfMeasurement;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal lineGrossTotal;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal billGrossTotal;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal grossTotal;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal lineNetTotal;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal billNetTotal;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal netTotal;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal actualNetValue;

    @Column(precision = 18, scale = 4, nullable = true)
    private BigDecimal netValueAdjustment;

    @Column(precision = 20, scale = 4, nullable = true)
    private BigDecimal totalBillValue;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date createdAt;

    @ManyToOne
    private WebUser createdBy;

    @Override
    public BillFinanceDetails clone() {
        BillFinanceDetails clone = new BillFinanceDetails();
        clone.setBillDiscount(this.billDiscount);
        clone.setLineDiscount(this.lineDiscount);
        clone.setTotalDiscount(this.totalDiscount);
        clone.setBillExpense(this.billExpense);
        clone.setLineExpense(this.lineExpense);
        clone.setTotalExpense(this.totalExpense);
        clone.setBillExpensesConsideredForCosting(this.billExpensesConsideredForCosting);
        clone.setBillExpensesNotConsideredForCosting(this.billExpensesNotConsideredForCosting);
        clone.setBillCostValue(this.billCostValue);
        clone.setLineCostValue(this.lineCostValue);
        clone.setTotalCostValue(this.totalCostValue);
        clone.setTotalCostValueFree(this.totalCostValueFree);
        clone.setTotalCostValueNonFree(this.totalCostValueNonFree);
        clone.setBillTaxValue(this.billTaxValue);
        clone.setItemTaxValue(this.itemTaxValue);
        clone.setTotalTaxValue(this.totalTaxValue);
        clone.setTotalPurchaseValue(this.totalPurchaseValue);
        clone.setTotalPurchaseValueFree(this.totalPurchaseValueFree);
        clone.setTotalPurchaseValueNonFree(this.totalPurchaseValueNonFree);
        clone.setTotalOfFreeItemValues(this.totalOfFreeItemValues);
        clone.setTotalOfFreeItemValuesFree(this.totalOfFreeItemValuesFree);
        clone.setTotalOfFreeItemValuesNonFree(this.totalOfFreeItemValuesNonFree);
        clone.setTotalRetailSaleValue(this.totalRetailSaleValue);
        clone.setTotalRetailSaleValueFree(this.totalRetailSaleValueFree);
        clone.setTotalRetailSaleValueNonFree(this.totalRetailSaleValueNonFree);
        clone.setTotalWholesaleValue(this.totalWholesaleValue);
        clone.setTotalWholesaleValueFree(this.totalWholesaleValueFree);
        clone.setTotalWholesaleValueNonFree(this.totalWholesaleValueNonFree);
        clone.setTotalBeforeAdjustmentValue(this.totalBeforeAdjustmentValue);
        clone.setTotalAfterAdjustmentValue(this.totalAfterAdjustmentValue);
        clone.setTotalQuantity(this.totalQuantity);
        clone.setTotalFreeQuantity(this.totalFreeQuantity);
        clone.setTotalQuantityInAtomicUnitOfMeasurement(this.totalQuantityInAtomicUnitOfMeasurement);
        clone.setTotalFreeQuantityInAtomicUnitOfMeasurement(this.totalFreeQuantityInAtomicUnitOfMeasurement);
        clone.setLineGrossTotal(this.lineGrossTotal);
        clone.setBillGrossTotal(this.billGrossTotal);
        clone.setGrossTotal(this.grossTotal);
        clone.setLineNetTotal(this.lineNetTotal);
        clone.setBillNetTotal(this.billNetTotal);
        clone.setNetTotal(this.netTotal);
        clone.setActualNetValue(this.actualNetValue);
        clone.setNetValueAdjustment(this.netValueAdjustment);
        clone.setTotalBillValue(this.totalBillValue);
        return clone;
    }

    public BillFinanceDetails invertValue(BillFinanceDetails original) {
        if (original == null) {
            return this;
        }
        this.billDiscount = negate(original.billDiscount);
        this.lineDiscount = negate(original.lineDiscount);
        this.totalDiscount = negate(original.totalDiscount);
        this.billExpense = negate(original.billExpense);
        this.lineExpense = negate(original.lineExpense);
        this.totalExpense = negate(original.totalExpense);
        this.billExpensesConsideredForCosting = negate(original.billExpensesConsideredForCosting);
        this.billExpensesNotConsideredForCosting = negate(original.billExpensesNotConsideredForCosting);
        this.billCostValue = negate(original.billCostValue);
        this.lineCostValue = negate(original.lineCostValue);
        this.totalCostValue = negate(original.totalCostValue);
        this.totalCostValueFree = negate(original.totalCostValueFree);
        this.totalCostValueNonFree = negate(original.totalCostValueNonFree);
        this.billTaxValue = negate(original.billTaxValue);
        this.itemTaxValue = negate(original.itemTaxValue);
        this.totalTaxValue = negate(original.totalTaxValue);
        this.totalPurchaseValue = negate(original.totalPurchaseValue);
        this.totalPurchaseValueFree = negate(original.totalPurchaseValueFree);
        this.totalPurchaseValueNonFree = negate(original.totalPurchaseValueNonFree);
        this.totalOfFreeItemValues = negate(original.totalOfFreeItemValues);
        this.totalOfFreeItemValuesFree = negate(original.totalOfFreeItemValuesFree);
        this.totalOfFreeItemValuesNonFree = negate(original.totalOfFreeItemValuesNonFree);
        this.totalRetailSaleValue = negate(original.totalRetailSaleValue);
        this.totalRetailSaleValueFree = negate(original.totalRetailSaleValueFree);
        this.totalRetailSaleValueNonFree = negate(original.totalRetailSaleValueNonFree);
        this.totalWholesaleValue = negate(original.totalWholesaleValue);
        this.totalWholesaleValueFree = negate(original.totalWholesaleValueFree);
        this.totalWholesaleValueNonFree = negate(original.totalWholesaleValueNonFree);
        this.totalBeforeAdjustmentValue = negate(original.totalBeforeAdjustmentValue);
        this.totalAfterAdjustmentValue = negate(original.totalAfterAdjustmentValue);
        this.totalQuantity = negate(original.totalQuantity);
        this.totalFreeQuantity = negate(original.totalFreeQuantity);
        this.totalQuantityInAtomicUnitOfMeasurement = negate(original.totalQuantityInAtomicUnitOfMeasurement);
        this.totalFreeQuantityInAtomicUnitOfMeasurement = negate(original.totalFreeQuantityInAtomicUnitOfMeasurement);
        this.lineGrossTotal = negate(original.lineGrossTotal);
        this.billGrossTotal = negate(original.billGrossTotal);
        this.grossTotal = negate(original.grossTotal);
        this.lineNetTotal = negate(original.lineNetTotal);
        this.billNetTotal = negate(original.billNetTotal);
        this.netTotal = negate(original.netTotal);
        this.actualNetValue = negate(original.actualNetValue);
        this.netValueAdjustment = negate(original.netValueAdjustment);
        this.totalBillValue = negate(original.totalBillValue);
        return this;
    }

    private BigDecimal negate(BigDecimal value) {
        return value == null ? null : value.negate();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (id != null ? id.hashCode() : 0);
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        // TODO: Warning - this method won't work in the case the id fields are not set
        if (!(object instanceof BillFinanceDetails)) {
            return false;
        }
        BillFinanceDetails other = (BillFinanceDetails) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.BillFinanceDetails[ id=" + id) + " ]";
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public BigDecimal getBillDiscount() {
        return billDiscount;
    }

    public void setBillDiscount(BigDecimal billDiscount) {
        this.billDiscount = billDiscount;
    }

    public BigDecimal getLineDiscount() {
        return lineDiscount;
    }

    public void setLineDiscount(BigDecimal lineDiscount) {
        this.lineDiscount = lineDiscount;
    }

    public BigDecimal getTotalDiscount() {
        return totalDiscount;
    }

    public void setTotalDiscount(BigDecimal totalDiscount) {
        this.totalDiscount = totalDiscount;
    }

    public BigDecimal getTotalExpense() {
        return totalExpense;
    }

    public void setTotalExpense(BigDecimal totalExpense) {
        this.totalExpense = totalExpense;
    }

    @Deprecated
    public BigDecimal getTotalOfFreeItemValues() {
        return totalOfFreeItemValues;
    }

    @Deprecated
    public void setTotalOfFreeItemValues(BigDecimal totalOfFreeItemValues) {
        this.totalOfFreeItemValues = totalOfFreeItemValues;
    }

    public BigDecimal getTotalOfFreeItemValuesFree() {
        return totalOfFreeItemValuesFree;
    }

    public void setTotalOfFreeItemValuesFree(BigDecimal totalOfFreeItemValuesFree) {
        this.totalOfFreeItemValuesFree = totalOfFreeItemValuesFree;
    }

    public BigDecimal getTotalOfFreeItemValuesNonFree() {
        return totalOfFreeItemValuesNonFree;
    }

    public void setTotalOfFreeItemValuesNonFree(BigDecimal totalOfFreeItemValuesNonFree) {
        this.totalOfFreeItemValuesNonFree = totalOfFreeItemValuesNonFree;
    }

    public BigDecimal getTotalCostValue() {
        return totalCostValue;
    }

    public void setTotalCostValue(BigDecimal totalCostValue) {
        this.totalCostValue = totalCostValue;
    }

    public BigDecimal getTotalCostValueFree() {
        return totalCostValueFree;
    }

    public void setTotalCostValueFree(BigDecimal totalCostValueFree) {
        this.totalCostValueFree = totalCostValueFree;
    }

    public BigDecimal getTotalCostValueNonFree() {
        return totalCostValueNonFree;
    }

    public void setTotalCostValueNonFree(BigDecimal totalCostValueNonFree) {
        this.totalCostValueNonFree = totalCostValueNonFree;
    }

    public BigDecimal getTotalPurchaseValue() {
        return totalPurchaseValue;
    }

    public void setTotalPurchaseValue(BigDecimal totalPurchaseValue) {
        this.totalPurchaseValue = totalPurchaseValue;
    }

    public BigDecimal getTotalPurchaseValueFree() {
        return totalPurchaseValueFree;
    }

    public void setTotalPurchaseValueFree(BigDecimal totalPurchaseValueFree) {
        this.totalPurchaseValueFree = totalPurchaseValueFree;
    }

    public BigDecimal getTotalPurchaseValueNonFree() {
        return totalPurchaseValueNonFree;
    }

    public void setTotalPurchaseValueNonFree(BigDecimal totalPurchaseValueNonFree) {
        this.totalPurchaseValueNonFree = totalPurchaseValueNonFree;
    }

    public BigDecimal getTotalQuantity() {
        return totalQuantity;
    }

    public void setTotalQuantity(BigDecimal totalQuantity) {
        this.totalQuantity = totalQuantity;
    }

    public BigDecimal getTotalFreeQuantity() {
        return totalFreeQuantity;
    }

    public void setTotalFreeQuantity(BigDecimal totalFreeQuantity) {
        this.totalFreeQuantity = totalFreeQuantity;
    }

    public BigDecimal getTotalTaxValue() {
        return totalTaxValue;
    }

    public void setTotalTaxValue(BigDecimal totalTaxValue) {
        this.totalTaxValue = totalTaxValue;
    }

    public BigDecimal getTotalRetailSaleValue() {
        return totalRetailSaleValue;
    }

    public void setTotalRetailSaleValue(BigDecimal totalRetailSaleValue) {
        this.totalRetailSaleValue = totalRetailSaleValue;
    }

    public BigDecimal getTotalRetailSaleValueFree() {
        return totalRetailSaleValueFree;
    }

    public void setTotalRetailSaleValueFree(BigDecimal totalRetailSaleValueFree) {
        this.totalRetailSaleValueFree = totalRetailSaleValueFree;
    }

    public BigDecimal getTotalRetailSaleValueNonFree() {
        return totalRetailSaleValueNonFree;
    }

    public void setTotalRetailSaleValueNonFree(BigDecimal totalRetailSaleValueNonFree) {
        this.totalRetailSaleValueNonFree = totalRetailSaleValueNonFree;
    }

    public BigDecimal getTotalWholesaleValue() {
        return totalWholesaleValue;
    }

    public void setTotalWholesaleValue(BigDecimal totalWholesaleValue) {
        this.totalWholesaleValue = totalWholesaleValue;
    }

    public BigDecimal getTotalWholesaleValueFree() {
        return totalWholesaleValueFree;
    }

    public void setTotalWholesaleValueFree(BigDecimal totalWholesaleValueFree) {
        this.totalWholesaleValueFree = totalWholesaleValueFree;
    }

    public BigDecimal getTotalWholesaleValueNonFree() {
        return totalWholesaleValueNonFree;
    }

    public void setTotalWholesaleValueNonFree(BigDecimal totalWholesaleValueNonFree) {
        this.totalWholesaleValueNonFree = totalWholesaleValueNonFree;
    }

    public BigDecimal getTotalBeforeAdjustmentValue() {
        return totalBeforeAdjustmentValue;
    }

    public void setTotalBeforeAdjustmentValue(BigDecimal totalBeforeAdjustmentValue) {
        this.totalBeforeAdjustmentValue = totalBeforeAdjustmentValue;
    }

    public BigDecimal getTotalAfterAdjustmentValue() {
        return totalAfterAdjustmentValue;
    }

    public void setTotalAfterAdjustmentValue(BigDecimal totalAfterAdjustmentValue) {
        this.totalAfterAdjustmentValue = totalAfterAdjustmentValue;
    }

    public BigDecimal getTotalQuantityInAtomicUnitOfMeasurement() {
        return totalQuantityInAtomicUnitOfMeasurement;
    }

    public void setTotalQuantityInAtomicUnitOfMeasurement(BigDecimal totalQuantityInAtomicUnitOfMeasurement) {
        this.totalQuantityInAtomicUnitOfMeasurement = totalQuantityInAtomicUnitOfMeasurement;
    }

    public BigDecimal getTotalFreeQuantityInAtomicUnitOfMeasurement() {
        return totalFreeQuantityInAtomicUnitOfMeasurement;
    }

    public void setTotalFreeQuantityInAtomicUnitOfMeasurement(BigDecimal totalFreeQuantityInAtomicUnitOfMeasurement) {
        this.totalFreeQuantityInAtomicUnitOfMeasurement = totalFreeQuantityInAtomicUnitOfMeasurement;
    }

    public BigDecimal getBillExpense() {
        return billExpense;
    }

    public void setBillExpense(BigDecimal billExpense) {
        this.billExpense = billExpense;
    }

    public BigDecimal getLineExpense() {
        return lineExpense;
    }

    public void setLineExpense(BigDecimal lineExpense) {
        this.lineExpense = lineExpense;
    }

    public BigDecimal getBillCostValue() {
        return billCostValue;
    }

    public void setBillCostValue(BigDecimal billCostValue) {
        this.billCostValue = billCostValue;
    }

    public BigDecimal getLineCostValue() {
        return lineCostValue;
    }

    public void setLineCostValue(BigDecimal lineCostValue) {
        this.lineCostValue = lineCostValue;
    }

    public BigDecimal getBillTaxValue() {
        return billTaxValue;
    }

    public void setBillTaxValue(BigDecimal billTaxValue) {
        this.billTaxValue = billTaxValue;
    }

    public BigDecimal getItemTaxValue() {
        return itemTaxValue;
    }

    public void setItemTaxValue(BigDecimal itemTaxValue) {
        this.itemTaxValue = itemTaxValue;
    }

    public BigDecimal getLineGrossTotal() {
        return lineGrossTotal;
    }

    public void setLineGrossTotal(BigDecimal lineGrossTotal) {
        this.lineGrossTotal = lineGrossTotal;
    }

    public BigDecimal getBillGrossTotal() {
        return billGrossTotal;
    }

    public void setBillGrossTotal(BigDecimal billGrossTotal) {
        this.billGrossTotal = billGrossTotal;
    }

    public BigDecimal getGrossTotal() {
        return grossTotal;
    }

    public void setGrossTotal(BigDecimal grossTotal) {
        this.grossTotal = grossTotal;
    }

    public BigDecimal getLineNetTotal() {
        return lineNetTotal;
    }

    public void setLineNetTotal(BigDecimal lineNetTotal) {
        this.lineNetTotal = lineNetTotal;
    }

    public BigDecimal getBillNetTotal() {
        return billNetTotal;
    }

    public void setBillNetTotal(BigDecimal billNetTotal) {
        this.billNetTotal = billNetTotal;
    }

    public BigDecimal getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(BigDecimal netTotal) {
        this.netTotal = netTotal;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public WebUser getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(WebUser createdBy) {
        this.createdBy = createdBy;
    }

    public BigDecimal getBillExpensesConsideredForCosting() {
        return billExpensesConsideredForCosting;
    }

    public void setBillExpensesConsideredForCosting(BigDecimal billExpensesConsideredForCosting) {
        this.billExpensesConsideredForCosting = billExpensesConsideredForCosting;
    }

    public BigDecimal getBillExpensesNotConsideredForCosting() {
        return billExpensesNotConsideredForCosting;
    }

    public void setBillExpensesNotConsideredForCosting(BigDecimal billExpensesNotConsideredForCosting) {
        this.billExpensesNotConsideredForCosting = billExpensesNotConsideredForCosting;
    }

    public BigDecimal getActualNetValue() {
        return actualNetValue;
    }

    public void setActualNetValue(BigDecimal actualNetValue) {
        this.actualNetValue = actualNetValue;
    }

    public BigDecimal getNetValueAdjustment() {
        return netValueAdjustment;
    }

    public void setNetValueAdjustment(BigDecimal netValueAdjustment) {
        this.netValueAdjustment = netValueAdjustment;
    }

    public BigDecimal getTotalBillValue() {
        return totalBillValue;
    }

    public void setTotalBillValue(BigDecimal totalBillValue) {
        this.totalBillValue = totalBillValue;
    }
}
