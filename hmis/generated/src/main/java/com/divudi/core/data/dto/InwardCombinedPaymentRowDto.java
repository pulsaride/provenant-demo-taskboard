package com.divudi.core.data.dto;

import com.divudi.domain.core.data.BillCategory;
import com.divudi.domain.core.data.BillFinanceType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import java.io.Serializable;
import java.util.Date;

public class InwardCombinedPaymentRowDto implements Serializable {

    public InwardCombinedPaymentRowDto() {
    }

    public InwardCombinedPaymentRowDto(Long billId, String billNo, Date createdAt, BillTypeAtomic billTypeAtomic, String bhtNo, String patientName, PaymentMethod paymentMethod, Double netTotal, boolean cancelled) {
        this.billId = billId;
        this.billNo = billNo;
        this.createdAt = createdAt;
        this.billTypeAtomic = billTypeAtomic;
        this.bhtNo = bhtNo;
        this.patientName = patientName;
        this.paymentMethod = paymentMethod;
        this.netTotal = netTotal;
        this.cancelled = cancelled;
    }

    private static final long serialVersionUID = 1L;

    private Long billId;

    private String billNo;

    private Date createdAt;

    private BillTypeAtomic billTypeAtomic;

    private String bhtNo;

    private String patientName;

    private PaymentMethod paymentMethod;

    private Double netTotal;

    private boolean cancelled;

    private String groupKey;

    public String getTypeLabel() {
        return billTypeAtomic != null ? billTypeAtomic.getLabel() : "";
    }

    public double getSignedAmount() {
        if (netTotal == null || billTypeAtomic == null) {
            return 0.0;
        }
        double magnitude = Math.abs(netTotal);
        return billTypeAtomic.getBillFinanceType() == BillFinanceType.CASH_OUT
                ? -magnitude : magnitude;
    }

    public boolean isRefund() {
        return (billTypeAtomic != null) && (billTypeAtomic.getBillCategory() == BillCategory.REFUND);
    }

    public boolean isCancellation() {
        return (billTypeAtomic != null) && (billTypeAtomic.getBillCategory() == BillCategory.CANCELLATION);
    }

    public String getStatusLabel() {
        if (isCancellation()) {
            return "Cancellation";
        }
        return cancelled ? "Cancelled" : "";
    }

    public Long getBillId() {
        return billId;
    }

    public void setBillId(Long billId) {
        this.billId = billId;
    }

    public String getBillNo() {
        return billNo;
    }

    public void setBillNo(String billNo) {
        this.billNo = billNo;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public BillTypeAtomic getBillTypeAtomic() {
        return billTypeAtomic;
    }

    public void setBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        this.billTypeAtomic = billTypeAtomic;
    }

    public String getBhtNo() {
        return bhtNo;
    }

    public void setBhtNo(String bhtNo) {
        this.bhtNo = bhtNo;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public Double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(Double netTotal) {
        this.netTotal = netTotal;
    }

    public String getGroupKey() {
        return groupKey;
    }

    public void setGroupKey(String groupKey) {
        this.groupKey = groupKey;
    }

    public boolean isCancelled() {
        return cancelled;
    }

    public void setCancelled(boolean cancelled) {
        this.cancelled = cancelled;
    }
}
