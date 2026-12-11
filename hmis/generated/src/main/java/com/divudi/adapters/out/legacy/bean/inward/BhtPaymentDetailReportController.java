package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.UserSettingsController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dto.BhtPaymentDetailDTO;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.io.OutputStream;
import java.io.Serializable;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class BhtPaymentDetailReportController implements Serializable {

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    private final UserSettingsController userSettingsController;

    private Date fromDate = startOfCurrentMonth();

    private Date toDate = endOfCurrentMonth();

    private String dateBasis = "dischargeDate";

    private AdmissionStatus admissionStatus = AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;

    private AdmissionType admissionType;

    private PaymentMethod paymentMethod;

    private String transactionType;

    private Institution institution;

    private Institution site;

    private Department department;

    private List<BhtPaymentDetailDTO> reportRows;

    private String reportFilterDescription;

    private double grandTotal;

    private double grandTotalCcSettlement;

    private double grandTotalPayments;

    private double grandTotalPostPayments;

    private Map<PaymentMethod, Double> depositTotalByMethod = new LinkedHashMap<>();

    private List<PaymentMethod> usedDepositMethods = new ArrayList<>();

    private Map<PaymentMethod, Double> paymentTotalByMethod = new LinkedHashMap<>();

    private List<PaymentMethod> usedPaymentMethods = new ArrayList<>();

    private Map<PaymentMethod, Double> postPaymentTotalByMethod = new LinkedHashMap<>();

    private List<PaymentMethod> usedPostPaymentMethods = new ArrayList<>();

    public BhtPaymentDetailReportController(UserSettingsController userSettingsController) {
        this.userSettingsController = userSettingsController;
    }

    public void generateReport() {
        reportRows = new ArrayList<>();
        grandTotal = 0;
        grandTotalCcSettlement = 0;
        grandTotalPayments = 0;
        grandTotalPostPayments = 0;
        depositTotalByMethod = new LinkedHashMap<>();
        usedDepositMethods = new ArrayList<>();
        paymentTotalByMethod = new LinkedHashMap<>();
        usedPaymentMethods = new ArrayList<>();
        postPaymentTotalByMethod = new LinkedHashMap<>();
        usedPostPaymentMethods = new ArrayList<>();

        // Snapshot the filters that produced reportRows - see the field
        // javadoc on reportFilterDescription for why this must not be
        // recomputed from the (possibly since-changed) live filter fields.
        // Taken before the empty-result return below so an empty report never
        // carries the previous run's filter description into its exports.
        reportFilterDescription = buildFilterDescription(new SimpleDateFormat("dd/MM/yyyy hh:mm a"));

        List<PatientEncounter> encounters = fetchEncounters();
        if (encounters == null || encounters.isEmpty()) {
            return;
        }

        for (PatientEncounter enc : encounters) {
            String patientName = enc.getPatient() != null && enc.getPatient().getPerson() != null
                    ? enc.getPatient().getPerson().getNameWithTitle() : "";

            // "Make a Deposit" (INWARD_DEPOSIT) payments — one row per Payment record
            List<Payment> deposits = transactionType == null || "Deposit".equals(transactionType)
                    ? fetchDepositPayments(enc) : new ArrayList<>();
            for (Payment p : deposits) {
                BhtPaymentDetailDTO row = new BhtPaymentDetailDTO();
                row.setBhtNo(enc.getBhtNo());
                row.setPatientName(patientName);
                row.setAdmissionType(enc.getAdmissionType());
                row.setDateOfAdmission(enc.getDateOfAdmission());
                row.setDateOfDischarge(enc.getDateOfDischarge());
                row.setBillNo(p.getBill() != null ? p.getBill().getDeptId() : "");
                row.setCreatedAt(p.getCreatedAt());
                row.setPaymentMethod(p.getPaymentMethod());
                // Signed, not abs() - see fetchDepositPayments() javadoc: cancellations
                // arrive as separate negative-amount rows that must net out.
                row.setAmount(p.getPaidValue());
                row.setReferenceNo(p.getReferenceNo());
                row.setCreditCompanyName("");
                row.setPaymentCategory("Deposit");
                reportRows.add(row);
                double depositAmt = p.getPaidValue();
                grandTotal += depositAmt;
                if (p.getPaymentMethod() != null) {
                    depositTotalByMethod.merge(p.getPaymentMethod(), depositAmt, Double::sum);
                }
            }

            // "Make a Payment" (INWARD_PAYMENT) payments — one row per Payment
            // record. Issue #23262: kept a separate category from deposits and
            // from post-final-bill payments.
            List<Payment> payments = transactionType == null || "Payment".equals(transactionType)
                    ? fetchPayments(enc) : new ArrayList<>();
            for (Payment p : payments) {
                BhtPaymentDetailDTO row = new BhtPaymentDetailDTO();
                row.setBhtNo(enc.getBhtNo());
                row.setPatientName(patientName);
                row.setAdmissionType(enc.getAdmissionType());
                row.setDateOfAdmission(enc.getDateOfAdmission());
                row.setDateOfDischarge(enc.getDateOfDischarge());
                row.setBillNo(p.getBill() != null ? p.getBill().getDeptId() : "");
                row.setCreatedAt(p.getCreatedAt());
                row.setPaymentMethod(p.getPaymentMethod());
                // Signed, not abs() - see fetchPayments() javadoc: cancellations
                // arrive as separate negative-amount rows that must net out.
                row.setAmount(p.getPaidValue());
                row.setReferenceNo(p.getReferenceNo());
                row.setCreditCompanyName("");
                row.setPaymentCategory("Payment");
                reportRows.add(row);
                double paymentAmt = p.getPaidValue();
                grandTotal += paymentAmt;
                grandTotalPayments += paymentAmt;
                if (p.getPaymentMethod() != null) {
                    paymentTotalByMethod.merge(p.getPaymentMethod(), paymentAmt, Double::sum);
                }
            }

            // Post-final-bill ("Post Final Payment") payments — one row per Payment record.
            // Issue #23263: these were never queried here, so a BHT whose only
            // recorded payment was a post-final settlement (no deposit, no CC
            // settlement) was silently absent from this report.
            List<Payment> postPayments = transactionType == null
                    ? fetchPostFinalPayments(enc) : new ArrayList<>();
            for (Payment p : postPayments) {
                BhtPaymentDetailDTO row = new BhtPaymentDetailDTO();
                row.setBhtNo(enc.getBhtNo());
                row.setPatientName(patientName);
                row.setAdmissionType(enc.getAdmissionType());
                row.setDateOfAdmission(enc.getDateOfAdmission());
                row.setDateOfDischarge(enc.getDateOfDischarge());
                row.setBillNo(p.getBill() != null ? p.getBill().getDeptId() : "");
                row.setCreatedAt(p.getCreatedAt());
                row.setPaymentMethod(p.getPaymentMethod());
                // Signed, not abs() - see fetchPostFinalPayments() javadoc: a
                // cancelled post-final payment arrives as a separate
                // negative-amount row rather than a cancelled flag, so each row
                // must keep its real sign to show the full transaction trail.
                row.setAmount(p.getPaidValue());
                row.setReferenceNo(p.getReferenceNo());
                row.setCreditCompanyName("");
                row.setPaymentCategory("Post Payment");
                reportRows.add(row);
                grandTotal += p.getPaidValue();
                grandTotalPostPayments += p.getPaidValue();
                if (p.getPaymentMethod() != null) {
                    postPaymentTotalByMethod.merge(p.getPaymentMethod(), p.getPaidValue(), Double::sum);
                }
            }

            // CC settlement items — one row per BillItem
            List<BillItem> ccItems = transactionType == null
                    ? fetchCreditSettlementItems(enc) : new ArrayList<>();
            for (BillItem bi : ccItems) {
                String companyName = "";
                if (bi.getReferenceBill() != null && bi.getReferenceBill().getCreditCompany() != null) {
                    companyName = bi.getReferenceBill().getCreditCompany().getName();
                }
                BhtPaymentDetailDTO row = new BhtPaymentDetailDTO();
                row.setBhtNo(enc.getBhtNo());
                row.setPatientName(patientName);
                row.setAdmissionType(enc.getAdmissionType());
                row.setDateOfAdmission(enc.getDateOfAdmission());
                row.setDateOfDischarge(enc.getDateOfDischarge());
                row.setBillNo(bi.getBill() != null ? bi.getBill().getDeptId() : "");
                row.setCreatedAt(bi.getCreatedAt());
                row.setPaymentMethod(null);
                row.setAmount(bi.getNetValue());
                row.setReferenceNo("");
                row.setCreditCompanyName(companyName);
                row.setPaymentCategory("CC Settlement");
                reportRows.add(row);
                grandTotal += bi.getNetValue();
                grandTotalCcSettlement += bi.getNetValue();
            }
        }

        // Build ordered lists of used payment methods for UI iteration
        usedDepositMethods = new ArrayList<>(depositTotalByMethod.keySet());
        usedPaymentMethods = new ArrayList<>(paymentTotalByMethod.keySet());
        usedPostPaymentMethods = new ArrayList<>(postPaymentTotalByMethod.keySet());
    }

    public double getTotalForDepositMethod(PaymentMethod pm) {
        return depositTotalByMethod.getOrDefault(pm, 0.0);
    }

    public double getTotalForPaymentMethod(PaymentMethod pm) {
        return paymentTotalByMethod.getOrDefault(pm, 0.0);
    }

    public double getTotalForPostPaymentMethod(PaymentMethod pm) {
        return postPaymentTotalByMethod.getOrDefault(pm, 0.0);
    }

    private List<PatientEncounter> fetchEncounters() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder(
                "select distinct c from PatientEncounter c where c.retired = false");

        if (fromDate != null && toDate != null) {
            boolean useAdmissionDate = "admissionDate".equals(dateBasis)
                    || admissionStatus == AdmissionStatus.ADMITTED_BUT_NOT_DISCHARGED;
            if (useAdmissionDate) {
                jpql.append(" and c.dateOfAdmission between :fromDate and :toDate");
            } else {
                jpql.append(" and c.dateOfDischarge between :fromDate and :toDate");
            }
            params.put("fromDate", fromDate);
            params.put("toDate", toDate);
        }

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

        if (admissionType != null) {
            jpql.append(" and c.admissionType = :admType");
            params.put("admType", admissionType);
        }
        if (institution != null) {
            jpql.append(" and c.institution = :ins");
            params.put("ins", institution);
        }
        if (site != null) {
            jpql.append(" and c.department.site = :site");
            params.put("site", site);
        }
        if (department != null) {
            jpql.append(" and c.department = :dept");
            params.put("dept", department);
        }
        jpql.append(" order by c.bhtNo");
        return patientEncounterFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    private List<Payment> fetchDepositPayments(PatientEncounter enc) {
        StringBuilder jpql = new StringBuilder(((("select p from Payment p" + " where p.retired = false") + " and p.bill.retired = false") + " and p.bill.billTypeAtomic in :btas") + " and p.bill.patientEncounter = :enc");
        Map<String, Object> params = new HashMap<>();
        params.put("btas", Arrays.asList(BillTypeAtomic.INWARD_DEPOSIT, BillTypeAtomic.INWARD_DEPOSIT_CANCELLATION));
        params.put("enc", enc);
        if (paymentMethod != null) {
            jpql.append(" and p.paymentMethod = :pm");
            params.put("pm", paymentMethod);
        }
        jpql.append(" order by p.createdAt");
        return paymentFacade.findByJpql(jpql.toString(), params);
    }

    private List<Payment> fetchPayments(PatientEncounter enc) {
        StringBuilder jpql = new StringBuilder(((("select p from Payment p" + " where p.retired = false") + " and p.bill.retired = false") + " and p.bill.billTypeAtomic in :btas") + " and p.bill.patientEncounter = :enc");
        Map<String, Object> params = new HashMap<>();
        params.put("btas", Arrays.asList(BillTypeAtomic.INWARD_PAYMENT, BillTypeAtomic.INWARD_PAYMENT_CANCELLATION));
        params.put("enc", enc);
        if (paymentMethod != null) {
            jpql.append(" and p.paymentMethod = :pm");
            params.put("pm", paymentMethod);
        }
        jpql.append(" order by p.createdAt");
        return paymentFacade.findByJpql(jpql.toString(), params);
    }

    private List<Payment> fetchPostFinalPayments(PatientEncounter enc) {
        StringBuilder jpql = new StringBuilder(((("select p from Payment p" + " where p.retired = false") + " and p.bill.retired = false") + " and p.bill.billType = :bt") + " and p.bill.patientEncounter = :enc");
        Map<String, Object> params = new HashMap<>();
        params.put("bt", BillType.PostFinalBillInwardPayment);
        params.put("enc", enc);
        if (paymentMethod != null) {
            jpql.append(" and p.paymentMethod = :pm");
            params.put("pm", paymentMethod);
        }
        jpql.append(" order by p.createdAt");
        return paymentFacade.findByJpql(jpql.toString(), params);
    }

    private List<BillItem> fetchCreditSettlementItems(PatientEncounter enc) {
        String jpql = (((("select bi from BillItem bi" + " where bi.retired = false") + " and bi.bill.retired = false") + " and bi.bill.billTypeAtomic in :btas") + " and bi.patientEncounter = :enc") + " order by bi.createdAt";
        Map<String, Object> params = new HashMap<>();
        params.put("btas", Arrays.asList(BillTypeAtomic.INPATIENT_CREDIT_COMPANY_PAYMENT_RECEIVED, BillTypeAtomic.INPATIENT_CREDIT_COMPANY_PAYMENT_CANCELLATION));
        params.put("enc", enc);
        return billItemFacade.findByJpql(jpql, params);
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadBhtPaymentSummaryPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadBhtPaymentSummaryPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    public void postProcessXLSBhtPaymentSummary(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessXLSBhtPaymentSummary — see lower::lir's module docs");
    }

    private String buildTotalsFooter(DecimalFormat df) {
        StringBuilder sb = new StringBuilder();
        sb.append("Deposits - ");
        for (PaymentMethod pm : usedDepositMethods) {
            sb.append(pm.getLabel()).append(": ").append(df.format(getTotalForDepositMethod(pm))).append("   ");
        }
        sb.append("   Payments - ");
        for (PaymentMethod pm : usedPaymentMethods) {
            sb.append(pm.getLabel()).append(": ").append(df.format(getTotalForPaymentMethod(pm))).append("   ");
        }
        sb.append("Total Payments: ").append(df.format(grandTotalPayments));
        sb.append("   Post Payments - ");
        for (PaymentMethod pm : usedPostPaymentMethods) {
            sb.append(pm.getLabel()).append(": ").append(df.format(getTotalForPostPaymentMethod(pm))).append("   ");
        }
        sb.append("Total Post Payments: ").append(df.format(grandTotalPostPayments));
        sb.append("   CC Settlement: ").append(df.format(grandTotalCcSettlement));
        sb.append("   Grand Total: ").append(df.format(grandTotal));
        return sb.toString();
    }

    private String buildFilterSummary(SimpleDateFormat headerDateFmt) {
        return (reportFilterDescription + "\nGenerated: ") + headerDateFmt.format(new Date());
    }

    private String buildFilterDescription(SimpleDateFormat headerDateFmt) {
        StringBuilder sb = new StringBuilder();
        // Mirrors fetchEncounters()'s useAdmissionDate condition so the label
        // always names the date field the query actually filtered on.
        boolean useAdmissionDate = "admissionDate".equals(dateBasis)
                || admissionStatus == AdmissionStatus.ADMITTED_BUT_NOT_DISCHARGED;
        sb.append(useAdmissionDate ? "Admission Period: " : "Discharge Period: ")
                .append(fromDate != null ? headerDateFmt.format(fromDate) : "N/A")
                .append(" - ")
                .append(toDate != null ? headerDateFmt.format(toDate) : "N/A");

        if (admissionStatus != null) {
            sb.append("  |  Status: ").append(admissionStatus.getLabel());
        }
        if (admissionType != null) {
            sb.append("  |  Admission Type: ").append(admissionType.getName());
        }
        if (transactionType != null) {
            sb.append("  |  Transaction Type: ").append(transactionType);
        }
        if (paymentMethod != null) {
            sb.append("  |  Payment Method: ").append(paymentMethod.getLabel());
        }
        if (institution != null) {
            sb.append("  |  Institution: ").append(institution.getName());
        }
        if (site != null) {
            sb.append("  |  Site: ").append(site.getName());
        }
        if (department != null) {
            sb.append("  |  Department: ").append(department.getName());
        }
        return sb.toString();
    }

    public void makeNull() {
        fromDate = startOfCurrentMonth();
        toDate = endOfCurrentMonth();
        dateBasis = "dischargeDate";
        admissionStatus = AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;
        admissionType = null;
        paymentMethod = null;
        transactionType = null;
        institution = null;
        site = null;
        department = null;
        reportRows = null;
        reportFilterDescription = null;
        grandTotal = 0;
        grandTotalCcSettlement = 0;
        grandTotalPayments = 0;
        grandTotalPostPayments = 0;
        depositTotalByMethod = new LinkedHashMap<>();
        usedDepositMethods = new ArrayList<>();
        paymentTotalByMethod = new LinkedHashMap<>();
        usedPaymentMethods = new ArrayList<>();
        postPaymentTotalByMethod = new LinkedHashMap<>();
        usedPostPaymentMethods = new ArrayList<>();
        userSettingsController.resetInwardBhtPaymentSummaryColumnsVisible();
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

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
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

    public List<BhtPaymentDetailDTO> getReportRows() {
        return reportRows;
    }

    public double getGrandTotal() {
        return grandTotal;
    }

    public double getGrandTotalCcSettlement() {
        return grandTotalCcSettlement;
    }

    public double getGrandTotalPayments() {
        return grandTotalPayments;
    }

    public double getGrandTotalPostPayments() {
        return grandTotalPostPayments;
    }

    public List<PaymentMethod> getUsedDepositMethods() {
        return usedDepositMethods;
    }

    public Map<PaymentMethod, Double> getDepositTotalByMethod() {
        return depositTotalByMethod;
    }

    public List<PaymentMethod> getUsedPaymentMethods() {
        return usedPaymentMethods;
    }

    public Map<PaymentMethod, Double> getPaymentTotalByMethod() {
        return paymentTotalByMethod;
    }

    public List<PaymentMethod> getUsedPostPaymentMethods() {
        return usedPostPaymentMethods;
    }

    public Map<PaymentMethod, Double> getPostPaymentTotalByMethod() {
        return postPaymentTotalByMethod;
    }
}
