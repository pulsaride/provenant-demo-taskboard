package com.divudi.core.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.domain.core.data.AppointmentStatus;
import com.divudi.domain.core.data.AppointmentType;
import jakarta.persistence.CascadeType;
import jakarta.persistence.EnumType;
import jakarta.persistence.FetchType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Date;

@Entity
public class Appointment extends PatientEncounter implements Serializable {

    @OneToOne
    private Bill bill;

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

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

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date appointmentDate;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date appointmentTimeFrom;

    @Temporal(value = jakarta.persistence.TemporalType.TIME)
    private Date appointmentTimeTo;

    @OneToOne(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private PatientEncounter patientEncounter;

    @ManyToOne
    private Patient patient;

    @Enumerated(value = EnumType.STRING)
    private AppointmentType appointmentType;

    private String appointmentNumber;

    private boolean appointmentComplete;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date appointmentCompleteAt;

    @ManyToOne
    private WebUser appointmentCompleteBy;

    private boolean appointmentCancel;

    private String appointmentCancelReason;

    @ManyToOne
    private Bill appointmentCancelBill;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date appointmentCancelAt;

    @ManyToOne
    private WebUser appointmentCancelBy;

    @Enumerated(value = EnumType.STRING)
    private AppointmentStatus status;

    @ManyToOne
    private AppointmentScheduleInstance scheduleInstance;

    @Override
    public Long getId() {
        return id;
    }

    @Override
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
        if (!(object instanceof Appointment)) {
            return false;
        }
        Appointment other = (Appointment) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.Appointment[ id=" + id) + " ]";
    }

    @Override
    public WebUser getCreater() {
        return creater;
    }

    @Override
    public void setCreater(WebUser creater) {
        this.creater = creater;
    }

    @Override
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

    public Date getAppointmentDate() {
        return appointmentDate;
    }

    public void setAppointmentDate(Date appointmentDate) {
        this.appointmentDate = appointmentDate;
    }

    public Date getAppointmentTimeFrom() {
        return appointmentTimeFrom;
    }

    public void setAppointmentTimeFrom(Date appointmentTimeFrom) {
        this.appointmentTimeFrom = appointmentTimeFrom;
    }

    public Date getAppointmentTimeTo() {
        return appointmentTimeTo;
    }

    public void setAppointmentTimeTo(Date appointmentTimeTo) {
        this.appointmentTimeTo = appointmentTimeTo;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    @Override
    public Patient getPatient() {
        return patient;
    }

    @Override
    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public AppointmentType getAppointmentType() {
        return appointmentType;
    }

    public void setAppointmentType(AppointmentType appointmentType) {
        this.appointmentType = appointmentType;
    }

    public String getAppointmentNumber() {
        return appointmentNumber;
    }

    public void setAppointmentNumber(String appointmentNumber) {
        this.appointmentNumber = appointmentNumber;
    }

    public boolean isAppointmentComplete() {
        return appointmentComplete;
    }

    public void setAppointmentComplete(boolean appointmentComplete) {
        this.appointmentComplete = appointmentComplete;
    }

    public Date getAppointmentCompleteAt() {
        return appointmentCompleteAt;
    }

    public void setAppointmentCompleteAt(Date appointmentCompleteAt) {
        this.appointmentCompleteAt = appointmentCompleteAt;
    }

    public WebUser getAppointmentCompleteBy() {
        return appointmentCompleteBy;
    }

    public void setAppointmentCompleteBy(WebUser appointmentCompleteBy) {
        this.appointmentCompleteBy = appointmentCompleteBy;
    }

    public boolean isAppointmentCancel() {
        return appointmentCancel;
    }

    public void setAppointmentCancel(boolean appointmentCancel) {
        this.appointmentCancel = appointmentCancel;
    }

    public String getAppointmentCancelReason() {
        return appointmentCancelReason;
    }

    public void setAppointmentCancelReason(String appointmentCancelReason) {
        this.appointmentCancelReason = appointmentCancelReason;
    }

    public Date getAppointmentCancelAt() {
        return appointmentCancelAt;
    }

    public void setAppointmentCancelAt(Date appointmentCancelAt) {
        this.appointmentCancelAt = appointmentCancelAt;
    }

    public WebUser getAppointmentCancelBy() {
        return appointmentCancelBy;
    }

    public void setAppointmentCancelBy(WebUser appointmentCancelBy) {
        this.appointmentCancelBy = appointmentCancelBy;
    }

    public AppointmentStatus getStatus() {
        return status;
    }

    public void setStatus(AppointmentStatus status) {
        this.status = status;
    }

    public AppointmentScheduleInstance getScheduleInstance() {
        return scheduleInstance;
    }

    public void setScheduleInstance(AppointmentScheduleInstance scheduleInstance) {
        this.scheduleInstance = scheduleInstance;
    }

    public Bill getAppointmentCancelBill() {
        return appointmentCancelBill;
    }

    public void setAppointmentCancelBill(Bill appointmentCancelBill) {
        this.appointmentCancelBill = appointmentCancelBill;
    }
}
