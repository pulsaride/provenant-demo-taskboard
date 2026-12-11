package com.divudi.core.data.reports;

import com.divudi.bean.channel.ChannelReportController;
import com.divudi.bean.channel.ChannelReportController.PaymentMethodFlags;
import com.divudi.bean.channel.ChannelReportTemplateController.OnlineBookingDetialRow;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.dto.channel.ChannelAbsentPatientsDTO;
import com.divudi.adapters.out.legacy.core.data.dto.channel.ChannelUserSummeryDTO;
import com.divudi.core.entity.Bill;
import com.itextpdf.io.font.constants.StandardFonts;
import com.itextpdf.kernel.colors.ColorConstants;
import com.itextpdf.kernel.colors.DeviceRgb;
import com.itextpdf.kernel.font.PdfFontFactory;
import com.itextpdf.kernel.geom.PageSize;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.kernel.pdf.canvas.draw.SolidLine;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.borders.Border;
import com.itextpdf.layout.element.Cell;
import com.itextpdf.layout.element.LineSeparator;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.properties.TextAlignment;
import com.itextpdf.layout.properties.UnitValue;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.VerticalAlignment;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.ss.util.WorkbookUtil;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

// TODO(initializer_block_not_emitted: com.divudi.core.data.reports.Report.ChannelBillSearch)
// TODO(initializer_block_not_emitted: com.divudi.core.data.reports.Report.ChannelIncomeReport)
// TODO(initializer_block_not_emitted: com.divudi.core.data.reports.Report.ChannelPatientAbsentReport)
// TODO(initializer_block_not_emitted: com.divudi.core.data.reports.Report.ChannelUserWiseSummeryReport)
// TODO(initializer_block_not_emitted: com.divudi.core.data.reports.Report.OnlineBookingCountReport)
// TODO(initializer_block_not_emitted: com.divudi.core.data.reports.Report.OpdBillSearch)
public class Report<T> {

    public Report() {
        this.footers = new HashMap<>();
    }

    public Report(LinkedHashMap<String, ReportColumn<T>> columns) {
        this.columns = columns;
        this.footers = new HashMap<>();
    }

    public Report(LinkedHashMap<String, ReportColumn<T>> columns, String reportName, String fileName, String institutionName, Map<String, Object> searchCriteria, List<T> data, String reportGeneratedBy) {
        this.columns = columns;
        this.reportName = reportName;
        this.fileName = fileName;
        this.institutionName = institutionName;
        this.searchCriteria = searchCriteria;
        this.data = data;
        this.reportGeneratedBy = reportGeneratedBy;
        this.footers = new HashMap<>();
    }

    public Report(Map<String, Object> searchCriteria, String reportGeneratedBy, String institutionName) {
        this();
        this.searchCriteria = searchCriteria;
        this.reportGeneratedBy = reportGeneratedBy;
        this.institutionName = institutionName;
    }

    private LinkedHashMap<String, ReportColumn<T>> columns;

    private HashMap<String, Object> footers;

    private List<T> data;

    private boolean serialNoColumnAtStart = false;

    private String reportName;

    private String fileName;

    private String institutionName;

    private String reportGeneratedBy;

    private Map<String, Object> searchCriteria;

    private int fontSize = 8;

    private String boldFont = StandardFonts.HELVETICA_BOLD;

    private static final Logger logger = LoggerFactory.getLogger(Report.class);
    // TODO(methods_dropped_legacy_signature: createPdfAsStream, createExcelAsStream)

    public LinkedHashMap<String, ReportColumn<T>> getColumns() {
        return columns;
    }

    public void setColumns(LinkedHashMap<String, ReportColumn<T>> columns) {
        this.columns = columns;
    }

    public HashMap<String, Object> getFooters() {
        return footers;
    }

    public void setFooters(HashMap<String, Object> footers) {
        this.footers = footers;
    }

    public Map<String, Object> getSearchCriteria() {
        return searchCriteria;
    }

