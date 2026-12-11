package com.divudi.core.entity;

import jakarta.persistence.Entity;

import com.divudi.domain.core.data.BillClassType;
import java.io.Serializable;

@Entity
public class PreBill extends Bill implements Serializable {

    public PreBill() {
        super();
        billClassType = BillClassType.PreBill;
        qty = 1;
    }
}
