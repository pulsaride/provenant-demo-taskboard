package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.FinancialTransactionController;
import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.SearchController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.common.TokenController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.TokenType;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.Token;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.UserStockContainer;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.TokenFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.OptimizedPharmacyBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyService;
import com.divudi.adapters.out.legacy.service.PaymentService;
import com.divudi.adapters.out.legacy.service.StaffService;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyCostingService;
import com.divudi.adapters.out.legacy.service.pharmacy.StockSearchService;
import com.divudi.adapters.out.legacy.service.pharmacy.TokenService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_inheritance)
@Named
@SessionScope
public class PharmacyFastRetailSaleForCashierController extends PharmacyFastRetailSaleController implements Serializable {

    public PharmacyFastRetailSaleForCashierController() {
    }

    @Inject
    SessionController sessionController;

    @Inject
    FinancialTransactionController financialTransactionController;

    @Inject
    DrawerController drawerController;

    @Inject
    SearchController searchController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    ConfigOptionController configOptionController;

    @Inject
    TokenController tokenController;

    @Autowired
    @Lazy
    TokenService tokenService;

    @Autowired
    @Lazy
    BillFacade billFacade;

    @Autowired
    @Lazy
    BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    TokenFacade tokenFacade;

    @Autowired
    @Lazy
    PaymentService paymentService;

    @Autowired
    @Lazy
    OptimizedPharmacyBean optimizedPharmacyBean;

    @Autowired
    @Lazy
    StaffService staffBean;

    @Autowired
    @Lazy
    PharmacyService pharmacyService;

    @Autowired
    @Lazy
    PharmacyCostingService pharmacyCostingService;

    @Autowired
    @Lazy
    StockSearchService stockSearchService;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Inject
    UserStockController userStockController;

    @Inject
    BillBeanController billBeanController;

    private boolean billSettlingStarted;

    private UserStockContainer userStockContainer;

    private Staff toStaff;

    private Institution toInstitution;

    private Department counter;

    private double cashPaid;

    private double balance;

    private double netTotal;

    private PaymentMethod paymentMethod;

    private PaymentScheme paymentScheme;

    private PaymentMethodData paymentMethodData;

    private Token currentToken;

    private String comment;

    public String navigateToPharmacyFastRetailSaleForCashier() {
        if (sessionController.getPharmacyBillingAfterShiftStart()) {
            financialTransactionController.findNonClosedShiftStartFundBillIsAvailable();
            if (financialTransactionController.getNonClosedShiftStartFundBill() != null) {
                resetAll();
                setBillSettlingStarted(false);
                return "/pharmacy/pharmacy_fast_retail_sale_for_cashier?faces-redirect=true";
            } else {
                JsfUtil.addErrorMessage("Please start the shift first");
                return "";
            }
        } else {
            resetAll();
            setBillSettlingStarted(false);
            return "/pharmacy/pharmacy_fast_retail_sale_for_cashier?faces-redirect=true";
        }
    }