    public void setSearchCriteria(Map<String, Object> sh) {
        this.searchCriteria = sh;
    }

    public List<T> getData() {
        return data;
    }

    public void setData(List<T> data) {
        this.data = data;
    }

    public String getReportName() {
        return reportName;
    }

    public void setReportName(String reportName) {
        this.reportName = reportName;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public String getInstitutionName() {
        return institutionName;
    }

    public void setInstitutionName(String institutionName) {
        this.institutionName = institutionName;
    }

    public String getReportGeneratedBy() {
        return reportGeneratedBy;
    }

    public void setReportGeneratedBy(String reportGeneratedBy) {
        this.reportGeneratedBy = reportGeneratedBy;
    }

    public boolean isSerialNoColumnAtStart() {
        return serialNoColumnAtStart;
    }

    public void setSerialNoColumnAtStart(boolean serialNoColumnAtStart) {
        this.serialNoColumnAtStart = serialNoColumnAtStart;
    }

    public void setColumnFooter(Object data, String columnKey) {
        if (columns.containsKey(columnKey)) {
            footers.put(columnKey, data);
        }
    }

    public int getFontSize() {
        return fontSize;
    }

    public void setFontSize(int fontSize) {
        this.fontSize = fontSize;
    }

    public String getBoldFont() {
        return boldFont;
    }

    public void setBoldFont(String boldFont) {
        this.boldFont = boldFont;
    }

    // createPdfAsStream() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // createExcelAsStream() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public byte[] createPdfBytes() throws IOException {
        if (columns == null || columns.isEmpty() || data == null) {
            return new byte[0];
        }

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        PdfWriter writer = new PdfWriter(outputStream);
        PdfDocument pdf = new PdfDocument(writer);
        Document document = new Document(pdf, PageSize.A4.rotate());
        document.setMargins(20, 20, 20, 20);

        addInstitutionPdf(document);
        addReportTitlePdf(document);
        createInfoTablePdfExport(document);

        SolidLine headerLine = new SolidLine(1.5f);
        LineSeparator headerSeparator = new LineSeparator(headerLine);
        headerSeparator.setStrokeColor(ColorConstants.BLACK);
        document.add(headerSeparator);
        document.add(new Paragraph("").setMarginBottom(5));

        Table table = buildTable();
        document.add(table);

        addReportFooter(document);

        document.close();
        return outputStream.toByteArray();
    }

