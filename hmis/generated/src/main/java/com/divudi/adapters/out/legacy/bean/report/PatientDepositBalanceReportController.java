package com.divudi.adapters.out.legacy.bean.report;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.data.dto.PatientDepositBalanceDto;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Patient;
import com.divudi.adapters.out.legacy.core.facade.PatientDepositHistoryFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@SessionScope
public class PatientDepositBalanceReportController implements Serializable {

    public PatientDepositBalanceReportController() {
    }

    @Autowired
    @Lazy
    private PatientDepositHistoryFacade patientDepositHistoryFacade;

    @Inject
    private SessionController sessionController;

    private Date reportDate;

    private Institution institution;

    private Institution site;

    private Department department;

    private Patient patient;

    private List<PatientDepositBalanceDto> patientDepositBalanceDtos;

    private double totalBalance;

    private void initializeDate() {
        if (reportDate == null) {
            reportDate = new Date();
        }
    }

    public void generateReport() {
        initializeDate();
        patientDepositBalanceDtos = fetchPatientDepositBalances();
        calculateTotals();
        if (patientDepositBalanceDtos == null || patientDepositBalanceDtos.isEmpty()) {
            JsfUtil.addErrorMessage("No data found for the selected criteria");
        }
    }

    private List<PatientDepositBalanceDto> fetchPatientDepositBalances() {
        Date endOfDay = CommonFunctions.getEndOfDay(reportDate);

        // Build a subquery to get the MAX(id) for each patient+department combination
        // Then join back to get the full record details
        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT NEW com.divudi.core.data.dto.PatientDepositBalanceDto(");
        jpql.append("pdh.id, ");
        jpql.append("pdh.patientDeposit.patient.id, ");
        jpql.append("pdh.patientDeposit.patient.person.name, ");
        jpql.append("pdh.patientDeposit.patient.phn, ");
        jpql.append("pdh.department.id, ");
        jpql.append("pdh.department.name, ");
        jpql.append("pdh.site.id, ");
        jpql.append("pdh.site.name, ");
        jpql.append("pdh.institution.id, ");
        jpql.append("pdh.institution.name, ");
        jpql.append("pdh.balanceAfterTransaction");
        jpql.append(") ");
        jpql.append("FROM PatientDepositHistory pdh ");
        jpql.append("WHERE pdh.retired = :ret ");
        jpql.append("AND pdh.createdAt <= :endDate ");
        jpql.append("AND pdh.balanceAfterTransaction > 0 ");

        // Subquery to get max ID for each patient+department combination
        jpql.append("AND pdh.id = (");
        jpql.append("SELECT MAX(pdh2.id) FROM PatientDepositHistory pdh2 ");
        jpql.append("WHERE pdh2.retired = :ret ");
        jpql.append("AND pdh2.createdAt <= :endDate ");
        jpql.append("AND pdh2.patientDeposit.patient = pdh.patientDeposit.patient ");
        jpql.append("AND pdh2.department = pdh.department");
        jpql.append(") ");

        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("endDate", endOfDay);

        if (institution != null) {
            jpql.append("AND pdh.institution = :institution ");
            m.put("institution", institution);
        }

        if (site != null) {
            jpql.append("AND pdh.site = :site ");
            m.put("site", site);
        }

        if (department != null) {
            jpql.append("AND pdh.department = :department ");
            m.put("department", department);
        }

        jpql.append("ORDER BY pdh.patientDeposit.patient.phn, pdh.department.name");

        List<?> results = patientDepositHistoryFacade.findLightsByJpql(jpql.toString(), m, TemporalType.TIMESTAMP);
        List<PatientDepositBalanceDto> dtos = new ArrayList<>();
        for (Object obj : results) {
            if (obj instanceof PatientDepositBalanceDto) {
                dtos.add((PatientDepositBalanceDto) obj);
            }
        }
        return dtos;
    }

    private void calculateTotals() {
        totalBalance = 0.0;

        if (patientDepositBalanceDtos != null) {
            for (PatientDepositBalanceDto dto : patientDepositBalanceDtos) {
                if (dto.getBalance() != null) {
                    totalBalance += dto.getBalance();
                }
            }
        }
    }

    public void clearReport() {
        reportDate = new Date();
        institution = null;
        site = null;
        department = null;
        patientDepositBalanceDtos = null;
        totalBalance = 0.0;
    }

    public String navigateToPatientDepositBalanceReport() {
        clearReport();
        return "/patient_deposit/patient_deposit_balance_report?faces-redirect=true";
    }

    public Date getReportDate() {
        if (reportDate == null) {
            reportDate = new Date();
        }
        return reportDate;
    }

    public void setReportDate(Date reportDate) {
        this.reportDate = reportDate;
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

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public List<PatientDepositBalanceDto> getPatientDepositBalanceDtos() {
        return patientDepositBalanceDtos;
    }

    public void setPatientDepositBalanceDtos(List<PatientDepositBalanceDto> patientDepositBalanceDtos) {
        this.patientDepositBalanceDtos = patientDepositBalanceDtos;
    }

    public double getTotalBalance() {
        return totalBalance;
    }

    public void setTotalBalance(double totalBalance) {
        this.totalBalance = totalBalance;
    }
}
