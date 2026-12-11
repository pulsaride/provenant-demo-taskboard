package com.divudi.adapters.out.legacy.bean.report;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.core.entity.Bill; import com.divudi.core.entity.BillFee; import com.divudi.core.entity.BillItem; import com.divudi.core.entity.BilledBill; import com.divudi.core.entity.CancelledBill; import com.divudi.core.entity.Category; import com.divudi.core.entity.Department; import com.divudi.core.entity.Institution; import com.divudi.core.entity.Item; import com.divudi.core.entity.PatientEncounter; import com.divudi.core.entity.RefundBill; import com.divudi.core.entity.Speciality; import com.divudi.core.entity.Staff;
import com.divudi.adapters.out.legacy.core.facade.AdmissionTypeFacade; import com.divudi.adapters.out.legacy.core.facade.BillFacade; import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade; import com.divudi.adapters.out.legacy.core.facade.BillItemFacade; import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade; import com.divudi.adapters.out.legacy.core.facade.ItemFacade; import com.divudi.adapters.out.legacy.core.facade.PatientItemFacade; import com.divudi.adapters.out.legacy.core.facade.ServiceFacade;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.BillListWithTotals;
import com.divudi.adapters.out.legacy.core.data.dataStructure.BillsTotals;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ItemWithFee;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillEjb;
import com.divudi.adapters.out.legacy.ejb.CreditBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: departmentFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: serviceFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: billFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: billFeeFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: itemFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: billItemFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: admissionTypeFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: patientItemFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: admissionFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: staffFacade: ejb_ref_unresolved)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class MdInwardReportController implements Serializable {

    public MdInwardReportController() {
    }

    private Date fromDate;

    private Date toDate;

    Department dept;

    Item item;

    Category category;

    List<Bill> bills;

    private List<Bill> fillterBill;

    private List<ItemWithFee> itemWithFees;

    private List<ItemWithFee> fillterItemWithFees;

    private PaymentMethod paymentMethod;

    List<BillItem> billItem;

    List<Bill> bil;

    List<Bill> cancel;

    List<Bill> refund;

    List<Bill> refundCancel;

    List<AdmissionType> admissionTy;

    BillsTotals biltot;

    Institution creditCompany;

    PatientEncounter patientEncounter;

    AdmissionType admissionType;

    Admission current;

    Institution institution;

    Institution site;

    private String dateBasis = "createdAt";

    double total = 0.0;

    List<BillFee> billfees;

    Bill bill;

    ReportKeyWord reportKeyWord;

    private int managaeInwardReportIndex = -1;

    private String dateFilterType = "SERVICE_ADDED";

    @Autowired
    @Lazy
    BillEjb billEjb;

    @Inject
    private SessionController sessionController;

    boolean showCreatedDate = false;

    boolean showServiceDate = false;

    boolean showDischargeDate = false;

    boolean showDepartment = false;

    boolean showCategory = false;

    private double purchaseValue;

    private Staff currentStaff;

    private Speciality speciality;

    private List<Admission> admissions;

    @Named
    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    private long count;

    double totalValue;

    double cancelledTotal;

    double billedCashValue = 0;

    double billedCreditValue = 0;

    double billedCreditCardValue = 0;

    double billedSlipValue = 0;

    double billedChequeValue = 0;

    double billedAgentValue = 0;

    double cancelledCashValue = 0;

    double cancelledCreditValue = 0;

    double cancelledCreditCardValue = 0;

    double cancelledSlipValue = 0;

    double cancelledChequeValue = 0;

    double cancelledAgentValue = 0;

    double refundTotal;

    List<Bill> deposits;

    List<Bill> completePayments;

    double depositsTotal;

    double completePaymentsTotal;

    double grantTotal;

    @Autowired
    @Lazy
    CreditBean creditBean;

    List<BillWithBillFees> billWithBillFeeses = new ArrayList<>();

    List<PatientEncounterValue> patientEncounterValues;

    public PaymentMethod[] getPaymentMethods() {
        return PaymentMethod.values();
    }

    public void makeNull() {
        fromDate = null;
        toDate = null;
        bills = null;
        fillterBill = null;
        itemWithFees = null;
        fillterItemWithFees = null;
        paymentMethod = null;
        admissions = null;
        speciality = null;
        currentStaff = null;
        site = null;
    }

    public BillsTotals getBiltot() {
        if (biltot == null) {
            biltot = new BillsTotals();
        }
        return biltot;
    }

    public void setBiltot(BillsTotals biltot) {
        this.biltot = biltot;
    }

    // TODO(body: retention_unresolved_type_name)
    public double getHospitalTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getHospitalTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double getNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getNetTotal — see lower::lir's module docs");
    }

    public double getItemHospitalTotal() {
        double tmp = 0.0;
        List<ItemWithFee> list;
        if (fillterItemWithFees == null) {
            list = itemWithFees;
        } else {
            list = fillterItemWithFees;
        }

        if (list != null) {
            for (ItemWithFee b : list) {
                tmp += b.getHospitalFee();

            }
        }
        return tmp;
    }

    public double getItemProfessionalTotal() {
        double tmp = 0.0;
        List<ItemWithFee> list;
        if (fillterItemWithFees == null) {
            list = itemWithFees;
        } else {
            list = fillterItemWithFees;
        }

        if (list != null) {
            for (ItemWithFee b : list) {
                tmp += b.getProFee();
            }
        }
        return tmp;
    }

    // TODO(body: retention_unresolved_type_name)
    public double getProfessionalTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getProfessionalTotal — see lower::lir's module docs");
    }

    public void makeBillNull() {
        bills = null;
        itemWithFees = null;
        fillterBill = null;
        fillterItemWithFees = null;
    }

    public void listBhtFinalBills() {
        String sql;
        Map m = new HashMap();
        sql = (("select b from BilledBill b where" + " b.retired=false and") + " b.createdAt between :fd and :td and") + " b.billType=:bt";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bt", BillType.InwardFinalBill);
        bills = getBillFacade().findByJpql(sql, m);
    }

    // TODO(body: retention_calls_stubbed_member:getBillFacade)
    public void processServiceBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processServiceBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getBillFacade)
    public void createServiceBillsByAddedDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createServiceBillsByAddedDate — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getBillFacade)
    public void createServiceBillsByDischargeDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createServiceBillsByDischargeDate — see lower::lir's module docs");
    }

    public List<Bill> getBills() {
        return bills;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardBalancePaymentBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardBalancePaymentBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInwardBalancePaymentBills1() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardBalancePaymentBills1 — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createCreditInwardOpdPharmacyBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCreditInwardOpdPharmacyBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Bill> getBillsDischarged() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillsDischarged — see lower::lir's module docs");
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfMonth(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfMonth(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    // TODO(body: body_reaches_dropped_member:departmentFacade)
    public DepartmentFacade getDepartmentFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDepartmentFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:departmentFacade)
    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setDepartmentFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:serviceFacade)
    public ServiceFacade getServiceFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getServiceFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:serviceFacade)
    public void setServiceFacade(ServiceFacade serviceFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setServiceFacade — see lower::lir's module docs");
    }

    public List<Bill> getFillterBill() {
        return fillterBill;
    }

    public void setFillterBill(List<Bill> fillterBill) {
        this.fillterBill = fillterBill;
    }

    // TODO(body: body_reaches_dropped_member:billFacade)
    public BillFacade getBillFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billFacade)
    public void setBillFacade(BillFacade billFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setBillFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billFeeFacade)
    public BillFeeFacade getBillFeeFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillFeeFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billFeeFacade)
    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setBillFeeFacade — see lower::lir's module docs");
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    // TODO(body: body_reaches_dropped_member:patientItemFacade)
    public PatientItemFacade getPatientItemFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPatientItemFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:patientItemFacade)
    public void setPatientItemFacade(PatientItemFacade patientItemFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPatientItemFacade — see lower::lir's module docs");
    }

    private void listInBhtBillItems(BillType billType) {
        Map m = new HashMap();
        String jpql;
        jpql = (("select b from BillItem b" + " where b.bill.department =:dept") + " and  b.bill.billType=:biTy ") + " and b.createdAt between :fd and :td";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("dept", dept);
        m.put("biTy", billType);
        billItem = getBillItemFacade().findByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public void listInBhtBillItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listInBhtBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listInBhtBillItems)
    public void listInBhtBillItemsStore() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listInBhtBillItemsStore — see lower::lir's module docs");
    }

    public List<Bill> getBil() {
        return bil;
    }

    public void setBil(List<Bill> bil) {
        this.bil = bil;
    }

    public List<AdmissionType> getAdmissionTy() {
        admissionTy = getAdmissionTypeFacade().findAll("name", true);
        return admissionTy;
    }

    public void setAdmissionTy(List<AdmissionType> admissionTy) {
        this.admissionTy = admissionTy;
    }

    // TODO(body: body_reaches_dropped_member:admissionTypeFacade)
    public AdmissionTypeFacade getAdmissionTypeFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getAdmissionTypeFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:admissionTypeFacade)
    public void setAdmissionTypeFacade(AdmissionTypeFacade admissionTypeFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setAdmissionTypeFacade — see lower::lir's module docs");
    }

    public Admission getCurrent() {
        if (current == null) {
            current = new Admission();
            current.setDateOfAdmission(new Date());
        }
        return current;
    }

    public void setCurrent(Admission current) {
        this.current = current;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public void clearDepartment() {
        this.dept = null;
    }

    public String getDateBasis() {
        return dateBasis;
    }

    public void setDateBasis(String dateBasis) {
        this.dateBasis = dateBasis;
    }

    public double getTotalValue() {
        return totalValue;
    }

    public void setTotalValue(double totalValue) {
        this.totalValue = totalValue;
    }

    private double calTotal(Bill bill) {
        String sql;
        Map temMap = new HashMap();
        sql = ((("select sum(b.netTotal) from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false  ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private double calTotal(Bill bill, PaymentMethod paymentMethod) {
        String sql;
        Map temMap = new HashMap();
        sql = (((("select sum(b.netTotal) from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and b.paymentMethod=:pm") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false  ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        temMap.put("pm", paymentMethod);
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private List<Bill> calBills(Bill bill) {
        String sql;
        Map temMap = new HashMap();
        sql = ((("select b from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false  ";
        sql += " order by b.insId desc  ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public double getBilledCashValue() {
        return billedCashValue;
    }

    public void setBilledCashValue(double billedCashValue) {
        this.billedCashValue = billedCashValue;
    }

    public List<Bill> getRefund() {
        return refund;
    }

    public void setRefund(List<Bill> refund) {
        this.refund = refund;
    }

    public List<Bill> getCancel() {
        return cancel;
    }

    public void setCancel(List<Bill> cancel) {
        this.cancel = cancel;
    }

    public double getCancelledTotal() {
        return cancelledTotal;
    }

    public void setCancelledTotal(double cancelledTotal) {
        this.cancelledTotal = cancelledTotal;
    }

    public List<Bill> getRefundCancel() {
        return refundCancel;
    }

    public void setRefundCancel(List<Bill> refundCancel) {
        this.refundCancel = refundCancel;
    }

    public double getRefundTotal() {
        return refundTotal;
    }

    public void setRefundTotal(double refundTotal) {
        this.refundTotal = refundTotal;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public void listInwardPaymentBill() {
        bil = calBills(new BilledBill());
        cancel = calBills(new CancelledBill());
        refund = calBills(new RefundBill());
        totalValue = calTotal(new BilledBill());
        cancelledTotal = calTotal(new CancelledBill());
        refundTotal = calTotal(new RefundBill());
        billedCashValue = calTotal(new BilledBill(), PaymentMethod.Cash);
        billedChequeValue = calTotal(new BilledBill(), PaymentMethod.Cheque);
        billedAgentValue = calTotal(new BilledBill(), PaymentMethod.Agent);
        billedCreditCardValue = calTotal(new BilledBill(), PaymentMethod.Card);
        billedCreditValue = calTotal(new BilledBill(), PaymentMethod.Credit);
        billedSlipValue = calTotal(new BilledBill(), PaymentMethod.Slip);
        cancelledCashValue = calTotal(new CancelledBill(), PaymentMethod.Cash);
        cancelledChequeValue = calTotal(new CancelledBill(), PaymentMethod.Cheque);
        cancelledAgentValue = calTotal(new CancelledBill(), PaymentMethod.Agent);
        cancelledCreditCardValue = calTotal(new CancelledBill(), PaymentMethod.Card);
        cancelledCreditValue = calTotal(new CancelledBill(), PaymentMethod.Credit);
        cancelledSlipValue = calTotal(new CancelledBill(), PaymentMethod.Slip);
    }

    private double calTotInwdPaymentBills(Bill bill) {
        String sql;
        Map temMap = new HashMap();
        sql = (("select sum(b.netTotal) from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and b.retired=false  ";
        if ("admissionDate".equals(dateBasis) || "dischargeDate".equals(dateBasis)) {
            String dateField = resolveDepositDateField(dateBasis, "b");
            sql += (" and " + dateField) + " between :fromDate and :toDate ";
        } else {
            sql += " and ((b.patientEncounter.dateOfDischarge between :fromDate and :toDate " + " and b.patientEncounter.discharged = true )";
            sql += " or (b.createdAt <= :toDate " + " and b.patientEncounter.dateOfDischarge > :toDate ))";
        }
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        if (dept != null) {
            sql += " and b.patientEncounter.department =:dept";
            temMap.put("dept", dept);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site =:site";
            temMap.put("site", site);
        }
        sql += " order by b.insId desc  ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private List<Bill> inwdPaymentBills(Bill bill) {
        String sql;
        Map temMap = new HashMap();
        sql = (("select b from Bill b where" + " b.billType = :billType ") + " and type(b)=:class ") + " and b.retired=false ";
        if ("admissionDate".equals(dateBasis) || "dischargeDate".equals(dateBasis)) {
            String dateField = resolveDepositDateField(dateBasis, "b");
            sql += (" and " + dateField) + " between :fromDate and :toDate ";
        } else {
            sql += " and ((b.patientEncounter.dateOfDischarge between :fromDate and :toDate " + " and b.patientEncounter.discharged = true )";
            sql += " or (b.createdAt <= :toDate " + " and b.patientEncounter.dateOfDischarge > :toDate ))";
        }
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        if (dept != null) {
            sql += " and b.patientEncounter.department =:dept";
            temMap.put("dept", dept);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site =:site";
            temMap.put("site", site);
        }
        sql += " order by b.insId desc  ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void allBhtTotPySummerries() {
        Date startTime = new Date();
        bil = inwdPaymentBills(new BilledBill());
        cancel = inwdPaymentBills(new CancelledBill());
        refund = inwdPaymentBills(new RefundBill());
        totalValue = calTotInwdPaymentBills(new BilledBill());
        cancelledTotal = calTotInwdPaymentBills(new CancelledBill());
        refundTotal = calTotInwdPaymentBills(new RefundBill());
    }

    private double calInwdPaymentBillsNotDischarge(Bill bill) {
        String sql;
        Map temMap = new HashMap();
        sql = (((("select sum(b.netTotal) from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and b.createdAt <= :toDate ") + " and b.retired=false  ") + "  and b.patientEncounter.dateOfDischarge > :toDate ";
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        if (dept != null) {
            sql += " and b.patientEncounter.department =:dept";
            temMap.put("dept", dept);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site =:site";
            temMap.put("site", site);
        }
        sql += " order by b.insId desc  ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private List<Bill> inwdPaymentBillsNotDischarge(Bill bill) {
        String sql;
        Map temMap = new HashMap();
        sql = (((("select b from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and b.createdAt <= :toDate ") + " and b.retired=false  ") + " and b.patientEncounter.dateOfDischarge > :toDate";
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        if (dept != null) {
            sql += " and b.patientEncounter.department =:dept";
            temMap.put("dept", dept);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site =:site";
            temMap.put("site", site);
        }
        sql += " order by b.insId desc  ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        return getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private List<Bill> depositByCreatedDate(Bill bill, boolean disharged) {
        String sql;
        Map temMap = new HashMap();
        sql = ((("select b from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false  ";
        if (disharged) {
            sql += " and b.patientEncounter.dateOfDischarge < :toDate";
        } else {
            sql += " and (b.patientEncounter.dateOfDischarge > :toDate " + " or b.patientEncounter.dateOfDischarge is null )";
        }
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (patientEncounter != null) {
            sql += " and b.patientEncounter=pten ";
            temMap.put("pten", patientEncounter);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        if (dept != null) {
            sql += " and b.patientEncounter.department =:dept";
            temMap.put("dept", dept);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site =:site";
            temMap.put("site", site);
        }
        sql += " order by b.patientEncounter.bhtNo,b.insId ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private List<Bill> allPaymentByCreatedDate(Bill bill, boolean disharged) {
        String sql;
        Map temMap = new HashMap();
        String dateField = resolveDepositDateField(dateBasis, "b");
        sql = ((((("select b from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and ") + dateField) + " between :fromDate and :toDate") + " and b.retired=false  ";
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (patientEncounter != null) {
            sql += " and b.patientEncounter=pten ";
            temMap.put("pten", patientEncounter);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        if (dept != null) {
            sql += " and b.patientEncounter.department =:dept";
            temMap.put("dept", dept);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site =:site";
            temMap.put("site", site);
        }
        sql += " order by b.patientEncounter.bhtNo,b.insId ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private List<Bill> depositByCreatedDate(Bill bill) {
        String sql;
        Map temMap = new HashMap();
        String dateField = resolveDepositDateField(dateBasis, "b");
        sql = ((((("select b from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and ") + dateField) + " between :fromDate and :toDate ") + " and b.retired=false  ";
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (patientEncounter != null) {
            sql += " and b.patientEncounter=pten ";
            temMap.put("pten", patientEncounter);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        if (dept != null) {
            sql += " and b.patientEncounter.department =:dept";
            temMap.put("dept", dept);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site =:site";
            temMap.put("site", site);
        }
        sql += " order by b.patientEncounter.dateOfDischarge,b.createdAt";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private double depositByCreatedDateValue(Bill bill, boolean discharge) {
        String sql;
        Map temMap = new HashMap();
        String dateField = resolveDepositDateField(dateBasis, "b");
        sql = ((((("select sum(b.netTotal) from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and ") + dateField) + " between :fromDate and :toDate ") + " and b.retired=false  ";
        if (discharge) {
            sql += " and b.patientEncounter.dateOfDischarge < :toDate";
        } else {
            sql += " and (b.patientEncounter.dateOfDischarge > :toDate " + " or b.patientEncounter.dateOfDischarge is null )";
        }
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (patientEncounter != null) {
            sql += " and b.patientEncounter=pten ";
            temMap.put("pten", patientEncounter);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        if (dept != null) {
            sql += " and b.patientEncounter.department =:dept";
            temMap.put("dept", dept);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site =:site";
            temMap.put("site", site);
        }
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private double allPaymentByCreatedDateValue(Bill bill, boolean discharge) {
        String sql;
        Map temMap = new HashMap();
        String dateField = resolveDepositDateField(dateBasis, "b");
        sql = ((((("select sum(b.netTotal) from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and ") + dateField) + " between :fromDate and :toDate ") + " and b.retired=false  ";
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (patientEncounter != null) {
            sql += " and b.patientEncounter=pten ";
            temMap.put("pten", patientEncounter);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        if (dept != null) {
            sql += " and b.patientEncounter.department =:dept";
            temMap.put("dept", dept);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site =:site";
            temMap.put("site", site);
        }
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private double depositByCreatedDateValue(Bill bill) {
        String sql;
        Map temMap = new HashMap();
        String dateField = resolveDepositDateField(dateBasis, "b");
        sql = ((((("select sum(b.netTotal) from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and ") + dateField) + " between :fromDate and :toDate ") + " and b.retired=false  ";
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (patientEncounter != null) {
            sql += " and b.patientEncounter=pten ";
            temMap.put("pten", patientEncounter);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        if (dept != null) {
            sql += " and b.patientEncounter.department =:dept";
            temMap.put("dept", dept);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site =:site";
            temMap.put("site", site);
        }
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private List<Bill> inwdPaymentBillsAdmitted(Bill bill) {
        String sql;
        Map temMap = new HashMap();
        sql = ((("select b from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and b.retired=false  ") + " and b.patientEncounter.discharged=false";
        if ((fromDate != null) && (toDate != null)) {
            String dateField = resolveDepositDateField(dateBasis, "b");
            sql += (" and " + dateField) + " between :fromDate and :toDate ";
            temMap.put("fromDate", fromDate);
            temMap.put("toDate", toDate);
        }
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        if (dept != null) {
            sql += " and b.patientEncounter.department =:dept";
            temMap.put("dept", dept);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site =:site";
            temMap.put("site", site);
        }
        sql += " order by b.insId desc  ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        return getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private double calPaymentBillsAdmitted(Bill bill) {
        String sql;
        Map temMap = new HashMap();
        sql = ((("select sum(b.netTotal) from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and b.retired=false  ") + " and b.patientEncounter.discharged=false";
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        sql += " order by b.insId desc  ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private List<Bill> fetchPaymentBills(String args) {
        String sql = "";
        Map temMap = new HashMap();
        sql = (("select b from Bill b where " + " b.billType = :billType ") + " and b.retired=false") + " and b.createdAt between :fromDate and :toDate ";
        sql += args;
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (patientEncounter != null) {
            sql += " and b.patientEncounter=pten ";
            temMap.put("pten", patientEncounter);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm ";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad ";
            temMap.put("ad", admissionType);
        }
        sql += (" order by b.patientEncounter.bhtNo," + " b.patientEncounter.dateOfDischarge,") + " b.createdAt ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private List<Bill> fetchPaymentBillsNotDicharged() {
        String sql = "";
        Map temMap = new HashMap();
        sql = ((((("select b from Bill b where " + " b.billType = :billType ") + " and b.retired=false") + " and b.createdAt < :toDate") + " and b.patientEncounter.dateOfAdmission < :toDate ") + " and (b.patientEncounter.dateOfDischarge > :toDate") + " or b.patientEncounter.dateOfDischarge is null )";
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (patientEncounter != null) {
            sql += " and b.patientEncounter=pten ";
            temMap.put("pten", patientEncounter);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm ";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad ";
            temMap.put("ad", admissionType);
        }
        sql += " order by b.patientEncounter.bhtNo," + " b.createdAt ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("toDate", toDate);
        return getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private double calPaymentBillsNotDicharged() {
        String sql = "";
        Map temMap = new HashMap();
        sql = ((((("select sum(b.netTotal) from Bill b where " + " b.billType = :billType ") + " and b.retired=false") + " and b.createdAt < :toDate") + " and b.patientEncounter.dateOfAdmission < :toDate ") + " and (b.patientEncounter.dateOfDischarge > :toDate") + " or b.patientEncounter.dateOfDischarge is null )";
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (patientEncounter != null) {
            sql += " and b.patientEncounter=pten ";
            temMap.put("pten", patientEncounter);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm ";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad ";
            temMap.put("ad", admissionType);
        }
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("toDate", toDate);
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private double calPaymentBills(String args) {
        String sql = "";
        Map temMap = new HashMap();
        sql = ((("select sum(b.netTotal) " + " from Bill b where ") + " b.billType = :billType ") + " and b.retired=false") + " and b.createdAt between :fromDate and :toDate ";
        sql += args;
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (patientEncounter != null) {
            sql += " and b.patientEncounter=pten ";
            temMap.put("pten", patientEncounter);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void notDisBhtPySummerries() {
        bil = inwdPaymentBillsNotDischarge(new BilledBill());
        cancel = inwdPaymentBillsNotDischarge(new CancelledBill());
        refund = inwdPaymentBillsNotDischarge(new RefundBill());
        totalValue = calInwdPaymentBillsNotDischarge(new BilledBill());
        cancelledTotal = calInwdPaymentBillsNotDischarge(new CancelledBill());
        refundTotal = calInwdPaymentBillsNotDischarge(new RefundBill());
    }

    public void createDepositByCreatedDateNotDischarged() {
        Date startTime = new Date();
        bil = depositByCreatedDate(new BilledBill(), false);
        cancel = depositByCreatedDate(new CancelledBill(), false);
        refund = depositByCreatedDate(new RefundBill(), false);
        totalValue = depositByCreatedDateValue(new BilledBill(), false);
        cancelledTotal = depositByCreatedDateValue(new CancelledBill(), false);
        refundTotal = depositByCreatedDateValue(new RefundBill(), false);
    }

    public void sortByPatientDischargeDate() {
        String sql;
        Bill bill;
        sql = "select b from Bill b where " + " and order by b. ";
    }

    public void createDepositByCreatedDateDischarged() {
        Date startTime = new Date();
        bil = depositByCreatedDate(new BilledBill(), true);
        cancel = depositByCreatedDate(new CancelledBill(), true);
        refund = depositByCreatedDate(new RefundBill(), true);
        totalValue = depositByCreatedDateValue(new BilledBill(), true);
        cancelledTotal = depositByCreatedDateValue(new CancelledBill(), true);
        refundTotal = depositByCreatedDateValue(new RefundBill(), true);
    }

    public void createAllPaymentByCreatedDateDischarged() {
        Date startTime = new Date();
        bil = allPaymentByCreatedDate(new BilledBill(), true);
        cancel = allPaymentByCreatedDate(new CancelledBill(), true);
        refund = allPaymentByCreatedDate(new RefundBill(), true);
        totalValue = allPaymentByCreatedDateValue(new BilledBill(), true);
        cancelledTotal = allPaymentByCreatedDateValue(new CancelledBill(), true);
        refundTotal = allPaymentByCreatedDateValue(new RefundBill(), true);
    }

    public void createDepositByCreatedDateDischargedAll() {
        Date startTime = new Date();
        bil = depositByCreatedDate(new BilledBill());
        cancel = depositByCreatedDate(new CancelledBill());
        refund = depositByCreatedDate(new RefundBill());
        totalValue = depositByCreatedDateValue(new BilledBill());
        cancelledTotal = depositByCreatedDateValue(new CancelledBill());
        refundTotal = depositByCreatedDateValue(new RefundBill());
    }

    public void admittedPatientSummerries() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        bil = inwdPaymentBillsAdmitted(new BilledBill());
        cancel = inwdPaymentBillsAdmitted(new CancelledBill());
        refund = inwdPaymentBillsAdmitted(new RefundBill());
        totalValue = calPaymentBillsAdmitted(new BilledBill());
        cancelledTotal = calPaymentBillsAdmitted(new CancelledBill());
        refundTotal = calPaymentBillsAdmitted(new RefundBill());
    }

    public void allBhtPySummerriesByCreatedDate() {
        Date startTime = new Date();
        String sql = "";
        completePayments = fetchPaymentBills(sql);
        completePaymentsTotal = calPaymentBills(sql);
        sql = "";
        grantTotal = calPaymentBills(sql);
    }

    public void dipositsOfNotDischarged() {
        Date startTime = new Date();
        String sql = "";
        completePayments = fetchPaymentBillsNotDicharged();
        completePaymentsTotal = calPaymentBillsNotDicharged();
    }

    // TODO(body: retention_unresolved_type_name)
    public void dipositsOfNotDischargedByBht() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for dipositsOfNotDischargedByBht — see lower::lir's module docs");
    }

    private double calInwdPaymentBillsDischarge(Bill bill) {
        String sql;
        Map temMap = new HashMap();
        sql = ((((("select sum(b.netTotal)" + " from Bill b where") + " b.billType = :billType ") + " and type(b)=:class") + " and b.patientEncounter.dateOfDischarge between :fromDate and :toDate ") + " and b.retired = false") + " and b.patientEncounter.discharged = true";
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        sql += " order by b.insId desc  ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private List<Bill> inwdPaymentBillsDischarge(Bill bill) {
        String sql;
        Map temMap = new HashMap();
        String dateField = resolveDepositDateField(dateBasis, "b");
        sql = (((((("select b from Bill b where" + " b.billType = :billType ") + " and type(b)=:class") + " and ") + dateField) + " between :fromDate and :toDate ") + " and b.retired = false  ") + " and b.patientEncounter.discharged = true";
        if (creditCompany != null) {
            sql += " and b.creditCompany=:cc ";
            temMap.put("cc", creditCompany);
        }
        if (paymentMethod != null) {
            sql += " and b.patientEncounter.paymentMethod =:pm";
            temMap.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql += " and b.patientEncounter.admissionType =:ad";
            temMap.put("ad", admissionType);
        }
        if (dept != null) {
            sql += " and b.patientEncounter.department =:dept";
            temMap.put("dept", dept);
        }
        if (site != null) {
            sql += " and b.patientEncounter.department.site =:site";
            temMap.put("site", site);
        }
        sql += " order by b.insId desc  ";
        temMap.put("billType", BillType.InwardPaymentBill);
        temMap.put("class", bill.getClass());
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);
        return getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void disBhtPySummerries() {
        Date startTime = new Date();
        bil = inwdPaymentBillsDischarge(new BilledBill());
        cancel = inwdPaymentBillsDischarge(new CancelledBill());
        refund = inwdPaymentBillsDischarge(new RefundBill());
        totalValue = calInwdPaymentBillsDischarge(new BilledBill());
        cancelledTotal = calInwdPaymentBillsDischarge(new CancelledBill());
        refundTotal = calInwdPaymentBillsDischarge(new RefundBill());
    }

    public void makeListNull() {
        bills = null;
        fillterBill = null;
        itemWithFees = null;
        fillterItemWithFees = null;
    }

    // TODO(body: retention_unresolved_type_name)
    public void processInpatientServiceSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processInpatientServiceSummary — see lower::lir's module docs");
    }

    private String resolveBillItemDatePath(String filterType) {
        if ("ADMITTED".equals(filterType)) {
            return "bi.bill.patientEncounter.dateOfAdmission";
        } else {
            if ("DISCHARGED".equals(filterType)) {
                return "bi.bill.patientEncounter.dateOfDischarge";
            }
        }
        return "bi.bill.createdAt";
    }

    private String resolveBillFeeDatePath(String filterType) {
        if ("ADMITTED".equals(filterType)) {
            return "bf.bill.patientEncounter.dateOfAdmission";
        } else {
            if ("DISCHARGED".equals(filterType)) {
                return "bf.bill.patientEncounter.dateOfDischarge";
            }
        }
        return "bf.bill.createdAt";
    }

    private String resolveDepositDateField(String basis, String billAlias) {
        if ("admissionDate".equals(basis)) {
            return billAlias + ".patientEncounter.dateOfAdmission";
        } else {
            if ("dischargeDate".equals(basis)) {
                return billAlias + ".patientEncounter.dateOfDischarge";
            }
        }
        return billAlias + ".createdAt";
    }

    private void appendOptionalFilters(StringBuilder sql, Map<String, Object> params, String alias) {
        // Determine the item path and encounter path based on alias
        String itemPath;
        String encounterPath;
        String billPath;
        if ("bi".equals(alias)) {
            itemPath = "bi.item";
            encounterPath = "bi.bill.patientEncounter";
            billPath = "bi.bill";
        } else if ("b".equals(alias)) {
            itemPath = null;
            encounterPath = "b.patientEncounter";
            billPath = "b";
        } else {
            itemPath = "bf.billItem.item";
            encounterPath = "bf.bill.patientEncounter";
            billPath = "bf.bill";
        }

        if (institution != null) {
            if (itemPath != null) {
                sql.append(" AND ").append(itemPath).append(".institution=:ins ");
            } else {
                sql.append(" AND ").append(billPath).append(".toInstitution=:ins ");
            }
            params.put("ins", institution);
        }
        if (dept != null) {
            if (itemPath != null) {
                // Filter by the patient's ward department (patientEncounter.department),
                // not the service item's owning/pricing department (itemPath.department).
                // Item-level department rarely matches the ward, so the old itemPath-based
                // filter always returned zero rows (issue #20822).
                sql.append(" AND ").append(encounterPath).append(".department=:dept ");
            } else {
                sql.append(" AND ").append(billPath).append(".toDepartment=:dept ");
            }
            params.put("dept", dept);
        }
        if (category != null && itemPath != null) {
            sql.append(" AND ").append(itemPath).append(".category=:cat ");
            params.put("cat", category);
        }
        if (item != null && itemPath != null) {
            sql.append(" AND ").append(itemPath).append("=:item ");
            params.put("item", item);
        }
        if (paymentMethod != null) {
            sql.append(" AND ").append(encounterPath).append(".paymentMethod=:pm ");
            params.put("pm", paymentMethod);
        }
        if (admissionType != null) {
            sql.append(" AND ").append(encounterPath).append(".admissionType=:admType ");
            params.put("admType", admissionType);
        }
        if (site != null) {
            sql.append(" AND ").append(billPath).append(".toDepartment.site=:site ");
            params.put("site", site);
        }
    }

    private String appendAdmissionTypeAndSiteFilters(String sql, Map params, String billAlias) {
        if (admissionType != null) {
            sql += (" and " + billAlias) + ".patientEncounter.admissionType=:admType ";
            params.put("admType", admissionType);
        }
        if (site != null) {
            sql += (" and " + billAlias) + ".toDepartment.site=:site ";
            params.put("site", site);
        }
        return sql;
    }

    public String getDateFilterType() {
        return dateFilterType;
    }

    public void setDateFilterType(String dateFilterType) {
        this.dateFilterType = dateFilterType;
        itemWithFees = null;
        fillterItemWithFees = null;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createItemWithFeeByAddedDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createItemWithFeeByAddedDate — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createItemWithFeeByDischargeDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createItemWithFeeByDischargeDate — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createItemWithFeeByAddedDate1() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createItemWithFeeByAddedDate1 — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createBillWithBillFee)
    public void createItemWithFeeWithBillByAddedDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createItemWithFeeWithBillByAddedDate — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createBillWithBillFee)
    public void createItemWithFeeWithBillByDischargeDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createItemWithFeeWithBillByDischargeDate — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createBillWithBillFee)
    public void createItemWithFeeWithBillByBillDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createItemWithFeeWithBillByBillDate — see lower::lir's module docs");
    }

    public List<Bill> billsOutSide(boolean dis, boolean add, boolean bill, Bill billClass) {
        String sql;
        Map m = new HashMap();
        billItem = new ArrayList<>();
        m.put("toDate", getToDate());
        m.put("fromDate", getFromDate());
        m.put("bTp", BillType.InwardBill);
        m.put("billClass", billClass.getClass());
        sql = ("select DISTINCT(bi.bill) FROM BillFee bi" + " where bi.bill.billType= :bTp ") + " and type(bi.bill)=:billClass ";
        if (bill) {
            sql += " and bi.bill.createdAt between :fromDate and :toDate ";
        }
        if (dis) {
            sql += " and bi.bill.patientEncounter.dateOfDischarge between :fromDate and :toDate ";
        }
        if (add) {
            sql += " and bi.billItem.billTime between :fromDate and :toDate ";
        }
        if (institution != null) {
            sql += " and  bi.billItem.item.institution=:ins ";
            m.put("ins", institution);
        }
        if (dept != null) {
            sql += " and  bi.billItem.item.department=:dept ";
            m.put("dept", dept);
        }
        if (category != null) {
            sql += " and  bi.billItem.item.category=:cat ";
            m.put("cat", category);
        }
        if (item != null) {
            sql += " and  bi.billItem.item=:item ";
            m.put("item", item);
        }
        if (getPaymentMethod() != null) {
            sql += " and bi.bill.paymentMethod=:p ";
            m.put("p", getPaymentMethod());
        }
        sql = appendAdmissionTypeAndSiteFilters(sql, m, "bi.bill");
        sql += " order by bi.bill.insId ";
        return getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public double calBillHosTotals(List<BillFee> bfs) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calBillHosTotals — see lower::lir's module docs");
    }

    public double calHosTotals(boolean dis, boolean add, boolean bill) {
        String sql;
        Map m = new HashMap();
        billItem = new ArrayList<>();
        m.put("toDate", getToDate());
        m.put("fromDate", getFromDate());
        m.put("bTp", BillType.InwardBill);
        sql = "select sum(bi.fee.fee) FROM BillFee bi" + " where bi.bill.billType= :bTp ";
        if (bill) {
            sql += " and bi.bill.createdAt between :fromDate and :toDate ";
        }
        if (dis) {
            sql += " and bi.bill.patientEncounter.dateOfDischarge between :fromDate and :toDate ";
        }
        if (add) {
            sql += " and bi.billItem.billTime between :fromDate and :toDate ";
        }
        if (institution != null) {
            sql += " and  bi.billItem.item.institution=:ins ";
            m.put("ins", institution);
        }
        if (dept != null) {
            sql += " and  bi.billItem.item.department=:dept ";
            m.put("dept", dept);
        }
        if (category != null) {
            sql += " and  bi.billItem.item.category=:cat ";
            m.put("cat", category);
        }
        if (item != null) {
            sql += " and  bi.billItem.item=:item ";
            m.put("item", item);
        }
        if (getPaymentMethod() != null) {
            sql += " and bi.bill.paymentMethod=:p ";
            m.put("p", getPaymentMethod());
        }
        sql = appendAdmissionTypeAndSiteFilters(sql, m, "bi.bill");
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public List<BillFee> bilfees(Bill b, boolean dis, boolean add, boolean bill) {
        String sql;
        Map m = new HashMap();
        sql = ("select bi FROM BillFee bi where " + " bi.bill.id=") + b.getId();
        if (bill) {
            sql += " and bi.bill.createdAt between :fromDate and :toDate ";
        }
        if (dis) {
            sql += " and bi.bill.patientEncounter.dateOfDischarge between :fromDate and :toDate ";
        }
        if (add) {
            sql += " and bi.billItem.billTime between :fromDate and :toDate ";
        }
        sql += " order by bi.id ";
        m.put("toDate", getToDate());
        m.put("fromDate", getFromDate());
        return getBillFeeFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public void createBillWithBillFee(boolean dis, boolean add, boolean bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createBillWithBillFee — see lower::lir's module docs");
    }

    public List<BillWithBillFees> getBillWithBillFeeses() {
        return billWithBillFeeses;
    }

    public void setBillWithBillFeeses(List<BillWithBillFees> billWithBillFeeses) {
        this.billWithBillFeeses = billWithBillFeeses;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createItemWithFeeByAddedDate2() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createItemWithFeeByAddedDate2 — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createItemWithFeeByDischargeDate1() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createItemWithFeeByDischargeDate1 — see lower::lir's module docs");
    }

    public List<ItemWithFee> getItemWithFees() {
        return itemWithFees;
    }

    // TODO(body: retention_unresolved_type_name)
    public List<ItemWithFee> getItemWithFeesDischarged() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getItemWithFeesDischarged — see lower::lir's module docs");
    }

    private List<BillItem> billItemForCount(Bill bill, Item i) {
        if (i == null) {
            return new ArrayList<BillItem>();
        }
        Map temMap = new HashMap();
        String sql;
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billClass", bill.getClass());
        temMap.put("btp", BillType.InwardBill);
        temMap.put("ins", getSessionController().getInstitution());
        temMap.put("item", i);
        if (getPaymentMethod() == null) {
            sql = "select bi FROM BillItem bi where  bi.bill.institution=:ins and bi.item=:item" + " and type(bi.bill)=:billClass and bi.bill.billType=:btp and bi.bill.createdAt between :fromDate and :toDate order by bi.item.name";
        } else {
            sql = "select bi FROM BillItem bi where  bi.bill.institution=:ins and bi.item=:item" + " and bi.bill.paymentMethod = :pm and bi.bill.billType=:btp and type(bi.bill)=:billClass and bi.bill.createdAt between :fromDate and :toDate order by bi.item.name";
            temMap.put("pm", getPaymentMethod());
        }
        return getBillItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    private List<BillItem> billItemForCountDischarge(Bill bill, Item i) {
        if (i == null) {
            return new ArrayList<BillItem>();
        }
        Map temMap = new HashMap();
        String sql;
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billClass", bill.getClass());
        temMap.put("btp", BillType.InwardBill);
        temMap.put("ins", getSessionController().getInstitution());
        temMap.put("item", i);
        if (getPaymentMethod() == null) {
            sql = "select bi FROM BillItem bi where  bi.bill.institution=:ins and bi.item=:item" + " and type(bi.bill)=:billClass and bi.bill.billType=:btp and bi.bill.patientEncounter.dateOfDischarge between :fromDate and :toDate order by bi.item.name";
        } else {
            sql = "select bi FROM BillItem bi where  bi.bill.institution=:ins and bi.item=:item" + " and bi.bill.paymentMethod = :pm and bi.bill.billType=:btp and type(bi.bill)=:billClass and bi.bill.patientEncounter.dateOfDischarge between :fromDate and :toDate order by bi.item.name";
            temMap.put("pm", getPaymentMethod());
        }
        return getBillItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    private void setCount(ItemWithFee i) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setCount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void setCountDischarge(ItemWithFee i) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setCountDischarge — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void setFee(ItemWithFee i) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setFee — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void setFeeDischarge(ItemWithFee i) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setFeeDischarge — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:staffFacade)
    public List<Staff> completeStaff(String query) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeStaff — see lower::lir's module docs");
    }

    public void setItemWithFees(List<ItemWithFee> itemWithFees) {
        this.itemWithFees = itemWithFees;
    }

    public double getBilledCreditValue() {
        return billedCreditValue;
    }

    public void setBilledCreditValue(double billedCreditValue) {
        this.billedCreditValue = billedCreditValue;
    }

    public double getBilledCreditCardValue() {
        return billedCreditCardValue;
    }

    public void setBilledCreditCardValue(double billedCreditCardValue) {
        this.billedCreditCardValue = billedCreditCardValue;
    }

    public double getBilledSlipValue() {
        return billedSlipValue;
    }

    public void setBilledSlipValue(double billedSlipValue) {
        this.billedSlipValue = billedSlipValue;
    }

    public double getBilledChequeValue() {
        return billedChequeValue;
    }

    public void setBilledChequeValue(double billedChequeValue) {
        this.billedChequeValue = billedChequeValue;
    }

    // TODO(body: body_reaches_dropped_member:itemFacade)
    public ItemFacade getItemFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getItemFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:itemFacade)
    public void setItemFacade(ItemFacade itemFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setItemFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billItemFacade)
    public BillItemFacade getBillItemFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillItemFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billItemFacade)
    public void setBillItemFacade(BillItemFacade billItemFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setBillItemFacade — see lower::lir's module docs");
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        itemWithFees = null;
        fillterItemWithFees = null;
        this.paymentMethod = paymentMethod;
    }

    public List<ItemWithFee> getFillterItemWithFees() {
        return fillterItemWithFees;
    }

    public void setFillterItemWithFees(List<ItemWithFee> fillterItemWithFees) {
        this.fillterItemWithFees = fillterItemWithFees;
    }

    public List<BillItem> getbillItem() {
        return billItem;
    }

    public void setbillItem(List<BillItem> billItem) {
        this.billItem = billItem;
    }

    public Department getDept() {
        return dept;
    }

    public void setDept(Department dept) {
        this.dept = dept;
    }

    public List<BillItem> getBillItem() {
        return billItem;
    }

    public void setBillItem(List<BillItem> billItem) {
        this.billItem = billItem;
    }

    public double getBilledAgentValue() {
        return billedAgentValue;
    }

    public void setBilledAgentValue(double billedAgentValue) {
        this.billedAgentValue = billedAgentValue;
    }

    public double getCancelledCashValue() {
        return cancelledCashValue;
    }

    public void setCancelledCashValue(double cancelledCashValue) {
        this.cancelledCashValue = cancelledCashValue;
    }

    public double getCancelledCreditValue() {
        return cancelledCreditValue;
    }

    public void setCancelledCreditValue(double cancelledCreditValue) {
        this.cancelledCreditValue = cancelledCreditValue;
    }

    public double getCancelledCreditCardValue() {
        return cancelledCreditCardValue;
    }

    public void setCancelledCreditCardValue(double cancelledCreditCardValue) {
        this.cancelledCreditCardValue = cancelledCreditCardValue;
    }

    public double getCancelledSlipValue() {
        return cancelledSlipValue;
    }

    public void setCancelledSlipValue(double cancelledSlipValue) {
        this.cancelledSlipValue = cancelledSlipValue;
    }

    public double getCancelledChequeValue() {
        return cancelledChequeValue;
    }

    public void setCancelledChequeValue(double cancelledChequeValue) {
        this.cancelledChequeValue = cancelledChequeValue;
    }

    public double getCancelledAgentValue() {
        return cancelledAgentValue;
    }

    public void setCancelledAgentValue(double cancelledAgentValue) {
        this.cancelledAgentValue = cancelledAgentValue;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public long getCount() {
        return count;
    }

    public void setCount(long count) {
        this.count = count;
    }

    public List<Bill> getDeposits() {
        return deposits;
    }

    public void setDeposits(List<Bill> deposits) {
        this.deposits = deposits;
    }

    public List<Bill> getCompletePayments() {
        return completePayments;
    }

    public void setCompletePayments(List<Bill> completePayments) {
        this.completePayments = completePayments;
    }

    public double getDepositsTotal() {
        return depositsTotal;
    }

    public void setDepositsTotal(double depositsTotal) {
        this.depositsTotal = depositsTotal;
    }

    public double getCompletePaymentsTotal() {
        return completePaymentsTotal;
    }

    public void setCompletePaymentsTotal(double completePaymentsTotal) {
        this.completePaymentsTotal = completePaymentsTotal;
    }

    public double getGrantTotal() {
        return grantTotal;
    }

    public void setGrantTotal(double grantTotal) {
        this.grantTotal = grantTotal;
    }

    public List<PatientEncounterValue> getPatientEncounterValues() {
        return patientEncounterValues;
    }

    public void setPatientEncounterValues(List<PatientEncounterValue> patientEncounterValues) {
        this.patientEncounterValues = patientEncounterValues;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public List<BillFee> getBillfees() {
        return billfees;
    }

    public void setBillfees(List<BillFee> billfees) {
        this.billfees = billfees;
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public boolean isShowCreatedDate() {
        return showCreatedDate;
    }

    public void setShowCreatedDate(boolean showCreatedDate) {
        this.showCreatedDate = showCreatedDate;
    }

    public boolean isShowServiceDate() {
        return showServiceDate;
    }

    public void setShowServiceDate(boolean showServiceDate) {
        this.showServiceDate = showServiceDate;
    }

    public boolean isShowDischargeDate() {
        return showDischargeDate;
    }

    public void setShowDischargeDate(boolean showDischargeDate) {
        this.showDischargeDate = showDischargeDate;
    }

    public boolean isShowDepartment() {
        return showDepartment;
    }

    public void setShowDepartment(boolean showDepartment) {
        this.showDepartment = showDepartment;
    }

    public boolean isShowCategory() {
        return showCategory;
    }

    public void setShowCategory(boolean showCategory) {
        this.showCategory = showCategory;
    }

    public ReportKeyWord getReportKeyWord() {
        if (reportKeyWord == null) {
            reportKeyWord = new ReportKeyWord();
        }
        return reportKeyWord;
    }

    public void setReportKeyWord(ReportKeyWord reportKeyWord) {
        this.reportKeyWord = reportKeyWord;
    }

    public double getPurchaseValue() {
        return purchaseValue;
    }

    public void setPurchaseValue(double purchaseValue) {
        this.purchaseValue = purchaseValue;
    }

    public int getManagaeInwardReportIndex() {
        return managaeInwardReportIndex;
    }

    public void setManagaeInwardReportIndex(int managaeInwardReportIndex) {
        this.managaeInwardReportIndex = managaeInwardReportIndex;
    }

    public List<Admission> getAdmissions() {
        return admissions;
    }

    public void setAdmissions(List<Admission> admissions) {
        this.admissions = admissions;
    }

    public Staff getCurrentStaff() {
        return currentStaff;
    }

    public void setCurrentStaff(Staff currentStaff) {
        this.currentStaff = currentStaff;
    }

    public Speciality getSpeciality() {
        return speciality;
    }

    public void setSpeciality(Speciality speciality) {
        this.speciality = speciality;
    }

    public class BillWithBillFees {
        Bill bill;
        List<BillFee> billFees;
        double hosTotal;

        public Bill getBill() {
            return bill;
        }

        public void setBill(Bill bill) {
            this.bill = bill;
        }

        public List<BillFee> getBillFees() {
            return billFees;
        }

        public void setBillFees(List<BillFee> billFees) {
            this.billFees = billFees;
        }

        public double getHosTotal() {
            return hosTotal;
        }

        public void setHosTotal(double hosTotal) {
            this.hosTotal = hosTotal;
        }
    }

    public class PatientEncounterValue {
        PatientEncounter pe;
        Double paid;
        Double paidByCreditCompany;
        Double due;

        public Double getPaidByCreditCompany() {
            return paidByCreditCompany;
        }

        public void setPaidByCreditCompany(Double paidByCreditCompany) {
            this.paidByCreditCompany = paidByCreditCompany;
        }

        public PatientEncounter getPe() {
            return pe;
        }

        public void setPe(PatientEncounter pe) {
            this.pe = pe;
        }

        public Double getPaid() {
            return paid;
        }

        public void setPaid(Double paid) {
            this.paid = paid;
        }

        public Double getDue() {
            return due;
        }

        public void setDue(Double due) {
            this.due = due;
        }
    }
}
