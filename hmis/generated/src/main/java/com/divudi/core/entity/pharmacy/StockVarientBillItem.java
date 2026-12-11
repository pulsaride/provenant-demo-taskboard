package com.divudi.core.entity.pharmacy;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.RetirableEntity;
import com.divudi.core.entity.WebUser;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Date;

@Entity
public class StockVarientBillItem implements Serializable, RetirableEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private static final long serialVersionUID = 1L;

    @ManyToOne
    private Item item;

    @ManyToOne
    private StockVarientBillItem referenceStockVariantBillItem;

    @ManyToOne
    private Bill bill;

    private double systemStock;

    private double calCulatedStock;

    private double physicalStock;

    private double adjustedStock;

    private double purchaseRate;

    @ManyToOne
    private WebUser creater;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date createdAt;

    private boolean retired;

    @ManyToOne
    private WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date retiredAt;

    private String retireComments;

    public void clone(StockVarientBillItem args) {
        item = args.getItem();
        systemStock = args.getSystemStock();
        calCulatedStock = args.getCalCulatedStock();
        physicalStock = args.getPhysicalStock();
        adjustedStock = args.getAdjustedStock();
    }

    public double getSystemStock() {
        return systemStock;
    }

    public void setSystemStock(double systemStock) {
        this.systemStock = systemStock;
    }

    public double getCalCulatedStock() {
        return calCulatedStock;
    }

    public void setCalCulatedStock(double calCulatedStock) {
        this.calCulatedStock = calCulatedStock;
    }

    public double getPhysicalStock() {
        return physicalStock;
    }

    public void setPhysicalStock(double physicalStock) {
        this.physicalStock = physicalStock;
    }

    public double getAdjustedStock() {
        return adjustedStock;
    }

    public void setAdjustedStock(double adjustedStock) {
        this.adjustedStock = adjustedStock;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public WebUser getCreater() {
        return creater;
    }

    public void setCreater(WebUser creater) {
        this.creater = creater;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    @Override
    public boolean isRetired() {
        return retired;
    }

    @Override
    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    @Override
    public WebUser getRetirer() {
        return retirer;
    }

    public void setRetirer(WebUser retirer) {
        this.retirer = retirer;
    }

    @Override
    public Date getRetiredAt() {
        return retiredAt;
    }

    @Override
    public void setRetiredAt(Date retiredAt) {
        this.retiredAt = retiredAt;
    }

    @Override
    public String getRetireComments() {
        return retireComments;
    }

    @Override
    public void setRetireComments(String retireComments) {
        this.retireComments = retireComments;
    }

    public double getPurchaseRate() {
        return purchaseRate;
    }

    public void setPurchaseRate(double purchaseRate) {
        this.purchaseRate = purchaseRate;
    }

    public StockVarientBillItem getReferenceStockVariantBillItem() {
        return referenceStockVariantBillItem;
    }

    public void setReferenceStockVariantBillItem(StockVarientBillItem referenceStockVariantBillItem) {
        this.referenceStockVariantBillItem = referenceStockVariantBillItem;
    }
}
