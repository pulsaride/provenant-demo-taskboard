package com.divudi.domain.core.data.dto.clinical;

import java.io.Serializable;

public class MeasurementUnitDTO implements Serializable {

    public MeasurementUnitDTO() {
    }

    public MeasurementUnitDTO(Long id, String name, String code, String description, String unitType, boolean retired) {
        this.id = id;
        this.name = name;
        this.code = code;
        this.description = description;
        this.unitType = unitType;
        this.retired = retired;
    }

    private static final long serialVersionUID = 1L;

    private Long id;

    private String name;

    private String code;

    private String description;

    private String unitType;

    private boolean retired;

    private String createdAt;

    private String createdBy;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getUnitType() {
        return unitType;
    }

    public void setUnitType(String unitType) {
        this.unitType = unitType;
    }

    public boolean isRetired() {
        return retired;
    }

    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    public String getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(String createdAt) {
        this.createdAt = createdAt;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }

    @Override
    public String toString() {
        return "MeasurementUnitDTO{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", code='" + code + '\'' +
                ", description='" + description + '\'' +
                ", unitType='" + unitType + '\'' +
                ", retired=" + retired +
                '}';
    }
}
