package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ExcelController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.UserSettingsController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dto.BhtPaymentSummaryDTO;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class BhtPaymentSummaryReportController implements Serializable {

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    private final UserSettingsController userSettingsController;

    private final SessionController sessionController;

    private final ExcelController excelController;

    private Date fromDate = startOfCurrentMonth();

    private Date toDate = new Date();

    private String dateBasis = "dischargeDate";

    private AdmissionStatus admissionStatus = AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;

    private AdmissionType admissionType;

    private PaymentMethod paymentMethod;

    private Institution institution;

    private Institution site;

    private Department department;

    private List<BhtPaymentSummaryDTO> reportRows;

    private Date reportFromDate;

    private Date reportToDate;

    private String reportDateBasis;

    private List<String[]> reportFilterPairs;

    private double grandTotalDeposits;

    private double grandTotalDepositCash;

    private double grandTotalDepositCard;

    private double grandTotalDepositOther;

    private double grandTotalPayments;

    private double grandTotalPaymentCash;

    private double grandTotalPaymentCard;

    private double grandTotalPaymentCredit;

    private double grandTotalPaymentOther;

    private double grandTotalPostFinalPayments;

    private double grandTotalPostFinalCash;

    private double grandTotalPostFinalCard;

    private double grandTotalPostFinalCredit;

    private double grandTotalPostFinalOther;

    private double grandTotalCreditBilled;

    private double grandTotalCreditSettlement;

    private double grandTotalCreditBalance;

    private double grandTotalFinalBills;

    private double grandTotalBalance;

    private double grandTotalAllMoneyIn;

    private static final String EXCLUDE_CANCELLED_WITHOUT_REVERSAL_PAYMENT = " and (p.bill.cancelled = false"
            + " or p.bill.cancelledBill is null"
            + " or exists (select rp from Payment rp"
            + " where rp.retired = false"
            + " and rp.bill = p.bill.cancelledBill))";

    public BhtPaymentSummaryReportController(UserSettingsController userSettingsController, SessionController sessionController, ExcelController excelController) {
        this.userSettingsController = userSettingsController;
        this.sessionController = sessionController;
        this.excelController = excelController;
    }
    // TODO(methods_dropped_legacy_signature: getPdfExportOptions)

    public void generateReport() {
        reportFromDate = fromDate;
        reportToDate = toDate;
        reportDateBasis = dateBasis;
        reportFilterPairs = buildFilterPairs();

        reportRows = new ArrayList<>();
        grandTotalDeposits = 0;
        grandTotalDepositCash = 0;
        grandTotalDepositCard = 0;
        grandTotalDepositOther = 0;
        grandTotalPayments = 0;
        grandTotalPaymentCash = 0;
        grandTotalPaymentCard = 0;
        grandTotalPaymentCredit = 0;
        grandTotalPaymentOther = 0;
        grandTotalPostFinalPayments = 0;
        grandTotalPostFinalCash = 0;
        grandTotalPostFinalCard = 0;
        grandTotalPostFinalCredit = 0;
        grandTotalPostFinalOther = 0;
        grandTotalCreditBilled = 0;
        grandTotalCreditSettlement = 0;
        grandTotalCreditBalance = 0;
        grandTotalFinalBills = 0;
        grandTotalBalance = 0;
        grandTotalAllMoneyIn = 0;

        List<PatientEncounter> encounters = fetchEncounters();
        if (encounters == null || encounters.isEmpty()) {
            return;
        }

        for (PatientEncounter enc : encounters) {
            BhtPaymentSummaryDTO row = buildRow(enc);
            reportRows.add(row);

            grandTotalDeposits += row.getTotalDeposits();
            grandTotalDepositCash += row.getDepositCash();
            grandTotalDepositCard += row.getDepositCard();
            grandTotalDepositOther += row.getDepositOther();
            grandTotalPayments += row.getTotalPayments();
            grandTotalPaymentCash += row.getPaymentCash();
            grandTotalPaymentCard += row.getPaymentCard();
            grandTotalPaymentCredit += row.getPaymentCredit();
            grandTotalPaymentOther += row.getPaymentOther();
            grandTotalPostFinalPayments += row.getTotalPostFinalPayments();
            grandTotalPostFinalCash += row.getPostFinalCash();
            grandTotalPostFinalCard += row.getPostFinalCard();
            grandTotalPostFinalCredit += row.getPostFinalCredit();
            grandTotalPostFinalOther += row.getPostFinalOther();
            grandTotalCreditBilled += row.getCreditBilledTotal();
            grandTotalCreditSettlement += row.getCreditSettlementTotal();
            grandTotalCreditBalance += row.getCreditBalance();
            grandTotalFinalBills += row.getFinalBillTotal();
            grandTotalBalance += row.getTotalBalance();
            grandTotalAllMoneyIn += row.getTotalAllMoneyIn();
        }
    }

    private List<PatientEncounter> fetchEncounters() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder(
                "select distinct c from PatientEncounter c where c.retired = false");

        // --- date basis ---
        if (fromDate != null && toDate != null) {
            if ("admissionDate".equals(dateBasis)) {
                jpql.append(" and c.dateOfAdmission between :fromDate and :toDate");
            } else {
                // default: dischargeDate
                jpql.append(" and c.dateOfDischarge between :fromDate and :toDate");
            }
            params.put("fromDate", fromDate);
            params.put("toDate", toDate);
        }

        // --- admission status ---
        if (admissionStatus != null && admissionStatus != AdmissionStatus.ANY_STATUS) {
            switch (admissionStatus) {
                case ADMITTED_BUT_NOT_DISCHARGED:
                    jpql.append(" and c.discharged = :dis");
                    params.put("dis", false);
                    break;
                case DISCHARGED_BUT_FINAL_BILL_NOT_COMPLETED:
                    jpql.append(" and c.discharged = :dis and c.paymentFinalized = :pf");
                    params.put("dis", true);
                    params.put("pf", false);
                    break;
                case DISCHARGED_AND_FINAL_BILL_COMPLETED:
                    jpql.append(" and c.discharged = :dis and c.paymentFinalized = :pf");
                    params.put("dis", true);
                    params.put("pf", true);
                    break;
                default:
                    break;
            }
        }

        // --- admission type ---
        if (admissionType != null) {
            jpql.append(" and c.admissionType = :admType");
            params.put("admType", admissionType);
        }

        // --- institution ---
        if (institution != null) {
            jpql.append(" and c.institution = :ins");
            params.put("ins", institution);
        }

        // --- site (department.site) ---
        if (site != null) {
            jpql.append(" and c.department.site = :site");
            params.put("site", site);
        }

        // --- department ---
        if (department != null) {
            jpql.append(" and c.department = :dept");
            params.put("dept", department);
        }

        // --- payment method ---
        if (paymentMethod != null) {
            jpql.append(" and c.paymentMethod = :pm");
            params.put("pm", paymentMethod);
        }

        jpql.append(" order by c.bhtNo");

        return patientEncounterFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    private BhtPaymentSummaryDTO buildRow(PatientEncounter enc) {
        BhtPaymentSummaryDTO row = new BhtPaymentSummaryDTO();
        row.setEncounterDatabaseId(enc.getId());
        row.setBhtNo(enc.getBhtNo());
        row.setPatientName(enc.getPatient() != null && enc.getPatient().getPerson() != null
                ? enc.getPatient().getPerson().getNameWithTitle() : "");
        row.setDateOfAdmission(enc.getDateOfAdmission());
        row.setDateOfDischarge(enc.getDateOfDischarge());
        row.setAdmissionType(enc.getAdmissionType());

        // --- "Make a Deposit" payments (INWARD_DEPOSIT) ---
        // No Math.abs() here — see fetchDepositPayments() javadoc: cancellations
        // arrive as separate negative-amount rows that must net out.
        List<Payment> depositPayments = fetchDepositPayments(enc);
        for (Payment p : depositPayments) {
            row.addDeposit(p.getPaymentMethod(), p.getPaidValue());
        }

        // --- "Make a Payment" payments (INWARD_PAYMENT) ---
        // No Math.abs() here — see fetchPayments() javadoc: cancellations
        // arrive as separate negative-amount rows that must net out.
        List<Payment> payments = fetchPayments(enc);
        for (Payment p : payments) {
            row.addPayment(p.getPaymentMethod(), p.getPaidValue());
        }

        // --- post-final-bill payments ---
        // No Math.abs() here — see fetchPostFinalPayments() javadoc: cancellations
        // arrive as separate negative-amount rows that must net out.
        List<Payment> postFinalPayments = fetchPostFinalPayments(enc);
        for (Payment p : postFinalPayments) {
            row.addPostFinalPayment(p.getPaymentMethod(), p.getPaidValue());
        }

        // --- credit company bills ---
        List<Bill> creditCompanyBills = fetchCreditCompanyBills(enc);
        for (Bill b : creditCompanyBills) {
            String companyName = b.getCreditCompany() != null ? b.getCreditCompany().getName() : "";
            row.addCreditCompanyBill(b.getNetTotal(), b.getPaidAmount(), companyName);
        }

        // --- final bill (latest non-cancelled InwardFinalBill for this encounter) ---
        Bill finalBill = fetchFinalBill(enc);
        if (finalBill != null) {
            row.setFinalBillNumber(finalBill.getDeptId());
            row.setFinalBillTotal(finalBill.getNetTotal());
        }

        return row;
    }

    private Bill fetchFinalBill(PatientEncounter enc) {
        String jpql = ((((("select b from BilledBill b" + " where b.retired = false") + " and b.cancelled = false") + " and b.billType = :bt") + " and b.confirmedFinalBill = true") + " and b.patientEncounter = :enc") + " order by b.id desc";
        Map<String, Object> params = new HashMap<>();
        params.put("bt", BillType.InwardFinalBill);
        params.put("enc", enc);
        return billFacade.findFirstByJpql(jpql, params);
    }

    private List<Payment> fetchDepositPayments(PatientEncounter enc) {
        String jpql = (((("select p from Payment p" + " where p.retired = false") + " and p.bill.retired = false") + " and p.bill.billTypeAtomic in :btas") + " and p.bill.patientEncounter = :enc") + EXCLUDE_CANCELLED_WITHOUT_REVERSAL_PAYMENT;
        Map<String, Object> params = new HashMap<>();
        params.put("btas", Arrays.asList(BillTypeAtomic.INWARD_DEPOSIT, BillTypeAtomic.INWARD_DEPOSIT_CANCELLATION));
        params.put("enc", enc);
        return paymentFacade.findByJpql(jpql, params);
    }

    private List<Payment> fetchPayments(PatientEncounter enc) {
        String jpql = (((("select p from Payment p" + " where p.retired = false") + " and p.bill.retired = false") + " and p.bill.billTypeAtomic in :btas") + " and p.bill.patientEncounter = :enc") + EXCLUDE_CANCELLED_WITHOUT_REVERSAL_PAYMENT;
        Map<String, Object> params = new HashMap<>();
        params.put("btas", Arrays.asList(BillTypeAtomic.INWARD_PAYMENT, BillTypeAtomic.INWARD_PAYMENT_CANCELLATION));
        params.put("enc", enc);
        return paymentFacade.findByJpql(jpql, params);
    }

    private List<Payment> fetchPostFinalPayments(PatientEncounter enc) {
        String jpql = ((("select p from Payment p" + " where p.retired = false") + " and p.bill.retired = false") + " and p.bill.billType = :bt") + " and p.bill.patientEncounter = :enc";
        Map<String, Object> params = new HashMap<>();
        params.put("bt", BillType.PostFinalBillInwardPayment);
        params.put("enc", enc);
        return paymentFacade.findByJpql(jpql, params);
    }

    private List<Bill> fetchCreditCompanyBills(PatientEncounter enc) {
        String jpql = (((((("select b from Bill b" + " where b.retired = false") + " and b.billTypeAtomic = :bta") + " and b.paymentMethod = :pm") + " and b.cancelled = false") + " and b.cancelledBill is null") + " and b.refundedBill is null") + " and b.patientEncounter = :enc";
        Map<String, Object> params = new HashMap<>();
        params.put("bta", BillTypeAtomic.INWARD_FINAL_BILL_PAYMENT_BY_CREDIT_COMPANY);
        params.put("pm", PaymentMethod.Credit);
        params.put("enc", enc);
        return billFacade.findByJpql(jpql, params);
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

    private static Date endOfCurrentMonth() {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.DAY_OF_MONTH, cal.getActualMaximum(Calendar.DAY_OF_MONTH));
        cal.set(Calendar.HOUR_OF_DAY, 23);
        cal.set(Calendar.MINUTE, 59);
        cal.set(Calendar.SECOND, 59);
        cal.set(Calendar.MILLISECOND, 999);
        return cal.getTime();
    }

    public void makeNull() {
        fromDate = startOfCurrentMonth();
        toDate = endOfCurrentMonth();
        dateBasis = "dischargeDate";
        admissionStatus = AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;
        admissionType = null;
        paymentMethod = null;
        institution = null;
        site = null;
        department = null;
        reportRows = null;
        grandTotalDeposits = 0;
        grandTotalDepositCash = 0;
        grandTotalDepositCard = 0;
        grandTotalDepositOther = 0;
        grandTotalPayments = 0;
        grandTotalPaymentCash = 0;
        grandTotalPaymentCard = 0;
        grandTotalPaymentCredit = 0;
        grandTotalPaymentOther = 0;
        grandTotalPostFinalPayments = 0;
        grandTotalPostFinalCash = 0;
        grandTotalPostFinalCard = 0;
        grandTotalPostFinalCredit = 0;
        grandTotalPostFinalOther = 0;
        grandTotalCreditBilled = 0;
        grandTotalCreditSettlement = 0;
        grandTotalCreditBalance = 0;
        grandTotalFinalBills = 0;
        grandTotalBalance = 0;
        grandTotalAllMoneyIn = 0;
        userSettingsController.resetInwardBhtPaymentDetailColumnsVisible();
    }

    // TODO(body: retention_unresolved_qualified_name)
    public void preProcessPdfBhtPaymentDetail(Object document) throws com.lowagie.text.DocumentException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for preProcessPdfBhtPaymentDetail — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    public void postProcessPdfBhtPaymentDetail(Object document) throws com.lowagie.text.DocumentException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessPdfBhtPaymentDetail — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    public void postProcessXlsBhtPaymentDetail(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessXlsBhtPaymentDetail — see lower::lir's module docs");
    }

    private List<String[]> buildFilterPairs() {
        String dateFormat = sessionController.getApplicationPreference().getLongDateTimeFormat();
        SimpleDateFormat sdf = new SimpleDateFormat(dateFormat);
        List<String[]> pairs = new ArrayList<>();
        // fetchEncounters() applies the date range only when both dates are
        // set; with either one missing no date filter is applied at all, so
        // show both as unbounded rather than imply the remaining date filtered.
        boolean dateRangeApplied = fromDate != null && toDate != null;
        pairs.add(new String[]{"From", dateRangeApplied ? sdf.format(fromDate) : "Any"});
        pairs.add(new String[]{"To", dateRangeApplied ? sdf.format(toDate) : "Any"});
        pairs.add(new String[]{"Date Basis", "admissionDate".equals(dateBasis) ? "Admission Date" : "Discharge Date"});
        pairs.add(new String[]{"Admission Status", admissionStatus != null ? admissionStatus.getLabel() : "All"});
        pairs.add(new String[]{"Admission Type", admissionType != null ? admissionType.getName() : "All"});
        pairs.add(new String[]{"Payment Method", paymentMethod != null ? paymentMethod.getLabel() : "All Methods"});
        pairs.add(new String[]{"Institution", institution != null ? institution.getName() : "All Institutions"});
        pairs.add(new String[]{"Site", site != null ? site.getName() : "All Sites"});
        pairs.add(new String[]{"Department", department != null ? department.getName() : "All Departments"});
        return pairs;
    }

    // getPdfExportOptions() not reproduced: its real signature needs org.primefaces.component.export.PDFOptions — no equivalent in the target stack.

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = startOfCurrentMonth();
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = endOfCurrentMonth();
        }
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

    public List<BhtPaymentSummaryDTO> getReportRows() {
        return reportRows;
    }

    public double getGrandTotalDeposits() {
        return grandTotalDeposits;
    }

    public double getGrandTotalDepositCash() {
        return grandTotalDepositCash;
    }

    public double getGrandTotalDepositCard() {
        return grandTotalDepositCard;
    }

    public double getGrandTotalDepositOther() {
        return grandTotalDepositOther;
    }

    public double getGrandTotalPayments() {
        return grandTotalPayments;
    }

    public double getGrandTotalPaymentCash() {
        return grandTotalPaymentCash;
    }

    public double getGrandTotalPaymentCard() {
        return grandTotalPaymentCard;
    }

    public double getGrandTotalPaymentCredit() {
        return grandTotalPaymentCredit;
    }

    public double getGrandTotalPaymentOther() {
        return grandTotalPaymentOther;
    }

    public double getGrandTotalPostFinalPayments() {
        return grandTotalPostFinalPayments;
    }

    public double getGrandTotalPostFinalCash() {
        return grandTotalPostFinalCash;
    }

    public double getGrandTotalPostFinalCard() {
        return grandTotalPostFinalCard;
    }

    public double getGrandTotalPostFinalCredit() {
        return grandTotalPostFinalCredit;
    }

    public double getGrandTotalPostFinalOther() {
        return grandTotalPostFinalOther;
    }

    public double getGrandTotalCreditBilled() {
        return grandTotalCreditBilled;
    }

    public double getGrandTotalCreditSettlement() {
        return grandTotalCreditSettlement;
    }

    public double getGrandTotalCreditBalance() {
        return grandTotalCreditBalance;
    }

    public double getGrandTotalFinalBills() {
        return grandTotalFinalBills;
    }

    public double getGrandTotalBalance() {
        return grandTotalBalance;
    }

    public double getGrandTotalAllMoneyIn() {
        return grandTotalAllMoneyIn;
    }
}
