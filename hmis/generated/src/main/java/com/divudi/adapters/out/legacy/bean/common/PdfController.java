package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.RequestScope;
import com.itextpdf.kernel.pdf.*;
import java.util.*;

import com.divudi.bean.channel.ChannelReportController;
import com.divudi.adapters.out.legacy.bean.hr.StaffImageController;
import com.divudi.adapters.out.legacy.bean.lab.CommonReportItemController;
import com.divudi.adapters.out.legacy.bean.lab.PatientInvestigationController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.InvestigationItemType;
import com.divudi.domain.core.data.InvestigationItemValueType;
import com.divudi.domain.core.data.ReportItemType;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.channel.SessionInstance;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import com.divudi.core.entity.lab.InvestigationItem;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.core.entity.lab.PatientReportItemValue;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.itextpdf.html2pdf.HtmlConverter;
import com.itextpdf.io.font.constants.StandardFonts;
import com.itextpdf.kernel.colors.Color;
import com.itextpdf.kernel.colors.ColorConstants;
import com.itextpdf.kernel.colors.DeviceGray;
import com.itextpdf.kernel.colors.DeviceRgb;
import com.itextpdf.kernel.font.PdfFont;
import com.itextpdf.kernel.font.PdfFontFactory;
import com.itextpdf.kernel.pdf.canvas.draw.SolidLine;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.Style;
import com.itextpdf.layout.borders.Border;
import com.itextpdf.layout.borders.SolidBorder;
import com.itextpdf.layout.element.Cell;
import com.itextpdf.layout.element.Div;
import com.itextpdf.layout.element.LineSeparator;
import com.itextpdf.layout.element.Paragraph;
import com.itextpdf.layout.element.Table;
import com.itextpdf.layout.properties.TextAlignment;
import com.itextpdf.layout.properties.UnitValue;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SearchController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@RequestScope
public class PdfController {

    public PdfController() {
    }

    @Inject
    StaffImageController staffImageController;

    @Inject
    CommonReportItemController commonReportItemController;

    @Inject
    PatientInvestigationController patientInvestigationController;

    @Inject
    SearchController searchController;

    @Inject
    SessionController sessionController;

    @Inject
    WebUserController webUserController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;
    // TODO(methods_dropped_legacy_signature: createPdfForBundle, createA3PdfForBundle, createPdfForBundle, createPdfForBundle, createPdfForPatientReport, createPdfForDtoBundle, createPdfForDtoBundle, createPdfForReportTemplateRows, createPdfForShiftEndSummary, createPdfForChannelIncomeDailySummaryReport, createPdfForChannelCardIncomeReport)

    public byte[] createFinalBillSnapshotPdf(Bill bill, List<Map.Entry<String, Double>> categoryTotals, List<Bill> paymentBills) throws IOException {
        String html = buildFinalBillSnapshotHtml(bill, categoryTotals, paymentBills);
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        com.itextpdf.html2pdf.ConverterProperties converterProperties = new com.itextpdf.html2pdf.ConverterProperties();
        converterProperties.setFontProvider(buildFinalBillSnapshotFontProvider());
        HtmlConverter.convertToPdf(html, outputStream, converterProperties);
        return outputStream.toByteArray();
    }

    private com.itextpdf.layout.font.FontProvider buildFinalBillSnapshotFontProvider() {
        com.itextpdf.layout.font.FontProvider fontProvider = new com.itextpdf.layout.font.FontProvider();
        fontProvider.addStandardPdfFonts();
        fontProvider.addSystemFonts();
        return fontProvider;
    }

    // TODO(body: retention_calls_stubbed_member:appendFinalBillSnapshotCategoryTotals)
    private String buildFinalBillSnapshotHtml(Bill bill, List<Map.Entry<String, Double>> categoryTotals, List<Bill> paymentBills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildFinalBillSnapshotHtml — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void appendFinalBillSnapshotLetterhead(StringBuilder sb, Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for appendFinalBillSnapshotLetterhead — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void appendFinalBillSnapshotIdentity(StringBuilder sb, Bill bill, SimpleDateFormat dtf) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for appendFinalBillSnapshotIdentity — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void appendFinalBillSnapshotPatientInfo(StringBuilder sb, Bill bill, SimpleDateFormat dtf) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for appendFinalBillSnapshotPatientInfo — see lower::lir's module docs");
    }

    private void appendFinalBillSnapshotFinancialSummary(StringBuilder sb, Bill bill, DecimalFormat df) {
        double grantTotal = bill != null ? bill.getGrantTotal() : 0.0;
        double discount = bill != null ? bill.getDiscount() : 0.0;
        double claimableTotal = bill != null ? bill.getClaimableTotal() : 0.0;
        double netTotal = bill != null ? bill.getNetTotal() : 0.0;
        double paidAmount = bill != null ? bill.getPaidAmount() : 0.0;
        double due = netTotal - paidAmount;

        sb.append("<div class='section'><h3>Financial Summary</h3><table>");
        sb.append("<tr><td>Gross Total</td><td class='txt-right'>").append(df.format(grantTotal)).append("</td></tr>");
        sb.append("<tr><td>Discount</td><td class='txt-right'>").append(df.format(discount)).append("</td></tr>");
        if (bill != null && discount != 0.0 && bill.getDiscountCommentText() != null && !bill.getDiscountCommentText().isEmpty()) {
            sb.append("<tr><td colspan='2'>Discount Comment: ").append(escapeHtml(bill.getDiscountCommentText())).append("</td></tr>");
        }
        sb.append("<tr><td>Claimable Total</td><td class='txt-right'>").append(df.format(claimableTotal)).append("</td></tr>");
        sb.append("<tr><td><b>Net Total</b></td><td class='txt-right'><b>").append(df.format(netTotal)).append("</b></td></tr>");
        sb.append("<tr><td>Paid Amount</td><td class='txt-right'>").append(df.format(paidAmount)).append("</td></tr>");
        sb.append("<tr><td><b>Due</b></td><td class='txt-right'><b>").append(df.format(due)).append("</b></td></tr>");
        sb.append("</table></div>");
    }

    // TODO(body: retention_unresolved_type_name)
    private void appendFinalBillSnapshotCategoryTotals(StringBuilder sb, List<Map.Entry<String, Double>> categoryTotals, DecimalFormat df) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for appendFinalBillSnapshotCategoryTotals — see lower::lir's module docs");
    }

    private void appendFinalBillSnapshotPayments(StringBuilder sb, List<Bill> paymentBills, DecimalFormat df, SimpleDateFormat dtf) {
        sb.append("<div class='section'><h3>Payments / Deposits / Refunds</h3><table>");
        sb.append("<tr><th>Date</th><th>Type</th><th>Amount</th></tr>");
        if (paymentBills != null) {
            for (Bill paymentBill : paymentBills) {
                if (paymentBill == null) {
                    continue;
                }
                String date = paymentBill.getCreatedAt() != null ? dtf.format(paymentBill.getCreatedAt()) : "N/A";
                String type = paymentBill.getBillTypeAtomic() != null ? String.valueOf(paymentBill.getBillTypeAtomic()) : "N/A";
                sb.append("<tr><td>").append(escapeHtml(date)).append("</td><td>").append(escapeHtml(type))
                        .append("</td><td class='txt-right'>").append(df.format(paymentBill.getNetTotal())).append("</td></tr>");
            }
        }
        sb.append("</table></div>");
    }

    private void appendFinalBillSnapshotProfessionalFees(StringBuilder sb, Bill bill, DecimalFormat df) {
        if (bill == null || bill.getBillItems() == null) {
            return;
        }

        StringBuilder rows = new StringBuilder();
        for (BillItem billItem : bill.getBillItems()) {
            if (billItem == null || billItem.getInwardChargeType() != InwardChargeType.ProfessionalCharge) {
                continue;
            }
            if (billItem.getProFees() != null) {
                for (BillFee billFee : billItem.getProFees()) {
                    if (billFee == null) {
                        continue;
                    }
                    String doctorName = "N/A";
                    Staff staff = billFee.getStaff();
                    if (staff != null && staff.getPerson() != null && staff.getPerson().getNameWithTitle() != null) {
                        doctorName = staff.getPerson().getNameWithTitle();
                    }
                    double feeAdjusted = billFee.getFeeAdjusted();
                    String amountDisplay = feeAdjusted == 0.0 ? "Free of Charge" : df.format(feeAdjusted);
                    rows.append("<tr><td>").append(escapeHtml(doctorName)).append("</td><td class='txt-right'>")
                            .append(escapeHtml(amountDisplay)).append("</td></tr>");
                }
            }
            double unattributed = billItem.getUnattributedProfessionalFeeValue();
            if (unattributed != 0.0) {
                rows.append("<tr><td>Other Professional Charges</td><td class='txt-right'>")
                        .append(df.format(unattributed)).append("</td></tr>");
            }
            double itemNetValue = billItem.getNetValue();
            if (itemNetValue != 0.0) {
                rows.append("<tr><td><b>Total</b></td><td class='txt-right'><b>")
                        .append(df.format(itemNetValue)).append("</b></td></tr>");
            }
        }

        if (rows.length() == 0) {
            return;
        }

        sb.append("<div class='section'><h3>Professional Fee Breakdown</h3><table>");
        sb.append("<tr><th>Doctor</th><th>Amount</th></tr>");
        sb.append(rows);
        sb.append("</table></div>");
    }

