package com.divudi.core.entity.inward;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.domain.core.data.inward.TheatreOccupancyStatus;
import com.divudi.domain.core.data.inward.TheatreTransferType;
import com.divudi.domain.core.data.inward.TransferRequestStatus;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.WebUser;
import jakarta.persistence.EnumType;
import jakarta.persistence.GenerationType;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Date;

@Entity
public class PatientTransferRequest implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Admission admission;

    @ManyToOne
    private PatientRoom fromPatientRoom;

    @ManyToOne
    private PatientRoom theatreRoom;

    @ManyToOne
    private RoomFacilityCharge toRoomFacilityCharge;

    @Enumerated(value = EnumType.STRING)
    private TransferRequestStatus status;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date initiatedAt;

    @ManyToOne
    private WebUser initiatedBy;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date acceptedAt;

    @ManyToOne
    private WebUser acceptedBy;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date cancelledAt;

    @ManyToOne
    private WebUser cancelledBy;

    private String notes;

    @Enumerated(value = EnumType.STRING)
    private TheatreTransferType theatreTransferType;

    @Enumerated(value = EnumType.STRING)
    private TheatreOccupancyStatus theatreOccupancyStatus;

    @ManyToOne
    private Bill surgeryBill;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date procedureStartAt;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date procedureEndAt;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date inRecoveryAt;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date returnedToWardAt;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date createdAt;

    @ManyToOne
    private WebUser creater;

    private boolean retired;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Admission getAdmission() {
        return admission;
    }

    public void setAdmission(Admission admission) {
        this.admission = admission;
    }

    public PatientRoom getFromPatientRoom() {
        return fromPatientRoom;
    }

    public void setFromPatientRoom(PatientRoom fromPatientRoom) {
        this.fromPatientRoom = fromPatientRoom;
    }

    public PatientRoom getTheatreRoom() {
        return theatreRoom;
    }

    public void setTheatreRoom(PatientRoom theatreRoom) {
        this.theatreRoom = theatreRoom;
    }

    public RoomFacilityCharge getToRoomFacilityCharge() {
        return toRoomFacilityCharge;
    }

    public void setToRoomFacilityCharge(RoomFacilityCharge toRoomFacilityCharge) {
        this.toRoomFacilityCharge = toRoomFacilityCharge;
    }

    public TransferRequestStatus getStatus() {
        return status;
    }

    public void setStatus(TransferRequestStatus status) {
        this.status = status;
    }

    public Date getInitiatedAt() {
        return initiatedAt;
    }

    public void setInitiatedAt(Date initiatedAt) {
        this.initiatedAt = initiatedAt;
    }

    public WebUser getInitiatedBy() {
        return initiatedBy;
    }

    public void setInitiatedBy(WebUser initiatedBy) {
        this.initiatedBy = initiatedBy;
    }

    public Date getAcceptedAt() {
        return acceptedAt;
    }

    public void setAcceptedAt(Date acceptedAt) {
        this.acceptedAt = acceptedAt;
    }

    public WebUser getAcceptedBy() {
        return acceptedBy;
    }

    public void setAcceptedBy(WebUser acceptedBy) {
        this.acceptedBy = acceptedBy;
    }

    public Date getCancelledAt() {
        return cancelledAt;
    }

    public void setCancelledAt(Date cancelledAt) {
        this.cancelledAt = cancelledAt;
    }

    public WebUser getCancelledBy() {
        return cancelledBy;
    }

    public void setCancelledBy(WebUser cancelledBy) {
        this.cancelledBy = cancelledBy;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public WebUser getCreater() {
        return creater;
    }

    public void setCreater(WebUser creater) {
        this.creater = creater;
    }

    public boolean isRetired() {
        return retired;
    }

    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    public TheatreTransferType getTheatreTransferType() {
        return theatreTransferType;
    }

    public void setTheatreTransferType(TheatreTransferType theatreTransferType) {
        this.theatreTransferType = theatreTransferType;
    }

    public TheatreOccupancyStatus getTheatreOccupancyStatus() {
        return theatreOccupancyStatus;
    }

    public void setTheatreOccupancyStatus(TheatreOccupancyStatus theatreOccupancyStatus) {
        this.theatreOccupancyStatus = theatreOccupancyStatus;
    }

    public Bill getSurgeryBill() {
        return surgeryBill;
    }

    public void setSurgeryBill(Bill surgeryBill) {
        this.surgeryBill = surgeryBill;
    }

    public Date getProcedureStartAt() {
        return procedureStartAt;
    }

    public void setProcedureStartAt(Date procedureStartAt) {
        this.procedureStartAt = procedureStartAt;
    }

    public Date getProcedureEndAt() {
        return procedureEndAt;
    }

    public void setProcedureEndAt(Date procedureEndAt) {
        this.procedureEndAt = procedureEndAt;
    }

    public Date getInRecoveryAt() {
        return inRecoveryAt;
    }

    public void setInRecoveryAt(Date inRecoveryAt) {
        this.inRecoveryAt = inRecoveryAt;
    }

    public Date getReturnedToWardAt() {
        return returnedToWardAt;
    }

    public void setReturnedToWardAt(Date returnedToWardAt) {
        this.returnedToWardAt = returnedToWardAt;
    }

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (id != null ? id.hashCode() : 0);
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        if (!(object instanceof PatientTransferRequest)) {
            return false;
        }
        PatientTransferRequest other = (PatientTransferRequest) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.inward.PatientTransferRequest[ id=" + id) + " ]";
    }
}
