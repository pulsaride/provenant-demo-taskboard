package com.divudi.core.entity.pharmacy;

import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;

import java.io.Serializable;

@Entity
public class Amp extends PharmaceuticalItem implements Serializable {

    @ManyToOne
    private Vmp vmp;

    @ManyToOne
    private Atm atm;

    @Override
    public Vmp getVmp() {
        return vmp;
    }

    // TODO(annotation: Override)
    public void setVmp(Vmp vmp) {
        this.vmp = vmp;
    }

    public Atm getAtm() {
        return atm;
    }

    public void setAtm(Atm atm) {
        this.atm = atm;
    }
}
