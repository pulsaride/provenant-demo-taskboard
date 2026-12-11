package com.divudi.core.entity.pharmacy;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

import com.divudi.core.entity.Category;
import com.divudi.core.entity.Item;
import jakarta.persistence.GenerationType;
import java.io.Serializable;

@Entity
public class VirtualProductIngredient implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    Vtm vtm;

    @ManyToOne
    Vmp vmp;

    @ManyToOne
    MeasurementUnit strengthUnit;

    double strength;

    private boolean retired;

    @ManyToOne
    Category pharmaceuticalItemCategory;

    @ManyToOne
    Item ingredientSubstance;

    @ManyToOne
    Item basisOfStrengthSubstance;

    int basisOfPharmaceuticalStrength;

    public Category getPharmaceuticalItemCategory() {
        return pharmaceuticalItemCategory;
    }

    public void setPharmaceuticalItemCategory(Category pharmaceuticalItemCategory) {
        this.pharmaceuticalItemCategory = pharmaceuticalItemCategory;
    }

    public boolean isRetired() {
        return retired;
    }

    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    public Vtm getVtm() {
        return vtm;
    }

    public void setVtm(Vtm vtm) {
        this.vtm = vtm;
    }

    public Vmp getVmp() {
        return vmp;
    }

    public void setVmp(Vmp vmp) {
        this.vmp = vmp;
    }

    public MeasurementUnit getStrengthUnit() {
        return strengthUnit;
    }

    public void setStrengthUnit(MeasurementUnit strengthUnit) {
        this.strengthUnit = strengthUnit;
    }

    public double getStrength() {
        return strength;
    }

    public void setStrength(double strength) {
        this.strength = strength;
    }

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
        if (!(object instanceof VirtualProductIngredient)) {
            return false;
        }
        VirtualProductIngredient other = (VirtualProductIngredient) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.pharmacy.VtmsVmps[ id=" + id) + " ]";
    }
}
