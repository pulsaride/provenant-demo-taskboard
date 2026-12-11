package com.divudi.adapters.out.legacy.core.data;

import com.divudi.core.entity.BillFee;
import java.util.List;

public class BillFeeBundleEntry {

    private BillFee selectedBillFee;

    private List<BillFee> availableBillFees;

    public BillFee getSelectedBillFee() {
        return selectedBillFee;
    }

    public void setSelectedBillFee(BillFee selectedBillFee) {
        this.selectedBillFee = selectedBillFee;
    }

    public List<BillFee> getAvailableBillFees() {
        return availableBillFees;
    }

    public void setAvailableBillFees(List<BillFee> availableBillFees) {
        this.availableBillFees = availableBillFees;
    }
}
