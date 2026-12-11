package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.HistoryType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientDeposit;
import com.divudi.core.entity.PatientDepositHistory;
import com.divudi.core.entity.Payment;
import com.divudi.adapters.out.legacy.core.facade.PatientDepositFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientDepositHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PatientDepositService {

    @Autowired
    @Lazy
    private PatientDepositFacade patientDepositFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    PatientDepositHistoryFacade patientDepositHistoryFacade;

    private final ConfigOptionApplicationController configOptionApplicationController;

    public PatientDepositService(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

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

        save(p);

        // Refresh patient to ensure it's in current UnitOfWork
        Patient managedPatient = patientFacade.find(p.getId());

        if (pd == null) {
            pd = new PatientDeposit();
            pd.setBalance(0.0);
            pd.setPatient(managedPatient);
            pd.setDepartment(d);
            pd.setInstitution(d.getInstitution());
            pd.setSite(d.getSite());
            pd.setCreatedAt(new Date());
            patientDepositFacade.create(pd);
        }
        return pd;
    }

    private void save(Patient p) {
        if (p == null) {
            return;
        }
        if (p.getId() == null) {
            patientFacade.create(p);
        } else {
            patientFacade.edit(p);
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public void updateBalance(Payment p, PatientDeposit pd) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateBalance — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void updateBalance(Bill b, PatientDeposit pd) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateBalance — see lower::lir's module docs");
    }

    public void handlePatientDepositBill(Bill b, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance + b.getNetTotal();
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDeposit, pd, b, beforeBalance, afterBalance, Math.abs(b.getNetTotal()));
    }

    public void handlePatientDepositBillReturn(Bill b, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance - Math.abs(b.getNetTotal());
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDepositReturn, pd, b, beforeBalance, afterBalance, 0 - Math.abs(b.getNetTotal()));
    }

    public void handlePatientDepositBillCancel(Bill b, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance - Math.abs(b.getNetTotal());
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDepositCancel, pd, b, beforeBalance, afterBalance, 0 - Math.abs(b.getNetTotal()));
    }

    public void handleOPDBill(Bill b, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance - Math.abs(b.getNetTotal());
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDepositUtilization, pd, b, beforeBalance, afterBalance, 0 - Math.abs(b.getNetTotal()));
    }

    public void handleInPayment(Payment p, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance + Math.abs(p.getPaidValue());
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDepositUtilization, pd, p.getBill(), beforeBalance, afterBalance,  Math.abs(p.getPaidValue()));
    }

    public void handleOutPayment(Payment p, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance - Math.abs( p.getPaidValue());
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDepositUtilization, pd, p.getBill(), beforeBalance, afterBalance,  0 - Math.abs(p.getPaidValue()));
    }

    public void handleOPDBillCancel(Bill b, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance + Math.abs(b.getNetTotal());
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDepositUtilizationCancel, pd, b, beforeBalance, afterBalance, Math.abs(b.getNetTotal()));
    }

    public void handleOPDBillRefund(Bill b, PatientDeposit pd) {
        Double beforeBalance = pd.getBalance();
        Double afterBalance = beforeBalance + Math.abs(b.getNetTotal());
        pd.setBalance(afterBalance);
        patientDepositFacade.edit(pd);
        JsfUtil.addSuccessMessage("Balance Updated.");
        createPatientDepositHitory(HistoryType.PatientDepositUtilizationReturn, pd, b, beforeBalance, afterBalance, Math.abs(b.getNetTotal()));
    }

    public void createPatientDepositHitory(HistoryType ht, PatientDeposit pd, Bill b, Double beforeBalance, Double afterBalance, Double transactionValue) {
        PatientDepositHistory pdh = new PatientDepositHistory();
        pdh.setPatientDeposit(pd);
        pdh.setBill(b);
        pdh.setHistoryType(ht);
        pdh.setBalanceBeforeTransaction(beforeBalance);
        pdh.setTransactionValue(transactionValue);
        pdh.setBalanceAfterTransaction(afterBalance);
        pdh.setCreater(b.getCreater());
        pdh.setCreatedAt(new Date());
        pdh.setDepartment(b.getDepartment());
        pdh.setInstitution(b.getInstitution());
        Institution site = null;
        if ((b.getDepartment() != null) && (b.getDepartment().getSite() != null)) {
            site = b.getDepartment().getSite();
        }
        pdh.setSite(site);
        Patient patient = pd.getPatient();
        pdh.setPatientDepositBalanceForSite(calculatePatientBalanceForSite(patient, site));
        pdh.setPatientDepositBalanceForInstitution(calculatePatientBalanceForInstitution(patient, b.getInstitution()));
        pdh.setPatientDepositBalanceForAllInstitutions(calculatePatientBalanceGlobal(patient));
        pdh.setAllPatientsDepositBalanceForDepartment(calculateAllPatientsBalanceForDepartment(b.getDepartment()));
        pdh.setAllPatientsDepositBalanceForSite(calculateAllPatientsBalanceForSite(site));
        pdh.setAllPatientsDepositBalanceForInstitution(calculateAllPatientsBalanceForInstitution(b.getInstitution()));
        pdh.setAllPatientsDepositBalanceForAllInstitutions(calculateAllPatientsBalanceGlobal());
        patientDepositHistoryFacade.create(pdh);
    }

    private Double calculatePatientBalanceForSite(Patient patient, Institution site) {
        if ((patient == null) || (site == null)) {
            return 0.0;
        }
        String jpql = (("SELECT COALESCE(SUM(pd.balance), 0) FROM PatientDeposit pd " + "WHERE pd.patient = :patient ") + "AND pd.site = :site ") + "AND pd.retired = false";
        Map<String, Object> m = new HashMap<>();
        m.put("patient", patient);
        m.put("site", site);
        return patientDepositFacade.findDoubleByJpql(jpql, m);
    }

    private Double calculatePatientBalanceForInstitution(Patient patient, Institution institution) {
        if ((patient == null) || (institution == null)) {
            return 0.0;
        }
        String jpql = (("SELECT COALESCE(SUM(pd.balance), 0) FROM PatientDeposit pd " + "WHERE pd.patient = :patient ") + "AND pd.institution = :institution ") + "AND pd.retired = false";
        Map<String, Object> m = new HashMap<>();
        m.put("patient", patient);
        m.put("institution", institution);
        return patientDepositFacade.findDoubleByJpql(jpql, m);
    }

    private Double calculatePatientBalanceGlobal(Patient patient) {
        if (patient == null) {
            return 0.0;
        }
        String jpql = ("SELECT COALESCE(SUM(pd.balance), 0) FROM PatientDeposit pd " + "WHERE pd.patient = :patient ") + "AND pd.retired = false";
        Map<String, Object> m = new HashMap<>();
        m.put("patient", patient);
        return patientDepositFacade.findDoubleByJpql(jpql, m);
    }

    private Double calculateAllPatientsBalanceForDepartment(Department department) {
        if (department == null) {
            return 0.0;
        }
        String jpql = ("SELECT COALESCE(SUM(pd.balance), 0) FROM PatientDeposit pd " + "WHERE pd.department = :department ") + "AND pd.retired = false";
        Map<String, Object> m = new HashMap<>();
        m.put("department", department);
        return patientDepositFacade.findDoubleByJpql(jpql, m);
    }

    private Double calculateAllPatientsBalanceForSite(Institution site) {
        if (site == null) {
            return 0.0;
        }
        String jpql = ("SELECT COALESCE(SUM(pd.balance), 0) FROM PatientDeposit pd " + "WHERE pd.site = :site ") + "AND pd.retired = false";
        Map<String, Object> m = new HashMap<>();
        m.put("site", site);
        return patientDepositFacade.findDoubleByJpql(jpql, m);
    }

    private Double calculateAllPatientsBalanceForInstitution(Institution institution) {
        if (institution == null) {
            return 0.0;
        }
        String jpql = ("SELECT COALESCE(SUM(pd.balance), 0) FROM PatientDeposit pd " + "WHERE pd.institution = :institution ") + "AND pd.retired = false";
        Map<String, Object> m = new HashMap<>();
        m.put("institution", institution);
        return patientDepositFacade.findDoubleByJpql(jpql, m);
    }

    private Double calculateAllPatientsBalanceGlobal() {
        String jpql = "SELECT COALESCE(SUM(pd.balance), 0) FROM PatientDeposit pd " + "WHERE pd.retired = false";
        Map<String, Object> m = new HashMap<>();
        return patientDepositFacade.findDoubleByJpql(jpql, m);
    }
}