    // TODO(body: retention_calls_stubbed_member:savePreBillItemsFinally)
    public void settlePreBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settlePreBill — see lower::lir's module docs");
    }

    private void savePreBillFinallyForRetailSaleForCashier(Patient pt) {
        if (getPreBill().getId() == null) {
            billFacade.create(getPreBill());
        }
        getPreBill().setDepartment(sessionController.getLoggedUser().getDepartment());
        getPreBill().setInstitution(sessionController.getLoggedUser().getDepartment().getInstitution());
        getPreBill().setCreatedAt(Calendar.getInstance().getTime());
        getPreBill().setCreater(sessionController.getLoggedUser());
        getPreBill().setPatient(pt);
        getPreBill().setToStaff(toStaff);
        getPreBill().setToInstitution(toInstitution);
        getPreBill().setComments(comment);
        getPreBill().setCashPaid(cashPaid);
        getPreBill().setBalance(balance);
        getPreBill().setBillDate(new Date());
        getPreBill().setBillTime(new Date());
        getPreBill().setFromDepartment(sessionController.getLoggedUser().getDepartment());
        getPreBill().setFromInstitution(sessionController.getLoggedUser().getDepartment().getInstitution());
        getPreBill().setPaymentMethod(paymentMethod);
        getPreBill().setPaymentScheme(getPaymentScheme());
        getBillBean().setPaymentMethodData(getPreBill(), paymentMethod, getPaymentMethodData());

        // Handle Department ID generation (independent)
        String deptId;
        if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Sale Cashier Pre Bill - Prefix + Department Code + Institution Code + Year + Yearly Number", false)) {
            deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixDeptInsYearCount(
                    sessionController.getDepartment(), BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER);
        } else if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Sale Cashier Pre Bill - Prefix + Institution Code + Department Code + Year + Yearly Number", false)) {
            deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsDeptYearCount(
                    sessionController.getDepartment(), BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER);
        } else if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Sale Cashier Pre Bill - Prefix + Institution Code + Year + Yearly Number", false)) {
            deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(
                    sessionController.getDepartment(), BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER);
        } else {
            // Use existing method for backward compatibility
            deptId = billNumberBean.departmentBillNumberGenerator(
                    getPreBill().getDepartment(), getPreBill().getBillType(), BillClassType.PreBill, BillNumberSuffix.SALE);
        }

        // Handle Institution ID generation (completely separate)
        String insId;
        if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Sale Cashier Pre Bill - Prefix + Institution Code + Year + Yearly Number", false)) {
            insId = deptId; // Same number as deptId: do not consume the yearly counter twice
        } else {
            if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Sale Cashier Pre Bill - Prefix + Department Code + Institution Code + Year + Yearly Number", false) ||
                configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Sale Cashier Pre Bill - Prefix + Institution Code + Department Code + Year + Yearly Number", false) ||
                configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Sale Cashier Pre Bill - Prefix + Institution Code + Year + Yearly Number", false)) {
                insId = deptId; // Use same number as department
            } else {
                // Preserve old behavior: use existing institution method for backward compatibility
                insId = billNumberBean.institutionBillNumberGenerator(
                        getPreBill().getInstitution(), getPreBill().getBillType(), BillClassType.PreBill, BillNumberSuffix.SALE);
            }
        }

        getPreBill().setDeptId(deptId);
        getPreBill().setInsId(insId);
        getPreBill().setInvoiceNumber(billNumberBean.fetchPaymentSchemeCount(getPreBill().getPaymentScheme(), getPreBill().getBillType(), getPreBill().getInstitution()));
    }

    // TODO(body: retention_calls_stubbed_member:onEdit)
    private void savePreBillItemsFinally(List<BillItem> list) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePreBillItemsFinally — see lower::lir's module docs");
    }

    private boolean useOptimizedStockDeduction() {
        return configOptionApplicationController.getBooleanValueByKey("Enable Optimized Pharmacy Fast Sale Stock Deduction", false);
    }

    public void markInprogress() {
        Token t = getToken();
        if (t == null) {
            return;
        }
        t.setBill(getPreBill());
        t.setCalled(false);
        t.setCalledAt(null);
        t.setInProgress(true);
        t.setCompleted(false);
        tokenController.save(t);
    }

    public void markToken() {
        Token t = getToken();
        if (t == null) {
            return;
        }
        t.setBill(getPreBill());
        t.setCalled(true);
        t.setCalledAt(new Date());
        t.setInProgress(false);
        t.setCompleted(false);
        tokenController.save(t);
    }

    private void setZeroToQty(BillItem tmp) {
        tmp.setQty(0.0);
        tmp.getPharmaceuticalBillItem().setQtyInUnit(0.0f);
        userStockController.updateUserStock(tmp.getTransUserStock(), 0);
    }

    private Patient savePatient() {
        Patient pat = getPatient();
        // Check for null references and empty name
        if (pat == null
                || pat.getPerson() == null
                || pat.getPerson().getName() == null
                || pat.getPerson().getName().trim().isEmpty()) {
            return null;
        }

        pat.setCreater(sessionController.getLoggedUser());
        pat.setCreatedAt(new Date());
        pat.getPerson().setCreater(sessionController.getLoggedUser());
        pat.getPerson().setCreatedAt(new Date());

        // Patient.person is cascade = ALL, so creating a new patient below also saves its person.
        // Persisting the person separately here wrote a second, unreferenced PERSON row (#23900).
        if (pat.getPerson().getId() == null && pat.getId() != null) {
            personFacade.create(pat.getPerson());
        }
        if (pat.getId() == null) {
            patientFacade.create(pat);
        }
        return pat;
    }

    public void settlePharmacyToken(TokenType tokenType) {
        currentToken = new Token();
        currentToken.setTokenType(tokenType);
        currentToken.setDepartment(sessionController.getLoggedUser().getDepartment());
        currentToken.setFromDepartment(sessionController.getLoggedUser().getDepartment());
        currentToken.setPatient(getPatient());
        currentToken.setInstitution(sessionController.getLoggedUser().getDepartment().getInstitution());
        currentToken.setFromInstitution(sessionController.getLoggedUser().getDepartment().getInstitution());
        if (getCounter() == null) {
            if (sessionController.getLoggableSubDepartments() != null
                    && !sessionController.getLoggableSubDepartments().isEmpty()) {
                counter = sessionController.getLoggableSubDepartments().get(0);
            }
        }
        currentToken.setCounter(getCounter());
        if (counter != null) {
            currentToken.setToDepartment(counter.getSuperDepartment());
            if (counter.getSuperDepartment() != null) {
                currentToken.setToInstitution(counter.getSuperDepartment().getInstitution());
            }
        }
        tokenFacade.create(currentToken);
        currentToken.setTokenNumber(billNumberBean.generateDailyTokenNumber(currentToken.getFromDepartment(), null, null, tokenType));
        currentToken.setTokenDate(new Date());
        currentToken.setTokenAt(new Date());
        currentToken.setCreatedAt(new Date());
        currentToken.setCreatedBy(sessionController.getLoggedUser());
        tokenFacade.edit(currentToken);
    }

    @Override
    public Token getToken() {
        return currentToken;
    }

    @Override
    public void setToken(Token token) {
        this.currentToken = token;
    }

    @Override
    public Department getCounter() {
        return counter;
    }

    @Override
    public void setCounter(Department counter) {
        this.counter = counter;
    }

    @Override
    public void initIfNeeded() {
        if (getPreBill() == null) {
        }
        if (getBillItem() == null) {
        }
        if (getPaymentMethodData() == null) {
        }
    }

    @Override
    public PaymentMethod getPaymentMethod() {
        if (paymentMethod == null) {
            paymentMethod = PaymentMethod.Cash;
        }
        return paymentMethod;
    }

    @Override
    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    @Override
    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    @Override
    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    @Override
    public PaymentMethodData getPaymentMethodData() {
        if (paymentMethodData == null) {
            paymentMethodData = new PaymentMethodData();
        }
        return paymentMethodData;
    }

    @Override
    public void setPaymentMethodData(PaymentMethodData paymentMethodData) {
        this.paymentMethodData = paymentMethodData;
    }

    @Override
    public BillBeanController getBillBean() {
        return billBeanController;
    }

    @Override
    public void listnerForPaymentMethodChange() {
        // Minimal implementation to prevent NPEs
        // No actual payment data processing needed for sale for cashier
        if (getPaymentMethodData() != null && getPreBill() != null) {
            // Set minimal data to prevent NPEs during form rendering
            double netTotal = getPreBill().getNetTotal();
            if (paymentMethod == PaymentMethod.Cash) {
                getPaymentMethodData().getCash().setTotalValue(netTotal);
            }
        }
    }
}
