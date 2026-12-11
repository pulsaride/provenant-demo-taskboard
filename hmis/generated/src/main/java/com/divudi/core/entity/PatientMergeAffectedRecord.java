package com.divudi.core.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import jakarta.persistence.GenerationType;
import java.io.Serializable;

@Entity
@Table(name = "patientmergeaffectedrecord")
public class PatientMergeAffectedRecord implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private PatientMergeRecord mergeRecord;

    private String entityClass;

    private Long entityId;

    private Long oldPatientId;

    private Long newPatientId;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public PatientMergeRecord getMergeRecord() {
        return mergeRecord;
    }

    public void setMergeRecord(PatientMergeRecord mergeRecord) {
        this.mergeRecord = mergeRecord;
    }

    public String getEntityClass() {
        return entityClass;
    }

    public void setEntityClass(String entityClass) {
        this.entityClass = entityClass;
    }

    public Long getEntityId() {
        return entityId;
    }

    public void setEntityId(Long entityId) {
        this.entityId = entityId;
    }

    public Long getOldPatientId() {
        return oldPatientId;
    }

    public void setOldPatientId(Long oldPatientId) {
        this.oldPatientId = oldPatientId;
    }

    public Long getNewPatientId() {
        return newPatientId;
    }

    public void setNewPatientId(Long newPatientId) {
        this.newPatientId = newPatientId;
    }
}
