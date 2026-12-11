package com.divudi.core.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.RequestStatus;
import com.divudi.domain.core.data.RequestType;
import jakarta.persistence.EnumType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Date;
import jakarta.persistence.Column;

@Entity
public class Request implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String requestNo;

    @Enumerated(value = EnumType.STRING)
    private RequestType requestType;

    @ManyToOne
    private BillItem billItem;

    @ManyToOne
    private Bill bill;

    @ManyToOne
    private WebUser requester;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date requestAt;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: Request.requestReason
    private String requestReason;

    private boolean reviewed;

    @ManyToOne
    private WebUser reviewedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date reviewedAt;

    private boolean approved;

    @ManyToOne
    private WebUser approvedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date approvedAt;

    private boolean rejected;

    @ManyToOne
    private WebUser rejectedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date rejectedAt;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: Request.rejectionReason
    private String rejectionReason;

    private boolean completed;

    @ManyToOne
    private WebUser completedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date completedAt;

    private boolean cancelled;

    @ManyToOne
    private WebUser cancelledBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date cancelledAt;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: Request.cancellationReason
    private String cancellationReason;

    @Enumerated(value = EnumType.STRING)
    private RequestStatus status;

    @ManyToOne
    private WebUser creator;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date createdAt;

    @ManyToOne
    private Institution institution;

    @ManyToOne
    private Department department;

    private boolean retired;

    @ManyToOne
    private WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date retiredAt;

    private String retireComments;

    private String referenceNumber;

    @ManyToOne
    private WebUser targetWebUser;

    @Enumerated(value = EnumType.STRING)
    private PaymentMethod paymentMethod;

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (id != null ? id.hashCode() : 0);
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        // TODO: Warning - this method won't work in the case the id fields are not set
        if (!(object instanceof Request)) {
            return false;
        }
        Request other = (Request) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.Request[ id=" + id) + " ]";
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public RequestType getRequestType() {
        return requestType;
    }

    public void setRequestType(RequestType requestType) {
        this.requestType = requestType;
    }

    public BillItem getBillItem() {
        return billItem;
    }

    public void setBillItem(BillItem billItem) {
        this.billItem = billItem;
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public String getReferenceNumber() {
        return referenceNumber;
    }

    public void setReferenceNumber(String referenceNumber) {
        this.referenceNumber = referenceNumber;
    }

    public WebUser getCreator() {
        return creator;
    }

    public void setCreator(WebUser creator) {
        this.creator = creator;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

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

    public String getRetireComments() {
        return retireComments;
    }

    public void setRetireComments(String retireComments) {
        this.retireComments = retireComments;
    }

    public RequestStatus getStatus() {
        return status;
    }

    public void setStatus(RequestStatus status) {
        this.status = status;
    }

    public WebUser getRequester() {
        return requester;
    }

    public void setRequester(WebUser requester) {
        this.requester = requester;
    }

    public Date getRequestAt() {
        return requestAt;
    }

    public void setRequestAt(Date requestAt) {
        this.requestAt = requestAt;
    }

    public String getRequestReason() {
        return requestReason;
    }

    public void setRequestReason(String requestReason) {
        this.requestReason = requestReason;
    }

    public WebUser getReviewedBy() {
        return reviewedBy;
    }

    public void setReviewedBy(WebUser reviewedBy) {
        this.reviewedBy = reviewedBy;
    }

    public Date getReviewedAt() {
        return reviewedAt;
    }

    public void setReviewedAt(Date reviewedAt) {
        this.reviewedAt = reviewedAt;
    }

    public WebUser getApprovedBy() {
        return approvedBy;
    }

    public void setApprovedBy(WebUser approvedBy) {
        this.approvedBy = approvedBy;
    }

    public Date getApprovedAt() {
        return approvedAt;
    }

    public void setApprovedAt(Date approvedAt) {
        this.approvedAt = approvedAt;
    }

    public WebUser getRejectedBy() {
        return rejectedBy;
    }

    public void setRejectedBy(WebUser rejectedBy) {
        this.rejectedBy = rejectedBy;
    }

    public Date getRejectedAt() {
        return rejectedAt;
    }

    public void setRejectedAt(Date rejectedAt) {
        this.rejectedAt = rejectedAt;
    }

    public String getRejectionReason() {
        return rejectionReason;
    }

    public void setRejectionReason(String rejectionReason) {
        this.rejectionReason = rejectionReason;
    }

    public WebUser getCompletedBy() {
        return completedBy;
    }

    public void setCompletedBy(WebUser completedBy) {
        this.completedBy = completedBy;
    }

    public Date getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(Date completedAt) {
        this.completedAt = completedAt;
    }

    public WebUser getCancelledBy() {
        return cancelledBy;
    }

    public void setCancelledBy(WebUser cancelledBy) {
        this.cancelledBy = cancelledBy;
    }

    public Date getCancelledAt() {
        return cancelledAt;
    }

    public void setCancelledAt(Date cancelledAt) {
        this.cancelledAt = cancelledAt;
    }

    public String getCancellationReason() {
        return cancellationReason;
    }

    public void setCancellationReason(String cancellationReason) {
        this.cancellationReason = cancellationReason;
    }

    public String getRequestNo() {
        return requestNo;
    }

    public void setRequestNo(String requestNo) {
        this.requestNo = requestNo;
    }

    public WebUser getTargetWebUser() {
        return targetWebUser;
    }

    public void setTargetWebUser(WebUser targetWebUser) {
        this.targetWebUser = targetWebUser;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public boolean getReviewed() {
        return reviewed;
    }

    public void setReviewed(boolean reviewed) {
        this.reviewed = reviewed;
    }

    public boolean getApproved() {
        return approved;
    }

    public void setApproved(boolean approved) {
        this.approved = approved;
    }

    public boolean getRejected() {
        return rejected;
    }

    public void setRejected(boolean rejected) {
        this.rejected = rejected;
    }

    public boolean getCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    public boolean getCancelled() {
        return cancelled;
    }

    public void setCancelled(boolean cancelled) {
        this.cancelled = cancelled;
    }
}
