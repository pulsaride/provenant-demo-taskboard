package com.divudi.core.entity.cashTransaction;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.domain.core.data.HistoryType;
import com.divudi.core.entity.RetirableEntity;
import com.divudi.core.entity.WebUser;
import jakarta.persistence.EnumType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Date;

@Entity
public class CashTransactionHistory implements Serializable, RetirableEntity {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Temporal(value = jakarta.persistence.TemporalType.DATE)
    private Date cashAt;

    @OneToOne
    private CashTransaction cashTransaction;

    private double cashBallance;

    private double creditCardBallance;

    private double chequeBallance;

    private double slipBallance;

    @Enumerated(value = EnumType.STRING)
    private HistoryType historyType;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date fromDate;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date toDate;

    private long hxYear;

    private int hxMonth;

    private int hxDate;

    private int hxWeek;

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
        if (!(object instanceof CashTransactionHistory)) {
            return false;
        }
        CashTransactionHistory other = (CashTransactionHistory) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.CashTransactionHistory[ id=" + id) + " ]";
    }

    public Date getCashAt() {
        return cashAt;
    }

    public void setCashAt(Date cashAt) {
        this.cashAt = cashAt;
    }

    public CashTransaction getCashTransaction() {
        return cashTransaction;
    }

    public void setCashTransaction(CashTransaction cashTransaction) {
        this.cashTransaction = cashTransaction;
    }

    public HistoryType getHistoryType() {
        return historyType;
    }

    public void setHistoryType(HistoryType historyType) {
        this.historyType = historyType;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public long getHxYear() {
        return hxYear;
    }

    public void setHxYear(long hxYear) {
        this.hxYear = hxYear;
    }

    public int getHxMonth() {
        return hxMonth;
    }

    public void setHxMonth(int hxMonth) {
        this.hxMonth = hxMonth;
    }

    public int getHxDate() {
        return hxDate;
    }

    public void setHxDate(int hxDate) {
        this.hxDate = hxDate;
    }

    public int getHxWeek() {
        return hxWeek;
    }

    public void setHxWeek(int hxWeek) {
        this.hxWeek = hxWeek;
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

    public double getCashBallance() {
        return cashBallance;
    }

    public void setCashBallance(double cashBallance) {
        this.cashBallance = cashBallance;
    }

    public double getCreditCardBallance() {
        return creditCardBallance;
    }

    public void setCreditCardBallance(double creditCardBallance) {
        this.creditCardBallance = creditCardBallance;
    }

    public double getChequeBallance() {
        return chequeBallance;
    }

    public void setChequeBallance(double chequeBallance) {
        this.chequeBallance = chequeBallance;
    }

    public double getSlipBallance() {
        return slipBallance;
    }

    public void setSlipBallance(double slipBallance) {
        this.slipBallance = slipBallance;
    }
}
