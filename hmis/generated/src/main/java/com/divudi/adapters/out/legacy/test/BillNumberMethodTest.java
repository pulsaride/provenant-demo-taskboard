package com.divudi.adapters.out.legacy.test;

import com.divudi.core.entity.BillNumber;

public class BillNumberMethodTest {

    public void testBillNumberMethods() {
        BillNumber billNumber = new BillNumber();
        billNumber.setOpdAndInpatientServiceBills(true);
        boolean serviceResult = billNumber.isOpdAndInpatientServiceBills();
        billNumber.setOpdAndInpatientServiceBatchBills(true);
        boolean batchResult = billNumber.isOpdAndInpatientServiceBatchBills();
    }
}
