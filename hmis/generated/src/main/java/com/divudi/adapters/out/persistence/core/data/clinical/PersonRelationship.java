package com.divudi.adapters.out.persistence.core.data.clinical;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.domain.core.data.hr.Relationship;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.WebUser;
import jakarta.persistence.EnumType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Date;

@Entity
public class PersonRelationship implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    Person aperson;

    @ManyToOne
    Person bperson;

    @Enumerated(value = EnumType.STRING)
    Relationship apToBpRelationship;

    int orderNo;

    @ManyToOne
    WebUser creater;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date createdAt;

    boolean retired;

    @ManyToOne
    WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date retiredAt;

    String retireComments;

    public int getOrderNo() {
        return orderNo;
    }

    public void setOrderNo(int orderNo) {
        this.orderNo = orderNo;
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

    public Person getAperson() {
        return aperson;
    }

    public void setAperson(Person aperson) {
        this.aperson = aperson;
    }

    public Person getBperson() {
        return bperson;
    }

    public void setBperson(Person bperson) {
        this.bperson = bperson;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Relationship getApToBpRelationship() {
        return apToBpRelationship;
    }

    public void setApToBpRelationship(Relationship apToBpRelationship) {
        this.apToBpRelationship = apToBpRelationship;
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
        if (!(object instanceof PersonRelationship)) {
            return false;
        }
        PersonRelationship other = (PersonRelationship) object;
        return (this.id != null || other.id == null) && (this.id == null || this.id.equals(other.id));
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.PersonRelationship[ id=" + id) + " ]";
    }
}
