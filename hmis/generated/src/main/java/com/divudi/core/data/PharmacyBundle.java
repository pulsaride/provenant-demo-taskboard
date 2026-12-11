package com.divudi.core.data;

import com.divudi.core.entity.Bill; import com.divudi.core.entity.BillItem; import com.divudi.core.entity.Department; import com.divudi.core.entity.Institution; import com.divudi.core.entity.ReportTemplate; import com.divudi.core.entity.WebUser;
import java.util.*;

import com.divudi.core.entity.channel.SessionInstance;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.light.common.BillLight;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Comparator;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.UUID;
import com.divudi.adapters.out.legacy.core.data.PharmacyRow;
import com.divudi.domain.core.data.Denomination;
import com.divudi.domain.core.data.PaymentHandover;

public class PharmacyBundle implements Serializable {

    public PharmacyBundle() {
        this.id = UUID.randomUUID();
        this.rows = new ArrayList<>();
    }

    public PharmacyBundle(List<?> entries) {
        // TODO(body: retention_unresolved_type_name)
        throw new com.divudi.domain.provenant.engine.EngineStubException("not implemented");
    }

    private static final long serialVersionUID = 1L;

    private UUID id;

    private List<com.divudi.core.entity.cashTransaction.Denomination> denominations;

    private List<PharmacyBundle> bundles;

    private ReportTemplate reportTemplate;

    private List<PharmacyRow> rows;

    private PharmacyRow summaryRow;

    private Map<String, List<BillItem>> groupedBillItems;

    private Map<Institution, List<Bill>> groupedBillItemsByInstitution;

    private String name;

    private String bundleType;

    private String description;

    private SessionInstance sessionInstance;

    private PaymentMethod paymentMethod;

    private double netTotal;

    private double paidTotal;

    private double saleValue;

    private double purchaseValue;

    private double grossProfitValue;

    private BigDecimal grossSaleRate = BigDecimal.ZERO;

    private BigDecimal discountRate = BigDecimal.ZERO;

    private BigDecimal marginRate = BigDecimal.ZERO;

    private BigDecimal netSaleRate = BigDecimal.ZERO;

    private BigDecimal grossSaleValue = BigDecimal.ZERO;

    private BigDecimal marginValue = BigDecimal.ZERO;

    private BigDecimal discountValue = BigDecimal.ZERO;

    private BigDecimal netSaleValue = BigDecimal.ZERO;

    private double onCallValue;

    private double cashValue;

    private double cardValue;

    private double multiplePaymentMethodsValue;

    private double staffValue;

    private double creditValue;

    private double staffWelfareValue;

    private double voucherValue;

    private double iouValue;

    private double agentValue;

    private double chequeValue;

    private double slipValue;

    private double eWalletValue;

    private double patientDepositValue;

    private double patientPointsValue;

    private double onlineSettlementValue;

    private boolean hasOnCallTransaction;

    private boolean hasCashTransaction;

    private boolean hasCardTransaction;

    private boolean hasMultiplePaymentMethodsTransaction;

    private boolean hasStaffTransaction;

    private boolean hasCreditTransaction;

    private boolean hasStaffWelfareTransaction;

    private boolean hasVoucherTransaction;

    private boolean hasIouTransaction;

    private boolean hasAgentTransaction;

    private boolean hasChequeTransaction;

    private boolean hasSlipTransaction;

    private boolean hasEWalletTransaction;

    private boolean hasPatientDepositTransaction;

    private boolean hasPatientPointsTransaction;

    private boolean hasOnlineSettlementTransaction;

    private WebUser user;

    private WebUser fromUser;

    private WebUser toUser;

    private Date date;

    private Department department;

    private List<Department> departments;

    private Bill startBill;

    private Bill endBill;

    private PaymentHandover paymentHandover;

    private boolean selected;

    private boolean patientDepositsAreConsideredInHandingover = true;

    private Double quantity;

    private Double freeQuantity;

    private Double quantityPlusFreeQuantity;

    private Double quantityValueAtPurchaseRate;

    private Double freeQuantityValueAtPurchaseRate;

    private Double quantityPlusFreeQuantityValueAtPurchaseRate;

    private Double quantityValueAtRetailSaleRate;

    private Double freeQuantityValueAtRetailSaleRate;

