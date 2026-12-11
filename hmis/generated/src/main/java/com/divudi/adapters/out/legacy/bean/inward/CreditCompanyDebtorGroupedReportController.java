package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.CountedServiceType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dto.CreditCompanyDebtorGroupDTO;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.inward.InwardBhtChargeAggregationService;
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
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.DataFormat;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class CreditCompanyDebtorGroupedReportController implements Serializable {

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    BillItemFacade BillItemFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private InwardBhtChargeAggregationService chargeAggregationService;

    private final SessionController sessionController;

    private Date fromDate = startOfCurrentMonth();

    private Date toDate = new Date();

    private String dateBasis = "createdAt";

    private String processedDateBasis;

    private Institution institution;

    private Institution admittingInstitution;

    private Institution site;

    private Department department;

    private AdmissionType admissionType;

    private PaymentMethod paymentMethod;

    private boolean outstandingOnly = false;

    private List<CreditCompanyDebtorGroupDTO> groups;

    private double grandBillTotal;

    private double grandSettledByCompany;

    private double grandSettledByPatient;

    private double grandPaidTotal;

    private double grandOutstandingTotal;

    public CreditCompanyDebtorGroupedReportController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    // TODO(body: retention_shadowed_type_name)
    public void generateReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReport — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadPdf — see lower::lir's module docs");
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

    private int createFilterRow(XSSFSheet sheet, int rowIdx, String label, String value, CellStyle labelStyle, CellStyle valueStyle, int colCount) {
        Row row = sheet.createRow(rowIdx);
        Cell labelCell = row.createCell(0);
        labelCell.setCellValue(label);
        labelCell.setCellStyle(labelStyle);
        Cell valueCell = row.createCell(1);
        valueCell.setCellValue(value);
        valueCell.setCellStyle(valueStyle);
        if (colCount > 2) {
            sheet.addMergedRegion(new CellRangeAddress(rowIdx, rowIdx, 1, colCount - 1));
        }
        return rowIdx + 1;
    }

    private int createMergedRow(XSSFSheet sheet, int rowIdx, String value, CellStyle style, int colCount) {
        Row row = sheet.createRow(rowIdx);
        Cell cell = row.createCell(0);
        cell.setCellValue(value);
        cell.setCellStyle(style);
        for (int i = 1; i < colCount; i++) {
            row.createCell(i).setCellStyle(style);
        }
        sheet.addMergedRegion(new CellRangeAddress(rowIdx, rowIdx, 0, colCount - 1));
        return rowIdx + 1;
    }

    private void setBorders(CellStyle style) {
        style.setBorderTop(BorderStyle.THIN);
        style.setBorderBottom(BorderStyle.THIN);
        style.setBorderLeft(BorderStyle.THIN);
        style.setBorderRight(BorderStyle.THIN);
    }

    private void createStringCell(Row row, int col, String value, CellStyle style) {
        Cell cell = row.createCell(col);
        cell.setCellValue(value != null ? value : "");
        cell.setCellStyle(style);
    }

    private void createNumberCell(Row row, int col, double value, CellStyle style) {
        Cell cell = row.createCell(col);
        cell.setCellValue(value);
        cell.setCellStyle(style);
    }

    String exportDateBasisLabel() {
        return exportDateBasisLabel(processedDateBasis, hasActiveRows());
    }

    static String exportDateBasisLabel(String basis, boolean hasActiveRows) {
        String label = InwardReportController1.dateBasisLabel(basis);
        if (InwardReportController1.excludesCurrentlyAdmitted(basis)) {
            return label + " (currently admitted patients not included)";
        }
        if (hasActiveRows && !"admissionDate".equals(basis)) {
            return label + "; " + InwardReportController1.ACTIVE_ROW_LABEL + " rows by Admission Date";
        }
        return label;
    }

    private boolean hasActiveRows() {
        if (groups == null) {
            return false;
        }
        for (CreditCompanyDebtorGroupDTO g : groups) {
            if (g.getBills() == null) {
                continue;
            }
            for (Bill b : g.getBills()) {
                if (b.getReferenceBill() == null && InwardReportController1.ACTIVE_ROW_LABEL.equals(b.getDeptId())) {
                    return true;
                }
            }
        }
        return false;
    }

    private String resolveDateField(String basis, String defaultField, String encounterAlias) {
        if ("dischargeDate".equals(basis)) {
            return encounterAlias + ".dateOfDischarge";
        } else {
            if ("admissionDate".equals(basis)) {
                return encounterAlias + ".dateOfAdmission";
            }
        }
        return defaultField;
    }

    public void makeNull() {
        fromDate = startOfCurrentMonth();
        toDate = new Date();
        dateBasis = "createdAt";
        institution = null;
        admittingInstitution = null;
        site = null;
        department = null;
        admissionType = null;
        paymentMethod = null;
        outstandingOnly = false;
        groups = null;
        processedDateBasis = null;
        grandBillTotal = 0;
        grandSettledByCompany = 0;
        grandSettledByPatient = 0;
        grandPaidTotal = 0;
        grandOutstandingTotal = 0;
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

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Institution getAdmittingInstitution() {
        return admittingInstitution;
    }

    public void setAdmittingInstitution(Institution admittingInstitution) {
        this.admittingInstitution = admittingInstitution;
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

    public boolean isOutstandingOnly() {
        return outstandingOnly;
    }

    public void setOutstandingOnly(boolean outstandingOnly) {
        this.outstandingOnly = outstandingOnly;
    }

    public List<CreditCompanyDebtorGroupDTO> getGroups() {
        return groups;
    }

    public double getGrandBillTotal() {
        return grandBillTotal;
    }

    public double getGrandSettledByCompany() {
        return grandSettledByCompany;
    }

    public double getGrandSettledByPatient() {
        return grandSettledByPatient;
    }

    public double getGrandPaidTotal() {
        return grandPaidTotal;
    }

    public double getGrandOutstandingTotal() {
        return grandOutstandingTotal;
    }
}
