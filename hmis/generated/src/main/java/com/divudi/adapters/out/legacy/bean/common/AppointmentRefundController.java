package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.cashTransaction.FinancialTransactionController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.CashTransactionBean;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.PaymentService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class AppointmentRefundController implements Serializable {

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
    private BillService billService;

    @Autowired
    @Lazy
    private PaymentService paymentService;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private CashTransactionBean cashTransactionBean;

    @Inject
    private SessionController sessionController;

    @Inject
    private PaymentSchemeController paymentSchemeController;

    @Inject
    private BillBeanController billBean;

    @Inject
    private FinancialTransactionController financialTransactionController;

    @Inject
    private WebUserController webUserController;

    private Bill current;

    private Bill originalBillToRefund;

    private PaymentMethodData paymentMethodData;

    private boolean printPreview;

    public void makeNull() {
        current = null;
        originalBillToRefund = null;
        paymentMethodData = null;
        printPreview = false;
    }

    // TODO(body: retention_calls_stubbed_member:addStartShiftFirstMessageForRedirect)
    public String navigateToRefundFromAppointmentBill(Long appointmentBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToRefundFromAppointmentBill — see lower::lir's module docs");
    }

    public PaymentMethod[] getPaymentMethods() {
        return PaymentMethod.values();
    }

    private boolean errorCheck() {
        if (!webUserController.hasPrivilege("InwardBilling")) {
            JsfUtil.addErrorMessage("You are not authorized to refund this bill");
            return true;
        }

        if (getOriginalBillToRefund() == null) {
            JsfUtil.addErrorMessage("Select a Bill to Refund");
            return true;
        }

        if (getOriginalBillToRefund().isCancelled()) {
            JsfUtil.addErrorMessage("This bill has been cancelled and cannot be refunded.");
            return true;
        }

        if (getCurrent().getPaymentMethod() == null) {
            JsfUtil.addErrorMessage("Select Payment Method");
            return true;
        }

        if (getPaymentSchemeController().checkPaymentMethodError(getCurrent().getPaymentMethod(), paymentMethodData)) {
            return true;
        }

        if (getCurrent().getTotal() <= 0) {
            JsfUtil.addErrorMessage("Enter a valid refund amount");
            return true;
        }

        double remaining = computeRemainingRefundableAmount(getOriginalBillToRefund());

        if (Math.abs(remaining) < getCurrent().getTotal()) {
            double different = Math.abs(Math.abs(remaining) - Math.abs(getCurrent().getTotal()));

            if (different > 0.1) {
                JsfUtil.addErrorMessage("Check Refunding Amount");
                return true;
            }
        }

        return false;
    }

    // TODO(body: retention_calls_stubbed_member:createPayment)
    public void pay() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pay — see lower::lir's module docs");
    }

    private void saveBill() {
        billBean.setPaymentMethodData(getCurrent(), getCurrent().getPaymentMethod(), getPaymentMethodData());
        getCurrent().setBillType(BillType.InwardAppointmentBill);
        getCurrent().setBillDate(new Date());
        getCurrent().setBillTime(new Date());
        getCurrent().setInstitution(sessionController.getInstitution());
        getCurrent().setDepartment(sessionController.getDepartment());
        getCurrent().setReferenceBill(getOriginalBillToRefund());
        getCurrent().setPatient(getOriginalBillToRefund().getPatient());
        getCurrent().setBillTypeAtomic(BillTypeAtomic.INWARD_APPOINTMENT_BILL_REFUND);

        getCurrent().setDeptId(billNumberBean.departmentBillNumberGeneratorYearly(sessionController.getDepartment(), BillTypeAtomic.INWARD_APPOINTMENT_BILL_REFUND));
        getCurrent().setInsId(billNumberBean.institutionBillNumberGeneratorYearly(sessionController.getInstitution(), BillTypeAtomic.INWARD_APPOINTMENT_BILL_REFUND));

        double dbl = Math.abs(getCurrent().getTotal());

        getCurrent().setTotal(0 - dbl);
        getCurrent().setNetTotal(0 - dbl);
        getCurrent().setCreatedAt(new Date());
        getCurrent().setCreater(sessionController.getLoggedUser());

        if (getCurrent().getId() == null) {
            getBillFacade().create(getCurrent());
        } else {
            getBillFacade().edit(getCurrent());
        }
    }

    private void saveBillItem() {
        BillItem temBi = new BillItem();
        temBi.setBill(getCurrent());
        temBi.setGrossValue(0 - getCurrent().getTotal());
        temBi.setNetValue(0 - getCurrent().getTotal());
        temBi.setCreatedAt(new Date());
        temBi.setCreater(sessionController.getLoggedUser());

        if (temBi.getId() == null) {
            getBillItemFacade().create(temBi);
        }

        saveBillFee(temBi);
    }

    private void saveBillFee(BillItem bt) {
        BillFee bf = new BillFee();
        bf.setBill(getCurrent());
        bf.setBillItem(bt);
        bf.setCreatedAt(new Date());
        bf.setCreater(sessionController.getLoggedUser());
        bf.setFeeGrossValue(0 - getCurrent().getTotal());
        bf.setFeeValue(0 - getCurrent().getTotal());

        if (bf.getId() == null) {
            getBillFeeFacade().create(bf);
        }
    }

    private double computeRemainingRefundableAmount(Bill originalBill) {
        if (originalBill == null) {
            return 0.0;
        }
        String sql = "select sum(b.netTotal) from Bill b where b.referenceBill=:orig and b.retired=false";
        HashMap<String, Object> hm = new HashMap<>();
        hm.put("orig", originalBill);
        double refundedSoFar = getBillFacade().findDoubleByJpql(sql, hm);
        return originalBill.getNetTotal() + refundedSoFar;
    }

    public Bill getCurrent() {
        if (current == null) {
            current = new RefundBill();
            current.setBillType(BillType.InwardAppointmentBill);
        }
        return current;
    }

    public void setCurrent(Bill current) {
        this.current = current;
    }

    public Bill getOriginalBillToRefund() {
        return originalBillToRefund;
    }

    public void setOriginalBillToRefund(Bill originalBillToRefund) {
        this.originalBillToRefund = originalBillToRefund;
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

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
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

    public PaymentSchemeController getPaymentSchemeController() {
        return paymentSchemeController;
    }

    public void setPaymentSchemeController(PaymentSchemeController paymentSchemeController) {
        this.paymentSchemeController = paymentSchemeController;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    public CashTransactionBean getCashTransactionBean() {
        return cashTransactionBean;
    }

    public void setCashTransactionBean(CashTransactionBean cashTransactionBean) {
        this.cashTransactionBean = cashTransactionBean;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }
}
