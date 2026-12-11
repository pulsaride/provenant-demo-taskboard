package com.divudi.core.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;

import java.io.Serializable;
import java.util.List;

@Entity
public class Packege extends Item implements Serializable {

    @OneToMany(mappedBy = "packege")
    private List<PackageFee> packageFees;

    public List<PackageFee> getPackageFees() {
        return packageFees;
    }

    public void setPackageFees(List<PackageFee> packageFees) {
        this.packageFees = packageFees;
    }
}
