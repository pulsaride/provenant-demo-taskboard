package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.BillBeanController; import com.divudi.bean.common.BillController; import com.divudi.bean.common.BillSearch; import com.divudi.bean.common.ConfigOptionApplicationController; import com.divudi.bean.common.DataAdministrationController; import com.divudi.bean.common.DepartmentController; import com.divudi.bean.common.EnumController; import com.divudi.bean.common.ExcelController; import com.divudi.adapters.out.legacy.bean.common.OpdPreSettleController; import com.divudi.adapters.out.legacy.bean.common.PdfController; import com.divudi.adapters.out.legacy.bean.common.ReportTimerController; import com.divudi.bean.common.SessionController; import com.divudi.adapters.out.legacy.bean.common.TokenController; import com.divudi.adapters.out.legacy.bean.common.TransferController; import com.divudi.bean.common.WebUserController;

import static com.divudi.domain.core.data.ReportViewType.BY_BILL;
import static com.divudi.domain.core.data.ReportViewType.BY_BILL_ITEM;
import static com.divudi.domain.core.data.ReportViewType.BY_BILL_TYPE;

import com.divudi.adapters.out.legacy.bean.cashTransaction.CashBookEntryController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerEntryController;
import com.divudi.bean.channel.ChannelSearchController;
import com.divudi.adapters.out.legacy.bean.channel.analytics.ReportTemplateController;
import com.divudi.adapters.out.legacy.bean.opd.OpdBillController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyController;
import com.divudi.domain.core.data.BillCategory;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.HistoricalRecordType;
import com.divudi.core.data.IncomeBundle;
import com.divudi.core.data.IncomeRow;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.PharmacyBundle;
import com.divudi.adapters.out.legacy.core.data.PharmacyRow;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.domain.core.data.ReportViewType;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.core.data.dto.PharmacyIncomeBillDTO;
import com.divudi.core.data.dto.PharmacyIncomeBillItemDTO;
import com.divudi.core.data.dto.PharmacyMovementOutByItemDTO;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.adapters.out.legacy.core.data.pharmacy.DailyStockBalanceReport;
import com.divudi.core.data.reports.SummaryReports;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFinanceDetails;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.HistoricalRecord;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.StockBill;
import com.divudi.core.entity.Upload;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.DrawerFacade;
import com.divudi.adapters.out.legacy.core.facade.HistoricalRecordFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.core.facade.StockHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.UploadFacade;
import com.divudi.domain.core.util.BigDecimalUtil;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyService;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.HistoricalRecordService;
import com.divudi.adapters.out.legacy.service.PharmacyAsyncReportService;
import com.divudi.adapters.out.legacy.service.StockHistoryService;
import com.itextpdf.text.BaseColor;
import com.itextpdf.text.Document;
import com.itextpdf.text.Element;
import com.itextpdf.text.Font;
import com.itextpdf.text.FontFactory;
import com.itextpdf.text.PageSize;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.Phrase;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.VerticalAlignment;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFCell;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFFont;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ui_component_library_type_not_emitted: downloadingExcel: StreamedContent)
// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class PharmacySummaryReportController implements Serializable {

    public PharmacySummaryReportController() {
    }

    private static final long serialVersionUID = 1L;

    @Inject
    private ReportTimerController reportTimerController;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private StockHistoryFacade stockHistoryFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private DrawerFacade drawerFacade;

    @Autowired
    @Lazy
    private BillService billService;

    @Autowired
    @Lazy
    StockHistoryService stockHistoryService;

    @Autowired
    @Lazy
    HistoricalRecordService historicalRecordService;

    @Autowired
    @Lazy
    HistoricalRecordFacade historicalRecordFacade;

    @Autowired
    @Lazy
    PharmacyAsyncReportService pharmacyAsyncReportService;

    @Autowired
    @Lazy
    PharmacyService pharmacyService;

    @Autowired
    @Lazy
    UploadFacade uploadFacade;

    @Inject
    private BillBeanController billBean;

    @Inject
    StockController stockController;

    @Inject
    private SessionController sessionController;

    @Inject
    private TransferController transferController;

    @Inject
    private PharmacySaleBhtController pharmacySaleBhtController;

    @Inject
    private WebUserController webUserController;

    @Inject
    private OpdPreSettleController opdPreSettleController;

    @Inject
    private PharmacyPreSettleController pharmacyPreSettleController;

    @Inject
    private TokenController tokenController;

    @Inject
    private DepartmentController departmentController;

    @Inject
    private BillSearch billSearch;

    @Inject
    private PharmacyBillSearch pharmacyBillSearch;

    @Inject
    private OpdBillController opdBillController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private ChannelSearchController channelSearchController;

    @Inject
    private ReportTemplateController reportTemplateController;

    @Inject
    private CashBookEntryController cashBookEntryController;

    @Inject
    private ExcelController excelController;

    @Inject
    private PdfController pdfController;

    @Inject
    private DrawerEntryController drawerEntryController;

    @Inject
    private DrawerController drawerController;

    @Inject
    private EnumController enumController;

    @Inject
    BillController billController;

    @Inject
    DataAdministrationController dataAdministrationController;

    @Inject
    PharmacyController pharmacyController;

    private String visitType;

    private String methodType;

    private String searchType;

    private String reportType;

    Long rowsPerPageForScreen;

    Long rowsPerPageForPrinting;

    private String fontSizeForPrinting;

    private String fontSizeForScreen;

    private Date fromDate;

    private Date toDate;

    private List<Bill> bills;

    private List<ReportViewType> reportViewTypes;

    private ReportViewType reportViewType;

    private double total;

    private double discount;

    private double netTotal;

    private Category category;

    private BillType billType;

    private BillTypeAtomic billTypeAtomic;

    private BillClassType billClassType;

    private PaymentMethod paymentMethod;

    private AdmissionType admissionType;

    private PaymentScheme paymentScheme;

    private List<PaymentMethod> paymentMethods;

    private WebUser webUser;

    private Staff staff;

    private Staff currentStaff;

    private Institution institution;

    private Institution creditCompany;

    private Institution dealer;

    private Institution site;

    private Institution toSite;

    private Institution fromInstitution;

    private Institution toInstitution;

    private Department department;

    private Department fromDepartment;

    private Department toDepartment;

    private Patient patient;

    private PatientEncounter patientEncounter;

    private Item item;

    private SearchKeyword searchKeyword;

    private ReportKeyWord reportKeyWord;

    private IncomeBundle bundle;

    private PharmacyBundle pharmacyBundle;

    private PharmacyBundle pharmacyTransferBundle;

    private IncomeRow floatInRow;

    private IncomeRow floatOutRow;

    private List<IncomeRow> floatRows;

    private ReportTemplateRowBundle bundleReport;

    private DailyStockBalanceReport dailyStockBalanceReport;

    private int maxResult = 50;

    private List<HistoricalRecord> historicalRecords;

    private boolean includeArchived = false;
    // TODO(methods_dropped_legacy_signature: getDownloadingExcel, setDownloadingExcel, getFile, setFile, downloadHistoricalRecordFile)

    public String navigateToPharmacyIncomeReport() {
        reportViewTypes = Arrays.asList(ReportViewType.BY_BILL, ReportViewType.BY_BILL_TYPE, ReportViewType.BY_DISCOUNT_TYPE_AND_ADMISSION_TYPE, ReportViewType.BY_BILL_TYPE_AND_DISCOUNT_TYPE_AND_ADMISSION_TYPE);
        reportViewType = ReportViewType.BY_BILL;
        return "/pharmacy/reports/summary_reports/pharmacy_income_report?faces-redirect=true";
    }

    public String navigateToPharmacyMovementOutBySaleIssueAndConsumptionWithCurrentStockReport() {
        reportViewTypes = Arrays.asList(ReportViewType.BY_BILL, ReportViewType.BY_BILL_TYPE, ReportViewType.BY_ITEM);
        reportViewType = ReportViewType.BY_ITEM;
        return "/pharmacy/reports/movement_reports/movement_out_by_sale_issue_and_consumption_with_current_stock_report?faces-redirect=true";
    }

    public String navigateToPharmacyProcurementReport() {
        return "/pharmacy/reports/procurement_reports/pharmacy_procurement_report?faces-redirect=true";
    }

    public String navigateToPharmacyIncomeAndCostReport() {
        reportViewTypes = Arrays.asList(ReportViewType.BY_BILL, ReportViewType.BY_BILL_TYPE, ReportViewType.BY_BILL_ITEM);
        reportViewType = ReportViewType.BY_BILL;
        return "/pharmacy/reports/summary_reports/pharmacy_income_and_cost_report?faces-redirect=true";
    }

    public String navigateToDailyStockValuesReport() {
        if (institution == null) {
            institution = sessionController.getInstitution();
        }
        if (site == null) {
            site = sessionController.getLoggedSite();
        }
        if (department == null) {
            department = sessionController.getDepartment();
        }
        return "/pharmacy/reports/summary_reports/daily_stock_values_report?faces-redirect=true";
    }

    public String navigateToBillTypeIncome() {
        return "/pharmacy/reports/summary_reports/bill_type_income?faces-redirect=true";
    }

    public String navigateToAllItemMovementSummary() {
        return "/pharmacy/reports/summary_reports/all_item_movement_summary?faces-redirect=true";
    }

    public String navigateToF9bReport() {
        return "/pharmacy/reports/summary_reports/pharmacy_f9b_report?faces-redirect=true";
    }

    public String navigatToBillListByBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        this.billTypeAtomic = billTypeAtomic;
        listBills();
        return "/pharmacy/reports/summary_reports/bills?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:calculateStockValueAtRetailRate)
    public void processDailyStockBalanceReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processDailyStockBalanceReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateStockValueAtRetailRateOptimized)
    private double calculateStockValueAtRetailRate(Date date, Department dept) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockValueAtRetailRate — see lower::lir's module docs");
    }

    public void listBillTypes() {
        reportTimerController.trackReportExecution(() -> {
            bundleReport = new ReportTemplateRowBundle();
            Map<String, Object> params = new HashMap<>();
            List<BillTypeAtomic> btas = new ArrayList<>();
            StringBuilder jpql = new StringBuilder("select new com.divudi.core.data.ReportTemplateRow("
                    + "b.billType, b.billClassType, b.billTypeAtomic, count(b), sum(b.total), sum(b.discount), sum(b.netTotal))"
                    + " from Bill b where b.retired=:ret ");
            params.put("ret", false);
            btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE);
            btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED);
            btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_REFUND);

            btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS);
            btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS);
            btas.add(BillTypeAtomic.PHARMACY_DIRECT_PURCHASE);
            btas.add(BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_CANCELLED);
            btas.add(BillTypeAtomic.ACCEPT_ISSUED_MEDICINE_INWARD);

            btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE);
            btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION);
            btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN);
            btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE);
            btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION);
            btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN);

            btas.add(BillTypeAtomic.PHARMACY_GRN);
            btas.add(BillTypeAtomic.PHARMACY_GRN_CANCELLED);
            btas.add(BillTypeAtomic.PHARMACY_GRN_REFUND);
            btas.add(BillTypeAtomic.PHARMACY_GRN_RETURN);
            btas.add(BillTypeAtomic.PHARMACY_GRN_PAYMENT);
            btas.add(BillTypeAtomic.PHARMACY_GRN_PAYMENT_CANCELLED);

            params.put("btas", btas);
            jpql.append(" and b.billTypeAtomic in :btas ");

            if (toDate != null && fromDate != null) {
                jpql.append(" and b.createdAt between :fromDate and :toDate ");
                params.put("toDate", toDate);
                params.put("fromDate", fromDate);
            }

            if (institution != null) {
                params.put("ins", institution);
                jpql.append(" and b.department.institution = :ins ");
            }

            if (department != null) {
                params.put("dep", department);
                jpql.append(" and b.department = :dept ");
            }

            if (site != null) {
                params.put("site", site);
                jpql.append(" and b.department.site = :site ");
            }

            if (webUser != null) {
                jpql.append(" and b.creater=:wu ");
                params.put("wu", webUser);
            }

            jpql.append(" group by b.billType, b.billClassType, b.billTypeAtomic ");
            List<ReportTemplateRow> rows = (List<ReportTemplateRow>) getBillFacade().findLightsByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);

            bundleReport.setReportTemplateRows(rows);
            bundleReport.calculateTotalByValues();
        }, SummaryReports.BILL_TYPE_LIST_REPORT, sessionController.getLoggedUser());
    }

    public void listBills() {
        bills = null;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select b from Bill b where 1=1 ");
        if (toDate != null && fromDate != null) {
            jpql.append(" and b.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }

        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" and b.department.institution = :ins ");
        }

        if (department != null) {
            params.put("dep", department);
            jpql.append(" and b.department = :dept ");
        }

        if (site != null) {
            params.put("site", site);
            jpql.append(" and b.department.site = :site ");
        }

        if (webUser != null) {
            jpql.append(" and b.creater=:wu ");
            params.put("wu", webUser);
        }

        if (billClassType != null) {
            jpql.append(" and type(b)=:billClassType ");
            switch (billClassType) {
                case Bill:
                case OtherBill:
                    params.put("billClassType", com.divudi.core.entity.Bill.class);
                    break;
                case BilledBill:
                    params.put("billClassType", com.divudi.core.entity.BilledBill.class);
                    break;
                case CancelledBill:
                    params.put("billClassType", com.divudi.core.entity.CancelledBill.class);
                    break;
                case PreBill:
                    params.put("billClassType", com.divudi.core.entity.PreBill.class);
                    break;
                case RefundBill:
                    params.put("billClassType", com.divudi.core.entity.RefundBill.class);
                    break;

            }
        }

        if (billType != null) {
            jpql.append(" and b.billType=:billType ");
            params.put("billType", billType);
        }

        if (billTypeAtomic != null) {
            jpql.append(" and b.billTypeAtomic=:billTypeAtomic ");
            params.put("billTypeAtomic", billTypeAtomic);
        }

        // Order by bill ID
        jpql.append(" order by b.id ");

        // Execute the query
        bills = getBillFacade().findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);

        if (bills != null) {
            for (Bill bill : bills) {
                if (bill != null) {
                    total += bill.getTotal();
                    netTotal += bill.getNetTotal();
                    discount += bill.getDiscount();
                }
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:setDownloadingExcel)
    public void resetAllFiltersExceptDateRange() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetAllFiltersExceptDateRange — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:resetAllFiltersExceptDateRange)
    public void resetAllFilters() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetAllFilters — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:processPharmacyIncomeReportByBill)
    public void processPharmacyIncomeReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPharmacyIncomeReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:processMovementOutWithStockReportByBillType)
    public void processMovementOutBySaleIssueAndConsumptionWithCurrentStockReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processMovementOutBySaleIssueAndConsumptionWithCurrentStockReport — see lower::lir's module docs");
    }

    public void processPharmacyProcurementReport() {
        if (reportViewType == null) {
            JsfUtil.addErrorMessage("Please select a report view type.");
            return;
        }

        switch (reportViewType) {
            case BY_BILL:
                processPharmacyProcurementReportByBill();
                break;
            default:
                JsfUtil.addErrorMessage("Unsupported report view type: " + reportViewType.getLabel());
                break;
        }
    }

    public void processPharmacyProcurementReportByBill() {
        List<BillTypeAtomic> billTypeAtomics = getPharmacyProcurementBillTypes();
        List<Bill> bills = billService.fetchBills(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, null, null);
        pharmacyBundle = new PharmacyBundle(bills);
        pharmacyBundle.generateProcurementForBills();
    }

    // TODO(body: retention_calls_stubbed_member:generateAllItemMovementReport)
    public void generateAllItemMovementReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateAllItemMovementReport — see lower::lir's module docs");
    }

    public void viewAlreadyAvailableAllItemMovementSummaryReports() {
        StringBuilder jpql = new StringBuilder((("select hr from HistoricalRecord hr " + "where hr.retired=false ") + "and hr.historicalRecordType=:type ") + "and hr.variableName=:vn ");
        Map<String, Object> params = new HashMap<>();
        params.put("type", HistoricalRecordType.ASYNC_REPORT);
        params.put("vn", "AllItemMovementSummary");
        if (institution != null) {
            jpql.append(" and hr.institution=:ins ");
            params.put("ins", institution);
        } else {
            jpql.append(" and hr.institution is null ");
        }
        if (site != null) {
            jpql.append(" and hr.site=:site ");
            params.put("site", site);
        } else {
            jpql.append(" and hr.site is null ");
        }
        if (department != null) {
            jpql.append(" and hr.department=:dep ");
            params.put("dep", department);
        } else {
            jpql.append(" and hr.department is null ");
        }
        if (fromDate != null) {
            jpql.append(" and hr.fromDateTime = :fd ");
            params.put("fd", fromDate);
        }
        if (toDate != null) {
            jpql.append(" and hr.toDateTime = :td ");
            params.put("td", toDate);
        }
        jpql.append(" order by hr.fromDateTime desc");
        historicalRecords = historicalRecordFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:fixDiscountsAndMarginsInRows)
    public void processPharmacyIncomeReportByBillType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPharmacyIncomeReportByBillType — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchBills)
    public void processMovementOutWithStockReportByBillType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processMovementOutWithStockReportByBillType — see lower::lir's module docs");
    }

    public List<BillTypeAtomic> getPharmacyMovementOutBillTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_RETAIL_SALE, BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED, BillTypeAtomic.PHARMACY_RETAIL_SALE_REFUND, BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS, BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER, BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY, BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS, BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK, BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK_CANCELLED, BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK_REFUND, BillTypeAtomic.PHARMACY_WHOLESALE, BillTypeAtomic.PHARMACY_WHOLESALE_CANCELLED, BillTypeAtomic.PHARMACY_WHOLESALE_PRE, BillTypeAtomic.PHARMACY_WHOLESALE_REFUND, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN, BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE, BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN, BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE, BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_RETURN, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE_CANCELLATION, BillTypeAtomic.ACCEPT_RETURN_MEDICINE_INWARD, BillTypeAtomic.ACCEPT_RETURN_MEDICINE_THEATRE, BillTypeAtomic.PHARMACY_DIRECT_ISSUE, BillTypeAtomic.PHARMACY_DIRECT_ISSUE_CANCELLED, BillTypeAtomic.PHARMACY_ISSUE, BillTypeAtomic.PHARMACY_ISSUE_CANCELLED, BillTypeAtomic.PHARMACY_ISSUE_RETURN, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_CANCELLED, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_REFUND);
    }

    public List<BillTypeAtomic> getPharmacyIncomeBillTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_RETAIL_SALE, BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED, BillTypeAtomic.PHARMACY_RETAIL_SALE_REFUND, BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS, BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS, BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER, BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK, BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK_CANCELLED, BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK_REFUND, BillTypeAtomic.PHARMACY_WHOLESALE, BillTypeAtomic.PHARMACY_WHOLESALE_CANCELLED, BillTypeAtomic.PHARMACY_WHOLESALE_PRE, BillTypeAtomic.PHARMACY_WHOLESALE_REFUND, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN, BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE, BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN, BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE, BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_RETURN, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE_CANCELLATION, BillTypeAtomic.ACCEPT_RETURN_MEDICINE_INWARD, BillTypeAtomic.ACCEPT_RETURN_MEDICINE_THEATRE);
    }

    public List<BillTypeAtomic> getPharmacyProcurementBillTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_GRN, BillTypeAtomic.PHARMACY_GRN_CANCELLED, BillTypeAtomic.PHARMACY_GRN_REFUND, BillTypeAtomic.PHARMACY_GRN_RETURN, BillTypeAtomic.PHARMACY_GRN_WHOLESALE, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_CANCELLED, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_CANCELLED);
    }

    // TODO(body: retention_calls_stubbed_member:fixDiscountsAndMarginsInRows)
    public void processPharmacyIncomeReportByDiscountTypeAndAdmissionType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPharmacyIncomeReportByDiscountTypeAndAdmissionType — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:processF9bIncomeSection)
    public void processF9bReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processF9bReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fixDiscountsAndMarginsInRows)
    private void processF9bIncomeSection() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processF9bIncomeSection — see lower::lir's module docs");
    }

    private void processF9bTransferSection() {
        pharmacyTransferBundle = pharmacyService.fetchPharmacyTransferValueByBillTypeDto(fromDate, toDate, institution, site, department, null, null, null);
    }

    private void processF9bFloatSection() {
        List<BillTypeAtomic> floatInTypes = Arrays.asList(BillTypeAtomic.FUND_TRANSFER_RECEIVED_BILL, BillTypeAtomic.FUND_TRANSFER_RECEIVED_BILL_CANCELLED);
        List<BillTypeAtomic> floatOutTypes = Arrays.asList(BillTypeAtomic.FUND_TRANSFER_BILL, BillTypeAtomic.FUND_TRANSFER_BILL_CANCELLED, BillTypeAtomic.FUND_TRANSFER_BILL_DECLINED);
        floatInRow = fetchFloatSummaryRow(floatInTypes);
        floatInRow.setRowType("Float In");
        floatOutRow = fetchFloatSummaryRow(floatOutTypes);
        floatOutRow.setRowType("Float Out");
        floatRows = new ArrayList<>();
        floatRows.add(floatInRow);
        floatRows.add(floatOutRow);
    }

    // TODO(body: retention_calls_stubbed_member:new IncomeRow)
    private IncomeRow fetchFloatSummaryRow(List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchFloatSummaryRow — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fixDiscountsAndMarginsInRows)
    public void processPharmacyIncomeReportByBillTypeAndDiscountTypeAndAdmissionType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPharmacyIncomeReportByBillTypeAndDiscountTypeAndAdmissionType — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fixDiscountsAndMarginsInRows)
    public void processPharmacyIncomeReportByBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPharmacyIncomeReportByBill — see lower::lir's module docs");
    }

    public String getReportHeader() {
        return "Date From: " + getFromDateFormatted() +
               " To: " + getToDateFormatted() +
               "   |   Site: " + (site == null ? "All institutions" : site.getName()) +
               "   |   Department: " + (department == null ? "All departments" : department.getName()) +
               "   |   Admission Type: " + (admissionType == null ? "All admission types" : admissionType.getName()) +
               "   |   Discount Scheme: " + (paymentScheme == null ? "All discount schemes" : paymentScheme.getName()) +
               "   |   Report Type: " + (reportViewType == null ? "" : reportViewType.getLabel());
    }

    public Map<String, Object> getFiltersForPharmacyIncomeReport() {
        SimpleDateFormat sdf = new SimpleDateFormat(sessionController.getApplicationPreference().getLongDateTimeFormat());
        Map<String, Object> filters = new LinkedHashMap<>();

        filters.put("From Date", fromDate != null ? sdf.format(fromDate) : "None");
        filters.put("To Date", toDate != null ? sdf.format(toDate) : "None");
      
        filters.put("Institution", institution != null ? institution.getName() : "All");
        filters.put("Site", site != null ? site.getName() : "All");
        filters.put("Department", department != null ? department.getName() : "All");
        filters.put("Admission Type", admissionType != null ? admissionType.getName() : "All");
        filters.put("Discount Scheme", paymentScheme != null ? paymentScheme.getName() : "All");
        filters.put("Report Type", reportViewType != null ? reportViewType.getLabel() : "All");

        return filters;
    }

    public void postProcessExcel(Object document) {
        XSSFWorkbook workbook = (XSSFWorkbook) document;
        XSSFSheet sheet = workbook.getSheetAt(0);

        // --- Build filter map ---
        Map<String, Object> filters = getFiltersForPharmacyIncomeReport();

        // --- Calculate how many param rows needed (4 label-value pairs per row) ---
        int PAIRS_PER_ROW = 4;
        int COLS_PER_ROW  = PAIRS_PER_ROW * 2; // 8 columns (label + value alternating)
        int paramRowCount = (int) Math.ceil((double) filters.size() / PAIRS_PER_ROW);

        // Total header rows: title + date + blank + param rows
        int headerRows = 3 + paramRowCount;
        sheet.shiftRows(0, sheet.getLastRowNum(), headerRows);

        // --- Calculate actual max columns AFTER shifting ---
        int lastCol = COLS_PER_ROW - 1; // minimum needed for param table
        for (Row row : sheet) {
            if (row.getRowNum() < headerRows) continue;
            short cellNum = row.getLastCellNum();
            if (cellNum - 1 > lastCol) lastCol = cellNum - 1;
        }

        // ================================================================
        // STYLES
        // ================================================================
        XSSFCellStyle titleStyle = workbook.createCellStyle();
        XSSFFont titleFont = workbook.createFont();
        titleFont.setBold(true);
        titleFont.setFontHeightInPoints((short) 14);
        titleStyle.setFont(titleFont);
        titleStyle.setVerticalAlignment(VerticalAlignment.CENTER);
        titleStyle.setAlignment(HorizontalAlignment.LEFT);

        XSSFCellStyle dateStyle = workbook.createCellStyle();
        XSSFFont dateFont = workbook.createFont();
        dateFont.setFontHeightInPoints((short) 10);
        dateStyle.setFont(dateFont);
        dateStyle.setVerticalAlignment(VerticalAlignment.CENTER);
        dateStyle.setAlignment(HorizontalAlignment.LEFT);

        XSSFCellStyle labelStyle = workbook.createCellStyle();
        XSSFFont labelFont = workbook.createFont();
        labelFont.setBold(true);
        labelFont.setFontHeightInPoints((short) 10);
        labelStyle.setFont(labelFont);
        applyThinBorders(labelStyle);
        labelStyle.setVerticalAlignment(VerticalAlignment.CENTER);
        labelStyle.setAlignment(HorizontalAlignment.LEFT);

        XSSFCellStyle valueStyle = workbook.createCellStyle();
        XSSFFont valueFont = workbook.createFont();
        valueFont.setFontHeightInPoints((short) 10);
        valueStyle.setFont(valueFont);
        applyThinBorders(valueStyle);
        valueStyle.setVerticalAlignment(VerticalAlignment.CENTER);
        valueStyle.setAlignment(HorizontalAlignment.LEFT);

        // Empty bordered cell style (fills unused slots in last row)
        XSSFCellStyle emptyStyle = workbook.createCellStyle();
        applyThinBorders(emptyStyle);

        // ================================================================
        // ROW 0 — Main Title
        // ================================================================
        XSSFRow titleRow = sheet.createRow(0);
        titleRow.setHeightInPoints(28);
        XSSFCell titleCell = titleRow.createCell(0);
        String institutionName = sessionController.getInstitution()!=null ? sessionController.getInstitution().getName(): "No Logged Institution";
        String createString = institutionName + "-- Pharmacy Income Report";
        titleCell.setCellValue(createString);
        titleCell.setCellStyle(titleStyle);
        sheet.addMergedRegion(new CellRangeAddress(0, 0, 0, lastCol));

        // ================================================================
        // ROW 1 — Date subtitle
        // ================================================================
        XSSFRow subRow = sheet.createRow(1);
        subRow.setHeightInPoints(18);
        XSSFCell subCell = subRow.createCell(0);
        java.text.SimpleDateFormat sdf =
            new java.text.SimpleDateFormat(sessionController.getApplicationPreference().getLongDateTimeFormat());
        subCell.setCellValue("Date: " + sdf.format(new java.util.Date()));
        subCell.setCellStyle(dateStyle);
        sheet.addMergedRegion(new CellRangeAddress(1, 1, 0, lastCol));

        // ================================================================
        // ROW 2 — Blank spacer
        // ================================================================
        sheet.createRow(2).setHeightInPoints(8);

        // ================================================================
        // ROWS 3..N — Dynamic parameter table from filter map
        // ================================================================
        List<Map.Entry<String, Object>> entries = new ArrayList<>(filters.entrySet());
        int totalEntries = entries.size();

        for (int rowIdx = 0; rowIdx < paramRowCount; rowIdx++) {
            XSSFRow paramRow = sheet.createRow(3 + rowIdx);
            paramRow.setHeightInPoints(18);

            for (int pairIdx = 0; pairIdx < PAIRS_PER_ROW; pairIdx++) {
                int entryIndex = rowIdx * PAIRS_PER_ROW + pairIdx;
                int labelCol   = pairIdx * 2;
                int valueCol   = pairIdx * 2 + 1;

                if (entryIndex < totalEntries) {
                    // Populate label and value from map
                    Map.Entry<String, Object> entry = entries.get(entryIndex);

                    XSSFCell lCell = paramRow.createCell(labelCol);
                    lCell.setCellValue(entry.getKey());
                    lCell.setCellStyle(labelStyle);

                    XSSFCell vCell = paramRow.createCell(valueCol);
                    vCell.setCellValue(entry.getValue() != null
                        ? entry.getValue().toString() : "");
                    vCell.setCellStyle(valueStyle);
                } else {
                    // Fill unused trailing cells with empty bordered cells
                    XSSFCell lCell = paramRow.createCell(labelCol);
                    lCell.setCellStyle(emptyStyle);

                    XSSFCell vCell = paramRow.createCell(valueCol);
                    vCell.setCellStyle(emptyStyle);
                }
            }
        }
    }

    private void applyThinBorders(XSSFCellStyle style) {
        style.setBorderTop(BorderStyle.THIN);
        style.setBorderBottom(BorderStyle.THIN);
        style.setBorderLeft(BorderStyle.THIN);
        style.setBorderRight(BorderStyle.THIN);
    }

    private String fmt(Object v) {
        if (v == null) return "-";
        if (v instanceof BigDecimal) {
            return ((BigDecimal) v).setScale(2, RoundingMode.HALF_UP).toString();
        }
        if (v instanceof Number) {
            return String.format("%,.2f", ((Number) v).doubleValue());
        }
        return v.toString();
    }

    private PdfPCell textCell(String text, Font font) {
        PdfPCell cell = new PdfPCell(new Phrase(text == null ? "-" : text, font));
        cell.setPadding(2f); // smaller padding
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setHorizontalAlignment(Element.ALIGN_LEFT);
        return cell;
    }

    private PdfPCell numCell(Object val, Font font) {
        String s = fmt(val);
        PdfPCell cell = new PdfPCell(new Phrase(s, font));
        cell.setPadding(2f);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        return cell;
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void exportPharmacyIncomeReportByBillToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportPharmacyIncomeReportByBillToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void exportPharmacyIncomeReportByBillTypeToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportPharmacyIncomeReportByBillTypeToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void exportPharmacyIncomeReportByBillTypeAdmissionDiscountToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportPharmacyIncomeReportByBillTypeAdmissionDiscountToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchBills)
    public void processMovementOutWithStocksReportByBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processMovementOutWithStocksReportByBill — see lower::lir's module docs");
    }

    public void processPharmacyIncomeAndCostReport() {
        reportTimerController.trackReportExecution(() -> {
            if (reportViewType == null) {
                JsfUtil.addErrorMessage("Please select a report view type.");
                return;
            }
            switch (reportViewType) {
                case BY_BILL_ITEM:
                    processPharmacyIncomeAndCostReportByBillItem();
                    break;
                case BY_BILL_TYPE:
                    processPharmacyIncomeAndCostReportByBillType();
                    break;
                case BY_BILL:
//                    processPharmacyIncomeAndCostReportByBill();
                    processPharmacyIncomeAndCostReportByBillDto();
                    break;
                default:
                    JsfUtil.addErrorMessage("Unsupported report view type.");
                    break;
            }
        }, SummaryReports.PHARMACY_INCOME_AND_COST_REPORT, sessionController.getLoggedUser());
    }

    public void processPharmacyIncomeAndCostReportByBillItem() {
        List<BillTypeAtomic> billTypeAtomics = getPharmacyIncomeBillTypes();
        List<PharmacyIncomeBillItemDTO> dtos = billService.fetchPharmacyIncomeBillItemWithCostRateDTOs(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, admissionType, paymentScheme);
        bundle = new IncomeBundle(dtos);
        bundle.generateRetailAndCostDetailsForPharmaceuticalBillItems();
    }

    // TODO(body: retention_calls_stubbed_member:groupSaleDetailsByItems)
    public void processMovementOutWithStockReportByItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processMovementOutWithStockReportByItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:new PharmacyBundle)
    public void processMovementOutWithStockReportByItemDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processMovementOutWithStockReportByItemDto — see lower::lir's module docs");
    }

    private void addCurrentStockAndSuppliers(PharmacyBundle bundle) {
        if (bundle == null || bundle.getRows() == null || bundle.getRows().isEmpty()) {
            return;
        }
        List<Long> itemIds = new ArrayList<>();
        for (PharmacyRow pr : bundle.getRows()) {
            if (pr.getItem() != null && pr.getItem().getId() != null) {
                itemIds.add(pr.getItem().getId());
            }
        }
        if (itemIds.isEmpty()) {
            return;
        }

        Map<Long, Double> stockByItem = billService.fetchCurrentStockByItemIds(itemIds, institution, site, department);
        Map<Long, String> lastSupplierByItem = billService.fetchLastSupplierByItemIds(itemIds);

        for (PharmacyRow pr : bundle.getRows()) {
            if (pr.getItem() == null || pr.getItem().getId() == null) {
                continue;
            }
            Long itemId = pr.getItem().getId();
            Double stock = stockByItem.get(itemId);
            pr.setStockQty(stock != null ? stock : 0.0);
            String supplier = lastSupplierByItem.get(itemId);
            pr.setSuppliers(supplier != null ? supplier : "");
        }
    }

    // TODO(body: retention_calls_stubbed_member:fetchBills)
    public void processPharmacyIncomeAndCostReportByBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPharmacyIncomeAndCostReportByBill — see lower::lir's module docs");
    }

    public void processPharmacyIncomeAndCostReportByBillType() {
        List<BillTypeAtomic> billTypeAtomics = getPharmacyIncomeBillTypes();
        List<PharmacyIncomeBillItemDTO> dtos = billService.fetchPharmacyIncomeBillItemDTOs(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, admissionType, paymentScheme);
        bundle = new IncomeBundle(dtos);
        bundle.generateRetailAndCostDetailsForPharmaceuticalBillType();
    }

    public void processPharmacyIncomeAndCostReportByBillDto() {
        List<BillTypeAtomic> billTypeAtomics = getPharmacyIncomeBillTypes();
        List<PharmacyIncomeBillDTO> dtos = billService.fetchBillsAsPharmacyIncomeBillDTOs(fromDate, toDate, institution, site, department, webUser, billTypeAtomics, admissionType, paymentScheme);
        bundle = new IncomeBundle(dtos);
        bundle.generateRetailAndCostDetailsForPharmaceuticalBill();
    }

    public void addMissingDataToBillItemFinanceDetailsWhenPharmaceuticalBillItemsAreAvailableForPharmacySale(BillItem bi) {
        if (bi == null || bi.getPharmaceuticalBillItem() == null) {
            return; // Exit if bill item or pharmaceutical bill item is null
        }

        Bill bill = bi.getBill(); // Get the associated bill
        PharmaceuticalBillItem pbi = bi.getPharmaceuticalBillItem(); // Get pharmaceutical bill item

        // Create finance detail object if not already created
        BillItemFinanceDetails bifd = bi.getBillItemFinanceDetails();
        if (bifd == null) {
            bifd = new BillItemFinanceDetails(bi);
            bi.setBillItemFinanceDetails(bifd);
        }

        Item itemOfInputBillItem = bi.getItem(); // Get the item
        BigDecimal unitsPerPack = BigDecimal.ONE; // Default unitsPerPack

        // Calculate units per pack if item is AMPP
        if (itemOfInputBillItem instanceof Ampp) {
            double dblVal = itemOfInputBillItem.getDblValue();
            unitsPerPack = dblVal > 0.0 ? BigDecimal.valueOf(dblVal) : BigDecimal.ONE;
        }

        // Calculate qty and free qty based on whether item is AMPP
        BigDecimal qty = itemOfInputBillItem instanceof Ampp
                ? BigDecimal.valueOf(pbi.getQtyPacks())
                : BigDecimal.valueOf(pbi.getQty());

        BigDecimal freeQty = itemOfInputBillItem instanceof Ampp
                ? BigDecimal.valueOf(pbi.getFreeQtyPacks())
                : BigDecimal.valueOf(pbi.getFreeQty());

        // Total quantity = qty + free (using null-safe operations)
        BigDecimal totalQty = BigDecimalUtil.add(qty, freeQty);

        // Convert quantities to atomic units (using null-safe operations)
        BigDecimal qtyInUnits = BigDecimalUtil.multiply(qty, unitsPerPack);
        BigDecimal freeQtyInUnits = BigDecimalUtil.multiply(freeQty, unitsPerPack);
        BigDecimal totalQtyInUnits = BigDecimalUtil.add(qtyInUnits, freeQtyInUnits);

        // Assign quantity values to bifd
        bifd.setUnitsPerPack(unitsPerPack);
        bifd.setQuantity(qty);
        bifd.setFreeQuantity(freeQty);
        bifd.setTotalQuantity(totalQty);
        bifd.setQuantityByUnits(qtyInUnits);
        bifd.setFreeQuantityByUnits(freeQtyInUnits);
        bifd.setTotalQuantityByUnits(totalQtyInUnits);

        // Calculate proportion = line value / total net bill
        BigDecimal proportion = BigDecimal.ZERO;
        if (bill.getNetTotal() != 0) {
            proportion = BigDecimal.valueOf(bi.getNetValue())
                    .divide(BigDecimal.valueOf(bill.getNetTotal()), 10, RoundingMode.HALF_EVEN);
        }

        // Retrieve cost rate from item batch
        Double costRate = null;
        if (pbi.getItemBatch() != null) {
            costRate = pbi.getItemBatch().getCostRate();
        }

        // Assign cost rate values
        BigDecimal lineCostRate = costRate == null ? BigDecimal.ZERO : BigDecimal.valueOf(costRate);
        bifd.setLineCostRate(lineCostRate);
        bifd.setBillCostRate(BigDecimal.ZERO);
        bifd.setTotalCostRate(lineCostRate);

        // Assign cost values
        bifd.setLineCost(BigDecimalUtil.multiply(lineCostRate, totalQtyInUnits));
        bifd.setBillCost(BigDecimal.ZERO);
        bifd.setTotalCost(bifd.getLineCost());

        // Assign gross rate (sale rate)
        BigDecimal lineGrossRate = BigDecimal.valueOf(bi.getRate());
        bifd.setRetailSaleRate(lineGrossRate);
        bifd.setRetailSaleRatePerUnit(BigDecimalUtil.multiply(lineGrossRate, unitsPerPack));

        // Calculate discount, tax, and expense from bill using proportion
        BigDecimal discountPortionFromBill = BigDecimalUtil.multiply(BigDecimal.valueOf(bill.getDiscount()), proportion);
        BigDecimal taxPortionFromBill = BigDecimalUtil.multiply(BigDecimal.valueOf(bill.getTax()), proportion);
        BigDecimal expensePortionFromBill = BigDecimalUtil.multiply(BigDecimal.valueOf(bill.getExpenseTotal()), proportion);

        // Calculate the difference between gross and net as gap (using null-safe operations)
        BigDecimal gapPortionFromBillNetTotalFromBillGrossTotal = BigDecimalUtil.subtract(
                BigDecimalUtil.add(taxPortionFromBill, expensePortionFromBill),
                discountPortionFromBill);

        // Assign gross and net totals
        BigDecimal lineGrossTotal = BigDecimal.valueOf(bi.getGrossValue());
        BigDecimal billGrossTotal = BigDecimal.ZERO;
        BigDecimal grossTotal = BigDecimalUtil.add(lineGrossTotal, billGrossTotal);

        BigDecimal lineNetTotal = BigDecimal.valueOf(bi.getNetValue());
        BigDecimal billNetTotal = gapPortionFromBillNetTotalFromBillGrossTotal;
        BigDecimal netTotal = BigDecimalUtil.add(lineNetTotal, billNetTotal);

        BigDecimal lineDiscountTotal = BigDecimal.valueOf(bi.getDiscount());
        BigDecimal billDiscountTotal = discountPortionFromBill;
        BigDecimal discountTotal = BigDecimalUtil.add(lineDiscountTotal, billDiscountTotal);

        BigDecimal lineExpenseTotal = BigDecimal.ZERO;
        BigDecimal billExpenseTotal = expensePortionFromBill;
        BigDecimal expenseTotal = BigDecimalUtil.add(lineExpenseTotal, billExpenseTotal);

        BigDecimal lineTaxTotal = BigDecimal.ZERO;
        BigDecimal billTaxTotal = taxPortionFromBill;
        BigDecimal taxTotal = BigDecimalUtil.add(lineTaxTotal, billTaxTotal);

        // Assign gross totals
        bifd.setLineGrossTotal(lineGrossTotal);
        bifd.setBillGrossTotal(billGrossTotal);
        bifd.setGrossTotal(grossTotal);

        // Assign discount values
        bifd.setLineDiscount(lineDiscountTotal);
        bifd.setBillDiscount(billDiscountTotal);
        bifd.setTotalDiscount(discountTotal);

        // Assign tax values
        bifd.setLineTax(lineTaxTotal);
        bifd.setBillTax(billTaxTotal);
        bifd.setTotalTax(taxTotal);

        // Assign expense values
        bifd.setLineExpense(lineExpenseTotal);
        bifd.setBillExpense(billExpenseTotal);
        bifd.setTotalExpense(expenseTotal);

        // Assign net totals
        bifd.setLineNetTotal(lineNetTotal);
        bifd.setBillNetTotal(billNetTotal);
        bifd.setNetTotal(netTotal);

        // Calculate per-unit adjustments for rates
        BigDecimal rateOfDiscountPortionFromBill = BigDecimal.ZERO;
        BigDecimal rateOfExpensePortionFromBill = BigDecimal.ZERO;
        BigDecimal rateOfTaxPortionFromBill = BigDecimal.ZERO;

        if (qtyInUnits.compareTo(BigDecimal.ZERO) != 0) {
            rateOfDiscountPortionFromBill = discountPortionFromBill.divide(qtyInUnits, 10, RoundingMode.HALF_EVEN);
            rateOfTaxPortionFromBill = taxPortionFromBill.divide(qtyInUnits, 10, RoundingMode.HALF_EVEN);
            rateOfExpensePortionFromBill = expensePortionFromBill.divide(qtyInUnits, 10, RoundingMode.HALF_EVEN);
        }

        // Assign rates
        bifd.setLineGrossRate(lineGrossRate);
        bifd.setBillGrossRate(BigDecimal.ZERO);
        bifd.setGrossRate(lineGrossRate);

        BigDecimal lineNetRate = BigDecimal.valueOf(bi.getNetRate());
        bifd.setLineNetRate(lineNetRate);
        bifd.setBillNetRate(rateOfTaxPortionFromBill.add(rateOfExpensePortionFromBill).subtract(rateOfDiscountPortionFromBill));
        bifd.setNetRate(bifd.getLineNetRate().add(bifd.getBillNetRate()));

        BigDecimal lineDiscountRate = Optional.ofNullable(bifd.getLineDiscountRate())
                .filter(r -> r.compareTo(BigDecimal.ZERO) != 0)
                .orElse(BigDecimal.valueOf(bi.getDiscountRate()));
        bifd.setLineDiscountRate(lineDiscountRate);
        bifd.setBillDiscountRate(rateOfDiscountPortionFromBill);
        bifd.setTotalDiscountRate(lineDiscountRate.add(rateOfDiscountPortionFromBill));

        bifd.setLineExpenseRate(BigDecimal.ZERO);
        bifd.setBillExpenseRate(rateOfExpensePortionFromBill);
        bifd.setTotalExpenseRate(rateOfExpensePortionFromBill);

        bifd.setLineTaxRate(BigDecimal.valueOf(bi.getVat()));
        bifd.setBillTaxRate(rateOfTaxPortionFromBill);
        bifd.setTotalTaxRate(BigDecimal.valueOf(bi.getVat()).add(rateOfTaxPortionFromBill));
    }

    @Deprecated
    public void addMissingDataToBillItemFinanceDetailsWhenPharmaceuticalBillItemsAreAvailableForPharmacySaleOld(BillItem bi) {
        if (bi == null || bi.getPharmaceuticalBillItem() == null) {
            return;
        }

        Bill bill = bi.getBill();

        PharmaceuticalBillItem pbi = bi.getPharmaceuticalBillItem();

        //Available data for calculations, should not be altered dueing this method - Start
        //from bill
        bill.getDiscount();  // double values , NOT Double or BigDecimal, so never null
        bill.getTax(); // double values , NOT Double or BigDecimal, so never null
        bill.getExpenseTotal(); // double values , NOT Double or BigDecimal, so never null
        bill.getNetTotal(); // double values , NOT Double or BigDecimal, so never null
        // from bill Item
        bi.getItem();
        bi.getItem().getDblValue(); // This is Units per pack in AMPPs, THis should be one for AMPs
        bi.getRate(); // double values , NOT Double or BigDecimal, so never null
        bi.getGrossValue(); // double values , NOT Double or BigDecimal, so never null
        bi.getNetRate(); // double values , NOT Double or BigDecimal, so never null
        bi.getNetValue(); // Net Total for Bill Item.  // double values , NOT Double or BigDecimal, so never null
        bi.getDiscount(); // double values , NOT Double or BigDecimal, so never null
        bi.getDiscountRate(); // double values , NOT Double or BigDecimal, so never null
        // from Pharmaceutical bill item
        pbi.getQty();  // double values , NOT Double or BigDecimal, so never null
        pbi.getFreeQty();  // double values , NOT Double or BigDecimal, so never null
        pbi.getItemBatch().getCostRate(); //Always Cost is by Units , NOT packs
        //Available data for calculations, should not be altered dueing this method - End

        BillItemFinanceDetails bifd = bi.getBillItemFinanceDetails();
        if (bifd == null) {
            bifd = new BillItemFinanceDetails(bi);
            bi.setBillItemFinanceDetails(bifd);
        }

        Item itemOfInputBillItem = bi.getItem();
        BigDecimal unitsPerPack = BigDecimal.ONE;
        if (itemOfInputBillItem instanceof Ampp) {
            double dblVal = itemOfInputBillItem.getDblValue();
            unitsPerPack = dblVal > 0.0 ? BigDecimal.valueOf(dblVal) : BigDecimal.ONE;
        }

        BigDecimal qty = itemOfInputBillItem instanceof Ampp
                ? BigDecimal.valueOf(pbi.getQtyPacks())
                : BigDecimal.valueOf(pbi.getQty());
        BigDecimal freeQty = itemOfInputBillItem instanceof Ampp
                ? BigDecimal.valueOf(pbi.getFreeQtyPacks())
                : BigDecimal.valueOf(pbi.getFreeQty());

        BigDecimal qtyInUnits = qty.multiply(unitsPerPack);
        BigDecimal freeQtyInUnits = freeQty.multiply(unitsPerPack);

        if (bifd.getUnitsPerPack() == null || bifd.getUnitsPerPack().compareTo(BigDecimal.ZERO) == 0) {
            bifd.setUnitsPerPack(unitsPerPack);
        }
        if (bifd.getQuantity() == null || bifd.getQuantity().compareTo(BigDecimal.ZERO) == 0) {
            bifd.setQuantity(qty);
        }
        if (bifd.getFreeQuantity() == null || bifd.getFreeQuantity().compareTo(BigDecimal.ZERO) == 0) {
            bifd.setFreeQuantity(freeQty);
        }
        if (bifd.getTotalQuantity() == null || bifd.getTotalQuantity().compareTo(BigDecimal.ZERO) == 0) {
            bifd.setTotalQuantity(qty.add(freeQty));
        }
        if (bifd.getQuantityByUnits() == null || bifd.getQuantityByUnits().compareTo(BigDecimal.ZERO) == 0) {
            bifd.setQuantityByUnits(qtyInUnits);
        }
        if (bifd.getFreeQuantityByUnits() == null || bifd.getFreeQuantityByUnits().compareTo(BigDecimal.ZERO) == 0) {
            bifd.setFreeQuantityByUnits(freeQtyInUnits);
        }
        if (bifd.getTotalQuantityByUnits() == null || bifd.getTotalQuantityByUnits().compareTo(BigDecimal.ZERO) == 0) {
            bifd.setTotalQuantityByUnits(qtyInUnits.add(freeQtyInUnits));
        }

        Double costRate = null;
        if (pbi.getItemBatch() != null) {
            costRate = pbi.getItemBatch().getCostRate();
        }
        BigDecimal lineCostRate = costRate == null ? BigDecimal.ZERO : BigDecimal.valueOf(costRate);
        bifd.setLineCostRate(lineCostRate);
        bifd.setBillCostRate(BigDecimal.ZERO);
        bifd.setTotalCostRate(BigDecimal.valueOf(costRate));

        double retailRate = bi.getRate();

        if (bifd.getRetailSaleRate() == null || bifd.getRetailSaleRate().compareTo(BigDecimal.ZERO) == 0) {
            if (itemOfInputBillItem instanceof Ampp) {
                bifd.setRetailSaleRate(BigDecimal.valueOf(retailRate));
            } else {
                bifd.setRetailSaleRate(BigDecimal.valueOf(retailRate));
            }

        }
        if (bifd.getRetailSaleRatePerUnit() == null || bifd.getRetailSaleRatePerUnit().compareTo(BigDecimal.ZERO) == 0) {
            if (itemOfInputBillItem instanceof Ampp) {
                bifd.setRetailSaleRatePerUnit(bifd.getRetailSaleRate().multiply(bifd.getUnitsPerPack()));
            } else {
                bifd.setRetailSaleRatePerUnit(bifd.getRetailSaleRate());
            }
        }

        bifd.setBillCost(BigDecimal.ZERO);
        bifd.setLineCost(bifd.getLineCostRate().multiply(bifd.getTotalQuantityByUnits()));
        bifd.setTotalCost(bifd.getLineCost().add(bifd.getBillCost()));

        bifd.setLineGrossTotal(bifd.getLineGrossRate().multiply(bifd.getQuantity()));
        bifd.setLineNetTotal(bifd.getLineNetRate().multiply(bifd.getQuantity()));

        bifd.setLineDiscount(BigDecimal.ZERO);
        bifd.setBillDiscount(BigDecimal.ZERO);
    }

    // TODO(body: retention_calls_stubbed_member:fetchBills)
    public void addFinancialDetailsForPharmacySaleBillsFromBillItemData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addFinancialDetailsForPharmacySaleBillsFromBillItemData — see lower::lir's module docs");
    }

    public List<BillTypeAtomic> getPharmacyPurchaseOrderBillTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_ORDER, BillTypeAtomic.PHARMACY_ORDER_PRE, BillTypeAtomic.PHARMACY_ORDER_CANCELLED, BillTypeAtomic.PHARMACY_ORDER_APPROVAL, BillTypeAtomic.PHARMACY_ORDER_APPROVAL_CANCELLED);
    }

    // TODO(body: retention_calls_stubbed_member:fetchBills)
    public void addFinancialDetailsForPharmacyPurchaseOrdersFromBillItemData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addFinancialDetailsForPharmacyPurchaseOrdersFromBillItemData — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchBills)
    public void addFinancialDetailsForPharmacyGRNsFromBillItemData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addFinancialDetailsForPharmacyGRNsFromBillItemData — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateRetailAndCostDetailsForPharmaceuticalBill)
    public void calPharmacyIncomeAndCostReportByBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calPharmacyIncomeAndCostReportByBill — see lower::lir's module docs");
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public PaymentFacade getPaymentFacade() {
        return paymentFacade;
    }

    public void setPaymentFacade(PaymentFacade paymentFacade) {
        this.paymentFacade = paymentFacade;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public StockFacade getStockFacade() {
        return stockFacade;
    }

    public void setStockFacade(StockFacade stockFacade) {
        this.stockFacade = stockFacade;
    }

    public PatientFacade getPatientFacade() {
        return patientFacade;
    }

    public void setPatientFacade(PatientFacade patientFacade) {
        this.patientFacade = patientFacade;
    }

    public DrawerFacade getDrawerFacade() {
        return drawerFacade;
    }

    public void setDrawerFacade(DrawerFacade drawerFacade) {
        this.drawerFacade = drawerFacade;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public TransferController getTransferController() {
        return transferController;
    }

    public void setTransferController(TransferController transferController) {
        this.transferController = transferController;
    }

    public PharmacySaleBhtController getPharmacySaleBhtController() {
        return pharmacySaleBhtController;
    }

    public void setPharmacySaleBhtController(PharmacySaleBhtController pharmacySaleBhtController) {
        this.pharmacySaleBhtController = pharmacySaleBhtController;
    }

    public WebUserController getWebUserController() {
        return webUserController;
    }

    public void setWebUserController(WebUserController webUserController) {
        this.webUserController = webUserController;
    }

    public OpdPreSettleController getOpdPreSettleController() {
        return opdPreSettleController;
    }

    public void setOpdPreSettleController(OpdPreSettleController opdPreSettleController) {
        this.opdPreSettleController = opdPreSettleController;
    }

    public PharmacyPreSettleController getPharmacyPreSettleController() {
        return pharmacyPreSettleController;
    }

    public void setPharmacyPreSettleController(PharmacyPreSettleController pharmacyPreSettleController) {
        this.pharmacyPreSettleController = pharmacyPreSettleController;
    }

    public TokenController getTokenController() {
        return tokenController;
    }

    public void setTokenController(TokenController tokenController) {
        this.tokenController = tokenController;
    }

    public DepartmentController getDepartmentController() {
        return departmentController;
    }

    public void setDepartmentController(DepartmentController departmentController) {
        this.departmentController = departmentController;
    }

    public BillSearch getBillSearch() {
        return billSearch;
    }

    public void setBillSearch(BillSearch billSearch) {
        this.billSearch = billSearch;
    }

    public PharmacyBillSearch getPharmacyBillSearch() {
        return pharmacyBillSearch;
    }

    public void setPharmacyBillSearch(PharmacyBillSearch pharmacyBillSearch) {
        this.pharmacyBillSearch = pharmacyBillSearch;
    }

    public OpdBillController getOpdBillController() {
        return opdBillController;
    }

    public void setOpdBillController(OpdBillController opdBillController) {
        this.opdBillController = opdBillController;
    }

    public ConfigOptionApplicationController getConfigOptionApplicationController() {
        return configOptionApplicationController;
    }

    public void setConfigOptionApplicationController(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    public ChannelSearchController getChannelSearchController() {
        return channelSearchController;
    }

    public void setChannelSearchController(ChannelSearchController channelSearchController) {
        this.channelSearchController = channelSearchController;
    }

    public ReportTemplateController getReportTemplateController() {
        return reportTemplateController;
    }

    public void setReportTemplateController(ReportTemplateController reportTemplateController) {
        this.reportTemplateController = reportTemplateController;
    }

    public CashBookEntryController getCashBookEntryController() {
        return cashBookEntryController;
    }

    public void setCashBookEntryController(CashBookEntryController cashBookEntryController) {
        this.cashBookEntryController = cashBookEntryController;
    }

    public ExcelController getExcelController() {
        return excelController;
    }

    public void setExcelController(ExcelController excelController) {
        this.excelController = excelController;
    }

    public PdfController getPdfController() {
        return pdfController;
    }

    public void setPdfController(PdfController pdfController) {
        this.pdfController = pdfController;
    }

    public DrawerEntryController getDrawerEntryController() {
        return drawerEntryController;
    }

    public void setDrawerEntryController(DrawerEntryController drawerEntryController) {
        this.drawerEntryController = drawerEntryController;
    }

    public DrawerController getDrawerController() {
        return drawerController;
    }

    public void setDrawerController(DrawerController drawerController) {
        this.drawerController = drawerController;
    }

    public EnumController getEnumController() {
        return enumController;
    }

    public void setEnumController(EnumController enumController) {
        this.enumController = enumController;
    }

    public String getVisitType() {
        return visitType;
    }

    public void setVisitType(String visitType) {
        this.visitType = visitType;
    }

    public String getMethodType() {
        return methodType;
    }

    public void setMethodType(String methodType) {
        this.methodType = methodType;
    }

    public String getSearchType() {
        return searchType;
    }

    public void setSearchType(String searchType) {
        this.searchType = searchType;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay();
        }
        return fromDate;
    }

    public String getFromDateFormatted() {
        return new SimpleDateFormat("dd_MM_yyyy").format(fromDate);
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

    public String getToDateFormatted() {
        return new SimpleDateFormat("dd_MM_yyyy").format(toDate);
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public BillType getBillType() {
        return billType;
    }

    public void setBillType(BillType billType) {
        this.billType = billType;
    }

    public BillTypeAtomic getBillTypeAtomic() {
        return billTypeAtomic;
    }

    public void setBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        this.billTypeAtomic = billTypeAtomic;
    }

    public BillClassType getBillClassType() {
        return billClassType;
    }

    public void setBillClassType(BillClassType billClassType) {
        this.billClassType = billClassType;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public List<PaymentMethod> getPaymentMethods() {
        return paymentMethods;
    }

    public void setPaymentMethods(List<PaymentMethod> paymentMethods) {
        this.paymentMethods = paymentMethods;
    }

    public WebUser getWebUser() {
        return webUser;
    }

    public void setWebUser(WebUser webUser) {
        this.webUser = webUser;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public Staff getCurrentStaff() {
        return currentStaff;
    }

    public void setCurrentStaff(Staff currentStaff) {
        this.currentStaff = currentStaff;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public Institution getDealer() {
        return dealer;
    }

    public void setDealer(Institution dealer) {
        this.dealer = dealer;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public Institution getToSite() {
        return toSite;
    }

    public void setToSite(Institution toSite) {
        this.toSite = toSite;
    }

    public Institution getFromInstitution() {
        return fromInstitution;
    }

    public void setFromInstitution(Institution fromInstitution) {
        this.fromInstitution = fromInstitution;
    }

    public Institution getToInstitution() {
        return toInstitution;
    }

    public void setToInstitution(Institution toInstitution) {
        this.toInstitution = toInstitution;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Department getFromDepartment() {
        return fromDepartment;
    }

    public void setFromDepartment(Department fromDepartment) {
        this.fromDepartment = fromDepartment;
    }

    public Department getToDepartment() {
        return toDepartment;
    }

    public void setToDepartment(Department toDepartment) {
        this.toDepartment = toDepartment;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public SearchKeyword getSearchKeyword() {
        return searchKeyword;
    }

    public void setSearchKeyword(SearchKeyword searchKeyword) {
        this.searchKeyword = searchKeyword;
    }

    public ReportKeyWord getReportKeyWord() {
        return reportKeyWord;
    }

    public void setReportKeyWord(ReportKeyWord reportKeyWord) {
        this.reportKeyWord = reportKeyWord;
    }

    public IncomeBundle getBundle() {
        return bundle;
    }

    public void setBundle(IncomeBundle bundle) {
        this.bundle = bundle;
    }

    // getDownloadingExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // setDownloadingExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public int getMaxResult() {
        return maxResult;
    }

    public void setMaxResult(int maxResult) {
        this.maxResult = maxResult;
    }

    public BillService getBillService() {
        return billService;
    }

    public void setBillService(BillService billService) {
        this.billService = billService;
    }

    public ReportTemplateRowBundle getBundleReport() {
        return bundleReport;
    }

    public void setBundleReport(ReportTemplateRowBundle bundleReport) {
        this.bundleReport = bundleReport;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public double getDiscount() {
        return discount;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(double netTotal) {
        this.netTotal = netTotal;
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    public Long getRowsPerPageForScreen() {
        rowsPerPageForScreen = configOptionApplicationController.getLongValueByKey("Pharmacy Analytics - Rows per Page for Printing", 20L);
        return rowsPerPageForScreen;
    }

    public void setRowsPerPageForScreen(Long rowsPerPageForScreen) {
        this.rowsPerPageForScreen = rowsPerPageForScreen;
    }

    public Long getRowsPerPageForPrinting() {
        rowsPerPageForPrinting = configOptionApplicationController.getLongValueByKey("Pharmacy Analytics - Rows per Page for Screen", 20L);
        return rowsPerPageForPrinting;
    }

    public void setRowsPerPageForPrinting(Long rowsPerPageForPrinting) {
        this.rowsPerPageForPrinting = rowsPerPageForPrinting;
    }

    public String getFontSizeForPrinting() {
        String value = configOptionApplicationController.getShortTextValueByKey("Pharmacy Analytics - Font Size for Printing", "10pt");
        if (value.matches("^\\d+$")) {
            value += "pt";
        }
        fontSizeForPrinting = value;
        return fontSizeForPrinting;
    }

    public String getFontSizeForScreen() {
        String value = configOptionApplicationController.getShortTextValueByKey("Pharmacy Analytics - Font Size for Screen", "1em");
        if (value.matches("^\\d+$")) {
            value += "em";
        }
        fontSizeForScreen = value;
        return fontSizeForScreen;
    }

    public void setFontSizeForPrinting(String fontSizeForPrinting) {
        this.fontSizeForPrinting = fontSizeForPrinting;
    }

    public void setFontSizeForScreen(String fontSizeForScreen) {
        this.fontSizeForScreen = fontSizeForScreen;
    }

    public DailyStockBalanceReport getDailyStockBalanceReport() {
        return dailyStockBalanceReport;
    }

    public void setDailyStockBalanceReport(DailyStockBalanceReport dailyStockBalanceReport) {
        this.dailyStockBalanceReport = dailyStockBalanceReport;
    }

    public ReportViewType getReportViewType() {
        return reportViewType;
    }

    public void setReportViewType(ReportViewType reportViewType) {
        this.reportViewType = reportViewType;
    }

    public PharmacyBundle getPharmacyBundle() {
        return pharmacyBundle;
    }

    public void setPharmacyBundle(PharmacyBundle pharmacyBundle) {
        this.pharmacyBundle = pharmacyBundle;
    }

    public List<ReportViewType> getReportViewTypes() {
        if (reportViewTypes == null) {
            reportViewTypes = new ArrayList<>(Arrays.asList(ReportViewType.values()));
        }
        return reportViewTypes;
    }

    public void setReportViewTypes(List<ReportViewType> reportViewTypes) {
        this.reportViewTypes = reportViewTypes;
    }

    private void addCurrentItemStock(PharmacyBundle pharmacyBundle) {
        if (pharmacyBundle == null) {
            return;
        }
        for (PharmacyRow pr : pharmacyBundle.getRows()) {
            if (pr.getItem() == null) {
                continue;
            }
            pr.setStockQty(stockController.findStock(institution, site, department, pr.getItem()));
        }
    }

    // downloadHistoricalRecordFile() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public List<HistoricalRecord> getHistoricalRecords() {
        return historicalRecords;
    }

    public void setHistoricalRecords(List<HistoricalRecord> historicalRecords) {
        this.historicalRecords = historicalRecords;
    }

    public PharmacyBundle getPharmacyTransferBundle() {
        return pharmacyTransferBundle;
    }

    public void setPharmacyTransferBundle(PharmacyBundle pharmacyTransferBundle) {
        this.pharmacyTransferBundle = pharmacyTransferBundle;
    }

    public IncomeRow getFloatInRow() {
        return floatInRow;
    }

    public void setFloatInRow(IncomeRow floatInRow) {
        this.floatInRow = floatInRow;
    }

    public IncomeRow getFloatOutRow() {
        return floatOutRow;
    }

    public void setFloatOutRow(IncomeRow floatOutRow) {
        this.floatOutRow = floatOutRow;
    }

    public List<IncomeRow> getFloatRows() {
        return floatRows;
    }

    public void setFloatRows(List<IncomeRow> floatRows) {
        this.floatRows = floatRows;
    }

    public boolean isIncludeArchived() {
        return includeArchived;
    }

    public void setIncludeArchived(boolean includeArchived) {
        this.includeArchived = includeArchived;
    }

    public void retireHistoricalRecord(HistoricalRecord hr) {
        if (hr == null) {
            JsfUtil.addErrorMessage("Nothing to delete");
            return;
        }
        hr.setRetired(true);
        hr.setRetiredAt(new Date());
        hr.setRetiredBy(sessionController.getLoggedUser());
        historicalRecordFacade.edit(hr);

        String jpql = "select u from Upload u where u.retired=false and u.historicalRecord=:hr";
        Map<String, Object> params = new HashMap<>();
        params.put("hr", hr);
        List<Upload> uploads = uploadFacade.findByJpql(jpql, params);
        if (uploads != null) {
            for (Upload u : uploads) {
                u.setRetired(true);
                u.setRetiredAt(new Date());
                u.setRetirer(sessionController.getLoggedUser());
                uploadFacade.edit(u);
            }
        }

        JsfUtil.addSuccessMessage("Deleted");
        viewAlreadyAvailableAllItemMovementSummaryReports();
    }
}
