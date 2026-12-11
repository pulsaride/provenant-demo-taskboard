package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithReportFilters;
import com.divudi.adapters.out.legacy.bean.common.ReportTimerController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.ReportViewType;
import com.divudi.domain.core.data.dto.OrderingRequirementRowDto;
import com.divudi.core.data.reports.PharmacyReports;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.DosageForm;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyOrderingRequirementService;
import com.itextpdf.text.Document;
import com.itextpdf.text.Element;
import com.itextpdf.text.PageSize;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.Phrase;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.inject.Named;
import jakarta.servlet.http.HttpServletResponse;
import java.io.ByteArrayOutputStream;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.DataFormat;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named(value = "pharmacyOrderingAnalyticsController")
@SessionScope
public class PharmacyOrderingAnalyticsController implements Serializable, ControllerWithReportFilters {

    private static final long serialVersionUID = 1L;

    private static final String KEY_WINDOW_MONTHS = "Pharmacy Ordering - Default Consumption Window Months";

    private static final String KEY_TARGET_COVER_MONTHS = "Pharmacy Ordering - Default Target Cover Months";

    private static final String KEY_URGENT_THRESHOLD_MONTHS = "Pharmacy Ordering - Urgent Order Threshold Months";

    @Autowired
    @Lazy
    private PharmacyOrderingRequirementService pharmacyOrderingRequirementService;

    private final SessionController sessionController;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final ReportTimerController reportTimerController;

    private Date fromDate;

    private Date toDate;

    private Institution institution;

    private Institution site;

    private Department department;

    private AdmissionType admissionType;

    private PaymentScheme paymentScheme;

    private ReportViewType reportViewType;

    private Category category;

    private DosageForm dosageForm;

    private List<DepartmentType> selectedDepartmentTypes;

    private double consumptionWindowMonths;

    private double targetCoverMonths;

    private double urgentThresholdMonths;

    private List<OrderingRequirementRowDto> rows;

    private long unclassifiedMovementCount;

    private boolean paginator = true;

    private int rowsPerPage = 50;

    public PharmacyOrderingAnalyticsController(SessionController sessionController, ConfigOptionApplicationController configOptionApplicationController, ReportTimerController reportTimerController) {
        this.sessionController = sessionController;
        this.configOptionApplicationController = configOptionApplicationController;
        this.reportTimerController = reportTimerController;
    }
    // TODO(methods_dropped_legacy_signature: writeDownload)

    public String navigateToOrderingRequirementReport() {
        rows = new ArrayList<>();
        unclassifiedMovementCount = 0;
        selectedDepartmentTypes = new ArrayList<>();
        category = null;
        dosageForm = null;

        if (institution == null) {
            institution = sessionController.getInstitution();
        }
        if (site == null) {
            site = sessionController.getLoggedSite();
        }
        if (department == null) {
            department = sessionController.getDepartment();
        }

        consumptionWindowMonths = configOptionApplicationController
                .getDoubleValueByKey(KEY_WINDOW_MONTHS, 3.0);
        targetCoverMonths = configOptionApplicationController
                .getDoubleValueByKey(KEY_TARGET_COVER_MONTHS, 3.0);
        urgentThresholdMonths = configOptionApplicationController
                .getDoubleValueByKey(KEY_URGENT_THRESHOLD_MONTHS, 1.0);

        applyWindowFromMonths();

        return "/pharmacy/reports/ordering_reports/ordering_requirement_report?faces-redirect=true";
    }

    public void applyWindowFromMonths() {
        if (consumptionWindowMonths <= 0) {
            consumptionWindowMonths = 3.0;
        }
        Date end = toDate == null ? new Date() : toDate;
        Calendar cal = Calendar.getInstance();
        cal.setTime(end);
        cal.add(Calendar.DATE, -(int) Math.round(consumptionWindowMonths
                * PharmacyOrderingRequirementService.DAYS_PER_MONTH) + 1);
        fromDate = CommonFunctions.getStartOfDay(cal.getTime());
        toDate = CommonFunctions.getEndOfDay(end);
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void processReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processReport — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportToExcel — see lower::lir's module docs");
    }

