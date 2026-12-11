package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.domain.core.data.dataStructure.YearMonthDay;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillComponent;
import com.divudi.core.entity.BillEntry;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.MedicalPackage;
import com.divudi.core.entity.Packege;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.BillComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.BillSessionFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.CashTransactionBean;
import com.divudi.adapters.out.legacy.ejb.ServiceSessionBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.AuditEventApplicationController;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithPatient;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class BillPackageMedicalController implements Serializable, ControllerWithPatient {

    public BillPackageMedicalController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    private AuditEventApplicationController auditEventApplicationController;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    private boolean printPreview;

    private String patientTabId = "tabNewPt";

    private YearMonthDay yearMonthDay;

    private PaymentScheme paymentScheme;

    private Patient patient;

    private Doctor referredBy;

    private Institution creditCompany;

    private Staff staff;

    private double total;

    private double discount;

    private double netTotal;

    private double cashPaid;

    private double cashBalance;

    double billedBillTotal;

    double canceledBillTotal;

    double refundedBillTotal;

    private BillItem currentBillItem;

    private List<BillComponent> lstBillComponents;

    private List<BillFee> lstBillFees;

    private List<BillItem> lstBillItems;

    private List<BillEntry> lstBillEntries;

    private Integer index;

    private boolean patientDetailsEditable;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    @Inject
    private BillBeanController billBean;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private BillComponentFacade billComponentFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    private Patient tmpPatient;

    List<Bill> bills;

    List<BillItem> billedBillItemLst;

    List<BillItem> canceledBillItemLst;

    List<BillItem> refundedBillItemLst;

    @Inject
    private BillSearch billSearch;

    PaymentMethodData paymentMethodData;

    @Temporal(value = TemporalType.TIMESTAMP)
    Date frmDate;

    @Temporal(value = TemporalType.TIMESTAMP)
    Date toDate;

    List<BillItem> billItems;

    Institution institution;

    Item ServiceItem;

    @Autowired
    @Lazy
    CashTransactionBean cashTransactionBean;

    @Autowired
    @Lazy
    BillSessionFacade billSessionFacade;

    @Autowired
    @Lazy
    ServiceSessionBean serviceSessionBean;

    PaymentMethod paymentMethod;

    @Inject
    PaymentSchemeController paymentSchemeController;
    // TODO(methods_dropped_legacy_signature: onTabChange)

    public void makeNull() {
        billItems = null;
        currentBillItem = null;
        total = 0.0;
    }

    @Override
    public void toggalePatientEditable() {
        patientDetailsEditable = !patientDetailsEditable;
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

    public BillSessionFacade getBillSessionFacade() {
        return billSessionFacade;
    }

    public void setBillSessionFacade(BillSessionFacade billSessionFacade) {
        this.billSessionFacade = billSessionFacade;
    }

    public CashTransactionBean getCashTransactionBean() {
        return cashTransactionBean;
    }

    public void setCashTransactionBean(CashTransactionBean cashTransactionBean) {
        this.cashTransactionBean = cashTransactionBean;
    }

    public void cancellAll() {
        Bill tmp = new CancelledBill();
        tmp.setCreatedAt(new Date());
        tmp.setCreater(getSessionController().getLoggedUser());
        getBillFacade().create(tmp);

        Bill billedBill = null;
        for (Bill b : bills) {
            billedBill = b.getBackwardReferenceBill();
            getBillSearch().setBill((BilledBill) b);
            getBillSearch().setPaymentMethod(b.getPaymentMethod());
            getBillSearch().setComment("Batch Cancell");
            //////// // System.out.println("ggg : " + getBillSearch().getComment());
            getBillSearch().cancelOpdBill();
        }

        tmp.copy(billedBill);
        tmp.setBilledBill(billedBill);

        WebUser wb = getCashTransactionBean().saveBillCashOutTransaction(tmp, getSessionController().getLoggedUser());
        getSessionController().setLoggedUser(wb);
    }

    public Title[] getTitle() {
        return Title.values();
    }

    public Sex[] getSex() {
        return Sex.values();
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
        if (getPatientTabId().equals("tabNewPt")) {
            getPatient().setCreater(getSessionController().getLoggedUser());
            getPatient().setCreatedAt(new Date());

            getPatient().getPerson().setCreater(getSessionController().getLoggedUser());
            getPatient().getPerson().setCreatedAt(new Date());

            // Patient.person is cascade = ALL, so creating the patient also saves its person (#23900).
            getPatientFacade().create(getPatient());
            tmpPatient = getPatient();

        } else if (getPatientTabId().equals("tabSearchPt")) {
            tmpPatient = getPatient();
        }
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
            // A new patient's create below saves its person through the cascade on Patient.person;
            // persisting it here as well wrote a second, unreferenced PERSON row (#23900).
            if (p.getId() != null) {
                personFacade.create(p.getPerson());
            }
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

    public void putToBills() {
        bills = new ArrayList<>();
        Set<Department> billDepts = new HashSet<>();
        for (BillEntry e : lstBillEntries) {
            billDepts.add(e.getBillItem().getItem().getDepartment());

        }
        for (Department d : billDepts) {
            BilledBill myBill = new BilledBill();

            saveBill(d, myBill);

            List<BillEntry> tmp = new ArrayList<>();
            for (BillEntry e : lstBillEntries) {

                if (Objects.equals(e.getBillItem().getItem().getDepartment().getId(), d.getId())) {
                    getBillBean().saveBillItem(myBill, e, getSessionController().getLoggedUser());
                    // getBillBean().calculateBillItem(myBill, e);
                    tmp.add(e);
                }
            }
            //////// // System.out.println("555");
            getBillBean().calculateBillItems(myBill, tmp);
            bills.add(myBill);
        }
    }

    public String navigateToMedicalPakageBillingFromMenu() {
        clearBillValues();
        setPatient(getPatient());

        return "/opd_bill_package_medical";
    }

    public void settleBill() {
        if (errorCheck()) {
            return;
        }
        savePatient(getPatient());
        if (getBillBean().calculateNumberOfBillsPerOrder(getLstBillEntries()) == 1) {
            BilledBill temp = new BilledBill();
            Bill b = saveBill(lstBillEntries.get(0).getBillItem().getItem().getDepartment(), temp);
            getBillBean().saveBillItems(b, getLstBillEntries(), getSessionController().getLoggedUser());
            getBillBean().calculateBillItems(b, getLstBillEntries());
            getBills().add(b);

        } else {
            //    //////// // System.out.println("11");
            putToBills();
            //   //////// // System.out.println("22");
        }

        saveBatchBill();
        saveBillItemSessions();

        clearBillItemValues();
        //////// // System.out.println("33");
        JsfUtil.addSuccessMessage("Bill Saved");
        printPreview = true;
    }

    public ServiceSessionBean getServiceSessionBean() {
        return serviceSessionBean;
    }

    public void setServiceSessionBean(ServiceSessionBean serviceSessionBean) {
        this.serviceSessionBean = serviceSessionBean;
    }

    private void saveBillItemSessions() {
        for (BillEntry be : lstBillEntries) {
            be.getBillItem().setBillSession(getServiceSessionBean().createBillSession(be.getBillItem()));

            if (be.getBillItem().getBillSession() != null) {
                getBillSessionFacade().create(be.getBillItem().getBillSession());

            }

        }
    }

    private void saveBatchBill() {
        Bill tmp = new BilledBill();
        tmp.setBillType(BillType.OpdBathcBill);
        tmp.setPaymentScheme(paymentScheme);
        tmp.setPaymentMethod(paymentMethod);
        tmp.setCreatedAt(new Date());
        tmp.setCreater(getSessionController().getLoggedUser());
        getBillFacade().create(tmp);

        double dbl = 0;
        for (Bill b : bills) {
            b.setBackwardReferenceBill(tmp);
            dbl += b.getNetTotal();
            getBillFacade().edit(b);

            tmp.getForwardReferenceBills().add(b);
        }

        tmp.setNetTotal(dbl);
        getBillFacade().edit(tmp);

        WebUser wb = getCashTransactionBean().saveBillCashInTransaction(tmp, getSessionController().getLoggedUser());
        getSessionController().setLoggedUser(wb);
    }

    @Override
    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    @Override
    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    private Bill saveBill(Department bt, BilledBill temp) {
        //getCurrent().setCashBalance(cashBalance);
        //getCurrent().setCashPaid(cashPaid);
        //  temp.setBillType(bt);
        temp.setBillType(BillType.OpdBill);

        temp.setBillPackege(currentBillItem.getItem());

        temp.setDepartment(getSessionController().getLoggedUser().getDepartment());
        temp.setInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());

        temp.setToDepartment(bt);
        temp.setToInstitution(bt.getInstitution());

        temp.setFromDepartment(getSessionController().getLoggedUser().getDepartment());
        temp.setFromInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());

        temp.setStaff(staff);
        temp.setReferredBy(referredBy);
        //System.err.println("aaaa : " + getCreditCompany());
        temp.setCreditCompany(getCreditCompany());

        getBillBean().setPaymentMethodData(temp, getPaymentMethod(), getPaymentMethodData());

        temp.setBillDate(new Date());
        temp.setBillTime(new Date());
        temp.setPatient(tmpPatient);
//        temp.setPatientEncounter(patientEncounter);
        temp.setPaymentScheme(getPaymentScheme());
        temp.setPaymentMethod(paymentMethod);
        temp.setCreatedAt(new Date());
        temp.setCreater(getSessionController().getLoggedUser());
        temp.setDeptId(getBillNumberBean().departmentBillNumberGenerator(temp.getDepartment(), temp.getToDepartment(), temp.getBillType(), BillClassType.BilledBill));
        temp.setInsId(getBillNumberBean().institutionBillNumberGenerator(temp.getInstitution(), temp.getToDepartment(), temp.getBillType(), BillClassType.BilledBill, BillNumberSuffix.PACK));

        if (temp.getId() == null) {
            getFacade().create(temp);
        }
        return temp;
    }

    public PaymentSchemeController getPaymentSchemeController() {
        return paymentSchemeController;
    }

    public void setPaymentSchemeController(PaymentSchemeController paymentSchemeController) {
        this.paymentSchemeController = paymentSchemeController;
    }

    private boolean errorCheck() {
        if (getPatientTabId().equals("tabNewPt")) {

            if (getPatient().getPerson().getName() == null || getPatient().getPerson().getName().trim().isEmpty() || getPatient().getPerson().getSex() == null || getPatient().getPerson().getDob() == null) {
                JsfUtil.addErrorMessage("Can not bill without Patient Name, Age or Sex.");
                return true;
            }

            if (!Person.checkAgeSex(getPatient().getPerson().getDob(), getPatient().getPerson().getSex(), getPatient().getPerson().getTitle())) {
                JsfUtil.addErrorMessage("Check Title,Age,Sex");
                return true;
            }

            if (getPatient().getPerson().getPhone().isEmpty()) {
                JsfUtil.addErrorMessage("Phone Number is Required it should be fill");
                return true;
            }

        }
        if (getLstBillEntries().isEmpty()) {
            JsfUtil.addErrorMessage("No investigations are added to the bill to settle");
            return true;
        }

        if (getPaymentMethod() == null) {
            return true;
        }

        if (getPaymentSchemeController().checkPaymentMethodError(getPaymentMethod(), getPaymentMethodData())) {
            return true;
        }

//        if (paymentScheme.getPaymentMethod() == PaymentMethod.Cash) {
//            if (cashPaid == 0.0) {
//                JsfUtil.addErrorMessage("Please select tendered amount correctly");
//                return true;
//            }
//            if (cashPaid < getNetTotal()) {
//                JsfUtil.addErrorMessage("Please select tendered amount correctly");
//                return true;
//            }
//        }
        return false;
    }

    private void addEntry(BillItem bi) {
        if (bi == null) {
            JsfUtil.addErrorMessage("Nothing to add");
            return;
        }
        if (bi.getItem() == null) {
            JsfUtil.addErrorMessage("Please select an investigation");
            return;
        }

        BillEntry addingEntry = new BillEntry();
        addingEntry.setBillItem(bi);
        addingEntry.setLstBillComponents(getBillBean().billComponentsFromBillItem(bi));
        addingEntry.setLstBillFees(getBillBean().billFeefromBillItemMedicalPackage(bi, currentBillItem.getItem()));
        addingEntry.setLstBillSessions(getBillBean().billSessionsfromBillItem(bi));
        getLstBillEntries().add(addingEntry);
        bi.setRate(getBillBean().billItemRate(addingEntry));
        bi.setQty(1.0);
        bi.setNetValue(bi.getRate() * bi.getQty()); // Price == Rate as Qty is 1 here

        calTotals();
        if (bi.getNetValue() == 0.0) {
            JsfUtil.addErrorMessage("Please enter the rate");
            return;
        }
        //      clearBillItemValues();
        recreateBillItems();
    }

    public void addToBill() {
        if (getLstBillEntries().size() > 0) {
            JsfUtil.addErrorMessage("You can not add more than on package at a time create new bill");
            return;
        }

        List<Item> itemList = getBillBean().itemFromMedicalPackage(currentBillItem.getItem());
        setCreditCompany(getCurrentBillItem().getItem().getForInstitution());
        for (Item i : itemList) {
            if (i.getDepartment() == null) {
                JsfUtil.addErrorMessage("Under administration, add a Department for item " + i.getName());
                return;
            }

            BillItem tmp = new BillItem();
            tmp.setItem(i);
            addEntry(tmp);

        }

        //JsfUtil.addSuccessMessage("Item Added");
    }

    public void createBillItems(Item item) {
        String sql;
        Map m = new HashMap();
        sql = "select b from BillItem b"
                + " where b.bill.billType =:billType "
                + " and b.bill.createdAt between :fromDate and :toDate "
                + " and b.retired=false "
                + " and b.bill.retired=false "
                + " and type(b.bill.billPackege)=:class ";

        if (getCurrentBillItem().getItem() != null) {
            sql += " and b.bill.billPackege=:item ";
            m.put("item", getCurrentBillItem().getItem());
        }

        if (institution != null) {
            sql += " and b.bill.billPackege.forInstitution=:ins ";
            m.put("ins", institution);
        }

        if (ServiceItem != null) {
            sql += " and b.item=:item ";
            m.put("item", ServiceItem);
        }

        m.put("class", item.getClass());
        m.put("billType", BillType.OpdBill);
        m.put("toDate", toDate);
        m.put("fromDate", frmDate);

        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        total = 0.0;
        for (BillItem bi : billItems) {
            total += bi.getNetValue();
            ////// // System.out.println("total = " + total);
            ////// // System.out.println("bi.getNetValue() = " + bi.getNetValue());
        }
    }

    public List<BillItem> createBillItems(Item item, Bill bill) {
        String sql;
        Map m = new HashMap();
        sql = ((((("select b from BillItem b" + " where b.bill.billType =:billType ") + " and type(b.bill)=:class") + " and b.bill.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.bill.retired=false ") + " and type(b.bill.billPackege)=:class ";
        if (getCurrentBillItem().getItem() != null) {
            sql += " and b.bill.billPackege=:item ";
            m.put("item", getCurrentBillItem().getItem());
        }
        if (institution != null) {
            sql += " and b.bill.billPackege.forInstitution=:ins ";
            m.put("ins", institution);
        }
        if (ServiceItem != null) {
            sql += " and b.item=:item ";
            m.put("item", ServiceItem);
        }
        m.put("class", item.getClass());
        m.put("billType", BillType.OpdBill);
        m.put("toDate", toDate);
        m.put("fromDate", frmDate);
        m.put("class", bill.getClass());
        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
        return billItems;
    }

    public void createBills(Item item) {
        bills = new ArrayList<>();

        bills.addAll(packageBills(item, false));
        bills.addAll(packageBills(item, true));
        total = 0.0;

        if (bills == null) {
            return;
        }

        for (Bill bi : bills) {
            total += bi.getNetTotal();
        }
    }

    public List<Bill> packageBills(Item item, boolean can) {
        String sql;
        Map m = new HashMap();
        sql = (("select bill from Bill bill" + " where bill.billType =:billType ") + " and bill.createdAt between :fromDate and :toDate ") + " and bill.retired=false ";
        if (can) {
            if (getServiceItem() != null) {
                sql += " and bill.billedBill.billPackege=:item ";
                m.put("item", getServiceItem());
            }
            sql += " and type(bill.billedBill.billPackege)=:class ";
        } else {
            if (getServiceItem() != null) {
                sql += " and bill.billPackege=:item ";
                m.put("item", getServiceItem());
            }
            sql += " and type(bill.billPackege)=:class ";
        }
        if (institution != null) {
            sql += " and bill.creditCompany=:ins ";
            m.put("ins", institution);
        }
        m.put("class", item.getClass());
        m.put("billType", BillType.OpdBill);
        m.put("toDate", toDate);
        m.put("fromDate", frmDate);
        return billFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public double getTotal(List<BillItem> billItm) {
        double tot = 0.0;
        for (BillItem bi : billItm) {
            tot += bi.getNetValue();
        }

        return tot;
    }

    // TODO(body: legacy_framework_local_type)
    public void createMedicalPackageBillItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createMedicalPackageBillItems — see lower::lir's module docs");
    }

    public void createOtherPackageBillItems() {
        billedBillItemLst = createBillItems(new Packege(), new BilledBill());
        billedBillTotal = getTotal(billedBillItemLst);
        canceledBillItemLst = createBillItems(new Packege(), new CancelledBill());
        canceledBillTotal = getTotal(canceledBillItemLst);
        refundedBillItemLst = createBillItems(new Packege(), new RefundBill());
        refundedBillTotal = getTotal(refundedBillItemLst);
    }

    // TODO(body: legacy_framework_local_type)
    public void createOtherPackageBillItemsOld() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createOtherPackageBillItemsOld — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public void createOtherPackageBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createOtherPackageBills — see lower::lir's module docs");
    }

    public void clearBillItemValues() {
        setCurrentBillItem(null);
        recreateBillItems();
    }

    private void recreateBillItems() {
        lstBillComponents = null;
        lstBillFees = null;
        lstBillItems = null;
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToReportOpdPackage() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReportOpdPackage — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToReportOpdPackageBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReportOpdPackageBill — see lower::lir's module docs");
    }

    public void calTotals() {
        double tot = 0.0;
        double dis = 0.0;

        for (BillEntry be : getLstBillEntries()) {
            BillItem bi = be.getBillItem();
            bi.setDiscount(0.0);
            bi.setGrossValue(0.0);
            bi.setNetValue(0.0);

            for (BillFee bf : be.getLstBillFees()) {
//                if (bf.getBillItem().getItem().isUserChangable() && bf.getBillItem().getItem().getDiscountAllowed() != true) {
                //////// // System.out.println("Total is " + tot);
                //    //////// // System.out.println("Bill Fee value is " + bf.getFeeValue());
                tot += bf.getFeeValue();
                //////// // System.out.println("After addition is " + tot);
                bf.getBillItem().setNetValue(bf.getBillItem().getNetValue() + bf.getFeeValue());
                bf.getBillItem().setGrossValue(bf.getBillItem().getGrossValue() + bf.getFeeValue());

            }
        }
        setDiscount(dis);
        setTotal(tot);
        setNetTotal(tot - dis);
    }

    public void feeChanged() {
        lstBillItems = null;
        getLstBillItems();
        calTotals();
    }

    public void clearBillValues() {
        setPatient(null);
        setPatient(null);
        setReferredBy(null);
        setCreditCompany(null);
        setYearMonthDay(null);
        setBills(null);
        paymentMethodData = null;
        setCurrentBillItem(null);
        setLstBillComponents(null);
        setLstBillEntries(null);
        setLstBillFees(null);
        setStaff(null);
        setPatientTabId("tabNewPt");
        lstBillEntries = new ArrayList<>();
        //   setForeigner(false);
        calTotals();

        setCashPaid(0.0);
        setDiscount(0.0);
        setCashBalance(0.0);
        printPreview = false;
    }

    public void prepareNewBill() {
        paymentMethodData = null;
        clearBillItemValues();
        clearBillValues();
        setPrintPreview(true);
        printPreview = false;
    }

    public void removeBillItem() {
        //TODO: Need to add Logic
        //////// // System.out.println(getIndex());
        if (getIndex() != null) {

            BillEntry temp = getLstBillEntries().get(getIndex());
            //////// // System.out.println("Removed Item:" + temp.getBillItem().getNetValue());
            recreateList(temp);
            calTotals();

        }
    }

    public void recreateList(BillEntry r) {
        List<BillEntry> temp = new ArrayList<>();
        for (BillEntry b : getLstBillEntries()) {
            if (b.getBillItem().getItem() != r.getBillItem().getItem()) {
                temp.add(b);
                //////// // System.out.println(b.getBillItem().getNetValue());
            }
        }
        lstBillEntries = temp;
        lstBillComponents = getBillBean().billComponentsFromBillEntries(lstBillEntries);
        lstBillFees = getBillBean().billFeesFromBillEntries(lstBillEntries);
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

    public List<BillItem> getBilledBillItemLst() {
        return billedBillItemLst;
    }

    public void setBilledBillItemLst(List<BillItem> billedBillItemLst) {
        this.billedBillItemLst = billedBillItemLst;
    }

    public List<BillItem> getCanceledBillItemLst() {
        return canceledBillItemLst;
    }

    public void setCanceledBillItemLst(List<BillItem> canceledBillItemLst) {
        this.canceledBillItemLst = canceledBillItemLst;
    }

    public List<BillItem> getRefundedBillItemLst() {
        return refundedBillItemLst;
    }

    public void setRefundedBillItemLst(List<BillItem> refundedBillItemLst) {
        this.refundedBillItemLst = refundedBillItemLst;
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
        calTotals();
    }

    public String getPatientTabId() {
        return patientTabId;
    }

    public void setPatientTabId(String patientTabId) {
        this.patientTabId = patientTabId;
    }

    @Override
    public Patient getPatient() {
        if (patient == null) {
            patient = new Patient();
            patientDetailsEditable = true;
            Person p = new Person();
            patient.setPerson(p);
        }
        return patient;
    }

    @Override
    public void setPatient(Patient newPatient) {
        this.patient = newPatient;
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

    public double getBilledBillTotal() {
        return billedBillTotal;
    }

    public void setBilledBillTotal(double billedBillTotal) {
        this.billedBillTotal = billedBillTotal;
    }

    public double getCanceledBillTotal() {
        return canceledBillTotal;
    }

    public void setCanceledBillTotal(double canceledBillTotal) {
        this.canceledBillTotal = canceledBillTotal;
    }

    public double getRefundedBillTotal() {
        return refundedBillTotal;
    }

    public void setRefundedBillTotal(double refundedBillTotal) {
        this.refundedBillTotal = refundedBillTotal;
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
        cashBalance = cashPaid - getNetTotal();
    }

    public double getCashBalance() {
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

    public void setCurrentBillItem(BillItem currentBillItem) {
        this.currentBillItem = currentBillItem;
    }

    public void dateChangeListen() {
        getPatient().getPerson().setDob(CommonFunctions.guessDob(yearMonthDay));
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

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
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

    private Patient getTmpPatient() {
        return tmpPatient;
    }

    public void setTmpPatient(Patient tmpPatient) {
        this.tmpPatient = tmpPatient;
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

    public Date getFrmDate() {
        if (frmDate == null) {
            frmDate = CommonFunctions.getStartOfMonth(new Date());
        }
        return frmDate;
    }

    public void setFrmDate(Date frmDate) {
        this.frmDate = frmDate;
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

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Item getServiceItem() {
        return ServiceItem;
    }

    public void setServiceItem(Item ServiceItem) {
        this.ServiceItem = ServiceItem;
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
    public void listnerForPaymentMethodChange() {
    }
}
