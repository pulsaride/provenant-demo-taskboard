package com.divudi.core.data.dto;

import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import java.util.Date;

public class PendingLabInvestigationDTO {

    public PendingLabInvestigationDTO(String investigationName, Date orderedAt, PatientInvestigationStatus status) {
        this.investigationName = investigationName;
        this.orderedAt = orderedAt;
        this.status = status;
    }

    private String investigationName;

    private Date orderedAt;

    private PatientInvestigationStatus status;

    public String getInvestigationName() {
        return investigationName;
    }

    public Date getOrderedAt() {
        return orderedAt;
    }

    public PatientInvestigationStatus getStatus() {
        return status;
    }

    public String getStatusLabel() {
        return status == null ? "" : status.getLabel();
    }
}
