package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.FinancialTransactionController;
import com.divudi.adapters.out.legacy.bean.opd.OpdBillController;
import com.divudi.adapters.out.legacy.bean.report.ReportController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.HistoryType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.core.data.dto.PatientDepositHistoryDto;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientDeposit;
import com.divudi.core.entity.PatientDepositHistory;
import com.divudi.core.entity.Payment;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientDepositFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientDepositHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.service.PatientDepositService;
import com.divudi.adapters.out.legacy.service.PaymentService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.lang.reflect.InvocationTargetException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithPatient;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PatientDepositController implements Serializable, ControllerWithPatient {

    private static final long serialVersionUID = 1L;

    @Inject
    SessionController sessionController;

    @Inject
    PatientController patientController;

    @Inject
    BillBeanController billBeanController;

    @Inject
    ReportController reportController;

    @Inject
    DrawerController drawerController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    OpdBillController opdBillController;

    @Inject
    private FinancialTransactionController financialTransactionController;

    @Autowired
    @Lazy
    PatientFacade patientFacade;

    @Autowired
    @Lazy
    private PatientDepositFacade patientDepositFacade;

    @Autowired
    @Lazy
    private PatientDepositHistoryFacade patientDepositHistoryFacade;

    @Autowired
    @Lazy
    BillNumberGenerator billNumberGenerator;

    @Autowired
    @Lazy
    BillFacade billFacade;

    @Autowired
    @Lazy
    BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    PatientDepositService patientDepositService;

    @Autowired
    @Lazy
    PaymentService paymentService;

    private PatientDeposit current;

    private List<PatientDeposit> items = null;

    private boolean printPreview;

    private PaymentMethodData paymentMethodData;

    private Bill bill;

    private BillItem billItem;

    private PaymentMethod paymentMethod;

    private Patient patient;

    private Boolean patientDetailsEditable = false;

    private List<PatientDepositHistory> latestPatientDeposits;

    private List<PatientDepositHistory> latestPatientDepositHistory;

    private List<PatientDepositHistoryDto> latestPatientDepositsDto;

    private List<PatientDepositHistoryDto> latestPatientDepositHistoryDto;

    private int patientDepositManagementIndex = 0;

    // TODO(body: retention_calls_stubbed_member:addStartShiftFirstMessageForRedirect)
    public String navigateToAddNewPatientDeposit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToAddNewPatientDeposit — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:addStartShiftFirstMessageForRedirect)
    public String navigateToReturnPatientDeposit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReturnPatientDeposit — see lower::lir's module docs");
    }

    public String navigateToPatientDepositRefundFromOPDBill(Patient p) {
        clearDataForPatientDeposit();
        patient = p;
        current = getDepositOfThePatient(patient, sessionController.getDepartment());
        patientController.listnerForPaymentMethodChange();
        return "/patient_deposit/pay?faces-redirect=true";
    }

    public String navigateToReciveDepositWithPatient(Patient p) {
        clearDataForPatientDeposit();
        patient = p;
        current = getDepositOfThePatient(patient, sessionController.getDepartment());
        fillLatestPatientDepositsDto(current);
        fillLatestPatientDepositHistoryDto(current);
        return "/patient_deposit/receive?faces-redirect=true";
    }

    public void clearDataForPatientDeposit() {
        patientController.setCurrent(null);
        current = null;
        patient = new Patient();
        bill = null;
        paymentMethodData = null;
        latestPatientDepositHistory = new ArrayList<>();
        latestPatientDeposits = new ArrayList<>();
        latestPatientDepositsDto = new ArrayList<>();
        latestPatientDepositHistoryDto = new ArrayList<>();
        patientController.clearDataForPatientDeposite();
        paymentMethodData = new PaymentMethodData();
        billItem = new BillItem();
        printPreview = false;
    }

    public String navigateToNewPatientDepositCancel() {
        if (patientController.getBill() == null) {
            JsfUtil.addErrorMessage("A Bill is not selected");
            return "";
        }
        if (patientController.getBill().isCancelled()) {
            JsfUtil.addErrorMessage("Already Canceled Bill");
            return "";
        }
        patientController.preparePatientDepositCancel();
        return "/patient_deposit/view/bill_cancel?faces-redirect=true";
    }

    public void clearDataForPatientDepositHistory() {
        patientController.setCurrent(null);
        reportController.setFromDate(null);
        reportController.setToDate(null);
    }

    public void getPatientDepositOnPatientDepositAdding() throws NoSuchMethodException, IllegalAccessException, IllegalArgumentException, InvocationTargetException {
        patientController.quickSearchPatientLongPhoneNumber(this);
        current = null;
        if (patient == null) {
            return;
        }
        if (patient.getId() == null) {
            return;
        }
        current = getDepositOfThePatient(patient, sessionController.getDepartment());
        fillLatestPatientDepositsDto(current);
        fillLatestPatientDepositHistoryDto(current);
    }

    public void getPatientDepositOnPatientDepositAddingMulti() {
        patientController.selectQuickOneFromQuickSearchPatient(this);
        current = null;
        if (patient == null) {
            return;
        }
        current = getDepositOfThePatient(patient, sessionController.getDepartment());
        fillLatestPatientDepositsDto(current);
        fillLatestPatientDepositHistoryDto(current);
    }

    // TODO(body: retained_name_unbound)
    private boolean validatePaymentMethodDataForPatientDeposit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for validatePaymentMethodDataForPatientDeposit — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    private boolean validatePaymentMethodDataForPatientDepositReturn() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for validatePaymentMethodDataForPatientDepositReturn — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:validatePaymentMethodDataForPatientDeposit)
    public void settlePatientDeposit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settlePatientDeposit — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateBalance)
    public void settlePatientDepositCancel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settlePatientDepositCancel — see lower::lir's module docs");
    }

    public void settlePatientDepositReturn() {
        if (patient == null) {
            JsfUtil.addErrorMessage("Please Select a Patient");
            return;
        }
        if (current == null) {
            JsfUtil.addErrorMessage("No current. please start from beginning");
            return;
        }
        if (current.getBalance() == null) {
            current.setBalance(0.0);
        }
        if (patientController.getBill() == null) {
            JsfUtil.addErrorMessage("No Bill in patient controller. please start from beginning");
            return;
        }
        patientController.setBillNetTotal();
        if (validatePaymentMethodDataForPatientDepositReturn()) {
            return;
        }
        if (current.getBalance() < patientController.getBill().getNetTotal()) {
            JsfUtil.addErrorMessage("Can't Refund a Total More that Deposit");
            return;
        }
        int code = patientController.settlePatientDepositReturnNew();
        if (code == 1) {
            JsfUtil.addErrorMessage("No Patient");
            return;
        } else {
            if (code == 2) {
                JsfUtil.addErrorMessage("Please select a Payment Method");
                return;
            } else {
                if (code == 3) {
                    JsfUtil.addErrorMessage("The Refunded Value is Missing");
                    return;
                } else {
                    if (code == 4) {
                        JsfUtil.addErrorMessage("The Refunded Value is more than the Current Deposit Value of the Patient");
                        return;
                    } else {
                        if (code == 5) {
                            JsfUtil.addErrorMessage("Please Add Comment");
                            return;
                        } else {
                            if (code == 6) {
                                JsfUtil.addErrorMessage("Please enter all relavent Payment Method Details");
                                return;
                            }
                        }
                    }
                }
            }
        }
        patientDepositService.updateBalance(patientController.getBill(), current);
        List<Payment> ps = billBeanController.createPayment(patientController.getBill(), patientController.getBill().getPaymentMethod(), patientController.getPaymentMethodData());
        drawerController.updateDrawerForOuts(ps);
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void updateBalance(Bill b, PatientDeposit pd) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateBalance — see lower::lir's module docs");
    }

    @Deprecated
    public void handlePatientDepositBill(Bill b, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance + b.getNetTotal();
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDeposit, pd, b, beforeBalance, afterBalance, Math.abs(b.getNetTotal()));
    }

    @Deprecated
    public void handlePatientDepositBillReturn(Bill b, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance - Math.abs(b.getNetTotal());
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDepositReturn, pd, b, beforeBalance, afterBalance, 0 - Math.abs(b.getNetTotal()));
    }

    @Deprecated
    public void handlePatientDepositBillCancel(Bill b, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance - Math.abs(b.getNetTotal());
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDepositCancel, pd, b, beforeBalance, afterBalance, 0 - Math.abs(b.getNetTotal()));
    }

    @Deprecated
    public void handleOPDBill(Bill b, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance - Math.abs(b.getNetTotal());
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDepositUtilization, pd, b, beforeBalance, afterBalance, 0 - Math.abs(b.getNetTotal()));
    }

    @Deprecated
    public void handleOPDBillCancel(Bill b, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance + Math.abs(b.getNetTotal());
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDepositUtilizationCancel, pd, b, beforeBalance, afterBalance, Math.abs(b.getNetTotal()));
    }

    @Deprecated
    public void handleOPDBillRefund(Bill b, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance + Math.abs(b.getNetTotal());
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDepositUtilizationReturn, pd, b, beforeBalance, afterBalance, Math.abs(b.getNetTotal()));
    }

    @Deprecated
    public void createPatientDepositHitory(HistoryType ht, PatientDeposit pd, Bill b, Double beforeBalance, Double afterBalance, Double transactionValue) {
        PatientDepositHistory pdh = new PatientDepositHistory();
        pdh.setPatientDeposit(pd);
        pdh.setBill(b);
        pdh.setHistoryType(ht);
        pdh.setBalanceBeforeTransaction(beforeBalance);
        pdh.setTransactionValue(transactionValue);
        pdh.setBalanceAfterTransaction(afterBalance);
        pdh.setCreater(sessionController.getLoggedUser());
        pdh.setCreatedAt(new Date());
        pdh.setDepartment(sessionController.getDepartment());
        pdh.setInstitution(sessionController.getInstitution());
        patientDepositHistoryFacade.create(pdh);
    }

    public double getPatientCurrentPatientDepositeTotal(Patient p, Department dept) {
        if(p == null || p.getId() == null){
            return 0;
        }
        
        Map m = new HashMap<>();
        boolean departmentSpecificDeposits = configOptionApplicationController.getBooleanValueByKey(
                "Patient Deposits are Department Specific", false
        );

        String jpql = "select pd.balance from PatientDeposit pd"
                + " where pd.patient.id=:pt "
                + (departmentSpecificDeposits ? " and pd.department.id=:dep " : "")
                + " and pd.retired=:ret";

        m.put("pt", p.getId());
        if (departmentSpecificDeposits) {
            m.put("dep", dept.getId());
        }
        m.put("ret", false);

        Double currentBalance = patientDepositFacade.findDoubleByJpql(jpql, m);
        
        if(currentBalance == null || currentBalance.isNaN()){
            return 0;
        }
        
        return currentBalance;
    }

    @Deprecated
    public PatientDeposit getDepositOfThePatient(Patient p, Department d) {
        Map m = new HashMap<>();
        boolean departmentSpecificDeposits = configOptionApplicationController.getBooleanValueByKey(
                "Patient Deposits are Department Specific", false
        );

        String jpql = "select pd from PatientDeposit pd"
                + " where pd.patient.id=:pt "
                + (departmentSpecificDeposits ? " and pd.department.id=:dep " : "")
                + " and pd.retired=:ret";

        m.put("pt", p.getId());
        if (departmentSpecificDeposits) {
            m.put("dep", d.getId());
        }
        m.put("ret", false);

        PatientDeposit pd = patientDepositFacade.findFirstByJpql(jpql, m);

        patientController.save(p);

        // Refresh patient to ensure it's in current UnitOfWork
        Patient managedPatient = patientFacade.find(p.getId());

        if (pd == null) {
            pd = new PatientDeposit();
            pd.setBalance(0.0);
            pd.setPatient(managedPatient);
            pd.setDepartment(d);
            pd.setInstitution(d.getInstitution());
            pd.setCreater(sessionController.getLoggedUser());
            pd.setCreatedAt(new Date());
            patientDepositFacade.create(pd);
        }
        return pd;
    }

    public PatientDeposit checkDepositOfThePatient(Patient p, Department d) {
        if (p == null) {
            return new PatientDeposit();
        }
        Map m = new HashMap<>();
        boolean departmentSpecificDeposits = configOptionApplicationController.getBooleanValueByKey(
                "Patient Deposits are Department Specific", false
        );

        String jpql = "select pd from PatientDeposit pd"
                + " where pd.patient.id=:pt "
                + (departmentSpecificDeposits ? " and pd.department.id=:dep " : "")
                + " and pd.retired=:ret";

        m.put("pt", p.getId());
        if (departmentSpecificDeposits) {
            m.put("dep", d.getId());
        }
        m.put("ret", false);

        PatientDeposit pd = patientDepositFacade.findFirstByJpql(jpql, m);
        return pd;
    }

    public void fillLatestPatientDeposits(PatientDeposit pd) {
        Map m = new HashMap<>();
        String jpql = (("select pdh from PatientDepositHistory pdh " + " where pdh.patientDeposit.id=:pd ") + " and pdh.historyType=:ht") + " and pdh.retired=:ret order by pdh.id";
        m.put("pd", pd.getId());
        m.put("ht", HistoryType.PatientDeposit);
        m.put("ret", false);
        latestPatientDeposits = patientDepositHistoryFacade.findByJpql(jpql, m, 10);
    }

    public void fillLatestPatientDepositHistory(PatientDeposit pd) {
        Map m = new HashMap<>();
        String jpql = ("select pdh from PatientDepositHistory pdh " + " where pdh.patientDeposit.id=:pd ") + " and pdh.retired=:ret order by pdh.id";
        m.put("pd", pd.getId());
        m.put("ret", false);
        latestPatientDepositHistory = patientDepositHistoryFacade.findByJpql(jpql, m, 10);
    }

    public void fillLatestPatientDepositsDto(PatientDeposit pd) {
        if ((pd == null) || (pd.getId() == null)) {
            latestPatientDepositsDto = new ArrayList<>();
            return;
        }
        Map<String, Object> m = new HashMap<>();
        String jpql = ((((((((((("SELECT NEW com.divudi.core.data.dto.PatientDepositHistoryDto(" + "pdh.id, ") + "pdh.createdAt, ") + "pdh.transactionValue, ") + "pdh.historyType, ") + "CONCAT(pdh.bill.paymentMethod, ''), ") + "pdh.bill.billTypeAtomic, ") + "pdh.bill.deptId) ") + "FROM PatientDepositHistory pdh ") + "WHERE pdh.patientDeposit.id = :pd ") + "AND pdh.historyType = :ht ") + "AND pdh.retired = :ret ") + "ORDER BY pdh.id DESC";
        m.put("pd", pd.getId());
        m.put("ht", HistoryType.PatientDeposit);
        m.put("ret", false);
        latestPatientDepositsDto = (List<PatientDepositHistoryDto>) (patientDepositHistoryFacade.findLightsByJpql(jpql, m, TemporalType.TIMESTAMP, 10));
    }

    public void fillLatestPatientDepositHistoryDto(PatientDeposit pd) {
        if ((pd == null) || (pd.getId() == null)) {
            latestPatientDepositHistoryDto = new ArrayList<>();
            return;
        }
        Map<String, Object> m = new HashMap<>();
        String jpql = (((((((((("SELECT NEW com.divudi.core.data.dto.PatientDepositHistoryDto(" + "pdh.id, ") + "pdh.createdAt, ") + "pdh.transactionValue, ") + "pdh.historyType, ") + "CONCAT(pdh.bill.paymentMethod, ''), ") + "pdh.bill.billTypeAtomic, ") + "pdh.bill.deptId) ") + "FROM PatientDepositHistory pdh ") + "WHERE pdh.patientDeposit.id = :pd ") + "AND pdh.retired = :ret ") + "ORDER BY pdh.id DESC";
        m.put("pd", pd.getId());
        m.put("ret", false);
        latestPatientDepositHistoryDto = (List<PatientDepositHistoryDto>) (patientDepositHistoryFacade.findLightsByJpql(jpql, m, TemporalType.TIMESTAMP, 10));
    }

    public void refreshLatestTransactions() {
        if (current != null) {
            fillLatestPatientDepositsDto(current);
            fillLatestPatientDepositHistoryDto(current);
        }
    }

    public PatientDepositFacade getPatientDepositFacade() {
        return patientDepositFacade;
    }

    public void setPatientDepositFacade(PatientDepositFacade patientDepositFacade) {
        this.patientDepositFacade = patientDepositFacade;
    }

    public PatientDeposit getCurrent() {
        return current;
    }

    public void setCurrent(PatientDeposit current) {
        this.current = current;
    }

    public List<PatientDeposit> getItems() {
        return items;
    }

    public void setItems(List<PatientDeposit> items) {
        this.items = items;
    }

    public int getPatientDepositManagementIndex() {
        return patientDepositManagementIndex;
    }

    public void setPatientDepositManagementIndex(int patientDepositManagementIndex) {
        this.patientDepositManagementIndex = patientDepositManagementIndex;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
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

    public Bill getBill() {
        if (bill == null) {
            bill = new Bill();
        }
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public BillItem getBillItem() {
        return billItem;
    }

    public void setBillItem(BillItem billItem) {
        this.billItem = billItem;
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
    public Patient getPatient() {
        if (patient == null) {
            patient = new Patient();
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

    public PatientDepositHistoryFacade getPatientDepositHistoryFacade() {
        return patientDepositHistoryFacade;
    }

    public void setPatientDepositHistoryFacade(PatientDepositHistoryFacade patientDepositHistoryFacade) {
        this.patientDepositHistoryFacade = patientDepositHistoryFacade;
    }

    public Boolean getPatientDetailsEditable() {
        return patientDetailsEditable;
    }

    public void setPatientDetailsEditable(Boolean patientDetailsEditable) {
        this.patientDetailsEditable = patientDetailsEditable;
    }

    public List<PatientDepositHistory> getLatestPatientDeposits() {
        return latestPatientDeposits;
    }

    public void setLatestPatientDeposits(List<PatientDepositHistory> latestPatientDeposits) {
        this.latestPatientDeposits = latestPatientDeposits;
    }

    public List<PatientDepositHistory> getLatestPatientDepositHistory() {
        return latestPatientDepositHistory;
    }

    public void setLatestPatientDepositHistory(List<PatientDepositHistory> latestPatientDepositHistory) {
        this.latestPatientDepositHistory = latestPatientDepositHistory;
    }

    public List<PatientDepositHistoryDto> getLatestPatientDepositsDto() {
        return latestPatientDepositsDto;
    }

    public void setLatestPatientDepositsDto(List<PatientDepositHistoryDto> latestPatientDepositsDto) {
        this.latestPatientDepositsDto = latestPatientDepositsDto;
    }

    public List<PatientDepositHistoryDto> getLatestPatientDepositHistoryDto() {
        return latestPatientDepositHistoryDto;
    }

    public void setLatestPatientDepositHistoryDto(List<PatientDepositHistoryDto> latestPatientDepositHistoryDto) {
        this.latestPatientDepositHistoryDto = latestPatientDepositHistoryDto;
    }

    @Override
    public void listnerForPaymentMethodChange() {
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class PatientDepositConverter {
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
