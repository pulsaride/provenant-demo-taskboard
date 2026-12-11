package com.divudi.adapters.out.legacy.core.data.dto;

import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.inward.AdmissionType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

public class BhtPaymentDetailDTO implements Serializable {

    public BhtPaymentDetailDTO() {
    }

    private String bhtNo;

    private String patientName;

    private AdmissionType admissionType;

    private Date dateOfAdmission;

    private Date dateOfDischarge;

    private Long billId;

    private String billNo;

    private Date createdAt;

    private PaymentMethod paymentMethod;

    private double amount;

    private String referenceNo;

    private String creditCompanyName;

    private String paymentCategory;

    private String billType;

    private List<CreditCompanySettlement> creditCompanySettlements = new ArrayList<>();

    public List<CreditCompanySettlement> getCreditCompanySettlements() {
        return creditCompanySettlements;
    }

    public void setCreditCompanySettlements(List<CreditCompanySettlement> creditCompanySettlements) {
        this.creditCompanySettlements = creditCompanySettlements != null ? creditCompanySettlements : new ArrayList<>();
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

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public Date getDateOfAdmission() {
        return dateOfAdmission;
    }

    public void setDateOfAdmission(Date dateOfAdmission) {
        this.dateOfAdmission = dateOfAdmission;
    }

    public Date getDateOfDischarge() {
        return dateOfDischarge;
    }

    public void setDateOfDischarge(Date dateOfDischarge) {
        this.dateOfDischarge = dateOfDischarge;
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

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    public String getReferenceNo() {
        return referenceNo != null ? referenceNo : "";
    }

    public void setReferenceNo(String referenceNo) {
        this.referenceNo = referenceNo;
    }

    public String getCreditCompanyName() {
        return creditCompanyName != null ? creditCompanyName : "";
    }

    public void setCreditCompanyName(String creditCompanyName) {
        this.creditCompanyName = creditCompanyName;
    }

    public String getPaymentCategory() {
        return paymentCategory != null ? paymentCategory : "";
    }

    public void setPaymentCategory(String paymentCategory) {
        this.paymentCategory = paymentCategory;
    }

    public String getBillType() {
        return billType != null ? billType : "";
    }

    public void setBillType(String billType) {
        this.billType = billType;
    }

    public static class CreditCompanySettlement implements Serializable {

        public CreditCompanySettlement(String creditCompanyName, double due, double paid, double balance) {
            this.creditCompanyName = creditCompanyName;
            this.due = due;
            this.paid = paid;
            this.balance = balance;
        }
        private final String creditCompanyName;
        private final double due;
        private final double paid;
        private final double balance;

        public String getCreditCompanyName() {
            return creditCompanyName;
        }

        public double getDue() {
            return due;
        }

        public double getPaid() {
            return paid;
        }

        public double getBalance() {
            return balance;
        }
    }
}
