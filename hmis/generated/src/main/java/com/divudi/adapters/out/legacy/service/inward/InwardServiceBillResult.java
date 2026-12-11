package com.divudi.adapters.out.legacy.service.inward;

import com.divudi.core.entity.Bill;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

public class InwardServiceBillResult implements Serializable {

    private static final long serialVersionUID = 1L;

    private List<Bill> bills = new ArrayList<>();

    private Bill batchBill;

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public Bill getBatchBill() {
        return batchBill;
    }

    public void setBatchBill(Bill batchBill) {
        this.batchBill = batchBill;
    }
}
