package com.divudi.adapters.out.legacy.bean.lab;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.core.entity.Bill;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Named;
import java.io.Serializable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class LabBillEditController implements Serializable {

    public LabBillEditController() {
    }

    Bill bill;

    @Autowired
    @Lazy
    BillFacade billFacade;

    public void updateBill() {
        if (bill == null) {
            JsfUtil.addErrorMessage("Select a bill");
            return;
        }
        getBillFacade().edit(bill);
        JsfUtil.addErrorMessage("Updates");
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }
}
