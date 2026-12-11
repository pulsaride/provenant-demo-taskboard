package com.divudi.core.entity;

import jakarta.persistence.Entity;

import com.divudi.domain.core.data.BillClassType;
import java.io.Serializable;

@Entity
public class RefundBill extends Bill implements Serializable {

    public RefundBill() {
        super();
        billClassType = BillClassType.RefundBill;
        qty = 0 - 1;
    }
}