    private Double quantityPlusFreeQuantityValueAtRetailSaleRate;

    public void populateSummaryRow() {
        // Initialize all sums to zero
        double sumOfCashValues = 0.0;
        double sumOfCardValues = 0.0;
        double sumOfMultiplePaymentMethodsValues = 0.0;
        double sumOfStaffValues = 0.0;
        double sumOfCreditValues = 0.0;
        double sumOfStaffWelfareValues = 0.0;
        double sumOfVoucherValues = 0.0;
        double sumOfIouValues = 0.0;
        double sumOfAgentValues = 0.0;
        double sumOfChequeValues = 0.0;
        double sumOfSlipValues = 0.0;
        double sumOfEWalletValues = 0.0;
        double sumOfPatientDepositValues = 0.0;
        double sumOfPatientPointsValues = 0.0;
        double sumOfOnlineSettlementValues = 0.0;
        double sumOfNoneValues = 0.0;
        double sumOfOpdCreditValues = 0.0;
        double sumOfInpatientCreditValues = 0.0;

        double sumOfGrossTotal = 0.0;
        double sumOfDiscount = 0.0;
        double sumOfServiceCharge = 0.0;
        double sumOfTax = 0.0;
        double sumOfActualTotal = 0.0;
        double sumOfNetTotal = 0.0;

        BigDecimal sumOfStocksAtCostRate = BigDecimal.ZERO;
        BigDecimal sumOfStocksAtPurchaseRate = BigDecimal.ZERO;
        BigDecimal sumOfStocksAtRetailSaleRate = BigDecimal.ZERO;

        // Aggregate all rows
        for (PharmacyRow r : rows) {
            sumOfCashValues += r.getCashValue();
            sumOfCardValues += r.getCardValue();
            sumOfMultiplePaymentMethodsValues += r.getMultiplePaymentMethodsValue();
            sumOfStaffValues += r.getStaffValue();
            sumOfCreditValues += r.getCreditValue();
            sumOfStaffWelfareValues += r.getStaffWelfareValue();
            sumOfVoucherValues += r.getVoucherValue();
            sumOfIouValues += r.getIouValue();
            sumOfAgentValues += r.getAgentValue();
            sumOfChequeValues += r.getChequeValue();
            sumOfSlipValues += r.getSlipValue();
            sumOfEWalletValues += r.getEwalletValue();
            sumOfPatientDepositValues += r.getPatientDepositValue();
            sumOfPatientPointsValues += r.getPatientPointsValue();
            sumOfOnlineSettlementValues += r.getOnlineSettlementValue();
            sumOfNoneValues += r.getNoneValue();
            sumOfOpdCreditValues += r.getOpdCreditValue();
            sumOfInpatientCreditValues += r.getInpatientCreditValue();

            sumOfGrossTotal += r.getGrossTotal();
            sumOfDiscount += r.getDiscount();
            sumOfServiceCharge += r.getServiceCharge();
            sumOfTax += r.getTax();
            sumOfActualTotal += r.getActualTotal();
            sumOfNetTotal += r.getNetTotal();

            if (r.getValueOfStocksAtCostRate() != null) {
                sumOfStocksAtCostRate = sumOfStocksAtCostRate.add(r.getValueOfStocksAtCostRate());
            }
            if (r.getValueOfStocksAtPurchaseRate() != null) {
                sumOfStocksAtPurchaseRate = sumOfStocksAtPurchaseRate.add(r.getValueOfStocksAtPurchaseRate());
            }
            if (r.getValueOfStocksAtRetailSaleRate() != null) {
                sumOfStocksAtRetailSaleRate = sumOfStocksAtRetailSaleRate.add(r.getValueOfStocksAtRetailSaleRate());
            }
        }

        // Set summary row values
        getSummaryRow().setCashValue(sumOfCashValues);
        getSummaryRow().setCardValue(sumOfCardValues);
        getSummaryRow().setMultiplePaymentMethodsValue(sumOfMultiplePaymentMethodsValues);
        getSummaryRow().setStaffValue(sumOfStaffValues);
        getSummaryRow().setCreditValue(sumOfCreditValues);
        getSummaryRow().setStaffWelfareValue(sumOfStaffWelfareValues);
        getSummaryRow().setVoucherValue(sumOfVoucherValues);
        getSummaryRow().setIouValue(sumOfIouValues);
        getSummaryRow().setAgentValue(sumOfAgentValues);
        getSummaryRow().setChequeValue(sumOfChequeValues);
        getSummaryRow().setSlipValue(sumOfSlipValues);
        getSummaryRow().setEwalletValue(sumOfEWalletValues);
        getSummaryRow().setPatientDepositValue(sumOfPatientDepositValues);
        getSummaryRow().setPatientPointsValue(sumOfPatientPointsValues);
        getSummaryRow().setOnlineSettlementValue(sumOfOnlineSettlementValues);
        getSummaryRow().setNoneValue(sumOfNoneValues);
        getSummaryRow().setOpdCreditValue(sumOfOpdCreditValues);
        getSummaryRow().setInpatientCreditValue(sumOfInpatientCreditValues);

        getSummaryRow().setGrossTotal(sumOfGrossTotal);
        getSummaryRow().setDiscount(sumOfDiscount);
        getSummaryRow().setServiceCharge(sumOfServiceCharge);
        getSummaryRow().setTax(sumOfTax);
        getSummaryRow().setActualTotal(sumOfActualTotal);
        getSummaryRow().setNetTotal(sumOfNetTotal);

        getSummaryRow().setValueOfStocksAtCostRate(sumOfStocksAtCostRate);
        getSummaryRow().setValueOfStocksAtPurchaseRate(sumOfStocksAtPurchaseRate);
        getSummaryRow().setValueOfStocksAtRetailSaleRate(sumOfStocksAtRetailSaleRate);
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateProcurementForBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateProcurementForBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:populateRowFromBill)
    public void generateProcurementForBillLights() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateProcurementForBillLights — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateRetailAndCostDetailsForPharmaceuticalBillItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateRetailAndCostDetailsForPharmaceuticalBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateRetailAndCostDetailsForPharmaceuticalBillType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateRetailAndCostDetailsForPharmaceuticalBillType — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateProcurementDetailsForBillItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateProcurementDetailsForBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void groupSaleDetailsByItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for groupSaleDetailsByItems — see lower::lir's module docs");
    }

    public void summarizeMovementOutByItem() {
        grossSaleValue = BigDecimal.ZERO;
        marginValue = BigDecimal.ZERO;
        discountValue = BigDecimal.ZERO;
        netSaleValue = BigDecimal.ZERO;
        quantity = 0.0;

        for (PharmacyRow r : getRows()) {
            if (r.getQuantity() != null) {
                quantity += r.getQuantity();
            }
            if (r.getGrossSaleValue() != null) {
                grossSaleValue = grossSaleValue.add(r.getGrossSaleValue());
            }
            if (r.getMarginValue() != null) {
                marginValue = marginValue.add(r.getMarginValue());
            }
            if (r.getDiscountValue() != null) {
                discountValue = discountValue.add(r.getDiscountValue());
            }
            if (r.getNetSaleValue() != null) {
                netSaleValue = netSaleValue.add(r.getNetSaleValue());
            }
        }

        summaryRow = new PharmacyRow();
        summaryRow.setGrossSaleValue(grossSaleValue);
        summaryRow.setMarginValue(marginValue);
        summaryRow.setDiscountValue(discountValue);
        summaryRow.setNetSaleValue(netSaleValue);
        summaryRow.setQuantity(quantity);
    }

    // TODO(body: retention_unresolved_type_name)
    public void generatePaymentDetailsForBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePaymentDetailsForBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generatePaymentDetailsGroupedByBillType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePaymentDetailsGroupedByBillType — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generatePaymentDetailsGroupedDiscountSchemeAndAdmissionType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePaymentDetailsGroupedDiscountSchemeAndAdmissionType — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generatePaymentDetailsGroupedByBillTypeAndDiscountSchemeAndAdmissionType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePaymentDetailsGroupedByBillTypeAndDiscountSchemeAndAdmissionType — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generatePaymentDetailsGroupedByBillTypeAndDiscountSchemeAndAdmissionTypeDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePaymentDetailsGroupedByBillTypeAndDiscountSchemeAndAdmissionTypeDto — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generatePharmacyPurchaseGroupedByBillType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePharmacyPurchaseGroupedByBillType — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generatePharmacyPurchaseGroupedByBillTypeDtos() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePharmacyPurchaseGroupedByBillTypeDtos — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generatePaymentDetailsForBillsAndBatchBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePaymentDetailsForBillsAndBatchBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generatePaymentDetailsForBillsAndBatchBillsByDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePaymentDetailsForBillsAndBatchBillsByDate — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateBillPaymentValuesFromPayments)
    private void populateRowFromBill(PharmacyRow r, Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateRowFromBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateBillPaymentValuesFromPayments)
    private void populateRowFromBill(PharmacyRow r, BillLight b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateRowFromBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateBillAndBatchBillPaymentValuesFromPaymentsByDate(PharmacyRow originalRow, PharmacyRow dailyRow) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateBillAndBatchBillPaymentValuesFromPaymentsByDate — see lower::lir's module docs");
    }

    private Date truncateToDateOnly(Date date) {
        if (date == null) {
            return null;
        }
        Calendar cal = Calendar.getInstance();
        cal.setTime(date);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        return cal.getTime();
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateBillPaymentValuesFromPayments(PharmacyRow r) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateBillPaymentValuesFromPayments — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateBillAndBatchBillPaymentValuesFromPayments(PharmacyRow r) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateBillAndBatchBillPaymentValuesFromPayments — see lower::lir's module docs");
    }

    private double nullSafeDouble(Double value) {
        return value != null ? value : 0.0;
    }

    private void resetTotals() {
        onCallValue = 0.0;
        cashValue = 0.0;
        cardValue = 0.0;
        multiplePaymentMethodsValue = 0.0;
        staffValue = 0.0;
        creditValue = 0.0;
        staffWelfareValue = 0.0;
        voucherValue = 0.0;
        iouValue = 0.0;
        agentValue = 0.0;
        chequeValue = 0.0;
        slipValue = 0.0;
        eWalletValue = 0.0;
        patientDepositValue = 0.0;
        patientPointsValue = 0.0;
        onlineSettlementValue = 0.0;
        hasOnCallTransaction = false;
        hasCashTransaction = false;
        hasCardTransaction = false;
        hasMultiplePaymentMethodsTransaction = false;
        hasStaffTransaction = false;
        hasCreditTransaction = false;
        hasStaffWelfareTransaction = false;
        hasVoucherTransaction = false;
        hasIouTransaction = false;
        hasAgentTransaction = false;
        hasChequeTransaction = false;
        hasSlipTransaction = false;
        hasEWalletTransaction = false;
        hasPatientDepositTransaction = false;
        hasPatientPointsTransaction = false;
        hasOnlineSettlementTransaction = false;
        saleValue = 0.0;
        purchaseValue = 0.0;
        grossProfitValue = 0.0;
    }

    // TODO(body: retention_unresolved_type_name)
    public void collectDepartments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for collectDepartments — see lower::lir's module docs");
    }

    public void aggregateTotalsFromAllChildBundles() {
        resetTotals(); // Resets all totals before computation

        if (bundles != null) {
            for (PharmacyBundle childBundle : bundles) {

                // Payment values
                onCallValue += childBundle.onCallValue;
                cashValue += childBundle.cashValue;
                cardValue += childBundle.cardValue;
                multiplePaymentMethodsValue += childBundle.multiplePaymentMethodsValue;
                staffValue += childBundle.staffValue;
                creditValue += childBundle.creditValue;
                staffWelfareValue += childBundle.staffWelfareValue;
                voucherValue += childBundle.voucherValue;
                iouValue += childBundle.iouValue;
                agentValue += childBundle.agentValue;
                chequeValue += childBundle.chequeValue;
                slipValue += childBundle.slipValue;
                eWalletValue += childBundle.eWalletValue;
                patientDepositValue += childBundle.patientDepositValue;
                patientPointsValue += childBundle.patientPointsValue;
                onlineSettlementValue += childBundle.onlineSettlementValue;

                // Aggregate flags
                hasOnCallTransaction |= childBundle.hasOnCallTransaction;
                hasCashTransaction |= childBundle.hasCashTransaction;
                hasCardTransaction |= childBundle.hasCardTransaction;
                hasMultiplePaymentMethodsTransaction |= childBundle.hasMultiplePaymentMethodsTransaction;
                hasStaffTransaction |= childBundle.hasStaffTransaction;
                hasCreditTransaction |= childBundle.hasCreditTransaction;
                hasStaffWelfareTransaction |= childBundle.hasStaffWelfareTransaction;
                hasVoucherTransaction |= childBundle.hasVoucherTransaction;
                hasIouTransaction |= childBundle.hasIouTransaction;
                hasAgentTransaction |= childBundle.hasAgentTransaction;
                hasChequeTransaction |= childBundle.hasChequeTransaction;
                hasSlipTransaction |= childBundle.hasSlipTransaction;
                hasEWalletTransaction |= childBundle.hasEWalletTransaction;
                hasPatientDepositTransaction |= childBundle.hasPatientDepositTransaction;
                hasPatientPointsTransaction |= childBundle.hasPatientPointsTransaction;
                hasOnlineSettlementTransaction |= childBundle.hasOnlineSettlementTransaction;

                saleValue += childBundle.saleValue;
                purchaseValue += childBundle.purchaseValue;
                grossProfitValue += childBundle.grossProfitValue;
            }
        }
    }

    public UUID getId() {
        if (id == null) {
            id = UUID.randomUUID();
        }
        return id;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if ((o == null) || (getClass() != o.getClass())) {
            return false;
        }
        PharmacyBundle that = (PharmacyBundle) (o);
        return Objects.equals(getId(), that.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(getId());
    }

    @Override
    public String toString() {
        return "ReportTemplateRowBundle{id=" + getId() + '}';
    }

    public List<com.divudi.core.entity.cashTransaction.Denomination> getDenominations() {
        return denominations;
    }

    public void setDenominations(List<com.divudi.core.entity.cashTransaction.Denomination> denominations) {
        this.denominations = denominations;
    }

    public List<PharmacyBundle> getBundles() {
        return bundles;
    }

    public void setBundles(List<PharmacyBundle> bundles) {
        this.bundles = bundles;
    }

    public ReportTemplate getReportTemplate() {
        return reportTemplate;
    }

    public void setReportTemplate(ReportTemplate reportTemplate) {
        this.reportTemplate = reportTemplate;
    }

    public List<PharmacyRow> getRows() {
        if (rows == null) {
            rows = new ArrayList<>();
        }
        return rows;
    }

    public void setRows(List<PharmacyRow> rows) {
        this.rows = rows;
    }

    public Map<String, List<BillItem>> getGroupedBillItems() {
        return groupedBillItems;
    }

    public void setGroupedBillItems(Map<String, List<BillItem>> groupedBillItems) {
        this.groupedBillItems = groupedBillItems;
    }

    public Map<Institution, List<Bill>> getGroupedBillItemsByInstitution() {
        return groupedBillItemsByInstitution;
    }

    public void setGroupedBillItemsByInstitution(Map<Institution, List<Bill>> groupedBillItemsByInstitution) {
        this.groupedBillItemsByInstitution = groupedBillItemsByInstitution;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getBundleType() {
        return bundleType;
    }

    public void setBundleType(String bundleType) {
        this.bundleType = bundleType;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public SessionInstance getSessionInstance() {
        return sessionInstance;
    }

    public void setSessionInstance(SessionInstance sessionInstance) {
        this.sessionInstance = sessionInstance;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public double getOnCallValue() {
        return onCallValue;
    }

    public void setOnCallValue(double onCallValue) {
        this.onCallValue = onCallValue;
    }

    public double getCashValue() {
        return cashValue;
    }

    public void setCashValue(double cashValue) {
        this.cashValue = cashValue;
    }

    public double getCardValue() {
        return cardValue;
    }

    public void setCardValue(double cardValue) {
        this.cardValue = cardValue;
    }

    public double getMultiplePaymentMethodsValue() {
        return multiplePaymentMethodsValue;
    }

    public void setMultiplePaymentMethodsValue(double multiplePaymentMethodsValue) {
        this.multiplePaymentMethodsValue = multiplePaymentMethodsValue;
    }

    public double getStaffValue() {
        return staffValue;
    }

    public void setStaffValue(double staffValue) {
        this.staffValue = staffValue;
    }

    public double getCreditValue() {
        return creditValue;
    }

    public void setCreditValue(double creditValue) {
        this.creditValue = creditValue;
    }

    public double getStaffWelfareValue() {
        return staffWelfareValue;
    }

    public void setStaffWelfareValue(double staffWelfareValue) {
        this.staffWelfareValue = staffWelfareValue;
    }

    public double getVoucherValue() {
        return voucherValue;
    }

    public void setVoucherValue(double voucherValue) {
        this.voucherValue = voucherValue;
    }

    public double getIouValue() {
        return iouValue;
    }

    public void setIouValue(double iouValue) {
        this.iouValue = iouValue;
    }

    public double getAgentValue() {
        return agentValue;
    }

    public void setAgentValue(double agentValue) {
        this.agentValue = agentValue;
    }

    public double getChequeValue() {
        return chequeValue;
    }

    public void setChequeValue(double chequeValue) {
        this.chequeValue = chequeValue;
    }

    public double getSlipValue() {
        return slipValue;
    }

    public void setSlipValue(double slipValue) {
        this.slipValue = slipValue;
    }

    public double geteWalletValue() {
        return eWalletValue;
    }

    public void seteWalletValue(double eWalletValue) {
        this.eWalletValue = eWalletValue;
    }

    public double getPatientDepositValue() {
        return patientDepositValue;
    }

    public void setPatientDepositValue(double patientDepositValue) {
        this.patientDepositValue = patientDepositValue;
    }

    public double getPatientPointsValue() {
        return patientPointsValue;
    }

    public void setPatientPointsValue(double patientPointsValue) {
        this.patientPointsValue = patientPointsValue;
    }

    public double getOnlineSettlementValue() {
        return onlineSettlementValue;
    }

    public void setOnlineSettlementValue(double onlineSettlementValue) {
        this.onlineSettlementValue = onlineSettlementValue;
    }

    public boolean isHasOnCallTransaction() {
        return hasOnCallTransaction;
    }

    public void setHasOnCallTransaction(boolean hasOnCallTransaction) {
        this.hasOnCallTransaction = hasOnCallTransaction;
    }

    public boolean isHasCashTransaction() {
        return hasCashTransaction;
    }

    public void setHasCashTransaction(boolean hasCashTransaction) {
        this.hasCashTransaction = hasCashTransaction;
    }

    public boolean isHasCardTransaction() {
        return hasCardTransaction;
    }

    public void setHasCardTransaction(boolean hasCardTransaction) {
        this.hasCardTransaction = hasCardTransaction;
    }

    public boolean isHasMultiplePaymentMethodsTransaction() {
        return hasMultiplePaymentMethodsTransaction;
    }

    public void setHasMultiplePaymentMethodsTransaction(boolean hasMultiplePaymentMethodsTransaction) {
        this.hasMultiplePaymentMethodsTransaction = hasMultiplePaymentMethodsTransaction;
    }

    public boolean isHasStaffTransaction() {
        return hasStaffTransaction;
    }

    public void setHasStaffTransaction(boolean hasStaffTransaction) {
        this.hasStaffTransaction = hasStaffTransaction;
    }

    public boolean isHasCreditTransaction() {
        return hasCreditTransaction;
    }

    public void setHasCreditTransaction(boolean hasCreditTransaction) {
        this.hasCreditTransaction = hasCreditTransaction;
    }

    public boolean isHasStaffWelfareTransaction() {
        return hasStaffWelfareTransaction;
    }

    public void setHasStaffWelfareTransaction(boolean hasStaffWelfareTransaction) {
        this.hasStaffWelfareTransaction = hasStaffWelfareTransaction;
    }

    public boolean isHasVoucherTransaction() {
        return hasVoucherTransaction;
    }

    public void setHasVoucherTransaction(boolean hasVoucherTransaction) {
        this.hasVoucherTransaction = hasVoucherTransaction;
    }

    public boolean isHasIouTransaction() {
        return hasIouTransaction;
    }

    public void setHasIouTransaction(boolean hasIouTransaction) {
        this.hasIouTransaction = hasIouTransaction;
    }

    public boolean isHasAgentTransaction() {
        return hasAgentTransaction;
    }

    public void setHasAgentTransaction(boolean hasAgentTransaction) {
        this.hasAgentTransaction = hasAgentTransaction;
    }

    public boolean isHasChequeTransaction() {
        return hasChequeTransaction;
    }

    public void setHasChequeTransaction(boolean hasChequeTransaction) {
        this.hasChequeTransaction = hasChequeTransaction;
    }

    public boolean isHasSlipTransaction() {
        return hasSlipTransaction;
    }

    public void setHasSlipTransaction(boolean hasSlipTransaction) {
        this.hasSlipTransaction = hasSlipTransaction;
    }

    public boolean isHasEWalletTransaction() {
        return hasEWalletTransaction;
    }

    public void setHasEWalletTransaction(boolean hasEWalletTransaction) {
        this.hasEWalletTransaction = hasEWalletTransaction;
    }

    public boolean isHasPatientDepositTransaction() {
        return hasPatientDepositTransaction;
    }

    public void setHasPatientDepositTransaction(boolean hasPatientDepositTransaction) {
        this.hasPatientDepositTransaction = hasPatientDepositTransaction;
    }

    public boolean isHasPatientPointsTransaction() {
        return hasPatientPointsTransaction;
    }

    public void setHasPatientPointsTransaction(boolean hasPatientPointsTransaction) {
        this.hasPatientPointsTransaction = hasPatientPointsTransaction;
    }

    public boolean isHasOnlineSettlementTransaction() {
        return hasOnlineSettlementTransaction;
    }

    public void setHasOnlineSettlementTransaction(boolean hasOnlineSettlementTransaction) {
        this.hasOnlineSettlementTransaction = hasOnlineSettlementTransaction;
    }

    public WebUser getUser() {
        return user;
    }

    public void setUser(WebUser user) {
        this.user = user;
    }

    public WebUser getFromUser() {
        return fromUser;
    }

    public void setFromUser(WebUser fromUser) {
        this.fromUser = fromUser;
    }

    public WebUser getToUser() {
        return toUser;
    }

    public void setToUser(WebUser toUser) {
        this.toUser = toUser;
    }

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public List<Department> getDepartments() {
        return departments;
    }

    public void setDepartments(List<Department> departments) {
        this.departments = departments;
    }

    public Bill getStartBill() {
        return startBill;
    }

    public void setStartBill(Bill startBill) {
        this.startBill = startBill;
    }

    public Bill getEndBill() {
        return endBill;
    }

    public void setEndBill(Bill endBill) {
        this.endBill = endBill;
    }

    public PaymentHandover getPaymentHandover() {
        return paymentHandover;
    }

    public void setPaymentHandover(PaymentHandover paymentHandover) {
        this.paymentHandover = paymentHandover;
    }

    public boolean isSelected() {
        return selected;
    }

    public void setSelected(boolean selected) {
        this.selected = selected;
    }

    public boolean isPatientDepositsAreConsideredInHandingover() {
        return patientDepositsAreConsideredInHandingover;
    }

    public void setPatientDepositsAreConsideredInHandingover(boolean patientDepositsAreConsideredInHandingover) {
        this.patientDepositsAreConsideredInHandingover = patientDepositsAreConsideredInHandingover;
    }

    public PharmacyRow getSummaryRow() {
        if (summaryRow == null) {
            summaryRow = new PharmacyRow();
        }
        return summaryRow;
    }

    public void setSummaryRow(PharmacyRow summaryRow) {
        this.summaryRow = summaryRow;
    }

    public Double getQuantity() {
        return quantity;
    }

    public void setQuantity(Double quantity) {
        this.quantity = quantity;
    }

    public Double getFreeQuantity() {
        return freeQuantity;
    }

    public void setFreeQuantity(Double freeQuantity) {
        this.freeQuantity = freeQuantity;
    }

    public Double getQuantityPlusFreeQuantity() {
        return quantityPlusFreeQuantity;
    }

    public void setQuantityPlusFreeQuantity(Double quantityPlusFreeQuantity) {
        this.quantityPlusFreeQuantity = quantityPlusFreeQuantity;
    }

    public Double getQuantityValueAtPurchaseRate() {
        return quantityValueAtPurchaseRate;
    }

    public void setQuantityValueAtPurchaseRate(Double quantityValueAtPurchaseRate) {
        this.quantityValueAtPurchaseRate = quantityValueAtPurchaseRate;
    }

    public Double getFreeQuantityValueAtPurchaseRate() {
        return freeQuantityValueAtPurchaseRate;
    }

    public void setFreeQuantityValueAtPurchaseRate(Double freeQuantityValueAtPurchaseRate) {
        this.freeQuantityValueAtPurchaseRate = freeQuantityValueAtPurchaseRate;
    }

    public Double getQuantityPlusFreeQuantityValueAtPurchaseRate() {
        return quantityPlusFreeQuantityValueAtPurchaseRate;
    }

    public void setQuantityPlusFreeQuantityValueAtPurchaseRate(Double quantityPlusFreeQuantityValueAtPurchaseRate) {
        this.quantityPlusFreeQuantityValueAtPurchaseRate = quantityPlusFreeQuantityValueAtPurchaseRate;
    }

    public Double getQuantityValueAtRetailSaleRate() {
        return quantityValueAtRetailSaleRate;
    }

    public void setQuantityValueAtRetailSaleRate(Double quantityValueAtRetailSaleRate) {
        this.quantityValueAtRetailSaleRate = quantityValueAtRetailSaleRate;
    }

    public Double getFreeQuantityValueAtRetailSaleRate() {
        return freeQuantityValueAtRetailSaleRate;
    }

    public void setFreeQuantityValueAtRetailSaleRate(Double freeQuantityValueAtRetailSaleRate) {
        this.freeQuantityValueAtRetailSaleRate = freeQuantityValueAtRetailSaleRate;
    }

    public Double getQuantityPlusFreeQuantityValueAtRetailSaleRate() {
        return quantityPlusFreeQuantityValueAtRetailSaleRate;
    }

    public void setQuantityPlusFreeQuantityValueAtRetailSaleRate(Double quantityPlusFreeQuantityValueAtRetailSaleRate) {
        this.quantityPlusFreeQuantityValueAtRetailSaleRate = quantityPlusFreeQuantityValueAtRetailSaleRate;
    }

    public double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(double netTotal) {
        this.netTotal = netTotal;
    }

    public double getPaidTotal() {
        return paidTotal;
    }

    public void setPaidTotal(double paidTotal) {
        this.paidTotal = paidTotal;
    }

    public double getSaleValue() {
        return saleValue;
    }

    public void setSaleValue(double saleValue) {
        this.saleValue = saleValue;
    }

    public double getPurchaseValue() {
        return purchaseValue;
    }

    public void setPurchaseValue(double purchaseValue) {
        this.purchaseValue = purchaseValue;
    }

    public double getGrossProfitValue() {
        return grossProfitValue;
    }

    public void setGrossProfitValue(double grossProfitValue) {
        this.grossProfitValue = grossProfitValue;
    }

    public BigDecimal getGrossSaleRate() {
        return grossSaleRate;
    }

    public void setGrossSaleRate(BigDecimal grossSaleRate) {
        this.grossSaleRate = grossSaleRate;
    }

    public BigDecimal getDiscountRate() {
        return discountRate;
    }

    public void setDiscountRate(BigDecimal discountRate) {
        this.discountRate = discountRate;
    }

    public BigDecimal getMarginRate() {
        return marginRate;
    }

    public void setMarginRate(BigDecimal marginRate) {
        this.marginRate = marginRate;
    }

    public BigDecimal getNetSaleRate() {
        return netSaleRate;
    }

    public void setNetSaleRate(BigDecimal netSaleRate) {
        this.netSaleRate = netSaleRate;
    }

    public BigDecimal getGrossSaleValue() {
        return grossSaleValue;
    }

    public void setGrossSaleValue(BigDecimal grossSaleValue) {
        this.grossSaleValue = grossSaleValue;
    }

    public BigDecimal getMarginValue() {
        return marginValue;
    }

    public void setMarginValue(BigDecimal marginValue) {
        this.marginValue = marginValue;
    }

    public BigDecimal getDiscountValue() {
        return discountValue;
    }

    public void setDiscountValue(BigDecimal discountValue) {
        this.discountValue = discountValue;
    }

    public BigDecimal getNetSaleValue() {
        return netSaleValue;
    }

    public void setNetSaleValue(BigDecimal netSaleValue) {
        this.netSaleValue = netSaleValue;
    }
}
