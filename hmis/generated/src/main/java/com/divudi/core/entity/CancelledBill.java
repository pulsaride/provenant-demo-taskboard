package com.divudi.core.entity;

import jakarta.persistence.Entity;

import com.divudi.domain.core.data.BillClassType;
import java.io.Serializable;

@Entity
public class CancelledBill extends Bill implements Serializable {

    public CancelledBill() {
        super();
        billClassType = BillClassType.CancelledBill;
        qty = 0 - 1;
    }
}
