package com.divudi.adapters.out.legacy.service.inward;

import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillEntry;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.WebUser;
import java.io.Serializable;
import java.util.List;

public class InwardServiceBillRequest implements Serializable {

    private static final long serialVersionUID = 1L;

    private List<BillEntry> billEntries;

    private PatientEncounter patientEncounter;

    private Department matrixDepartment;

    private PaymentMethod marginPaymentMethod;

    private PaymentMethod billPaymentMethod;

    private PaymentScheme paymentScheme;

    private Doctor referredBy;

    private Bill surgeryBatchBill;

    private WebUser loggedUser;

    private Department loggedDepartment;

    private Department creatingDepartment;

    private List<Bill> billCollector;

    private Bill createdBatchBill;

    private boolean applyInwardMargin = true;

    public List<BillEntry> getBillEntries() {
        return billEntries;
    }

    public void setBillEntries(List<BillEntry> billEntries) {
        this.billEntries = billEntries;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public Department getMatrixDepartment() {
        return matrixDepartment;
    }

    public void setMatrixDepartment(Department matrixDepartment) {
        this.matrixDepartment = matrixDepartment;
    }

    public PaymentMethod getMarginPaymentMethod() {
        return marginPaymentMethod;
    }

    public void setMarginPaymentMethod(PaymentMethod marginPaymentMethod) {
        this.marginPaymentMethod = marginPaymentMethod;
    }

    public PaymentMethod getBillPaymentMethod() {
        return billPaymentMethod;
    }

    public void setBillPaymentMethod(PaymentMethod billPaymentMethod) {
        this.billPaymentMethod = billPaymentMethod;
    }

    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    public Doctor getReferredBy() {
        return referredBy;
    }

    public void setReferredBy(Doctor referredBy) {
        this.referredBy = referredBy;
    }

    public Bill getSurgeryBatchBill() {
        return surgeryBatchBill;
    }

    public void setSurgeryBatchBill(Bill surgeryBatchBill) {
        this.surgeryBatchBill = surgeryBatchBill;
    }

    public WebUser getLoggedUser() {
        return loggedUser;
    }

    public void setLoggedUser(WebUser loggedUser) {
        this.loggedUser = loggedUser;
    }

    public Department getLoggedDepartment() {
        return loggedDepartment;
    }

    public void setLoggedDepartment(Department loggedDepartment) {
        this.loggedDepartment = loggedDepartment;
    }

    public Department getCreatingDepartment() {
        return creatingDepartment;
    }

    public void setCreatingDepartment(Department creatingDepartment) {
        this.creatingDepartment = creatingDepartment;
    }

    public List<Bill> getBillCollector() {
        return billCollector;
    }

    public void setBillCollector(List<Bill> billCollector) {
        this.billCollector = billCollector;
    }

    public Bill getCreatedBatchBill() {
        return createdBatchBill;
    }

    public void setCreatedBatchBill(Bill createdBatchBill) {
        this.createdBatchBill = createdBatchBill;
    }

    public boolean isApplyInwardMargin() {
        return applyInwardMargin;
    }

    public void setApplyInwardMargin(boolean applyInwardMargin) {
        this.applyInwardMargin = applyInwardMargin;
    }
}
