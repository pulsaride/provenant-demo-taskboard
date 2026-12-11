package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.dto.OutsidePaymentReportDto;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named(value = "outsideChargeReportController")
@SessionScope
public class OutsideChargeReportController implements Serializable {

    public OutsideChargeReportController() {
    }

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private SessionController sessionController;

    @Inject
    private PharmacyController pharmacyController;

    private Date fromDate;

    private Date toDate;

    private Date dischargeFromDate;

    private Date dischargeToDate;

    private Date invoiceApprovedFromDate;

    private Date invoiceApprovedToDate;

    private Institution institution;

    private Institution site;

    private Department department;

    private Doctor referringDoctor;

    private Institution creditCompany;

    private List<AdmissionType> admissionType;

    private String paidType;

    private List<OutsidePaymentReportDto> reportRows;

    public void processOutsidePaymentReport() {
        reportRows = null;

        if (fromDate == null || toDate == null) {
            JsfUtil.addErrorMessage("Please select both Admission From and To dates.");
            return;
        }
        if (fromDate.after(toDate)) {
            JsfUtil.addErrorMessage("Admission From date must not be after Admission To date.");
            return;
        }
        if (dischargeFromDate != null && dischargeToDate != null && dischargeFromDate.after(dischargeToDate)) {
            JsfUtil.addErrorMessage("Discharge From date must not be after Discharge To date.");
            return;
        }
        if (invoiceApprovedFromDate != null && invoiceApprovedToDate != null
                && invoiceApprovedFromDate.after(invoiceApprovedToDate)) {
            JsfUtil.addErrorMessage("Invoice Approved From date must not be after Invoice Approved To date.");
            return;
        }

        // Every relation reached inside SELECT NEW is joined with an explicit
        // LEFT JOIN. A dotted path such as enc.patient.person.name in the SELECT
        // list forces an implicit INNER JOIN, which silently drops any row whose
        // patient or person is null, and multi-hop dotted paths off a join alias
        // have returned zero rows outright in EclipseLink (see #23222).
        StringBuilder jpql = new StringBuilder(
                "SELECT new com.divudi.core.data.dto.OutsidePaymentReportDto("
                + "bi.id, "
                + "b.id, "
                + "COALESCE(b.deptId, ''), "
                + "COALESCE(pt.phn, ''), "
                + "COALESCE(ptPerson.name, ''), "
                + "COALESCE(enc.bhtNo, ''), "
                + "COALESCE(item.name, ''), "
                + "enc.dateOfDischarge, "
                + "b.cancelled, "
                + "b.refunded, "
                + "bi.inwardChargeType, "
                + "COALESCE(createrPerson.name, ''), "
                + "bi.createdAt, "
                + "bi.netValue, "
                + "b.paidAt, "
                + "b.paidAmount, "
                + "b.netTotal, "
                + "COALESCE(bi.descreption, ''), "
                + "b.paid) "
                + "FROM BillItem bi "
                + "JOIN bi.bill b "
                + "JOIN b.patientEncounter enc "
                + "LEFT JOIN enc.patient pt "
                + "LEFT JOIN pt.person ptPerson "
                + "LEFT JOIN bi.item item "
                + "LEFT JOIN bi.creater creater "
                + "LEFT JOIN creater.webUserPerson createrPerson "
                + "WHERE bi.retired = false "
                + "AND b.retired = false "
                + "AND b.billType = :bt "
                + "AND enc.dateOfAdmission BETWEEN :fd AND :td ");

        Map<String, Object> params = new HashMap<>();
        params.put("bt", BillType.InwardOutSideBill);
        params.put("fd", fromDate);
        params.put("td", toDate);

        if (dischargeFromDate != null && dischargeToDate != null) {
            // These pickers are date-only (time 00:00:00). Widen the bounds to
            // the full day so a BETWEEN ... TIMESTAMP does not silently exclude
            // everything discharged on the last selected day.
            jpql.append("AND enc.dateOfDischarge BETWEEN :dfd AND :dtd ");
            params.put("dfd", CommonFunctions.getStartOfDay(dischargeFromDate));
            params.put("dtd", CommonFunctions.getEndOfDay(dischargeToDate));
        }

        if (invoiceApprovedFromDate != null && invoiceApprovedToDate != null) {
            // b.createdAt is the outside-charge invoice bill's creation time -
            // the same "invoice approved" proxy the sibling inpatient reports
            // use (InwardReportController -> pe.finalBill.createdAt). Same
            // date-only widening as above.
            jpql.append("AND b.createdAt BETWEEN :iafd AND :iatd ");
            params.put("iafd", CommonFunctions.getStartOfDay(invoiceApprovedFromDate));
            params.put("iatd", CommonFunctions.getEndOfDay(invoiceApprovedToDate));
        }

        if (institution != null) {
            jpql.append("AND b.institution = :ins ");
            params.put("ins", institution);
        }

        if (site != null) {
            jpql.append("AND b.department.site = :site ");
            params.put("site", site);
        }

        if (department != null) {
            jpql.append("AND b.department = :dept ");
            params.put("dept", department);
        }

        if (referringDoctor != null) {
            jpql.append("AND enc.referringDoctor = :doc ");
            params.put("doc", referringDoctor);
        }

        if (creditCompany != null) {
            jpql.append("AND b.creditCompany = :cc ");
            params.put("cc", creditCompany);
        }

        if (admissionType != null && !admissionType.isEmpty()) {
            jpql.append("AND enc.admissionType IN :ats ");
            params.put("ats", admissionType);
        }

        if ("Paid".equals(paidType)) {
            jpql.append("AND b.paid = true ");
        } else if ("Not Paid".equals(paidType)) {
            jpql.append("AND b.paid = false ");
        }

        jpql.append("ORDER BY enc.bhtNo, bi.createdAt");

        List<OutsidePaymentReportDto> result = (List<OutsidePaymentReportDto>) billItemFacade.findLightsByJpql(
                jpql.toString(), params, TemporalType.TIMESTAMP);
        reportRows = result != null ? result : new ArrayList<>();

        if (reportRows.isEmpty()) {
            JsfUtil.addErrorMessage("No records found for the selected criteria.");
        }
    }

