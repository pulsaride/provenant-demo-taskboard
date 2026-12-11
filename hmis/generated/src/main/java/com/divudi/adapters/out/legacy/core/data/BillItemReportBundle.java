package com.divudi.adapters.out.legacy.core.data;

import java.util.*;

import com.divudi.domain.core.data.BillCategory;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.BillItemReportDTO;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class BillItemReportBundle implements Serializable {

    public BillItemReportBundle() {
    }

    public BillItemReportBundle(List<BillItemReportDTO> dtos) {
        // TODO(body: retention_calls_stubbed_member:processData)
        throw new com.divudi.domain.provenant.engine.EngineStubException("not implemented");
    }

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, List<BillItemReportDTO>> paymentMethodGroups;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Double> paymentMethodSubtotals;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Double> paymentMethodHospitalFeeSubtotals;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Double> paymentMethodStaffFeeSubtotals;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Double> paymentMethodDiscountSubtotals;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Map<BillCategory, List<BillItemReportDTO>>> nestedPaymentMethodGroups;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Map<BillCategory, Double>> nestedSubtotals;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Map<BillCategory, Double>> nestedHospitalFeeSubtotals;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Map<BillCategory, Double>> nestedStaffFeeSubtotals;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Map<BillCategory, Double>> nestedDiscountSubtotals;

    private Double grandTotal = 0.0;

    private Double grandDiscountTotal = 0.0;

    private Double grandHospitalFeeTotal = 0.0;

    private Double grandStaffFeeTotal = 0.0;

    private Long totalCount = 0L;

    // TODO(body: retention_unresolved_type_name)
    private void processData(List<BillItemReportDTO> dtos) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processData — see lower::lir's module docs");
    }

    private BillCategory getBillCategoryFromBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        if (billTypeAtomic == null) {
            return BillCategory.BILL; // Default fallback
        }

        switch (billTypeAtomic) {
            case OPD_BILL_WITH_PAYMENT:
            case OPD_BILL_PAYMENT_COLLECTION_AT_CASHIER:
            case INWARD_SERVICE_BILL:
            // OPD Batch Bill Types - Normal Bills
            case OPD_BATCH_BILL_WITH_PAYMENT:
            case OPD_BATCH_BILL_PAYMENT_COLLECTION_AT_CASHIER:
            case OPD_BATCH_BILL_TO_COLLECT_PAYMENT_AT_CASHIER:
            // Package OPD Batch Bill Types - Normal Bills
            case PACKAGE_OPD_BATCH_BILL_WITH_PAYMENT:
            case PACKAGE_OPD_BATCH_BILL_PAYMENT_COLLECTION_AT_CASHIER:
            case PACKAGE_OPD_BATCH_BILL_TO_COLLECT_PAYMENT_AT_CASHIER:
                return BillCategory.BILL;
            case OPD_BILL_CANCELLATION:
            case OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION:
            // OPD Batch Bill Types - Cancellations
            case OPD_BATCH_BILL_CANCELLATION:
            case PACKAGE_OPD_BATCH_BILL_CANCELLATION:
            // Inward Service Bill Cancellations
            case INWARD_SERVICE_BILL_CANCELLATION:
            case INWARD_SERVICE_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION:
            case INWARD_SERVICE_BATCH_BILL_CANCELLATION:
                return BillCategory.CANCELLATION;
            case OPD_BILL_REFUND:
            case INWARD_SERVICE_BILL_REFUND:
            // Inward Service Batch Refund
            case INWARD_SERVICE_BATCH_BILL_REFUND:
                return BillCategory.REFUND;
            default:
                return BillCategory.BILL; // Default to BILL for unknown types
        }
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateCategorySubtotals(PaymentMethod paymentMethod, Map<BillCategory, List<BillItemReportDTO>> categoryMap) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateCategorySubtotals — see lower::lir's module docs");
    }

    public Map<PaymentMethod, List<BillItemReportDTO>> getPaymentMethodGroups() {
        return paymentMethodGroups;
    }

    public void setPaymentMethodGroups(Map<PaymentMethod, List<BillItemReportDTO>> paymentMethodGroups) {
        this.paymentMethodGroups = paymentMethodGroups;
    }

    public Map<PaymentMethod, Double> getPaymentMethodSubtotals() {
        return paymentMethodSubtotals;
    }

    public void setPaymentMethodSubtotals(Map<PaymentMethod, Double> paymentMethodSubtotals) {
        this.paymentMethodSubtotals = paymentMethodSubtotals;
    }

    public Map<PaymentMethod, Double> getPaymentMethodHospitalFeeSubtotals() {
        return paymentMethodHospitalFeeSubtotals;
    }

    public void setPaymentMethodHospitalFeeSubtotals(Map<PaymentMethod, Double> paymentMethodHospitalFeeSubtotals) {
        this.paymentMethodHospitalFeeSubtotals = paymentMethodHospitalFeeSubtotals;
    }

    public Map<PaymentMethod, Double> getPaymentMethodStaffFeeSubtotals() {
        return paymentMethodStaffFeeSubtotals;
    }

    public void setPaymentMethodStaffFeeSubtotals(Map<PaymentMethod, Double> paymentMethodStaffFeeSubtotals) {
        this.paymentMethodStaffFeeSubtotals = paymentMethodStaffFeeSubtotals;
    }

    public Double getGrandTotal() {
        return grandTotal;
    }

    public void setGrandTotal(Double grandTotal) {
        this.grandTotal = grandTotal;
    }

    public Double getGrandHospitalFeeTotal() {
        return grandHospitalFeeTotal;
    }

    public void setGrandHospitalFeeTotal(Double grandHospitalFeeTotal) {
        this.grandHospitalFeeTotal = grandHospitalFeeTotal;
    }

    public Double getGrandStaffFeeTotal() {
        return grandStaffFeeTotal;
    }

    public void setGrandStaffFeeTotal(Double grandStaffFeeTotal) {
        this.grandStaffFeeTotal = grandStaffFeeTotal;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }

    public Double getSubtotalForPaymentMethod(PaymentMethod paymentMethod) {
        return paymentMethodSubtotals.getOrDefault(paymentMethod, 0.0);
    }

    public Double getHospitalFeeSubtotalForPaymentMethod(PaymentMethod paymentMethod) {
        return paymentMethodHospitalFeeSubtotals.getOrDefault(paymentMethod, 0.0);
    }

    public Double getStaffFeeSubtotalForPaymentMethod(PaymentMethod paymentMethod) {
        return paymentMethodStaffFeeSubtotals.getOrDefault(paymentMethod, 0.0);
    }

    public Double getDiscountSubtotalForPaymentMethod(PaymentMethod paymentMethod) {
        return paymentMethodDiscountSubtotals.getOrDefault(paymentMethod, 0.0);
    }

    public Double getGrandDiscountTotal() {
        return grandDiscountTotal;
    }

    public void setGrandDiscountTotal(Double grandDiscountTotal) {
        this.grandDiscountTotal = grandDiscountTotal;
    }

    public Set<PaymentMethod> getPaymentMethods() {
        return paymentMethodGroups.keySet();
    }

    public Map<PaymentMethod, Map<BillCategory, List<BillItemReportDTO>>> getNestedPaymentMethodGroups() {
        return nestedPaymentMethodGroups;
    }

    public void setNestedPaymentMethodGroups(Map<PaymentMethod, Map<BillCategory, List<BillItemReportDTO>>> nestedPaymentMethodGroups) {
        this.nestedPaymentMethodGroups = nestedPaymentMethodGroups;
    }

    // TODO(body: retention_unresolved_type_name)
    public Double getBillCategorySubtotal(PaymentMethod paymentMethod, BillCategory category, String feeType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillCategorySubtotal — see lower::lir's module docs");
    }

    public Set<BillCategory> getAvailableBillCategories(PaymentMethod paymentMethod) {
        return nestedPaymentMethodGroups.getOrDefault(paymentMethod, new HashMap<>()).keySet();
    }

    public Map<BillCategory, Double> getCategoryTotalsForPaymentMethod(PaymentMethod paymentMethod) {
        return nestedSubtotals.getOrDefault(paymentMethod, new HashMap<>());
    }

    public Map<PaymentMethod, Map<BillCategory, Double>> getNestedSubtotals() {
        return nestedSubtotals;
    }

    public void setNestedSubtotals(Map<PaymentMethod, Map<BillCategory, Double>> nestedSubtotals) {
        this.nestedSubtotals = nestedSubtotals;
    }

    public Map<PaymentMethod, Map<BillCategory, Double>> getNestedHospitalFeeSubtotals() {
        return nestedHospitalFeeSubtotals;
    }

    public void setNestedHospitalFeeSubtotals(Map<PaymentMethod, Map<BillCategory, Double>> nestedHospitalFeeSubtotals) {
        this.nestedHospitalFeeSubtotals = nestedHospitalFeeSubtotals;
    }

    public Map<PaymentMethod, Map<BillCategory, Double>> getNestedStaffFeeSubtotals() {
        return nestedStaffFeeSubtotals;
    }

    public void setNestedStaffFeeSubtotals(Map<PaymentMethod, Map<BillCategory, Double>> nestedStaffFeeSubtotals) {
        this.nestedStaffFeeSubtotals = nestedStaffFeeSubtotals;
    }
}
