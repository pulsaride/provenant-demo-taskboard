package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.core.entity.Bill; import com.divudi.core.entity.BillComponent; import com.divudi.core.entity.BillEntry; import com.divudi.core.entity.BillFee; import com.divudi.core.entity.BillFeePayment; import com.divudi.core.entity.BillItem; import com.divudi.core.entity.BillSession; import com.divudi.core.entity.BilledBill; import com.divudi.core.entity.Category; import com.divudi.core.entity.Department; import com.divudi.core.entity.Doctor; import com.divudi.core.entity.Institution; import com.divudi.core.entity.Item; import com.divudi.core.entity.Patient; import com.divudi.core.entity.PaymentScheme; import com.divudi.core.entity.PreBill; import com.divudi.core.entity.Staff; import com.divudi.core.entity.Token;

import com.divudi.adapters.out.legacy.bean.hr.WorkingTimeController;
import com.divudi.adapters.out.legacy.bean.membership.MembershipSchemeController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.ItemLight;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.domain.core.data.dataStructure.YearMonthDay;
import com.divudi.core.entity.hr.WorkingTime;
import com.divudi.adapters.out.legacy.core.facade.BillComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeePaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.BillSessionFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.TokenFacade;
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
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithPatient;
import com.divudi.adapters.out.legacy.bean.common.ItemApplicationController;
import com.divudi.adapters.out.legacy.bean.common.OpdTokenController;
import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController;
import com.divudi.adapters.out.legacy.bean.common.ServiceSessionFunctions;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class OpdPreBillController implements Serializable, ControllerWithPatient {

    public OpdPreBillController() {
    }

    @Autowired
    @Lazy
    private CashTransactionBean cashTransactionBean;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    TokenFacade tokenFacade;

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
    BillFeePaymentFacade billFeePaymentFacade;

    @Autowired
    @Lazy
    BillEjb billEjb;

    @Inject
    private BillBeanController billBean;

    @Inject
    SessionController sessionController;

    @Inject
    ItemApplicationController itemApplicationController;

    @Inject
    PaymentSchemeController paymentSchemeController;

    @Inject
    private EnumController enumController;

    @Inject
    private OpdPreBillController opdPreBillController;

    @Inject
    ItemMappingController itemMappingController;

    @Inject
    ItemController itemController;

    @Inject
    SearchController searchController;

    @Inject
    WorkingTimeController workingTimeController;

    @Inject
    OpdTokenController opdTokenController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    DepartmentController departmentController;

    List<Bill> bills;

    Bill bill;

    private ItemLight itemLight;

    boolean foreigner = false;

    Date sessionDate;

    String strTenderedValue;

    private YearMonthDay yearMonthDay;

    private PaymentMethodData paymentMethodData;

    private static final long serialVersionUID = 1L;

    private boolean printPreview;

    private SearchKeyword searchKeyword;

    private PaymentScheme paymentScheme;

    private PaymentMethod paymentMethod;

    private Patient patient;

    private Doctor referredBy;

    private Institution referredByInstitution;

    String referralId;

    private Institution creditCompany;

    private Staff staff;

    Staff toStaff;

    private double total;

    private double discount;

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

    Bill billPrint;

    List<Bill> billsPrint;

    private List<BillComponent> lstBillComponentsPrint;

    private List<BillFee> lstBillFeesPrint;

    private List<BillItem> lstBillItemsPrint;

    private List<BillEntry> lstBillEntriesPrint;

    List<BillFeePayment> billFeePayments;

    private List<ItemLight> opdItems;

    private boolean patientDetailsEditable;

    private List<Staff> currentlyWorkingStaff;

    private Staff selectedCurrentlyWorkingStaff;

    private Token token;

    private List<ItemLight> departmentOpdItems;

    private List<Department> opdItemDepartments;

    private Department selectedOpdItemDepartment;

    @Autowired
    @Lazy
    StaffService staffBean;

    private PreBill batchBill;

    @Inject
    private BillSearch billSearch;

    int recurseCount = 0;

    List<BillSession> billSessions;

    @Autowired
    @Lazy
    BillSessionFacade billSessionFacade;

    @Inject
    ServiceSessionFunctions serviceSessionBean;

    @Inject
    PriceMatrixController priceMatrixController;

    @Inject
    MembershipSchemeController membershipSchemeController;

    BillItem lastBillItem;
    // TODO(methods_dropped_legacy_signature: fillBillSessions, onTabChange)

    public double getCashRemain() {
        return cashRemain;
    }

    public void setCashRemain(double cashRemain) {
        this.cashRemain = cashRemain;
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Item> completeOpdItems(String query) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeOpdItems — see lower::lir's module docs");
    }

    @Override
    public void toggalePatientEditable() {
        patientDetailsEditable = !patientDetailsEditable;
    }

    // TODO(body: retention_unresolved_type_name)
    public List<ItemLight> fillOpdItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillOpdItems — see lower::lir's module docs");
    }

    public void departmentChanged() {
        if (selectedOpdItemDepartment == null) {
            departmentOpdItems = getOpdItems();
        } else {
            departmentOpdItems = filterItemLightesByDepartment(getOpdItems(), getSelectedOpdItemDepartment());
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillOpdItemDepartments(List<ItemLight> itemLightsToAddDepartments) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillOpdItemDepartments — see lower::lir's module docs");
    }

    private List<ItemLight> filterItemLightesByDepartment(List<ItemLight> ils, Department dept) {
        boolean listItemsByDepartment = configOptionApplicationController.getBooleanValueByKey("List OPD Items by Department", false);
        if (!listItemsByDepartment) {
            return ils;
        }
        List<ItemLight> tils = new ArrayList<>();
        for (ItemLight il : ils) {
            if (il.getDepartmentId() == null) {
                continue;
            }
            if (il.getDepartmentId().equals(dept.getId())) {
                tils.add(il);
            }
        }
        return tils;
    }

    public void clear() {
        opdBill = new BilledBill();
        printPreview = false;
        opdPaymentCredit = 0.0;
        comment = null;
        searchController.createTableByKeywordToPayBills();
    }

    public void clearPharmacy() {
        opdBill = new BilledBill();
        printPreview = false;
        opdPaymentCredit = 0.0;
        comment = null;
        searchController.createTablePharmacyCreditToPayBills();
    }

    public void createBillFeePayments() {
        Date startTime = new Date();
        billFeePayments = new ArrayList<>();
        String sql;
        Map m = new HashMap();

        sql = "select bfp from BillFeePayment bfp where "
                + "bfp.retired=false "
                + "and bfp.createdAt between :fd and :td ";

        if (getSearchKeyword() != null && getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().isEmpty()) {
            sql += "and bfp.creater.webUserPerson.name like :patientName ";
            m.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword() != null && getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().isEmpty()) {
            sql += "and bfp.billFee.bill.deptId like :billNo ";
            m.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword() != null && getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().isEmpty()) {
            sql += "and ((bfp.billFee.bill.netTotal) like :netTotal) ";
            m.put("netTotal", "%" + getSearchKeyword().getNetTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword() != null && getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().isEmpty()) {
            sql += "and ((bfp.billFee.bill.balance) like :total) ";
            m.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        sql += "order by bfp.billFee.bill.deptId";

        m.put("fd", fromDate);
        m.put("td", toDate);

        billFeePayments = getBillFeePaymentFacade().findByJpql(sql, m);
    }

    public void clearPreBillSearchData() {
        getSearchKeyword().setPatientName(null);
        getSearchKeyword().setPatientPhone(null);
        getSearchKeyword().setTotal(null);
        getSearchKeyword().setNetTotal(null);
        getSearchKeyword().setBillNo(null);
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

    public String getStrTenderedValue() {
        return strTenderedValue;
    }

    public void setStrTenderedValue(String strTenderedValue) {
        this.strTenderedValue = strTenderedValue;
        try {
            cashPaid = Double.parseDouble(strTenderedValue);
        } catch (NumberFormatException e) {
            //////// // System.out.println("Error in converting tendered value. \n " + e.getMessage());
        }
    }

    public Title[] getTitle() {
        return Title.values();
    }

    public Sex[] getSex() {
        return Sex.values();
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
        if (configOptionApplicationController.getBooleanValueByKey("Save the Patient with Patient Status")) {
            if (patient != null) {
                foreigner = patient.getPerson().isForeigner();
            }
        }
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

    private void savePatient() {
        if (getPatient().getId() == null) {
            getPatient().setCreater(getSessionController().getLoggedUser());
            getPatient().setCreatedAt(new Date());
            getPatient().getPerson().setCreater(getSessionController().getLoggedUser());
            getPatient().getPerson().setCreatedAt(new Date());
            // Person is persisted by the cascade from Patient.person (cascade = ALL) in the
            // create below. Persisting it separately here leaves an unreferenced duplicate
            // PERSON row (#23887).
            getPatientFacade().create(getPatient());
        } else {
            getPatientFacade().edit(getPatient());
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public boolean putToBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for putToBills — see lower::lir's module docs");
    }

    public void setPrintigBill() {
        billPrint = bill;
        billsPrint = bills;
        lstBillComponentsPrint = lstBillComponents;
        lstBillEntriesPrint = lstBillEntries;
        lstBillFeesPrint = lstBillFees;
        lstBillItemsPrint = lstBillItems;
    }

    private Patient savePatient(Patient p) {
        if (p == null) {
            return null;
        }
        if (p.getPerson() == null) {
            return null;
        }

        if (p.getPerson().getId() == null) {
            p.getPerson().setCreater(sessionController.getLoggedUser());
            p.getPerson().setCreatedAt(new Date());
            if (p.getId() != null) {
                // Existing patient: the patient is merged below, which cascades a merge, so a
                // brand-new person still has to be persisted here.
                personFacade.create(p.getPerson());
            }
            // New patient: the person is persisted by the cascade from patientFacade.create(p)
            // below. Persisting it here too leaves an unreferenced duplicate PERSON row
            // (#23887).
        } else {
            personFacade.edit(p.getPerson());
        }

        if (p.getId() == null) {
            p.setCreater(sessionController.getLoggedUser());
            p.setCreatedAt(new Date());
            patientFacade.create(p);
        } else {
            patientFacade.edit(p);
        }

        return p;
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleBill — see lower::lir's module docs");
    }

    public void markToken(Bill b) {
        Token t = getToken();
        if (t == null) {
            return;
        }
        t.setBill(b);
        t.setCalled(true);
        t.setCalledAt(new Date());
        t.setInProgress(false);
        t.setCompleted(false);
        opdTokenController.saveToken(t);
    }

    public boolean checkBillValues(Bill b) {
        if (getSessionController().getApplicationPreference().isPartialPaymentOfOpdBillsAllowed()) {
            return false;
        }

        Double[] billItemValues = billBean.fetchBillItemValues(b);
        double billItemTotal = billItemValues[0];
        double billItemDiscount = billItemValues[1];
        double billItemNetTotal = billItemValues[2];

        if (billItemTotal != b.getTotal() || billItemDiscount != b.getDiscount() || billItemNetTotal != b.getNetTotal()) {
            return true;
        }

        Double[] billFeeValues = billBean.fetchBillFeeValues(b);
        double billFeeTotal = billFeeValues[0];
        double billFeeDiscount = billFeeValues[1];
        double billFeeNetTotal = billFeeValues[2];

        if (billFeeTotal != b.getTotal() || billFeeDiscount != b.getDiscount() || billFeeNetTotal != b.getNetTotal()) {
            return true;
        }

        return false;
    }

    // TODO(body: retention_unresolved_type_name)
    public void checkBillValues() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkBillValues — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void saveBillItemSessions() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillItemSessions — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void saveBatchBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBatchBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancellAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancellAll — see lower::lir's module docs");
    }

    public void dateChangeListen() {
        getPatient().getPerson().setDob(CommonFunctions.guessDob(yearMonthDay));
    }

    private PreBill saveBill(Department bt, PreBill updatingPreBill) {
        updatingPreBill.setBillType(BillType.OpdPreBill);
        updatingPreBill.setBillTypeAtomic(BillTypeAtomic.OPD_BILL_TO_COLLECT_PAYMENT_AT_CASHIER);
        updatingPreBill.setDepartment(getSessionController().getDepartment());
        updatingPreBill.setInstitution(getSessionController().getInstitution());
        updatingPreBill.setToDepartment(bt);
        updatingPreBill.setToInstitution(bt.getInstitution());

        updatingPreBill.setFromDepartment(getSessionController().getLoggedUser().getDepartment());
        updatingPreBill.setFromInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());

        updatingPreBill.setStaff(staff);
        updatingPreBill.setToStaff(toStaff);
        updatingPreBill.setFromStaff(selectedCurrentlyWorkingStaff);

        updatingPreBill.setReferredBy(referredBy);
        updatingPreBill.setReferenceNumber(referralId);
        updatingPreBill.setReferredByInstitution(referredByInstitution);
        //updatingPreBill.setCreditCompany(creditCompany);
        updatingPreBill.setComments(comment);
        updatingPreBill.setIpOpOrCc("OP");
        //getBillBean().setPaymentMethodData(updatingPreBill, paymentMethod, getPaymentMethodData());

        updatingPreBill.setBillDate(new Date());
        updatingPreBill.setBillTime(new Date());
        updatingPreBill.setPatient(getPatient());

//        updatingPreBill.setMembershipScheme(membershipSchemeController.fetchPatientMembershipScheme(getPatient(), getSessionController().getApplicationPreference().isMembershipExpires()));
        //updatingPreBill.setPaymentScheme(getPaymentScheme());
        //updatingPreBill.setPaymentMethod(paymentMethod);
        updatingPreBill.setCreatedAt(new Date());
        updatingPreBill.setCreater(getSessionController().getLoggedUser());

        //SETTING INS ID
        recurseCount = 0;
        String insId = generateBillNumberInsId(updatingPreBill);

        if (insId.equals("")) {
            return null;
        }
        updatingPreBill.setInsId(insId);
        if (updatingPreBill.getId() == null) {
            getFacade().create(updatingPreBill);
        } else {
            getFacade().edit(updatingPreBill);
        }

        //Department ID (DEPT ID)
        String deptId = getBillNumberGenerator().departmentBillNumberGenerator(updatingPreBill.getDepartment(), updatingPreBill.getToDepartment(), updatingPreBill.getBillType(), BillClassType.PreBill);
        updatingPreBill.setDeptId(deptId);

        updatingPreBill.setSessionId(getBillNumberGenerator().generateDailyBillNumberForOpd(updatingPreBill.getDepartment()));

        if (updatingPreBill.getId() == null) {
            getFacade().create(updatingPreBill);
        } else {
            getFacade().edit(updatingPreBill);
        }
        return updatingPreBill;
    }

    private String generateBillNumberInsId(Bill bill) {
        String insId = getBillNumberGenerator().institutionBillNumberGenerator(bill.getInstitution(), bill.getToDepartment(), bill.getBillType(), BillClassType.BilledBill, BillNumberSuffix.NONE);
        return insId;
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean checkPatientAgeSex() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkPatientAgeSex — see lower::lir's module docs");
    }

    private boolean institutionReferranceNumberExist() {
        String jpql;
        HashMap m = new HashMap();
        jpql = ("Select b from Bill b where " + "b.retired = false and ") + "(b.referenceNumber) =:rid ";
        m.put("rid", referralId.toUpperCase());
        List<Bill> tempBills = getFacade().findByJpql(jpql, m);
        if ((tempBills == null) || tempBills.isEmpty()) {
            return false;
        }
        return true;
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean errorCheck() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for errorCheck — see lower::lir's module docs");
    }

    public String navigateToBillingForCashierFromMenu() {
        if (patient == null) {
            JsfUtil.addErrorMessage("No patient selected");
            patient = new Patient();
            patientDetailsEditable = true;
        }
        opdPreBillController.prepareNewBill();
        opdPreBillController.setPatient(getPatient());
        return "/opd/opd_pre_bill?faces-redirect=true";
    }

    public String navigateToBillingForCashierFromMembership(Patient pt, PaymentScheme ps) {
        if (pt == null) {
            JsfUtil.addErrorMessage("No Patient Selected");
            return "";
        }
        if (ps == null) {
            JsfUtil.addErrorMessage("No Membership");
            return "";
        }
        if (patient == null) {
            JsfUtil.addErrorMessage("No patient selected");
            patient = new Patient();
            patientDetailsEditable = true;
        }
        opdPreBillController.prepareNewBill();
        patient = pt;
        paymentScheme = ps;
        opdPreBillController.setPatient(getPatient());
        return "/opd/opd_pre_bill?faces-redirect=true";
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

    // TODO(body: retention_unresolved_type_name)
    public void addToBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addToBill — see lower::lir's module docs");
    }

    public void clearBillItemValues() {
        currentBillItem = null;
        recreateBillItems();
        setItemLight(itemLight);
    }

    // TODO(body: retention_calls_stubbed_member:calTotals)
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

    // TODO(body: retention_unresolved_type_name)
    public void calTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calTotals — see lower::lir's module docs");
    }

    public void reloadCurrentlyWorkingStaff() {
        List<WorkingTime> wts = workingTimeController.findCurrentlyActiveWorkingTimes();
        currentlyWorkingStaff = new ArrayList<>();
        selectedCurrentlyWorkingStaff = null;
        if (wts == null) {
            return;
        }
        for (WorkingTime wt : wts) {
            if (wt.getStaffShift() != null && wt.getStaffShift().getStaff() != null) {
                currentlyWorkingStaff.add(wt.getStaffShift().getStaff());
                selectedCurrentlyWorkingStaff = wt.getStaffShift().getStaff();
            }
        }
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

    // TODO(body: retention_calls_stubbed_member:clearBillValues)
    public void prepareNewBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareNewBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearBillValues)
    public void makeNull() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for makeNull — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void addStaffToBillFees(List<BillFee> tmpBfs) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addStaffToBillFees — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:calTotals)
    public void removeBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void recreateList(BillEntry r) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for recreateList — see lower::lir's module docs");
    }

    // onTabChange() not reproduced: its real signature needs org.primefaces.event.TabChangeEvent — no equivalent in the target stack.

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

    @Override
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

    public double getDiscount() {
        return discount;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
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
            currentBillItem.setQty(1.0);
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

    @Override
    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public List<Staff> getCurrentlyWorkingStaff() {
        if (currentlyWorkingStaff == null) {
            reloadCurrentlyWorkingStaff();
        }
        return currentlyWorkingStaff;
    }

    public void setCurrentlyWorkingStaff(List<Staff> currentlyWorkingStaff) {
        this.currentlyWorkingStaff = currentlyWorkingStaff;
    }

    public Staff getSelectedCurrentlyWorkingStaff() {
        return selectedCurrentlyWorkingStaff;
    }

    public void setSelectedCurrentlyWorkingStaff(Staff selectedCurrentlyWorkingStaff) {
        this.selectedCurrentlyWorkingStaff = selectedCurrentlyWorkingStaff;
    }

    @Override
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

    public List<BillFeePayment> getBillFeePayments() {
        if (billFeePayments == null) {
            billFeePayments = new ArrayList<>();
        }
        return billFeePayments;
    }

    public void setBillFeePayments(List<BillFeePayment> billFeePayments) {
        this.billFeePayments = billFeePayments;
    }

    public BillFeePaymentFacade getBillFeePaymentFacade() {
        return billFeePaymentFacade;
    }

    public void setBillFeePaymentFacade(BillFeePaymentFacade billFeePaymentFacade) {
        this.billFeePaymentFacade = billFeePaymentFacade;
    }

    public List<ItemLight> getOpdItems() {
        if (opdItems == null) {
            opdItems = fillOpdItems();
        }
        return opdItems;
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

    @Override
    public boolean isPatientDetailsEditable() {
        return patientDetailsEditable;
    }

    @Override
    public void setPatientDetailsEditable(boolean patientDetailsEditable) {
        this.patientDetailsEditable = patientDetailsEditable;
    }

    public SearchKeyword getSearchKeyword() {
        if (searchKeyword == null) {
            searchKeyword = new SearchKeyword();
        }
        return searchKeyword;
    }

    public void setSearchKeyword(SearchKeyword searchKeyword) {
        this.searchKeyword = searchKeyword;
    }

    public Token getToken() {
        return token;
    }

    public void setToken(Token token) {
        this.token = token;
    }

    public PreBill getBatchBill() {
        return batchBill;
    }

    public void setBatchBill(PreBill batchBill) {
        this.batchBill = batchBill;
    }

    public List<ItemLight> getDepartmentOpdItems() {
        if (departmentOpdItems == null) {
            getOpdItems();
            departmentOpdItems = filterItemLightesByDepartment(getOpdItems(), getSelectedOpdItemDepartment());
        }
        return departmentOpdItems;
    }

    public void setDepartmentOpdItems(List<ItemLight> departmentOpdItems) {
        this.departmentOpdItems = departmentOpdItems;
    }

    public List<Department> getOpdItemDepartments() {
        if (opdItemDepartments == null) {
            getOpdItems();
        }
        return opdItemDepartments;
    }

    public void setOpdItemDepartments(List<Department> opdItemDepartments) {
        this.opdItemDepartments = opdItemDepartments;
    }

    public Department getSelectedOpdItemDepartment() {
        if (selectedOpdItemDepartment == null) {
            if (opdItemDepartments != null && !opdItemDepartments.isEmpty()) {
                selectedOpdItemDepartment = opdItemDepartments.get(0);
            }
        }
        return selectedOpdItemDepartment;
    }

    public void setSelectedOpdItemDepartment(Department selectedOpdItemDepartment) {
        this.selectedOpdItemDepartment = selectedOpdItemDepartment;
    }

    @Override
    public void listnerForPaymentMethodChange() {
    }
}
