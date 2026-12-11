package com.divudi.domain.core.data.dto.department;

import java.io.Serializable;

public class DepartmentPreferenceDTO implements Serializable {

    public DepartmentPreferenceDTO() {
    }

    private static final long serialVersionUID = 1L;

    private Long id;

    private Long departmentId;

    private String departmentName;

    private Boolean preferenceExists;

    private String opdItemListingStrategy;

    private String ccItemListingStrategy;

    private String inwardItemListingStrategy;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(Long departmentId) {
        this.departmentId = departmentId;
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }

    public Boolean getPreferenceExists() {
        return preferenceExists;
    }

    public void setPreferenceExists(Boolean preferenceExists) {
        this.preferenceExists = preferenceExists;
    }

    public String getOpdItemListingStrategy() {
        return opdItemListingStrategy;
    }

    public void setOpdItemListingStrategy(String opdItemListingStrategy) {
        this.opdItemListingStrategy = opdItemListingStrategy;
    }

    public String getCcItemListingStrategy() {
        return ccItemListingStrategy;
    }

    public void setCcItemListingStrategy(String ccItemListingStrategy) {
        this.ccItemListingStrategy = ccItemListingStrategy;
    }

    public String getInwardItemListingStrategy() {
        return inwardItemListingStrategy;
    }

    public void setInwardItemListingStrategy(String inwardItemListingStrategy) {
        this.inwardItemListingStrategy = inwardItemListingStrategy;
    }
}
