package com.divudi.bean.common;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.bean.channel.ChannelReportController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.ServiceSession;
import com.divudi.core.entity.channel.SessionInstance;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.CreationHelper;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.VerticalAlignment;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@RequestScope
public class ExcelController {

    public ExcelController() {
    }

    @Inject
    SearchController searchController;

    @Inject
    SessionController sessionController;

    @Inject
    WebUserController webUserController;
    // TODO(methods_dropped_legacy_signature: createExcelForBundle, createExcelForDailyReturnBundle, createExcelForBundle, createExcelForDtoBundle, createExcelForDtoBundle, createExcelForReportTemplateRows, createExcelForShiftEndSummary, createExcelForChannelIncomeDailySummaryReport, createExcelForChannelSummaryCollectionReport)

    // createExcelForBundle() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // createExcelForDailyReturnBundle() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // createExcelForBundle() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private String generateExcelFilename(String bundleName, Date fromDate, Date toDate) {
        SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");

        // Clean up the bundle name by removing UUID patterns
        String cleanName = bundleName;
        if (bundleName != null) {
            // Remove UUID pattern (8-4-4-4-12 hex digits)
            cleanName = bundleName.replaceAll("[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}", "").trim();
            // Remove any trailing/leading spaces or special characters
            cleanName = cleanName.replaceAll("[\\s]+", "_");
            // Remove trailing underscores
            cleanName = cleanName.replaceAll("_+$", "");
        }

        // If clean name is empty, use a default
        if (cleanName == null || cleanName.trim().isEmpty()) {
            cleanName = "Report";
        }

        // Format the dates
        String fromDateStr = fromDate != null ? dateFormat.format(fromDate) : "NoStartDate";
        String toDateStr = toDate != null ? dateFormat.format(toDate) : "NoEndDate";

