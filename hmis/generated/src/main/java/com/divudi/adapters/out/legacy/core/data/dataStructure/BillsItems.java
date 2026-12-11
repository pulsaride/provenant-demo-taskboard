package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import java.util.List;

public class BillsItems {

    private Bill bill;

    private List<BillItem> billItems;

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }
}
