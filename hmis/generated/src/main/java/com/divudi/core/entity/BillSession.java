package com.divudi.core.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import jakarta.persistence.Transient;

import com.divudi.adapters.out.legacy.core.data.dataStructure.ChannelFee;
import com.divudi.core.entity.channel.SessionInstance;
import jakarta.persistence.FetchType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Date;

@Entity
public class BillSession implements Serializable, RetirableEntity {

    static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    @ManyToOne
    Packege packege;

    @ManyToOne
    Item item;

    String name;

    @ManyToOne
    WebUser creater;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date createdAt;

    private Boolean markedToCancel;

    private Boolean markedToRefund;

    private Boolean nextInLine;

    private Boolean currentlyConsulted;

    private boolean completed;

    @ManyToOne
    private WebUser completedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date completedAt;

    private Boolean firstVisit;

    @ManyToOne
    private WebUser markedToCancelBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date markedToCancelAt;

    @ManyToOne
    private WebUser markedToRefundBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date markedToRefundAt;

    boolean retired;

    @ManyToOne
    WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date retiredAt;

    String retireComments;

    @ManyToOne
    Institution institution;

    @ManyToOne
    Department department;

    @ManyToOne
    Staff staff;

    @ManyToOne
    @Deprecated
    ServiceSession serviceSession;

    @ManyToOne
    private SessionInstance sessionInstance;

    @Deprecated
    @ManyToOne
    private ServiceSessionInstance serviceSessionInstance;

    @ManyToOne
    Category category;

    @Temporal(value = jakarta.persistence.TemporalType.DATE)
    Date sessionDate;

    @Temporal(value = jakarta.persistence.TemporalType.TIME)
    Date sessionTime;

    int serialNo;

    @Transient
    private String serialNoStr;

    boolean absent = false;

    @ManyToOne
    WebUser absentMarkedUser;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date absentMarkedAt;

    @ManyToOne
    WebUser absentUnmarkedUser;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date absentUnmarkedAt;

    @ManyToOne
    PatientEncounter patientEncounter;

    @ManyToOne
    Bill bill;

    @OneToOne(fetch = FetchType.LAZY)
    BillItem billItem;

    @ManyToOne
    BillSession referenceBillSession;

    @ManyToOne
    BillSession paidBillSession;

    @Transient
    ChannelFee doctorFee;

    @Transient
    ChannelFee tax;

    @Transient
    ChannelFee hospitalFee;

    @Transient
    ChannelFee agentFee;

    @OneToOne(fetch = FetchType.LAZY)
    BillSession rescheduledFromBillSession;

    @OneToOne(fetch = FetchType.LAZY)
    BillSession rescheduledToBillSession;

    private boolean reservedBooking = false;

    private boolean recheduledSession = false;

    public void copy(BillSession billSession) {
        packege = billSession.getPackege();
        item = billSession.getItem();
        name = billSession.getName();
        institution = billSession.getInstitution();
        department = billSession.getDepartment();
        staff = billSession.getStaff();
        serviceSession = billSession.getServiceSession();
        sessionInstance = billSession.getSessionInstance();
        category = billSession.getCategory();
        sessionDate = billSession.getSessionDate();
        sessionTime = billSession.getSessionTime();
        serialNo = billSession.getSerialNo();
        absent = billSession.isAbsent();
        patientEncounter = billSession.getPatientEncounter();
    }

    public int getSerialNo() {
        return serialNo;
    }

    public void setSerialNo(int serialNo) {
        this.serialNo = serialNo;
    }

    public Date getSessionDate() {
        return sessionDate;
    }