    public String getChargeTypeLabel(InwardChargeType type) {
        if (type == null) {
            return "";
        }
        return configOptionApplicationController.getInwardChargeTypeLabel(type);
    }

    public void updateOutsidePaymentRow(OutsidePaymentReportDto row) {
        if (row == null || row.getBillId() == null) {
            JsfUtil.addErrorMessage("Unable to update this row.");
            return;
        }
        try {
            Bill bill = billFacade.find(row.getBillId());
            if (bill == null) {
                JsfUtil.addErrorMessage("Bill not found for this row.");
                return;
            }

            boolean paid = row.getPaid() != null && row.getPaid();
            boolean wasPaid = bill.isPaid();

            // A paid row carries its entered amount; an unpaid row must not keep a
            // stale positive paidAmount (would leave paidAmount>0 / paid=false).
            bill.setPaidAmount(paid ? (row.getPaidAmount() != null ? row.getPaidAmount() : 0.0) : 0.0);
            bill.setPaid(paid);

            // Only stamp paidAt on an unpaid -> paid transition. Editing an
            // unrelated field (e.g. the memo) on an already-paid row must not
            // overwrite the original payment date with "now". Clear it only when
            // the row is being un-marked as paid.
            if (paid && !wasPaid) {
                bill.setPaidAt(new Date());
            } else if (!paid) {
                bill.setPaidAt(null);
            }
            billFacade.edit(bill);

            if (row.getBillItemId() != null) {
                BillItem billItem = billItemFacade.find(row.getBillItemId());
                if (billItem != null) {
                    billItem.setDescreption(row.getMemo());
                    billItemFacade.edit(billItem);
                }
            }

            // Reflect the persisted state back into the row so the re-rendered
            // grid shows the real values without re-running the whole query.
            // (paidDate on the DTO is final, so it can only be refreshed by a
            // reprocess; paidAmount/paid/memo are mutable and patched here.)
            row.setPaidAmount(bill.getPaidAmount());
            row.setPaid(bill.isPaid());

            JsfUtil.addSuccessMessage("Row updated successfully.");
        } catch (Exception e) {
            Logger.getLogger(OutsideChargeReportController.class.getName())
                    .log(Level.SEVERE, "Error updating outside payment row", e);
            JsfUtil.addErrorMessage("Error updating row.");
        }
    }

