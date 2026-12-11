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

import com.divudi.domain.core.data.inward.AdmissionTypeEnum;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import jakarta.persistence.EnumType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Date;

@Entity
public class AdmissionNumber implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long lastAdmissionNumber;

    @ManyToOne
    private AdmissionType admissionType;

    @Enumerated(value = EnumType.STRING)
    private AdmissionTypeEnum admissionTypeEnum;

    @ManyToOne
    private Institution institution;

    private Integer counterYear;

    boolean retired;

    @ManyToOne
    WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date retiredAt;

    private String retireComments;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getLastAdmissionNumber() {
        return lastAdmissionNumber;
    }

    public void setLastAdmissionNumber(Long lastAdmissionNumber) {
        this.lastAdmissionNumber = lastAdmissionNumber;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public AdmissionTypeEnum getAdmissionTypeEnum() {
        return admissionTypeEnum;
    }

    public void setAdmissionTypeEnum(AdmissionTypeEnum admissionTypeEnum) {
        this.admissionTypeEnum = admissionTypeEnum;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Integer getCounterYear() {
        return counterYear;
    }

    public void setCounterYear(Integer counterYear) {
        this.counterYear = counterYear;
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

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (id != null ? id.hashCode() : 0);
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        if (!(object instanceof AdmissionNumber)) {
            return false;
        }
        AdmissionNumber other = (AdmissionNumber) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.inward.AdmissionNumber[ id=" + id) + " ]";
    }
}
