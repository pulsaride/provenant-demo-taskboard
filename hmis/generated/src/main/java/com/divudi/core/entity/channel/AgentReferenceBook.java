package com.divudi.core.entity.channel;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.domain.core.data.channel.ReferenceBookEnum;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import jakarta.persistence.EnumType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.Date;

// TODO(field: json_binding_api_type_not_emitted: JSONB: Jsonb)
@Entity
public class AgentReferenceBook implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double startingReferenceNumber = 0.0;

    private double endingReferenceNumber = 0.0;

    private double bookNumber = 0.0;

    private String strbookNumber;

    private boolean deactivate = false;

    private boolean fullyUtilized = false;

    @ManyToOne
    private Institution institution;

    @ManyToOne
    private WebUser creater;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date createdAt;

    @ManyToOne
    private WebUser editor;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date editedAt;

    @ManyToOne
    private WebUser checkedBy;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date checkeAt;

    private boolean retired;

    @ManyToOne
    private WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date retiredAt;

    private String retireComments;

    @Enumerated(value = EnumType.STRING)
    ReferenceBookEnum referenceBookEnum;

    private boolean active = true;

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
        if (!(object instanceof AgentReferenceBook)) {
            return false;
        }
        AgentReferenceBook other = (AgentReferenceBook) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return "{"
                + "\"Book ID\":" + getId()
                + ", \"Book Number\":\"" + getStrbookNumber() + "\""
                + ", \"Institution Name\":"  + "\"" + (getInstitution() != null ? getInstitution().getName() + "\"" : "\"Missing Institution\"")
                + ", \"Starting Ref.Number\":" + getStartingReferenceNumber()
                + ", \"Ending Ref. Number\":" + getEndingReferenceNumber()
                + ", \"Book Status\":" + (getActive() == true ? "\"Active\"" : "\"Deactivate\"")
                + "}";
    }

    public double getStartingReferenceNumber() {
        return startingReferenceNumber;
    }

    public void setStartingReferenceNumber(double startingReferenceNumber) {
        this.startingReferenceNumber = startingReferenceNumber;
    }

    public double getEndingReferenceNumber() {
        return endingReferenceNumber;
    }

    public void setEndingReferenceNumber(double endingReferenceNumber) {
        this.endingReferenceNumber = endingReferenceNumber;
    }

    public double getBookNumber() {
        return bookNumber;
    }

    public void setBookNumber(double bookNumber) {
        this.bookNumber = bookNumber;
    }

    public boolean isDeactivate() {
        return deactivate;
    }

    public void setDeactivate(boolean diasctivate) {
        this.deactivate = diasctivate;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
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

    public WebUser getEditor() {
        return editor;
    }

    public void setEditor(WebUser editor) {
        this.editor = editor;
    }

    public Date getEditedAt() {
        return editedAt;
    }

    public void setEditedAt(Date editedAt) {
        this.editedAt = editedAt;
    }

    public WebUser getCheckedBy() {
        return checkedBy;
    }

    public void setCheckedBy(WebUser checkedBy) {
        this.checkedBy = checkedBy;
    }

    public Date getCheckeAt() {
        return checkeAt;
    }

    public void setCheckeAt(Date checkeAt) {
        this.checkeAt = checkeAt;
    }

    public ReferenceBookEnum getReferenceBookEnum() {
        return referenceBookEnum;
    }

    public void setReferenceBookEnum(ReferenceBookEnum referenceBookEnum) {
        this.referenceBookEnum = referenceBookEnum;
    }

    public String getStrbookNumber() {
        return strbookNumber;
    }

    public void setStrbookNumber(String StrbookNumber) {
        this.strbookNumber = StrbookNumber;
    }

    public boolean isFullyUtilized() {
        return fullyUtilized;
    }

    public void setFullyUtilized(boolean fullyUtilized) {
        this.fullyUtilized = fullyUtilized;
    }

    public boolean getActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}