    public void setSessionDate(Date sessionDate) {
        this.sessionDate = sessionDate;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    @Deprecated
    public ServiceSession getServiceSession() {
        return serviceSession;
    }

    @Deprecated
    public void setServiceSession(ServiceSession serviceSession) {
        this.serviceSession = serviceSession;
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
        if (!(object instanceof BillSession)) {
            return false;
        }
        BillSession other = (BillSession) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.BillSession[ id=" + id) + " ]";
    }

    public Packege getPackege() {
        return packege;
    }

    public void setPackege(Packege packege) {
        this.packege = packege;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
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

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public Date getSessionTime() {
        return sessionTime;
    }

    public void setSessionTime(Date sessionTime) {
        this.sessionTime = sessionTime;
    }

    public ChannelFee getDoctorFee() {
        return doctorFee;
    }

    public void setDoctorFee(ChannelFee doctorFee) {
        this.doctorFee = doctorFee;
    }

    public ChannelFee getTax() {
        return tax;
    }

    public void setTax(ChannelFee tax) {
        this.tax = tax;
    }

    public ChannelFee getHospitalFee() {
        return hospitalFee;
    }

    public void setHospitalFee(ChannelFee hospitalFee) {
        this.hospitalFee = hospitalFee;
    }

    public ChannelFee getAgentFee() {
        return agentFee;
    }

    public void setAgentFee(ChannelFee agentFee) {
        this.agentFee = agentFee;
    }

    public boolean isAbsent() {
        return absent;
    }

    public void setAbsent(boolean absent) {
        this.absent = absent;
    }

    public WebUser getAbsentMarkedUser() {
        return absentMarkedUser;
    }

    public void setAbsentMarkedUser(WebUser absentMarkedUser) {
        this.absentMarkedUser = absentMarkedUser;
    }

    public Date getAbsentMarkedAt() {
        return absentMarkedAt;
    }

    public void setAbsentMarkedAt(Date absentMarkedAt) {
        this.absentMarkedAt = absentMarkedAt;
    }

    public WebUser getAbsentUnmarkedUser() {
        return absentUnmarkedUser;
    }

    public void setAbsentUnmarkedUser(WebUser absentUnmarkedUser) {
        this.absentUnmarkedUser = absentUnmarkedUser;
    }

    public Date getAbsentUnmarkedAt() {
        return absentUnmarkedAt;
    }

    public void setAbsentUnmarkedAt(Date absentUnmarkedAt) {
        this.absentUnmarkedAt = absentUnmarkedAt;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public BillSession getReferenceBillSession() {
        return referenceBillSession;
    }

    public void setReferenceBillSession(BillSession referenceBillSession) {
        this.referenceBillSession = referenceBillSession;
    }

    public BillSession getPaidBillSession() {
        return paidBillSession;
    }

    public void setPaidBillSession(BillSession paidBillSession) {
        this.paidBillSession = paidBillSession;
    }

    @Deprecated
    public ServiceSessionInstance getServiceSessionInstance() {
        return serviceSessionInstance;
    }

    @Deprecated
    public void setServiceSessionInstance(ServiceSessionInstance serviceSessionInstance) {
        this.serviceSessionInstance = serviceSessionInstance;
    }

    public SessionInstance getSessionInstance() {
        return sessionInstance;
    }

    public void setSessionInstance(SessionInstance sessionInstance) {
        this.sessionInstance = sessionInstance;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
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

    public Boolean getMarkedToCancel() {
        return markedToCancel;
    }

    public void setMarkedToCancel(Boolean markedToCancel) {
        this.markedToCancel = markedToCancel;
    }

    public Boolean getMarkedToRefund() {
        return markedToRefund;
    }

    public void setMarkedToRefund(Boolean markedToRefund) {
        this.markedToRefund = markedToRefund;
    }

    public Boolean getNextInLine() {
        return nextInLine;
    }

    public void setNextInLine(Boolean nextInLine) {
        this.nextInLine = nextInLine;
    }

    public Boolean getCurrentlyConsulted() {
        return currentlyConsulted;
    }

    public void setCurrentlyConsulted(Boolean currentlyConsulted) {
        this.currentlyConsulted = currentlyConsulted;
    }

    public WebUser getMarkedToCancelBy() {
        return markedToCancelBy;
    }

    public void setMarkedToCancelBy(WebUser markedToCancelBy) {
        this.markedToCancelBy = markedToCancelBy;
    }

    public Date getMarkedToCancelAt() {
        return markedToCancelAt;
    }

    public void setMarkedToCancelAt(Date markedToCancelAt) {
        this.markedToCancelAt = markedToCancelAt;
    }

    public WebUser getMarkedToRefundBy() {
        return markedToRefundBy;
    }

    public void setMarkedToRefundBy(WebUser markedToRefundBy) {
        this.markedToRefundBy = markedToRefundBy;
    }

    public Date getMarkedToRefundAt() {
        return markedToRefundAt;
    }

    public void setMarkedToRefundAt(Date markedToRefundAt) {
        this.markedToRefundAt = markedToRefundAt;
    }

    public boolean isReservedBooking() {
        return reservedBooking;
    }

    public void setReservedBooking(boolean reservedBooking) {
        this.reservedBooking = reservedBooking;
    }

    public boolean isRecheduledSession() {
        return recheduledSession;
    }

    public void setRecheduledSession(boolean recheduledSession) {
        this.recheduledSession = recheduledSession;
    }

    public BillSession getRescheduledFromBillSession() {
        return rescheduledFromBillSession;
    }

    public BillSession setRescheduledFromBillSession(BillSession rescheduledFromBillSession) {
        this.rescheduledFromBillSession = rescheduledFromBillSession;
        return this;
    }

    public BillSession getRescheduledToBillSession() {
        return rescheduledToBillSession;
    }

    public BillSession setRescheduledToBillSession(BillSession rescheduledToBillSession) {
        this.rescheduledToBillSession = rescheduledToBillSession;
        return this;
    }

    public String getSerialNoStr() {
        serialNoStr = serialNo + "";
        return serialNoStr;
    }

    public Boolean getFirstVisit() {
        return firstVisit;
    }

    public void setFirstVisit(Boolean firstVisit) {
        this.firstVisit = firstVisit;
    }
}
