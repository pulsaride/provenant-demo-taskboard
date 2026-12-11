package com.divudi.core.entity.process;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.core.entity.WebUser;
import jakarta.persistence.FetchType;
import jakarta.persistence.GenerationType;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Date;

@Entity
public class ProcessStepInstance implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(nullable = false)
    private ProcessInstance processInstance;

    @ManyToOne
    @JoinColumn(nullable = false)
    private ProcessStepDefinition processStepDefinition;

    private String status;

    @ManyToOne(fetch = FetchType.LAZY)
    private WebUser creator;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date createdAt;

    @Column(nullable = false)
    private boolean completed = false;

    @ManyToOne(fetch = FetchType.LAZY)
    private WebUser completedBy;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date completedAt;

    @Column(nullable = false)
    private boolean retired = false;

    @ManyToOne(fetch = FetchType.LAZY)
    private WebUser retirer;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date retiredAt;

    @ManyToOne(fetch = FetchType.LAZY)
    private ProcessStepInstance precedingStepInstance;

    @ManyToOne(fetch = FetchType.LAZY)
    private ProcessStepInstance nextStepInstance;

    @ManyToOne
    private ProcessStepActionDefinition processStepActionDefinition;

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
        if (!(object instanceof ProcessStepInstance)) {
            return false;
        }
        ProcessStepInstance other = (ProcessStepInstance) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.process.ProcessStepInstance[ id=" + id) + " ]";
    }

    public ProcessInstance getProcessInstance() {
        return processInstance;
    }

    public void setProcessInstance(ProcessInstance processInstance) {
        this.processInstance = processInstance;
    }

    public ProcessStepDefinition getProcessStepDefinition() {
        return processStepDefinition;
    }

    public void setProcessStepDefinition(ProcessStepDefinition processStepDefinition) {
        this.processStepDefinition = processStepDefinition;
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

    public ProcessStepInstance getPrecedingStepInstance() {
        return precedingStepInstance;
    }

    public void setPrecedingStepInstance(ProcessStepInstance precedingStepInstance) {
        this.precedingStepInstance = precedingStepInstance;
    }

    public ProcessStepInstance getNextStepInstance() {
        return nextStepInstance;
    }

    public void setNextStepInstance(ProcessStepInstance nextStepInstance) {
        this.nextStepInstance = nextStepInstance;
    }

    public ProcessStepActionDefinition getProcessStepActionDefinition() {
        return processStepActionDefinition;
    }

    public void setProcessStepActionDefinition(ProcessStepActionDefinition processStepActionDefinition) {
        this.processStepActionDefinition = processStepActionDefinition;
    }

    public String getStatus() {
        if ((status == null) || status.trim().equals("")) {
            status = "Pending";
        }
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
