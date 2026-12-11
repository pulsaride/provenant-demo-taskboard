package com.divudi.adapters.out.legacy.core.data.dto;

import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.inward.AdmissionType;
import java.io.Serializable;
import java.util.Date;
import java.util.EnumMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import java.util.logging.Level;
import java.util.logging.Logger;

public class BhtPaymentSummaryDTO implements Serializable {

    public BhtPaymentSummaryDTO() {
    }

    private static final Logger LOG = Logger.getLogger(BhtPaymentSummaryDTO.class.getName());

    private Long encounterDatabaseId;

    private String bhtNo;

    private String patientName;

    private Date dateOfAdmission;

    private Date dateOfDischarge;

    private AdmissionType admissionType;

    private Map<PaymentMethod, Double> depositsByMethod = new EnumMap<>(PaymentMethod.class);

    private Map<PaymentMethod, Double> paymentsByMethod = new EnumMap<>(PaymentMethod.class);

    private Map<PaymentMethod, Double> postFinalPaymentsByMethod = new EnumMap<>(PaymentMethod.class);

    private double creditBilledTotal;

    private double creditSettlementTotal;

    private String creditCompanyNames;

    private final Set<String> creditCompanyNamesSet = new HashSet<>();

    private String finalBillNumber;

    private double finalBillTotal;

    public double getTotalDeposits() {
        return depositsByMethod.values().stream().mapToDouble(Double::doubleValue).sum();
    }

    public double getDepositForMethod(PaymentMethod method) {
        return depositsByMethod.getOrDefault(method, 0.0);
    }

    public void addDeposit(PaymentMethod method, double amount) {
        if (method == null) {
            LOG.log(Level.WARNING, "BHT {0}: deposit of {1} has null PaymentMethod — amount dropped from totals",
                    new Object[]{bhtNo, amount});
            return;
        }
        depositsByMethod.merge(method, amount, Double::sum);
    }

    public double getDepositCash() {
        return getDepositForMethod(PaymentMethod.Cash);
    }

    public double getDepositCard() {
        return getDepositForMethod(PaymentMethod.Card);
    }

    public double getDepositOther() {
        return (getTotalDeposits() - getDepositCash()) - getDepositCard();
    }

    public double getTotalPayments() {
        return paymentsByMethod.values().stream().mapToDouble(Double::doubleValue).sum();
    }

    public double getPaymentForMethod(PaymentMethod method) {
        return paymentsByMethod.getOrDefault(method, 0.0);
    }

    public void addPayment(PaymentMethod method, double amount) {
        if (method == null) {
            LOG.log(Level.WARNING, "BHT {0}: payment of {1} has null PaymentMethod — amount dropped from totals",
                    new Object[]{bhtNo, amount});
            return;
        }
        paymentsByMethod.merge(method, amount, Double::sum);
    }

    public double getPaymentCash() {
        return getPaymentForMethod(PaymentMethod.Cash);
    }

    public double getPaymentCard() {
        return getPaymentForMethod(PaymentMethod.Card);
    }

    public double getPaymentCredit() {
        return getPaymentForMethod(PaymentMethod.Credit);
    }

    public double getPaymentOther() {
        return ((getTotalPayments() - getPaymentCash()) - getPaymentCard()) - getPaymentCredit();
    }

    public double getTotalPostFinalPayments() {
        return postFinalPaymentsByMethod.values().stream().mapToDouble(Double::doubleValue).sum();
    }

    public double getPostFinalPaymentForMethod(PaymentMethod method) {
        return postFinalPaymentsByMethod.getOrDefault(method, 0.0);
    }

    public void addPostFinalPayment(PaymentMethod method, double amount) {
        if (method == null) {
            LOG.log(Level.WARNING, "BHT {0}: post-final payment of {1} has null PaymentMethod — amount dropped from totals",
                    new Object[]{bhtNo, amount});
            return;
        }
        postFinalPaymentsByMethod.merge(method, amount, Double::sum);
    }

