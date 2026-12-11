package com.divudi.core.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.domain.core.data.PatientMergeStatus;
import com.divudi.domain.core.data.PatientMergeType;
import jakarta.persistence.CascadeType;
import jakarta.persistence.EnumType;
import jakarta.persistence.FetchType;
import jakarta.persistence.GenerationType;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import jakarta.persistence.Column;

@Entity
@Table(name = "patientmergerecord")
public class PatientMergeRecord implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date mergeDate;

    @ManyToOne
    private WebUser mergedBy;

    @ManyToOne
    private Patient primaryPatient;

    @ManyToOne
    private Patient secondaryPatient;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: PatientMergeRecord.primarySnapshotJson
    private String primarySnapshotJson;

    @Lob
    @Column(length = 2147483647) // lob_unbounded_length: PatientMergeRecord.secondarySnapshotJson
    private String secondarySnapshotJson;

    private String mergeReason;

    @Enumerated(value = EnumType.STRING)
    private PatientMergeType mergeType;

    @Enumerated(value = EnumType.STRING)
    private PatientMergeStatus status;

    @ManyToOne
    private WebUser reversedBy;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date reversedAt;

    @OneToMany(mappedBy = "mergeRecord", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<PatientMergeAffectedRecord> affectedRecords = new ArrayList<>();

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Date getMergeDate() {
        return mergeDate;
    }

    public void setMergeDate(Date mergeDate) {
        this.mergeDate = mergeDate;
    }

    public WebUser getMergedBy() {
        return mergedBy;
    }

    public void setMergedBy(WebUser mergedBy) {
        this.mergedBy = mergedBy;
    }

    public Patient getPrimaryPatient() {
        return primaryPatient;
    }

    public void setPrimaryPatient(Patient primaryPatient) {
        this.primaryPatient = primaryPatient;
    }

    public Patient getSecondaryPatient() {
        return secondaryPatient;
    }

    public void setSecondaryPatient(Patient secondaryPatient) {
        this.secondaryPatient = secondaryPatient;
    }

    public String getPrimarySnapshotJson() {
        return primarySnapshotJson;
    }

    public void setPrimarySnapshotJson(String primarySnapshotJson) {
        this.primarySnapshotJson = primarySnapshotJson;
    }

    public String getSecondarySnapshotJson() {
        return secondarySnapshotJson;
    }

    public void setSecondarySnapshotJson(String secondarySnapshotJson) {
        this.secondarySnapshotJson = secondarySnapshotJson;
    }

    public String getMergeReason() {
        return mergeReason;
    }

    public void setMergeReason(String mergeReason) {
        this.mergeReason = mergeReason;
    }

    public PatientMergeType getMergeType() {
        return mergeType;
    }

    public void setMergeType(PatientMergeType mergeType) {
        this.mergeType = mergeType;
    }

    public PatientMergeStatus getStatus() {
        return status;
    }

    public void setStatus(PatientMergeStatus status) {
        this.status = status;
    }

    public WebUser getReversedBy() {
        return reversedBy;
    }

    public void setReversedBy(WebUser reversedBy) {
        this.reversedBy = reversedBy;
    }

    public Date getReversedAt() {
        return reversedAt;
    }

    public void setReversedAt(Date reversedAt) {
        this.reversedAt = reversedAt;
    }

    public List<PatientMergeAffectedRecord> getAffectedRecords() {
        return affectedRecords;
    }

    public void setAffectedRecords(List<PatientMergeAffectedRecord> affectedRecords) {
        this.affectedRecords = affectedRecords;
    }
}
