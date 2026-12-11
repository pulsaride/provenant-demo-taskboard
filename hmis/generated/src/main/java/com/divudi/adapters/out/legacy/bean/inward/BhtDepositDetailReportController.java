package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.UserSettingsController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dto.BhtPaymentDetailDTO;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.inward.AdmissionType;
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
import jakarta.servlet.http.HttpServletResponse;
import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.DataFormat;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class BhtDepositDetailReportController implements Serializable {

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    private final UserSettingsController userSettingsController;

    private final SessionController sessionController;

    private Date fromDate = startOfCurrentMonth();

    private Date toDate = endOfCurrentMonth();

    private String dateBasis = "paymentDate";

    private String reportType = "ALL";

    private AdmissionStatus admissionStatus = AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;

    private AdmissionType admissionType;

    private PaymentMethod paymentMethod;

    private Institution institution;

    private Institution site;

    private Department department;

    private List<BhtPaymentDetailDTO> reportRows;

    private double grandTotal;

    private Map<PaymentMethod, Double> totalByMethod = new LinkedHashMap<>();

    private List<PaymentMethod> usedPaymentMethods = new ArrayList<>();

    private Date appliedFromDate;

    private Date appliedToDate;

    private String appliedDateBasis;

    private String appliedReportType;

    private AdmissionStatus appliedAdmissionStatus;

    private AdmissionType appliedAdmissionType;

    private PaymentMethod appliedPaymentMethod;

    private Institution appliedInstitution;

    private Institution appliedSite;

    private Department appliedDepartment;

    private Date processedAt;

    private static final List<BillTypeAtomic> DEPOSIT_BILL_TYPE_ATOMICS = Arrays.asList(
            BillTypeAtomic.INWARD_DEPOSIT,
            BillTypeAtomic.INWARD_DEPOSIT_CANCELLATION,
            BillTypeAtomic.INWARD_DEPOSIT_REFUND,
            BillTypeAtomic.INWARD_DEPOSIT_REFUND_CANCELLATION);

    private static final List<BillTypeAtomic> PAYMENT_BILL_TYPE_ATOMICS = Arrays.asList(
            BillTypeAtomic.INWARD_PAYMENT,
            BillTypeAtomic.INWARD_PAYMENT_CANCELLATION,
            BillTypeAtomic.INWARD_PAYMENT_REFUND,
            BillTypeAtomic.INWARD_PAYMENT_REFUND_CANCELLATION);

    private static final List<BillTypeAtomic> POST_FINAL_BILL_TYPE_ATOMICS = Arrays.asList(
            BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT,
            BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT_CANCELLATION,
            BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT_REFUND);

    public BhtDepositDetailReportController(UserSettingsController userSettingsController, SessionController sessionController) {
        this.userSettingsController = userSettingsController;
        this.sessionController = sessionController;
    }

    public void generateReport() {
        reportRows = new ArrayList<>();
        grandTotal = 0;
        totalByMethod = new LinkedHashMap<>();
        usedPaymentMethods = new ArrayList<>();

        appliedFromDate = fromDate;
        appliedToDate = toDate;
        appliedDateBasis = dateBasis;
        appliedReportType = reportType;
        appliedAdmissionStatus = admissionStatus;
        appliedAdmissionType = admissionType;
        appliedPaymentMethod = paymentMethod;
        appliedInstitution = institution;
        appliedSite = site;
        appliedDepartment = department;
        processedAt = new Date();

        List<PatientEncounter> encounters = fetchEncounters();
        if (encounters == null || encounters.isEmpty()) {
            return;
        }

        for (PatientEncounter enc : encounters) {
            String patientName = enc.getPatient() != null && enc.getPatient().getPerson() != null
                    ? enc.getPatient().getPerson().getNameWithTitle() : "";

            List<Payment> deposits = fetchDepositPayments(enc);
            for (Payment p : deposits) {
                BhtPaymentDetailDTO row = new BhtPaymentDetailDTO();
                row.setBhtNo(enc.getBhtNo());
                row.setPatientName(patientName);
                row.setAdmissionType(enc.getAdmissionType());
                row.setDateOfAdmission(enc.getDateOfAdmission());
                row.setDateOfDischarge(enc.getDateOfDischarge());
                row.setBillId(p.getBill() != null ? p.getBill().getId() : null);
                row.setBillNo(p.getBill() != null ? p.getBill().getDeptId() : "");
                row.setBillType(p.getBill() != null ? billTypeLabel(p.getBill().getBillTypeAtomic()) : "");
                row.setCreatedAt(p.getCreatedAt());
                row.setPaymentMethod(p.getPaymentMethod());
                // Signed, not abs(): cancellation and refund Payments are stored
                // negative and must reduce the totals (issue #23980).
                double amt = p.getPaidValue();
                row.setAmount(amt);
                row.setReferenceNo(p.getReferenceNo());
                reportRows.add(row);

                grandTotal += amt;
                if (p.getPaymentMethod() != null) {
                    totalByMethod.merge(p.getPaymentMethod(), amt, Double::sum);
                }
            }
        }

        usedPaymentMethods = new ArrayList<>(totalByMethod.keySet());
        // By bill number (blank last), bill id as tie-break. The Excel/PDF
        // export follows this list order (issue #23979).
        reportRows.sort(Comparator.comparing(BhtDepositDetailReportController::billNoSortKey,
                Comparator.nullsLast(Comparator.naturalOrder()))
                .thenComparing(BhtPaymentDetailDTO::getBillId,
                        Comparator.nullsLast(Comparator.naturalOrder())));
    }

    private static String billNoSortKey(BhtPaymentDetailDTO row) {
        String billNo = row.getBillNo();
        return billNo == null || billNo.trim().isEmpty() ? null : billNo.trim();
    }

    private List<PatientEncounter> fetchEncounters() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder(
                "select distinct c from PatientEncounter c where c.retired = false");

        if (fromDate != null && toDate != null) {
            if ("admissionDate".equals(dateBasis)) {
                jpql.append(" and c.dateOfAdmission between :fromDate and :toDate");
            } else if ("paymentDate".equals(dateBasis)) {
                jpql.append(" and exists (select 1 from Payment p where p.retired = false"
                        + " and p.bill.retired = false"
                        + " and p.bill.billTypeAtomic in :btas and p.bill.patientEncounter = c"
                        + " and p.createdAt between :fromDate and :toDate");
                if (paymentMethod != null) {
                    jpql.append(" and p.paymentMethod = :pm");
                    params.put("pm", paymentMethod);
                }
                jpql.append(")");
                params.put("btas", reportTypeBillTypeAtomics());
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

    private List<BillTypeAtomic> reportTypeBillTypeAtomics() {
        if ("DEPOSIT".equals(reportType)) {
            return DEPOSIT_BILL_TYPE_ATOMICS;
        } else {
            if ("PAYMENT".equals(reportType)) {
                return PAYMENT_BILL_TYPE_ATOMICS;
            } else {
                if ("POST_FINAL".equals(reportType)) {
                    return POST_FINAL_BILL_TYPE_ATOMICS;
                }
            }
        }
        List<BillTypeAtomic> all = new ArrayList<>(DEPOSIT_BILL_TYPE_ATOMICS);
        all.addAll(PAYMENT_BILL_TYPE_ATOMICS);
        all.addAll(POST_FINAL_BILL_TYPE_ATOMICS);
        return all;
    }

    private String reportTypeLabel(String type) {
        if ("DEPOSIT".equals(type)) {
            return "Inpatient Deposits";
        } else {
            if ("PAYMENT".equals(type)) {
                return "Inpatient Payment";
            } else {
                if ("POST_FINAL".equals(type)) {
                    return "Post Final Bill Payments";
                }
            }
        }
        return "All";
    }

    private String billTypeLabel(BillTypeAtomic bta) {
        if (bta == null) {
            return "";
        }
        switch (bta) {
            case INWARD_DEPOSIT:
                return "Deposit";
            case INWARD_DEPOSIT_CANCELLATION:
                return "Deposit Cancellation";
            case INWARD_DEPOSIT_REFUND:
                return "Deposit Refund";
            case INWARD_DEPOSIT_REFUND_CANCELLATION:
                return "Deposit Refund Cancellation";
            case INWARD_PAYMENT:
                return "Payment";
            case INWARD_PAYMENT_CANCELLATION:
                return "Payment Cancellation";
            case INWARD_PAYMENT_REFUND:
                return "Payment Refund";
            case INWARD_PAYMENT_REFUND_CANCELLATION:
                return "Payment Refund Cancellation";
            case POST_FINAL_BILL_INWARD_PAYMENT:
                return "Post Final Bill Payment";
            case POST_FINAL_BILL_INWARD_PAYMENT_CANCELLATION:
                return "Post Final Bill Payment Cancellation";
            case POST_FINAL_BILL_INWARD_PAYMENT_REFUND:
                return "Post Final Bill Payment Refund";
            default:
                return bta.getLabel();
        }
    }

    private List<Payment> fetchDepositPayments(PatientEncounter enc) {
        StringBuilder jpql = new StringBuilder(((("select p from Payment p" + " where p.retired = false") + " and p.bill.retired = false") + " and p.bill.billTypeAtomic in :btas") + " and p.bill.patientEncounter = :enc");
        Map<String, Object> params = new HashMap<>();
        params.put("btas", reportTypeBillTypeAtomics());
        params.put("enc", enc);
        if (paymentMethod != null) {
            jpql.append(" and p.paymentMethod = :pm");
            params.put("pm", paymentMethod);
        }
        if (("paymentDate".equals(dateBasis) && (fromDate != null)) && (toDate != null)) {
            jpql.append(" and p.createdAt between :fromDate and :toDate");
            params.put("fromDate", fromDate);
            params.put("toDate", toDate);
        }
        if (("admissionDate".equals(dateBasis) && (fromDate != null)) && (toDate != null)) {
            jpql.append(" and p.bill.patientEncounter.dateOfAdmission between :fromDate and :toDate");
            params.put("fromDate", fromDate);
            params.put("toDate", toDate);
        }
        if (("dischargeDate".equals(dateBasis) && (fromDate != null)) && (toDate != null)) {
            if (enc.getDischarged()) {
                jpql.append(" and p.bill.patientEncounter.dateOfDischarge between :fromDate and :toDate");
                params.put("fromDate", fromDate);
                params.put("toDate", toDate);
            }
        }
        jpql.append(" order by p.createdAt");
        return paymentFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    public double getTotalForMethod(PaymentMethod pm) {
        return totalByMethod.getOrDefault(pm, 0.0);
    }

    public Double getRowAmountForMethod(BhtPaymentDetailDTO row, PaymentMethod pm) {
        if (row == null || pm == null || !pm.equals(row.getPaymentMethod())) {
            return null;
        }
        return row.getAmount();
    }

    // TODO(body: retention_unresolved_qualified_name)
    public void postProcessXLSBhtDepositDetail(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessXLSBhtDepositDetail — see lower::lir's module docs");
    }

    private List<String> exportedColumnKinds() {
        List<String> kinds = new ArrayList<>();
        if (userSettingsController.isInwardBhtDepositDetailBillNoVisible()) {
            kinds.add("TEXT");
        }
        if (userSettingsController.isInwardBhtDepositDetailBillTypeVisible()) {
            kinds.add("TEXT");
        }
        if (userSettingsController.isInwardBhtDepositDetailBhtNoVisible()) {
            kinds.add("TEXT");
        }
        if (userSettingsController.isInwardBhtDepositDetailPatientNameVisible()) {
            kinds.add("TEXT");
        }
        if (userSettingsController.isInwardBhtDepositDetailAdmissionTypeVisible()) {
            kinds.add("TEXT");
        }
        if (userSettingsController.isInwardBhtDepositDetailAdmittedVisible()) {
            kinds.add("TEXT");
        }
        if (userSettingsController.isInwardBhtDepositDetailDischargedVisible()) {
            kinds.add("TEXT");
        }
        if (userSettingsController.isInwardBhtDepositDetailDateTimeVisible()) {
            kinds.add("TEXT");
        }
        if (userSettingsController.isInwardBhtDepositDetailPaymentMethodVisible()) {
            kinds.add("TEXT");
        }
        if (userSettingsController.isInwardBhtDepositDetailAmountVisible()) {
            kinds.add("AMOUNT");
        }
        for (int i = 0; i < usedPaymentMethods.size(); i++) {
            kinds.add("PM" + i);
        }
        if (userSettingsController.isInwardBhtDepositDetailReferenceNoVisible()) {
            kinds.add("TEXT");
        }
        return kinds;
    }

    private boolean isMoneyColumn(String kind) {
        return "AMOUNT".equals(kind) || kind.startsWith("PM");
    }

    private void applyMoneyFormat(Cell cell, CellStyle numberStyle) {
        if (cell == null) {
            return;
        }
        if (cell.getCellType() == CellType.STRING) {
            String text = cell.getStringCellValue();
            if (text == null || text.trim().isEmpty()) {
                return;
            }
            try {
                double value = Double.parseDouble(text.replace(",", "").trim());
                cell.setCellValue(value);
            } catch (NumberFormatException e) {
                return;
            }
        }
        cell.setCellStyle(numberStyle);
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadPdf — see lower::lir's module docs");
    }

    private List<String[]> pdfColumnDefs() {
        List<String[]> cols = new ArrayList<>();
        if (userSettingsController.isInwardBhtDepositDetailBillNoVisible()) {
            cols.add(new String[]{"Bill No", "BILL_NO"});
        }
        if (userSettingsController.isInwardBhtDepositDetailBhtNoVisible()) {
            cols.add(new String[]{"BHT No", "BHT_NO"});
        }
        if (userSettingsController.isInwardBhtDepositDetailPatientNameVisible()) {
            cols.add(new String[]{"Patient Name", "PATIENT_NAME"});
        }
        if (userSettingsController.isInwardBhtDepositDetailAdmissionTypeVisible()) {
            cols.add(new String[]{"Admission Type", "ADMISSION_TYPE"});
        }
        if (userSettingsController.isInwardBhtDepositDetailAdmittedVisible()) {
            cols.add(new String[]{"Admitted", "ADMITTED"});
        }
        if (userSettingsController.isInwardBhtDepositDetailDischargedVisible()) {
            cols.add(new String[]{"Discharged", "DISCHARGED"});
        }
        if (userSettingsController.isInwardBhtDepositDetailDateTimeVisible()) {
            cols.add(new String[]{"Date / Time", "DATETIME"});
        }
        if (userSettingsController.isInwardBhtDepositDetailPaymentMethodVisible()) {
            cols.add(new String[]{"Payment Method", "PAYMENT_METHOD"});
        }
        if (userSettingsController.isInwardBhtDepositDetailAmountVisible()) {
            cols.add(new String[]{"Amount", "AMOUNT"});
        }
        for (int i = 0; i < usedPaymentMethods.size(); i++) {
            cols.add(new String[]{usedPaymentMethods.get(i).getLabel(), "PM" + i});
        }
        if (userSettingsController.isInwardBhtDepositDetailReferenceNoVisible()) {
            cols.add(new String[]{"Reference No", "REFERENCE_NO"});
        }
        return cols;
    }

    private String pdfCellValue(BhtPaymentDetailDTO row, String kind, SimpleDateFormat sdf, SimpleDateFormat dtf) {
        switch (kind) {
            case "BILL_NO":
                return row.getBillNo() != null ? row.getBillNo() : "";
            case "BHT_NO":
                return row.getBhtNo() != null ? row.getBhtNo() : "";
            case "PATIENT_NAME":
                return row.getPatientName() != null ? row.getPatientName() : "";
            case "ADMISSION_TYPE":
                return row.getAdmissionType() != null ? row.getAdmissionType().getName() : "";
            case "ADMITTED":
                return row.getDateOfAdmission() != null ? sdf.format(row.getDateOfAdmission()) : "";
            case "DISCHARGED":
                return row.getDateOfDischarge() != null ? sdf.format(row.getDateOfDischarge()) : "";
            case "DATETIME":
                return row.getCreatedAt() != null ? dtf.format(row.getCreatedAt()) : "";
            case "PAYMENT_METHOD":
                return row.getPaymentMethod() != null ? row.getPaymentMethod().getLabel() : "";
            case "REFERENCE_NO":
                return row.getReferenceNo();
            default:
                return "";
        }
    }

    private float pdfColumnWidth(String kind) {
        switch (kind) {
            case "BILL_NO":
                return 1f;
            case "BHT_NO":
                return 0.8f;
            case "PATIENT_NAME":
                return 1.8f;
            case "ADMISSION_TYPE":
                return 1.1f;
            case "ADMITTED":
                return 0.9f;
            case "DISCHARGED":
                return 0.9f;
            case "DATETIME":
                return 1.3f;
            case "PAYMENT_METHOD":
                return 1.1f;
            case "AMOUNT":
                return 1f;
            case "REFERENCE_NO":
                return 1.2f;
            default:
                return 1f; // PM* columns
        }
    }

    private void addPdfCell(PdfPTable table, String text, Font font, int alignment, Color backgroundColor) {
        PdfPCell cell = new PdfPCell(new Phrase(text != null ? text : "", font));
        cell.setHorizontalAlignment(alignment);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setPadding(4f);
        if (backgroundColor != null) {
            cell.setBackgroundColor(backgroundColor);
        }
        table.addCell(cell);
    }

    private void addPdfInfoRow(PdfPTable table, String label, String value, Font labelFont, Font valueFont) {
        PdfPCell labelCell = new PdfPCell(new Phrase(label, labelFont));
        labelCell.setBorder(PdfPCell.NO_BORDER);
        labelCell.setPadding(3f);
        PdfPCell valueCell = new PdfPCell(new Phrase(value != null ? value : "", valueFont));
        valueCell.setBorder(PdfPCell.NO_BORDER);
        valueCell.setPadding(3f);
        table.addCell(labelCell);
        table.addCell(valueCell);
    }

    public void makeNull() {
        fromDate = startOfCurrentMonth();
        toDate = endOfCurrentMonth();
        dateBasis = "paymentDate";
        reportType = "ALL";
        admissionStatus = AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;
        admissionType = null;
        paymentMethod = null;
        institution = null;
        site = null;
        department = null;
        reportRows = null;
        grandTotal = 0;
        totalByMethod = new LinkedHashMap<>();
        usedPaymentMethods = new ArrayList<>();
        processedAt = null;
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

    public Date getProcessedAt() {
        return processedAt;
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

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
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

    public List<BhtPaymentDetailDTO> getReportRows() {
        return reportRows;
    }

    public double getGrandTotal() {
        return grandTotal;
    }

    public List<PaymentMethod> getUsedPaymentMethods() {
        return usedPaymentMethods;
    }

    public Map<PaymentMethod, Double> getTotalByMethod() {
        return totalByMethod;
    }
}
