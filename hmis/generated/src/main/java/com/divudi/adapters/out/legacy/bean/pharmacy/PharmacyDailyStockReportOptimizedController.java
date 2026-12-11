package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.DepartmentController; import com.divudi.bean.common.InstitutionController; import com.divudi.bean.common.SessionController;

import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PharmacyBundle;
import com.divudi.adapters.out.legacy.core.data.PharmacyRow;
import com.divudi.adapters.out.legacy.core.data.pharmacy.DailyStockBalanceReport;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.adapters.out.legacy.core.facade.StockHistoryFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.servlet.http.HttpServletResponse;
import java.io.OutputStream;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFColor;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@SessionScope
public class PharmacyDailyStockReportOptimizedController implements Serializable {

    public PharmacyDailyStockReportOptimizedController() {
    }

    @Autowired
    @Lazy
    private StockHistoryFacade stockHistoryFacade;

    @Autowired
    @Lazy
    private PharmacyService pharmacyService;

    @Inject
    private SessionController sessionController;

    @Inject
    private InstitutionController institutionController;

    @Inject
    private DepartmentController departmentController;

    @Inject
    private PharmacyDailyStockDrillDownLevel1Controller drillDownLevel1Controller;

    private Date fromDate;

    private Date toDate;

    private Institution institution;

    private Institution site;

    private Department department;

    private DailyStockBalanceReport dailyStockBalanceReport;

    public String navigateToDailyStockReport() {
        if (institution == null) {
            institution = sessionController.getInstitution();
        }
        if (site == null) {
            site = sessionController.getLoggedSite();
        }
        if (department == null) {
            department = sessionController.getDepartment();
        }
        return "/pharmacy/reports/summary_reports/daily_stock_values_report_optimized?faces-redirect=true";
    }

    public String drillDownAllForSection(String typeName) {
        PharmacyDailyStockDrillDownLevel1Controller.TransactionType type = PharmacyDailyStockDrillDownLevel1Controller.TransactionType.valueOf(typeName);
        return drillDownLevel1Controller.navigateToLevel1FromF15(fromDate, fromDate, institution, site, department, type, atomicsForType(type));
    }

