package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.BillItem;
import java.util.List;

public class InwardBillItem {

    private InwardChargeType inwardChargeType;

    private List<BillItem> billItems;

    public InwardChargeType getInwardChargeType() {
        return inwardChargeType;
    }

    public void setInwardChargeType(InwardChargeType inwardChargeType) {
        this.inwardChargeType = inwardChargeType;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }
}
