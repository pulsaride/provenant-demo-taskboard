package com.divudi.adapters.out.legacy.ejb;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.entity.Bill;
import java.util.ArrayList;
import java.util.List;

// TODO(ejb_adapter: ejb_stateless_instance_state)
public class EjbApplication {

    List<Bill> billsToCancel;

    public List<Bill> getBillsToCancel() {
        if (billsToCancel == null) {
            billsToCancel = new ArrayList<>();
        }
        return billsToCancel;
    }

    public List<Bill> getOpdBillsToCancel() {
        List<Bill> tmp=new ArrayList<>();

        for(Bill cb:getBillsToCancel()){
            if(cb.getBillType()== BillType.OpdBill){
                tmp.add(cb);
            }
        }

        return tmp;
    }

    public List<Bill> getLabBillsToCancel() {
        List<Bill> tmp=new ArrayList<>();

        for(Bill cb:getBillsToCancel()){
            if(cb.getBillType()== BillType.LabBill){
                tmp.add(cb);
            }
        }

        return tmp;
    }

    public void setBillsToCancel(List<Bill> billsToCancel) {
        this.billsToCancel = billsToCancel;
    }
}