    public double getPostFinalCash() {
        return getPostFinalPaymentForMethod(PaymentMethod.Cash);
    }

    public double getPostFinalCard() {
        return getPostFinalPaymentForMethod(PaymentMethod.Card);
    }

    public double getPostFinalCredit() {
        return getPostFinalPaymentForMethod(PaymentMethod.Credit);
    }

    public double getPostFinalOther() {
        return ((getTotalPostFinalPayments() - getPostFinalCash()) - getPostFinalCard()) - getPostFinalCredit();
    }

    public double getTotalAllMoneyIn() {
        return (getTotalDeposits() + getTotalPayments()) + getTotalPostFinalPayments();
    }

    public void addCreditCompanyBill(double billedAmount, double settledAmount, String companyName) {
        creditBilledTotal += billedAmount;
        creditSettlementTotal += settledAmount;
        if (companyName != null && !companyName.isBlank()) {
            if (creditCompanyNamesSet.add(companyName)) {
                if (creditCompanyNames == null || creditCompanyNames.isBlank()) {
                    creditCompanyNames = companyName;
                } else {
                    creditCompanyNames = creditCompanyNames + " / " + companyName;
                }
            }
        }
    }

    public double getCreditBalance() {
        return creditBilledTotal - creditSettlementTotal;
    }

    public Long getEncounterDatabaseId() {
        return encounterDatabaseId;
    }

    public void setEncounterDatabaseId(Long encounterDatabaseId) {
        this.encounterDatabaseId = encounterDatabaseId;
    }

    public String getBhtNo() {
        return bhtNo;
    }

    public void setBhtNo(String bhtNo) {
        this.bhtNo = bhtNo;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public Date getDateOfAdmission() {
        return dateOfAdmission;
    }

    public void setDateOfAdmission(Date dateOfAdmission) {
        this.dateOfAdmission = dateOfAdmission;
    }

    public Date getDateOfDischarge() {
        return dateOfDischarge;
    }

    public void setDateOfDischarge(Date dateOfDischarge) {
        this.dateOfDischarge = dateOfDischarge;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public Map<PaymentMethod, Double> getDepositsByMethod() {
        return depositsByMethod;
    }

    public Map<PaymentMethod, Double> getPaymentsByMethod() {
        return paymentsByMethod;
    }

    public Map<PaymentMethod, Double> getPostFinalPaymentsByMethod() {
        return postFinalPaymentsByMethod;
    }

    public double getCreditBilledTotal() {
        return creditBilledTotal;
    }

    public void setCreditBilledTotal(double creditBilledTotal) {
        this.creditBilledTotal = creditBilledTotal;
    }

    public double getCreditSettlementTotal() {
        return creditSettlementTotal;
    }

    public void setCreditSettlementTotal(double creditSettlementTotal) {
        this.creditSettlementTotal = creditSettlementTotal;
    }

    public String getCreditCompanyNames() {
        return creditCompanyNames != null ? creditCompanyNames : "";
    }

    public void setCreditCompanyNames(String creditCompanyNames) {
        this.creditCompanyNames = creditCompanyNames;
    }

    public String getFinalBillNumber() {
        return finalBillNumber != null ? finalBillNumber : "";
    }

    public void setFinalBillNumber(String finalBillNumber) {
        this.finalBillNumber = finalBillNumber;
    }

    public double getFinalBillTotal() {
        return finalBillTotal;
    }

    public void setFinalBillTotal(double finalBillTotal) {
        this.finalBillTotal = finalBillTotal;
    }

    public double getTotalBalance() {
        if ((finalBillNumber == null) || finalBillNumber.isBlank()) {
            return 0.0;
        }
        return (((finalBillTotal - getTotalDeposits()) - getTotalPayments()) - getTotalPostFinalPayments()) - creditBilledTotal;
    }
}
