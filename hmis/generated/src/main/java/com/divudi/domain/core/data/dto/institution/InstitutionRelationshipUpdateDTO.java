package com.divudi.domain.core.data.dto.institution;

import java.io.Serializable;

public class InstitutionRelationshipUpdateDTO implements Serializable {

    public InstitutionRelationshipUpdateDTO() {
    }

    public InstitutionRelationshipUpdateDTO(Long institutionId, Long parentInstitutionId) {
        this.institutionId = institutionId;
        this.parentInstitutionId = parentInstitutionId;
    }

    private static final long serialVersionUID = 1L;

    private Long institutionId;

    private Long parentInstitutionId;

    public boolean isValid() {
        return institutionId != null;
    }

    public Long getInstitutionId() {
        return institutionId;
    }

    public void setInstitutionId(Long institutionId) {
        this.institutionId = institutionId;
    }

    public Long getParentInstitutionId() {
        return parentInstitutionId;
    }

    public void setParentInstitutionId(Long parentInstitutionId) {
        this.parentInstitutionId = parentInstitutionId;
    }

    @Override
    public String toString() {
        return "InstitutionRelationshipUpdateDTO{" +
                "institutionId=" + institutionId +
                ", parentInstitutionId=" + parentInstitutionId +
                '}';
    }
}
