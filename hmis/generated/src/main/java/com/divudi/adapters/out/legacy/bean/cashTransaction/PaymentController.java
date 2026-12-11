package com.divudi.adapters.out.legacy.bean.cashTransaction;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.SessionController;

import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.hr.BankAccount;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillEjb;
import com.divudi.adapters.out.legacy.service.PaymentService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PaymentController implements Serializable {

    public PaymentController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Autowired
    @Lazy
    private PaymentFacade ejbFacade;

    @Autowired
    @Lazy
    PaymentService paymentService;

    @Autowired
    @Lazy
    BillEjb billEjb;

    private Payment current;

    private boolean printPreview;

    private List<Payment> items = null;

    private List<Payment> itemsSelected = null;

    private Date fromDate;

    private Date toDate;

    private Double total;

    private BankAccount bankAccount;

    private Bill bill;

    public String navigateToPayCheques() {
        items = null;
        current = null;
        printPreview = false;
        return "/payments/cheque/list_cheques?faces-redirect=true";
    }

    public String navigateToMarkChequesAsCleared() {
        items = null;
        current = null;
        printPreview = false;
        return "/payments/cheque/mark_cheque?faces-redirect=true";
    }

    public void relazieCheques() {
        printPreview = true;
    }

    public String settlePayCheques() {
        if (items == null) {
            JsfUtil.addErrorMessage("Select one or more cheques");
            return null;
        }
        if (items.isEmpty()) {
            JsfUtil.addErrorMessage("Select one or more cheques");
            return null;
        }
        if (total == null) {
            JsfUtil.addErrorMessage("Select one or more cheques");
            return null;
        }
        if (bankAccount == null) {
            JsfUtil.addErrorMessage("Select bank account");
            return null;
        }
        double absTotal = Math.abs(total);
        if (absTotal < 1) {
            JsfUtil.addErrorMessage("Select one or more cheques");
            return null;
        }
        total = 0.0;
        for (Payment p : items) {
            total += p.getPaidValue();
            if (p.isRealized()) {
                total = 0.0;
                JsfUtil.addErrorMessage("You have selected some already realized cheques.");
                return null;
            }
            if (p.getPaymentMethod() != PaymentMethod.Cheque) {
                total = 0.0;
                JsfUtil.addErrorMessage("Only CHeques are managed here.");
                return null;
            }
        }
        bill = new Bill() ;
        bill.setCreatedAt(new Date());
        bill.setCreater(sessionController.getLoggedUser());
        bill.setDepartment(sessionController.getDepartment());
        bill.setInstitution(sessionController.getInstitution());
        bill.setBillType(BillType.CHEQUE_PAID);
        bill.setBillTypeAtomic(BillTypeAtomic.CHEQUE_PAID);
        bill.setBillClassType(BillClassType.BilledBill);
        bill.setTotal(total);
        bill.setNetTotal(total);
        bill.setGrantTotal(total);
        bill.setBillDate(new Date());
        bill.setBankAccount(bankAccount);
        bill.setBank(bankAccount.getBank());
        billEjb.save(bill, sessionController.getLoggedUser());
        for (Payment p : items) {
            p.setChequePaid(true);
            p.setChequePaidAt(new Date());
            p.setChequePaidBill(bill);
            p.setChequePayer(sessionController.getLoggedUser());
            save(p);
        }
        printPreview = true;
        return "/payments/cheque/pay_cheques?faces-redirect=true";
    }

    public String navigateToPaySelectedCheques() {
        if (itemsSelected == null) {
            JsfUtil.addErrorMessage("Select one or more cheques");
            return null;
        }
        if (itemsSelected.isEmpty()) {
            JsfUtil.addErrorMessage("Select one or more cheques");
            return null;
        }
        total = 0.0;

        for (Payment p : itemsSelected) {
            total += p.getPaidValue();
            if (p.isRealized()) {
                total = 0.0;
                JsfUtil.addErrorMessage("You have selected some already realized cheques.");
                return null;
            }
            if (p.getPaymentMethod() != PaymentMethod.Cheque) {
                total = 0.0;
                JsfUtil.addErrorMessage("Only CHeques are managed here.");
                return null;
            }
        }
        items = itemsSelected;
        itemsSelected = null;
        printPreview = false;
        return "/payments/cheque/pay_cheques?faces-redirect=true";
    }

    public String navigateToMarkSelectedAsRealized() {
        if (itemsSelected == null) {
            JsfUtil.addErrorMessage("Select one or more cheques");
            return null;
        }
        if (itemsSelected.isEmpty()) {
            JsfUtil.addErrorMessage("Select one or more cheques");
            return null;
        }
        total = 0.0;
        for (Payment p : itemsSelected) {
            total += p.getPaidValue();
            if (p.isRealized()) {
                total = 0.0;
                JsfUtil.addErrorMessage("You have selected some already realized cheques.");
                return null;
            }
            if (p.getPaymentMethod() != PaymentMethod.Cheque) {
                total = 0.0;
                JsfUtil.addErrorMessage("Only CHeques are managed here.");
                return null;
            }
        }
        items = itemsSelected;
        itemsSelected = null;
        printPreview = false;
        return "/payments/cheque/realize_cheques?faces-redirect=true";
    }

    public void listChequesToPay() {
        String jpql = ((("select p from Payment p" + " where p.retired = :retired") + " and p.paymentMethod = :paymentMethod") + " and p.createdAt between :fromDate and :toDate") + " and p.chequePaid = false";
        Map<String, Object> params = new HashMap<>();
        params.put("retired", false);
        params.put("paymentMethod", PaymentMethod.Cheque);
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);
        items = getFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    public void listChequesToMarkAsRealized() {
        String jpql = ((("select p from Payment p" + " where p.retired = :retired") + " and p.paymentMethod = :paymentMethod") + " and p.createdAt between :fromDate and :toDate") + " and p.chequeRealized = false";
        Map<String, Object> params = new HashMap<>();
        params.put("retired", false);
        params.put("paymentMethod", PaymentMethod.Cheque);
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);
        items = getFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    public void listAllCheques() {
        String jpql = (("select p from Payment p" + " where p.retired = :retired") + " and p.createdAt between :fromDate and :toDate") + " and p.paymentMethod = :paymentMethod";
        Map<String, Object> params = new HashMap<>();
        params.put("retired", false);
        params.put("paymentMethod", PaymentMethod.Cheque);
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);
        items = getFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    public void listChequesRealized() {
        String jpql = ((("select p from Payment p" + " where p.retired = :retired") + " and p.createdAt between :fromDate and :toDate") + " and p.paymentMethod = :paymentMethod") + " and p.chequeRealized = true";
        Map<String, Object> params = new HashMap<>();
        params.put("retired", false);
        params.put("paymentMethod", PaymentMethod.Cheque);
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);
        items = getFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    public void save(Payment payment) {
        if (payment == null) {
            return;
        }
        if (payment.getId() == null) {
            if (payment.getCreatedAt() == null) {
                payment.setCreatedAt(new Date());
            }
            if (payment.getCreater() == null) {
                payment.setCreater(getSessionController().getLoggedUser());
            }
            getFacade().create(payment);
        } else {
            getFacade().edit(payment);
        }
    }

    public void save(List<Payment> payments) {
        if (payments == null || payments.isEmpty()) {
            return;
        }
        for (Payment payment : payments) {
            save(payment);
        }
    }

    public void addMissingPaymentDates() {
        String jpql = "select p "
                + " from Payment p "
                + " where p.paymentDate is null";
        List<Payment> ps = getFacade().findByJpql(jpql, 1000);
        if (ps == null) {
            JsfUtil.addErrorMessage("Nothing to add missing payments");
            return;
        }
        if (ps.isEmpty()) {
            JsfUtil.addErrorMessage("Nothing to add missing payments");
            return;
        }
        for (Payment p : ps) {
            if (p.getBill() != null) {
                if (p.getBill().getCreatedAt() != null) {
                    p.setPaymentDate(p.getBill().getCreatedAt());
                    getFacade().edit(p);
                } else {
                    p.setPaymentDate(new Date());
                    getFacade().edit(p);
                }
            } else {
                p.setPaymentDate(new Date());
                getFacade().edit(p);
            }
        }
    }

    public PaymentFacade getEjbFacade() {
        return ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public Payment getCurrent() {
        if (current == null) {
            current = new Payment();
        }
        return current;
    }

    public void setCurrent(Payment current) {
        this.current = current;
    }

    private PaymentFacade getFacade() {
        return ejbFacade;
    }

    public List<Payment> getItems() {
        return items;
    }

    public void setItems(List<Payment> items) {
        this.items = items;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfMonth();
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public List<Payment> getItemsSelected() {
        return itemsSelected;
    }

    public void setItemsSelected(List<Payment> itemsSelected) {
        this.itemsSelected = itemsSelected;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public BankAccount getBankAccount() {
        return bankAccount;
    }

    public void setBankAccount(BankAccount bankAccount) {
        this.bankAccount = bankAccount;
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PaymentConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // TODO(body: nested_type_body_not_emitted)
        java.lang.Long getKey(String value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getKey — see lower::lir's module docs");
        }

        // TODO(body: nested_type_body_not_emitted)
        String getStringKey(java.lang.Long value) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStringKey — see lower::lir's module docs");
        }

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