    // writeDownload() not reproduced: its real signature needs javax.faces.context.FacesContext — no equivalent in the target stack.

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportToPdf — see lower::lir's module docs");
    }

    private void addNumericCell(PdfPTable table, double value, com.itextpdf.text.Font font) {
        PdfPCell cell = new PdfPCell(new Phrase(String.format("%,.2f", value), font));
        cell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        table.addCell(cell);
    }

    private void createCell(Row row, int index, String value, CellStyle style) {
        Cell cell = row.createCell(index);
        cell.setCellValue(value == null ? "" : value);
        cell.setCellStyle(style);
    }

    private void createCell(Row row, int index, double value, CellStyle style) {
        Cell cell = row.createCell(index);
        cell.setCellValue(value);
        cell.setCellStyle(style);
    }

    public String getFilterSummary() {
        SimpleDateFormat sdf = new SimpleDateFormat("dd MMM yyyy");
        return "Window: " + (fromDate == null ? "-" : sdf.format(fromDate))
                + " to " + (toDate == null ? "-" : sdf.format(toDate))
                + " | Target Cover: " + targetCoverMonths + " months"
                + " | Urgent Below: " + urgentThresholdMonths + " months"
                + " | Category: " + (category != null ? category.getName() : "All")
                + " | Dosage Form: " + (dosageForm != null ? dosageForm.getName() : "All")
                + " | Department Type: " + getSelectedDepartmentTypesPrintDisplay();
    }

    public String getSelectedDepartmentTypesPrintDisplay() {
        if (selectedDepartmentTypes == null || selectedDepartmentTypes.isEmpty()) {
            return "All";
        }
        return selectedDepartmentTypes.stream()
                .map(DepartmentType::getLabel)
                .collect(Collectors.joining(", "));
    }

    public List<DepartmentType> getAvailableDepartmentTypes() {
        return Arrays.asList(DepartmentType.Pharmacy, DepartmentType.Store, DepartmentType.Lab, DepartmentType.Kitchen);
    }

    public boolean isMultiDepartmentScope() {
        return department == null;
    }

    public double getTotalEstimatedCost() {
        if (rows == null) {
            return 0.0;
        }
        return rows.stream().mapToDouble(OrderingRequirementRowDto::getEstimatedCost).sum();
    }

    public long getUrgentCount() {
        if (rows == null) {
            return 0;
        }
        return rows.stream().filter(OrderingRequirementRowDto::isUrgent).count();
    }

    public long getOrderCount() {
        if (rows == null) {
            return 0;
        }
        return rows.stream().filter(OrderingRequirementRowDto::isOrder).count();
    }

    @Override
    public Date getFromDate() {
        return fromDate;
    }

    @Override
    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    @Override
    public Date getToDate() {
        return toDate;
    }

    @Override
    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    @Override
    public Institution getInstitution() {
        return institution;
    }

    @Override
    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    @Override
    public Institution getSite() {
        return site;
    }

    @Override
    public void setSite(Institution site) {
        this.site = site;
    }

    @Override
    public Department getDepartment() {
        return department;
    }

    @Override
    public void setDepartment(Department department) {
        this.department = department;
    }

    @Override
    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    @Override
    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    @Override
    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    @Override
    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    @Override
    public ReportViewType getReportViewType() {
        return reportViewType;
    }

    @Override
    public void setReportViewType(ReportViewType reportViewType) {
        this.reportViewType = reportViewType;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public DosageForm getDosageForm() {
        return dosageForm;
    }

    public void setDosageForm(DosageForm dosageForm) {
        this.dosageForm = dosageForm;
    }

    public List<DepartmentType> getSelectedDepartmentTypes() {
        if (selectedDepartmentTypes == null) {
            selectedDepartmentTypes = new ArrayList<>();
        }
        return selectedDepartmentTypes;
    }

    public void setSelectedDepartmentTypes(List<DepartmentType> selectedDepartmentTypes) {
        this.selectedDepartmentTypes = selectedDepartmentTypes;
    }

    public double getConsumptionWindowMonths() {
        return consumptionWindowMonths;
    }

    public void setConsumptionWindowMonths(double consumptionWindowMonths) {
        this.consumptionWindowMonths = consumptionWindowMonths;
    }

    public double getTargetCoverMonths() {
        return targetCoverMonths;
    }

    public void setTargetCoverMonths(double targetCoverMonths) {
        this.targetCoverMonths = targetCoverMonths;
    }

    public double getUrgentThresholdMonths() {
        return urgentThresholdMonths;
    }

    public void setUrgentThresholdMonths(double urgentThresholdMonths) {
        this.urgentThresholdMonths = urgentThresholdMonths;
    }

    public List<OrderingRequirementRowDto> getRows() {
        return rows;
    }

    public void setRows(List<OrderingRequirementRowDto> rows) {
        this.rows = rows;
    }

    public long getUnclassifiedMovementCount() {
        return unclassifiedMovementCount;
    }

    public boolean isPaginator() {
        return paginator;
    }

    public void setPaginator(boolean paginator) {
        this.paginator = paginator;
    }

    public int getRowsPerPage() {
        return rowsPerPage;
    }

    public void setRowsPerPage(int rowsPerPage) {
        this.rowsPerPage = rowsPerPage;
    }
}
