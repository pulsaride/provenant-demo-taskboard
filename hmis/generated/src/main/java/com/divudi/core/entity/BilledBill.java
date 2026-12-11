package com.divudi.core.entity;

import jakarta.persistence.Entity;

import com.divudi.domain.core.data.BillClassType;
import java.io.Serializable;

@Entity
public class BilledBill extends Bill implements Serializable {

    public BilledBill() {
        super();
        billClassType = BillClassType.BilledBill;
        qty = 1;
    }
}