    public String getOutsidePaymentReportFileName() {
        StringBuilder fileName = new StringBuilder("Outside_Payment_Report");
        String dates = CommonFunctions.dateRangeForFileName(
                fromDate, toDate, sessionController.getApplicationPreference().getLongDateFormat());
        if (dates != null && !dates.isEmpty()) {
            fileName.append("_").append(dates);
        }
        return fileName.toString();
    }

    // TODO(body: retention_calls_stubbed_member:addMetaDataToExcelSheet)
    public void postProcessOutsidePaymentReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessOutsidePaymentReportExcel — see lower::lir's module docs");
    }

    private Map<String, Object> getFiltersForOutsidePaymentReport() {
        SimpleDateFormat sdf = new SimpleDateFormat(sessionController.getApplicationPreference().getLongDateTimeFormat());
        Map<String, Object> filters = new LinkedHashMap<>();
        filters.put("Admission From Date", fromDate != null ? sdf.format(fromDate) : "N/A");
        filters.put("Admission To Date", toDate != null ? sdf.format(toDate) : "N/A");
        filters.put("Discharge From Date", dischargeFromDate != null ? sdf.format(dischargeFromDate) : "N/A");
        filters.put("Discharge To Date", dischargeToDate != null ? sdf.format(dischargeToDate) : "N/A");
        filters.put("Invoice Approved From Date", invoiceApprovedFromDate != null ? sdf.format(invoiceApprovedFromDate) : "N/A");
        filters.put("Invoice Approved To Date", invoiceApprovedToDate != null ? sdf.format(invoiceApprovedToDate) : "N/A");
        filters.put("Institution", institution != null ? institution.getName() : "All Institutions");
        filters.put("Site", site != null ? site.getName() : "All Sites");
        filters.put("Department", department != null ? department.getName() : "All Departments");
        filters.put("Referring Doctor", referringDoctor != null ? referringDoctor.getName() : "All");
        filters.put("Credit Company", creditCompany != null ? creditCompany.getName() : "All");
        filters.put("Admission Type", admissionType != null && !admissionType.isEmpty()
                ? admissionType.toString() : "All");
        filters.put("Paid Type", paidType != null && !paidType.isEmpty() ? paidType : "All");
        return filters;
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void exportOutsidePaymentReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportOutsidePaymentReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private com.itextpdf.text.pdf.PdfPCell pdfTextCell(String text, com.itextpdf.text.Font font) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pdfTextCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private com.itextpdf.text.pdf.PdfPCell pdfNumCell(Double val, com.itextpdf.text.Font font) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pdfNumCell — see lower::lir's module docs");
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Date getDischargeFromDate() {
        return dischargeFromDate;
    }

    public void setDischargeFromDate(Date dischargeFromDate) {
        this.dischargeFromDate = dischargeFromDate;
    }

    public Date getDischargeToDate() {
        return dischargeToDate;
    }

    public void setDischargeToDate(Date dischargeToDate) {
        this.dischargeToDate = dischargeToDate;
    }

    public Date getInvoiceApprovedFromDate() {
        return invoiceApprovedFromDate;
    }

    public void setInvoiceApprovedFromDate(Date InvoiceApprovedFromDate) {
        this.invoiceApprovedFromDate = InvoiceApprovedFromDate;
    }

    public Date getInvoiceApprovedToDate() {
        return invoiceApprovedToDate;
    }

    public void setInvoiceApprovedToDate(Date InvoiceApprovedToDate) {
        this.invoiceApprovedToDate = InvoiceApprovedToDate;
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

    public Doctor getReferringDoctor() {
        return referringDoctor;
    }

    public void setReferringDoctor(Doctor referringDoctor) {
        this.referringDoctor = referringDoctor;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public List<AdmissionType> getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(List<AdmissionType> admissionType) {
        this.admissionType = admissionType;
    }

    public String getPaidType() {
        return paidType;
    }

    public void setPaidType(String paidType) {
        this.paidType = paidType;
    }

    public List<OutsidePaymentReportDto> getReportRows() {
        return reportRows;
    }
}
