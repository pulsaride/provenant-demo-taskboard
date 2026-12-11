package com.divudi.adapters.out.legacy.bean.inward;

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
import jakarta.servlet.http.HttpServletResponse;
import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

public class TabularReportExporter {

    public TabularReportExporter(String institutionName, String title, String printedBy, String datePattern) {
        this.institutionName = institutionName;
        this.title = title;
        this.printedBy = printedBy;
        this.datePattern = datePattern;
    }

    private final String institutionName;

    private final String title;

    private final String printedBy;

    private final String datePattern;

    private final List<String[]> filters = new ArrayList<>();

    private final List<String> headers = new ArrayList<>();

    private final List<Float> widths = new ArrayList<>();

    private final List<Align> aligns = new ArrayList<>();

    private final List<Object[]> rows = new ArrayList<>();

    private final List<String> notes = new ArrayList<>();

    private String totalLabel = "Total";

    private Double[] totals;

    public TabularReportExporter filter(String label, String value) {
        filters.add(new String[]{label, value});
        return this;
    }

    public TabularReportExporter column(String header, float width, Align align) {
        headers.add(header);
        widths.add(width);
        aligns.add(align);
        return this;
    }

    public TabularReportExporter row(Object... values) {
        rows.add(values);
        return this;
    }

    public TabularReportExporter totals(String label, Double... values) {
        this.totalLabel = label;
        this.totals = values;
        return this;
    }

    public TabularReportExporter note(String note) {
        notes.add(note);
        return this;
    }

    private String format(Object value, SimpleDateFormat df) {
        if (value == null) {
            return "";
        }
        if (value instanceof Date) {
            return df.format((Date) value);
        }
        if (value instanceof Number) {
            return String.format("%,.2f", ((Number) value).doubleValue());
        }
        return value.toString();
    }

    private String printedLine() {
        return "Printed By: " + (printedBy == null ? "-" : printedBy)
                + "   at " + new SimpleDateFormat("dd MMM yyyy HH:mm").format(new Date());
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void writeExcel(String fileNameBase) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for writeExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void writePdf(String fileNameBase) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for writePdf — see lower::lir's module docs");
    }

    private int pdfAlign(Align align) {
        if (align == Align.RIGHT) {
            return Element.ALIGN_RIGHT;
        }
        if (align == Align.CENTER) {
            return Element.ALIGN_CENTER;
        }
        return Element.ALIGN_LEFT;
    }

    private void addCell(PdfPTable table, String text, Font font, int alignment, Color bg) {
        PdfPCell cell = new PdfPCell(new Phrase(text == null ? "" : text, font));
        cell.setHorizontalAlignment(alignment);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setPadding(3f);
        if (bg != null) {
            cell.setBackgroundColor(bg);
        }
        table.addCell(cell);
    }

    private int mergedRow(XSSFSheet sheet, int r, String value, CellStyle style, int colCount) {
        Row row = sheet.createRow(r);
        Cell cell = row.createCell(0);
        cell.setCellValue(value == null ? "" : value);
        cell.setCellStyle(style);
        if (colCount > 1) {
            sheet.addMergedRegion(new CellRangeAddress(r, r, 0, colCount - 1));
        }
        return r + 1;
    }

    private void setBorders(CellStyle style) {
        style.setBorderTop(BorderStyle.THIN);
        style.setBorderBottom(BorderStyle.THIN);
        style.setBorderLeft(BorderStyle.THIN);
        style.setBorderRight(BorderStyle.THIN);
    }

    public enum Align {
        LEFT,
        RIGHT,
        CENTER,
        ;
    }
}
