package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.BillBeanController;
import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class ServiceFeeEdit implements Serializable {

    public ServiceFeeEdit() {
    }

    private BillItem billItem;

    private List<BillFee> billFees;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.AuditService auditService;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Inject
    private InwardBeanController inwardBean;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Inject
    private SessionController sessionController;

    double billNetTotal;

    double billItemNetTotal;

    @Inject
    BillBeanController billBean;

    @Inject
    PriceMatrixController priceMatrixController;
    // TODO(methods_dropped_legacy_signature: updateFee)

    public double getBillNetTotal() {
        return billNetTotal;
    }

    public void setBillNetTotal(double billNetTotal) {
        this.billNetTotal = billNetTotal;
    }

    public double getBillItemNetTotal() {
        return billItemNetTotal;
    }

    public void setBillItemNetTotal(double billItemNetTotal) {
        this.billItemNetTotal = billItemNetTotal;
    }

    public InwardBeanController getInwardBean() {
        return inwardBean;
    }

    public void setInwardBean(InwardBeanController inwardBean) {
        this.inwardBean = inwardBean;
    }

    private void calBillFees() {
        String sql = ("SELECT b FROM BillFee b " + " WHERE b.retired=false ") + " and b.billItem=:billItem ";
        HashMap hm = new HashMap();
        hm.put("billItem", billItem);
        billFees = getBillFeeFacade().findByJpql(sql, hm);
    }

    public PriceMatrixController getPriceMatrixController() {
        return priceMatrixController;
    }

    public void setPriceMatrixController(PriceMatrixController priceMatrixController) {
        this.priceMatrixController = priceMatrixController;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    // updateFee() not reproduced: its real signature needs org.primefaces.event.RowEditEvent — no equivalent in the target stack.

    private java.util.Map<String, Object> serviceFeeAuditMap(BillFee bf) {
        java.util.Map<String, Object> m = new java.util.LinkedHashMap<>();
        if (bf == null) {
            return m;
        }
        m.put("item", bf.getBillItem() != null && bf.getBillItem().getItem() != null
                ? bf.getBillItem().getItem().getName() : null);
        m.put("fee", bf.getFee() != null ? bf.getFee().getName() : null);
        m.put("feeValue", bf.getFeeValue());
        m.put("feeGrossValue", bf.getFeeGrossValue());
        m.put("staff", bf.getStaff() != null && bf.getStaff().getPerson() != null
                ? bf.getStaff().getPerson().getName() : null);
        return m;
    }

    public List<BillFee> getBillFees() {
        if (billFees == null) {
            billFees = new ArrayList<>();
        }
        return billFees;
    }

    public void setBillFees(List<BillFee> billFees) {
        this.billFees = billFees;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public BillItem getBillItem() {
        return billItem;
    }

    public void setBillItem(BillItem billItem) {
        this.billItem = billItem;

        billItemNetTotal = billItem.getNetValue();
        billNetTotal = billItem.getBill().getNetTotal();
        calBillFees();
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }
}
