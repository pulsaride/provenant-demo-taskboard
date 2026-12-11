package com.divudi.adapters.out.legacy.bean.report;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.PatientController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.dto.PatientDepositBalanceDto;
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
public class PatientSpecificDepositBalanceReportController implements Serializable {

    public PatientSpecificDepositBalanceReportController() {
    }

    @Autowired
    @Lazy
    private PatientDepositHistoryFacade patientDepositHistoryFacade;

    @Inject
    private SessionController sessionController;

    @Inject
    private PatientController patientController;

    private Date reportDate;

    private List<PatientDepositBalanceDto> patientDepositBalanceDtos;

    private double totalBalance;

    private void initializeDate() {
        if (reportDate == null) {
            reportDate = new Date();
        }
    }

    public void processPatientDepositBalanceReport() {
        if (patientController.getPatient() == null) {
            JsfUtil.addErrorMessage("Please select a patient first");
            return;
        }

        initializeDate();
        patientDepositBalanceDtos = fetchPatientSpecificDepositBalances();
        calculateTotals();

        if (patientDepositBalanceDtos == null || patientDepositBalanceDtos.isEmpty()) {
            JsfUtil.addErrorMessage("No deposit balance found for the selected patient");
        }
    }

    private List<PatientDepositBalanceDto> fetchPatientSpecificDepositBalances() {
        Date endOfDay = CommonFunctions.getEndOfDay(reportDate);

        // Build a subquery to get the MAX(id) for each department for this patient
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
        jpql.append("AND pdh.patientDeposit.patient = :patient ");

        // Subquery to get max ID for each department for this patient
        jpql.append("AND pdh.id = (");
        jpql.append("SELECT MAX(pdh2.id) FROM PatientDepositHistory pdh2 ");
        jpql.append("WHERE pdh2.retired = :ret ");
        jpql.append("AND pdh2.createdAt <= :endDate ");
        jpql.append("AND pdh2.patientDeposit.patient = :patient ");
        jpql.append("AND pdh2.department = pdh.department");
        jpql.append(") ");

        jpql.append("ORDER BY pdh.department.name");

        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("endDate", endOfDay);
        m.put("patient", patientController.getPatient());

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

    public void clearPatientDepositBalanceReport() {
        reportDate = new Date();
        patientDepositBalanceDtos = null;
        totalBalance = 0.0;
    }

    public String navigateToPatientSpecificDepositBalanceReport() {
        clearPatientDepositBalanceReport();
        return "/patient_deposit/patient_specific_deposit_balance_report?faces-redirect=true";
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
