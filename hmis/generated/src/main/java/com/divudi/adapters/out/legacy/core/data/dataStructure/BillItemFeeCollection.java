package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillComponent;
import java.util.List;

public class BillItemFeeCollection {

    private Bill bill;

    private List<BillItemBillFee> billItemBillFee;

    private List<BillComponent> billComponents;

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public List<BillItemBillFee> getBillItemBillFee() {
        return billItemBillFee;
    }

    public void setBillItemBillFee(List<BillItemBillFee> billItemBillFee) {
        this.billItemBillFee = billItemBillFee;
    }

    public List<BillComponent> getBillComponents() {
        return billComponents;
    }

    public void setBillComponents(List<BillComponent> billComponents) {
        this.billComponents = billComponents;
    }
}