    // TODO(body: retention_calls_stubbed_member:navigateToLevel1FromF15)
    public String drillDownSingleAtomic(String typeName, PharmacyRow row) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for drillDownSingleAtomic — see lower::lir's module docs");
    }

    private List<BillTypeAtomic> atomicsForType(PharmacyDailyStockDrillDownLevel1Controller.TransactionType type) {
        if (type == null) {
            return Collections.emptyList();
        }
        switch (type) {
            case SALES:
                return pharmacyService.getPharmacyIncomeBillTypes();
            case PURCHASES:
                return pharmacyService.getPharmacyPurchaseBillTypes();
            case TRANSFERS:
                return pharmacyService.getPharmacyInternalTransferBillTypes();
            case ADJUSTMENTS:
                return pharmacyService.getPharmacyAdjustmentBillTypes();
            default:
                return Collections.emptyList();
        }
    }

    // TODO(body: retention_calls_stubbed_member:calculateStockValueAtCostRateOptimized)
    public void processDailyStockBalanceReportOptimized() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processDailyStockBalanceReportOptimized — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateStockValueAtRetailRateOptimized)
    private double calculateStockValueAtRetailRateOptimized(Date date, Department dept) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockValueAtRetailRateOptimized — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateStockValueAtRetailRateTwoStep)
    private double calculateStockValueAtRetailRateTwoStep(Date date, Department dept) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockValueAtRetailRateTwoStep — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateStockValueAtCostRateOptimized)
    private double calculateStockValueAtCostRateOptimized(Date date, Department dept) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockValueAtCostRateOptimized — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateStockValueAtPurchaseRateOptimized)
    private double calculateStockValueAtPurchaseRateOptimized(Date date, Department dept) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockValueAtPurchaseRateOptimized — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadExcel — see lower::lir's module docs");
    }

    private Workbook createExcelReport() {
        XSSFWorkbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Daily Stock Report");

        short numFmt = workbook.createDataFormat().getFormat("#,##0.00");

        // ── Title style ───────────────────────────────────────────────────────
        CellStyle titleStyle = workbook.createCellStyle();
        Font titleFont = workbook.createFont();
        titleFont.setBold(true);
        titleFont.setFontHeightInPoints((short) 14);
        titleStyle.setFont(titleFont);
        titleStyle.setAlignment(HorizontalAlignment.CENTER);

        // ── Plain number style ────────────────────────────────────────────────
        CellStyle numStyle = workbook.createCellStyle();
        numStyle.setDataFormat(numFmt);
        numStyle.setAlignment(HorizontalAlignment.RIGHT);

        // ── Helper: section-header style (coloured background, white bold text) ──
        // colours: Opening/Closing=blue(0x2196F3), Sales=green(0x28a745),
        //          Purchase=orange(0xFF8C00), Transfer=cyan(0x17A2B8),
        //          Adjustment=red(0xDC3545)

        // ── Section total rows are created inline per section with their own colour.

        // ── Mismatch cell style (red background, dark-red bold text) ─────────
        XSSFCellStyle mismatchStyle = (XSSFCellStyle) workbook.createCellStyle();
        mismatchStyle.setDataFormat(numFmt);
        mismatchStyle.setAlignment(HorizontalAlignment.RIGHT);
        mismatchStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        mismatchStyle.setFillForegroundColor(new XSSFColor(new byte[]{(byte)0xFF,(byte)0xDD,(byte)0xDD}, null));
        Font mismatchFont = workbook.createFont();
        mismatchFont.setBold(true);
        mismatchFont.setColor(IndexedColors.DARK_RED.getIndex());
        mismatchStyle.setFont(mismatchFont);

        int rowNum = 0;

        // ── Report title ──────────────────────────────────────────────────────
        Row titleRow = sheet.createRow(rowNum++);
        Cell titleCell = titleRow.createCell(0);
        titleCell.setCellValue("Daily Stock Value Report");
        titleCell.setCellStyle(titleStyle);
        sheet.addMergedRegion(new CellRangeAddress(rowNum - 1, rowNum - 1, 0, 7));

        rowNum++; // blank row

        // ── Date / Department info ─────────────────────────────────────────────
        SimpleDateFormat dateFormat = new SimpleDateFormat("dd-MM-yyyy");
        Row dateRow = sheet.createRow(rowNum++);
        dateRow.createCell(0).setCellValue("Date:");
        dateRow.createCell(1).setCellValue(dateFormat.format(fromDate));

        Row deptRow = sheet.createRow(rowNum++);
        deptRow.createCell(0).setCellValue("Department:");
        deptRow.createCell(1).setCellValue(department != null ? department.getName() : "");

        rowNum++; // blank row

        // ═════════════════════════════════════════════════════════════════════
        // OPENING STOCK  (blue header, 3 value columns)
        // ═════════════════════════════════════════════════════════════════════
        byte[] blue = {(byte)0x0D,(byte)0x6E,(byte)0xFD};
        rowNum = writeSectionHeader(sheet, workbook, rowNum, "Opening Stock",
                new String[]{"Description","","","","","Cost Rate","Purchase Rate","Retail Rate"}, blue);
        Row openingRow = sheet.createRow(rowNum++);
        openingRow.createCell(0).setCellValue("Opening Stock Value");
        setCellNum(openingRow, 5, dailyStockBalanceReport.getOpeningStockValueAtCostRate(), numStyle);
        setCellNum(openingRow, 6, dailyStockBalanceReport.getOpeningStockValueAtPurchaseRate(), numStyle);
        setCellNum(openingRow, 7, dailyStockBalanceReport.getOpeningStockValue(), numStyle);
        rowNum++; // blank row

        // ═════════════════════════════════════════════════════════════════════
        // SALES  (green header, 8 columns)
        // ═════════════════════════════════════════════════════════════════════
        byte[] green = {(byte)0x19,(byte)0x87,(byte)0x54};
        String[] salesCols = {"Sale Type","Gross Value","Discount","Service Charge","Net Value",
                              "Stock Value (Cost)","Stock Value (Purchase)","Stock Value (Retail)"};
        rowNum = writeSectionHeader(sheet, workbook, rowNum, "Sales Transactions", salesCols, green);

        if (dailyStockBalanceReport.getPharmacySalesByAdmissionTypeAndDiscountSchemeBundle() != null
                && dailyStockBalanceReport.getPharmacySalesByAdmissionTypeAndDiscountSchemeBundle().getRows() != null) {
            for (var sale : dailyStockBalanceReport.getPharmacySalesByAdmissionTypeAndDiscountSchemeBundle().getRows()) {
                Row r = sheet.createRow(rowNum++);
                r.createCell(0).setCellValue(sale.getRowType());
                setCellNum(r, 1, sale.getGrossTotal(), numStyle);
                setCellNum(r, 2, sale.getDiscount(), numStyle);
                setCellNum(r, 3, sale.getServiceCharge(), numStyle);
                setCellNum(r, 4, sale.getNetTotal(), numStyle);
                setCellNum(r, 5, sale.getValueOfStocksAtCostRate().doubleValue(), numStyle);
                setCellNum(r, 6, sale.getValueOfStocksAtPurchaseRate().doubleValue(), numStyle);
                setCellNum(r, 7, sale.getValueOfStocksAtRetailSaleRate().doubleValue(), numStyle);
            }
            var s = dailyStockBalanceReport.getPharmacySalesByAdmissionTypeAndDiscountSchemeBundle().getSummaryRow();
            CellStyle totalGreen = makeSolidStyle(workbook, green, numFmt, true, false);
            if (s != null) {
                rowNum = writeTotalRow(sheet, rowNum, "Total Sales",
                        new double[]{s.getGrossTotal(), s.getDiscount(), s.getServiceCharge(), s.getNetTotal(),
                                     s.getValueOfStocksAtCostRate().doubleValue(),
                                     s.getValueOfStocksAtPurchaseRate().doubleValue(),
                                     s.getValueOfStocksAtRetailSaleRate().doubleValue()},
                        totalGreen);
            }
        }
        rowNum++; // blank row

        // ═════════════════════════════════════════════════════════════════════
        // PURCHASES  (orange header, 8 columns)
        // ═════════════════════════════════════════════════════════════════════
        byte[] orange = {(byte)0xFF,(byte)0x8C,(byte)0x00};
        String[] purchaseCols = {"Purchase Type","Gross Value","","","Net Value",
                                 "Stock Value (Cost)","Stock Value (Purchase)","Stock Value (Retail)"};
        rowNum = writeSectionHeader(sheet, workbook, rowNum, "Purchase Transactions", purchaseCols, orange);

        if (dailyStockBalanceReport.getPharmacyPurchaseByBillTypeBundle() != null
                && dailyStockBalanceReport.getPharmacyPurchaseByBillTypeBundle().getRows() != null) {
            for (var p : dailyStockBalanceReport.getPharmacyPurchaseByBillTypeBundle().getRows()) {
                Row r = sheet.createRow(rowNum++);
                r.createCell(0).setCellValue(p.getRowType());
                setCellNum(r, 1, p.getGrossTotal(), numStyle);
                setCellNum(r, 4, p.getNetTotal(), numStyle);
                setCellNum(r, 5, p.getValueOfStocksAtCostRate().doubleValue(), numStyle);
                setCellNum(r, 6, p.getValueOfStocksAtPurchaseRate().doubleValue(), numStyle);
                setCellNum(r, 7, p.getValueOfStocksAtRetailSaleRate().doubleValue(), numStyle);
            }
            var s = dailyStockBalanceReport.getPharmacyPurchaseByBillTypeBundle().getSummaryRow();
            CellStyle totalOrange = makeSolidStyle(workbook, orange, numFmt, true, false);
            if (s != null) {
                rowNum = writeTotalRow(sheet, rowNum, "Total Purchases",
                        new double[]{s.getGrossTotal(), 0, 0, s.getNetTotal(),
                                     s.getValueOfStocksAtCostRate().doubleValue(),
                                     s.getValueOfStocksAtPurchaseRate().doubleValue(),
                                     s.getValueOfStocksAtRetailSaleRate().doubleValue()},
                        totalOrange);
            }
        }
        rowNum++; // blank row

        // ═════════════════════════════════════════════════════════════════════
        // TRANSFERS  (cyan header, 8 columns)
        // ═════════════════════════════════════════════════════════════════════
        byte[] cyan = {(byte)0x0D,(byte)0xA2,(byte)0xB8};
        String[] transferCols = {"Transfer Type","Gross Value","","","Net Value",
                                 "Stock Value (Cost)","Stock Value (Purchase)","Stock Value (Retail)"};
        rowNum = writeSectionHeader(sheet, workbook, rowNum, "Transfer Transactions", transferCols, cyan);

        if (dailyStockBalanceReport.getPharmacyTransferByBillTypeBundle() != null
                && dailyStockBalanceReport.getPharmacyTransferByBillTypeBundle().getRows() != null) {
            for (var t : dailyStockBalanceReport.getPharmacyTransferByBillTypeBundle().getRows()) {
                Row r = sheet.createRow(rowNum++);
                r.createCell(0).setCellValue(t.getRowType());
                setCellNum(r, 1, t.getGrossTotal(), numStyle);
                setCellNum(r, 4, t.getNetTotal(), numStyle);
                setCellNum(r, 5, t.getValueOfStocksAtCostRate().doubleValue(), numStyle);
                setCellNum(r, 6, t.getValueOfStocksAtPurchaseRate().doubleValue(), numStyle);
                setCellNum(r, 7, t.getValueOfStocksAtRetailSaleRate().doubleValue(), numStyle);
            }
            var s = dailyStockBalanceReport.getPharmacyTransferByBillTypeBundle().getSummaryRow();
            CellStyle totalCyan = makeSolidStyle(workbook, cyan, numFmt, true, false);
            if (s != null) {
                rowNum = writeTotalRow(sheet, rowNum, "Total Transfers",
                        new double[]{s.getGrossTotal(), 0, 0, s.getNetTotal(),
                                     s.getValueOfStocksAtCostRate().doubleValue(),
                                     s.getValueOfStocksAtPurchaseRate().doubleValue(),
                                     s.getValueOfStocksAtRetailSaleRate().doubleValue()},
                        totalCyan);
            }
        }
        rowNum++; // blank row

        // ═════════════════════════════════════════════════════════════════════
        // ADJUSTMENTS  (red header, 8 columns)
        // ═════════════════════════════════════════════════════════════════════
        byte[] red = {(byte)0xDC,(byte)0x35,(byte)0x45};
        String[] adjustCols = {"Adjustment Type","Gross Value","","","Net Value",
                               "Stock Value (Cost)","Stock Value (Purchase)","Stock Value (Retail)"};
        rowNum = writeSectionHeader(sheet, workbook, rowNum, "Adjustment Transactions", adjustCols, red);

        if (dailyStockBalanceReport.getPharmacyAdjustmentsByBillTypeBundle() != null
                && dailyStockBalanceReport.getPharmacyAdjustmentsByBillTypeBundle().getRows() != null) {
            for (var a : dailyStockBalanceReport.getPharmacyAdjustmentsByBillTypeBundle().getRows()) {
                Row r = sheet.createRow(rowNum++);
                r.createCell(0).setCellValue(a.getRowType());
                setCellNum(r, 1, a.getGrossTotal(), numStyle);
                setCellNum(r, 4, a.getNetTotal(), numStyle);
                setCellNum(r, 5, a.getValueOfStocksAtCostRate().doubleValue(), numStyle);
                setCellNum(r, 6, a.getValueOfStocksAtPurchaseRate().doubleValue(), numStyle);
                setCellNum(r, 7, a.getValueOfStocksAtRetailSaleRate().doubleValue(), numStyle);
            }
            var s = dailyStockBalanceReport.getPharmacyAdjustmentsByBillTypeBundle().getSummaryRow();
            CellStyle totalRed = makeSolidStyle(workbook, red, numFmt, true, false);
            if (s != null) {
                rowNum = writeTotalRow(sheet, rowNum, "Total Adjustments",
                        new double[]{s.getGrossTotal(), 0, 0, s.getNetTotal(),
                                     s.getValueOfStocksAtCostRate().doubleValue(),
                                     s.getValueOfStocksAtPurchaseRate().doubleValue(),
                                     s.getValueOfStocksAtRetailSaleRate().doubleValue()},
                        totalRed);
            }
        }
        rowNum++; // blank row

        // ═════════════════════════════════════════════════════════════════════
        // CLOSING STOCK  (blue header, 3 value columns, mismatch highlighting)
        // ═════════════════════════════════════════════════════════════════════
        rowNum = writeSectionHeader(sheet, workbook, rowNum, "Closing Stock",
                new String[]{"Description","","","","","Cost Rate","Purchase Rate","Retail Rate"}, blue);
        Row closingRow = sheet.createRow(rowNum++);
        closingRow.createCell(0).setCellValue("Closing Stock Value");
        setCellNum(closingRow, 5, dailyStockBalanceReport.getClosingStockValueAtCostRate(),
                dailyStockBalanceReport.isClosingStockCostRateMismatch() ? mismatchStyle : numStyle);
        setCellNum(closingRow, 6, dailyStockBalanceReport.getClosingStockValueAtPurchaseRate(),
                dailyStockBalanceReport.isClosingStockPurchaseRateMismatch() ? mismatchStyle : numStyle);
        setCellNum(closingRow, 7, dailyStockBalanceReport.getClosingStockValue(),
                dailyStockBalanceReport.isClosingStockRetailRateMismatch() ? mismatchStyle : numStyle);

        // ── Auto-size all 8 columns ───────────────────────────────────────────
        for (int c = 0; c < 8; c++) {
            sheet.autoSizeColumn(c);
        }

        return workbook;
    }

    private int writeSectionHeader(Sheet sheet, XSSFWorkbook wb, int rowNum, String sectionTitle, String[] colHeaders, byte[] rgb) {
        CellStyle sectionStyle = makeSolidStyle(wb, rgb, (short) 0, true, true);
        Row sectionRow = sheet.createRow(rowNum++);
        Cell sectionCell = sectionRow.createCell(0);
        sectionCell.setCellValue(sectionTitle);
        sectionCell.setCellStyle(sectionStyle);
        sheet.addMergedRegion(new CellRangeAddress(rowNum - 1, rowNum - 1, 0, 7));

        // lighter shade for column-header row
        byte[] lightRgb = lighten(rgb);
        CellStyle colStyle = makeSolidStyle(wb, lightRgb, (short) 0, true, false);
        Row colRow = sheet.createRow(rowNum++);
        for (int i = 0; i < colHeaders.length; i++) {
            Cell c = colRow.createCell(i);
            c.setCellValue(colHeaders[i]);
            c.setCellStyle(colStyle);
        }
        return rowNum;
    }

    private int writeTotalRow(Sheet sheet, int rowNum, String label, double[] values, CellStyle style) {
        Row r = sheet.createRow(rowNum++);
        Cell labelCell = r.createCell(0);
        labelCell.setCellValue(label);
        labelCell.setCellStyle(style);
        for (int i = 0; i < values.length; i++) {
            Cell c = r.createCell(i + 1);
            c.setCellValue(values[i]);
            c.setCellStyle(style);
        }
        return rowNum;
    }

    private void setCellNum(Row row, int col, double value, CellStyle style) {
        Cell c = row.createCell(col);
        c.setCellValue(value);
        c.setCellStyle(style);
    }

    private XSSFCellStyle makeSolidStyle(XSSFWorkbook wb, byte[] rgb, short numFmt, boolean bold, boolean whiteText) {
        XSSFCellStyle style = wb.createCellStyle();
        style.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        style.setFillForegroundColor(new XSSFColor(rgb, null));
        if (numFmt != 0) {
            style.setDataFormat(numFmt);
        }
        style.setAlignment(HorizontalAlignment.LEFT);
        Font font = wb.createFont();
        font.setBold(bold);
        if (whiteText) {
            font.setColor(IndexedColors.WHITE.getIndex());
        }
        style.setFont(font);
        return style;
    }

    private byte[] lighten(byte[] rgb) {
        byte[] out = new byte[3];
        for (int i = 0; i < 3; i++) {
            int v = (rgb[i] & 0xFF);
            out[i] = (byte) Math.min(255, v + 80);
        }
        return out;
    }

    public String navigateToPrintPage() {
        if (((dailyStockBalanceReport == null) || (fromDate == null)) || (department == null)) {
            JsfUtil.addErrorMessage("Please generate the report first before printing");
            return null;
        }
        return "/pharmacy/reports/summary_reports/daily_stock_values_report_print?faces-redirect=true";
    }

    public void clearFilters() {
        fromDate = new Date();
        institution = null;
        site = null;
        department = null;
        dailyStockBalanceReport = null;
        JsfUtil.addSuccessMessage("Filters cleared successfully");
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = new Date();
        }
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

    public DailyStockBalanceReport getDailyStockBalanceReport() {
        if (dailyStockBalanceReport == null) {
            dailyStockBalanceReport = new DailyStockBalanceReport();
        }
        return dailyStockBalanceReport;
    }

    public void setDailyStockBalanceReport(DailyStockBalanceReport dailyStockBalanceReport) {
        this.dailyStockBalanceReport = dailyStockBalanceReport;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public InstitutionController getInstitutionController() {
        return institutionController;
    }

    public DepartmentController getDepartmentController() {
        return departmentController;
    }
}
