package com.divudi.adapters.out.legacy.core.data;

import java.util.*;

import com.divudi.domain.core.data.BillCategory;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.HospitalDoctorFeeReportDTO;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class HospitalDoctorFeeBundle implements Serializable {

    public HospitalDoctorFeeBundle() {
    }

    public HospitalDoctorFeeBundle(List<HospitalDoctorFeeReportDTO> dtos) {
        // TODO(body: retention_calls_stubbed_member:processData)
        throw new com.divudi.domain.provenant.engine.EngineStubException("not implemented");
    }

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, List<HospitalDoctorFeeReportDTO>> paymentMethodGroups;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Double> paymentMethodSubtotals;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Double> paymentMethodHospitalFeeSubtotals;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Double> paymentMethodDoctorFeeSubtotals;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Map<BillCategory, List<HospitalDoctorFeeReportDTO>>> nestedPaymentMethodGroups;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Map<BillCategory, Double>> nestedSubtotals;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Map<BillCategory, Double>> nestedHospitalFeeSubtotals;

    // TODO(initializer: unsupported_form)
    private Map<PaymentMethod, Map<BillCategory, Double>> nestedDoctorFeeSubtotals;

    private Double grandTotal = 0.0;

    private Double grandHospitalFeeTotal = 0.0;

    private Double grandDoctorFeeTotal = 0.0;

    private Long totalCount = 0L;

    // TODO(body: retention_unresolved_type_name)
    private void processData(List<HospitalDoctorFeeReportDTO> dtos) {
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
                return BillCategory.BILL;
            case OPD_BILL_CANCELLATION:
            case OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION:
                return BillCategory.CANCELLATION;
            case OPD_BILL_REFUND:
            case INWARD_SERVICE_BILL_REFUND:
                return BillCategory.REFUND;
            default:
                return BillCategory.BILL; // Default to BILL for unknown types
        }
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateCategorySubtotals(PaymentMethod paymentMethod, Map<BillCategory, List<HospitalDoctorFeeReportDTO>> categoryMap) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateCategorySubtotals — see lower::lir's module docs");
    }

    public Map<PaymentMethod, List<HospitalDoctorFeeReportDTO>> getPaymentMethodGroups() {
        return paymentMethodGroups;
    }

    public void setPaymentMethodGroups(Map<PaymentMethod, List<HospitalDoctorFeeReportDTO>> paymentMethodGroups) {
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

    public Map<PaymentMethod, Double> getPaymentMethodDoctorFeeSubtotals() {
        return paymentMethodDoctorFeeSubtotals;
    }

    public void setPaymentMethodDoctorFeeSubtotals(Map<PaymentMethod, Double> paymentMethodDoctorFeeSubtotals) {
        this.paymentMethodDoctorFeeSubtotals = paymentMethodDoctorFeeSubtotals;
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

    public Double getGrandDoctorFeeTotal() {
        return grandDoctorFeeTotal;
    }

    public void setGrandDoctorFeeTotal(Double grandDoctorFeeTotal) {
        this.grandDoctorFeeTotal = grandDoctorFeeTotal;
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

    public Double getDoctorFeeSubtotalForPaymentMethod(PaymentMethod paymentMethod) {
        return paymentMethodDoctorFeeSubtotals.getOrDefault(paymentMethod, 0.0);
    }

    public Set<PaymentMethod> getPaymentMethods() {
        return paymentMethodGroups.keySet();
    }

    public Map<PaymentMethod, Map<BillCategory, List<HospitalDoctorFeeReportDTO>>> getNestedPaymentMethodGroups() {
        return nestedPaymentMethodGroups;
    }

    public void setNestedPaymentMethodGroups(Map<PaymentMethod, Map<BillCategory, List<HospitalDoctorFeeReportDTO>>> nestedPaymentMethodGroups) {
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

    public Map<PaymentMethod, Map<BillCategory, Double>> getNestedDoctorFeeSubtotals() {
        return nestedDoctorFeeSubtotals;
    }

    public void setNestedDoctorFeeSubtotals(Map<PaymentMethod, Map<BillCategory, Double>> nestedDoctorFeeSubtotals) {
        this.nestedDoctorFeeSubtotals = nestedDoctorFeeSubtotals;
    }
}
