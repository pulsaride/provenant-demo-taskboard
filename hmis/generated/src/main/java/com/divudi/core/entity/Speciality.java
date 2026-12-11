package com.divudi.core.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;

import com.divudi.core.data.inward.InwardChargeType;
import jakarta.persistence.EnumType;
import java.io.Serializable;

@Entity
public class Speciality extends Category implements Serializable {

    @Enumerated(value = EnumType.STRING)
    private InwardChargeType defaultProfessionalFeeCategory;

    public InwardChargeType getDefaultProfessionalFeeCategory() {
        return defaultProfessionalFeeCategory;
    }

    public void setDefaultProfessionalFeeCategory(InwardChargeType defaultProfessionalFeeCategory) {
        this.defaultProfessionalFeeCategory = defaultProfessionalFeeCategory;
    }
}
