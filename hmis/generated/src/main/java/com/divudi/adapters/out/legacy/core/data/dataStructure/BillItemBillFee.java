package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import java.util.List;

public class BillItemBillFee {

    private BillItem billItem;

    private List<BillFee> billFees;

    public BillItem getBillItem() {
        return billItem;
    }

    public void setBillItem(BillItem billItem) {
        this.billItem = billItem;
    }

    public List<BillFee> getBillFees() {
        return billFees;
    }

    public void setBillFees(List<BillFee> billFees) {
        this.billFees = billFees;
    }
}
