package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dto.InwardInvoiceJournalRowDto;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.EncounterCreditCompanyFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.service.inward.InwardBhtChargeAggregationService;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Comparator;
import java.util.Date;
import java.util.EnumMap;
import java.util.EnumSet;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class InwardInvoiceJournalController implements Serializable {

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    private EncounterCreditCompanyFacade encounterCreditCompanyFacade;

    @Autowired
    @Lazy
    private InwardBhtChargeAggregationService chargeAggregationService;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.BillFacade billFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.ejb.CreditBean creditBean;

    private final ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.inward.InwardProfessionalFeeClassificationService professionalFeeClassificationService;

    private Date fromDate = startOfCurrentMonth();

    private Date toDate = new Date();

    private String dateBasis = "dischargeDate";

    private AdmissionStatus admissionStatus = AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;

    private AdmissionType admissionType;

    private PaymentMethod paymentMethod;

    private Institution institution;

    private Institution site;

    private Department department;

    private List<InwardInvoiceJournalRowDto> reportRows;

    private List<InwardChargeType> allChargeTypes = new ArrayList<>(Arrays.asList(InwardChargeType.values()));

    private Set<InwardChargeType> activeChargeTypes = EnumSet.noneOf(InwardChargeType.class);

    private Map<InwardChargeType, Double> columnTotals = new EnumMap<>(InwardChargeType.class);

    private double grandTotalGross;

    private double grandTotalDiscount;

    private double grandTotalServiceCharge;

    private double grandTotalChargeTypeDiscount;

    private double grandTotalBillLevelDiscount;

    private double grandTotalAdjustment;

    private boolean anyAdjustment;

    private double grandTotalCharges;

    private double grandTotalFinalPayment;

    private double grandTotalDeposit;

    private double grandTotalCreditCompanyDue;

    private double grandTotalCreditSettlement;

    public InwardInvoiceJournalController(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    public void generateReport() {
        // Recompute the column order from the admin-configurable Report Order
        // ConfigOption for each InwardChargeType (issue #23340). A stable
        // sort keeps ordinal order among types the admin has not reordered.
        allChargeTypes = professionalFeeClassificationService.visible(Arrays.asList(InwardChargeType.values()));
        allChargeTypes.sort(Comparator.comparingInt(configOptionApplicationController::getInwardChargeTypeReportOrder));

        reportRows               = new ArrayList<>();
        columnTotals             = new EnumMap<>(InwardChargeType.class);
        activeChargeTypes        = EnumSet.noneOf(InwardChargeType.class);
        grandTotalGross          = 0;
        grandTotalDiscount       = 0;
        grandTotalServiceCharge  = 0;
        grandTotalChargeTypeDiscount = 0;
        grandTotalBillLevelDiscount  = 0;
        grandTotalAdjustment = 0;
        anyAdjustment = false;
        grandTotalCharges        = 0;
        grandTotalFinalPayment   = 0;
        grandTotalDeposit        = 0;
        grandTotalCreditCompanyDue = 0;
        grandTotalCreditSettlement = 0;

        List<PatientEncounter> encounters = chargeAggregationService.fetchEncounters(buildEncounterFilter());
        if (encounters == null || encounters.isEmpty()) {
            return;
        }

        // --- bulk fetch gross charges per InwardChargeType for all encounters ---
        Map<Long, Map<InwardChargeType, Double>> chargeMap = chargeAggregationService.fetchChargesByEncounter(encounters);

        // --- bulk fetch discount / service-charge totals per encounter ---
        Map<Long, double[]> discountMarginMap = chargeAggregationService.fetchDiscountAndMarginByEncounter(encounters);

        // --- bulk fetch charge-type / bill-level discounts entered on the final bill ---
        Map<Long, double[]> finalBillDiscountMap = fetchFinalBillDiscountsByEncounter(encounters);

        // --- bulk fetch "Make a Payment" (final payment) totals for all encounters at once ---
        Map<Long, Double> finalPaymentMap = fetchFinalPaymentTotalsByEncounter(encounters);

        // --- bulk fetch genuine deposit totals for all encounters at once ---
        Map<Long, Double> depositMap = fetchDepositTotalsByEncounter(encounters);

        // --- bulk fetch credit company outstanding due totals ---
        Map<Long, Double> creditCompanyDueMap = fetchCreditCompanyDueByEncounter(encounters);

        // --- bulk fetch credit settlement totals ---
        Map<Long, double[]> creditMap = fetchCreditSettlementByEncounter(encounters);

        // --- bulk fetch credit company names (an encounter may have more than one) ---
        Map<Long, List<String>> creditCompanyNamesMap = fetchCreditCompanyNamesByEncounter(encounters);

        // --- build one row per encounter ---
        for (PatientEncounter enc : encounters) {
            InwardInvoiceJournalRowDto row = buildRow(enc, chargeMap, discountMarginMap, finalBillDiscountMap,
                    finalPaymentMap, depositMap, creditCompanyDueMap, creditMap, creditCompanyNamesMap);
            reportRows.add(row);

            // accumulate column totals and active types
            for (InwardChargeType ct : allChargeTypes) {
                double v = row.getChargeForType(ct);
                if (v != 0) {
                    activeChargeTypes.add(ct);
                    columnTotals.merge(ct, v, Double::sum);
                }
            }
            grandTotalGross            += row.getGrossTotal();
            grandTotalDiscount         += row.getTotalDiscount();
            grandTotalServiceCharge    += row.getTotalServiceCharge();
            grandTotalChargeTypeDiscount += row.getChargeTypeDiscount();
            grandTotalBillLevelDiscount  += row.getBillLevelDiscount();
            grandTotalAdjustment += row.getAdjustment();
            anyAdjustment = anyAdjustment || row.getAdjustment() != 0;
            grandTotalCharges         += row.getGrandTotal();
            grandTotalFinalPayment     += row.getTotalFinalPayment();
            grandTotalDeposit          += row.getTotalDeposit();
            grandTotalCreditCompanyDue += row.getCreditCompanyDue();
            grandTotalCreditSettlement += row.getCreditSettlementTotal();
        }
    }

    private InwardBhtChargeAggregationService.EncounterFilter buildEncounterFilter() {
        InwardBhtChargeAggregationService.EncounterFilter filter = new InwardBhtChargeAggregationService.EncounterFilter();
        filter.setFromDate(fromDate);
        filter.setToDate(toDate);
        filter.setDateBasis(dateBasis);
        filter.setAdmissionStatus(admissionStatus);
        filter.setAdmissionType(admissionType);
        filter.setPaymentMethod(paymentMethod);
        filter.setInstitution(institution);
        filter.setSite(site);
        filter.setDepartment(department);
        return filter;
    }

    private Map<Long, double[]> fetchFinalBillDiscountsByEncounter(List<PatientEncounter> encounters) {
        Map<Long, double[]> result = new HashMap<>();

        // Bound as ids, not entities: EclipseLink serialises the Bill objects
        // themselves into the SQL for "b in :bills" on a root variable, which
        // then matches nothing.
        List<Long> finalBillIds = new ArrayList<>();
        for (PatientEncounter enc : encounters) {
            if (enc.getFinalBill() != null && enc.getFinalBill().getId() != null) {
                finalBillIds.add(enc.getFinalBill().getId());
            }
        }
        if (finalBillIds.isEmpty()) {
            return result;
        }

        Map<String, Object> params = new HashMap<>();
        params.put("billIds", finalBillIds);

        String chargeTypeJpql = "select bi.bill.patientEncounter.id, sum(bi.chargeTypeDiscount)"
                + " from BillItem bi"
                + " where bi.retired = false"
                + " and bi.bill.id in :billIds"
                + " group by bi.bill.patientEncounter.id";
        List<Object[]> chargeTypeRows = billFacade.findObjectArrayByJpql(chargeTypeJpql, params, TemporalType.TIMESTAMP);
        if (chargeTypeRows != null) {
            for (Object[] r : chargeTypeRows) {
                if (r[1] != null) {
                    result.computeIfAbsent((Long) r[0], k -> new double[3])[0] = ((Number) r[1]).doubleValue();
                }
            }
        }

        String billLevelJpql = "select b.patientEncounter.id, bfd.billDiscount"
                + " from Bill b join b.billFinanceDetails bfd"
                + " where b.id in :billIds"
                + " and bfd.billDiscount is not null";
        List<Object[]> billLevelRows = billFacade.findObjectArrayByJpql(billLevelJpql, params, TemporalType.TIMESTAMP);
        if (billLevelRows != null) {
            for (Object[] r : billLevelRows) {
                result.computeIfAbsent((Long) r[0], k -> new double[3])[1] = ((Number) r[1]).doubleValue();
            }
        }

        String olderBillJpql = "select b.patientEncounter.id, b.discount, sum(bi.discount)"
                + " from BillItem bi join bi.bill b left join b.billFinanceDetails bfd"
                + " where bi.retired = false"
                + " and b.id in :billIds"
                + " and b.discount <> 0"
                + " and bfd.billDiscount is null"
                + " group by b.patientEncounter.id, b.discount";
        List<Object[]> olderBillRows = billFacade.findObjectArrayByJpql(olderBillJpql, params, TemporalType.TIMESTAMP);
        if (olderBillRows != null) {
            for (Object[] r : olderBillRows) {
                double itemDiscounts = r[2] == null ? 0 : ((Number) r[2]).doubleValue();
                double billLevelDiscount = ((Number) r[1]).doubleValue() - itemDiscounts;
                if (billLevelDiscount > 0.005) {
                    result.computeIfAbsent((Long) r[0], k -> new double[3])[1] = billLevelDiscount;
                }
            }
        }

        String adjustmentJpql = "select b.patientEncounter.id, b.total, sum(bi.grossValue)"
                + " from BillItem bi join bi.bill b"
                + " where bi.retired = false"
                + " and b.id in :billIds"
                + " group by b.patientEncounter.id, b.total";
        List<Object[]> adjustmentRows = billFacade.findObjectArrayByJpql(adjustmentJpql, params, TemporalType.TIMESTAMP);
        if (adjustmentRows != null) {
            for (Object[] r : adjustmentRows) {
                double itemGross = r[2] == null ? 0 : ((Number) r[2]).doubleValue();
                double adjustment = ((Number) r[1]).doubleValue() - itemGross;
                if (Math.abs(adjustment) > 0.005) {
                    result.computeIfAbsent((Long) r[0], k -> new double[3])[2] = adjustment;
                }
            }
        }
        return result;
    }

    private Map<Long, Double> fetchFinalPaymentTotalsByEncounter(List<PatientEncounter> encounters) {
        Map<Long, Double> result = new HashMap<>();

        String jpql = "select p.bill.patientEncounter.id, sum(p.paidValue)"
                + " from Payment p"
                + " where p.retired = false"
                + " and p.bill.retired = false"
                + " and p.bill.billTypeAtomic in :btas"
                + " and p.bill.patientEncounter in :encs"
                + " group by p.bill.patientEncounter.id";

        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.INWARD_PAYMENT);
        btas.add(BillTypeAtomic.INWARD_PAYMENT_CANCELLATION);
        btas.add(BillTypeAtomic.INWARD_PAYMENT_REFUND);
        btas.add(BillTypeAtomic.INWARD_PAYMENT_REFUND_CANCELLATION);

        Map<String, Object> params = new HashMap<>();
        params.put("btas", btas);
        params.put("encs", encounters);

        List<Object[]> rows = patientEncounterFacade.findObjectArrayByJpql(jpql, params, TemporalType.TIMESTAMP);
        if (rows != null) {
            for (Object[] r : rows) {
                Long   encId = (Long) r[0];
                double total = ((Number) r[1]).doubleValue();
                result.put(encId, total);
            }
        }
        return result;
    }

    private Map<Long, Double> fetchDepositTotalsByEncounter(List<PatientEncounter> encounters) {
        Map<Long, Double> result = new HashMap<>();

        String jpql = "select p.bill.patientEncounter.id, sum(p.paidValue)"
                + " from Payment p"
                + " where p.retired = false"
                + " and p.bill.retired = false"
                + " and p.bill.billTypeAtomic in :btas"
                + " and p.bill.patientEncounter in :encs"
                + " group by p.bill.patientEncounter.id";

        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.INWARD_DEPOSIT);
        btas.add(BillTypeAtomic.INWARD_DEPOSIT_CANCELLATION);
        btas.add(BillTypeAtomic.INWARD_DEPOSIT_REFUND);
        btas.add(BillTypeAtomic.INWARD_DEPOSIT_REFUND_CANCELLATION);

        Map<String, Object> params = new HashMap<>();
        params.put("btas", btas);
        params.put("encs", encounters);

        List<Object[]> rows = patientEncounterFacade.findObjectArrayByJpql(jpql, params, TemporalType.TIMESTAMP);
        if (rows != null) {
            for (Object[] r : rows) {
                Long   encId = (Long) r[0];
                double total = ((Number) r[1]).doubleValue();
                result.put(encId, total);
            }
        }
        return result;
    }

    private Map<Long, Double> fetchCreditCompanyDueByEncounter(List<PatientEncounter> encounters) {
        Map<Long, Double> result = new HashMap<>();

        String jpql = "select b from Bill b"
                + " where b.retired = false"
                + " and b.cancelled = false"
                + " and b.billTypeAtomic = :bta"
                + " and b.patientEncounter in :encs";

        Map<String, Object> params = new HashMap<>();
        params.put("bta",  BillTypeAtomic.INWARD_FINAL_BILL_PAYMENT_BY_CREDIT_COMPANY);
        params.put("encs", encounters);

        List<com.divudi.core.entity.Bill> bills = billFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
        if (bills != null) {
            for (com.divudi.core.entity.Bill b : bills) {
                if (b.getPatientEncounter() == null) {
                    continue;
                }
                double settled = creditBean.getSettledAmountByCompany(b);
                double due = b.getNetTotal() - settled;
                Long encId = b.getPatientEncounter().getId();
                result.merge(encId, due, Double::sum);
            }
        }
        return result;
    }

    private Map<Long, double[]> fetchCreditSettlementByEncounter(List<PatientEncounter> encounters) {
        Map<Long, double[]> result = new HashMap<>();

        String jpql = "select bi.patientEncounter.id, sum(bi.netValue)"
                + " from BillItem bi"
                + " where bi.retired = false"
                + " and bi.bill.retired = false"
                + " and bi.bill.cancelled = false"
                + " and bi.bill.billTypeAtomic = :bta"
                + " and bi.patientEncounter in :encs"
                + " group by bi.patientEncounter.id";

        Map<String, Object> params = new HashMap<>();
        params.put("bta",  BillTypeAtomic.INPATIENT_CREDIT_COMPANY_PAYMENT_RECEIVED);
        params.put("encs", encounters);

        List<Object[]> rows = patientEncounterFacade.findObjectArrayByJpql(jpql, params, TemporalType.TIMESTAMP);
        if (rows != null) {
            for (Object[] r : rows) {
                Long   encId = (Long) r[0];
                double total = Math.abs(((Number) r[1]).doubleValue());
                result.put(encId, new double[]{total});
            }
        }
        return result;
    }

    private Map<Long, List<String>> fetchCreditCompanyNamesByEncounter(List<PatientEncounter> encounters) {
        Map<Long, List<String>> result = new HashMap<>();

        String jpql = "select ecc.patientEncounter.id, ecc.institution.name"
                + " from EncounterCreditCompany ecc"
                + " where ecc.retired = false"
                + " and ecc.patientEncounter in :encs";

        Map<String, Object> params = new HashMap<>();
        params.put("encs", encounters);

        List<Object[]> rows = encounterCreditCompanyFacade.findObjectArrayByJpql(jpql, params, TemporalType.TIMESTAMP);
        if (rows != null) {
            for (Object[] r : rows) {
                Long   encId = (Long) r[0];
                String name  = (String) r[1];
                if (name == null) {
                    continue;
                }
                result.computeIfAbsent(encId, k -> new ArrayList<>()).add(name);
            }
        }
        return result;
    }

    private InwardInvoiceJournalRowDto buildRow(PatientEncounter enc, Map<Long, Map<InwardChargeType, Double>> chargeMap, Map<Long, double[]> discountMarginMap, Map<Long, double[]> finalBillDiscountMap, Map<Long, Double> finalPaymentMap, Map<Long, Double> depositMap, Map<Long, Double> creditCompanyDueMap, Map<Long, double[]> creditMap, Map<Long, List<String>> creditCompanyNamesMap) {
        InwardInvoiceJournalRowDto row = new InwardInvoiceJournalRowDto();
        row.setEncounterDatabaseId(enc.getId());
        row.setBhtNo(enc.getBhtNo());
        row.setPatientName(enc.getPatient() != null && enc.getPatient().getPerson() != null
                ? enc.getPatient().getPerson().getNameWithTitle() : "");
        row.setDateOfAdmission(enc.getDateOfAdmission());
        row.setDateOfDischarge(enc.getDateOfDischarge());
        row.setAdmissionType(enc.getAdmissionType());

        if (enc.getFinalBill() != null) {
            row.setFinalBillNo(enc.getFinalBill().getIdStr());
        }

        // charges (gross per InwardChargeType)
        Map<InwardChargeType, Double> charges = chargeMap.get(enc.getId());
        if (charges != null) {
            charges.forEach(row::addCharge);
        }

        // discount & service-charge totals
        double[] dm = discountMarginMap.get(enc.getId());
        if (dm != null) {
            row.setTotalDiscount(dm[0]);
            row.setTotalServiceCharge(dm[1]);
        }

        // charge-type / bill-level discounts from the final bill
        double[] fbd = finalBillDiscountMap.get(enc.getId());
        if (fbd != null) {
            row.setChargeTypeDiscount(fbd[0]);
            row.setBillLevelDiscount(fbd[1]);
            row.setAdjustment(fbd[2]);
        }

        // final payment / deposit / credit company due
        row.setTotalFinalPayment(finalPaymentMap.getOrDefault(enc.getId(), 0.0));
        row.setTotalDeposit(depositMap.getOrDefault(enc.getId(), 0.0));
        row.setCreditCompanyDue(creditCompanyDueMap.getOrDefault(enc.getId(), 0.0));

        // credit settlement
        double[] credit = creditMap.get(enc.getId());
        if (credit != null) {
            row.setCreditSettlementTotal(credit[0]);
        }
        // credit company name(s) — a BHT may have more than one active company
        // via EncounterCreditCompany; the legacy single-valued creditCompany
        // field is kept for backward compat and merged in first.
        Set<String> creditCompanyNames = new LinkedHashSet<>();
        if (enc.getCreditCompany() != null && enc.getCreditCompany().getName() != null) {
            creditCompanyNames.add(enc.getCreditCompany().getName());
        }
        List<String> extraNames = creditCompanyNamesMap.get(enc.getId());
        if (extraNames != null) {
            creditCompanyNames.addAll(extraNames);
        }
        if (!creditCompanyNames.isEmpty()) {
            row.setCreditCompanyName(String.join(", ", creditCompanyNames));
        }

        return row;
    }

    public void onInstitutionChange() {
        site = null;
        department = null;
    }

    public void onSiteChange() {
        department = null;
    }

    public boolean isChargeTypeActive(InwardChargeType type) {
        return activeChargeTypes.contains(type);
    }

    public double getColumnTotal(InwardChargeType type) {
        return columnTotals.getOrDefault(type, 0.0);
    }

    public String getChargeTypeLabel(InwardChargeType type) {
        return configOptionApplicationController.getInwardChargeTypeLabel(type);
    }

    public String navigateToReport() {
        makeNull();
        return "/inward/inward_report_invoice_journal?faces-redirect=true";
    }

    public void makeNull() {
        fromDate         = startOfCurrentMonth();
        toDate           = new Date();
        dateBasis        = "dischargeDate";
        admissionStatus  = AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;
        admissionType    = null;
        paymentMethod    = null;
        institution      = null;
        site             = null;
        department       = null;
        reportRows       = null;
        columnTotals     = new EnumMap<>(InwardChargeType.class);
        activeChargeTypes = EnumSet.noneOf(InwardChargeType.class);
        grandTotalGross = grandTotalDiscount = grandTotalServiceCharge = 0;
        grandTotalChargeTypeDiscount = grandTotalBillLevelDiscount = grandTotalAdjustment = 0;
        anyAdjustment = false;
        grandTotalCharges = grandTotalCreditSettlement = 0;
        grandTotalFinalPayment = grandTotalDeposit = grandTotalCreditCompanyDue = 0;
    }

    private static Date startOfCurrentMonth() {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.DAY_OF_MONTH, 1);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        return cal.getTime();
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public String getDateBasis() {
        return dateBasis;
    }

    public void setDateBasis(String dateBasis) {
        this.dateBasis = dateBasis;
    }

    public AdmissionStatus getAdmissionStatus() {
        return admissionStatus;
    }

    public void setAdmissionStatus(AdmissionStatus admissionStatus) {
        this.admissionStatus = admissionStatus;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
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

    public List<InwardInvoiceJournalRowDto> getReportRows() {
        return reportRows;
    }

    public List<InwardChargeType> getAllChargeTypes() {
        return allChargeTypes;
    }

    public Map<InwardChargeType, Double> getColumnTotals() {
        return columnTotals;
    }

    public double getGrandTotalGross() {
        return grandTotalGross;
    }

    public double getGrandTotalDiscount() {
        return grandTotalDiscount;
    }

    public double getGrandTotalServiceCharge() {
        return grandTotalServiceCharge;
    }

    public double getGrandTotalChargeTypeDiscount() {
        return grandTotalChargeTypeDiscount;
    }

    public double getGrandTotalBillLevelDiscount() {
        return grandTotalBillLevelDiscount;
    }

    public double getGrandTotalAdjustment() {
        return grandTotalAdjustment;
    }

    public boolean isAnyAdjustment() {
        return anyAdjustment;
    }

    public double getGrandTotalCharges() {
        return grandTotalCharges;
    }

    public double getGrandTotalFinalPayment() {
        return grandTotalFinalPayment;
    }

    public double getGrandTotalDeposit() {
        return grandTotalDeposit;
    }

    public double getGrandTotalCreditCompanyDue() {
        return grandTotalCreditCompanyDue;
    }

    public double getGrandTotalCreditSettlement() {
        return grandTotalCreditSettlement;
    }
}
