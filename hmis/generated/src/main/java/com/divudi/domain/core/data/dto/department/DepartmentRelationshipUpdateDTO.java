package com.divudi.domain.core.data.dto.department;

import java.io.Serializable;

public class DepartmentRelationshipUpdateDTO implements Serializable {

    public DepartmentRelationshipUpdateDTO() {
    }

    public DepartmentRelationshipUpdateDTO(Long departmentId, Long institutionId, Long siteId, Long superDepartmentId) {
        this.departmentId = departmentId;
        this.institutionId = institutionId;
        this.siteId = siteId;
        this.superDepartmentId = superDepartmentId;
    }

    private static final long serialVersionUID = 1L;

    private Long departmentId;

    private Long institutionId;

    private Long siteId;

    private Long superDepartmentId;

    public boolean isValid() {
        return departmentId != null;
    }

    public Long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(Long departmentId) {
        this.departmentId = departmentId;
    }

    public Long getInstitutionId() {
        return institutionId;
    }

    public void setInstitutionId(Long institutionId) {
        this.institutionId = institutionId;
    }

    public Long getSiteId() {
        return siteId;
    }

    public void setSiteId(Long siteId) {
        this.siteId = siteId;
    }

    public Long getSuperDepartmentId() {
        return superDepartmentId;
    }

    public void setSuperDepartmentId(Long superDepartmentId) {
        this.superDepartmentId = superDepartmentId;
    }

    @Override
    public String toString() {
        return "DepartmentRelationshipUpdateDTO{" +
                "departmentId=" + departmentId +
                ", institutionId=" + institutionId +
                ", siteId=" + siteId +
                ", superDepartmentId=" + superDepartmentId +
                '}';
    }
}
