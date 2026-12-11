package com.divudi.adapters.out.legacy.bean.collectingCentre;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.AgentAndCcApplicationController; import com.divudi.bean.common.ApplicationController; import com.divudi.bean.common.BillBeanController; import com.divudi.bean.common.BillSearch; import com.divudi.bean.common.CategoryController; import com.divudi.bean.common.ConfigOptionApplicationController; import com.divudi.adapters.out.legacy.bean.common.ControllerWithPatient; import com.divudi.bean.common.DepartmentController; import com.divudi.bean.common.EnumController; import com.divudi.bean.common.FeeValueController; import com.divudi.adapters.out.legacy.bean.common.ItemApplicationController; import com.divudi.bean.common.ItemController; import com.divudi.bean.common.ItemFeeManager; import com.divudi.bean.common.ItemMappingController; import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController; import com.divudi.bean.common.SearchController; import com.divudi.adapters.out.legacy.bean.common.ServiceSessionFunctions; import com.divudi.bean.common.SessionController; import com.divudi.bean.common.WebUserController;

import com.divudi.bean.channel.AgentReferenceBookController;
import com.divudi.adapters.out.legacy.bean.lab.LabTestHistoryController;
import com.divudi.adapters.out.legacy.bean.membership.MembershipSchemeController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.FeeType;
import com.divudi.domain.core.data.HistoryType;
import com.divudi.core.data.InstitutionType;
import com.divudi.core.data.ItemLight;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Privileges;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.domain.core.data.dataStructure.YearMonthDay;
import com.divudi.domain.core.data.lab.CollectingCentreBillingType;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.core.entity.AgentHistory;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillComponent;
import com.divudi.core.entity.BillEntry;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillSession;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.FeeValue;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.UserPreference;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.channel.AgentReferenceBook;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.adapters.out.legacy.core.facade.AgentHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.AgentReferenceBookFacade;
import com.divudi.adapters.out.legacy.core.facade.BillComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeePaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.BillSessionFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillEjb;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.CashTransactionBean;
import com.divudi.adapters.out.legacy.service.StaffService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.atomic.AtomicBoolean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class CollectingCentreBillController implements Serializable, ControllerWithPatient {

    public CollectingCentreBillController() {
    }

    @Autowired
    @Lazy
    BillNumberGenerator billNumberGenerator;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    BillEjb billEjb;

    @Autowired
    @Lazy
    PaymentFacade PaymentFacade;

    @Autowired
    @Lazy
    BillFeePaymentFacade billFeePaymentFacade;

    @Autowired
    @Lazy
    BillSessionFacade billSessionFacade;

    @Autowired
    @Lazy
    AgentHistoryFacade agentHistoryFacade;

    @Autowired
    @Lazy
    ItemFeeFacade itemFeeFacade;

    @Autowired
    @Lazy
    AgentReferenceBookFacade agentReferenceBookFacade;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private BillComponentFacade billComponentFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private CashTransactionBean cashTransactionBean;

    @Inject
    WebUserController webUserController;

    @Inject
    CollectingCentreSelfCommonController collectingCentreSelfCommonController;

    @Inject
    ItemFeeManager itemFeeManager;

    @Inject
    ItemController itemController;

    @Inject
    ItemApplicationController itemApplicationController;

    @Inject
    ItemMappingController itemMappingController;

    @Inject
    ApplicationController applicationController;

    @Inject
    ServiceSessionFunctions serviceSessionBean;

    @Inject
    SessionController sessionController;

    @Inject
    PaymentSchemeController paymentSchemeController;

    @Inject
    private EnumController enumController;

    @Inject
    DepartmentController departmentController;

    @Autowired
    @Lazy
    StaffService staffBean;

    @Inject
    CategoryController categoryController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    FeeValueController feeValueController;

    @Inject
    AgentAndCcApplicationController collectingCentreApplicationController;

    @Inject
    SearchController searchController;

    @Inject
    MembershipSchemeController membershipSchemeController;

    @Inject
    PriceMatrixController priceMatrixController;

    @Inject
    AgentReferenceBookController agentReferenceBookController;

    @Inject
    private BillSearch billSearch;

    @Inject
    private BillBeanController billBean;

    @Inject
    LabTestHistoryController labTestHistoryController;

    private ItemLight itemLight;

    List<BillSession> billSessions;

    private static final long serialVersionUID = 1L;

    private boolean printPreview;

    private String patientTabId = "tabNewPt";

    private PaymentScheme paymentScheme;

    private Institution collectingCentre;

    // TODO(initializer: unsupported_form)
    private PaymentMethod paymentMethod;

    private Patient patient;

    private Doctor referredBy;

    private Institution referredByInstitution;

    String referralId;

    private List<String> referralIds;

    private Institution creditCompany;

    private Staff staff;

    Staff toStaff;

    private double total;

    @Deprecated
    private double discount;

    double vat;

    double vatPlusNetTotal;

    private double netTotal;

    private double cashPaid;

    private double cashBalance;

    // TODO(initializer: constant_dependency_not_kept)
    double cashRemain;

    private BillItem currentBillItem;

    private List<BillComponent> lstBillComponents;

    private List<BillFee> lstBillFees;

    private List<BillItem> lstBillItems;

    private List<BillEntry> lstBillEntries;

    private Integer index;

    boolean fromOpdEncounter = false;

    String opdEncounterComments = "";

    int patientSearchTab = 0;

    String comment;

    double opdPaymentCredit;

    BilledBill opdBill;

    Date fromDate;

    Date toDate;

    Department department;

    Institution institution;

    Category category;

    private boolean patientDetailsEditable;

    Bill billPrint;

    List<Bill> billsPrint;

    private List<BillComponent> lstBillComponentsPrint;

    private List<BillFee> lstBillFeesPrint;

    private List<BillItem> lstBillItemsPrint;

    private List<BillEntry> lstBillEntriesPrint;

    BillType billType;

    private List<ItemLight> opdItems;

    private List<AgentReferenceBook> agentReferenceBooks;

    private List<CollectingCenterBookSummeryRow> bookSummeryRows;

    private double collectingCentrePrecentage;

    private List<BillFee> billFeesForCollectingCenters;

    private double totalHosFee = 0.0;

    private double totalCCFee = 0.0;

    private double totalStaffFee = 0.0;

    List<Bill> bills;

    List<Bill> selectedBills;

    Double grosTotal;

    Bill bill;

    boolean foreigner = false;

    Date sessionDate;

    String strTenderedValue;

    private YearMonthDay yearMonthDay;

    private PaymentMethodData paymentMethodData;

    private String externalDoctor;

    // Isolated: final/initialization semantics are not preserved for this field.
    // TODO(initializer: unsupported_form)
    private AtomicBoolean ccBillSettlingStarted;

    private boolean ccSelfServiceBilling;

    int recurseCount = 0;

    private double ccBalance;

    private double ccAvailableBalance;

    private double ccAllowedCreditLImit;

    private double ccMaxCreditLimit;

    double reminingCashPaid = 0.0;

    BillItem lastBillItem;
    // TODO(methods_dropped_legacy_signature: fillBillSessions, onTabChange)

    public List<AgentReferenceBook> getAgentReferenceBooks() {
        return agentReferenceBooks;
    }

    public double findCCBalanceAfterBilling(Bill bill) {
        String jpql;
        Map params = new HashMap();
        jpql = (" select ah from AgentHistory ah " + " where ah.bill =:b ") + " and ah.bill.retired=false ";
        params.put("b", bill);
        AgentHistory history = agentHistoryFacade.findFirstByJpql(jpql, params);
        double billingAfterCCBalance = history.getBalanceAfterTransaction();
        return billingAfterCCBalance;
    }

    public void setAgentReferenceBooks(List<AgentReferenceBook> agentReferenceBooks) {
        this.agentReferenceBooks = agentReferenceBooks;
    }

    public String generateBookNumberFromReference(String referenceNumber) {
        if ((referenceNumber != null) && (referenceNumber.length() > 2)) {
            return referenceNumber.substring(0, referenceNumber.length() - 2);
        } else {
            return null;
        }
    }

    // TODO(body: body_reaches_dropped_member:fillAvailableAgentReferanceNumbers)
    public void selectCollectingCentre() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectCollectingCentre — see lower::lir's module docs");
    }

    public void deselectCollectingCentre() {
        collectingCentre = null;
        itemController.setCcInstitutionItems(null);
    }

    public BillType getBillType() {
        return billType;
    }

    public void setBillType(BillType billType) {
        this.billType = billType;
    }

    public double getCashRemain() {
        return cashRemain;
    }

    public void setCashRemain(double cashRemain) {
        this.cashRemain = cashRemain;
    }

    public List<Bill> getSelectedBills() {
        return selectedBills;
    }

    public void setSelectedBills(List<Bill> selectedBills) {
        this.selectedBills = selectedBills;
    }

    // TODO(body: retention_shadowed_type_name)
    public void saveBillOPDCredit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillOPDCredit — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void saveBillPharmacyCredit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillPharmacyCredit — see lower::lir's module docs");
    }

    // TODO(annotation: Override)
    public void toggalePatientEditable() {
        patientDetailsEditable = !patientDetailsEditable;
    }

    public BillNumberGenerator getBillNumberGenerator() {
        return billNumberGenerator;
    }

    public StaffService getStaffBean() {
        return staffBean;
    }

    // TODO(body: retention_calls_stubbed_member:calTotals)
    public void searchPatientListener() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatientListener — see lower::lir's module docs");
    }

    public Institution getReferredByInstitution() {
        return referredByInstitution;
    }

    public void setReferredByInstitution(Institution referredByInstitution) {
        this.referredByInstitution = referredByInstitution;
    }

    public boolean findByFilter(String property, String value) {
        String sql = ((("Select b From Bill b where b.retired=false and (b." + property) + ") like '%") + value.toUpperCase()) + " %'";
        Bill b = getBillFacade().findFirstByJpql(sql);
        if (b != null) {
            return true;
        } else {
            return false;
        }
    }

    // TODO(body: retention_calls_stubbed_member:calTotals)
    public void feeChangeListener(BillFee bf) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for feeChangeListener — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void fillAvailableAgentReferanceNumbers(Institution ins) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAvailableAgentReferanceNumbers — see lower::lir's module docs");
    }

    public Set<String> fetchUsedReferenceNumbers(Institution ins) {
        String sql;
        Set<String> usedRefNumbers = new HashSet<>();
        Map m = new HashMap();
        sql = "select b.referenceNumber from Bill b where b.collectingCentre=:ins";
        m.put("ins", ins);
        List<String> resultList = billFacade.findString(sql, m);
        usedRefNumbers.addAll(resultList);
        return usedRefNumbers;
    }

    public String getStrTenderedValue() {
        return strTenderedValue;
    }

    // TODO(body: retention_shadowed_type_name)
    public void setStrTenderedValue(String strTenderedValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setStrTenderedValue — see lower::lir's module docs");
    }

    public Title[] getTitle() {
        return Title.values();
    }

    public Sex[] getSex() {
        return Sex.values();
    }

    public Double getGrosTotal() {
        return grosTotal;
    }

    public void setGrosTotal(Double grosTotal) {
        this.grosTotal = grosTotal;
    }

    public BillEjb getBillEjb() {
        return billEjb;
    }

    public void setBillEjb(BillEjb billEjb) {
        this.billEjb = billEjb;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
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

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public SearchController getSearchController() {
        return searchController;
    }

    public void setSearchController(SearchController searchController) {
        this.searchController = searchController;
    }

    public MembershipSchemeController getMembershipSchemeController() {
        return membershipSchemeController;
    }

    public void setMembershipSchemeController(MembershipSchemeController membershipSchemeController) {
        this.membershipSchemeController = membershipSchemeController;
    }

    public Date getSessionDate() {
        if (sessionDate == null) {
            sessionDate = Calendar.getInstance().getTime();
        }
        return sessionDate;
    }

    public void setSessionDate(Date sessionDate) {
        this.sessionDate = sessionDate;
    }

    public boolean isForeigner() {
        return foreigner;
    }

    public void setForeigner(boolean foreigner) {
        this.foreigner = foreigner;
    }

    public List<Bill> getBills() {
        if (bills == null) {
            bills = new ArrayList<>();
        }
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    // TODO(body: retention_shadowed_type_name)
    private void savePatient() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePatient — see lower::lir's module docs");
    }

    public void setPrintigBill() {
        billPrint = bill;
        billsPrint = bills;
        lstBillComponentsPrint = lstBillComponents;
        lstBillEntriesPrint = lstBillEntries;
        lstBillFeesPrint = lstBillFees;
        lstBillItemsPrint = lstBillItems;
    }

    // TODO(body: retention_shadowed_type_name)
    public String settleCcBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleCcBill — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public BillItem saveCcBillItem(Bill b, BillEntry e, WebUser wu) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveCcBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void saveBillComponent(BillEntry e, Bill b, WebUser wu) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillComponent — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void savePatientInvestigation(BillEntry e, BillComponent bc, WebUser wu) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePatientInvestigation — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public List<BillFee> saveBillFee(BillEntry e, Bill b, WebUser wu) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillFee — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:setPaymentMethodData)
    public Payment createPaymentForRefunds(Bill bill, PaymentMethod pm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPaymentForRefunds — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    @Deprecated
    public void updateBallance(Institution collectingCentre, double transactionValue, HistoryType historyType, Bill bill, String refNo) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateBallance — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public boolean checkBillValues(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkBillValues — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void checkBillValues() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkBillValues — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void saveBillItemSessions() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillItemSessions — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    @Deprecated
    private void saveBatchBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBatchBill — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    @Deprecated
    public void cancellAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancellAll — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void dateChangeListen() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for dateChangeListen — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private Bill createCcBill(Department bt) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCcBill — see lower::lir's module docs");
    }

    @Deprecated
    private String generateBillNumberInsId(Bill bill) {
        String insId = getBillNumberGenerator().institutionBillNumberGenerator(bill.getInstitution(), bill.getToDepartment(), bill.getBillType(), BillClassType.BilledBill, BillNumberSuffix.NONE);
        return insId;
    }

    private boolean collectingCenterReferranceNumberAlreadyUsed(Institution ins) {
        String jpql;
        HashMap m = new HashMap();
        jpql = ((("Select b from Bill b" + " where b.retired = false ") + " and b.billType=:bt ") + " and b.institution=:ins ") + " and (b.referenceNumber) =:rid ";
        m.put("rid", referralId.toUpperCase());
        m.put("bt", BillType.CollectingCentreBill);
        m.put("ins", ins);
        List<Bill> tempBills = getFacade().findByJpql(jpql, m);
        if ((tempBills == null) || tempBills.isEmpty()) {
            return false;
        }
        return true;
    }

    // TODO(body: retention_shadowed_type_name)
    private boolean errorCheck() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for errorCheck — see lower::lir's module docs");
    }

    public PaymentSchemeController getPaymentSchemeController() {
        return paymentSchemeController;
    }

    public void setPaymentSchemeController(PaymentSchemeController paymentSchemeController) {
        this.paymentSchemeController = paymentSchemeController;
    }

    public List<BillSession> getBillSessions() {
        return billSessions;
    }

    // fillBillSessions() not reproduced: its real signature needs org.primefaces.event.SelectEvent — no equivalent in the target stack.

    public ServiceSessionFunctions getServiceSessionBean() {
        return serviceSessionBean;
    }

    public void setServiceSessionBean(ServiceSessionFunctions serviceSessionBean) {
        this.serviceSessionBean = serviceSessionBean;
    }

    public BillSessionFacade getBillSessionFacade() {
        return billSessionFacade;
    }

    public void setBillSessionFacade(BillSessionFacade billSessionFacade) {
        this.billSessionFacade = billSessionFacade;
    }

    public void setBillSessions(List<BillSession> billSessions) {
        this.billSessions = billSessions;
    }

    // TODO(body: retention_shadowed_type_name)
    public List<ItemLight> fillOpdItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillOpdItems — see lower::lir's module docs");
    }

    public ItemLight getItemLight() {
        if (getCurrentBillItem().getItem() != null) {
            itemLight = new ItemLight(getCurrentBillItem().getItem());
        }
        return itemLight;
    }

    public void setItemLight(ItemLight itemLight) {
        this.itemLight = itemLight;
        if (itemLight != null) {
            getCurrentBillItem().setItem(itemController.findItem(itemLight.getId()));
        }
    }

    // TODO(body: retention_shadowed_type_name)
    public void addToBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addToBill — see lower::lir's module docs");
    }

    public void createBillFeeForCollectingCenterPrecentage(BillItem bi, Double netTotal) {
        double total = 0.0;
        collectingCentrePrecentage = collectingCentre.getPercentage();
        if (collectingCentrePrecentage != 0.0) {
            total = (netTotal * collectingCentrePrecentage) / 100;
            BillFee bf = new BillFee();
            bf.setBillItem(bi);
            bf.setFeeValue(total);
            bf.setInstitution(collectingCentre);
            bf.setCreatedAt(new Date());
            bf.setCreater(sessionController.getCurrent());
        }
    }

    public void clearBillItemValues() {
        currentBillItem = null;
        itemLight = null;
        recreateBillItems();
    }

    // TODO(body: body_reaches_dropped_member:calTotals)
    private void clearBillValues() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearBillValues — see lower::lir's module docs");
    }

    private void recreateBillItems() {
        lstBillComponents = null;
        lstBillFees = null;
        lstBillItems = null;
    }

    public PriceMatrixController getPriceMatrixController() {
        return priceMatrixController;
    }

    public void setPriceMatrixController(PriceMatrixController priceMatrixController) {
        this.priceMatrixController = priceMatrixController;
    }

    // TODO(body: retention_shadowed_type_name)
    public void calTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calTotals)
    public void feeChanged() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for feeChanged — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calTotals)
    public void markAsForeigner() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for markAsForeigner — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calTotals)
    public void markAsLocal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for markAsLocal — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:clearBillValues)
    public void prepareNewBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareNewBill — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:clearBillValues)
    public void prepareNewBillKeepingCollectingCenter() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareNewBillKeepingCollectingCenter — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Item> completeOpdItems(String query) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeOpdItems — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:clearBillValues)
    public void makeNull() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for makeNull — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:calTotals)
    public void removeBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void recreateList(BillEntry r) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for recreateList — see lower::lir's module docs");
    }

    // onTabChange() not reproduced: its real signature needs org.primefaces.event.TabChangeEvent — no equivalent in the target stack.

    // TODO(body: body_reaches_dropped_member:createBillFeePaymentsByPaymentsAndBillEntry)
    @Deprecated
    public void createPaymentsForBills(Bill b, List<BillEntry> billEntrys) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPaymentsForBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:prepareNewBill)
    public String navigateToCollectingCenterBillingromMenu() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCollectingCenterBillingromMenu — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillAvailableAgentReferanceNumbers)
    public String navigateToCollectingCenterBillingromCollectingCenterBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCollectingCenterBillingromCollectingCenterBilling — see lower::lir's module docs");
    }

    public void resetCCFinancialData() {
        ccBalance = 0.0;
        ccAvailableBalance = 0.0;
        ccAllowedCreditLImit = 0.0;
        ccMaxCreditLimit = 0.0;
    }

    public void loadCCFinancialData(Institution collectingCentre) {
        Institution cc = institutionFacade.findWithoutCache(collectingCentre.getId());
        ccBalance = cc.getBallance();
        ccAllowedCreditLImit = cc.getAllowedCreditLimit();
        ccAvailableBalance = ccBalance + ccAllowedCreditLImit;
        ccMaxCreditLimit = cc.getMaxCreditLimit();
    }

    // TODO(body: retention_calls_stubbed_member:fillAvailableAgentReferanceNumbers)
    public String navigateToCollectingCenterBillingfromBillPriview() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCollectingCenterBillingfromBillPriview — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public String navigateToCollectingCentreSelfBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCollectingCentreSelfBilling — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public String navigateToCollectingCentreSelfBillingKeepingCollectingCentre() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCollectingCentreSelfBillingKeepingCollectingCentre — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:setPaymentMethodData)
    public Payment createPayment(Bill bill, PaymentMethod pm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void setPaymentMethodData(Payment p, PaymentMethod pm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPaymentMethodData — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    @Deprecated
    public void createBillFeePaymentsByPaymentsAndBillEntry(Payment p, List<BillEntry> billEntrys) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createBillFeePaymentsByPaymentsAndBillEntry — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    @Deprecated
    public void calculateBillfeePayments(List<BillFee> billFees, Payment p) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateBillfeePayments — see lower::lir's module docs");
    }

    public void setBillFeePaymentAndPayment(double amount, BillFee bf, Payment p) {
    }

    public double calBillPaidValue(Bill b) {
        String jpql;
        jpql = ("select sum(bfp.amount) from BillFeePayment bfp where " + " bfp.retired=:ret ") + " and bfp.billFee.bill.id=:bid ";
        Map params = new HashMap();
        params.put("ret", false);
        params.put("bid", b.getId());
        double d = getBillFeePaymentFacade().findDoubleByJpql(jpql, params);
        return d;
    }

    public BillFacade getEjbFacade() {
        return billFacade;
    }

    public void setEjbFacade(BillFacade ejbFacade) {
        this.billFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    private BillFacade getFacade() {
        return billFacade;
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

    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    // TODO(body: retention_calls_stubbed_member:calTotals)
    public void changeListener() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeListener — see lower::lir's module docs");
    }

    public String getPatientTabId() {
        return patientTabId;
    }

    public void setPatientTabId(String patientTabId) {
        this.patientTabId = patientTabId;
    }

    // TODO(annotation: Override)
    public Patient getPatient() {
        if (patient == null) {
            patient = new Patient();
            patientDetailsEditable = true;
        }
        return patient;
    }

    // TODO(annotation: Override)
    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public Doctor getReferredBy() {
        return referredBy;
    }

    public void setReferredBy(Doctor referredBy) {
        this.referredBy = referredBy;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public List<BillComponent> getLstBillComponents() {
        if (lstBillComponents == null) {
            lstBillComponents = getBillBean().billComponentsFromBillEntries(getLstBillEntries());
        }
        return lstBillComponents;
    }

    public void setLstBillComponents(List<BillComponent> lstBillComponents) {
        this.lstBillComponents = lstBillComponents;
    }

    public List<BillFee> getLstBillFees() {
        if (lstBillFees == null) {
            lstBillFees = getBillBean().billFeesFromBillEntries(getLstBillEntries());
        }
        return lstBillFees;
    }

    public void setLstBillFees(List<BillFee> lstBillFees) {
        this.lstBillFees = lstBillFees;
    }

    public List<BillItem> getLstBillItems() {
        if (lstBillItems == null) {
            lstBillItems = new ArrayList<>();
        }
        return lstBillItems;
    }

    public void setLstBillItems(List<BillItem> lstBillItems) {
        this.lstBillItems = lstBillItems;
    }

    public List<BillEntry> getLstBillEntries() {
        if (lstBillEntries == null) {
            lstBillEntries = new ArrayList<>();
        }
        return lstBillEntries;
    }

    public void setLstBillEntries(List<BillEntry> lstBillEntries) {
        this.lstBillEntries = lstBillEntries;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    @Deprecated
    public double getDiscount() {
        return discount;
    }

    @Deprecated
    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public double getVat() {
        return vat;
    }

    public void setVat(double vat) {
        this.vat = vat;
    }

    public double getVatPlusNetTotal() {
        return vatPlusNetTotal;
    }

    public void setVatPlusNetTotal(double vatPlusNetTotal) {
        this.vatPlusNetTotal = vatPlusNetTotal;
    }

    public double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(double netTotal) {
        this.netTotal = netTotal;
    }

    public double getCashPaid() {
        return cashPaid;
    }

    public void setCashPaid(double cashPaid) {
        this.cashPaid = cashPaid;
    }

    public double getCashBalance() {
        cashBalance = cashPaid - netTotal;
        return cashBalance;
    }

    public void setCashBalance(double cashBalance) {
        this.cashBalance = cashBalance;
    }

    public BillItem getCurrentBillItem() {
        if (currentBillItem == null) {
            currentBillItem = new BillItem();
        }
        return currentBillItem;
    }

    public BillItem getLastBillItem() {
        return lastBillItem;
    }

    public void setLastBillItem(BillItem lastBillItem) {
        this.lastBillItem = lastBillItem;
    }

    public void setCurrentBillItem(BillItem currentBillItem) {
        this.currentBillItem = currentBillItem;
        lastBillItem = currentBillItem;
    }

    public Integer getIndex() {
        return index;
    }

    public void setIndex(Integer index) {
        this.index = index;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public PersonFacade getPersonFacade() {
        return personFacade;
    }

    public void setPersonFacade(PersonFacade personFacade) {
        this.personFacade = personFacade;
    }

    public PatientFacade getPatientFacade() {
        return patientFacade;
    }

    public void setPatientFacade(PatientFacade patientFacade) {
        this.patientFacade = patientFacade;
    }

    public BillComponentFacade getBillComponentFacade() {
        return billComponentFacade;
    }

    public void setBillComponentFacade(BillComponentFacade billComponentFacade) {
        this.billComponentFacade = billComponentFacade;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public PatientInvestigationFacade getPatientInvestigationFacade() {
        return patientInvestigationFacade;
    }

    public void setPatientInvestigationFacade(PatientInvestigationFacade patientInvestigationFacade) {
        this.patientInvestigationFacade = patientInvestigationFacade;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public BillSearch getBillSearch() {
        return billSearch;
    }

    public void setBillSearch(BillSearch billSearch) {
        this.billSearch = billSearch;
    }

    public YearMonthDay getYearMonthDay() {
        if (yearMonthDay == null) {
            yearMonthDay = new YearMonthDay();
        }
        return yearMonthDay;
    }

    public void setYearMonthDay(YearMonthDay yearMonthDay) {
        this.yearMonthDay = yearMonthDay;
    }

    public EnumController getEnumController() {
        return enumController;
    }

    public void setEnumController(EnumController enumController) {
        this.enumController = enumController;
    }

    public InstitutionFacade getInstitutionFacade() {
        return institutionFacade;
    }

    public void setInstitutionFacade(InstitutionFacade institutionFacade) {
        this.institutionFacade = institutionFacade;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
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

    public List<Bill> completeAppointmentBill(String query) {
        List<Bill> suggestions;
        String sql;
        HashMap hm = new HashMap();
        sql = ((("select p from BilledBill p where p.retired=false and " + "p.cancelled=false and p.refunded=false and p.billType=:btp ") + " and ((p.patient.person.name)  ") + "like :q or (p.insId)  ") + "like :q) order by p.insId";
        hm.put("q", ("%" + query.toUpperCase()) + "%");
        hm.put("btp", BillType.InwardAppointmentBill);
        suggestions = getFacade().findByJpql(sql, hm);
        return suggestions;
    }

    public PatientEncounterFacade getPatientEncounterFacade() {
        return patientEncounterFacade;
    }

    public void setPatientEncounterFacade(PatientEncounterFacade patientEncounterFacade) {
        this.patientEncounterFacade = patientEncounterFacade;
    }

    public CashTransactionBean getCashTransactionBean() {
        return cashTransactionBean;
    }

    public void setCashTransactionBean(CashTransactionBean cashTransactionBean) {
        this.cashTransactionBean = cashTransactionBean;
    }

    public PaymentMethod getPaymentMethod() {
        if (paymentMethod == null) {
            paymentMethod = PaymentMethod.Agent;
        }
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public boolean isFromOpdEncounter() {
        return fromOpdEncounter;
    }

    public void setFromOpdEncounter(boolean fromOpdEncounter) {
        this.fromOpdEncounter = fromOpdEncounter;
    }

    public String getOpdEncounterComments() {
        return opdEncounterComments;
    }

    public void setOpdEncounterComments(String opdEncounterComments) {
        this.opdEncounterComments = opdEncounterComments;
    }

    public int getPatientSearchTab() {
        return patientSearchTab;
    }

    public void setPatientSearchTab(int patientSearchTab) {
        this.patientSearchTab = patientSearchTab;
    }

    public List<ItemLight> getOpdItems() {
        if (opdItems == null) {
            opdItems = fillOpdItems();
        }
        return opdItems;
    }

    // TODO(body: retention_shadowed_type_name)
    public List<ItemLight> completeOpdItemsByWord(String query) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeOpdItemsByWord — see lower::lir's module docs");
    }

    public Bill getBill() {
        if (bill == null) {
            bill = new Bill();
            Bill b = new Bill();
            bill.setBilledBill(b);
        }
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public Staff getToStaff() {
        return toStaff;
    }

    public void setToStaff(Staff toStaff) {
        this.toStaff = toStaff;
    }

    public Bill getBillPrint() {
        return billPrint;
    }

    public void setBillPrint(Bill billPrint) {
        this.billPrint = billPrint;
    }

    public List<BillComponent> getLstBillComponentsPrint() {
        return lstBillComponentsPrint;
    }

    public void setLstBillComponentsPrint(List<BillComponent> lstBillComponentsPrint) {
        this.lstBillComponentsPrint = lstBillComponentsPrint;
    }

    public List<BillFee> getLstBillFeesPrint() {
        return lstBillFeesPrint;
    }

    public void setLstBillFeesPrint(List<BillFee> lstBillFeesPrint) {
        this.lstBillFeesPrint = lstBillFeesPrint;
    }

    public List<BillItem> getLstBillItemsPrint() {
        return lstBillItemsPrint;
    }

    public void setLstBillItemsPrint(List<BillItem> lstBillItemsPrint) {
        this.lstBillItemsPrint = lstBillItemsPrint;
    }

    public List<BillEntry> getLstBillEntriesPrint() {
        return lstBillEntriesPrint;
    }

    public void setLstBillEntriesPrint(List<BillEntry> lstBillEntriesPrint) {
        this.lstBillEntriesPrint = lstBillEntriesPrint;
    }

    public int getRecurseCount() {
        return recurseCount;
    }

    public void setRecurseCount(int recurseCount) {
        this.recurseCount = recurseCount;
    }

    public List<Bill> getBillsPrint() {
        return billsPrint;
    }

    public void setBillsPrint(List<Bill> billsPrint) {
        this.billsPrint = billsPrint;
    }

    public String getReferralId() {
        return referralId;
    }

    public void setReferralId(String referralId) {
        this.referralId = referralId;
    }

    public double getOpdPaymentCredit() {
        return opdPaymentCredit;
    }

    public void setOpdPaymentCredit(double opdPaymentCredit) {
        this.opdPaymentCredit = opdPaymentCredit;
    }

    public BilledBill getOpdBill() {
        return opdBill;
    }

    public void setOpdBill(BilledBill opdBill) {
        this.opdBill = opdBill;
    }

    public PaymentFacade getPaymentFacade() {
        return PaymentFacade;
    }

    public void setPaymentFacade(PaymentFacade PaymentFacade) {
        this.PaymentFacade = PaymentFacade;
    }

    public BillFeePaymentFacade getBillFeePaymentFacade() {
        return billFeePaymentFacade;
    }

    public void setBillFeePaymentFacade(BillFeePaymentFacade billFeePaymentFacade) {
        this.billFeePaymentFacade = billFeePaymentFacade;
    }

    public Institution getCollectingCentre() {
        return collectingCentre;
    }

    public void setCollectingCentre(Institution collectingCentre) {
        this.collectingCentre = collectingCentre;
    }

    public double getReminingCashPaid() {
        return reminingCashPaid;
    }

    public void setReminingCashPaid(double reminingCashPaid) {
        this.reminingCashPaid = reminingCashPaid;
    }

    public List<String> getReferralIds() {
        return referralIds;
    }

    public void setReferralIds(List<String> referralIds) {
        this.referralIds = referralIds;
    }

    // TODO(annotation: Override)
    public boolean isPatientDetailsEditable() {
        return patientDetailsEditable;
    }

    // TODO(body: retention_shadowed_type_name)
    // TODO(annotation: Override)
    public void setPatientDetailsEditable(boolean patientDetailsEditable) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPatientDetailsEditable — see lower::lir's module docs");
    }

    public List<CollectingCenterBookSummeryRow> getBookSummeryRows() {
        return bookSummeryRows;
    }

    public void setBookSummeryRows(List<CollectingCenterBookSummeryRow> bookSummeryRows) {
        this.bookSummeryRows = bookSummeryRows;
    }

    public double getCollectingCentrePrecentage() {
        return collectingCentrePrecentage;
    }

    public void setCollectingCentrePrecentage(double collectingCentrePrecentage) {
        this.collectingCentrePrecentage = collectingCentrePrecentage;
    }

    public List<BillFee> getBillFeesForCollectingCenters() {
        return billFeesForCollectingCenters;
    }

    public void setBillFeesForCollectingCenters(List<BillFee> billFeesForCollectingCenters) {
        this.billFeesForCollectingCenters = billFeesForCollectingCenters;
    }

    public double getTotalHosFee() {
        return totalHosFee;
    }

    public void setTotalHosFee(double totalHosFee) {
        this.totalHosFee = totalHosFee;
    }

    public double getTotalCCFee() {
        return totalCCFee;
    }

    public void setTotalCCFee(double totalCCFee) {
        this.totalCCFee = totalCCFee;
    }

    public double getTotalStaffFee() {
        return totalStaffFee;
    }

    public void setTotalStaffFee(double totalStaffFee) {
        this.totalStaffFee = totalStaffFee;
    }

    public double getCcBalance() {
        return ccBalance;
    }

    public void setCcBalance(double ccBalance) {
        this.ccBalance = ccBalance;
    }

    public double getCcAvailableBalance() {
        return ccAvailableBalance;
    }

    public void setCcAvailableBalance(double ccAvailableBalance) {
        this.ccAvailableBalance = ccAvailableBalance;
    }

    public double getCcAllowedCreditLImit() {
        return ccAllowedCreditLImit;
    }

    public void setCcAllowedCreditLImit(double ccAllowedCreditLImit) {
        this.ccAllowedCreditLImit = ccAllowedCreditLImit;
    }

    public double getCcMaxCreditLimit() {
        return ccMaxCreditLimit;
    }

    public void setCcMaxCreditLimit(double ccMaxCreditLimit) {
        this.ccMaxCreditLimit = ccMaxCreditLimit;
    }

    // TODO(annotation: Override)
    public void listnerForPaymentMethodChange() {
        paymentMethod = PaymentMethod.Agent;
    }

    public String getExternalDoctor() {
        return externalDoctor;
    }

    public void setExternalDoctor(String externalDoctor) {
        this.externalDoctor = externalDoctor;
    }

    public boolean isCcBillSettlingStarted() {
        return ccBillSettlingStarted.get();
    }

    public void setCcBillSettlingStarted(boolean ccBillSettlingStarted) {
        this.ccBillSettlingStarted.set(ccBillSettlingStarted);
    }

    public class CollectingCenterBookSummeryRow {
        private String bookName;
        private Integer bookNumber;

        public String getBookName() {
            return bookName;
        }

        public void setBookName(String bookName) {
            this.bookName = bookName;
        }

        public Integer getBookNumber() {
            return bookNumber;
        }

        public void setBookNumber(Integer bookNumber) {
            this.bookNumber = bookNumber;
        }
    }
}
