package com.divudi.domain.core.data.dto.batch;

import java.io.Serializable;

public class AmpSearchCreateRequestDTO implements Serializable {

    public AmpSearchCreateRequestDTO() {
    }

    public AmpSearchCreateRequestDTO(String name, String genericName, Long categoryId, Long dosageFormId) {
        this.name = name;
        this.genericName = genericName;
        this.categoryId = categoryId;
        this.dosageFormId = dosageFormId;
    }

    private String name;

    private String genericName;

    private Long categoryId;

    private Long dosageFormId;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getGenericName() {
        return genericName;
    }

    public void setGenericName(String genericName) {
        this.genericName = genericName;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public Long getDosageFormId() {
        return dosageFormId;
    }

    public void setDosageFormId(Long dosageFormId) {
        this.dosageFormId = dosageFormId;
    }
}
