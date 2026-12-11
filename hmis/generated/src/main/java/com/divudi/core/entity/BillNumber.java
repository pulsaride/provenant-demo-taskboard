package com.divudi.core.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.domain.core.data.AppointmentType;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.RequestType;
import com.divudi.core.entity.inward.AdmissionType;
import jakarta.persistence.EnumType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Date;

@Entity
public class BillNumber implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long lastBillNumber;

    @ManyToOne
    private Department department;

    @ManyToOne
    private Institution institution;

    @ManyToOne
    private Department toDepartment;

    @Enumerated(value = EnumType.STRING)
    private BillType billType;

    @Enumerated(value = EnumType.STRING)
    private BillTypeAtomic billTypeAtomic;

    @Enumerated(value = EnumType.STRING)
    private BillClassType billClassType;

    @Enumerated(value = EnumType.STRING)
    private PaymentMethod paymentMethod;

    private Integer billYear;

    boolean retired;

    @ManyToOne
    WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date retiredAt;

    private String retireComments;

    private boolean opdAndInpatientServiceBills;

    private boolean opdAndInpatientServiceBatchBills;

    private boolean voucherNumber;

    @Enumerated(value = EnumType.STRING)
    private RequestType requestType;

    @Enumerated(value = EnumType.STRING)
    private AppointmentType appointmentType;

    @ManyToOne
    private AdmissionType admissionType;

    public boolean isRetired() {
        return retired;
    }

    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    public WebUser getRetirer() {
        return retirer;
    }

    public void setRetirer(WebUser retirer) {
        this.retirer = retirer;
    }

    public Date getRetiredAt() {
        return retiredAt;
    }

    public void setRetiredAt(Date retiredAt) {
        this.retiredAt = retiredAt;
    }

    public Long getLastBillNumber() {
        return lastBillNumber;
    }

    public void setLastBillNumber(Long lastBillNumber) {
        this.lastBillNumber = lastBillNumber;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getToDepartment() {
        return toDepartment;
    }

    public void setToDepartment(Department toDepartment) {
        this.toDepartment = toDepartment;
    }

    public BillType getBillType() {
        return billType;
    }

    public void setBillType(BillType billType) {
        this.billType = billType;
    }

    public BillClassType getBillClassType() {
        return billClassType;
    }

    public void setBillClassType(BillClassType billClassType) {
        this.billClassType = billClassType;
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
        if (!(object instanceof BillNumber)) {
            return false;
        }
        BillNumber other = (BillNumber) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.BillNumber[ id=" + id) + " ]";
    }

    public Integer getBillYear() {
        return billYear;
    }

    public void setBillYear(Integer billYear) {
        this.billYear = billYear;
    }

    public String getRetireComments() {
        return retireComments;
    }

    public void setRetireComments(String retireComments) {
        this.retireComments = retireComments;
    }

    public BillTypeAtomic getBillTypeAtomic() {
        return billTypeAtomic;
    }

    public void setBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        this.billTypeAtomic = billTypeAtomic;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public boolean isOpdAndInpatientServiceBills() {
        return opdAndInpatientServiceBills;
    }

    public void setOpdAndInpatientServiceBills(boolean opdAndInpatientServiceBills) {
        this.opdAndInpatientServiceBills = opdAndInpatientServiceBills;
    }

    public boolean isOpdAndInpatientServiceBatchBills() {
        return opdAndInpatientServiceBatchBills;
    }

    public void setOpdAndInpatientServiceBatchBills(boolean opdAndInpatientServiceBatchBills) {
        this.opdAndInpatientServiceBatchBills = opdAndInpatientServiceBatchBills;
    }

    public boolean isVoucherNumber() {
        return voucherNumber;
    }

    public void setVoucherNumber(boolean voucherNumber) {
        this.voucherNumber = voucherNumber;
    }

    public RequestType getRequestType() {
        return requestType;
    }

    public void setRequestType(RequestType requestType) {
        this.requestType = requestType;
    }

    public AppointmentType getAppointmentType() {
        return appointmentType;
    }

    public void setAppointmentType(AppointmentType appointmentType) {
        this.appointmentType = appointmentType;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }
}
