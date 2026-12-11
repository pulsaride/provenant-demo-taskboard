package com.divudi.domain.core.data.dto.pharmaceutical;

import java.io.Serializable;

public class VmpRequestDTO extends PharmaceuticalItemBaseRequestDTO implements Serializable {

    public VmpRequestDTO() {
    }

    private static final long serialVersionUID = 1L;

    private Long vtmId;

    private Long dosageFormId;

    private Long issueUnitId;

    private Long strengthUnitId;

    public Long getVtmId() {
        return vtmId;
    }

    public void setVtmId(Long vtmId) {
        this.vtmId = vtmId;
    }

    public Long getDosageFormId() {
        return dosageFormId;
    }

    public void setDosageFormId(Long dosageFormId) {
        this.dosageFormId = dosageFormId;
    }

    public Long getIssueUnitId() {
        return issueUnitId;
    }

    public void setIssueUnitId(Long issueUnitId) {
        this.issueUnitId = issueUnitId;
    }

    public Long getStrengthUnitId() {
        return strengthUnitId;
    }

    public void setStrengthUnitId(Long strengthUnitId) {
        this.strengthUnitId = strengthUnitId;
    }
}
