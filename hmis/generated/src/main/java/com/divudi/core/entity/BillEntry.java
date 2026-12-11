package com.divudi.core.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import jakarta.persistence.Transient;

import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Date;
import java.util.List;

@Entity
public class BillEntry implements Serializable, RetirableEntity {

    static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    @Transient
    BillItem billItem;

    @Transient
    List<BillComponent> lstBillComponents;

    @Transient
    List<BillFee> lstBillFees;

    @Transient
    List<BillSession> lstBillSessions;

    @Transient
    List<BillItem> lsyBillItems;

    @Transient
    BillItem sourceRequestBillItem;

    Double totDiscount;

    Double totCash;

    Double totCredit;

    Double totCreditCard;

    Double totVat;

    @Transient
    Bill bill;

    private boolean retired;

    @ManyToOne
    private WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date retiredAt;

    private String retireComments;

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public BillItem getBillItem() {
        return billItem;
    }

    public void setBillItem(BillItem billItem) {
        this.billItem = billItem;
    }

    public List<BillComponent> getLstBillComponents() {
        return lstBillComponents;
    }

    public void setLstBillComponents(List<BillComponent> lstBillComponents) {
        this.lstBillComponents = lstBillComponents;
    }

    public List<BillFee> getLstBillFees() {
        return lstBillFees;
    }

    public void setLstBillFees(List<BillFee> lstBillFees) {
        this.lstBillFees = lstBillFees;
    }

    public List<BillSession> getLstBillSessions() {
        return lstBillSessions;
    }

    public void setLstBillSessions(List<BillSession> lstBillSessions) {
        this.lstBillSessions = lstBillSessions;
    }

    public List<BillItem> getLsyBillItems() {
        return lsyBillItems;
    }

    public void setLsyBillItems(List<BillItem> lsyBillItems) {
        this.lsyBillItems = lsyBillItems;
    }

    public BillItem getSourceRequestBillItem() {
        return sourceRequestBillItem;
    }

    public void setSourceRequestBillItem(BillItem sourceRequestBillItem) {
        this.sourceRequestBillItem = sourceRequestBillItem;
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
        if (!(object instanceof BillEntry)) {
            return false;
        }
        BillEntry other = (BillEntry) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.BillEntry[ id=" + id) + " ]";
    }

    public Double getTotDiscount() {
        return totDiscount;
    }

    public void setTotDiscount(Double totDiscount) {
        this.totDiscount = totDiscount;
    }

    public Double getTotVat() {
        return totVat;
    }

    public void setTotVat(Double totVat) {
        this.totVat = totVat;
    }

    public Double getTotCash() {
        return totCash;
    }

    public void setTotCash(Double totCash) {
        this.totCash = totCash;
    }

    public Double getTotCredit() {
        return totCredit;
    }

    public void setTotCredit(Double totCredit) {
        this.totCredit = totCredit;
    }

    public Double getTotCreditCard() {
        return totCreditCard;
    }

    public void setTotCreditCard(Double totCreditCard) {
        this.totCreditCard = totCreditCard;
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

    @Override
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
}
