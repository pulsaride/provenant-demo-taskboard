package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.InstitutionController;
import com.divudi.domain.core.data.ReportViewType;
import com.divudi.core.data.dto.PharmacyReturnWithoutTrasingBillDTO;
import com.divudi.core.data.dto.PharmacyReturnWithoutTrasingBillItemDTO;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.BillService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class PharmacyReturnWithoutTrasingReportController implements Serializable {

    private static final long serialVersionUID = 1L;

    private Date fromDate;

    private Date toDate;

    private Institution institution;

    private Institution site;

    private Department department;

    private ReportViewType reportViewType;

    private List<PharmacyReturnWithoutTrasingBillDTO> billReportData;

    private List<PharmacyReturnWithoutTrasingBillItemDTO> billItemReportData;

    private PharmacyReturnWithoutTrasingBillDTO summaryRow;

    private int totalRecordCount;

    private String fontSizeForScreen = "12px";

    private Integer rowsPerPageForScreen = 25;

    @Autowired
    @Lazy
    private BillService billService;

    private final InstitutionController institutionController;

    private final DepartmentController departmentController;

    public PharmacyReturnWithoutTrasingReportController(InstitutionController institutionController, DepartmentController departmentController) {
        this.institutionController = institutionController;
        this.departmentController = departmentController;
    }

    public void processReport() {
        // Clear any previous messages
        clearReportData();

        try {
            // Validation
            if (reportViewType == null) {
                JsfUtil.addErrorMessage("Please select a report view type.");
                return;
            }

            if (fromDate == null || toDate == null) {
                JsfUtil.addErrorMessage("Please select both from and to dates.");
                return;
            }

            if (fromDate.after(toDate)) {
                JsfUtil.addErrorMessage("From date cannot be after to date.");
                return;
            }

            // Check for reasonable date range (not more than 1 year)
            long daysDiff = (toDate.getTime() - fromDate.getTime()) / (1000 * 60 * 60 * 24);
            if (daysDiff > 365) {
                JsfUtil.addErrorMessage("Date range cannot exceed 1 year. Please select a smaller date range.");
                return;
            }

            switch (reportViewType) {
                case BY_BILL:
                    processReportByBill();
                    break;
                case BY_BILL_ITEM:
                    processReportByBillItem();
                    break;
                default:
                    JsfUtil.addErrorMessage("Unsupported report view type: " + reportViewType.getLabel());
                    break;
            }
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error processing report: " + e.getMessage());
            System.err.println("🚨 FATAL ERROR: Report processing failed: " + e.getMessage());
            e.printStackTrace();
        }
    }

    private void processReportByBill() {
        // Clear previous data
        billItemReportData = null;
        summaryRow = null;

        try {
            System.out.println("🔍 DEBUG: Processing Bill Report with filters:");
            System.out.println("  - From Date: " + fromDate);
            System.out.println("  - To Date: " + toDate);
            System.out.println("  - Institution: " + (institution != null ? institution.getName() : "All"));
            System.out.println("  - Site: " + (site != null ? site.getName() : "All"));
            System.out.println("  - Department: " + (department != null ? department.getName() : "All"));

            // Fetch bill-level data
            billReportData = billService.fetchPharmacyReturnWithoutTrasingBillDTOs(
                    fromDate, toDate, institution, site, department);

            calculateBillSummary();

            if (billReportData != null && !billReportData.isEmpty()) {
                JsfUtil.addSuccessMessage("Report generated successfully. Found " + totalRecordCount + " bills.");
                System.out.println("✅ SUCCESS: Generated bill report with " + totalRecordCount + " records");
            } else {
                JsfUtil.addInfoMessage("No records found for the selected criteria. Check the server logs for debugging details.");
                System.out.println("⚠️ INFO: No bill records found - check if data exists with different bill types or date ranges");
            }
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error generating bill report: " + e.getMessage());
            System.err.println("🚨 ERROR: Bill report generation failed: " + e.getMessage());
            e.printStackTrace();
        }
    }

    private void processReportByBillItem() {
        // Clear previous data
        billReportData = null;
        summaryRow = null;

        try {
            System.out.println("🔍 DEBUG: Processing Bill Item Report with same filters...");

            // Fetch item-level data
            billItemReportData = billService.fetchPharmacyReturnWithoutTrasingBillItemDTOs(
                    fromDate, toDate, institution, site, department);

            calculateBillItemSummary();

            if (billItemReportData != null && !billItemReportData.isEmpty()) {
                JsfUtil.addSuccessMessage("Report generated successfully. Found " + billItemReportData.size() + " bill items.");
                System.out.println("✅ SUCCESS: Generated bill item report with " + billItemReportData.size() + " records");
            } else {
                JsfUtil.addInfoMessage("No bill items found for the selected criteria. Check the server logs for debugging details.");
                System.out.println("⚠️ INFO: No bill item records found");
            }
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error generating bill item report: " + e.getMessage());
            System.err.println("🚨 ERROR: Bill item report generation failed: " + e.getMessage());
            e.printStackTrace();
        }
    }

    private void calculateBillSummary() {
        // Initialize totals
        double totalGross = 0.0;
        double totalNet = 0.0;
        double totalDiscount = 0.0;
        double totalCost = 0.0;
        double totalPurchase = 0.0;
        double totalRetail = 0.0;

        totalRecordCount = 0;

        if (billReportData != null) {
            for (PharmacyReturnWithoutTrasingBillDTO dto : billReportData) {
                totalGross += (dto.getGrossTotal() != null ? dto.getGrossTotal() : 0.0);
                totalNet += (dto.getNetTotal() != null ? dto.getNetTotal() : 0.0);
                totalDiscount += (dto.getDiscount() != null ? dto.getDiscount() : 0.0);
                totalCost += (dto.getTotalCostValue() != null ? dto.getTotalCostValue() : 0.0);
                totalPurchase += (dto.getTotalPurchaseValue() != null ? dto.getTotalPurchaseValue() : 0.0);
                totalRetail += (dto.getTotalRetailValue() != null ? dto.getTotalRetailValue() : 0.0);
            }
            totalRecordCount = billReportData.size();
        }

        // Create summary row
        summaryRow = new PharmacyReturnWithoutTrasingBillDTO();
        summaryRow.setGrossTotal(totalGross);
        summaryRow.setNetTotal(totalNet);
        summaryRow.setDiscount(totalDiscount);
        summaryRow.setTotalCostValue(totalCost);
        summaryRow.setTotalPurchaseValue(totalPurchase);
        summaryRow.setTotalRetailValue(totalRetail);
    }

    private void calculateBillItemSummary() {
        // For bill items, we could also calculate summary if needed
        // For now, just set the count
        totalRecordCount = (billItemReportData != null) ? billItemReportData.size() : 0;
    }

    public void resetFilters() {
        try {
            fromDate = CommonFunctions.getStartOfDay();
            toDate = CommonFunctions.getEndOfDay();
            institution = null;
            site = null;
            department = null;
            reportViewType = null;
            clearReportData();
            JsfUtil.addInfoMessage("Filters reset to default values.");
        } catch (Exception e) {
            System.err.println("🚨 ERROR: Failed to reset filters: " + e.getMessage());
            JsfUtil.addErrorMessage("Error resetting filters: " + e.getMessage());
        }
    }

    public void clearReportData() {
        billReportData = null;
        billItemReportData = null;
        summaryRow = null;
        totalRecordCount = 0;
    }

    @PostConstruct
    public void init() {
        try {
            System.out.println("🔧 Initializing PharmacyReturnWithoutTrasingReportController...");
            // Set default dates if not already set
            if (fromDate == null) {
                fromDate = CommonFunctions.getStartOfDay();
            }
            if (toDate == null) {
                toDate = CommonFunctions.getEndOfDay();
            }
            clearReportData();
            System.out.println("✅ Controller initialized successfully");
        } catch (Exception e) {
            System.err.println("🚨 ERROR: Failed to initialize controller: " + e.getMessage());
            e.printStackTrace();
        }
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay();
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay();
        }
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

    public ReportViewType getReportViewType() {
        return reportViewType;
    }

    public void setReportViewType(ReportViewType reportViewType) {
        this.reportViewType = reportViewType;
    }

    public List<PharmacyReturnWithoutTrasingBillDTO> getBillReportData() {
        return billReportData;
    }

    public void setBillReportData(List<PharmacyReturnWithoutTrasingBillDTO> billReportData) {
        this.billReportData = billReportData;
    }

    public List<PharmacyReturnWithoutTrasingBillItemDTO> getBillItemReportData() {
        return billItemReportData;
    }

    public void setBillItemReportData(List<PharmacyReturnWithoutTrasingBillItemDTO> billItemReportData) {
        this.billItemReportData = billItemReportData;
    }

    public PharmacyReturnWithoutTrasingBillDTO getSummaryRow() {
        return summaryRow;
    }

    public void setSummaryRow(PharmacyReturnWithoutTrasingBillDTO summaryRow) {
        this.summaryRow = summaryRow;
    }

    public int getTotalRecordCount() {
        return totalRecordCount;
    }

    public void setTotalRecordCount(int totalRecordCount) {
        this.totalRecordCount = totalRecordCount;
    }

    public String getFontSizeForScreen() {
        return fontSizeForScreen;
    }

    public void setFontSizeForScreen(String fontSizeForScreen) {
        this.fontSizeForScreen = fontSizeForScreen;
    }

    public Integer getRowsPerPageForScreen() {
        return rowsPerPageForScreen;
    }

    public void setRowsPerPageForScreen(Integer rowsPerPageForScreen) {
        this.rowsPerPageForScreen = rowsPerPageForScreen;
    }
}