        // Construct the filename
        return cleanName + "_" + fromDateStr + "_to_" + toDateStr + ".xlsx";
    }

    // TODO(body: retention_calls_stubbed_member:addDataToExcelForCollectionForTheDay)
    private int addDataToExcel(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle, String type) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addDataToExcel — see lower::lir's module docs");
    }

    private int addDataToExcelForcashierSummaryOpd(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        // Create title row only if there is data
        if (addingBundle.getReportTemplateRows() != null && !addingBundle.getReportTemplateRows().isEmpty()) {
            // Create title row with bundle name
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());

            // Calculate total columns needed for bill-level details
            int totalColumns = 6; // Serial, Date & Time, Bill No, Bill Type, Patient, Net Total
            if (addingBundle.isHasCashTransaction()) totalColumns++;
            if (addingBundle.isHasCardTransaction()) totalColumns++;
            if (addingBundle.isHasMultiplePaymentMethodsTransaction()) totalColumns++;
            if (addingBundle.isHasCreditTransaction()) totalColumns++;
            if (addingBundle.isHasStaffWelfareTransaction()) totalColumns++;
            if (addingBundle.isHasStaffTransaction()) totalColumns++;
            if (addingBundle.isHasVoucherTransaction()) totalColumns++;
            if (addingBundle.isHasIouTransaction()) totalColumns++;
            if (addingBundle.isHasAgentTransaction()) totalColumns++;
            if (addingBundle.isHasChequeTransaction()) totalColumns++;
            if (addingBundle.isHasSlipTransaction()) totalColumns++;
            if (addingBundle.isHasEWalletTransaction()) totalColumns++;
            if (addingBundle.isHasPatientDepositTransaction()) totalColumns++;
            if (addingBundle.isHasPatientPointsTransaction()) totalColumns++;
            if (addingBundle.isHasOnCallTransaction()) totalColumns++;

            // Merge title across all columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, totalColumns - 1));

            // Create header row for Excel
            Row headerRow = dataSheet.createRow(startRow++);
            int colIndex = 0;

            // Base columns that are always present (bill-level details)
            headerRow.createCell(colIndex++).setCellValue("Serial");
            headerRow.createCell(colIndex++).setCellValue("Date & Time");
            headerRow.createCell(colIndex++).setCellValue("Bill No");
            headerRow.createCell(colIndex++).setCellValue("Bill Type");
            headerRow.createCell(colIndex++).setCellValue("Patient");
            headerRow.createCell(colIndex++).setCellValue("Net Total");

            // Add conditional headers based on bundle properties
            if (addingBundle.isHasCashTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cash");
            }
            if (addingBundle.isHasCardTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Card");
            }
            if (addingBundle.isHasMultiplePaymentMethodsTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Multiple Payment Methods");
            }
            if (addingBundle.isHasCreditTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Credit");
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Staff Welfare");
            }
            if (addingBundle.isHasStaffTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Staff");
            }
            if (addingBundle.isHasVoucherTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Voucher");
            }
            if (addingBundle.isHasIouTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("IOU");
            }
            if (addingBundle.isHasAgentTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Agent");
            }
            if (addingBundle.isHasChequeTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cheque");
            }
            if (addingBundle.isHasSlipTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Slip");
            }
            if (addingBundle.isHasEWalletTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("eWallet");
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Deposit");
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Points");
            }
            if (addingBundle.isHasOnCallTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Online Settlement");
            }

            // Create date-time format for Excel
            CellStyle dateTimeStyle = dataSheet.getWorkbook().createCellStyle();
            CreationHelper createHelper = dataSheet.getWorkbook().getCreationHelper();
            dateTimeStyle.setDataFormat(createHelper.createDataFormat().getFormat("dd-mmm-yy hh:mm"));

            // Create number format for currency values
            CellStyle currencyStyle = dataSheet.getWorkbook().createCellStyle();
            currencyStyle.setDataFormat(createHelper.createDataFormat().getFormat("#,##0.00"));

            // Iterate through each row of the data and add to Excel
            int serialNumber = 1;
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                colIndex = 0;

                // Serial Number
                excelRow.createCell(colIndex++).setCellValue(serialNumber++);

                // Date & Time (from bill.createdAt)
                if (row.getBill() != null && row.getBill().getCreatedAt() != null) {
                    Cell dateCell = excelRow.createCell(colIndex++);
                    dateCell.setCellValue(row.getBill().getCreatedAt());
                    dateCell.setCellStyle(dateTimeStyle);
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Bill No (from bill.deptId)
                if (row.getBill() != null && row.getBill().getDeptId() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getDeptId());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Bill Type (from bill.billTypeAtomic)
                if (row.getBill() != null && row.getBill().getBillTypeAtomic() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getBillTypeAtomic().toString());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Patient Name
                if (row.getBill() != null && row.getBill().getPatient() != null &&
                    row.getBill().getPatient().getPerson() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getPatient().getPerson().getNameWithTitle());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Net Total (from bill.netTotal)
                if (row.getBill() != null) {
                    Cell netTotalCell = excelRow.createCell(colIndex++);
                    netTotalCell.setCellValue(row.getBill().getNetTotal());
                    netTotalCell.setCellStyle(currencyStyle);
                } else {
                    excelRow.createCell(colIndex++).setCellValue(0.0);
                }

                // Add conditional payment method columns with currency formatting
                if (addingBundle.isHasCashTransaction()) {
                    Cell cashCell = excelRow.createCell(colIndex++);
                    cashCell.setCellValue(row.getCashValue());
                    cashCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasCardTransaction()) {
                    Cell cardCell = excelRow.createCell(colIndex++);
                    cardCell.setCellValue(row.getCardValue());
                    cardCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasMultiplePaymentMethodsTransaction()) {
                    Cell multipleCell = excelRow.createCell(colIndex++);
                    multipleCell.setCellValue(row.getMultiplePaymentMethodsValue());
                    multipleCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasCreditTransaction()) {
                    Cell creditCell = excelRow.createCell(colIndex++);
                    creditCell.setCellValue(row.getCreditValue());
                    creditCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasStaffWelfareTransaction()) {
                    Cell staffWelfareCell = excelRow.createCell(colIndex++);
                    staffWelfareCell.setCellValue(row.getStaffWelfareValue());
                    staffWelfareCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasStaffTransaction()) {
                    Cell staffCell = excelRow.createCell(colIndex++);
                    staffCell.setCellValue(row.getStaffValue());
                    staffCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasVoucherTransaction()) {
                    Cell voucherCell = excelRow.createCell(colIndex++);
                    voucherCell.setCellValue(row.getVoucherValue());
                    voucherCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasIouTransaction()) {
                    Cell iouCell = excelRow.createCell(colIndex++);
                    iouCell.setCellValue(row.getIouValue());
                    iouCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasAgentTransaction()) {
                    Cell agentCell = excelRow.createCell(colIndex++);
                    agentCell.setCellValue(row.getAgentValue());
                    agentCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasChequeTransaction()) {
                    Cell chequeCell = excelRow.createCell(colIndex++);
                    chequeCell.setCellValue(row.getChequeValue());
                    chequeCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasSlipTransaction()) {
                    Cell slipCell = excelRow.createCell(colIndex++);
                    slipCell.setCellValue(row.getSlipValue());
                    slipCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasEWalletTransaction()) {
                    Cell ewalletCell = excelRow.createCell(colIndex++);
                    ewalletCell.setCellValue(row.getEwalletValue());
                    ewalletCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasPatientDepositTransaction()) {
                    Cell depositCell = excelRow.createCell(colIndex++);
                    depositCell.setCellValue(row.getPatientDepositValue());
                    depositCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasPatientPointsTransaction()) {
                    Cell pointsCell = excelRow.createCell(colIndex++);
                    pointsCell.setCellValue(row.getPatientPointsValue());
                    pointsCell.setCellStyle(currencyStyle);
                }
                if (addingBundle.isHasOnCallTransaction()) {
                    Cell onlineCell = excelRow.createCell(colIndex++);
                    onlineCell.setCellValue(row.getOnlineSettlementValue());
                    onlineCell.setCellStyle(currencyStyle);
                }
            }

            // Add footer row with totals
            Row footerRow = dataSheet.createRow(startRow++);
            colIndex = 0;

            // Empty cells for Serial, Date & Time, Bill No, Bill Type, Patient
            for (int i = 0; i < 5; i++) {
                footerRow.createCell(colIndex++).setCellValue("");
            }

            // Net Total footer
            Cell netTotalFooterCell = footerRow.createCell(colIndex++);
            netTotalFooterCell.setCellValue(addingBundle.getTotal());
            netTotalFooterCell.setCellStyle(currencyStyle);

            // Add conditional payment method totals with currency formatting
            if (addingBundle.isHasCashTransaction()) {
                Cell cashTotalCell = footerRow.createCell(colIndex++);
                cashTotalCell.setCellValue(addingBundle.getCashValue());
                cashTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasCardTransaction()) {
                Cell cardTotalCell = footerRow.createCell(colIndex++);
                cardTotalCell.setCellValue(addingBundle.getCardValue());
                cardTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasMultiplePaymentMethodsTransaction()) {
                Cell multipleTotalCell = footerRow.createCell(colIndex++);
                multipleTotalCell.setCellValue(addingBundle.getMultiplePaymentMethodsValue());
                multipleTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasCreditTransaction()) {
                Cell creditTotalCell = footerRow.createCell(colIndex++);
                creditTotalCell.setCellValue(addingBundle.getCreditValue());
                creditTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                Cell staffWelfareTotalCell = footerRow.createCell(colIndex++);
                staffWelfareTotalCell.setCellValue(addingBundle.getStaffWelfareValue());
                staffWelfareTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasStaffTransaction()) {
                Cell staffTotalCell = footerRow.createCell(colIndex++);
                staffTotalCell.setCellValue(addingBundle.getStaffValue());
                staffTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasVoucherTransaction()) {
                Cell voucherTotalCell = footerRow.createCell(colIndex++);
                voucherTotalCell.setCellValue(addingBundle.getVoucherValue());
                voucherTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasIouTransaction()) {
                Cell iouTotalCell = footerRow.createCell(colIndex++);
                iouTotalCell.setCellValue(addingBundle.getIouValue());
                iouTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasAgentTransaction()) {
                Cell agentTotalCell = footerRow.createCell(colIndex++);
                agentTotalCell.setCellValue(addingBundle.getAgentValue());
                agentTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasChequeTransaction()) {
                Cell chequeTotalCell = footerRow.createCell(colIndex++);
                chequeTotalCell.setCellValue(addingBundle.getChequeValue());
                chequeTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasSlipTransaction()) {
                Cell slipTotalCell = footerRow.createCell(colIndex++);
                slipTotalCell.setCellValue(addingBundle.getSlipValue());
                slipTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasEWalletTransaction()) {
                Cell ewalletTotalCell = footerRow.createCell(colIndex++);
                ewalletTotalCell.setCellValue(addingBundle.getEwalletValue());
                ewalletTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                Cell depositTotalCell = footerRow.createCell(colIndex++);
                depositTotalCell.setCellValue(addingBundle.getPatientDepositValue());
                depositTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                Cell pointsTotalCell = footerRow.createCell(colIndex++);
                pointsTotalCell.setCellValue(addingBundle.getPatientPointsValue());
                pointsTotalCell.setCellStyle(currencyStyle);
            }
            if (addingBundle.isHasOnCallTransaction()) {
                Cell onlineTotalCell = footerRow.createCell(colIndex++);
                onlineTotalCell.setCellValue(addingBundle.getOnlineSettlementValue());
                onlineTotalCell.setCellStyle(currencyStyle);
            }

            // Auto-size columns for better readability
            for (int i = 0; i < totalColumns; i++) {
                dataSheet.autoSizeColumn(i);
            }

        } else {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across multiple columns
            dataSheet.addMergedRegion(new CellRangeAddress(
            startRow - 1,
            startRow - 1,
            0,
            10));
        }

        return startRow;
    }

    private int addDataToExcelForChannelBookingsCancellation(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        // Create title row only if there is data
        if (addingBundle.getReportTemplateRows() != null && !addingBundle.getReportTemplateRows().isEmpty()) {
            // Create title row with bundle name
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());

            // Merge title across all columns (adjust column count as needed)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 20));

            // Create header row for Excel
            Row headerRow = dataSheet.createRow(startRow++);

            // Base columns - Serial, Date & Time, Bill No, Original Bill No are always present
            String[] baseHeaders = {"Serial", "Date & Time", "Bill No", "Original Bill No"};
            int colIndex = 0;

            // Add base headers
            for (String header : baseHeaders) {
                Cell cell = headerRow.createCell(colIndex++);
                cell.setCellValue(header);
            }



            // Add Patient and Net Total columns
            headerRow.createCell(colIndex++).setCellValue("Patient");
            headerRow.createCell(colIndex++).setCellValue("Net Total");

            // Add conditional headers based on bundle properties (matching XHTML order)
            if (addingBundle.isHasCashTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cash");
            }
            if (addingBundle.isHasCardTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Card");
            }
            if (addingBundle.isHasCreditTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Credit");
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Staff Welfare");
            }
            if (addingBundle.isHasVoucherTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Voucher");
            }
            if (addingBundle.isHasIouTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("IOU");
            }
            if (addingBundle.isHasAgentTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Agent");
            }
            if (addingBundle.isHasChequeTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cheque");
            }
            if (addingBundle.isHasSlipTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Slip");
            }
            if (addingBundle.isHasEWalletTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("eWallet");
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Deposit");
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Points");
            }
            if (addingBundle.isHasOnlineSettlementTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Online Settlement");
            }

            // Iterate through each row of the data and add to Excel
            int serialNumber = 1;
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                colIndex = 0;

                // Serial number
                excelRow.createCell(colIndex++).setCellValue(serialNumber++);

                // Date & Time
                if (row.getBill() != null && row.getBill().getCreatedAt() != null) {
                    Cell dateCell = excelRow.createCell(colIndex++);
                    dateCell.setCellValue(row.getBill().getCreatedAt());
                    CellStyle dateStyle = dataSheet.getWorkbook().createCellStyle();
                        dateStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));
                        dateCell.setCellStyle(dateStyle);
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Bill No
                if (row.getBill() != null && row.getBill().getDeptId() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getDeptId());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Original Bill No
                if (row.getBill() != null && row.getBill().getBilledBill() != null &&
                        row.getBill().getBilledBill().getDeptId() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getBilledBill().getDeptId());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }


                // Patient
                if (row.getBill() != null && row.getBill().getPatient() != null &&
                        row.getBill().getPatient().getPerson() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getPatient().getPerson().getNameWithTitle());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Net Total
                if (row.getBill() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getNetTotal());
                } else {
                    excelRow.createCell(colIndex++).setCellValue(0.0);
                }

                // Add conditional payment method columns (matching XHTML order)
                if (addingBundle.isHasCashTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCashValue());
                }
                if (addingBundle.isHasCardTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCardValue());
                }
                if (addingBundle.isHasCreditTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCreditValue());
                }
                if (addingBundle.isHasStaffWelfareTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getStaffWelfareValue());
                }
                if (addingBundle.isHasVoucherTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getVoucherValue());
                }
                if (addingBundle.isHasIouTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getIouValue());
                }
                if (addingBundle.isHasAgentTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getAgentValue());
                }
                if (addingBundle.isHasChequeTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getChequeValue());
                }
                if (addingBundle.isHasSlipTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getSlipValue());
                }
                if (addingBundle.isHasEWalletTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getEwalletValue());
                }
                if (addingBundle.isHasPatientDepositTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getPatientDepositValue());
                }
                if (addingBundle.isHasPatientPointsTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getPatientPointsValue());
                }
                if (addingBundle.isHasOnlineSettlementTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getOnlineSettlementValue());
                }
            }

            // Add footer row with totals
            Row footerRow = dataSheet.createRow(startRow++);
            colIndex = 0;

            // Empty cells for Serial, Date, Bill No, Original Bill No
            for (int i = 0; i < 4; i++) {
                footerRow.createCell(colIndex++).setCellValue("");
            }



            // Empty cell for Patient
            footerRow.createCell(colIndex++).setCellValue("");

            // Net Total footer
            footerRow.createCell(colIndex++).setCellValue(addingBundle.getTotal());

            // Add conditional payment method totals (matching XHTML order)
            if (addingBundle.isHasCashTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCashValue());
            }
            if (addingBundle.isHasCardTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCardValue());
            }
            if (addingBundle.isHasCreditTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCreditValue());
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getStaffWelfareValue());
            }
            if (addingBundle.isHasVoucherTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getVoucherValue());
            }
            if (addingBundle.isHasIouTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getIouValue());
            }
            if (addingBundle.isHasAgentTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getAgentValue());
            }
            if (addingBundle.isHasChequeTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getChequeValue());
            }
            if (addingBundle.isHasSlipTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getSlipValue());
            }
            if (addingBundle.isHasEWalletTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getEwalletValue());
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getPatientDepositValue());
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getPatientPointsValue());
            }
            if (addingBundle.isHasOnlineSettlementTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getOnlineSettlementValue());
            }

        } else {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across multiple columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 10));
        }

        return startRow;
    }

    private int addDataToExcelForCollectingCentrePaymentReceive(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        // Create title row only if there is data
        if (addingBundle.getReportTemplateRows() != null && !addingBundle.getReportTemplateRows().isEmpty()) {
            // Create title row with bundle name
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());

            // Merge title across all columns (adjust column count as needed)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 18));

            // Create header row for Excel
            Row headerRow = dataSheet.createRow(startRow++);

            // Base columns that are always present (matching XHTML template)
            String[] baseHeaders = {"Serial", "Date & Time", "Bill No", "Bill Type", "Collecting Center", "Net Total"};
            int colIndex = 0;

            // Add base headers
            for (String header : baseHeaders) {
                Cell cell = headerRow.createCell(colIndex++);
                cell.setCellValue(header);
            }

            // Add conditional headers based on bundle properties (matching XHTML order)
            if (addingBundle.isHasCashTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cash");
            }
            if (addingBundle.isHasCardTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Card");
            }
            if (addingBundle.isHasCreditTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Credit");
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Staff Welfare");
            }
            if (addingBundle.isHasVoucherTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Voucher");
            }
            if (addingBundle.isHasIouTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("IOU");
            }
            if (addingBundle.isHasAgentTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Agent");
            }
            if (addingBundle.isHasChequeTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cheque");
            }
            if (addingBundle.isHasSlipTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Slip");
            }
            if (addingBundle.isHasEWalletTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("eWallet");
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Deposit");
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Points");
            }
            if (addingBundle.isHasOnCallTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Online Settlement");
            }

            // Iterate through each row of the data and add to Excel
            int serialNumber = 1;
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                colIndex = 0;

                // Serial number
                excelRow.createCell(colIndex++).setCellValue(serialNumber++);

                // Date & Time
                if (row.getBill() != null && row.getBill().getCreatedAt() != null) {
                    Cell dateCell = excelRow.createCell(colIndex++);
                    dateCell.setCellValue(row.getBill().getCreatedAt());
                    CellStyle dateStyle = dataSheet.getWorkbook().createCellStyle();
                    dateStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));
                    dateCell.setCellStyle(dateStyle);
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Bill No
                if (row.getBill() != null && row.getBill().getDeptId() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getDeptId());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Bill Type
                if (row.getBill() != null && row.getBill().getBillTypeAtomic() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getBillTypeAtomic().toString());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Collecting Center
                if (row.getBill() != null && row.getBill().getFromInstitution() != null) {
                    String code = row.getBill().getFromInstitution().getCode();
                    String name = row.getBill().getFromInstitution().getName();
                    String value = (code != null ? code : "") + " - " + (name != null ? name : "");
                    excelRow.createCell(colIndex++).setCellValue(value);
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }


                // Net Total
                if (row.getBill() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getNetTotal());
                } else {
                    excelRow.createCell(colIndex++).setCellValue(0.0);
                }

                // Add conditional payment method columns (matching XHTML order)
                if (addingBundle.isHasCashTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCashValue());
                }
                if (addingBundle.isHasCardTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCardValue());
                }
                if (addingBundle.isHasCreditTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCreditValue());
                }
                if (addingBundle.isHasStaffWelfareTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getStaffWelfareValue());
                }
                if (addingBundle.isHasVoucherTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getVoucherValue());
                }
                if (addingBundle.isHasIouTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getIouValue());
                }
                if (addingBundle.isHasAgentTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getAgentValue());
                }
                if (addingBundle.isHasChequeTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getChequeValue());
                }
                if (addingBundle.isHasSlipTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getSlipValue());
                }
                if (addingBundle.isHasEWalletTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getEwalletValue());
                }
                if (addingBundle.isHasPatientDepositTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getPatientDepositValue());
                }
                if (addingBundle.isHasPatientPointsTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getPatientPointsValue());
                }
                if (addingBundle.isHasOnCallTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getOnlineSettlementValue());
                }
            }

            // Add footer row with totals
            Row footerRow = dataSheet.createRow(startRow++);
            colIndex = 0;

            // Empty cells for Serial, Date, Bill No, Bill Type, Patient
            for (int i = 0; i < 5; i++) {
                footerRow.createCell(colIndex++).setCellValue("");
            }

            // Net Total footer
            footerRow.createCell(colIndex++).setCellValue(addingBundle.getTotal());

            // Add conditional payment method totals (matching XHTML order)
            if (addingBundle.isHasCashTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCashValue());
            }
            if (addingBundle.isHasCardTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCardValue());
            }
            if (addingBundle.isHasCreditTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCreditValue());
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getStaffWelfareValue());
            }
            if (addingBundle.isHasVoucherTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getVoucherValue());
            }
            if (addingBundle.isHasIouTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getIouValue());
            }
            if (addingBundle.isHasAgentTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getAgentValue());
            }
            if (addingBundle.isHasChequeTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getChequeValue());
            }
            if (addingBundle.isHasSlipTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getSlipValue());
            }
            if (addingBundle.isHasEWalletTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getEwalletValue());
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getPatientDepositValue());
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getPatientPointsValue());
            }
            if (addingBundle.isHasOnCallTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getOnlineSettlementValue());
            }

        } else {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across multiple columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 10));
        }

        return startRow;
    }

    private int addDataToExcelForCreditCompanyPaymentOPCancel(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        // Create title row only if there is data
        if (addingBundle.getReportTemplateRows() != null && !addingBundle.getReportTemplateRows().isEmpty()) {
            // Create title row with bundle name
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());

            // Merge title across all columns (adjust column count as needed)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 18));

            // Create header row for Excel
            Row headerRow = dataSheet.createRow(startRow++);

            // Base columns that are always present (matching XHTML template)
            String[] baseHeaders = {"Serial", "Date & Time", "Bill No", "Bill Type", "Patient", "Net Total"};
            int colIndex = 0;

            // Add base headers
            for (String header : baseHeaders) {
                Cell cell = headerRow.createCell(colIndex++);
                cell.setCellValue(header);
            }

            // Add conditional headers based on bundle properties (matching XHTML order)
            if (addingBundle.isHasCashTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cash");
            }
            if (addingBundle.isHasCardTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Card");
            }
            if (addingBundle.isHasCreditTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Credit");
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Staff Welfare");
            }
            if (addingBundle.isHasVoucherTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Voucher");
            }
            if (addingBundle.isHasIouTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("IOU");
            }
            if (addingBundle.isHasAgentTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Agent");
            }
            if (addingBundle.isHasChequeTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cheque");
            }
            if (addingBundle.isHasSlipTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Slip");
            }
            if (addingBundle.isHasEWalletTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("eWallet");
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Deposit");
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Points");
            }
            if (addingBundle.isHasOnCallTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Online Settlement");
            }

            // Iterate through each row of the data and add to Excel
            int serialNumber = 1;
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                colIndex = 0;

                // Serial number
                excelRow.createCell(colIndex++).setCellValue(serialNumber++);

                // Date & Time
                if (row.getBill() != null && row.getBill().getCreatedAt() != null) {
                    Cell dateCell = excelRow.createCell(colIndex++);
                    dateCell.setCellValue(row.getBill().getCreatedAt());
                    CellStyle dateStyle = dataSheet.getWorkbook().createCellStyle();
                    dateStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));
                    dateCell.setCellStyle(dateStyle);
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Bill No
                if (row.getBill() != null && row.getBill().getDeptId() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getDeptId());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Bill Type
                if (row.getBill() != null && row.getBill().getBillTypeAtomic() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getBillTypeAtomic().toString());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Patient
                if (row.getBill() != null && row.getBill().getPatient() != null &&
                        row.getBill().getPatient().getPerson() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getPatient().getPerson().getNameWithTitle());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Net Total
                if (row.getBill() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getNetTotal());
                } else {
                    excelRow.createCell(colIndex++).setCellValue(0.0);
                }

                // Add conditional payment method columns (matching XHTML order)
                if (addingBundle.isHasCashTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCashValue());
                }
                if (addingBundle.isHasCardTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCardValue());
                }
                if (addingBundle.isHasCreditTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCreditValue());
                }
                if (addingBundle.isHasStaffWelfareTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getStaffWelfareValue());
                }
                if (addingBundle.isHasVoucherTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getVoucherValue());
                }
                if (addingBundle.isHasIouTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getIouValue());
                }
                if (addingBundle.isHasAgentTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getAgentValue());
                }
                if (addingBundle.isHasChequeTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getChequeValue());
                }
                if (addingBundle.isHasSlipTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getSlipValue());
                }
                if (addingBundle.isHasEWalletTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getEwalletValue());
                }
                if (addingBundle.isHasPatientDepositTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getPatientDepositValue());
                }
                if (addingBundle.isHasPatientPointsTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getPatientPointsValue());
                }
                if (addingBundle.isHasOnCallTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getOnlineSettlementValue());
                }
            }

            // Add footer row with totals
            Row footerRow = dataSheet.createRow(startRow++);
            colIndex = 0;

            // Empty cells for Serial, Date, Bill No, Bill Type, Patient
            for (int i = 0; i < 5; i++) {
                footerRow.createCell(colIndex++).setCellValue("");
            }

            // Net Total footer
            footerRow.createCell(colIndex++).setCellValue(addingBundle.getTotal());

            // Add conditional payment method totals (matching XHTML order)
            if (addingBundle.isHasCashTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCashValue());
            }
            if (addingBundle.isHasCardTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCardValue());
            }
            if (addingBundle.isHasCreditTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCreditValue());
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getStaffWelfareValue());
            }
            if (addingBundle.isHasVoucherTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getVoucherValue());
            }
            if (addingBundle.isHasIouTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getIouValue());
            }
            if (addingBundle.isHasAgentTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getAgentValue());
            }
            if (addingBundle.isHasChequeTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getChequeValue());
            }
            if (addingBundle.isHasSlipTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getSlipValue());
            }
            if (addingBundle.isHasEWalletTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getEwalletValue());
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getPatientDepositValue());
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getPatientPointsValue());
            }
            if (addingBundle.isHasOnCallTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getOnlineSettlementValue());
            }

        } else {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across multiple columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 10));
        }

        return startRow;
    }

    private int addDataToExcelForCreditCompanyPaymentOPReceive(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        // Create title row only if there is data
        if (addingBundle.getReportTemplateRows() != null && !addingBundle.getReportTemplateRows().isEmpty()) {
            // Create title row with bundle name
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());

            // Merge title across all columns (adjust column count as needed)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 18));

            // Create header row for Excel
            Row headerRow = dataSheet.createRow(startRow++);

            // Base columns that are always present (matching XHTML template)
            String[] baseHeaders = {"Serial", "Date & Time", "Bill No*", "Bill Type", "Net Total"};
            int colIndex = 0;

            // Add base headers
            for (String header : baseHeaders) {
                Cell cell = headerRow.createCell(colIndex++);
                cell.setCellValue(header);
            }

            // Add conditional headers based on bundle properties (matching XHTML order)
            if (addingBundle.isHasCashTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cash");
            }
            if (addingBundle.isHasCardTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Card");
            }
            if (addingBundle.isHasCreditTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Credit");
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Staff Welfare");
            }
            if (addingBundle.isHasVoucherTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Voucher");
            }
            if (addingBundle.isHasIouTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("IOU");
            }
            if (addingBundle.isHasAgentTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Agent");
            }
            if (addingBundle.isHasChequeTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cheque");
            }
            if (addingBundle.isHasSlipTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Slip");
            }
            if (addingBundle.isHasEWalletTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("eWallet");
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Deposit");
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Points");
            }
            if (addingBundle.isHasOnCallTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Online Settlement");
            }

            // Iterate through each row of the data and add to Excel
            int serialNumber = 1;
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                colIndex = 0;

                // Serial number
                excelRow.createCell(colIndex++).setCellValue(serialNumber++);

                // Date & Time
                if (row.getBill() != null && row.getBill().getCreatedAt() != null) {
                    Cell dateCell = excelRow.createCell(colIndex++);
                    dateCell.setCellValue(row.getBill().getCreatedAt());
                    CellStyle dateStyle = dataSheet.getWorkbook().createCellStyle();
                    dateStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));
                    dateCell.setCellStyle(dateStyle);
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Bill No*
                if (row.getBill() != null && row.getBill().getDeptId() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getDeptId());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Bill Type
                if (row.getBill() != null && row.getBill().getBillTypeAtomic() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getBillTypeAtomic().toString());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Net Total
                if (row.getBill() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getNetTotal());
                } else {
                    excelRow.createCell(colIndex++).setCellValue(0.0);
                }

                // Add conditional payment method columns (matching XHTML order)
                if (addingBundle.isHasCashTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCashValue());
                }
                if (addingBundle.isHasCardTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCardValue());
                }
                if (addingBundle.isHasCreditTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCreditValue());
                }
                if (addingBundle.isHasStaffWelfareTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getStaffWelfareValue());
                }
                if (addingBundle.isHasVoucherTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getVoucherValue());
                }
                if (addingBundle.isHasIouTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getIouValue());
                }
                if (addingBundle.isHasAgentTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getAgentValue());
                }
                if (addingBundle.isHasChequeTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getChequeValue());
                }
                if (addingBundle.isHasSlipTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getSlipValue());
                }
                if (addingBundle.isHasEWalletTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getEwalletValue());
                }
                if (addingBundle.isHasPatientDepositTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getPatientDepositValue());
                }
                if (addingBundle.isHasPatientPointsTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getPatientPointsValue());
                }
                if (addingBundle.isHasOnCallTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getOnlineSettlementValue());
                }
            }

            // Add footer row with totals
            Row footerRow = dataSheet.createRow(startRow++);
            colIndex = 0;

            // Empty cells for Serial, Date, Bill No*, Bill Type
            for (int i = 0; i < 4; i++) {
                footerRow.createCell(colIndex++).setCellValue("");
            }

            // Net Total footer
            footerRow.createCell(colIndex++).setCellValue(addingBundle.getTotal());

            // Add conditional payment method totals (matching XHTML order)
            if (addingBundle.isHasCashTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCashValue());
            }
            if (addingBundle.isHasCardTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCardValue());
            }
            if (addingBundle.isHasCreditTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCreditValue());
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getStaffWelfareValue());
            }
            if (addingBundle.isHasVoucherTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getVoucherValue());
            }
            if (addingBundle.isHasIouTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getIouValue());
            }
            if (addingBundle.isHasAgentTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getAgentValue());
            }
            if (addingBundle.isHasChequeTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getChequeValue());
            }
            if (addingBundle.isHasSlipTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getSlipValue());
            }
            if (addingBundle.isHasEWalletTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getEwalletValue());
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getPatientDepositValue());
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getPatientPointsValue());
            }
            if (addingBundle.isHasOnCallTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getOnlineSettlementValue());
            }

        } else {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across multiple columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 10));
        }

        return startRow;
    }

    private int addDataToExcelForProfessionalPaymentsOPD(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        // Create title row only if there is data
        if (addingBundle.getReportTemplateRows() != null && !addingBundle.getReportTemplateRows().isEmpty()) {
            // Create title row with bundle name
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());

            // Merge title across all columns (adjust column count as needed)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 18));

            // Create header row for Excel
            Row headerRow = dataSheet.createRow(startRow++);

            // Base columns that are always present (matching XHTML template)
            String[] baseHeaders = {"Serial", "Date & Time", "Bill No", "Doctor", "Net Total"};
            int colIndex = 0;

            // Add base headers
            for (String header : baseHeaders) {
                Cell cell = headerRow.createCell(colIndex++);
                cell.setCellValue(header);
            }

            // Add conditional headers based on bundle properties (matching XHTML order)
            if (addingBundle.isHasCashTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cash");
            }
            if (addingBundle.isHasCardTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Card");
            }
            if (addingBundle.isHasCreditTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Credit");
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Staff Welfare");
            }
            if (addingBundle.isHasVoucherTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Voucher");
            }
            if (addingBundle.isHasIouTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("IOU");
            }
            if (addingBundle.isHasAgentTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Agent");
            }
            if (addingBundle.isHasChequeTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cheque");
            }
            if (addingBundle.isHasSlipTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Slip");
            }
            if (addingBundle.isHasEWalletTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("eWallet");
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Deposit");
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Points");
            }
            if (addingBundle.isHasOnCallTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Online Settlement");
            }

            // Iterate through each row of the data and add to Excel
            int serialNumber = 1;
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                colIndex = 0;

                // Serial number
                excelRow.createCell(colIndex++).setCellValue(serialNumber++);

                // Date & Time
                if (row.getBill() != null && row.getBill().getCreatedAt() != null) {
                    Cell dateCell = excelRow.createCell(colIndex++);
                    dateCell.setCellValue(row.getBill().getCreatedAt());
                    CellStyle dateStyle = dataSheet.getWorkbook().createCellStyle();
                    dateStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));
                    dateCell.setCellStyle(dateStyle);
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Bill No
                if (row.getBill() != null && row.getBill().getDeptId() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getDeptId());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Doctor (instead of Patient, and instead of Bill Type which is hidden)
                if (row.getBill() != null && row.getBill().getStaff() != null &&
                        row.getBill().getStaff().getPerson() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getStaff().getPerson().getNameWithTitle());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Net Total
                if (row.getBill() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getNetTotal());
                } else {
                    excelRow.createCell(colIndex++).setCellValue(0.0);
                }

                // Add conditional payment method columns (matching XHTML order)
                if (addingBundle.isHasCashTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCashValue());
                }
                if (addingBundle.isHasCardTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCardValue());
                }
                if (addingBundle.isHasCreditTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCreditValue());
                }
                if (addingBundle.isHasStaffWelfareTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getStaffWelfareValue());
                }
                if (addingBundle.isHasVoucherTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getVoucherValue());
                }
                if (addingBundle.isHasIouTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getIouValue());
                }
                if (addingBundle.isHasAgentTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getAgentValue());
                }
                if (addingBundle.isHasChequeTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getChequeValue());
                }
                if (addingBundle.isHasSlipTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getSlipValue());
                }
                if (addingBundle.isHasEWalletTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getEwalletValue());
                }
                if (addingBundle.isHasPatientDepositTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getPatientDepositValue());
                }
                if (addingBundle.isHasPatientPointsTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getPatientPointsValue());
                }
                if (addingBundle.isHasOnCallTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getOnlineSettlementValue());
                }
            }

            // Add footer row with totals
            Row footerRow = dataSheet.createRow(startRow++);
            colIndex = 0;

            // Empty cells for Serial, Date, Bill No, Doctor
            for (int i = 0; i < 4; i++) {
                footerRow.createCell(colIndex++).setCellValue("");
            }

            // Net Total footer
            footerRow.createCell(colIndex++).setCellValue(addingBundle.getTotal());

            // Add conditional payment method totals (matching XHTML order)
            if (addingBundle.isHasCashTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCashValue());
            }
            if (addingBundle.isHasCardTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCardValue());
            }
            if (addingBundle.isHasCreditTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCreditValue());
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getStaffWelfareValue());
            }
            if (addingBundle.isHasVoucherTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getVoucherValue());
            }
            if (addingBundle.isHasIouTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getIouValue());
            }
            if (addingBundle.isHasAgentTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getAgentValue());
            }
            if (addingBundle.isHasChequeTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getChequeValue());
            }
            if (addingBundle.isHasSlipTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getSlipValue());
            }
            if (addingBundle.isHasEWalletTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getEwalletValue());
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getPatientDepositValue());
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getPatientPointsValue());
            }
            if (addingBundle.isHasOnCallTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getOnlineSettlementValue());
            }

        } else {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across multiple columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 10));
        }

        return startRow;
    }

    private int addDataToExcelForpharmacyServiceCancellations(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        // Create title row only if there is data
        if (addingBundle.getReportTemplateRows() != null && !addingBundle.getReportTemplateRows().isEmpty()) {
            // Create title row with name and total
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());
            Cell totalCell = titleRow.createCell(5); // Assuming 6th column is for total
            totalCell.setCellValue(addingBundle.getTotal()); // Assuming getTotal() returns formatted string

            // Merge title across all columns except the last (for total)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 4));

            // Create header row for Excel
            Row headerRow = dataSheet.createRow(startRow++);
            String[] columnHeaders = {
                    "Serial", "Date / Time", "Bill No", "Bill Type",
                    "Patient", "Net Total"
            };
            for (int i = 0; i < columnHeaders.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(columnHeaders[i]);
            }

            // Iterate through each row of the data and add to Excel
            int serialNumber = 1;


            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                String categoryOrItem = row.getCategory() != null ? row.getCategory().getName() : "";
                String itemName = row.getItem() != null ? row.getItem().getName() : "";

                // Serial number
                excelRow.createCell(0).setCellValue(serialNumber++);
                Cell dateCell = excelRow.createCell(1);
                dateCell.setCellValue(row.getBill().getCreatedAt());
                CellStyle dateStyle = dataSheet.getWorkbook().createCellStyle();
                dateStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));
                dateCell.setCellStyle(dateStyle);
                excelRow.createCell(2).setCellValue(row.getBill().getInsId());
                excelRow.createCell(3).setCellValue(row.getBill().getBillTypeAtomic().toString());
                excelRow.createCell(4).setCellValue(row.getBill().getPatient().getPerson().getNameWithTitle());
                excelRow.createCell(5).setCellValue(row.getBill().getNetTotal());
            }
            // Add footer row with total (only for Net Total column)
            Row footerRow = dataSheet.createRow(startRow++);

            // Empty cells for Serial, Date, Bill No, Bill Type, Patient
            for (int i = 0; i < 5; i++) {
                footerRow.createCell(i).setCellValue("");
            }

            // Net Total footer
            footerRow.createCell(5).setCellValue(addingBundle.getTotal());


        } else {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across all columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 6));
        }

        return startRow;
    }

    private int addDataToExcelForopdServiceBilled(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        // Create title row only if there is data
        if (addingBundle.getReportTemplateRows() != null && !addingBundle.getReportTemplateRows().isEmpty()) {
            // Create title row with bundle name
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());

            // Merge title across all columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 18));

            // Create header row for Excel
            Row headerRow = dataSheet.createRow(startRow++);

            // Base columns that are always present
            String[] baseHeaders = {"Serial", "Date & Time", "Bill No", "Bill Type", "Patient", "Net Total"};
            int colIndex = 0;

            // Add base headers
            for (String header : baseHeaders) {
                Cell cell = headerRow.createCell(colIndex++);
                cell.setCellValue(header);
            }

            // Add conditional headers based on bundle properties
            if (addingBundle.isHasCashTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cash");
            }
            if (addingBundle.isHasCardTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Card");
            }
            if (addingBundle.isHasCreditTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Credit");
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Staff Welfare");
            }
            if (addingBundle.isHasVoucherTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Voucher");
            }
            if (addingBundle.isHasIouTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("IOU");
            }
            if (addingBundle.isHasAgentTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Agent");
            }
            if (addingBundle.isHasChequeTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Cheque");
            }
            if (addingBundle.isHasSlipTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Slip");
            }
            if (addingBundle.isHasEWalletTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("eWallet");
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Deposit");
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Patient Points");
            }
            if (addingBundle.isHasOnCallTransaction()) {
                headerRow.createCell(colIndex++).setCellValue("Online Settlement");
            }

            // Iterate through each row of the data and add to Excel
            int serialNumber = 1;
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                colIndex = 0;

                // Serial number
                excelRow.createCell(colIndex++).setCellValue(serialNumber++);

                // Date & Time
                if (row.getBill() != null && row.getBill().getCreatedAt() != null) {
                    Cell dateCell = excelRow.createCell(colIndex++);
                    dateCell.setCellValue(row.getBill().getCreatedAt());
                    CellStyle dateStyle = dataSheet.getWorkbook().createCellStyle();
                    dateStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));
                    dateCell.setCellStyle(dateStyle);
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Bill No
                if (row.getBill() != null && row.getBill().getDeptId() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getDeptId());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Bill Type
                if (row.getBill() != null && row.getBill().getBillTypeAtomic() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getBillTypeAtomic().toString());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Patient
                if (row.getBill() != null && row.getBill().getPatient() != null &&
                        row.getBill().getPatient().getPerson() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getPatient().getPerson().getNameWithTitle());
                } else {
                    excelRow.createCell(colIndex++).setCellValue("");
                }

                // Net Total
                if (row.getBill() != null) {
                    excelRow.createCell(colIndex++).setCellValue(row.getBill().getNetTotal());
                } else {
                    excelRow.createCell(colIndex++).setCellValue(0.0);
                }

                // Add conditional payment method columns
                if (addingBundle.isHasCashTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCashValue());
                }
                if (addingBundle.isHasCardTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCardValue());
                }
                if (addingBundle.isHasCreditTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getCreditValue());
                }
                if (addingBundle.isHasStaffWelfareTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getStaffWelfareValue());
                }
                if (addingBundle.isHasVoucherTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getVoucherValue());
                }
                if (addingBundle.isHasIouTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getIouValue());
                }
                if (addingBundle.isHasAgentTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getAgentValue());
                }
                if (addingBundle.isHasChequeTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getChequeValue());
                }
                if (addingBundle.isHasSlipTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getSlipValue());
                }
                if (addingBundle.isHasEWalletTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getEwalletValue());
                }
                if (addingBundle.isHasPatientDepositTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getPatientDepositValue());
                }
                if (addingBundle.isHasPatientPointsTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getPatientPointsValue());
                }
                if (addingBundle.isHasOnCallTransaction()) {
                    excelRow.createCell(colIndex++).setCellValue(row.getOnlineSettlementValue());
                }
            }

            // Add footer row with totals
            Row footerRow = dataSheet.createRow(startRow++);
            colIndex = 0;

            // Empty cells for Serial, Date, Bill No, Bill Type, Patient
            for (int i = 0; i < 5; i++) {
                footerRow.createCell(colIndex++).setCellValue("");
            }

            // Net Total footer
            footerRow.createCell(colIndex++).setCellValue(addingBundle.getTotal());

            // Add conditional payment method totals
            if (addingBundle.isHasCashTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCashValue());
            }
            if (addingBundle.isHasCardTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCardValue());
            }
            if (addingBundle.isHasCreditTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getCreditValue());
            }
            if (addingBundle.isHasStaffWelfareTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getStaffWelfareValue());
            }
            if (addingBundle.isHasVoucherTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getVoucherValue());
            }
            if (addingBundle.isHasIouTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getIouValue());
            }
            if (addingBundle.isHasAgentTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getAgentValue());
            }
            if (addingBundle.isHasChequeTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getChequeValue());
            }
            if (addingBundle.isHasSlipTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getSlipValue());
            }
            if (addingBundle.isHasEWalletTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getEwalletValue());
            }
            if (addingBundle.isHasPatientDepositTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getPatientDepositValue());
            }
            if (addingBundle.isHasPatientPointsTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getPatientPointsValue());
            }
            if (addingBundle.isHasOnCallTransaction()) {
                footerRow.createCell(colIndex++).setCellValue(addingBundle.getOnlineSettlementValue());
            }

        } else {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across multiple columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 10));
        }

        return startRow;
    }

    private int addDataToExcelForNetCashPlusCreditBundle(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        // Row above for visual separation (mimicking <hr/>)
        Row upperSeparatorRow = dataSheet.createRow(startRow++);
        upperSeparatorRow.createCell(0).setCellValue(""); // Empty cell, you can optionally format it as a visual separator
        dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));

        // Create a title row for the report name and total
        Row titleRow = dataSheet.createRow(startRow++);
        Cell titleCell = titleRow.createCell(0);
        titleCell.setCellValue(addingBundle.getName());  // Bundle name

        Cell totalCell = titleRow.createCell(5); // Total in the sixth column
        totalCell.setCellValue(addingBundle.getTotal());  // Total value
        // Merge cells for the title, leaving the last one for the total
        dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 4));

        // Row below for visual separation (mimicking <hr/>)
        Row lowerSeparatorRow = dataSheet.createRow(startRow++);
        lowerSeparatorRow.createCell(0).setCellValue(""); // Empty cell, can be formatted as a visual separator
        dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));

        // Adjust column widths to maintain uniform appearance
        for (int i = 0; i < 6; i++) {
            dataSheet.autoSizeColumn(i);
        }

        return startRow;
    }

    // TODO(body: retention_unresolved_qualified_name)
    private int addDataToExcelForCollectionForTheDay(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addDataToExcelForCollectionForTheDay — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private int addDataToExcelForDailyReturnNetCash(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addDataToExcelForDailyReturnNetCash — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private int addDataToExcelForTitleBundle(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addDataToExcelForTitleBundle — see lower::lir's module docs");
    }

    private int addDataToExcelForCreditCards(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across all columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 6));
        } else {
            // Create a title row for the report name and total
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());
            Cell totalCell = titleRow.createCell(6); // Total is in the seventh column
            totalCell.setCellValue(addingBundle.getTotal());

            // Merge title across all columns except the last (for total)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));

            // Create header row for Excel only when there is data
            Row headerRow = dataSheet.createRow(startRow++);
            String[] columnHeaders = {"Bill No", "Bill Class", "Bill Type", "Card Ref. Number", "Bank", "Reference Bill", "Fee"};
            for (int i = 0; i < columnHeaders.length; i++) {
                Cell headerCell = headerRow.createCell(i);
                headerCell.setCellValue(columnHeaders[i]);
            }

            // Populate data rows
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);

                // First column: Bill No
                Cell billNoCell = excelRow.createCell(0);
                billNoCell.setCellValue(row.getPayment() != null && row.getPayment().getBill() != null ? row.getPayment().getBill().getDeptId() : "N/A");

                // Second column: Bill Class
                Cell billClassCell = excelRow.createCell(1);
                billClassCell.setCellValue(row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getBillClassType() != null ? row.getPayment().getBill().getBillClassType().toString() : "N/A");

                // Third column: Bill Type
                Cell billTypeCell = excelRow.createCell(2);
                billTypeCell.setCellValue(row.getPayment() != null && row.getPayment().getBill() != null ? row.getPayment().getBill().getCreatedAt().toString() : "N/A");  // Assuming createdAt is a date

                // Fourth column: Card Ref. Number
                Cell cardRefCell = excelRow.createCell(3);
                cardRefCell.setCellValue(row.getPayment() != null ? row.getPayment().getCreditCardRefNo() : "N/A");

                // Fifth column: Bank
                Cell bankCell = excelRow.createCell(4);
                bankCell.setCellValue(row.getPayment() != null && row.getPayment().getBank() != null ? row.getPayment().getBank().getName() : "N/A");

                // Sixth column: Reference Bill
                Cell refBillCell = excelRow.createCell(5);
                refBillCell.setCellValue(row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getBackwardReferenceBill() != null ? row.getPayment().getBill().getBackwardReferenceBill().getDeptId() : "N/A");

                // Seventh column: Fee
                Cell feeCell = excelRow.createCell(6);
                feeCell.setCellValue(row.getPayment() != null ? row.getPayment().getPaidValue() : 0.0);
                CellStyle feeStyle = dataSheet.getWorkbook().createCellStyle();
                CreationHelper createHelper = dataSheet.getWorkbook().getCreationHelper();
                feeStyle.setDataFormat(createHelper.createDataFormat().getFormat("#,##0.00"));
                feeCell.setCellStyle(feeStyle);
            }
        }

        // Adjust column widths to fit the content
        for (int i = 0; i < 7; i++) {
            dataSheet.autoSizeColumn(i);
        }

        return startRow;
    }

    private int addDataToExcelForChequePayments(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        CellStyle numberStyle = dataSheet.getWorkbook().createCellStyle();
        numberStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("#,##0.00"));

        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + addingBundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 6));
        } else {
            Row titleRow = dataSheet.createRow(startRow++);
            titleRow.createCell(0).setCellValue(addingBundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));
            Cell totalCell = titleRow.createCell(6);
            totalCell.setCellValue(addingBundle.getTotal());
            totalCell.setCellStyle(numberStyle);

            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Bill No", "Date & Time", "Patient", "Cheque No", "Cheque Date", "Bank", "Cheque Value"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            CellStyle dateTimeStyle = dataSheet.getWorkbook().createCellStyle();
            dateTimeStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));
            CellStyle dateStyle = dataSheet.getWorkbook().createCellStyle();
            dateStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd"));

            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);

                excelRow.createCell(0).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null
                                ? row.getPayment().getBill().getDeptId() : "");

                Cell dtCell = excelRow.createCell(1);
                if (row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getCreatedAt() != null) {
                    dtCell.setCellValue(row.getPayment().getBill().getCreatedAt());
                    dtCell.setCellStyle(dateTimeStyle);
                }

                excelRow.createCell(2).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatient() != null
                                && row.getPayment().getBill().getPatient().getPerson() != null
                                ? row.getPayment().getBill().getPatient().getPerson().getName() : "");

                excelRow.createCell(3).setCellValue(
                        row.getPayment() != null && row.getPayment().getReferenceNo() != null
                                ? row.getPayment().getReferenceNo() : "");

                Cell chqDateCell = excelRow.createCell(4);
                if (row.getPayment() != null && row.getPayment().getChequeDate() != null) {
                    chqDateCell.setCellValue(row.getPayment().getChequeDate());
                    chqDateCell.setCellStyle(dateStyle);
                }

                excelRow.createCell(5).setCellValue(
                        row.getPayment() != null && row.getPayment().getBank() != null
                                ? row.getPayment().getBank().getName() : "");

                Cell valueCell = excelRow.createCell(6);
                if (row.getPayment() != null) {
                    valueCell.setCellValue(row.getPayment().getPaidValue());
                }
                valueCell.setCellStyle(numberStyle);
            }
        }

        return startRow;
    }

    private int addDataToExcelForEwalletPayments(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        CellStyle numberStyle = dataSheet.getWorkbook().createCellStyle();
        numberStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("#,##0.00"));

        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + addingBundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));
        } else {
            Row titleRow = dataSheet.createRow(startRow++);
            titleRow.createCell(0).setCellValue(addingBundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 4));
            Cell totalCell = titleRow.createCell(5);
            totalCell.setCellValue(addingBundle.getTotal());
            totalCell.setCellStyle(numberStyle);

            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Bill No", "Date & Time", "Patient", "eWallet Provider", "Transaction Ref", "eWallet Value"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            CellStyle dateTimeStyle = dataSheet.getWorkbook().createCellStyle();
            dateTimeStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));

            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);

                excelRow.createCell(0).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null
                                ? row.getPayment().getBill().getDeptId() : "");

                Cell dtCell = excelRow.createCell(1);
                if (row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getCreatedAt() != null) {
                    dtCell.setCellValue(row.getPayment().getBill().getCreatedAt());
                    dtCell.setCellStyle(dateTimeStyle);
                }

                excelRow.createCell(2).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatient() != null
                                && row.getPayment().getBill().getPatient().getPerson() != null
                                ? row.getPayment().getBill().getPatient().getPerson().getName() : "");

                excelRow.createCell(3).setCellValue(
                        row.getPayment() != null && row.getPayment().getBank() != null
                                ? row.getPayment().getBank().getName() : "");

                excelRow.createCell(4).setCellValue(
                        row.getPayment() != null && row.getPayment().getReferenceNo() != null
                                ? row.getPayment().getReferenceNo() : "");

                Cell valueCell = excelRow.createCell(5);
                if (row.getPayment() != null) {
                    valueCell.setCellValue(row.getPayment().getPaidValue());
                }
                valueCell.setCellStyle(numberStyle);
            }
        }

        return startRow;
    }

    private int addDataToExcelForSlipPayments(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        CellStyle numberStyle = dataSheet.getWorkbook().createCellStyle();
        numberStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("#,##0.00"));

        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + addingBundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));
        } else {
            Row titleRow = dataSheet.createRow(startRow++);
            titleRow.createCell(0).setCellValue(addingBundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 4));
            Cell totalCell = titleRow.createCell(5);
            totalCell.setCellValue(addingBundle.getTotal());
            totalCell.setCellStyle(numberStyle);

            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Bill No", "Date & Time", "Patient", "Slip Number", "Bank/Institution", "Fee"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            CellStyle dateTimeStyle = dataSheet.getWorkbook().createCellStyle();
            dateTimeStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));

            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);

                excelRow.createCell(0).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null
                                ? row.getPayment().getBill().getDeptId() : "");

                Cell dtCell = excelRow.createCell(1);
                if (row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getCreatedAt() != null) {
                    dtCell.setCellValue(row.getPayment().getBill().getCreatedAt());
                    dtCell.setCellStyle(dateTimeStyle);
                }

                excelRow.createCell(2).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatient() != null
                                && row.getPayment().getBill().getPatient().getPerson() != null
                                ? row.getPayment().getBill().getPatient().getPerson().getName() : "");

                excelRow.createCell(3).setCellValue(
                        row.getPayment() != null && row.getPayment().getReferenceNo() != null
                                ? row.getPayment().getReferenceNo() : "");

                excelRow.createCell(4).setCellValue(
                        row.getPayment() != null && row.getPayment().getBank() != null
                                ? row.getPayment().getBank().getName() : "");

                Cell valueCell = excelRow.createCell(5);
                if (row.getPayment() != null) {
                    valueCell.setCellValue(row.getPayment().getPaidValue());
                }
                valueCell.setCellStyle(numberStyle);
            }
        }

        return startRow;
    }

    private int addDataToExcelForProfessionalPayments(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across all columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 2));
        } else {
            // Create a title row for the report name and total
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());
            Cell totalCell = titleRow.createCell(2); // Total is in the third column
            totalCell.setCellValue(addingBundle.getTotal());

            // Merge title across all columns except the last (for total)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 1));

            // Create header row for Excel only when there is data
            Row headerRow = dataSheet.createRow(startRow++);
            String[] columnHeaders = {"Bill No", "Professional", "Fee"};
            for (int i = 0; i < columnHeaders.length; i++) {
                Cell headerCell = headerRow.createCell(i);
                headerCell.setCellValue(columnHeaders[i]);
            }

            // Populate data rows
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);

                // First column: Bill No
                Cell billNoCell = excelRow.createCell(0);
                billNoCell.setCellValue(row.getBill() != null ? row.getBill().getDeptId() : "N/A");

                // Second column: Professional
                Cell professionalCell = excelRow.createCell(1);
                professionalCell.setCellValue(row.getBill() != null && row.getBill().getStaff() != null && row.getBill().getStaff().getPerson() != null ? row.getBill().getStaff().getPerson().getNameWithTitle() : "N/A");

                // Third column: Fee
                Cell feeCell = excelRow.createCell(2);
                feeCell.setCellValue(row.getBill() != null ? row.getBill().getNetTotal() : 0.0);
                CellStyle feeStyle = dataSheet.getWorkbook().createCellStyle();
                CreationHelper createHelper = dataSheet.getWorkbook().getCreationHelper();
                feeStyle.setDataFormat(createHelper.createDataFormat().getFormat("#,##0.00"));
                feeCell.setCellStyle(feeStyle);
            }
        }

        // Adjust column widths to fit the content
        for (int i = 0; i < 3; i++) {
            dataSheet.autoSizeColumn(i);
        }

        return startRow;
    }

    private int addDataToExcelForPettyCashPayments(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across all columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));
        } else {
            // Create a title row for the report name and total
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());
            Cell totalCell = titleRow.createCell(5); // Total is in the sixth column
            totalCell.setCellValue(addingBundle.getTotal());

            // Merge title across all columns except the last (for total)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 4));

            // Create header row for Excel only when there is data
            Row headerRow = dataSheet.createRow(startRow++);
            String[] columnHeaders = {"Bill No", "Bill Type", "Fee", "Reference Bills"};
            for (int i = 0; i < columnHeaders.length; i++) {
                Cell headerCell = headerRow.createCell(i);
                headerCell.setCellValue(columnHeaders[i]);
            }
            // Merge columns for Reference Bills
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 3, 5));

            // Populate data rows
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);

                // First column: Bill No
                Cell billNoCell = excelRow.createCell(0);
                billNoCell.setCellValue(row.getBill() != null ? row.getBill().getDeptId() : "N/A");

                // Second column: Bill Type
                Cell billTypeCell = excelRow.createCell(1);
                billTypeCell.setCellValue(row.getBill() != null ? row.getBill().getBillTypeAtomic().getLabel() : "N/A");

                // Third column: Fee
                Cell feeCell = excelRow.createCell(2);
                feeCell.setCellValue(row.getBill() != null ? row.getBill().getNetTotal() : 0.0);
                CellStyle feeStyle = dataSheet.getWorkbook().createCellStyle();
                CreationHelper createHelper = dataSheet.getWorkbook().getCreationHelper();
                feeStyle.setDataFormat(createHelper.createDataFormat().getFormat("#,##0.00"));
                feeCell.setCellStyle(feeStyle);

                // Fourth to sixth columns: Reference Bills
                Cell refBillCell = excelRow.createCell(3);
                String refBills = Stream.of(
                        row.getBill().getBackwardReferenceBill(),
                        row.getBill().getForwardReferenceBill(),
                        row.getBill().getReferenceBill(),
                        row.getBill().getRefundedBill(),
                        row.getBill().getCancelledBill(),
                        row.getBill().getBilledBill())
                        .filter(Objects::nonNull)
                        .map(b -> Optional.ofNullable(b.getDeptId()).orElse("N/A"))
                        .collect(Collectors.joining(", "));
                refBillCell.setCellValue(refBills);
                excelRow.createCell(4); // For merged cell handling
                excelRow.createCell(5); // For merged cell handling
            }
            // Merge cells for Reference Bills in each data row
            for (int row = startRow - addingBundle.getReportTemplateRows().size(); row < startRow; row++) {
                dataSheet.addMergedRegion(new CellRangeAddress(row, row, 3, 5));
            }
        }

        // Adjust column widths to fit the content
        for (int i = 0; i < 6; i++) {
            dataSheet.autoSizeColumn(i);
        }

        return startRow;
    }

    private int addDataToExcelForPatientDeposits(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across all columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 3));
        } else {
            // Create a title row for the report name and total
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());
            Cell totalCell = titleRow.createCell(3); // Total is in the fourth column
            totalCell.setCellValue(addingBundle.getTotal());

            // Merge title across all columns except the last (for total)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 2));

            // Create header row for Excel only when there is data
            Row headerRow = dataSheet.createRow(startRow++);
            String[] columnHeaders = {"Bill No", "Patient", "Payment Method", "Value"};
            for (int i = 0; i < columnHeaders.length; i++) {
                Cell headerCell = headerRow.createCell(i);
                headerCell.setCellValue(columnHeaders[i]);
            }

            // Populate data rows
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);

                // First column: Bill No
                Cell billNoCell = excelRow.createCell(0);
                billNoCell.setCellValue(row.getBill() != null ? row.getBill().getDeptId() : "N/A");

                // Second column: Patient
                Cell patientCell = excelRow.createCell(1);
                patientCell.setCellValue(row.getBill() != null && row.getBill().getPatient() != null && row.getBill().getPatient().getPerson() != null ? row.getBill().getPatient().getPerson().getNameWithTitle() : "N/A");

                // Third column: Payment Method
                Cell paymentMethodCell = excelRow.createCell(2);
                paymentMethodCell.setCellValue(row.getBill() != null && row.getBill().getPaymentMethod() != null ? row.getBill().getPaymentMethod().getLabel() : "N/A");

                // Fourth column: Value, formatted as a number
                Cell valueCell = excelRow.createCell(3);
                valueCell.setCellValue(row.getBill() != null ? row.getBill().getNetTotal() : 0.0);
                CellStyle cellStyle = dataSheet.getWorkbook().createCellStyle();
                CreationHelper createHelper = dataSheet.getWorkbook().getCreationHelper();
                cellStyle.setDataFormat(createHelper.createDataFormat().getFormat("#,##0.00"));
                valueCell.setCellStyle(cellStyle);
            }
        }

        // Adjust column widths to fit the content
        for (int i = 0; i < 4; i++) {
            dataSheet.autoSizeColumn(i);
        }

        return startRow;
    }

    private int addDataToExcelForSummaryOnlyBundle(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        CellStyle numberStyle = dataSheet.getWorkbook().createCellStyle();
        numberStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("#,##0.00"));

        Row row = dataSheet.createRow(startRow++);
        row.createCell(0).setCellValue(addingBundle.getName());
        Cell valueCell = row.createCell(1);
        valueCell.setCellValue(addingBundle.getTotal());
        valueCell.setCellStyle(numberStyle);

        return startRow;
    }

    private int addDataToExcelForPatientDepositUtilization(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        CellStyle numberStyle = dataSheet.getWorkbook().createCellStyle();
        numberStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("#,##0.00"));

        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + addingBundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 4));
        } else {
            // Title row with name and total
            Row titleRow = dataSheet.createRow(startRow++);
            titleRow.createCell(0).setCellValue(addingBundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 3));
            Cell totalCell = titleRow.createCell(4);
            totalCell.setCellValue(addingBundle.getTotal());
            totalCell.setCellStyle(numberStyle);

            // Header row
            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Bill No", "Date & Time", "Patient", "Bill Type", "Value"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            // Data rows
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);

                // Bill No
                excelRow.createCell(0).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null
                                ? row.getPayment().getBill().getDeptId() : "");

                // Date & Time
                Cell dateCell = excelRow.createCell(1);
                if (row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getCreatedAt() != null) {
                    CellStyle dateStyle = dataSheet.getWorkbook().createCellStyle();
                    dateStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));
                    dateCell.setCellValue(row.getPayment().getBill().getCreatedAt());
                    dateCell.setCellStyle(dateStyle);
                }

                // Patient
                excelRow.createCell(2).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatient() != null
                                && row.getPayment().getBill().getPatient().getPerson() != null
                                ? row.getPayment().getBill().getPatient().getPerson().getName() : "");

                // Bill Type
                excelRow.createCell(3).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getBillTypeAtomic() != null
                                ? row.getPayment().getBill().getBillTypeAtomic().getLabel() : "");

                // Value
                Cell valueCell = excelRow.createCell(4);
                if (row.getPayment() != null) {
                    valueCell.setCellValue(row.getPayment().getPaidValue());
                }
                valueCell.setCellStyle(numberStyle);
            }
        }

        return startRow;
    }

    private int addDataToExcelForOpdPatientDepositPayments(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        CellStyle numberStyle = dataSheet.getWorkbook().createCellStyle();
        numberStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("#,##0.00"));

        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + addingBundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 4));
        } else {
            Row titleRow = dataSheet.createRow(startRow++);
            titleRow.createCell(0).setCellValue(addingBundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 3));
            Cell totalCell = titleRow.createCell(4);
            totalCell.setCellValue(addingBundle.getTotal());
            totalCell.setCellStyle(numberStyle);

            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Bill No", "Date & Time", "Patient", "Department", "Value"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);

                excelRow.createCell(0).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null
                                ? row.getPayment().getBill().getDeptId() : "");

                Cell dateCell = excelRow.createCell(1);
                if (row.getPayment() != null && row.getPayment().getCreatedAt() != null) {
                    CellStyle dateStyle = dataSheet.getWorkbook().createCellStyle();
                    dateStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));
                    dateCell.setCellValue(row.getPayment().getCreatedAt());
                    dateCell.setCellStyle(dateStyle);
                }

                excelRow.createCell(2).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatient() != null
                                && row.getPayment().getBill().getPatient().getPerson() != null
                                ? row.getPayment().getBill().getPatient().getPerson().getName() : "");

                excelRow.createCell(3).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getDepartment() != null
                                ? row.getPayment().getBill().getDepartment().getName() : "");

                Cell valueCell = excelRow.createCell(4);
                if (row.getPayment() != null) {
                    valueCell.setCellValue(row.getPayment().getPaidValue());
                }
                valueCell.setCellStyle(numberStyle);
            }
        }

        return startRow;
    }

    private int addDataToExcelForInwardPatientDepositPayments(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        CellStyle numberStyle = dataSheet.getWorkbook().createCellStyle();
        numberStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("#,##0.00"));

        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + addingBundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));
        } else {
            Row titleRow = dataSheet.createRow(startRow++);
            titleRow.createCell(0).setCellValue(addingBundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 4));
            Cell totalCell = titleRow.createCell(5);
            totalCell.setCellValue(addingBundle.getTotal());
            totalCell.setCellStyle(numberStyle);

            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Bill No", "BHT", "Date & Time", "Patient", "Department", "Value"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);

                excelRow.createCell(0).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null && row.getPayment().getBill().getDeptId() != null
                                ? row.getPayment().getBill().getDeptId() : "");

                excelRow.createCell(1).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatientEncounter() != null
                                && row.getPayment().getBill().getPatientEncounter().getBhtNo() != null
                                ? row.getPayment().getBill().getPatientEncounter().getBhtNo() : "");

                Cell dateCell = excelRow.createCell(2);
                if (row.getPayment() != null && row.getPayment().getCreatedAt() != null) {
                    CellStyle dateStyle = dataSheet.getWorkbook().createCellStyle();
                    dateStyle.setDataFormat(dataSheet.getWorkbook().getCreationHelper().createDataFormat().getFormat("yyyy-MM-dd HH:mm"));
                    dateCell.setCellValue(row.getPayment().getCreatedAt());
                    dateCell.setCellStyle(dateStyle);
                }

                excelRow.createCell(3).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getPatient() != null
                                && row.getPayment().getBill().getPatient().getPerson() != null
                                ? row.getPayment().getBill().getPatient().getPerson().getName() : "");

                excelRow.createCell(4).setCellValue(
                        row.getPayment() != null && row.getPayment().getBill() != null
                                && row.getPayment().getBill().getDepartment() != null
                                ? row.getPayment().getBill().getDepartment().getName() : "");

                Cell valueCell = excelRow.createCell(5);
                if (row.getPayment() != null) {
                    valueCell.setCellValue(row.getPayment().getPaidValue());
                }
                valueCell.setCellStyle(numberStyle);
            }
        }

        return startRow;
    }

    private int addDataToExcelForCompanyCollection(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across all columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 3));
        } else {
            // Create a title row for the report name and total
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());
            Cell totalCell = titleRow.createCell(3); // Total is in the fourth column
            totalCell.setCellValue(addingBundle.getTotal());

            // Merge title across all columns except the last (for total)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 2));

            // Create header row for Excel only when there is data
            Row headerRow = dataSheet.createRow(startRow++);
            String[] columnHeaders = {"Bill No", "Company", "Payment Method", "Value"};
            for (int i = 0; i < columnHeaders.length; i++) {
                Cell headerCell = headerRow.createCell(i);
                headerCell.setCellValue(columnHeaders[i]);
            }

            // Populate data rows
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);

                // First column: Bill No
                Cell billNoCell = excelRow.createCell(0);
                billNoCell.setCellValue(row.getBill() != null ? row.getBill().getDeptId() : "Not availbale");

                // Second column: Company
                Cell companyCell = excelRow.createCell(1);
                companyCell.setCellValue(row.getBill() != null && row.getBill().getFromInstitution() != null ? row.getBill().getFromInstitution().getName() : "Not availbale");

                // Third column: Payment Method
                Cell paymentMethodCell = excelRow.createCell(2);
                paymentMethodCell.setCellValue(row.getBill() != null && row.getBill().getPaymentMethod() != null ? row.getBill().getPaymentMethod().getLabel() : "Not availbale");

                // Fourth column: Value, formatted as a number
                Cell valueCell = excelRow.createCell(3);
                valueCell.setCellValue(row.getBill() != null ? row.getBill().getNetTotal() : 0.0);
                CellStyle cellStyle = dataSheet.getWorkbook().createCellStyle();
                CreationHelper createHelper = dataSheet.getWorkbook().getCreationHelper();
                cellStyle.setDataFormat(createHelper.createDataFormat().getFormat("#,##0.00"));
                valueCell.setCellStyle(cellStyle);
            }
        }

        // Adjust column widths to fit the content
        for (int i = 0; i < 4; i++) {
            dataSheet.autoSizeColumn(i);
        }

        return startRow;
    }

    private int addDataToExcelForCcDeposits(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across all columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 4));
        } else {
            // Create a title row for the report name and total
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());
            Cell totalCell = titleRow.createCell(4); // Total is in the fifth column
            totalCell.setCellValue(addingBundle.getTotal());

            // Merge title across all columns except the last (for total)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 3));

            // Create header row for Excel only when there is data
            Row headerRow = dataSheet.createRow(startRow++);
            String[] columnHeaders = {"Bill No", "Collecting Centre Name", "Collecting Centre Code", "Reference Bill", "Fee"};
            for (int i = 0; i < columnHeaders.length; i++) {
                Cell headerCell = headerRow.createCell(i);
                headerCell.setCellValue(columnHeaders[i]);
            }

            // Populate data rows
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);

                // First column: Bill No
                Cell billNoCell = excelRow.createCell(0);
                billNoCell.setCellValue(row.getBill() != null ? row.getBill().getDeptId() : "Not availbale");

                // Second column: Collecting Centre Name
                Cell ccNameCell = excelRow.createCell(1);
                ccNameCell.setCellValue(row.getBill() != null && row.getBill().getFromInstitution() != null ? row.getBill().getFromInstitution().getName() : "Not availbale");

                // Third column: Collecting Centre Code
                Cell ccCodeCell = excelRow.createCell(2);
                ccCodeCell.setCellValue(row.getBill() != null && row.getBill().getFromInstitution() != null ? row.getBill().getFromInstitution().getCode() : "Not availbale");

                // Fourth column: Reference Bill
                Cell refBillCell = excelRow.createCell(3);
                if (row.getBill() != null) {
                    // Concatenating all possible reference bills into a single cell
                    String refBills = Stream.of(
                            row.getBill().getBackwardReferenceBill(),
                            row.getBill().getForwardReferenceBill(),
                            row.getBill().getReferenceBill(),
                            row.getBill().getRefundedBill(),
                            row.getBill().getCancelledBill(),
                            row.getBill().getBilledBill())
                            .filter(Objects::nonNull)
                            .map(b -> b.getDeptId())
                            .filter(Objects::nonNull)
                            .collect(Collectors.joining(", "));
                    refBillCell.setCellValue(refBills);
                } else {
                    refBillCell.setCellValue("Not availbale");
                }

                // Fifth column: Fee
                Cell feeCell = excelRow.createCell(4);
                feeCell.setCellValue(row.getBill() != null ? row.getBill().getNetTotal() : 0.0);
                CellStyle cellStyle = dataSheet.getWorkbook().createCellStyle();
                CreationHelper createHelper = dataSheet.getWorkbook().getCreationHelper();
                cellStyle.setDataFormat(createHelper.createDataFormat().getFormat("#,##0.00"));
                feeCell.setCellStyle(cellStyle);
            }
        }

        // Adjust column widths to fit the content
        for (int i = 0; i < 5; i++) {
            dataSheet.autoSizeColumn(i);
        }

        return startRow;
    }

    private int addDataToExcelForDepartmentCollection(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        // Check if there are any data rows
        if (addingBundle.getReportTemplateRows() == null || addingBundle.getReportTemplateRows().isEmpty()) {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Pharmacy Collection");
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));
            return startRow;
        }

        // Create number format style
        CellStyle numberStyle = dataSheet.getWorkbook().createCellStyle();
        CreationHelper createHelper = dataSheet.getWorkbook().getCreationHelper();
        numberStyle.setDataFormat(createHelper.createDataFormat().getFormat("#,##0.00"));

        // Create title row with bundle name
        Row titleRow = dataSheet.createRow(startRow++);
        Cell titleCell = titleRow.createCell(0);
        titleCell.setCellValue(addingBundle.getName());

        // Build dynamic column list based on which payment methods have values
        java.util.List<String> columns = new java.util.ArrayList<>();
        columns.add("Department");

        if (addingBundle.getCashValue() != 0) columns.add("Cash");
        if (addingBundle.getCardValue() != 0) columns.add("Card");
        if (addingBundle.getMultiplePaymentMethodsValue() != 0) columns.add("Multiple");
        if (addingBundle.getStaffValue() != 0) columns.add("Staff");
        if (addingBundle.getCreditValue() != 0) columns.add("Credit");
        if (addingBundle.getStaffWelfareValue() != 0) columns.add("Staff Welfare");
        if (addingBundle.getVoucherValue() != 0) columns.add("Voucher");
        if (addingBundle.getIouValue() != 0) columns.add("IOU");
        if (addingBundle.getAgentValue() != 0) columns.add("Agent");
        if (addingBundle.getChequeValue() != 0) columns.add("Cheque");
        if (addingBundle.getSlipValue() != 0) columns.add("Slip");
        if (addingBundle.getEWalletValue() != 0) columns.add("eWallet");
        if (addingBundle.getPatientDepositValue() != 0) columns.add("Patient Deposit");
        if (addingBundle.getPatientPointsValue() != 0) columns.add("Patient Points");
        if (addingBundle.getOnlineSettlementValue() != 0) columns.add("Online Settlement");

        columns.add("Grand Total");
        columns.add("Collection Total");
        columns.add("Total NOT included in Collection Total");

        // Create header row
        Row headerRow = dataSheet.createRow(startRow++);
        for (int i = 0; i < columns.size(); i++) {
            Cell headerCell = headerRow.createCell(i);
            headerCell.setCellValue(columns.get(i));
        }

        // Populate data rows
        for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
            Row excelRow = dataSheet.createRow(startRow++);
            int colIndex = 0;

            // Department
            excelRow.createCell(colIndex++).setCellValue(
                row.getDepartment() != null ? row.getDepartment().getName() : "Not available"
            );

            // Dynamic payment method columns
            if (addingBundle.getCashValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getCashValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getCardValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getCardValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getMultiplePaymentMethodsValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getMultiplePaymentMethodsValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getStaffValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getStaffValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getCreditValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getCreditValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getStaffWelfareValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getStaffWelfareValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getVoucherValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getVoucherValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getIouValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getIouValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getAgentValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getAgentValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getChequeValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getChequeValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getSlipValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getSlipValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getEWalletValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getEwalletValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getPatientDepositValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getPatientDepositValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getPatientPointsValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getPatientPointsValue());
                cell.setCellStyle(numberStyle);
            }
            if (addingBundle.getOnlineSettlementValue() != 0) {
                Cell cell = excelRow.createCell(colIndex++);
                cell.setCellValue(row.getOnlineSettlementValue());
                cell.setCellStyle(numberStyle);
            }

            // Always include these columns
            Cell grandTotalCell = excelRow.createCell(colIndex++);
            grandTotalCell.setCellValue(row.getCashierGrandTotal());
            grandTotalCell.setCellStyle(numberStyle);

            Cell collectionTotalCell = excelRow.createCell(colIndex++);
            collectionTotalCell.setCellValue(row.getCashierCollectionTotal());
            collectionTotalCell.setCellStyle(numberStyle);

            Cell excludedTotalCell = excelRow.createCell(colIndex++);
            excludedTotalCell.setCellValue(row.getCashierExcludedTotal());
            excludedTotalCell.setCellStyle(numberStyle);
        }

        // Add footer row with totals
        Row footerRow = dataSheet.createRow(startRow++);
        int colIndex = 0;

        footerRow.createCell(colIndex++).setCellValue(""); // Empty for Department column

        // Dynamic payment method totals
        if (addingBundle.getCashValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getCashValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getCardValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getCardValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getMultiplePaymentMethodsValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getMultiplePaymentMethodsValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getStaffValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getStaffValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getCreditValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getCreditValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getStaffWelfareValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getStaffWelfareValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getVoucherValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getVoucherValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getIouValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getIouValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getAgentValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getAgentValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getChequeValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getChequeValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getSlipValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getSlipValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getEWalletValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getEWalletValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getPatientDepositValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getPatientDepositValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getPatientPointsValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getPatientPointsValue());
            cell.setCellStyle(numberStyle);
        }
        if (addingBundle.getOnlineSettlementValue() != 0) {
            Cell cell = footerRow.createCell(colIndex++);
            cell.setCellValue(addingBundle.getOnlineSettlementValue());
            cell.setCellStyle(numberStyle);
        }

        // Always include footer totals
        Cell grandTotalFooter = footerRow.createCell(colIndex++);
        grandTotalFooter.setCellValue(addingBundle.getCashierGrandTotal());
        grandTotalFooter.setCellStyle(numberStyle);

        Cell collectionTotalFooter = footerRow.createCell(colIndex++);
        collectionTotalFooter.setCellValue(addingBundle.getCashierCollectionTotal());
        collectionTotalFooter.setCellStyle(numberStyle);

        Cell excludedTotalFooter = footerRow.createCell(colIndex++);
        excludedTotalFooter.setCellValue(addingBundle.getCashierExcludedTotal());
        excludedTotalFooter.setCellStyle(numberStyle);

        // Add notes
        startRow++; // Blank row
        Row noteRow1 = dataSheet.createRow(startRow++);
        noteRow1.createCell(0).setCellValue("Note: Credit bills are NOT listed in this section. See 'Pharmacy Collection Bills - Credit' section below for credit transactions.");
        dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, columns.size() - 1));

        // Adjust column widths to fit the content
        for (int i = 0; i < columns.size(); i++) {
            dataSheet.autoSizeColumn(i);
        }

        return startRow;
    }

    private int addDataToExcelForItemSummaryGroupedByCategory(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        // Create title row only if there is data
        if (addingBundle.getReportTemplateRows() != null && !addingBundle.getReportTemplateRows().isEmpty()) {
            // Create title row with name and total
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());
            Cell totalCell = titleRow.createCell(6); // Assuming 7th column is for total
            totalCell.setCellValue(addingBundle.getTotal()); // Assuming getTotal() returns formatted string

            // Merge title across all columns except the last (for total)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));

            // Create header row for Excel
            Row headerRow = dataSheet.createRow(startRow++);
            String[] columnHeaders = {
                "Category", "Item / Service", "Count", "Hospital Fee",
                "Professional Fee", "Discount", "Net Amount"
            };
            for (int i = 0; i < columnHeaders.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(columnHeaders[i]);
            }

            // Iterate through each row of the data and add to Excel
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                String categoryOrItem = row.getCategory() != null ? row.getCategory().getName() : "";
                String itemName = row.getItem() != null ? row.getItem().getName() : "";

                // Create cells for each column
                excelRow.createCell(0).setCellValue(categoryOrItem);
                excelRow.createCell(1).setCellValue(itemName);
                excelRow.createCell(2).setCellValue(row.getItemCount());
                excelRow.createCell(3).setCellValue(row.getItemHospitalFee());
                excelRow.createCell(4).setCellValue(row.getItemProfessionalFee());
                excelRow.createCell(5).setCellValue(row.getItemDiscountAmount());
                excelRow.createCell(6).setCellValue(row.getItemNetTotal());
            }

        } else {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across all columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 6));
        }

        return startRow;
    }

    private int addDataToExcelForCreditItemSummaryGroupedByCategory(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle addingBundle) {
        // Create title row only if there is data
        if (addingBundle.getReportTemplateRows() != null && !addingBundle.getReportTemplateRows().isEmpty()) {
            // Create title row with name and total
            Row titleRow = dataSheet.createRow(startRow++);
            Cell titleCell = titleRow.createCell(0);
            titleCell.setCellValue(addingBundle.getName());
            Cell totalCell = titleRow.createCell(6); // Assuming 7th column is for total
            totalCell.setCellValue(addingBundle.getTotal()); // Assuming getTotal() returns formatted string

            // Merge title across all columns except the last (for total)
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));

            // Create header row for Excel
            Row headerRow = dataSheet.createRow(startRow++);
            String[] columnHeaders = {
                "Category", "Item / Service", "Count", "Hospital Fee",
                "Professional Fee", "Discount", "Net Amount"
            };
            for (int i = 0; i < columnHeaders.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(columnHeaders[i]);
            }

            // Iterate through each row of the data and add to Excel
            for (ReportTemplateRow row : addingBundle.getReportTemplateRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                String categoryOrItem = row.getCategory() != null ? row.getCategory().getName() : "";
                String itemName = row.getItem() != null ? row.getItem().getName() : "";

                // Create cells for each column
                excelRow.createCell(0).setCellValue(categoryOrItem);
                excelRow.createCell(1).setCellValue(itemName);
                excelRow.createCell(2).setCellValue(row.getItemCount());
                excelRow.createCell(3).setCellValue(row.getItemHospitalFee());
                excelRow.createCell(4).setCellValue(row.getItemProfessionalFee());
                excelRow.createCell(5).setCellValue(row.getItemDiscountAmount());
                excelRow.createCell(6).setCellValue(row.getItemNetTotal());
            }

        } else {
            // If no data, create a single row stating this
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + addingBundle.getName());
            // Merge the cell across all columns
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 6));
        }

        return startRow;
    }

    // createExcelForDtoBundle() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // createExcelForDtoBundle() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private int addDtoDataToExcel(XSSFSheet dataSheet, int startRow, com.divudi.adapters.out.legacy.core.data.dto.DailyReturnBundleDTO addingBundle, String type, CellStyle currencyStyle) {
        if (addingBundle == null) {
            return startRow;
        }

        if (type == null) {
            type = "";
        }

        switch (type) {
            case "opdServiceCollection":
            case "opdServiceCollectionCredit":
                return addOpdServiceCollectionToExcel(dataSheet, startRow, addingBundle, currencyStyle);
            case "paymentReportCards":
                return addCardPaymentsToExcel(dataSheet, startRow, addingBundle, currencyStyle);
            case "patientDepositPayments":
                return addPatientDepositPaymentsToExcel(dataSheet, startRow, addingBundle, currencyStyle);
            case "companyPaymentBillOpd":
            case "companyPaymentBillInward":
            case "companyPaymentBillPharmacy":
            case "companyPaymentBillChannelling":
                return addCompanyPaymentToExcel(dataSheet, startRow, addingBundle, currencyStyle);
            case "pettyCashPayments":
                return addPettyCashPaymentsToExcel(dataSheet, startRow, addingBundle, currencyStyle);
            case "ProfessionalPaymentBillReportOpd":
            case "ProfessionalPaymentBillReportChannelling":
            case "ProfessionalPaymentBillReportInward":
                return addProfessionalPaymentsToExcel(dataSheet, startRow, addingBundle, currencyStyle);
            default:
                return addGenericDtoBundleToExcel(dataSheet, startRow, addingBundle, currencyStyle);
        }
    }

    private int addOpdServiceCollectionToExcel(XSSFSheet dataSheet, int startRow, com.divudi.adapters.out.legacy.core.data.dto.DailyReturnBundleDTO bundle, CellStyle currencyStyle) {
        // Title row with summary totals matching the display header
        Row titleRow = dataSheet.createRow(startRow++);
        titleRow.createCell(0).setCellValue(bundle.getName());
        dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 1));
        titleRow.createCell(2).setCellValue(bundle.getCount() != null ? bundle.getCount() : 0L);
        createCurrencyCell(titleRow, 3, bundle.getHospitalTotal() != null ? bundle.getHospitalTotal() : 0.0, currencyStyle);
        createCurrencyCell(titleRow, 4, bundle.getStaffTotal() != null ? bundle.getStaffTotal() : 0.0, currencyStyle);
        createCurrencyCell(titleRow, 5, bundle.getDiscount() != null ? bundle.getDiscount() : 0.0, currencyStyle);
        createCurrencyCell(titleRow, 6, bundle.getTotal() != null ? bundle.getTotal() : 0.0, currencyStyle);

        if (bundle.getRows() != null && !bundle.getRows().isEmpty()) {
            // Column headers
            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Category", "Item / Service", "Count", "Hospital Fee", "Professional Fee", "Discount", "Net Amount"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            for (com.divudi.adapters.out.legacy.core.data.dto.DailyReturnRowDTO row : bundle.getRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                boolean isCategoryRow = row.getItemName() == null || row.getItemName().isEmpty();
                if (isCategoryRow) {
                    excelRow.createCell(0).setCellValue(row.getCategoryName() != null ? row.getCategoryName() : "");
                    excelRow.createCell(1).setCellValue("");
                } else {
                    excelRow.createCell(0).setCellValue("");
                    excelRow.createCell(1).setCellValue(row.getItemName() != null ? row.getItemName() : "");
                }
                excelRow.createCell(2).setCellValue(row.getItemCount() != null ? row.getItemCount() : 0L);
                createCurrencyCell(excelRow, 3, row.getItemHospitalFee() != null ? row.getItemHospitalFee() : 0.0, currencyStyle);
                createCurrencyCell(excelRow, 4, row.getItemProfessionalFee() != null ? row.getItemProfessionalFee() : 0.0, currencyStyle);
                createCurrencyCell(excelRow, 5, row.getItemDiscountAmount() != null ? row.getItemDiscountAmount() : 0.0, currencyStyle);
                createCurrencyCell(excelRow, 6, row.getItemNetTotal() != null ? row.getItemNetTotal() : 0.0, currencyStyle);
            }
        } else {
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + bundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 6));
        }

        return startRow;
    }

    private int addGenericDtoBundleToExcel(XSSFSheet dataSheet, int startRow, com.divudi.adapters.out.legacy.core.data.dto.DailyReturnBundleDTO bundle, CellStyle currencyStyle) {
        boolean hasRows = bundle.getRows() != null && !bundle.getRows().isEmpty();
        double total = bundle.getTotal() != null ? bundle.getTotal() : 0.0;

        if (hasRows) {
            // Title row with summary totals
            Row titleRow = dataSheet.createRow(startRow++);
            titleRow.createCell(0).setCellValue(bundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 1));
            titleRow.createCell(2).setCellValue(bundle.getCount() != null ? bundle.getCount() : 0L);
            createCurrencyCell(titleRow, 3, bundle.getHospitalTotal() != null ? bundle.getHospitalTotal() : 0.0, currencyStyle);
            createCurrencyCell(titleRow, 4, bundle.getStaffTotal() != null ? bundle.getStaffTotal() : 0.0, currencyStyle);
            createCurrencyCell(titleRow, 5, bundle.getDiscount() != null ? bundle.getDiscount() : 0.0, currencyStyle);
            createCurrencyCell(titleRow, 6, total, currencyStyle);

            // Column headers
            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Category", "Item / Service", "Count", "Hospital Fee", "Professional Fee", "Discount", "Net Amount"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            for (com.divudi.adapters.out.legacy.core.data.dto.DailyReturnRowDTO row : bundle.getRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                excelRow.createCell(0).setCellValue(row.getCategoryName() != null ? row.getCategoryName() : "");
                excelRow.createCell(1).setCellValue(row.getItemName() != null ? row.getItemName() : "");
                excelRow.createCell(2).setCellValue(row.getItemCount() != null ? row.getItemCount() : 0L);
                createCurrencyCell(excelRow, 3, row.getItemHospitalFee() != null ? row.getItemHospitalFee() : 0.0, currencyStyle);
                createCurrencyCell(excelRow, 4, row.getItemProfessionalFee() != null ? row.getItemProfessionalFee() : 0.0, currencyStyle);
                createCurrencyCell(excelRow, 5, row.getItemDiscountAmount() != null ? row.getItemDiscountAmount() : 0.0, currencyStyle);
                createCurrencyCell(excelRow, 6, row.getItemNetTotal() != null ? row.getItemNetTotal() : 0.0, currencyStyle);
            }
        } else if (total != 0.0) {
            // Summary-only bundle (like collectionForTheDay, netCash, netCashPlusCredit) - name + total
            Row titleRow = dataSheet.createRow(startRow++);
            titleRow.createCell(0).setCellValue(bundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));
            createCurrencyCell(titleRow, 6, total, currencyStyle);
        } else {
            // No data
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + bundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 6));
        }

        return startRow;
    }

    private int addCardPaymentsToExcel(XSSFSheet dataSheet, int startRow, com.divudi.adapters.out.legacy.core.data.dto.DailyReturnBundleDTO bundle, CellStyle currencyStyle) {
        Row titleRow = dataSheet.createRow(startRow++);
        titleRow.createCell(0).setCellValue(bundle.getName());
        dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 5));
        createCurrencyCell(titleRow, 6, bundle.getTotal() != null ? bundle.getTotal() : 0.0, currencyStyle);

        if (bundle.getRows() != null && !bundle.getRows().isEmpty()) {
            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Bill No", "Bill Class", "Date & Time", "Card Ref. Number", "Bank", "From Department", "Fee"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            java.text.SimpleDateFormat sdf = new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm");
            for (com.divudi.adapters.out.legacy.core.data.dto.DailyReturnRowDTO row : bundle.getRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                excelRow.createCell(0).setCellValue(row.getBillNumber() != null ? row.getBillNumber() : "");
                excelRow.createCell(1).setCellValue(row.getCategoryName() != null ? row.getCategoryName() : "");
                excelRow.createCell(2).setCellValue(row.getCreatedAt() != null ? sdf.format(row.getCreatedAt()) : "");
                excelRow.createCell(3).setCellValue(row.getFeeName() != null ? row.getFeeName() : "");
                excelRow.createCell(4).setCellValue(row.getPaymentName() != null ? row.getPaymentName() : "");
                excelRow.createCell(5).setCellValue(row.getFromDepartmentName() != null ? row.getFromDepartmentName() : "");
                createCurrencyCell(excelRow, 6, row.getItemNetTotal() != null ? row.getItemNetTotal() : 0.0, currencyStyle);
            }
        } else {
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + bundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 6));
        }

        return startRow;
    }

    private int addPatientDepositPaymentsToExcel(XSSFSheet dataSheet, int startRow, com.divudi.adapters.out.legacy.core.data.dto.DailyReturnBundleDTO bundle, CellStyle currencyStyle) {
        Row titleRow = dataSheet.createRow(startRow++);
        titleRow.createCell(0).setCellValue(bundle.getName());
        dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 2));
        createCurrencyCell(titleRow, 3, bundle.getTotal() != null ? bundle.getTotal() : 0.0, currencyStyle);

        if (bundle.getRows() != null && !bundle.getRows().isEmpty()) {
            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Bill No", "Patient", "Payment Method", "Value"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            for (com.divudi.adapters.out.legacy.core.data.dto.DailyReturnRowDTO row : bundle.getRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                excelRow.createCell(0).setCellValue(row.getItemName() != null ? row.getItemName() : "");
                excelRow.createCell(1).setCellValue(row.getCategoryName() != null ? row.getCategoryName() : "");
                excelRow.createCell(2).setCellValue(row.getFeeName() != null ? row.getFeeName() : "");
                createCurrencyCell(excelRow, 3, row.getItemNetTotal() != null ? row.getItemNetTotal() : 0.0, currencyStyle);
            }
        } else {
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + bundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 3));
        }

        return startRow;
    }

    private int addCompanyPaymentToExcel(XSSFSheet dataSheet, int startRow, com.divudi.adapters.out.legacy.core.data.dto.DailyReturnBundleDTO bundle, CellStyle currencyStyle) {
        Row titleRow = dataSheet.createRow(startRow++);
        titleRow.createCell(0).setCellValue(bundle.getName());
        dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 2));
        createCurrencyCell(titleRow, 3, bundle.getTotal() != null ? bundle.getTotal() : 0.0, currencyStyle);

        if (bundle.getRows() != null && !bundle.getRows().isEmpty()) {
            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Bill No", "Company", "Payment Method", "Value"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            for (com.divudi.adapters.out.legacy.core.data.dto.DailyReturnRowDTO row : bundle.getRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                excelRow.createCell(0).setCellValue(row.getItemName() != null ? row.getItemName() : "");
                excelRow.createCell(1).setCellValue(row.getCategoryName() != null ? row.getCategoryName() : "");
                excelRow.createCell(2).setCellValue(row.getPaymentName() != null ? row.getPaymentName() : "");
                createCurrencyCell(excelRow, 3, row.getItemNetTotal() != null ? row.getItemNetTotal() : 0.0, currencyStyle);
            }
        } else {
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + bundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 3));
        }

        return startRow;
    }

    private int addPettyCashPaymentsToExcel(XSSFSheet dataSheet, int startRow, com.divudi.adapters.out.legacy.core.data.dto.DailyReturnBundleDTO bundle, CellStyle currencyStyle) {
        Row titleRow = dataSheet.createRow(startRow++);
        titleRow.createCell(0).setCellValue(bundle.getName());
        dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 2));
        createCurrencyCell(titleRow, 3, bundle.getTotal() != null ? bundle.getTotal() : 0.0, currencyStyle);

        if (bundle.getRows() != null && !bundle.getRows().isEmpty()) {
            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Bill No", "Bill Type", "Fee", "Reference Bills"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            for (com.divudi.adapters.out.legacy.core.data.dto.DailyReturnRowDTO row : bundle.getRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                excelRow.createCell(0).setCellValue(row.getItemName() != null ? row.getItemName() : "");
                excelRow.createCell(1).setCellValue(row.getCategoryName() != null ? row.getCategoryName() : "");
                createCurrencyCell(excelRow, 2, row.getItemNetTotal() != null ? row.getItemNetTotal() : 0.0, currencyStyle);
                excelRow.createCell(3).setCellValue(""); // Reference bills data not available in DTO
            }
        } else {
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + bundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 3));
        }

        return startRow;
    }

    private int addProfessionalPaymentsToExcel(XSSFSheet dataSheet, int startRow, com.divudi.adapters.out.legacy.core.data.dto.DailyReturnBundleDTO bundle, CellStyle currencyStyle) {
        Row titleRow = dataSheet.createRow(startRow++);
        titleRow.createCell(0).setCellValue(bundle.getName());
        dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 1));
        createCurrencyCell(titleRow, 2, bundle.getTotal() != null ? bundle.getTotal() : 0.0, currencyStyle);

        if (bundle.getRows() != null && !bundle.getRows().isEmpty()) {
            Row headerRow = dataSheet.createRow(startRow++);
            String[] headers = {"Bill No", "Professional", "Fee"};
            for (int i = 0; i < headers.length; i++) {
                headerRow.createCell(i).setCellValue(headers[i]);
            }

            for (com.divudi.adapters.out.legacy.core.data.dto.DailyReturnRowDTO row : bundle.getRows()) {
                Row excelRow = dataSheet.createRow(startRow++);
                excelRow.createCell(0).setCellValue(row.getItemName() != null ? row.getItemName() : "");
                excelRow.createCell(1).setCellValue(row.getCategoryName() != null ? row.getCategoryName() : "");
                createCurrencyCell(excelRow, 2, row.getItemNetTotal() != null ? row.getItemNetTotal() : 0.0, currencyStyle);
            }
        } else {
            Row noDataRow = dataSheet.createRow(startRow++);
            noDataRow.createCell(0).setCellValue("No Data for " + bundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 2));
        }

        return startRow;
    }

    private void createCurrencyCell(Row row, int columnIndex, double value, CellStyle currencyStyle) {
        Cell cell = row.createCell(columnIndex);
        cell.setCellValue(value);
        cell.setCellStyle(currencyStyle);
    }

    // createExcelForReportTemplateRows() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private void addDataToWhtIndividualReceipts(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle bundle) {
        if (bundle == null) {
            return;
        }

        if (bundle.getReportTemplateRows() == null || bundle.getReportTemplateRows().isEmpty()) {
             Row noDataRow = dataSheet.createRow(startRow++);
             Cell noDataCell = noDataRow.createCell(0);
             noDataCell.setCellValue("No Data for " + bundle.getName());
             dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 7));
             return;
        }

        Row headerRow = dataSheet.createRow(startRow++);
        int colIndex = 0;

        if (webUserController.hasPrivilege("Developers")) {
             headerRow.createCell(colIndex++).setCellValue("ID");
             headerRow.createCell(colIndex++).setCellValue("Type");
        }
        headerRow.createCell(colIndex++).setCellValue("Date");
        headerRow.createCell(colIndex++).setCellValue("Time");
        headerRow.createCell(colIndex++).setCellValue("Receipt No");
        headerRow.createCell(colIndex++).setCellValue("Cashier");
        headerRow.createCell(colIndex++).setCellValue("Speciality");
        headerRow.createCell(colIndex++).setCellValue("Staff");
        headerRow.createCell(colIndex++).setCellValue("Gross");
        headerRow.createCell(colIndex++).setCellValue("WHT");
        headerRow.createCell(colIndex++).setCellValue("Value");

        for (ReportTemplateRow row : bundle.getReportTemplateRows()) {
            Row excelRow = dataSheet.createRow(startRow++);
            int cellIndex = 0;
            Bill bill = row.getBill();

            if (bill == null) {
                excelRow.createCell(cellIndex++).setCellValue("");
                continue;
            }
            if (webUserController.hasPrivilege("Developers")) {
                excelRow.createCell(cellIndex++).setCellValue(bill.getId() != null ? String.valueOf(bill.getId()) : "");
                excelRow.createCell(cellIndex++).setCellValue(bill.getBillTypeAtomic() != null ? bill.getBillTypeAtomic().toString() : "");
            }
            excelRow.createCell(cellIndex++).setCellValue(bill.getBillDate() != null ? new SimpleDateFormat(sessionController.getApplicationPreference().getLongDateFormat()).format(bill.getBillDate()) : "");
            excelRow.createCell(cellIndex++).setCellValue(bill.getBillTime() != null ? new SimpleDateFormat(sessionController.getApplicationPreference().getShortTimeFormat()).format(bill.getBillTime()) : "");
            excelRow.createCell(cellIndex++).setCellValue(bill.getDeptId() != null ? (bill.isCancelled() ? bill.getDeptId() + " (Cancelled)" : bill.isRefunded() ? bill.getDeptId() + " (Refunded)" : bill.getDeptId()) : "");
            excelRow.createCell(cellIndex++).setCellValue(bill.getCreater() != null && bill.getCreater().getWebUserPerson() != null && bill.getCreater().getWebUserPerson().getName() != null ? bill.getCreater().getName() != null ? bill.getCreater().getWebUserPerson().getName() + " (" + bill.getCreater().getName()+ ")" : bill.getCreater().getWebUserPerson().getName() : "");
            excelRow.createCell(cellIndex++).setCellValue(bill.getToStaff() != null && bill.getToStaff().getSpeciality() != null && bill.getToStaff().getSpeciality().getName() != null ? bill.getToStaff().getSpeciality().getName() : "");
            excelRow.createCell(cellIndex++).setCellValue(bill.getToStaff() != null && bill.getToStaff().getPerson() != null && bill.getToStaff().getPerson().getName() != null  ? bill.getToStaff().getPerson().getName() : "");
            excelRow.createCell(cellIndex++).setCellValue(bill.getTotal());
            excelRow.createCell(cellIndex++).setCellValue(bill.getTax());
            excelRow.createCell(cellIndex++).setCellValue(bill.getNetTotal());
        }

        Row totalRow = dataSheet.createRow(startRow++);
        int totalCellIndex;
        if (webUserController.hasPrivilege("Developers")) {
            totalCellIndex = 8;
        } else {
            totalCellIndex = 6;
        }
        totalRow.createCell(totalCellIndex++).setCellValue(bundle.getGrossTotal() != null ? bundle.getGrossTotal() : 0.0);
        totalRow.createCell(totalCellIndex++).setCellValue(bundle.getTax() != null ? bundle.getTax() : 0.0);
        totalRow.createCell(totalCellIndex++).setCellValue(bundle.getTotal() != null ? bundle.getTotal() : 0.0);


        return;
    }

    private void addDataToWhtSummary(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle bundle) {
        if (bundle == null) {
            return;
        }   

        if (bundle.getReportTemplateRows() == null || bundle.getReportTemplateRows().isEmpty()) {
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + bundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 6));
            return;
        }

        Row headerRow = dataSheet.createRow(startRow++);

        if (bundle.getBundleType() != null && bundle.getBundleType().equals("whtMonthlySummary")) {
            headerRow.createCell(0).setCellValue("Month");
        } else if (bundle.getBundleType() != null && bundle.getBundleType().equals("whtConsultantSummary")) {
            headerRow.createCell(0).setCellValue("Consultant Name");
        } else {
            headerRow.createCell(0).setCellValue("Unknown Type");
        }
        headerRow.createCell(1).setCellValue("Total Amount");
        headerRow.createCell(2).setCellValue("Holding Tax");
        headerRow.createCell(3).setCellValue("Net Amount");

        for (ReportTemplateRow row : bundle.getReportTemplateRows()) {
            Row excelRow = dataSheet.createRow(startRow++);

            if (bundle.getBundleType() != null && bundle.getBundleType().equals("whtMonthlySummary")) {
                excelRow.createCell(0).setCellValue(row.getDate() != null ? new SimpleDateFormat("yyyy MMMM").format(row.getDate()) : "");
            } else if (bundle.getBundleType() != null && bundle.getBundleType().equals("whtConsultantSummary")) {
                excelRow.createCell(0).setCellValue(row.getStaff() != null && row.getStaff().getPerson() != null && row.getStaff().getPerson().getNameWithTitle() != null ? row.getStaff().getPerson().getNameWithTitle() : "");
            }
            excelRow.createCell(1).setCellValue(row.getGrossTotal() != null ? row.getGrossTotal() : 0.0);
            excelRow.createCell(2).setCellValue(row.getTax() != null ? row.getTax() : 0.0);
            excelRow.createCell(3).setCellValue(row.getTotal() != null ? row.getTotal() : 0.0);
        }

        Row totalRow = dataSheet.createRow(startRow++);
        totalRow.createCell(0).setCellValue("");
        totalRow.createCell(1).setCellValue(bundle.getGrossTotal() != null ? bundle.getGrossTotal() : 0.0);
        totalRow.createCell(2).setCellValue(bundle.getTax() != null ? bundle.getTax() : 0.0);
        totalRow.createCell(3).setCellValue(bundle.getTotal() != null ? bundle.getTotal() : 0.0);

        return;
    }

    private void addDataToOpdProfessionalFeePayments(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle bundle) {
        if (bundle == null) {
            return;
        }

        if (bundle.getReportTemplateRows() == null || bundle.getReportTemplateRows().isEmpty()) {
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + bundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 6));
            return;
        }

        Row headerRow = dataSheet.createRow(startRow++);
        headerRow.createCell(0).setCellValue("Paid Date");
        headerRow.createCell(1).setCellValue("Payment No");
        headerRow.createCell(2).setCellValue("Billed Date");
        headerRow.createCell(3).setCellValue("Bill");
        headerRow.createCell(4).setCellValue("Patient");
        headerRow.createCell(5).setCellValue("Professional");
        headerRow.createCell(6).setCellValue("Fee Value");

        for (ReportTemplateRow row : bundle.getReportTemplateRows()) {
            Row excelRow = dataSheet.createRow(startRow++);
            int colIndex = 0;

            if (row.getBillFee() == null) {
                excelRow.createCell(colIndex++).setCellValue("");
                excelRow.createCell(colIndex++).setCellValue("");
                excelRow.createCell(colIndex++).setCellValue("");
                excelRow.createCell(colIndex++).setCellValue("");
                excelRow.createCell(colIndex++).setCellValue("");
                excelRow.createCell(colIndex++).setCellValue("");
                excelRow.createCell(colIndex++).setCellValue("");
                continue;
            }

            Bill b = row.getBillFee() != null ? row.getBillFee().getBill() : null;
            Bill rbi = row.getBillFee() != null && row.getBillFee().getBillItem() != null && row.getBillFee().getBillItem().getReferanceBillItem() != null ? row.getBillFee().getBillItem().getReferanceBillItem().getBill() : null;

            excelRow.createCell(colIndex++).setCellValue(b != null && b.getBillDate() != null ? new SimpleDateFormat(sessionController.getApplicationPreference().getShortDateFormat()).format(b.getBillDate()) : "");
            
            String payNo = "";
            if (b != null && b.getDeptId() != null) {
                payNo += b.getDeptId();
            }
            if (b != null && b.getBillTypeAtomic() != null) {
                if (!payNo.isEmpty()) {
                    payNo += " ";
                }
                payNo += b.getBillTypeAtomic().toString();
            }
            excelRow.createCell(colIndex++).setCellValue(!payNo.isEmpty() ? payNo : "");
            excelRow.createCell(colIndex++).setCellValue(rbi != null && rbi.getCreatedAt() != null ? new SimpleDateFormat(sessionController.getApplicationPreference().getShortDateFormat()).format(rbi.getCreatedAt()) : "");
            
            if (rbi != null && rbi.getDeptId() != null) {
                excelRow.createCell(colIndex++).setCellValue((row.getBillFee().getBillItem() != null && row.getBillFee().getBillItem().getBill() != null && row.getBillFee().getBillItem().getBill() .isCancelled()) ? (rbi.getDeptId() + " (Cancelled)") : rbi.getDeptId());
            } else {
                excelRow.createCell(colIndex++).setCellValue("");
            }

            if (row.getBillFee().getReferenceBillFee() != null && row.getBillFee().getReferenceBillFee().getBill() != null && row.getBillFee().getReferenceBillFee().getBill().getPatient()  != null) {
                excelRow.createCell(colIndex++).setCellValue(row.getBillFee().getReferenceBillFee().getBill().getPatient().getPerson() != null && row.getBillFee().getReferenceBillFee().getBill().getPatient().getPerson().getNameWithTitle() != null ? row.getBillFee().getReferenceBillFee().getBill().getPatient().getPerson().getNameWithTitle() : "");
            } else {
                excelRow.createCell(colIndex++).setCellValue(row.getBillFee().getPatient() != null && row.getBillFee().getPatient().getPerson() != null && row.getBillFee().getPatient().getPerson().getNameWithTitle() != null ? row.getBillFee().getPatient().getPerson().getNameWithTitle() : "");
            }
            excelRow.createCell(colIndex++).setCellValue(b != null && b.getToStaff() != null && b.getToStaff().getPerson() != null && b.getToStaff().getPerson().getName() != null ? b.getToStaff().getPerson().getName() : "");
            excelRow.createCell(colIndex++).setCellValue(row.getBillFee().getFeeValue());
        }

        Row totalRow = dataSheet.createRow(startRow++);
        totalRow.createCell(6).setCellValue(bundle.getTotal() != null ? bundle.getTotal() : 0.0);

         return;
    }

    // createExcelForShiftEndSummary() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_unresolved_qualified_name)
    public int addMetaDataToExcelSheet(XSSFWorkbook wb, XSSFSheet sheet, int rowIndex, Map<String, Object> filters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addMetaDataToExcelSheet — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    public int addMetaDataToExcelPostProcessor(XSSFWorkbook wb, XSSFSheet sheet, int rowIndex, String title, Map<String, Object> filters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addMetaDataToExcelPostProcessor — see lower::lir's module docs");
    }

    private int addPaymentMethodHeadersChannelIncomeReports(Row headerRow, int colIndex, ChannelReportController.PaymentMethodFlags f) {
        if (headerRow == null || f == null) {
            return colIndex;
        }

        if (f.hasCash)             { headerRow.createCell(colIndex++).setCellValue("Cash"); }
        if (f.hasCard)             { headerRow.createCell(colIndex++).setCellValue("Card"); }
        if (f.hasCredit)           { headerRow.createCell(colIndex++).setCellValue("Credit"); }
        if (f.hasStaffWelfare)     { headerRow.createCell(colIndex++).setCellValue("Staff Welfare"); }
        if (f.hasVoucher)          { headerRow.createCell(colIndex++).setCellValue("Voucher"); }
        if (f.hasIou)              { headerRow.createCell(colIndex++).setCellValue("IOU"); }
        if (f.hasAgent)            { headerRow.createCell(colIndex++).setCellValue("Agent"); }
        if (f.hasCheque)           { headerRow.createCell(colIndex++).setCellValue("Cheque"); }
        if (f.hasSlip)             { headerRow.createCell(colIndex++).setCellValue("Slip"); }
        if (f.hasEWallet)          { headerRow.createCell(colIndex++).setCellValue("eWallet"); }
        if (f.hasPatientDeposit)   { headerRow.createCell(colIndex++).setCellValue("Patient Deposit"); }
        if (f.hasPatientPoints)    { headerRow.createCell(colIndex++).setCellValue("Patient Points"); }
        if (f.hasOnlineSettlement) { headerRow.createCell(colIndex++).setCellValue("Online Settlement");}
        
        return colIndex;
    }

    private int addPaymentMethodDataChannelIncomeReports(Row dataRow, ReportTemplateRow row, int colIndex, ChannelReportController.PaymentMethodFlags f) {
        if (dataRow == null || f == null || row == null) {
            return colIndex;
        }

        if (f.hasCash)             { dataRow.createCell(colIndex++).setCellValue(row.getCashValue()); }
        if (f.hasCard)             { dataRow.createCell(colIndex++).setCellValue(row.getCardValue()); }
        if (f.hasCredit)           { dataRow.createCell(colIndex++).setCellValue(row.getCreditValue()); }
        if (f.hasStaffWelfare)     { dataRow.createCell(colIndex++).setCellValue(row.getStaffWelfareValue()); }
        if (f.hasVoucher)          { dataRow.createCell(colIndex++).setCellValue(row.getVoucherValue()); }
        if (f.hasIou)              { dataRow.createCell(colIndex++).setCellValue(row.getIouValue()); }
        if (f.hasAgent)            { dataRow.createCell(colIndex++).setCellValue(row.getAgentValue()); }
        if (f.hasCheque)           { dataRow.createCell(colIndex++).setCellValue(row.getChequeValue()); }
        if (f.hasSlip)             { dataRow.createCell(colIndex++).setCellValue(row.getSlipValue()); }
        if (f.hasEWallet)          { dataRow.createCell(colIndex++).setCellValue(row.getEwalletValue()); }
        if (f.hasPatientDeposit)   { dataRow.createCell(colIndex++).setCellValue(row.getPatientDepositValue()); }
        if (f.hasPatientPoints)    { dataRow.createCell(colIndex++).setCellValue(row.getPatientPointsValue()); }
        if (f.hasOnlineSettlement) { dataRow.createCell(colIndex++).setCellValue(row.getOnlineSettlementValue()); }
        
        return colIndex;
    }

    private int addPaymentMethodFooterDataChannelIncomeReports(Row dataRow, ReportTemplateRowBundle bundle, int colIndex, ChannelReportController.PaymentMethodFlags f) {
        if (dataRow == null || f == null || bundle == null) {
            return colIndex;
        }

        if (f.hasCash)             { dataRow.createCell(colIndex++).setCellValue(bundle.getCashValue()); }
        if (f.hasCard)             { dataRow.createCell(colIndex++).setCellValue(bundle.getCardValue()); }
        if (f.hasCredit)           { dataRow.createCell(colIndex++).setCellValue(bundle.getCreditValue()); }
        if (f.hasStaffWelfare)     { dataRow.createCell(colIndex++).setCellValue(bundle.getStaffWelfareValue()); }
        if (f.hasVoucher)          { dataRow.createCell(colIndex++).setCellValue(bundle.getVoucherValue()); }
        if (f.hasIou)              { dataRow.createCell(colIndex++).setCellValue(bundle.getIouValue()); }
        if (f.hasAgent)            { dataRow.createCell(colIndex++).setCellValue(bundle.getAgentValue()); }
        if (f.hasCheque)           { dataRow.createCell(colIndex++).setCellValue(bundle.getChequeValue()); }
        if (f.hasSlip)             { dataRow.createCell(colIndex++).setCellValue(bundle.getSlipValue()); }
        if (f.hasEWallet)          { dataRow.createCell(colIndex++).setCellValue(bundle.getEwalletValue()); }
        if (f.hasPatientDeposit)   { dataRow.createCell(colIndex++).setCellValue(bundle.getPatientDepositValue()); }
        if (f.hasPatientPoints)    { dataRow.createCell(colIndex++).setCellValue(bundle.getPatientPointsValue()); }
        if (f.hasOnlineSettlement) { dataRow.createCell(colIndex++).setCellValue(bundle.getOnlineSettlementValue()); }
        
        return colIndex;
    }

    private void addDataToChannelScanningIncomeReport(XSSFSheet dataSheet, int startRow, ReportTemplateRowBundle bundle) {
        if (bundle == null) {
            return;
        }   

        if (bundle.getReportTemplateRows() == null || bundle.getReportTemplateRows().isEmpty()) {
            Row noDataRow = dataSheet.createRow(startRow++);
            Cell noDataCell = noDataRow.createCell(0);
            noDataCell.setCellValue("No Data for " + bundle.getName());
            dataSheet.addMergedRegion(new CellRangeAddress(startRow - 1, startRow - 1, 0, 6));
            return;
        }

        Row headerRow = dataSheet.createRow(startRow++);

        int headerColIndex = 0;

        // PaymentsMethod Column boolean values
        ChannelReportController.PaymentMethodFlags pmFlags = new ChannelReportController.PaymentMethodFlags();
        pmFlags.setFlagsReportTemplateRowBundle(bundle);

        headerRow.createCell(headerColIndex++).setCellValue("Serial No");
        headerRow.createCell(headerColIndex++).setCellValue("Bill Id");
        headerRow.createCell(headerColIndex++).setCellValue("Created At");
        headerRow.createCell(headerColIndex++).setCellValue("Bill No");
        headerRow.createCell(headerColIndex++).setCellValue("Patient");
        headerRow.createCell(headerColIndex++).setCellValue("Doctor");
        headerRow.createCell(headerColIndex++).setCellValue("Session");
        headerRow.createCell(headerColIndex++).setCellValue("Item");
        headerRow.createCell(headerColIndex++).setCellValue("Cashier");
        headerRow.createCell(headerColIndex++).setCellValue("Hospital Fee");
        headerRow.createCell(headerColIndex++).setCellValue("Doctor Fee");
        headerRow.createCell(headerColIndex++).setCellValue("Gross Total");

        // PaymentMethod Column Headers
        addPaymentMethodHeadersChannelIncomeReports(headerRow, headerColIndex, pmFlags);

        int serialNo = 1;
        int colIndex = 0;
        for (ReportTemplateRow row : bundle.getReportTemplateRows()) {
            Row excelRow = dataSheet.createRow(startRow++);
            colIndex = 0;
            Bill b = row.getBill();

            excelRow.createCell(colIndex++).setCellValue(serialNo++);
            if (b != null) { 
                excelRow.createCell(colIndex++).setCellValue(b.getId() != null ? b.getId() : null);
                excelRow.createCell(colIndex++).setCellValue(b.getCreatedAt() != null ? new SimpleDateFormat(sessionController.getApplicationPreference().getShortDateTimeFormat()).format(b.getCreatedAt()) : "");

                String billDept = b.getDeptId() != null ? b.getDeptId() : "";
                if (b.isCancelled()) {
                    billDept += " (Cancelled" + (b.getCancelledBill() != null && b.getCancelledBill().getDeptId() != null ? (" - " + b.getCancelledBill().getDeptId() + ")") : ")" );
                }
                if (b.isRefunded()) {
                    billDept += " (Refunded" + (b.getRefundedBill() != null && b.getRefundedBill().getDeptId() != null ? (" - " + b.getRefundedBill().getDeptId() + ")") : ")" );
                }
                if (b instanceof RefundBill) {
                    billDept += " (Refund Bill)";
                }
                if (b.getBillTypeAtomic() != null && b.getBillTypeAtomic() == BillTypeAtomic.CHANNEL_CANCELLATION_WITH_PAYMENT) {
                    billDept += " (Cancel Bill)";
                }
                excelRow.createCell(colIndex++).setCellValue(billDept);

                excelRow.createCell(colIndex++).setCellValue((b.getPatient() != null && b.getPatient().getPerson() != null) ? b.getPatient().getPerson().getNameWithTitle() : "");
                excelRow.createCell(colIndex++).setCellValue((b.getSingleBillItem() != null && b.getSingleBillItem().getItem() != null && b.getSingleBillItem().getItem().getStaff() != null && b.getSingleBillItem().getItem().getStaff().getPerson() != null) ? b.getSingleBillItem().getItem().getStaff().getPerson().getNameWithTitle() : "");

                SessionInstance si = b.getSingleBillSession() != null ? b.getSingleBillSession().getSessionInstance() : null;
                String sessionName = "";
                if (si != null) {
                    sessionName += si.getName();
                    if (si.getSessionDate() != null) {
                        sessionName += " " + new SimpleDateFormat(sessionController.getApplicationPreference().getShortDateFormat()).format(si.getSessionDate());
                    }
                    if (si.getSessionTime() != null) {
                        sessionName += " " + new SimpleDateFormat(sessionController.getApplicationPreference().getShortTimeFormat()).format(si.getSessionTime());
                    }
                }
                excelRow.createCell(colIndex++).setCellValue(sessionName);

                String itemNames = "";
                if (b.getBillItems() != null && !b.getBillItems().isEmpty()) {
                    for (BillItem bi : b.getBillItems()) {
                        if (bi.getItem() != null && !(bi.getItem() instanceof ServiceSession)) {
                            itemNames += bi.getItem().getName() + "/ ";
                        }
                    }
                }
                excelRow.createCell(colIndex++).setCellValue(itemNames);

                excelRow.createCell(colIndex++).setCellValue(b.getCreater() != null && b.getCreater().getName() != null ? b.getCreater().getName() : "");
                excelRow.createCell(colIndex++).setCellValue(b.getHospitalFee());
                excelRow.createCell(colIndex++).setCellValue(b.getStaffFee());
                excelRow.createCell(colIndex++).setCellValue(b.getTotal());
            } else {
                for (int i = 0; i < 11; i++) {
                    excelRow.createCell(colIndex++).setCellValue("");
                }
            }

            // PaymentMethod Column Data
            addPaymentMethodDataChannelIncomeReports(excelRow, row, colIndex, pmFlags);
        }

        // Footer Row
        Row footerRow = dataSheet.createRow(startRow++);
        int footerColIndex = 9;

        footerRow.createCell(footerColIndex++).setCellValue(bundle.getLong2() != null ? bundle.getLong2() : 0);
        footerRow.createCell(footerColIndex++).setCellValue(bundle.getLong3() != null ? bundle.getLong3() : 0);
        footerRow.createCell(footerColIndex++).setCellValue(bundle.getLong1() != null ? bundle.getLong1() : 0);

        // PaymentMethod Column Footers
        addPaymentMethodFooterDataChannelIncomeReports(footerRow, bundle, footerColIndex, pmFlags);

        return;
    }

    // createExcelForChannelIncomeDailySummaryReport() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // createExcelForChannelSummaryCollectionReport() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private int writeSummaryCollectionHeader(XSSFSheet sheet, SummaryCollectionStyles st, ChannelReportController.WrapperDtoForChannelFutureIncome wrapperDto, Map<String, Object> filter, SimpleDateFormat longDateTime, int lastCol) {
        int rowIndex = 0;

        Row institutionRow = sheet.createRow(rowIndex);
        Cell institutionCell = institutionRow.createCell(0);
        institutionCell.setCellValue(sessionController.getInstitution() != null
                ? sessionController.getInstitution().getName()
                : "Institution");
        institutionCell.setCellStyle(st.title);
        sheet.addMergedRegion(new CellRangeAddress(rowIndex, rowIndex, 0, lastCol));
        rowIndex++;

        Row titleRow = sheet.createRow(rowIndex);
        fillRow(titleRow, 0, lastCol, st.subtitle);
        titleRow.getCell(0).setCellValue("Summary Collection Report");
        sheet.addMergedRegion(new CellRangeAddress(rowIndex, rowIndex, 0, lastCol));
        rowIndex++;
        rowIndex++;

        Row metaRow1 = sheet.createRow(rowIndex++);
        setMeta(metaRow1, 0, "Cashier", wrapperDto.getCashierUserName(), st);
        setMeta(metaRow1, 3, "Shift Start", wrapperDto.getShiftStartAt() != null ? longDateTime.format(wrapperDto.getShiftStartAt()) : "", st);
        setMeta(metaRow1, 5, "Shift End", wrapperDto.getShiftEndAt() != null ? longDateTime.format(wrapperDto.getShiftEndAt()) : "Not Ended", st);

        Row metaRow2 = sheet.createRow(rowIndex++);
        setMeta(metaRow2, 0, "Processed By", wrapperDto.getProcessedBy(), st);
        setMeta(metaRow2, 3, "Processed At", wrapperDto.getProcessDate() != null ? longDateTime.format(wrapperDto.getProcessDate()) : "", st);

        if (filter != null && !filter.isEmpty()) {
            Row filterRow = sheet.createRow(rowIndex++);
            setMeta(filterRow, 0, "Category", filter.get("Category") != null ? filter.get("Category").toString() : "All", st);
            setMeta(filterRow, 3, "Payment Method", filter.get("Payment Method") != null ? filter.get("Payment Method").toString() : "All", st);
        }

        return rowIndex + 1;
    }

    private int writeAppointmentDateSummary(XSSFSheet sheet, SummaryCollectionStyles st, ChannelReportController.WrapperDtoForChannelFutureIncome wrapperDto, SimpleDateFormat longDate, int rowIndex) {
        if (wrapperDto.getSummeryDtos() == null || wrapperDto.getSummeryDtos().isEmpty()) {
            return rowIndex;
        }

        List<com.divudi.core.data.PaymentMethod> summaryMethods = wrapperDto.getSummaryMethods() != null
                ? wrapperDto.getSummaryMethods()
                : new java.util.ArrayList<com.divudi.core.data.PaymentMethod>();
        Map<com.divudi.core.data.PaymentMethod, String> collectionLabels = new LinkedHashMap<>();
        Map<com.divudi.core.data.PaymentMethod, Double> collectionAmounts = new LinkedHashMap<>();
        if (wrapperDto.getCollections() != null) {
            for (ChannelReportController.PaymentMethodCollectionDto c : wrapperDto.getCollections()) {
                collectionLabels.put(c.getPaymentMethod(), c.getLabel());
                collectionAmounts.put(c.getPaymentMethod(), c.getAmount());
            }
        }

        String[] headers = {"Serial", "Appointment Date", "Total Appointments", "Total Amount", "Total Doc Fee", "Total Hospital Fee"};
        int lastCol = headers.length + summaryMethods.size() - 1;

        Row titleRow = sheet.createRow(rowIndex);
        fillRow(titleRow, 0, lastCol, st.sectionHeader);
        titleRow.getCell(0).setCellValue("Summary by Appointment Date");
        sheet.addMergedRegion(new CellRangeAddress(rowIndex, rowIndex, 0, lastCol));
        rowIndex++;

        Row headerRow = sheet.createRow(rowIndex++);
        int hc = 0;
        for (; hc < headers.length; hc++) {
            setCell(headerRow, hc, headers[hc], st.columnHeader);
        }
        for (com.divudi.core.data.PaymentMethod sm : summaryMethods) {
            String lbl = collectionLabels.get(sm);
            setCell(headerRow, hc++, lbl != null ? lbl : sm.getLabel(), st.columnHeader);
        }

        int serial = 1;
        for (ChannelReportController.ChannelIncomeSummeryDto dto : wrapperDto.getSummeryDtos()) {
            Row row = sheet.createRow(rowIndex++);
            int col = 0;
            setCell(row, col++, serial++, st.countCenter);
            setCell(row, col++, dto.getAppoimentDate() != null ? longDate.format(dto.getAppoimentDate()) : "", st.textCenter);
            setCell(row, col++, dto.getTotalActiveAppoinments(), st.count);
            setCell(row, col++, dto.getTotalAmount(), st.amountBold);
            setCell(row, col++, dto.getTotalDocFee(), st.amount);
            setCell(row, col++, dto.getTotalHosFee(), st.amount);
            for (com.divudi.core.data.PaymentMethod sm : summaryMethods) {
                setCell(row, col++, dto.getMethodTotal(sm), st.amount);
            }
        }

        // Footer (totals)
        Row footer = sheet.createRow(rowIndex);
        fillRow(footer, 0, lastCol, st.totalText);
        footer.getCell(0).setCellValue("Total");
        sheet.addMergedRegion(new CellRangeAddress(rowIndex, rowIndex, 0, 1));
        setCell(footer, 2, wrapperDto.getTotalValidAppoinments(), st.totalCount);
        setCell(footer, 3, wrapperDto.getAllTotalAmount(), st.totalAmount);
        setCell(footer, 4, wrapperDto.getAllDoctorFeeTotal(), st.totalAmount);
        setCell(footer, 5, wrapperDto.getAllHosFeeTotal(), st.totalAmount);
        int fc = headers.length;
        for (com.divudi.core.data.PaymentMethod sm : summaryMethods) {
            Double amt = collectionAmounts.get(sm);
            setCell(footer, fc++, amt != null ? amt : 0.0, st.totalAmount);
        }
        rowIndex++;

        return rowIndex + 1;
    }

    private int writeShiftEndCollectionSummary(XSSFSheet sheet, SummaryCollectionStyles st, int rowIndex, ChannelReportController.WrapperDtoForChannelFutureIncome wrapperDto) {
        // Label spans columns 0-3, value sits in column 4
        int valueCol = 4;

        Row titleRow = sheet.createRow(rowIndex);
        fillRow(titleRow, 0, valueCol, st.sectionHeader);
        titleRow.getCell(0).setCellValue("Shift End Collection Summary");
        sheet.addMergedRegion(new CellRangeAddress(rowIndex, rowIndex, 0, valueCol));
        rowIndex++;

        // {label, value, isAmount}
        List<Object[]> lines = new java.util.ArrayList<>();
        if (wrapperDto.getCollections() != null) {
            for (ChannelReportController.PaymentMethodCollectionDto c : wrapperDto.getCollections()) {
                lines.add(new Object[]{"Total " + c.getLabel() + " Collection", c.getAmount(), true});
            }
        }
        int grandTotalLine = lines.size();
        lines.add(new Object[]{"Grand Total Collection", wrapperDto.getGrandCollectionTotal(), true});
        lines.add(new Object[]{"Total Valid Appointments", wrapperDto.getTotalValidAppoinments(), false});
        lines.add(new Object[]{"Cancel and Refund Collection", wrapperDto.getAllCancelTotal() + wrapperDto.getAllRefundTotal(), true});
        lines.add(new Object[]{"Total Cancel Appointments", wrapperDto.getAllCancelAppoinments(), false});
        lines.add(new Object[]{"Total Refund Appointments", wrapperDto.getAllRefundAppoinments(), false});
        lines.add(new Object[]{"Total Cancel And Refund Appointments", wrapperDto.getAllCancelAppoinments() + wrapperDto.getAllRefundAppoinments(), false});

        for (int i = 0; i < lines.size(); i++) {
            Object[] line = lines.get(i);
            boolean grand = i == grandTotalLine;
            Row row = sheet.createRow(rowIndex);
            fillRow(row, 0, valueCol - 1, grand ? st.grandTotalText : st.totalText);
            row.getCell(0).setCellValue((String) line[0]);
            sheet.addMergedRegion(new CellRangeAddress(rowIndex, rowIndex, 0, valueCol - 1));
            CellStyle valueStyle = grand ? st.grandTotalAmount : ((Boolean) line[2] ? st.totalAmount : st.totalCount);
            setCell(row, valueCol, ((Number) line[1]).doubleValue(), valueStyle);
            rowIndex++;
        }
        return rowIndex;
    }

    private void writeSignatureBlock(XSSFSheet sheet, SummaryCollectionStyles st, int rowIndex, int lastCol) {
        String[] labels = {"Cashier Signature", "Handover Date / Time", "Received By (Name & Signature)"};
        int span = Math.max((lastCol + 1) / 3, 1);
        Row row = sheet.createRow(rowIndex);
        for (int i = 0; i < labels.length; i++) {
            int first = i * span;
            int last = (i == labels.length - 1) ? Math.max(lastCol, first) : first + span - 1;
            // Leave a one-column gap between signature lines
            int lineLast = (i == labels.length - 1) ? last : Math.max(first, last - 1);
            fillRow(row, first, lineLast, st.signature);
            row.getCell(first).setCellValue(labels[i]);
            if (lineLast > first) {
                sheet.addMergedRegion(new CellRangeAddress(rowIndex, rowIndex, first, lineLast));
            }
        }
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void setupSummaryCollectionPrint(XSSFSheet sheet, int lastCol) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setupSummaryCollectionPrint — see lower::lir's module docs");
    }

    private void fillRow(Row row, int firstCol, int lastCol, CellStyle style) {
        for (int c = firstCol; c <= lastCol; c++) {
            Cell cell = row.getCell(c) != null ? row.getCell(c) : row.createCell(c);
            cell.setCellStyle(style);
        }
    }

    private void setCell(Row row, int col, String value, CellStyle style) {
        Cell cell = row.createCell(col);
        cell.setCellValue(value != null ? value : "");
        cell.setCellStyle(style);
    }

    private void setCell(Row row, int col, double value, CellStyle style) {
        Cell cell = row.createCell(col);
        cell.setCellValue(value);
        cell.setCellStyle(style);
    }

    private void setMeta(Row row, int col, String label, String value, SummaryCollectionStyles st) {
        setCell(row, col, label + " : " + (value != null ? value : ""), st.metaLabel);
    }

    // TODO(body: retention_unresolved_qualified_name)
    public void insertExcelReportHeader(Sheet sheet, String reportTitle, List<String[]> filterPairs, int mergeCol) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for insertExcelReportHeader — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    public void appendExcelPrintedByFooter(Sheet sheet, int mergeCol) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for appendExcelPrintedByFooter — see lower::lir's module docs");
    }

    private static class SummaryCollectionStyles {

        // TODO(body: retention_unresolved_qualified_name)
        SummaryCollectionStyles(XSSFWorkbook wb) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("not implemented");
        }
        final CellStyle title;
        final CellStyle subtitle;
        final CellStyle metaLabel;
        final CellStyle metaValue;
        final CellStyle sectionHeader;
        final CellStyle columnHeader;
        final CellStyle text;
        final CellStyle textCenter;
        final CellStyle countCenter;
        final CellStyle count;
        final CellStyle amount;
        final CellStyle amountBold;
        final CellStyle statusReversed;
        final CellStyle totalText;
        final CellStyle totalCount;
        final CellStyle totalAmount;
        final CellStyle grandTotalText;
        final CellStyle grandTotalAmount;
        final CellStyle signature;

        private static CellStyle bordered(XSSFWorkbook wb) {
            CellStyle s = wb.createCellStyle();
            s.setBorderTop(BorderStyle.THIN);
            s.setBorderBottom(BorderStyle.THIN);
            s.setBorderLeft(BorderStyle.THIN);
            s.setBorderRight(BorderStyle.THIN);
            return s;
        }

        // TODO(body: retention_unresolved_qualified_name)
        private static void fill(CellStyle s, byte[] rgb) {
            throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fill — see lower::lir's module docs");
        }
    }
}