    // TODO(body: retention_unresolved_type_name)
    private void appendFinalBillSnapshotCreditCompanyLetter(StringBuilder sb, Bill bill, DecimalFormat df) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for appendFinalBillSnapshotCreditCompanyLetter — see lower::lir's module docs");
    }

    private void addIfNotBlank(List<String> parts, String value) {
        if (value != null && !value.trim().isEmpty()) {
            parts.add(value.trim());
        }
    }

    private String escapeHtml(String s) {
        if (s == null) {
            return "";
        }
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;");
    }

    // createPdfForBundle() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // createA3PdfForBundle() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // createPdfForBundle() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // createPdfForBundle() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // createPdfForPatientReport() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private String getValueForReportItemType(ReportItemType reportItemType, PatientReport report) {
        switch (reportItemType) {
            case PatientName:
                return report.getPatientInvestigation().getPatient().getPerson().getNameWithTitle();
            case Phn:
                return report.getPatientInvestigation().getPatient().getPhn();
            case Phone:
                return report.getPatientInvestigation().getPatient().getPerson().getPhone();
            case PatientAge:
                return report.getPatientInvestigation().getPatient().getPerson().getAgeAsShortString();
            case PatientSex:
                return report.getPatientInvestigation().getPatient().getPerson().getSex() != null
                        ? report.getPatientInvestigation().getPatient().getPerson().getSex().toString()
                        : "";
            case InvestigationName:
                return report.getPatientInvestigation().getInvestigation().getName();
            case Speciman:
                return report.getPatientInvestigation().getInvestigation().getSample() != null
                        ? report.getPatientInvestigation().getInvestigation().getSample().getName()
                        : "";
            case SampledTime:
                if (report.getPatientInvestigation().getSampledAt() != null) {
                    return new java.text.SimpleDateFormat("hh:mm a").format(report.getPatientInvestigation().getSampledAt());
                } else {
                    return "";
                }
            case BilledDate:
                if (report.getPatientInvestigation().getBillItem().getBill().getCreatedAt() != null) {
                    return new java.text.SimpleDateFormat("dd/MM/yyyy").format(report.getPatientInvestigation().getBillItem().getBill().getCreatedAt());
                } else {
                    return "";
                }
            case BilledTime:
                if (report.getPatientInvestigation().getBillItem().getBill().getCreatedAt() != null) {
                    return new java.text.SimpleDateFormat("hh:mm a").format(report.getPatientInvestigation().getBillItem().getBill().getCreatedAt());
                } else {
                    return "";
                }
            case BillNo:
                return report.getPatientInvestigation().getBillItem().getBill().getDeptId();
            case ReportedDate:
                if (report.getCreatedAt() != null) {
                    return new java.text.SimpleDateFormat("dd/MM/yyyy").format(report.getCreatedAt());
                } else {
                    return "";
                }
            case ReportedTime:
                if (report.getCreatedAt() != null) {
                    return new java.text.SimpleDateFormat("hh:mm a").format(report.getCreatedAt());
                } else {
                    return "";
                }
            case ReferringDoctor:
                if (report.getPatientInvestigation().getBillItem().getBill().getReferredBy() != null) {
                    return report.getPatientInvestigation().getBillItem().getBill().getReferredBy().getPerson().getNameWithTitle();
                } else {
                    return "";
                }
            // Add cases for other ReportItemTypes as needed
            default:
                return "";
        }
    }

    private Color parseColor(String colorStr) {
        if ((colorStr == null) || colorStr.isEmpty()) {
            return ColorConstants.BLACK;
        }
        colorStr = colorStr.trim();
        if (colorStr.startsWith("#")) {
            int r = Integer.parseInt(colorStr.substring(1, 3), 16);
            int g = Integer.parseInt(colorStr.substring(3, 5), 16);
            int b = Integer.parseInt(colorStr.substring(5, 7), 16);
            return new DeviceRgb(r, g, b);
        } else {
            if (colorStr.startsWith("rgb")) {
                Pattern pattern = Pattern.compile("rgb\\s*\\(\\s*(\\d+),\\s*(\\d+),\\s*(\\d+)\\s*\\)");
                Matcher matcher = pattern.matcher(colorStr);
                if (matcher.matches()) {
                    int r = Integer.parseInt(matcher.group(1));
                    int g = Integer.parseInt(matcher.group(2));
                    int b = Integer.parseInt(matcher.group(3));
                    return new DeviceRgb(r, g, b);
                }
            }
        }
        return ColorConstants.BLACK;
    }

    private boolean containsHtml(String value) {
        return (value != null) && value.matches(".*\\<[^>]+>.*");
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<String, String> parseCssStyle(String cssStyle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for parseCssStyle — see lower::lir's module docs");
    }

    private float parseFloat(String value, float defaultValue, float relativeTo) {
        if (value == null || value.isEmpty()) {
            return defaultValue;
        }
        try {
            value = value.replaceAll("!important", "").trim();
            if (value.endsWith("%")) {
                value = value.replace("%", "").trim();
                float percentage = Float.parseFloat(value);
                return (percentage / 100f) * relativeTo;
            } else if (value.endsWith("pt")) {
                value = value.replace("pt", "").trim();
                return Float.parseFloat(value);
            } else {
                // Remove any non-numeric characters
                value = value.replaceAll("[^0-9.\\-]", "").trim();
                return Float.parseFloat(value);
            }
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }

    private String getValueBasedOnItemType(PatientReportItemValue prv) {
        InvestigationItem item = prv.getInvestigationItem();
        InvestigationItemType ixItemType = item.getIxItemType();
        InvestigationItemValueType ixItemValueType = item.getIxItemValueType();
        if ((ixItemType == InvestigationItemType.Value) && (ixItemValueType == InvestigationItemValueType.Memo)) {
            return prv.getLobValue();
        } else {
            if (ixItemType == InvestigationItemType.Template) {
                return prv.getLobValue();
            } else {
                if ((ixItemType == InvestigationItemType.Value) && (ixItemValueType == InvestigationItemValueType.Varchar)) {
                    return prv.getStrValue();
                } else {
                    if ((ixItemType == InvestigationItemType.Value) && (ixItemValueType == InvestigationItemValueType.Double)) {
                        return prv.getDisplayValue();
                    } else {
                        if (ixItemType == InvestigationItemType.DynamicLabel) {
                            return prv.getStrValue();
                        } else {
                            if (ixItemType == InvestigationItemType.Flag) {
                                return prv.getStrValue();
                            } else {
                                if (ixItemType == InvestigationItemType.Calculation) {
                                    if (ixItemValueType == InvestigationItemValueType.Double) {
                                        Double doubleValue = prv.getDoubleValue();
                                        if (doubleValue != null) {
                                            return String.format("%.1f", doubleValue);
                                        }
                                    } else {
                                        if (ixItemValueType == InvestigationItemValueType.Varchar) {
                                            return prv.getStrValue();
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        return null;
    }

    // TODO(body: retention_calls_stubbed_member:populateTableForCcDeposits)
    private void addDataToPdf(Document document, ReportTemplateRowBundle addingBundle, String type) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addDataToPdf — see lower::lir's module docs");
    }

    private void populateTableForpharmacyServiceCancellations(Document document, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            // Handle empty data case - create simple table with "No Data" message
            Table noDataTable = new Table(1);
            noDataTable.setWidth(UnitValue.createPercentValue(100));

            // Add header with bundle name
            Cell headerCell = new Cell()
                    .add(new Paragraph("No Data for " + addingBundle.getName()))
                    .setBackgroundColor(ColorConstants.DARK_GRAY)
                    .setFontColor(ColorConstants.WHITE)
                    .setPadding(8);
            noDataTable.addHeaderCell(headerCell);

            document.add(noDataTable);
            return;
        }

        boolean includeBillType = true;

        // Define column structure based on template
        int totalColumns = includeBillType ? 6 : 5;

        // Create column widths array
        float[] columnWidths;
        if (includeBillType) {
            columnWidths = new float[]{8, 20, 15, 15, 25, 17}; // Serial, Date&Time, Bill No, Bill Type, Patient, Net Total
        } else {
            columnWidths = new float[]{8, 20, 15, 32, 25}; // Serial, Date&Time, Bill No, Patient, Net Total
        }

        // Create table
        Table table = new Table(columnWidths);
        table.setWidth(UnitValue.createPercentValue(100));
        table.setMarginLeft(8); // Equivalent to m-2 class margin

        // Add table header with bundle name (equivalent to f:facet="header")
        Cell titleCell = new Cell(1, totalColumns)
                .add(new Paragraph(addingBundle.getName()))
                .setBackgroundColor(ColorConstants.LIGHT_GRAY)
                .setPadding(8)
                .setTextAlignment(TextAlignment.LEFT)
                .setBold();
        table.addHeaderCell(titleCell);

        // Add column headers
        table.addHeaderCell(new Cell()
                .add(new Paragraph("Serial"))
                .setBackgroundColor(ColorConstants.LIGHT_GRAY)
                .setPadding(5)
                .setTextAlignment(TextAlignment.CENTER));

        table.addHeaderCell(new Cell()
                .add(new Paragraph("Date & Time"))
                .setBackgroundColor(ColorConstants.LIGHT_GRAY)
                .setPadding(5)
                .setTextAlignment(TextAlignment.LEFT));

        table.addHeaderCell(new Cell()
                .add(new Paragraph("Bill No"))
                .setBackgroundColor(ColorConstants.LIGHT_GRAY)
                .setPadding(5)
                .setTextAlignment(TextAlignment.LEFT));

        if (includeBillType) {
            table.addHeaderCell(new Cell()
                    .add(new Paragraph("Bill Type"))
                    .setBackgroundColor(ColorConstants.LIGHT_GRAY)
                    .setPadding(5)
                    .setTextAlignment(TextAlignment.LEFT));
        }

        table.addHeaderCell(new Cell()
                .add(new Paragraph("Patient"))
                .setBackgroundColor(ColorConstants.LIGHT_GRAY)
                .setPadding(5)
                .setTextAlignment(TextAlignment.LEFT));

        table.addHeaderCell(new Cell()
                .add(new Paragraph("Net Total"))
                .setBackgroundColor(ColorConstants.LIGHT_GRAY)
                .setPadding(5)
                .setTextAlignment(TextAlignment.RIGHT));

        // Add data rows
        int serialNumber = 1;
        for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
            // Serial number (n+1 equivalent)
            table.addCell(new Cell()
                    .add(new Paragraph(String.valueOf(serialNumber++)))
                    .setTextAlignment(TextAlignment.CENTER)
                    .setPadding(4));

            // Date & Time - try payment.bill first, fallback to row.bill for bill-based rows
            String dateTimeStr = "N/A";
            if (row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getCreatedAt() != null) {
                dateTimeStr = row.getPayment().getBill().getCreatedAt().toString();
            } else if (row.getBill() != null && row.getBill().getCreatedAt() != null) {
                dateTimeStr = row.getBill().getCreatedAt().toString();
            }
            table.addCell(new Cell().add(new Paragraph(dateTimeStr)));


            // Bill No - using insId instead of deptId as per the template
            table.addCell(new Cell()
                    .add(new Paragraph(row.getBill().getInsId() != null ? row.getBill().getInsId() : ""))
                    .setPadding(4));

            // Bill Type (conditional column)
            if (includeBillType) {
                table.addCell(new Cell()
                        .add(new Paragraph(row.getBill().getBillTypeAtomic() != null ?
                                row.getBill().getBillTypeAtomic().toString() : ""))
                        .setPadding(4));
            }

            // Patient
            String patientName = "";
            if (row.getBill().getPatient() != null &&
                    row.getBill().getPatient().getPerson() != null) {
                patientName = row.getBill().getPatient().getPerson().getNameWithTitle();
            }
            table.addCell(new Cell()
                    .add(new Paragraph(patientName))
                    .setPadding(4));

            // Net Total
            table.addCell(new Cell()
                    .add(new Paragraph(String.format("%,.2f", row.getBill().getNetTotal())))
                    .setTextAlignment(TextAlignment.RIGHT)
                    .setPadding(4));
        }

        // Add footer row with total (equivalent to f:facet="footer")
        // Empty cells for non-total columns
        int emptyFooterCells = includeBillType ? 5 : 4;
        for (int i = 0; i < emptyFooterCells; i++) {
            table.addFooterCell(new Cell().add(new Paragraph("")).setPadding(4));
        }

        // Net Total footer
        table.addFooterCell(new Cell()
                .add(new Paragraph(String.format("%,.2f", addingBundle.getTotal())))
                .setTextAlignment(TextAlignment.RIGHT)
                .setBackgroundColor(ColorConstants.LIGHT_GRAY)
                .setBold()
                .setPadding(4));

        document.add(table);
    }

    // TODO(body: retention_unresolved_type_name)
    private void populateTableForopdServiceBilled(Document document, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForopdServiceBilled — see lower::lir's module docs");
    }

    private void populateTableForCreditCards(Document document, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            // If no data, add a paragraph stating this
            Paragraph noDataParagraph = new Paragraph("No Data for " + addingBundle.getName());
            document.add(noDataParagraph);
        } else {
            // Create a new Table for each call
            Table table = new Table(new float[]{10, 10, 10, 15, 15, 15, 15}); // Adjust column widths as necessary
            table.useAllAvailableWidth();

            // Add title row with the report name and total
            table.addCell(new Cell(1, 6).add(new Paragraph(addingBundle.getName())));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", addingBundle.getTotal())).setTextAlignment(TextAlignment.RIGHT))); // Formatting total as a string

            // Add header row only when there is data
            String[] headers = {"Bill No", "Bill Class", "Bill Type", "Card Ref. Number", "Bank", "Reference Bill", "Fee"};
            for (String header : headers) {
                table.addCell(new Cell().add(new Paragraph(header)));
            }

            // Populate data rows
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null ? row.getPayment().getBill().getDeptId() : "N/A")));

                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getBillClassType() != null ? row.getPayment().getBill().getBillClassType().toString() : "N/A")));

                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null ? row.getPayment().getBill().getCreatedAt().toString() : "N/A")));

                table.addCell(new Cell().add(new Paragraph(
                        (row.getPayment() != null && row.getPayment().getCreditCardRefNo() != null) ? row.getPayment().getCreditCardRefNo() : "N/A")));

                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBank() != null ? row.getPayment().getBank().getName() : "N/A")));

                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getBackwardReferenceBill() != null && row.getPayment().getBill().getBackwardReferenceBill().getDeptId() != null ? row.getPayment().getBill().getBackwardReferenceBill().getDeptId() : "N/A")));

                table.addCell(new Cell().add(new Paragraph(
                        String.format("%,.2f", row.getPayment() != null ? row.getPayment().getPaidValue() : 0.0)).setTextAlignment(TextAlignment.RIGHT))); // Format as string
            }

            // Add the table to the document
            document.add(table);
        }
    }

    private void populateTableForProfessionalPayments(Document document, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            // If no data, add a paragraph stating this
            Paragraph noDataParagraph = new Paragraph("No Data for " + addingBundle.getName());
            document.add(noDataParagraph);
        } else {
            // Create a new Table for each call
            Table table = new Table(new float[]{10, 20, 10}); // Set column widths. Adjust as necessary
            table.useAllAvailableWidth();

            // Add title row with the report name and total
            table.addCell(new Cell(1, 2)
                    .add(new Paragraph(addingBundle.getName())));
            table.addCell(new Cell()
                    .add(new Paragraph(String.format("%,.2f", addingBundle.getTotal())).setTextAlignment(TextAlignment.RIGHT))); // Formatting total as a string

            // Add header row only when there is data
            String[] headers = {"Bill No", "Professional", "Fee"};
            for (String header : headers) {
                table.addCell(new Cell().add(new Paragraph(header)));
            }

            // Populate data rows
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                table.addCell(new Cell().add(new Paragraph(
                        row.getBill() != null ? row.getBill().getDeptId() : "N/A")));

                table.addCell(new Cell().add(new Paragraph(
                        row.getBill() != null && row.getBill().getStaff() != null && row.getBill().getStaff().getPerson() != null ? row.getBill().getStaff().getPerson().getNameWithTitle() : "N/A")));

                table.addCell(new Cell().add(new Paragraph(
                        String.format("%,.2f", row.getBill() != null ? row.getBill().getNetTotal() : 0.0)).setTextAlignment(TextAlignment.RIGHT))); // Format as string
            }

            // Add the table to the document
            document.add(table);
        }
    }

    // TODO(body: retention_unresolved_type_name)
    private void populateTableForPettyCashPayments(Document document, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForPettyCashPayments — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void populateTableForPatientDeposits(Document document, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForPatientDeposits — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void populateTableForCompanyCollection(Document document, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForCompanyCollection — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void populateTableForCcDeposits(Document document, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForCcDeposits — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void populateTableForItemSummaryGroupedByCategory(Document document, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForItemSummaryGroupedByCategory — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void populateTableForCreditItemSummaryGroupedByCategory(Document document, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForCreditItemSummaryGroupedByCategory — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void populateTableForIncomeByCategoryWithProfessionalFee(Document document, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForIncomeByCategoryWithProfessionalFee — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void populateTableForIncomeByCategoryWithoutProfessionalFee(Document document, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForIncomeByCategoryWithoutProfessionalFee — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void populateTableForItemizedSalesReportWithProfessionalFee(Document document, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForItemizedSalesReportWithProfessionalFee — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void populateTableForItemizedSalesReportWithoutProfessionalFee(Document document, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForItemizedSalesReportWithoutProfessionalFee — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void populateTableForDepartmentCollection(Document document, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForDepartmentCollection — see lower::lir's module docs");
    }

    private void populateTitleBundleForPdf(Document document, ReportTemplateRowBundle addingBundle) {
        // Create a solid line separator
        SolidLine lineDrawer = new SolidLine(1f); // 1f is the line width
        LineSeparator lineSeparator = new LineSeparator(lineDrawer);
        lineSeparator.setStrokeColor(ColorConstants.BLACK); // Set color of the line

        // Visual separator before the title
        document.add(lineSeparator);

        // Create a table with two columns
        float[] columnWidths = {2, 1}; // Adjust column widths as needed
        Table table; // Remove table border
        table = new Table(columnWidths)
                .useAllAvailableWidth();

        // Left-aligned cell (Title)
        Cell titleCell = new Cell()
                .add(new Paragraph(addingBundle.getName()).setBold().setTextAlignment(TextAlignment.LEFT));
        titleCell.setBorder(Border.NO_BORDER);
        table.addCell(titleCell);

        // Right-aligned cell (Total)
        Cell totalCell = new Cell()
                .add(new Paragraph("Total  : " + String.format("%,.2f", addingBundle.getTotal())).setItalic().setTextAlignment(TextAlignment.RIGHT));
        totalCell.setBorder(Border.NO_BORDER);
        table.addCell(totalCell);
        table.setMarginBottom(8);
        table.setMarginTop(8);
        table.setBorder(Border.NO_BORDER);

        // Add the table to the document
        document.add(table);

        // Visual separator after the total
        document.add(lineSeparator);
    }

    private String reportDateTimeFormat() {
        if (sessionController != null && sessionController.getApplicationPreference() != null) {
            String pattern = sessionController.getApplicationPreference().getLongDateTimeFormat();
            if (pattern != null && !pattern.trim().isEmpty()) {
                return pattern;
            }
        }
        return "dd MMM yyyy HH:mm:ss";
    }

    private SimpleDateFormat reportDateTimeFormatter() {
        try {
            return new SimpleDateFormat(reportDateTimeFormat());
        } catch (IllegalArgumentException e) {
            return new SimpleDateFormat("dd MMM yyyy HH:mm:ss");
        }
    }

    private void addReportHeader(Document document, ReportTemplateRowBundle bundle) {
        SimpleDateFormat sdf = reportDateTimeFormatter();

        String institutionName = sessionController.getInstitution() != null
                ? sessionController.getInstitution().getName()
                : "Institution";

        // ===== Main Title =====
        Paragraph hospitalPara = new Paragraph(institutionName)
                .setBold()
                .setFontSize(16)
                .setTextAlignment(TextAlignment.CENTER)
                .setMarginBottom(2);
        document.add(hospitalPara);

        Paragraph reportTitlePara = new Paragraph(bundle.getPrintableName() != null ? bundle.getPrintableName() : "Report")
                .setFontSize(12)
                .setTextAlignment(TextAlignment.CENTER)
                .setMarginBottom(12);
        document.add(reportTitlePara);

        if (bundle.getDescription() != null && !bundle.getDescription().isEmpty()) {
            Paragraph descPara = new Paragraph(bundle.getDescription())
                    .setFontSize(10)
                    .setTextAlignment(TextAlignment.CENTER)
                    .setMarginBottom(10);
            document.add(descPara);
        }

        // This header is shared by every bundle PDF, not just the cashier
        // reports. Only draw the filter box for a bundle whose generator
        // actually snapshotted its filters - otherwise every field reads null
        // and the box would claim "All Institutions / All Users" on a report
        // that never had those filters.
        if (!bundle.hasFilterSummary()) {
            SolidLine headerLine = new SolidLine(1.5f);
            LineSeparator headerSeparator = new LineSeparator(headerLine);
            headerSeparator.setStrokeColor(ColorConstants.BLACK);
            document.add(headerSeparator);
            document.add(new Paragraph("").setMarginBottom(5));
            return;
        }

        // ===== Filter Box (2 columns x 3 rows) =====
        Table filterTable = new Table(UnitValue.createPercentArray(new float[]{50f, 50f}))
                .useAllAvailableWidth();

        filterTable.addCell(createFilterCell(
                "FROM DATE",
                bundle.getFromDate() != null ? sdf.format(bundle.getFromDate()) : ""
        ));

        filterTable.addCell(createFilterCell(
                "TO DATE",
                bundle.getToDate() != null ? sdf.format(bundle.getToDate()) : ""
        ));

        filterTable.addCell(createFilterCell(
                "INSTITUTION",
                bundle.getFilterInstitution() != null
                        ? bundle.getFilterInstitution().getName()
                        : "All Institutions"
        ));

        filterTable.addCell(createFilterCell(
                "SITE",
                bundle.getFilterSite() != null
                        ? bundle.getFilterSite().getName()
                        : "All Sites"
        ));

        filterTable.addCell(createFilterCell(
                "DEPARTMENT",
                bundle.getFilterDepartment() != null
                        ? bundle.getFilterDepartment().getName()
                        : "All Departments"
        ));

        filterTable.addCell(createFilterCell(
                "CASHIER / USER",
                bundle.getFilterWebUser() != null
                        ? bundle.getFilterWebUserDisplayName()
                        : "All Users"
        ));

        document.add(filterTable);
        document.add(new Paragraph(" ").setMarginBottom(8));
    }

    private Cell createFilterCell(String label, String value) {
        Paragraph labelPara = new Paragraph(label)
                .setBold()
                .setFontSize(9)
                .setMarginBottom(4);

        Paragraph valuePara = new Paragraph(value != null ? value : "")
                .setFontSize(11)
                .setMarginBottom(0);

        Div content = new Div();
        content.add(labelPara);
        content.add(valuePara);

        return new Cell()
                .add(content)
                .setPaddingTop(10)
                .setPaddingBottom(10)
                .setPaddingLeft(12)
                .setPaddingRight(12)
                .setBorder(new SolidBorder(new DeviceGray(0.85f), 1));
    }

    private void addDtoReportHeader(Document document, com.divudi.adapters.out.legacy.core.data.dto.DailyReturnBundleDTO rootBundle) {
        String institutionName = "";
        if (sessionController != null && sessionController.getLoggedUser() != null
                && sessionController.getLoggedUser().getInstitution() != null) {
            institutionName = sessionController.getLoggedUser().getInstitution().getName();
        }

        if (!institutionName.isEmpty()) {
            Paragraph instPara = new Paragraph(institutionName)
                    .setBold()
                    .setFontSize(16)
                    .setTextAlignment(TextAlignment.CENTER)
                    .setMarginBottom(2);
            document.add(instPara);
        }

        Paragraph titlePara = new Paragraph(rootBundle.getName())
                .setBold()
                .setFontSize(14)
                .setTextAlignment(TextAlignment.CENTER)
                .setMarginBottom(2);
        document.add(titlePara);

        if (rootBundle.getDescription() != null && !rootBundle.getDescription().isEmpty()) {
            Paragraph descPara = new Paragraph(rootBundle.getDescription())
                    .setFontSize(10)
                    .setTextAlignment(TextAlignment.CENTER)
                    .setMarginBottom(10);
            document.add(descPara);
        }

        SolidLine headerLine = new SolidLine(1.5f);
        LineSeparator headerSeparator = new LineSeparator(headerLine);
        headerSeparator.setStrokeColor(ColorConstants.BLACK);
        document.add(headerSeparator);
        document.add(new Paragraph("").setMarginBottom(5));
    }

    // TODO(body: retention_unresolved_type_name)
    private void addReportFooter(Document document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addReportFooter — see lower::lir's module docs");
    }

    private void populateSummaryOnlyBundleForPdf(Document document, ReportTemplateRowBundle addingBundle) {
        float[] columnWidths = {2, 1};
        Table table = new Table(columnWidths).useAllAvailableWidth();

        Cell nameCell = new Cell()
                .add(new Paragraph(addingBundle.getName()).setBold().setTextAlignment(TextAlignment.LEFT));
        nameCell.setBorder(Border.NO_BORDER);
        table.addCell(nameCell);

        Cell valueCell = new Cell()
                .add(new Paragraph(String.format("%,.2f", addingBundle.getTotal())).setTextAlignment(TextAlignment.RIGHT));
        valueCell.setBorder(Border.NO_BORDER);
        table.addCell(valueCell);

        table.setBorder(Border.NO_BORDER);
        document.add(table);
    }

    private void populateTableForPatientDepositUtilization(Document document, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            document.add(new Paragraph("No Data for " + addingBundle.getName()));
        } else {
            Table table = new Table(new float[]{15, 20, 20, 15, 15}).useAllAvailableWidth();

            table.addCell(new Cell(1, 4).add(new Paragraph(addingBundle.getName()).setBold()));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", addingBundle.getTotal())).setTextAlignment(TextAlignment.RIGHT)));

            String[] headers = {"Bill No", "Date & Time", "Patient", "Bill Type", "Value"};
            for (String header : headers) {
                table.addCell(new Cell().add(new Paragraph(header).setBold()));
            }

            SimpleDateFormat dtFormat = new SimpleDateFormat("dd MMM yyyy hh:mm a");
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null
                                ? row.getPayment().getBill().getDeptId() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getCreatedAt() != null
                                ? dtFormat.format(row.getPayment().getBill().getCreatedAt()) : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatient() != null
                                && row.getPayment().getBill().getPatient().getPerson() != null
                                ? row.getPayment().getBill().getPatient().getPerson().getName() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getBillTypeAtomic() != null
                                ? row.getPayment().getBill().getBillTypeAtomic().getLabel() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        String.format("%,.2f", row.getPayment() != null ? row.getPayment().getPaidValue() : 0.0))
                        .setTextAlignment(TextAlignment.RIGHT)));
            }

            document.add(table);
        }
    }

    private void populateTableForOpdPatientDepositPayments(Document document, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            document.add(new Paragraph("No Data for " + addingBundle.getName()));
        } else {
            Table table = new Table(new float[]{15, 20, 20, 15, 15}).useAllAvailableWidth();

            table.addCell(new Cell(1, 4).add(new Paragraph(addingBundle.getName()).setBold()));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", addingBundle.getTotal())).setTextAlignment(TextAlignment.RIGHT)));

            String[] headers = {"Bill No", "Date & Time", "Patient", "Department", "Value"};
            for (String header : headers) {
                table.addCell(new Cell().add(new Paragraph(header).setBold()));
            }

            SimpleDateFormat dtFormat = new SimpleDateFormat("dd MMM yyyy hh:mm a");
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null
                                ? row.getPayment().getBill().getDeptId() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getCreatedAt() != null
                                ? dtFormat.format(row.getPayment().getCreatedAt()) : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatient() != null
                                && row.getPayment().getBill().getPatient().getPerson() != null
                                ? row.getPayment().getBill().getPatient().getPerson().getName() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getDepartment() != null
                                ? row.getPayment().getBill().getDepartment().getName() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        String.format("%,.2f", row.getPayment() != null ? row.getPayment().getPaidValue() : 0.0))
                        .setTextAlignment(TextAlignment.RIGHT)));
            }

            document.add(table);
        }
    }

    private void populateTableForInwardPatientDepositPayments(Document document, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            document.add(new Paragraph("No Data for " + addingBundle.getName()));
        } else {
            Table table = new Table(new float[]{15, 10, 18, 18, 15, 12}).useAllAvailableWidth();

            table.addCell(new Cell(1, 5).add(new Paragraph(addingBundle.getName()).setBold()));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", addingBundle.getTotal())).setTextAlignment(TextAlignment.RIGHT)));

            String[] headers = {"Bill No", "BHT", "Date & Time", "Patient", "Department", "Value"};
            for (String header : headers) {
                table.addCell(new Cell().add(new Paragraph(header).setBold()));
            }

            SimpleDateFormat dtFormat = new SimpleDateFormat("dd MMM yyyy hh:mm a");
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null
                                ? row.getPayment().getBill().getDeptId() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatientEncounter() != null
                                && row.getPayment().getBill().getPatientEncounter().getBhtNo() != null
                                ? row.getPayment().getBill().getPatientEncounter().getBhtNo() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getCreatedAt() != null
                                ? dtFormat.format(row.getPayment().getCreatedAt()) : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatient() != null
                                && row.getPayment().getBill().getPatient().getPerson() != null
                                ? row.getPayment().getBill().getPatient().getPerson().getName() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getDepartment() != null
                                ? row.getPayment().getBill().getDepartment().getName() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        String.format("%,.2f", row.getPayment() != null ? row.getPayment().getPaidValue() : 0.0))
                        .setTextAlignment(TextAlignment.RIGHT)));
            }

            document.add(table);
        }
    }

    private void populateTableForChequePayments(Document document, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            document.add(new Paragraph("No Data for " + addingBundle.getName()));
        } else {
            Table table = new Table(new float[]{15, 18, 15, 10, 12, 12, 12}).useAllAvailableWidth();

            table.addCell(new Cell(1, 6).add(new Paragraph(addingBundle.getName()).setBold()));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", addingBundle.getTotal())).setTextAlignment(TextAlignment.RIGHT)));

            String[] headers = {"Bill No", "Date & Time", "Patient", "Cheque No", "Cheque Date", "Bank", "Cheque Value"};
            for (String header : headers) {
                table.addCell(new Cell().add(new Paragraph(header).setBold()));
            }

            SimpleDateFormat dtFormat = new SimpleDateFormat("dd MMM yyyy hh:mm a");
            SimpleDateFormat dateFormat = new SimpleDateFormat("dd MMM yyyy");
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null
                                ? row.getPayment().getBill().getDeptId() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getCreatedAt() != null
                                ? dtFormat.format(row.getPayment().getBill().getCreatedAt()) : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatient() != null
                                && row.getPayment().getBill().getPatient().getPerson() != null
                                ? row.getPayment().getBill().getPatient().getPerson().getName() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getReferenceNo() != null
                                ? row.getPayment().getReferenceNo() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getChequeDate() != null
                                ? dateFormat.format(row.getPayment().getChequeDate()) : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBank() != null
                                ? row.getPayment().getBank().getName() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        String.format("%,.2f", row.getPayment() != null ? row.getPayment().getPaidValue() : 0.0))
                        .setTextAlignment(TextAlignment.RIGHT)));
            }

            document.add(table);
        }
    }

    private void populateTableForEwalletPayments(Document document, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            document.add(new Paragraph("No Data for " + addingBundle.getName()));
        } else {
            Table table = new Table(new float[]{15, 18, 18, 15, 15, 12}).useAllAvailableWidth();

            table.addCell(new Cell(1, 5).add(new Paragraph(addingBundle.getName()).setBold()));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", addingBundle.getTotal())).setTextAlignment(TextAlignment.RIGHT)));

            String[] headers = {"Bill No", "Date & Time", "Patient", "eWallet Provider", "Transaction Ref", "eWallet Value"};
            for (String header : headers) {
                table.addCell(new Cell().add(new Paragraph(header).setBold()));
            }

            SimpleDateFormat dtFormat = new SimpleDateFormat("dd MMM yyyy hh:mm a");
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null
                                ? row.getPayment().getBill().getDeptId() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getCreatedAt() != null
                                ? dtFormat.format(row.getPayment().getBill().getCreatedAt()) : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatient() != null
                                && row.getPayment().getBill().getPatient().getPerson() != null
                                ? row.getPayment().getBill().getPatient().getPerson().getName() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBank() != null
                                ? row.getPayment().getBank().getName() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getReferenceNo() != null
                                ? row.getPayment().getReferenceNo() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        String.format("%,.2f", row.getPayment() != null ? row.getPayment().getPaidValue() : 0.0))
                        .setTextAlignment(TextAlignment.RIGHT)));
            }

            document.add(table);
        }
    }

    private void populateTableForSlipPayments(Document document, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            document.add(new Paragraph("No Data for " + addingBundle.getName()));
        } else {
            Table table = new Table(new float[]{15, 18, 18, 12, 15, 12}).useAllAvailableWidth();

            table.addCell(new Cell(1, 5).add(new Paragraph(addingBundle.getName()).setBold()));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", addingBundle.getTotal())).setTextAlignment(TextAlignment.RIGHT)));

            String[] headers = {"Bill No", "Date & Time", "Patient", "Slip Number", "Bank/Institution", "Fee"};
            for (String header : headers) {
                table.addCell(new Cell().add(new Paragraph(header).setBold()));
            }

            SimpleDateFormat dtFormat = new SimpleDateFormat("dd MMM yyyy hh:mm a");
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null
                                ? row.getPayment().getBill().getDeptId() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getCreatedAt() != null
                                ? dtFormat.format(row.getPayment().getBill().getCreatedAt()) : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatient() != null
                                && row.getPayment().getBill().getPatient().getPerson() != null
                                ? row.getPayment().getBill().getPatient().getPerson().getName() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getReferenceNo() != null
                                ? row.getPayment().getReferenceNo() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        row.getPayment() != null && row.getPayment().getBank() != null
                                ? row.getPayment().getBank().getName() : "")));
                table.addCell(new Cell().add(new Paragraph(
                        String.format("%,.2f", row.getPayment() != null ? row.getPayment().getPaidValue() : 0.0))
                        .setTextAlignment(TextAlignment.RIGHT)));
            }

            document.add(table);
        }
    }

    // createPdfForDtoBundle() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // createPdfForDtoBundle() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private void addDtoDataToPdf(Document document, com.divudi.adapters.out.legacy.core.data.dto.DailyReturnBundleDTO addingBundle, String type) {
        if (addingBundle == null) {
            return;
        }

        try {
            PdfFont font = PdfFontFactory.createFont(StandardFonts.TIMES_ROMAN);
            PdfFont boldFont = PdfFontFactory.createFont(StandardFonts.TIMES_BOLD);

            // Add bundle title
            Paragraph title = new Paragraph(addingBundle.getName())
                    .setFont(boldFont)
                    .setFontSize(14)
                    .setMarginBottom(5)
                    .setTextAlignment(TextAlignment.LEFT);
            document.add(title);

            // Only add data table if there are rows to display
            if (addingBundle.getRows() != null && !addingBundle.getRows().isEmpty()) {
                // Create table with 7 columns
                Table table = new Table(UnitValue.createPercentArray(new float[]{2, 3, 1.5f, 2, 2, 1.5f, 2}));
                table.setWidth(UnitValue.createPercentValue(100));

                // Add header row
                String[] headers = {"Category", "Item / Service", "Count", "Hospital Fee", "Professional Fee", "Discount", "Net Amount"};
                for (String header : headers) {
                    Cell headerCell = new Cell()
                            .add(new Paragraph(header).setFont(boldFont).setFontSize(10))
                            .setTextAlignment(TextAlignment.CENTER)
                            .setBackgroundColor(new DeviceRgb(240, 240, 240));
                    table.addHeaderCell(headerCell);
                }

                // Add data rows
                for (com.divudi.adapters.out.legacy.core.data.dto.DailyReturnRowDTO row : addingBundle.getRows()) {
                    // Category
                    table.addCell(new Cell().add(new Paragraph(row.getCategoryName() != null ? row.getCategoryName() : "").setFont(font).setFontSize(9)));
                    // Item
                    table.addCell(new Cell().add(new Paragraph(row.getItemName() != null ? row.getItemName() : "").setFont(font).setFontSize(9)));
                    // Count
                    table.addCell(new Cell().add(new Paragraph(String.valueOf(row.getItemCount() != null ? row.getItemCount() : 0)).setFont(font).setFontSize(9)).setTextAlignment(TextAlignment.RIGHT));
                    // Hospital Fee
                    table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", row.getItemHospitalFee() != null ? row.getItemHospitalFee() : 0.0)).setFont(font).setFontSize(9)).setTextAlignment(TextAlignment.RIGHT));
                    // Professional Fee
                    table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", row.getItemProfessionalFee() != null ? row.getItemProfessionalFee() : 0.0)).setFont(font).setFontSize(9)).setTextAlignment(TextAlignment.RIGHT));
                    // Discount
                    table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", row.getItemDiscountAmount() != null ? row.getItemDiscountAmount() : 0.0)).setFont(font).setFontSize(9)).setTextAlignment(TextAlignment.RIGHT));
                    // Net Amount
                    table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", row.getItemNetTotal() != null ? row.getItemNetTotal() : 0.0)).setFont(font).setFontSize(9)).setTextAlignment(TextAlignment.RIGHT));
                }

                document.add(table);
            } else {
                // If no data, add a message
                Paragraph noData = new Paragraph("No Data for " + addingBundle.getName())
                        .setFont(font)
                        .setFontSize(10)
                        .setMarginBottom(5)
                        .setTextAlignment(TextAlignment.LEFT);
                document.add(noData);
            }

            // Add bundle total
            addDtoBundleTotal(document, addingBundle);

        } catch (IOException e) {
            // Handle font creation error
            System.err.println("Error creating PDF fonts: " + e.getMessage());
        }
    }

    private void addDtoBundleTotal(Document document, com.divudi.adapters.out.legacy.core.data.dto.DailyReturnBundleDTO addingBundle) {
        try {
            PdfFont boldFont = PdfFontFactory.createFont(StandardFonts.TIMES_BOLD);
            
            // Line separator before the total
            LineSeparator lineSeparator = new LineSeparator(new SolidLine());
            document.add(lineSeparator);

            // Create a table with 2 columns for the total (left aligned title, right aligned value)
            Table table = new Table(UnitValue.createPercentArray(new float[]{80, 20}));
            table.setWidth(UnitValue.createPercentValue(100));

            // Left-aligned cell (empty or can contain additional info)
            Cell titleCell = new Cell()
                    .add(new Paragraph("Total for " + addingBundle.getName()).setBold().setTextAlignment(TextAlignment.LEFT));
            titleCell.setBorder(Border.NO_BORDER);
            table.addCell(titleCell);

            // Right-aligned cell (Total)
            Cell totalCell = new Cell()
                    .add(new Paragraph("Total  : " + String.format("%,.2f", addingBundle.getTotal() != null ? addingBundle.getTotal() : 0.0)).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT));
            totalCell.setBorder(Border.NO_BORDER);
            table.addCell(totalCell);
            table.setMarginBottom(8);
            table.setMarginTop(8);
            table.setBorder(Border.NO_BORDER);

            // Add the table to the document
            document.add(table);

            // Visual separator after the total
            document.add(lineSeparator);
        } catch (IOException e) {
            // Handle font creation error
            System.err.println("Error creating PDF fonts for total: " + e.getMessage());
        }
    }

    // createPdfForReportTemplateRows() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private void populateTableForWhtIndividualReceipts(Document document, ReportTemplateRowBundle bundle) throws IOException {
        if (bundle == null || bundle.getReportTemplateRows() == null || bundle.getReportTemplateRows().isEmpty()) {
            document.add(new Paragraph("No Data Available"));
            return;
        }

        if (webUserController.hasPrivilege("Developers")) {
            Table table = new Table(new float[]{2f, 5.5f, 3f, 2.5f, 4f, 4f, 4f, 4f, 3.5f, 3.5f, 3.5f}).useAllAvailableWidth().setFixedLayout();
            String[] headers = {"Id", "Type", "Date", "Time", "Receipt No", "Cashier", "Speciality", "Staff", "Gross", "WHT", "Value"};

            for (String header : headers) {
                Cell headerCell = new Cell()
                        .add(new Paragraph(header).setFont(PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD)))
                        .setTextAlignment(TextAlignment.CENTER)
                        .setFontSize(8)
                        .setBackgroundColor(new DeviceRgb(192, 192, 192));
                table.addCell(headerCell);
            }

            for (ReportTemplateRow r : bundle.getReportTemplateRows()) {
                Bill bill = r.getBill();

                if (bill == null) {
                    table.addCell(new Cell(1, 11).add(new Paragraph(" - ")).setTextAlignment(TextAlignment.CENTER).setFontSize(8));
                    continue;
                }

                table.addCell(new Cell().add(new Paragraph(bill.getId() != null ? String.valueOf(bill.getId()) : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(bill.getBillTypeAtomic() != null ? bill.getBillTypeAtomic().toString() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(bill.getBillDate() != null ? new SimpleDateFormat(sessionController.getApplicationPreference().getLongDateFormat()).format(bill.getBillDate()) : "").setTextAlignment(TextAlignment.CENTER).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(bill.getBillTime() != null ? new SimpleDateFormat(sessionController.getApplicationPreference().getShortTimeFormat()).format(bill.getBillTime()) : "").setTextAlignment(TextAlignment.CENTER).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(bill.getDeptId() != null ? (bill.isCancelled() ? bill.getDeptId() + " (Cancelled)" : bill.isRefunded() ? bill.getDeptId() + " (Refunded)" : bill.getDeptId()) : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(bill.getCreater() != null && bill.getCreater().getWebUserPerson() != null && bill.getCreater().getWebUserPerson().getName() != null ? bill.getCreater().getName() != null ? bill.getCreater().getWebUserPerson().getName() + " (" + bill.getCreater().getName()+ ")" : bill.getCreater().getWebUserPerson().getName() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(bill.getToStaff() != null && bill.getToStaff().getSpeciality() != null && bill.getToStaff().getSpeciality().getName() != null ? bill.getToStaff().getSpeciality().getName() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(bill.getToStaff() != null && bill.getToStaff().getPerson() != null && bill.getToStaff().getPerson().getName() != null ? bill.getToStaff().getPerson().getName() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bill.getTotal())).setTextAlignment(TextAlignment.RIGHT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bill.getTax())).setTextAlignment(TextAlignment.RIGHT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bill.getNetTotal())).setTextAlignment(TextAlignment.RIGHT).setFontSize(8)));
            } 
            
            table.addCell(new Cell(1, 8).add(new Paragraph("")).setBackgroundColor(new DeviceRgb(192, 192, 192)));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bundle.getGrossTotal())).setBold()).setTextAlignment(TextAlignment.RIGHT).setFontSize(8).setBackgroundColor(new DeviceRgb(192, 192, 192)));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bundle.getTax())).setBold()).setTextAlignment(TextAlignment.RIGHT).setFontSize(8).setBackgroundColor(new DeviceRgb(192, 192, 192)));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bundle.getTotal())).setBold()).setTextAlignment(TextAlignment.RIGHT).setFontSize(8).setBackgroundColor(new DeviceRgb(192, 192, 192)));

            document.add(table);

            return;

        } else {
            Table table = new Table(new float[]{ 3f, 2.5f, 4f, 4f, 4f, 4f, 4f, 4f, 4f}).useAllAvailableWidth().setFixedLayout();
            String[] headers = {"Date", "Time", "Receipt No", "Cashier", "Speciality", "Staff", "Gross", "WHT", "Value"};

            for (String header : headers) {
                Cell headerCell = new Cell()
                        .add(new Paragraph(header).setBold())
                        .setTextAlignment(TextAlignment.CENTER)
                        .setFontSize(8)
                        .setBackgroundColor(new DeviceRgb(240, 240, 240));
                table.addCell(headerCell);
            }

            for (ReportTemplateRow r : bundle.getReportTemplateRows()) {
                Bill bill = r.getBill();

                if (bill == null) {
                    table.addCell(new Cell(1, 9).add(new Paragraph("")).setTextAlignment(TextAlignment.CENTER).setFontSize(8));
                    continue;
                }

                table.addCell(new Cell().add(new Paragraph(bill.getBillDate() != null ? new SimpleDateFormat(sessionController.getApplicationPreference().getLongDateFormat()).format(bill.getBillDate()) : "").setTextAlignment(TextAlignment.CENTER).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(bill.getBillTime() != null ? new SimpleDateFormat(sessionController.getApplicationPreference().getShortTimeFormat()).format(bill.getBillTime()) : "").setTextAlignment(TextAlignment.CENTER).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(bill.getDeptId() != null ? (bill.isCancelled() ? bill.getDeptId() + " (Cancelled)" : bill.isRefunded() ? bill.getDeptId() + " (Refunded)" : bill.getDeptId()) : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(bill.getCreater() != null && bill.getCreater().getWebUserPerson() != null && bill.getCreater().getWebUserPerson().getName() != null ? bill.getCreater().getName() != null ? bill.getCreater().getWebUserPerson().getName() + " (" + bill.getCreater().getName()+ ")" : bill.getCreater().getWebUserPerson().getName() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(bill.getToStaff() != null && bill.getToStaff().getSpeciality() != null && bill.getToStaff().getSpeciality().getName() != null ? bill.getToStaff().getSpeciality().getName() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(bill.getToStaff() != null && bill.getToStaff().getPerson() != null && bill.getToStaff().getPerson().getName() != null ? bill.getToStaff().getPerson().getName() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bill.getTotal())).setTextAlignment(TextAlignment.RIGHT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bill.getTax())).setTextAlignment(TextAlignment.RIGHT).setFontSize(8)));
                table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bill.getNetTotal())).setTextAlignment(TextAlignment.RIGHT).setFontSize(8)));
            } 
            
            table.addCell(new Cell(1, 6).add(new Paragraph("")));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bundle.getGrossTotal())).setFont(PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD))).setTextAlignment(TextAlignment.RIGHT).setFontSize(8));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bundle.getTax())).setFont(PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD))).setTextAlignment(TextAlignment.RIGHT).setFontSize(8));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bundle.getTotal())).setFont(PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD))).setTextAlignment(TextAlignment.RIGHT).setFontSize(8));


            document.add(table);

            return;
        }
    }

    private void populateTableForWhtSummary(Document document, ReportTemplateRowBundle bundle) throws IOException {
        if (bundle == null || bundle.getReportTemplateRows() == null || bundle.getReportTemplateRows().isEmpty()) {
            document.add(new Paragraph("No Data Available"));
            return;
        }

        Table table;
        String[] headers;

        if (bundle.getBundleType() != null && bundle.getBundleType().equals("whtConsultantSummary")) {
            headers = new String[]{"Consultant Name", "Total Amount", "Holding Tax", "Net Amount"};
            table = new Table(new float[]{6f, 4f, 4f, 4f}).useAllAvailableWidth().setFixedLayout();
        } else {
            headers = new String[]{"Month", "Total Amount", "Holding Tax", "Net Amount"};
            table = new Table(new float[]{4f, 4f, 4f, 4f}).useAllAvailableWidth().setFixedLayout();
        }

        if (table == null || headers == null) {
            document.add(new Paragraph("Invalid table configuration for " + bundle.getName()));
            return;
        }

        for (String header : headers) {
            Cell headerCell = new Cell()
                    .add(new Paragraph(header).setFont(PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD)))
                    .setTextAlignment(TextAlignment.CENTER)
                    .setFontSize(8)
                    .setBackgroundColor(new DeviceRgb(192, 192, 192));
            table.addCell(headerCell);
        }

        for (ReportTemplateRow r : bundle.getReportTemplateRows()) {

            if (bundle.getBundleType() != null && bundle.getBundleType().equals("whtConsultantSummary")) {
                table.addCell(new Cell().add(new Paragraph(r.getStaff() != null && r.getStaff().getPerson() != null && r.getStaff().getPerson().getNameWithTitle() != null ? r.getStaff().getPerson().getNameWithTitle() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            } else if (bundle.getBundleType() != null && bundle.getBundleType().equals("whtMonthlySummary")) {
                table.addCell(new Cell().add(new Paragraph(r.getDate() != null ? new SimpleDateFormat("yyyy MMMM").format(r.getDate()) : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            } else {
                table.addCell(new Cell().add(new Paragraph("Unknown Type").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            }        
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", r.getGrossTotal() != null ? r.getGrossTotal() : 0.0)).setTextAlignment(TextAlignment.RIGHT).setFontSize(8)));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", r.getTax() != null ? r.getTax() : 0.0)).setTextAlignment(TextAlignment.RIGHT).setFontSize(8)));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", r.getTotal() != null ? r.getTotal() : 0.0)).setTextAlignment(TextAlignment.RIGHT).setFontSize(8)));
        } 

        table.addCell(new Cell().add(new Paragraph("")).setBackgroundColor(new DeviceRgb(192, 192, 192)));
        table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bundle.getGrossTotal())).setFont(PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD))).setTextAlignment(TextAlignment.RIGHT).setFontSize(8).setBackgroundColor(new DeviceRgb(192, 192, 192)));
        table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bundle.getTax())).setFont(PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD))).setTextAlignment(TextAlignment.RIGHT).setFontSize(8).setBackgroundColor(new DeviceRgb(192, 192, 192)));
        table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", bundle.getTotal())).setFont(PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD))).setTextAlignment(TextAlignment.RIGHT).setFontSize(8).setBackgroundColor(new DeviceRgb(192, 192, 192)));

        document.add(table);

        return;
    }

    private void populateTableForOpdProfessionalFeePayments(Document document, ReportTemplateRowBundle bundle) throws IOException {
        if (bundle == null || bundle.getReportTemplateRows() == null || bundle.getReportTemplateRows().isEmpty()) {
            document.add(new Paragraph("No Data Available"));
            return;
        }

        Table table = new Table(new float[]{2f, 6f, 2f, 4f, 5f, 5f, 4f}).useAllAvailableWidth().setFixedLayout();
        String[] headers = {"Paid Date", "Payment No", "Billed Date", "Bill", "Patient", "Professional", "Fee Value"};

        for (String header : headers) {
            Cell headerCell = new Cell()
                    .add(new Paragraph(header).setFont(PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD)))
                    .setTextAlignment(TextAlignment.CENTER)
                    .setFontSize(8)
                    .setBackgroundColor(new DeviceRgb(192, 192, 192));
            table.addCell(headerCell);
        }

        for (ReportTemplateRow r : bundle.getReportTemplateRows()) {
            if (r.getBillFee() == null) {
                table.addCell(new Cell(1, 7).add(new Paragraph("")).setTextAlignment(TextAlignment.CENTER).setFontSize(8));
                continue;
            }

            Bill bill = r.getBillFee().getBill();
            Bill refBill = r.getBillFee().getBillItem() != null && r.getBillFee().getBillItem().getReferanceBillItem() != null ? r.getBillFee().getBillItem().getReferanceBillItem().getBill() : null;

            table.addCell(new Cell().add(new Paragraph(bill != null && bill.getBillDate() != null ? new SimpleDateFormat(sessionController.getApplicationPreference().getShortDateFormat()).format(bill.getBillDate()) : "").setTextAlignment(TextAlignment.CENTER).setFontSize(8)));

            String payNo = "";
            if (bill != null && bill.getDeptId() != null) {
                payNo += bill.getDeptId();
            }
            if (bill != null && bill.getBillTypeAtomic() != null) {
                if (!payNo.isEmpty()) {
                    payNo += " ";
                }
                payNo += bill.getBillTypeAtomic().toString();
            }
            Cell payNoCell = new Cell().add(new Paragraph(payNo).setTextAlignment(TextAlignment.LEFT).setFontSize(8));
            payNoCell.setKeepTogether(true);
            table.addCell(payNoCell);
            table.addCell(new Cell().add(new Paragraph(refBill != null && refBill.getCreatedAt() != null ? new SimpleDateFormat(sessionController.getApplicationPreference().getShortDateFormat()).format(refBill.getCreatedAt()) : "").setTextAlignment(TextAlignment.CENTER).setFontSize(8)));
            
            if (refBill != null && refBill.getDeptId() != null) {
                table.addCell(new Cell().add(new Paragraph((r.getBillFee().getBillItem() != null && r.getBillFee().getBillItem().getBill() != null && r.getBillFee().getBillItem().getBill().isCancelled()) ? (refBill.getDeptId() + " (Cancelled)") : refBill.getDeptId())).setTextAlignment(TextAlignment.LEFT).setFontSize(8));
            } else {
                table.addCell(new Cell().add(new Paragraph("")).setTextAlignment(TextAlignment.LEFT).setFontSize(8));
            }

            if (r.getBillFee().getReferenceBillFee() != null && r.getBillFee().getReferenceBillFee().getBill() != null && r.getBillFee().getReferenceBillFee().getBill().getPatient() != null) {
                Patient refPatient = r.getBillFee().getReferenceBillFee().getBill().getPatient();
                table.addCell(new Cell().add(new Paragraph(refPatient.getPerson() != null && refPatient.getPerson().getNameWithTitle() != null ? refPatient.getPerson().getNameWithTitle() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            } else {
                table.addCell(new Cell().add(new Paragraph(r.getBillFee().getPatient() != null && r.getBillFee().getPatient().getPerson() != null && r.getBillFee().getPatient().getPerson().getNameWithTitle() != null ? r.getBillFee().getPatient().getPerson().getNameWithTitle() : "")).setTextAlignment(TextAlignment.LEFT).setFontSize(8));
            }

            table.addCell(new Cell().add(new Paragraph(bill != null && bill.getStaff() != null && bill.getStaff().getPerson() != null && bill.getStaff().getPerson().getName() != null ? bill.getStaff().getPerson().getName() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            table.addCell(new Cell().add(new Paragraph(String.format("%,.2f", r.getBillFee().getFeeValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(8)));
        }
         table.addCell(new Cell(1, 6).add(new Paragraph("")).setBackgroundColor(new DeviceRgb(192, 192, 192)));
         table.addCell(new Cell().add(new Paragraph(bundle.getTotal() != null ? String.format("%,.2f", bundle.getTotal()) : "0.0").setFont(PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD))).setTextAlignment(TextAlignment.RIGHT).setFontSize(8).setBackgroundColor(new DeviceRgb(192, 192, 192)));

        document.add(table);
        return;
    }

    // createPdfForShiftEndSummary() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public void populateTableForShiftEndSummary(Document document, List<Bill> bills) throws IOException {
        if (bills == null || bills.isEmpty()) {
            document.add(new Paragraph("No Data Available"));
            return;
        }
        if (document == null) {
            return;
        }

        Table table = new Table(new float[]{2.5f, 5f, 5f, 5f, 2f, 4.5f, 5f, 5f, 2f}).useAllAvailableWidth().setFixedLayout();
        String[] headers = {"ID", "Institution", "Site", "Department", "Date", "Staff", "Starting Bill", "Ending Bill", "Short or Excess"};

        for (String header : headers) {
            Cell headerCell = new Cell()
                    .add(new Paragraph(header).setFont(PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD)))
                    .setTextAlignment(TextAlignment.CENTER)
                    .setFontSize(8)
                    .setBackgroundColor(new DeviceRgb(192, 192, 192));
            table.addCell(headerCell);
        }

        for (Bill bill : bills) {
            table.addCell(new Cell().add(new Paragraph(bill.getId() != null ? String.valueOf(bill.getId()) : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            table.addCell(new Cell().add(new Paragraph(bill.getInstitution() != null && bill.getInstitution().getName() != null ? bill.getInstitution().getName() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            table.addCell(new Cell().add(new Paragraph((bill.getDepartment() != null && bill.getDepartment().getSite() != null && bill.getDepartment().getSite().getName() != null) ? bill.getDepartment().getSite().getName() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            table.addCell(new Cell().add(new Paragraph(bill.getDepartment() != null && bill.getDepartment().getName() != null ? bill.getDepartment().getName() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            table.addCell(new Cell().add(new Paragraph(bill.getCreatedAt() != null ? new SimpleDateFormat(sessionController.getApplicationPreference().getShortDateTimeFormat()).format(bill.getCreatedAt()) : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            table.addCell(new Cell().add(new Paragraph(bill.getStaff() != null && bill.getStaff().getPerson() != null && bill.getStaff().getPerson().getName() != null ? bill.getStaff().getPerson().getName() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            table.addCell(new Cell().add(new Paragraph(bill.getReferenceBill() != null && bill.getReferenceBill().getBillTypeAtomic() != null ? bill.getReferenceBill().getBillTypeAtomic().toString() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            table.addCell(new Cell().add(new Paragraph(bill.getReferenceBill() != null && bill.getReferenceBill().getInsId() != null ? bill.getReferenceBill().getInsId() : "").setTextAlignment(TextAlignment.LEFT).setFontSize(8)));
            table.addCell(new Cell().add(new Paragraph("").setTextAlignment(TextAlignment.RIGHT).setFontSize(8)));
        }

        document.add(table);
    }

    // TODO(body: retention_unresolved_type_name)
    public Table createInfoTablePdfExport(Map<String, Object> filters) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInfoTablePdfExport — see lower::lir's module docs");
    }

    private static void addPaymentMethodHeadersChannelIncomeReports(List<String> headers, List<Float> colWidths, ChannelReportController.PaymentMethodFlags f) {
        if (((headers == null) || (colWidths == null)) || (f == null)) {
            return;
        }
        if (f.hasCash) {
            headers.add("Cash");
            colWidths.add(4f);
        }
        if (f.hasCard) {
            headers.add("Card");
            colWidths.add(4f);
        }
        if (f.hasCredit) {
            headers.add("Credit");
            colWidths.add(4f);
        }
        if (f.hasStaffWelfare) {
            headers.add("Staff Welfare");
            colWidths.add(4f);
        }
        if (f.hasVoucher) {
            headers.add("Voucher");
            colWidths.add(4f);
        }
        if (f.hasIou) {
            headers.add("IOU");
            colWidths.add(4f);
        }
        if (f.hasAgent) {
            headers.add("Agent");
            colWidths.add(4f);
        }
        if (f.hasCheque) {
            headers.add("Cheque");
            colWidths.add(4f);
        }
        if (f.hasSlip) {
            headers.add("Slip");
            colWidths.add(4f);
        }
        if (f.hasEWallet) {
            headers.add("eWallet");
            colWidths.add(4f);
        }
        if (f.hasPatientDeposit) {
            headers.add("Patient Deposit");
            colWidths.add(4f);
        }
        if (f.hasPatientPoints) {
            headers.add("Patient Points");
            colWidths.add(4f);
        }
        if (f.hasOnlineSettlement) {
            headers.add("Online Settlement");
            colWidths.add(4f);
        }
    }

    private static void addPaymentMethodDataChannelIncomeReports(Table table, ReportTemplateRow row, ChannelReportController.PaymentMethodFlags f, int fontSize) {
        if ((table == null) || (row == null)) {
            return;
        }
        String format = "%,.2f";
        if (f.hasCash) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getCashValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
        if (f.hasCard) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getCardValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
        if (f.hasCredit) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getCreditValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
        if (f.hasStaffWelfare) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getStaffWelfareValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
        if (f.hasVoucher) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getVoucherValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
        if (f.hasIou) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getIouValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
        if (f.hasAgent) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getAgentValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
        if (f.hasCheque) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getChequeValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
        if (f.hasSlip) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getSlipValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
        if (f.hasEWallet) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getEwalletValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
        if (f.hasPatientDeposit) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getPatientDepositValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
        if (f.hasPatientPoints) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getPatientPointsValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
        if (f.hasOnlineSettlement) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, row.getOnlineSettlementValue())).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setKeepTogether(true));
        }
    }

    private static void addPaymentMethodFooterDataChannelIncomeReports(Table table, ReportTemplateRowBundle bundle, ChannelReportController.PaymentMethodFlags f, int fontSize) throws IOException {
        if ((table == null) || (bundle == null)) {
            return;
        }
        String format = "%,.2f";
        PdfFont boldFont = PdfFontFactory.createFont(StandardFonts.HELVETICA_BOLD);
        DeviceRgb headerBg = new DeviceRgb(192, 192, 192);
        if (f.hasCash) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getCashValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
        if (f.hasCard) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getCardValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
        if (f.hasCredit) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getCreditValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
        if (f.hasStaffWelfare) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getStaffWelfareValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
        if (f.hasVoucher) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getVoucherValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
        if (f.hasIou) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getIouValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
        if (f.hasAgent) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getAgentValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
        if (f.hasCheque) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getChequeValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
        if (f.hasSlip) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getSlipValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
        if (f.hasEWallet) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getEwalletValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
        if (f.hasPatientDeposit) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getPatientDepositValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
        if (f.hasPatientPoints) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getPatientPointsValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
        if (f.hasOnlineSettlement) {
            table.addCell(new Cell().add(new Paragraph(String.format(format, bundle.getOnlineSettlementValue())).setFont(boldFont).setTextAlignment(TextAlignment.RIGHT).setFontSize(fontSize)).setBackgroundColor(headerBg).setKeepTogether(true));
        }
    }

    // TODO(body: retention_unresolved_type_name)
    private void populateTableForIncomeWithAgentBookingReport(Document document, ReportTemplateRowBundle bundle) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForIncomeWithAgentBookingReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void populateTableForChannelIncomeScanningReport(Document document, ReportTemplateRowBundle bundle) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateTableForChannelIncomeScanningReport — see lower::lir's module docs");
    }

    // createPdfForChannelIncomeDailySummaryReport() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // createPdfForChannelCardIncomeReport() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.
}
