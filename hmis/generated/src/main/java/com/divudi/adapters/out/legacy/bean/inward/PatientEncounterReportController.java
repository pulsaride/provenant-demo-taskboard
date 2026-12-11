package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.BillType;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named(value = "patientEncounterReportController")
@SessionScope
public class PatientEncounterReportController implements Serializable {

    public PatientEncounterReportController() {
    }

    List<BillItem> billItem;

    PatientEncounter current;

    @Autowired
    @Lazy
    BillItemFacade billItemFacade;

    public void selectAllBillItems() {
        String sql;
        Map m = new HashMap();
        sql = "select b from BillItem b where b.bill.patientEncounter=:pNo and b.bill.billType=:bt and b.retired=false";
        m.put("pNo", current);
        m.put("bt", BillType.PharmacyBhtPre);
        billItem = getBillItemFacade().findByJpql(sql, m);
    }

    public List<BillItem> getBillItem() {
        return billItem;
    }

    public void setBillItem(List<BillItem> billItem) {
        this.billItem = billItem;
    }

    public PatientEncounter getCurrent() {
        return current;
    }

    public void setCurrent(PatientEncounter current) {
        this.current = current;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }
}