    // TODO(body: retention_unresolved_qualified_name)
    public byte[] createExcelBytes() throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createExcelBytes — see lower::lir's module docs");
    }

    private void addReportTitlePdf(Document document) {
        if (reportName != null && !reportName.isBlank()) {
            Paragraph title = new Paragraph(reportName)
                    .setFontSize(14)
                    .setBold()
                    .setTextAlignment(TextAlignment.CENTER);
            document.add(title);
            document.add(new Paragraph(" "));
        }
    }

    private void addInstitutionPdf(Document document) {
        if (institutionName != null && !institutionName.isBlank()) {
            Paragraph title = new Paragraph(institutionName)
                    .setFontSize(16)
                    .setBold()
                    .setTextAlignment(TextAlignment.CENTER);
            document.add(title);
            document.add(new Paragraph(" "));
        }
    }

    public void createInfoTablePdfExport(Document document) throws IOException {
        if (searchCriteria == null || searchCriteria.isEmpty()) {
            return;
        }
        float[] colWidths = {1.5f, 2f, 0.1f, 1.5f, 2f, 0.1f, 1.5f, 2f, 0.1f, 1.5f, 2f};
        Table infoTable = new Table(colWidths).useAllAvailableWidth().setFixedLayout();
        infoTable.setMarginBottom(10);

        int pairsInRow = 0;  

        for (Map.Entry<String, Object> entry : searchCriteria.entrySet()) {

            Cell labelCell = new Cell().add(new Paragraph(entry.getKey()).setFont(PdfFontFactory.createFont(boldFont)).setFontSize(8).setTextAlignment(TextAlignment.LEFT));
            infoTable.addCell(labelCell);

            String valueText = "";
            Object value = entry.getValue();

            if (value != null) {
                if (value instanceof Date) {
                    valueText = new SimpleDateFormat("dd MMM yyyy hh:mm a").format(value);
                } else {
                    valueText = value.toString();
                }   
            }

            Cell valueCell = new Cell().add(new Paragraph(valueText).setTextAlignment(TextAlignment.LEFT).setFontSize(8));
            infoTable.addCell(valueCell);

            pairsInRow++;

            if (pairsInRow < 4) {
                Cell spacer = new Cell().add(new Paragraph(" "));
                infoTable.addCell(spacer);
            }

            if (pairsInRow == 4) {
                pairsInRow = 0;
            }
        }

        if (pairsInRow > 0) {
            int remainingPairs = 4 - pairsInRow;

            for (int i = 0; i < remainingPairs; i++) {
                Cell emptyLabel = new Cell().add(new Paragraph(" "));
                infoTable.addCell(emptyLabel);

                Cell emptyValue = new Cell().add(new Paragraph(" "));
                infoTable.addCell(emptyValue);

                if (i < remainingPairs - 1) {
                    Cell spacer = new Cell().add(new Paragraph(" "));
                    infoTable.addCell(spacer);
                }
            }
        }
        document.add(infoTable);
        return ;
    }

    public Table buildTable() throws IOException {
        float[] widths; 
        if (serialNoColumnAtStart) {
            widths = new float[columns.size() + 1];
        } else {
            widths = new float[columns.size()];
        }
        int i = 0;
        
        if (serialNoColumnAtStart) {
            widths[i++] = 2f;
        }

        for (ReportColumn<T> col : columns.values()) {
            widths[i++] = col.getColumnWidth() != null ? col.getColumnWidth() : 1f;
        }
        Table table = new Table(UnitValue.createPercentArray(widths));
        table.setWidth(UnitValue.createPercentValue(100));
        addHeaderRow(table);
        addDataRows(table);
        addFooterRow(table);
        return table;
    }

    public void addHeaderRow(Table table) throws IOException {
        if (serialNoColumnAtStart) {
            Cell cell = new Cell().add(new Paragraph("No").setFont(PdfFontFactory.createFont(boldFont)));
            cell.setFontSize(8).setTextAlignment(TextAlignment.CENTER).setBackgroundColor(new DeviceRgb(192, 192, 192));
            table.addCell(cell);
        }
        for (ReportColumn<T> column : columns.values()) {
            Cell cell = new Cell().add(new Paragraph(column.getHeader() != null ? column.getHeader() : "").setFont(PdfFontFactory.createFont(boldFont)));
            cell.setFontSize(8).setTextAlignment(TextAlignment.CENTER).setBackgroundColor(new DeviceRgb(192, 192, 192));
            table.addCell(cell);
        }
    }

    public void addDataRows(Table table) throws IOException {
        int serial = 1;
        for (T row : data) {
            if (serialNoColumnAtStart) {
                Cell cell = new Cell().add(new Paragraph(String.valueOf(serial++))).setTextAlignment(TextAlignment.CENTER).setFontSize(fontSize);
                table.addCell(cell);
            }
            for (ReportColumn<T> column : columns.values()) {
                Object cellValue = column.extractData(row);
                String text = cellValue != null ? String.format(column.getFormat(), cellValue) : "";
                Cell cell = new Cell().add(new Paragraph(text)).setTextAlignment(column.getTextAlignment()).setFontSize(fontSize);
                cell.setKeepTogether(true);
                table.addCell(cell);
            }
        }
    }

    public void addFooterRow(Table table) throws IOException {
        int i = 0;
        int span;

        List<String> cols = new ArrayList<>(columns.keySet());

        if (footers == null || footers.isEmpty()) {
            return;
        }

        while (i < cols.size()) {
            String column = cols.get(i);
            if (footers.containsKey(column)) {
                Object footerValue = footers.get(column);

                if (footerValue != null) {
                    String text = String.format(columns.get(column).getFormat(), footerValue);

                    Cell cell = new Cell()
                            .add(new Paragraph(text).setFont(PdfFontFactory.createFont(boldFont)))
                            .setTextAlignment(columns.get(column).getTextAlignment())
                            .setFontSize(fontSize)
                            .setBackgroundColor(new DeviceRgb(192, 192, 192));

                    table.addCell(cell);
                    i++;
                } 
            } else {
                if (serialNoColumnAtStart) {
                    span = 1;
                } else {
                    span = 0;
                }

                while (i < cols.size() && !footers.containsKey(cols.get(i))) {
                    span++;
                    i++;
                }

                Cell mergedCell = new Cell(1, span)
                        .add(new Paragraph(""))
                        .setBackgroundColor(new DeviceRgb(192, 192, 192));

                table.addCell(mergedCell);
            }
        }
    }

    public void addReportFooter(Document document) {
        String userName = "";
        if (reportGeneratedBy != null && !reportGeneratedBy.trim().isEmpty()) {
            userName = reportGeneratedBy;
        }
        String printedTime = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date());

        document.add(new Paragraph("").setMarginTop(15));

        SolidLine footerLine = new SolidLine(0.5f);
        LineSeparator footerSeparator = new LineSeparator(footerLine);
        footerSeparator.setStrokeColor(ColorConstants.GRAY);
        document.add(footerSeparator);

        float[] columnWidths = {1, 1};
        Table footerTable = new Table(columnWidths).useAllAvailableWidth();
        footerTable.setBorder(Border.NO_BORDER);

        Cell userCell = new Cell()
                .add(new Paragraph("Printed by: " + userName).setFontSize(9).setTextAlignment(TextAlignment.LEFT))
                .setBorder(Border.NO_BORDER);
        footerTable.addCell(userCell);

        Cell timeCell = new Cell()
                .add(new Paragraph("Printed on: " + printedTime).setFontSize(9).setTextAlignment(TextAlignment.RIGHT))
                .setBorder(Border.NO_BORDER);
        footerTable.addCell(timeCell);

        footerTable.setMarginTop(5);
        document.add(footerTable);
    }

    // TODO(body: retention_unresolved_qualified_name)
    public int addMetaDataToExcelSheet(XSSFWorkbook wb, XSSFSheet sheet, int rowIndex, Map<String, Object> filters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addMetaDataToExcelSheet — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    public int addDataRowToExcelSheet(XSSFWorkbook wb, XSSFSheet sheet, int rowIndex) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addDataRowToExcelSheet — see lower::lir's module docs");
    }

    public void addReportFooterExcel(XSSFWorkbook wb, XSSFSheet sheet, int rowIndex) {
        CellStyle leftSmallStyle = wb.createCellStyle();
        leftSmallStyle.setAlignment(HorizontalAlignment.LEFT);
        leftSmallStyle.setVerticalAlignment(VerticalAlignment.CENTER);
        org.apache.poi.ss.usermodel.Font smallFont = wb.createFont();
        smallFont.setFontHeightInPoints((short) (9));
        leftSmallStyle.setFont(smallFont);
        String printedTime = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date());
        Row footerRow = sheet.createRow(rowIndex);
        org.apache.poi.ss.usermodel.Cell printedByCell = footerRow.createCell(0);
        printedByCell.setCellValue("Printed by: " + reportGeneratedBy);
        printedByCell.setCellStyle(leftSmallStyle);
        sheet.addMergedRegion(new CellRangeAddress(rowIndex, rowIndex, 0, 3));
        org.apache.poi.ss.usermodel.Cell printedOnCell = footerRow.createCell(4);
        printedOnCell.setCellValue("Printed on: " + printedTime);
        printedOnCell.setCellStyle(leftSmallStyle);
        sheet.addMergedRegion(new CellRangeAddress(rowIndex, rowIndex, 4, 6));
    }

    // TODO(nested_supertype_dropped: Report)
    public static class OnlineBookingCountReport {

        // TODO(body: nested_type_body_not_emitted)
        public OnlineBookingCountReport(String fileName, String institutionName, Map<String, Object> searchCriteria, List<OnlineBookingDetialRow> data, String reportGeneratedBy) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("not implemented");
        }
        // TODO(field_final_not_written: rpCols: static_initializer_block)
        private static LinkedHashMap<String, ReportColumn<OnlineBookingDetialRow>> rpCols;

        // TODO(annotation: Override)
        // TODO(body: retained_name_unbound)
        public void addFooterRow(Table table) throws IOException {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addFooterRow — see lower::lir's module docs");
        }
    }

    // TODO(nested_supertype_dropped: Report)
    public static class ChannelPatientAbsentReport {

        // TODO(body: nested_type_body_not_emitted)
        public ChannelPatientAbsentReport(String fileName, String institutionName, Map<String, Object> searchCriteria, List<ChannelAbsentPatientsDTO> data, String reportGeneratedBy) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("not implemented");
        }
        // TODO(field_final_not_written: rpCols: static_initializer_block)
        private static LinkedHashMap<String, ReportColumn<ChannelAbsentPatientsDTO>> rpCols;
    }

    // TODO(nested_supertype_dropped: Report)
    public static class ChannelBillSearch {

        // TODO(body: nested_type_body_not_emitted)
        public ChannelBillSearch(String fileName, String institutionName, Map<String, Object> searchCriteria, List<Bill> data, String reportGeneratedBy) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("not implemented");
        }
        // TODO(field_final_not_written: rpCols: static_initializer_block)
        private static LinkedHashMap<String, ReportColumn<Bill>> rpCols;
    }

    // TODO(nested_supertype_dropped: Report)
    public static class OpdBillSearch {

        // TODO(body: nested_type_body_not_emitted)
        public OpdBillSearch(String fileName, String institutionName, Map<String, Object> searchCriteria, List<Bill> data, String reportGeneratedBy) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("not implemented");
        }
        // TODO(field_final_not_written: rpCols: static_initializer_block)
        private static LinkedHashMap<String, ReportColumn<Bill>> rpCols;
    }

    // TODO(nested_supertype_dropped: Report)
    public static class ChannelIncomeReport {

        // TODO(body: retained_name_unbound)
        public ChannelIncomeReport(String fileName, String institutionName, Map<String, Object> searchCriteria, List<ReportTemplateRow> data, boolean addNetTotalColumns, ChannelReportController.PaymentMethodFlags f, String reportGeneratedBy) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("not implemented");
        }
        // TODO(field_final_not_written: rpCols: static_initializer_block)
        private static LinkedHashMap<String, ReportColumn<ReportTemplateRow>> rpCols;

        // TODO(body: retained_name_unbound)
        public void setPaymentMethodColumns(ChannelReportController.PaymentMethodFlags f) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPaymentMethodColumns — see lower::lir's module docs");
        }
    }

    // TODO(nested_supertype_dropped: Report)
    public static class ChannelUserWiseSummeryReport {

        // TODO(body: nested_type_body_not_emitted)
        public ChannelUserWiseSummeryReport(String fileName, String institutionName, Map<String, Object> searchCriteria, List<ChannelUserSummeryDTO> data, String reportGeneratedBy) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("not implemented");
        }
        // TODO(field_final_not_written: rpCols: static_initializer_block)
        private static LinkedHashMap<String, ReportColumn<ChannelUserSummeryDTO>> rpCols;

        // TODO(annotation: Override)
        // TODO(body: retention_unresolved_qualified_name)
        public int addDataRowToExcelSheet(XSSFWorkbook wb, XSSFSheet sheet, int rowIndex) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addDataRowToExcelSheet — see lower::lir's module docs");
        }

        // TODO(annotation: Override)
        // TODO(body: retained_name_unbound)
        public void addDataRows(Table table) throws IOException {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addDataRows — see lower::lir's module docs");
        }
    }
}
