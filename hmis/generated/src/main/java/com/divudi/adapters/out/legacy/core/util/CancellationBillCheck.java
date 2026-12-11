package com.divudi.adapters.out.legacy.core.util;

import com.divudi.domain.core.data.BillCategory;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.CancelledBill;

public final class CancellationBillCheck {

    private CancellationBillCheck() {
    }

    public static final String MESSAGE = "This is a cancellation bill and cannot be cancelled. To reverse it, create the charge again.";

    public static boolean isCancellationBill(Bill b) {
        if (b == null) {
            return false;
        }
        return b instanceof CancelledBill
                || (b.getBillTypeAtomic() != null
                && b.getBillTypeAtomic().getBillCategory() == BillCategory.CANCELLATION);
    }

    public static boolean refuse(Bill b) {
        if (isCancellationBill(b)) {
            JsfUtil.addErrorMessage(MESSAGE);
            return true;
        }
        return false;
    }
}
