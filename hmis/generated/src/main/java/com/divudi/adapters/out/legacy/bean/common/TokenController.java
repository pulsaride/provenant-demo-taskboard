package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyBillSearch;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyPreSettleController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleForCashierController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.TokenType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.Token;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.TokenFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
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
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.PatientController;
import com.divudi.bean.common.SessionController;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class TokenController implements Serializable, ControllerWithPatient {

    public TokenController() {
    }

    @Autowired
    @Lazy
    BillNumberGenerator billNumberGenerator;

    @Autowired
    @Lazy
    TokenFacade tokenFacade;

    @Autowired
    @Lazy
    BillFacade billFacade;

    @Autowired
    @Lazy
    BillItemFacade billItemFacade;

    @Inject
    SessionController sessionController;

    @Inject
    PharmacySaleController pharmacySaleController;

    @Inject
    PharmacySaleForCashierController pharmacySaleForCashierController;

    @Inject
    PharmacyPreSettleController pharmacyPreSettleController;

    @Inject
    PatientController patientController;

    @Inject
    PharmacyBillSearch pharmacyBillSearch;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    private Token currentToken;

    private PaymentMethod paymentMethod;

    private Token removeingToken;

    private List<Token> inprogressTokensSaleForCashier;

    private List<Token> currentTokensSaleForCashier;

    private List<Token> currentTokens;

    private List<Token> currentTokensCounterWise;

    private Department department;

    private Institution institution;

    private Department counter;

    private Patient patient;

    private Department selectedCounter;

    private boolean patientDetailsEditable;

    private void resetClassVariables() {
        currentToken = null;
        removeingToken = null;
        currentTokens = null;
        patient = null;
    }

    public String navigateToTokenIndex() {
        resetClassVariables();
        return "/token/index?faces-redirect=true";
    }

    public String navigateToCreateNewPharmacyToken() {
        resetClassVariables();
        currentToken = new Token();
        currentToken.setTokenType(TokenType.PHARMACY_TOKEN);
        currentToken.setDepartment(sessionController.getDepartment());
        currentToken.setFromDepartment(sessionController.getDepartment());
        currentToken.setPatient(getPatient());
        currentToken.setInstitution(sessionController.getInstitution());
        currentToken.setFromInstitution(sessionController.getInstitution());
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
        return "/token/pharmacy_token";
    }

    public String navigateToManagePharmacyTokens() {
        fillPharmacyTokens();
        return "/token/pharmacy_tokens";
    }

    public void logoutFromTvScreen() {
        selectedCounter = null;
    }

    public void fillPharmacyTokens() {
        String j = (((("Select t " + " from Token t") + " where t.department=:dep") + " and t.tokenDate=:date ") + " and t.tokenType=:ty") + " and t.completed=:com";
        Map m = new HashMap();
        m.put("dep", sessionController.getDepartment());
        m.put("date", new Date());
        m.put("ty", TokenType.PHARMACY_TOKEN);
        m.put("com", false);
        if (counter != null) {
            j += " and t.counter =:ct";
            m.put("ct", counter);
        }
        j += " order by t.id DESC";
        currentTokens = tokenFacade.findByJpql(j, m, TemporalType.DATE);
    }

    public String navigateToManagePharmacyTokensCompleted() {
        fillPharmacyTokensCompleted();
        return "/token/pharmacy_tokens_completed";
    }

    public void fillPharmacyTokensCompleted() {
        String j = (((("Select t " + " from Token t") + " where t.department=:dep") + " and t.tokenDate=:date ") + " and t.tokenType=:ty") + " and t.completed=:com";
        Map m = new HashMap();
        m.put("dep", sessionController.getDepartment());
        m.put("date", new Date());
        m.put("ty", TokenType.PHARMACY_TOKEN);
        m.put("com", true);
        if (counter != null) {
            j += " and t.counter =:ct";
            m.put("ct", counter);
        }
        j += " order by t.id";
        currentTokens = tokenFacade.findByJpql(j, m, TemporalType.DATE);
    }

    public String navigateToManagePharmacyTokensCalled() {
        fillPharmacyTokensCalled();
        return "/token/pharmacy_tokens_called"; // Adjust the navigation string as per your page structure
    }

    public String navigateToManagePharmacyTokensCalledByCounter() {
        return "/token/pharmacy_tokens_called_counter_wise";
    }

    private Date startOfToday() {
        java.util.Calendar c = java.util.Calendar.getInstance();
        c.set(java.util.Calendar.HOUR_OF_DAY, 0);
        c.set(java.util.Calendar.MINUTE, 0);
        c.set(java.util.Calendar.SECOND, 0);
        c.set(java.util.Calendar.MILLISECOND, 0);
        return c.getTime();
    }

    private Date startOfTomorrow() {
        java.util.Calendar c = java.util.Calendar.getInstance();
        c.setTime(startOfToday());
        c.add(java.util.Calendar.DATE, 1);
        return c.getTime();
    }

    public void fillSaleForCashierCalledBillsTokens() {
        Map m = new HashMap();
        String j = ((((((((((("Select t " + " from Token t") + " where t.department=:dep") + " and t.bill.cancelled = false") + " and t.bill.retired = false") + " and t.bill.billTypeAtomic = :bta") + " and t.called=:cal ") + " and t.tokenType=:ty") + " and t.completed=:com") + " and t.displayToken = true") + " and t.bill.createdAt >= :fd") + " and t.bill.createdAt < :td") + " and t.retired = false";
        Bill b = new Bill();
        b.getBillTypeAtomic();
        m.put("dep", sessionController.getDepartment());
        m.put("bta", BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER);
        m.put("cal", true);
        m.put("com", false);
        m.put("ty", TokenType.PHARMACY_TOKEN_SALE_FOR_CASHIER);
        m.put("fd", startOfToday());
        m.put("td", startOfTomorrow());
        currentTokensSaleForCashier = findTokensForDisplay(j, m, "Pharmacy Sale for Cashier Token Display - Maximum Number of Called Tokens to Show (0 for All)", true);
    }

    public void fillInprogressSaleForCashierBillsTokens() {
        Map m = new HashMap();
        String j = (((((((((((("Select t " + " from Token t") + " where t.department=:dep") + " and t.bill.cancelled = false") + " and t.bill.retired = false") + " and t.bill.billTypeAtomic = :bta") + " and t.called=:cal ") + " and t.tokenType=:ty") + " and t.inProgress=:prog ") + " and t.completed=:com ") + " and t.displayToken = true") + " and t.bill.createdAt >= :fd") + " and t.bill.createdAt < :td") + " and t.retired = false";
        Bill b = new Bill();
        b.getBillTypeAtomic();
        m.put("dep", sessionController.getDepartment());
        m.put("bta", BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER);
        m.put("cal", false);
        m.put("prog", true);
        m.put("com", false);
        m.put("ty", TokenType.PHARMACY_TOKEN_SALE_FOR_CASHIER);
        m.put("fd", startOfToday());
        m.put("td", startOfTomorrow());
        inprogressTokensSaleForCashier = findTokensForDisplay(j, m, "Pharmacy Sale for Cashier Token Display - Maximum Number of In-Progress Tokens to Show (0 for All)", false);
    }

    private List<Token> findTokensForDisplay(String jpql, Map m, String maxCountKey, boolean byCalledAt) {
        List<Token> all = tokenFacade.findByJpql(jpql + " order by t.id", m, TemporalType.DATE);
        Integer max = configOptionApplicationController.getIntegerValueByKey(maxCountKey, 0);
        if (all == null || max == null || max <= 0 || all.size() <= max) {
            return all;
        }
        if (!byCalledAt) {
            return new java.util.ArrayList<>(all.subList(all.size() - max, all.size()));
        }
        List<Token> kept = new java.util.ArrayList<>(all);
        // Oldest call first; the last 'max' are the most recent calls. A token whose
        // payment is being taken (in progress) has its calledAt cleared but is the
        // most current on the board, so it ranks newest and is never dropped before
        // an older call. Other tokens without calledAt rank oldest.
        kept.sort(java.util.Comparator
                .comparingInt((Token t) -> t.isInProgress() ? 2 : (t.getCalledAt() == null ? 0 : 1))
                .thenComparing(Token::getCalledAt, java.util.Comparator.nullsFirst(java.util.Comparator.<Date>naturalOrder()))
                .thenComparing(Token::getId, java.util.Comparator.nullsFirst(java.util.Comparator.<Long>naturalOrder())));
        return new java.util.ArrayList<>(kept.subList(kept.size() - max, kept.size()));
    }

    public int saleForCashierDisplaySize(String key, int defaultValue) {
        Integer v = configOptionApplicationController.getIntegerValueByKey(key, defaultValue);
        return (v == null || v <= 0) ? defaultValue : v;
    }

    public void fillPharmacyTokensCalled() {
        Map<String, Object> m = new HashMap<>();
        String j = (((((("Select t " + " from Token t") + " where t.department=:dep") + " and t.tokenDate=:date ") + " and t.called=:cal ") + " and t.tokenType=:ty") + " and t.inProgress=:prog ") + " and t.completed=:com";
        m.put("dep", sessionController.getDepartment());
        m.put("date", new Date());
        m.put("cal", true);
        m.put("prog", false);
        m.put("com", false);
        m.put("ty", TokenType.PHARMACY_TOKEN);
        j += " order by t.id";
        currentTokens = tokenFacade.findByJpql(j, m, TemporalType.DATE);
    }

    public void fillPharmacyTokensCalledCounterWise() {
        Map<String, Object> m = new HashMap<>();
        String j = (((((("Select t " + " from Token t") + " where t.department=:dep") + " and t.tokenDate=:date ") + " and t.tokenType=:ty") + " and t.called=:cal ") + " and t.inProgress=:prog ") + " and t.completed=:com";
        if (selectedCounter != null) {
            j += " and t.counter =:ct";
            m.put("ct", selectedCounter);
        }
        m.put("dep", sessionController.getDepartment());
        m.put("date", new Date());
        m.put("cal", true);
        m.put("prog", false);
        m.put("ty", TokenType.PHARMACY_TOKEN);
        m.put("com", false);
        j += " order by t.id";
        currentTokensCounterWise = tokenFacade.findByJpql(j, m, TemporalType.DATE);
    }

    public Token findPharmacyTokenSaleForCashier(Bill bill, TokenType tokenType) {
        if (bill == null) {
            return new Token();
        }
        String j = (("Select t " + " from Token t") + " where t.bill=:bill") + " and t.tokenType=:ty";
        Map<String, Object> m = new HashMap<>();
        m.put("bill", bill);
        m.put("ty", tokenType);
        return tokenFacade.findFirstByJpql(j, m);
    }

    public Token findPharmacyTokens(Bill bill) {
        if (bill == null) {
            return new Token();
        }
        String j = (("Select t " + " from Token t") + " where t.bill=:bill") + " and t.tokenType=:ty";
        Map<String, Object> m = new HashMap<>();
        m.put("bill", bill);
        m.put("ty", TokenType.PHARMACY_TOKEN);
        return tokenFacade.findFirstByJpql(j, m);
    }

    public Token findToken(Long id) {
        if (id == null) {
            return null;
        }
        String j = (("Select t " + " from Token t ") + " where t.id=:id") + " and t.tokenType=:ty";
        Map<String, Object> m = new HashMap<>();
        m.put("id", id);
        m.put("ty", TokenType.PHARMACY_TOKEN);
        Token st = tokenFacade.findFirstByJpql(j, m);
        return st;
    }

    public String navigateToNewPharmacyBillForCashier() {
        if (currentToken == null) {
            JsfUtil.addErrorMessage("No Token");
            return "";
        }
        String outcome = pharmacySaleForCashierController.navigateToPharmacyBillForCashier();
        pharmacySaleForCashierController.setPatient(currentToken.getPatient());
        pharmacySaleForCashierController.setPatientDetailsEditable(false);
        pharmacySaleForCashierController.setToken(currentToken);
        return outcome;
    }

    // TODO(body: retention_calls_stubbed_member:navigateToPharmacyRetailSale)
    public String navigateToNewPharmacyRetailSale() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToNewPharmacyRetailSale — see lower::lir's module docs");
    }

    public String navigateToNewPharmacyBillForCashierWholeSale() {
        if (currentToken == null) {
            JsfUtil.addErrorMessage("No Token");
            return "";
        }
        pharmacySaleController.resetAll();
        pharmacySaleController.setPatient(currentToken.getPatient());
        pharmacySaleController.setToken(currentToken);
        return pharmacySaleController.navigateToPharmacyBillForCashierWholeSale();
    }

    // TODO(body: retention_calls_stubbed_member:pharmacyRetailCancelBillWithStock)
    public String navigateToSaleForCashier() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToSaleForCashier — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:pharmacyRetailCancelBillWithStock)
    public String navigateToSaleForCashierToEditBillWithToken(Token token) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToSaleForCashierToEditBillWithToken — see lower::lir's module docs");
    }

    public String navigateToSettlePharmacyPreBill() {
        if (currentToken == null) {
            JsfUtil.addErrorMessage("No Token");
            return "";
        }
        if (currentToken.getBill() == null) {
            JsfUtil.addErrorMessage("No Bill");
            return "";
        }
        if (currentToken.getBill().getBillType() == null) {
            JsfUtil.addErrorMessage("No Bill Type");
            return "";
        }
        if (!currentToken.getBill().getBillType().equals(BillType.PharmacyPre)) {
            JsfUtil.addErrorMessage("Wrong Bill Type");
            return "";
        }
        pharmacyPreSettleController.setPreBill(currentToken.getBill());
        pharmacyPreSettleController.setBillPreview(false);
        pharmacyPreSettleController.setToken(currentToken);
        pharmacyPreSettleController.setBillSettlingStarted(false);
        return "/pharmacy/pharmacy_bill_pre_settle";
    }

    public List<BillItem> loadPharmacyBillItems(Bill bill) {
        Map m = new HashMap();
        String jpql = ("select bi from BillItem bi" + " where bi.retired=:ret ") + " and bi.bill=:b";
        m.put("b", bill);
        m.put("ret", false);
        return billItemFacade.findByJpql(jpql, m);
    }

    public String settlePharmacyToken() {
        if (currentToken == null) {
            JsfUtil.addErrorMessage("No token");
            return "";
        }
        if (currentToken.getTokenType() == null) {
            JsfUtil.addErrorMessage("Wrong Token");
            return "";
        }
        if (getPatient().getPerson().getName() == null) {
            JsfUtil.addErrorMessage("Please select a patient");
            return "";
        } else {
            if (getPatient().getPerson().getName().trim().equals("")) {
                JsfUtil.addErrorMessage("Please select a patient");
                return "";
            } else {
                patientController.save(patient);
                currentToken.setPatient(getPatient());
            }
        }
        if (currentToken.getToDepartment() == null) {
            currentToken.setToDepartment(sessionController.getDepartment());
        }
        if (currentToken.getToInstitution() == null) {
            currentToken.setToInstitution(sessionController.getInstitution());
        }
        tokenFacade.create(currentToken);
        currentToken.setTokenNumber(billNumberGenerator.generateDailyTokenNumber(currentToken.getFromDepartment(), null, null, TokenType.PHARMACY_TOKEN));
        currentToken.setCounter(counter);
        currentToken.setTokenDate(new Date());
        currentToken.setTokenAt(new Date());
        tokenFacade.edit(currentToken);
        return "/token/pharmacy_token_print";
    }

    public void listTokens() {
    }

    public void save(Token st) {
        if (st == null) {
            return;
        }
        if (st.getId() == null) {
            st.setCreatedAt(new Date());
            st.setCreatedBy(sessionController.getLoggedUser());
            tokenFacade.create(st);
        } else {
            tokenFacade.edit(st);
        }
    }

    public void callToken() {
        if (currentToken == null) {
            JsfUtil.addErrorMessage("No token selected");
            return;
        }
        currentToken.setCalled(true);
        currentToken.setCalledAt(new Date());
        tokenFacade.edit(currentToken);
    }

    public String getTokenStatus(Token token) {
        if (token.isRetired()) {
            return "Retired";
        } else {
            if (token.isCompleted()) {
                return "Completed";
            } else {
                if (token.isInProgress()) {
                    return "In Progress";
                } else {
                    if (token.isCalled()) {
                        return "Called";
                    } else {
                        return "Pending";
                    }
                }
            }
        }
    }

    public void toggleCalledStatus() {
        if (currentToken == null) {
            JsfUtil.addErrorMessage("No token selected");
            return;
        }
        currentToken.setCalled(!currentToken.isCalled());
        currentToken.setCalledAt(currentToken.isCalled() ? new Date() : null);
        tokenFacade.edit(currentToken);
    }

    public void toggleCompletedStatus() {
        if (currentToken == null) {
            JsfUtil.addErrorMessage("No token selected");
            return;
        }
        currentToken.setCompleted(!currentToken.isCompleted());
        Date now = new Date();
        currentToken.setCompletedAt(currentToken.isCompleted() ? now : null);
        currentToken.setStartedAt(currentToken.isCompleted() ? (currentToken.getStartedAt() == null ? now : currentToken.getStartedAt()) : null);
        tokenFacade.edit(currentToken);
    }

    public void toggleCompletedStatusAndRefreshPharmacyTokens() {
        toggleCompletedStatus();
        fillPharmacyTokens();
    }

    public void fetchNextToken() {
    }

    public void fetchPreviousToken() {
    }

    public void searchToken() {
    }

    public Token getCurrentToken() {
        return currentToken;
    }

    public void setCurrentToken(Token currentToken) {
        this.currentToken = currentToken;
    }

    public Token getRemoveingToken() {
        return removeingToken;
    }

    public void setRemoveingToken(Token removeingToken) {
        this.removeingToken = removeingToken;
    }

    public List<Token> getCurrentTokens() {
        return currentTokens;
    }

    public void setCurrentTokens(List<Token> currentTokens) {
        this.currentTokens = currentTokens;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getCounter() {
        return counter;
    }

    public void setCounter(Department counter) {
        this.counter = counter;
    }

    @Override
    public Patient getPatient() {
        if (patient == null) {
            patient = new Patient();
            Person p = new Person();
            patientDetailsEditable = true;
            patient.setPerson(p);
        }
        return patient;
    }

    @Override
    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    @Override
    public boolean isPatientDetailsEditable() {
        return patientDetailsEditable;
    }

    @Override
    public void setPatientDetailsEditable(boolean patientDetailsEditable) {
        this.patientDetailsEditable = patientDetailsEditable;
    }

    @Override
    public void toggalePatientEditable() {
        patientDetailsEditable = !patientDetailsEditable;
    }

    public Department getSelectedCounter() {
        return selectedCounter;
    }

    public void setSelectedCounter(Department selectedCounter) {
        this.selectedCounter = selectedCounter;
    }

    public List<Token> getCurrentTokensCounterWise() {
        return currentTokensCounterWise;
    }

    public void setCurrentTokensCounterWise(List<Token> currentTokensCounterWise) {
        this.currentTokensCounterWise = currentTokensCounterWise;
    }

    @Override
    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    @Override
    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    @Override
    public void listnerForPaymentMethodChange() {
    }

    public List<Token> getInprogressTokensSaleForCashier() {
        return inprogressTokensSaleForCashier;
    }

    public void setInprogressTokensSaleForCashier(List<Token> inprogressTokensSaleForCashier) {
        this.inprogressTokensSaleForCashier = inprogressTokensSaleForCashier;
    }

    public List<Token> getCurrentTokensSaleForCashier() {
        return currentTokensSaleForCashier;
    }

    public void setCurrentTokensSaleForCashier(List<Token> currentTokensSaleForCashier) {
        this.currentTokensSaleForCashier = currentTokensSaleForCashier;
    }
}
