package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.domain.core.data.BillType; import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill; import com.divudi.core.entity.RefundBill;

import com.divudi.adapters.out.legacy.bean.cashTransaction.FinancialTransactionController;
import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.CashTransactionBean;
import com.divudi.adapters.out.legacy.service.PaymentService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class InwardRefundController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    PaymentService paymentService;

    @Inject
    private SessionController sessionController;

    @Inject
    private FinancialTransactionController financialTransactionController;

    @Inject
    private AdmissionController admissionController;

    @Inject
    private BhtSummeryController bhtSummeryController;

    private double paidAmount;

    double netTotal;

    private Bill current;

    private PaymentMethodData paymentMethodData;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    private boolean printPreview;

    @Inject
    private InwardBeanController inwardBean;

    private List<Bill> eligiblePaymentBills;

    private Bill originalBillToRefund;

    private Map<Long, Double> remainingRefundableAmountCache;

    @Inject
    private PaymentSchemeController paymentSchemeController;

    @Autowired
    @Lazy
    private CashTransactionBean cashTransactionBean;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.inward.InwardPaymentService inwardPaymentService;

    @Inject
    private BillBeanController billBean;

    public void makeNull() {
        current = null;
        paidAmount = 0.0;
        printPreview = false;
        eligiblePaymentBills = null;
        originalBillToRefund = null;
        remainingRefundableAmountCache = null;
    }

    // TODO(body: retention_calls_stubbed_member:addStartShiftFirstMessageForRedirect)
    public String navigateToInwardDepositRefund() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToInwardDepositRefund — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:loadEligiblePaymentBills)
    public String navigateToRefundFromPaymentBill(Bill originPaymentBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToRefundFromPaymentBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:loadEligiblePaymentBills)
    public String navigateToRefundFromDepositBill(Bill originDepositBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToRefundFromDepositBill — see lower::lir's module docs");
    }

    public PaymentMethod[] getPaymentMethods() {
        return PaymentMethod.values();
    }

    public String navigateToInpationDashbord() {
        if ((getCurrent() == null) || (getCurrent().getPatientEncounter() == null)) {
            JsfUtil.addErrorMessage("No Admission Selected");
            return "";
        }
        return admissionController.navigateToInpatientDashboard(getCurrent().getPatientEncounter());
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean errorCheck() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for errorCheck — see lower::lir's module docs");
    }

    // TODO(body: ejb_exception_inspection_not_carried)
    public synchronized void pay() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pay — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void prepareBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareBill — see lower::lir's module docs");
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public Bill getCurrent() {
        if (current == null) {
            current = new RefundBill();
            current.setBillType(BillType.InwardPaymentBill);
        }
        return current;
    }

    public void setCurrent(RefundBill current) {
        this.current = current;
    }

    public double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(double netTotal) {
        this.netTotal = netTotal;
    }

    public void calculatePaidAmount() {
        HashMap map = new HashMap();
        String sql = "SELECT sum(bb.netTotal) FROM Bill bb where bb.retired=false " + " and bb.billType=:bType and bb.patientEncounter=:pe";
        map.put("bType", BillType.InwardPaymentBill);
        map.put("pe", getCurrent().getPatientEncounter());
        paidAmount = getBillFacade().findDoubleByJpql(sql, map);
    }

    // TODO(body: retention_calls_stubbed_member:loadEligiblePaymentBills)
    public void selectBhtListener() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectBhtListener — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void loadEligiblePaymentBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadEligiblePaymentBills — see lower::lir's module docs");
    }

    public double getRemainingRefundableAmount(Bill originalBill) {
        if (originalBill == null) {
            return 0.0;
        }
        if ((remainingRefundableAmountCache != null) && (originalBill.getId() != null)) {
            Double cached = remainingRefundableAmountCache.get(originalBill.getId());
            if (cached != null) {
                return cached;
            }
        }
        return computeRemainingRefundableAmount(originalBill);
    }

    private double computeRemainingRefundableAmount(Bill originalBill) {
        double remaining = calculateFreshRemainingRefundableAmount(originalBill);
        if (((remainingRefundableAmountCache != null) && (originalBill != null)) && (originalBill.getId() != null)) {
            remainingRefundableAmountCache.put(originalBill.getId(), remaining);
        }
        return remaining;
    }

    public double calculateFreshRemainingRefundableAmount(Bill originalBill) {
        if ((originalBill == null) || (originalBill.getId() == null)) {
            return 0.0;
        }
        String sql = "select sum(b.netTotal) from Bill b where b.referenceBill=:orig and b.retired=false and b.cancelled=false";
        Map<String, Object> hm = new HashMap<>();
        hm.put("orig", originalBill);
        double refundedSoFar = getBillFacade().findDoubleByJpql(sql, hm, true);
        return originalBill.getNetTotal() + refundedSoFar;
    }

    public void selectBillToRefundListener() {
        if (getOriginalBillToRefund() == null) {
            JsfUtil.addErrorMessage("Select a Payment Bill to Refund");
            return;
        }
        getCurrent().setTotal(getRemainingRefundableAmount(getOriginalBillToRefund()));
    }

    public void clearSelectedBillToRefund() {
        originalBillToRefund = null;
        getCurrent().setTotal(0);
    }

    public List<Bill> getEligiblePaymentBills() {
        if (eligiblePaymentBills == null) {
            eligiblePaymentBills = new ArrayList<>();
        }
        return eligiblePaymentBills;
    }

    public void setEligiblePaymentBills(List<Bill> eligiblePaymentBills) {
        this.eligiblePaymentBills = eligiblePaymentBills;
    }

    public Bill getOriginalBillToRefund() {
        return originalBillToRefund;
    }

    public void setOriginalBillToRefund(Bill originalBillToRefund) {
        this.originalBillToRefund = originalBillToRefund;
    }

    // TODO(body: retention_unresolved_type_name)
    public String getFeatureLabel(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFeatureLabel — see lower::lir's module docs");
    }

    public void calculteFinalBillMax() {
        String sql = ((((("Select b From BilledBill b where" + " b.retired=false ") + " and b.cancelled=false ") + " and b.billType=:btp ") + " and b.confirmedFinalBill=true ") + " and b.patientEncounter=:pe") + " order by b.id desc";
        HashMap hm = new HashMap();
        hm.put("btp", BillType.InwardFinalBill);
        hm.put("pe", getCurrent().getPatientEncounter());
        Bill b = getBillFacade().findFirstByJpql(sql, hm);
        if (b == null) {
            paidAmount = 0;
            netTotal = 0;
            return;
        }
        paidAmount = b.getNetTotal() - b.getPaidAmount();
        netTotal = b.getNetTotal();
    }

    public double getPaidAmount() {
        return paidAmount;
    }

    public void setPaidAmount(double paidAmount) {
        this.paidAmount = paidAmount;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public PaymentMethodData getPaymentMethodData() {
        if (paymentMethodData == null) {
            paymentMethodData = new PaymentMethodData();
        }
        return paymentMethodData;
    }

    public void setPaymentMethodData(PaymentMethodData paymentMethodData) {
        this.paymentMethodData = paymentMethodData;
    }

    public PaymentSchemeController getPaymentSchemeController() {
        return paymentSchemeController;
    }

    public void setPaymentSchemeController(PaymentSchemeController paymentSchemeController) {
        this.paymentSchemeController = paymentSchemeController;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public InwardBeanController getInwardBean() {
        return inwardBean;
    }

    public void setInwardBean(InwardBeanController inwardBean) {
        this.inwardBean = inwardBean;
    }

    public CashTransactionBean getCashTransactionBean() {
        return cashTransactionBean;
    }

    public void setCashTransactionBean(CashTransactionBean cashTransactionBean) {
        this.cashTransactionBean = cashTransactionBean;
    }
}
