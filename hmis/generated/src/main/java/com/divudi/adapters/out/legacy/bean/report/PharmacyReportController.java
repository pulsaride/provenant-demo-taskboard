package com.divudi.adapters.out.legacy.bean.report;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.ConfigOptionApplicationController; import com.divudi.bean.common.DoctorController; import com.divudi.bean.common.EnumController; import com.divudi.bean.common.InstitutionController; import com.divudi.adapters.out.legacy.bean.common.ItemApplicationController; import com.divudi.bean.common.ItemController; import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry; import com.divudi.bean.common.PatientController; import com.divudi.bean.common.PersonController; import com.divudi.bean.common.SearchController; import com.divudi.bean.common.SessionController; import com.divudi.bean.common.WebUserController;
import com.divudi.core.entity.pharmacy.Amp; import com.divudi.core.entity.pharmacy.ItemBatch; import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem; import com.divudi.core.entity.pharmacy.Stock; import com.divudi.core.entity.pharmacy.StockHistory;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade; import com.divudi.adapters.out.legacy.core.facade.ItemFacade; import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.itextpdf.text.*;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PrescriptionListController;
import com.divudi.domain.core.data.BillFinanceType;
import com.divudi.domain.core.data.BillItemStatus;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.adapters.out.legacy.core.data.CategoryCount;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.ItemCount;
import com.divudi.core.data.ItemLight;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.PharmacyRow;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.domain.core.data.ServiceType;
import com.divudi.domain.core.data.Sex;
import com.divudi.domain.core.data.StockCorrectionRow;
import com.divudi.core.data.TestWiseCountReport;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.core.data.dataStructure.BillAndItemDataRow;
import com.divudi.core.data.dataStructure.ItemDetailsCell;
import com.divudi.core.data.dataStructure.PharmacyStockRow;
import com.divudi.core.data.dto.AmpDto;
import com.divudi.core.data.dto.BillItemDTO;
import com.divudi.adapters.out.legacy.core.data.dto.CostOfGoodSoldBillDTO;
import com.divudi.domain.core.data.dto.ExpiryItemListDto;
import com.divudi.domain.core.data.dto.ExpiryItemStockListDto;
import com.divudi.domain.core.data.dto.MovementReportDto;
import com.divudi.domain.core.data.dto.NonMovementReportDto;
import com.divudi.adapters.out.legacy.core.data.dto.OpDrugReturnRowDto;
import com.divudi.domain.core.data.dto.StockConsumptionItemDto;
import com.divudi.adapters.out.legacy.core.data.dto.StockLedgerDTO;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.core.data.reports.InventoryReports;
import com.divudi.core.data.reports.PharmacyReports;
import com.divudi.core.entity.AgentHistory;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.DosageForm;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientDepositHistory;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.Route;
import com.divudi.core.entity.Service;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.channel.AgentReferenceBook;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.Machine;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.light.common.BillLight;
import com.divudi.core.light.common.PrescriptionSummaryReportRow;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.lang.reflect.Method;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.EnumSet;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.TreeSet;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.BinaryOperator;
import java.util.function.Function;
import java.util.function.Supplier;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.DataFormat;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: billItemFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: billFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: institutionFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: agentHistoryFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: patientDepositHistoryFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: agentReferenceBookFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: paymentFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: facade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: stockFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: itemFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: itemBatchFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: reportTimerController: ejb_ref_unresolved)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PharmacyReportController implements Serializable {

    public PharmacyReportController() {
    }

    @Autowired
    @Lazy
    PharmacyBean pharmacyBean;

    @Inject
    private InstitutionController institutionController;

    @Inject
    DoctorController doctorController;

    @Inject
    PersonController personController;

    @Inject
    ItemApplicationController itemApplicationController;

    @Inject
    ItemController itemController;

    @Inject
    PatientController patientController;

    @Inject
    WebUserController webUserController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    EnumController enumController;

    @Inject
    PageMetadataRegistry pageMetadataRegistry;

    @Inject
    SessionController sessionController;

    @Inject
    SearchController searchController;

    @Inject
    ReportController reportController;

    @Inject
    PharmacyController pharmacyController;

    private static final DecimalFormat DECIMAL_FORMAT = new DecimalFormat("#,##0.00");

    private static final Set<PaymentMethod> CREDIT_PAYMENT_METHODS = EnumSet.of(
            PaymentMethod.Credit,
            PaymentMethod.Staff,
            PaymentMethod.OnCall
    );

    private int reportIndex;

    private Institution institution;

    private Institution site;

    private Department department;

    private Institution fromInstitution;

    private List<Institution> fromInstitutionList;

    private Institution toInstitution;

    private Department fromDepartment;

    private Department toDepartment;

    private Date fromDate;

    private Date toDate;

    private Category category;

    private DosageForm dosageForm;

    private Item item;

    private Amp amp;

    private AmpDto selectedAmpDto;

    private Machine machine;

    private String processBy;

    private Institution collectingCentre;

    private Route route;

    private Date financialYear;

    private String phn;

    private Doctor referingDoctor;

    private Staff toStaff;

    private WebUser webUser;

    private String code;

    private double investigationResult;

    private double hospitalFeeTotal;

    private double ccFeeTotal;

    private double professionalFeeTotal;

    private double entireTotal;

    private double totalCredit;

    private double totalDebit;

    private String visitType;

    private Patient patient;

    private String diagnosis;

    private String documentType;

    private String stockLedgerReportType = "byBatch";

    private Investigation investigation;

    private Speciality currentSpeciality;

    private Service service;

    private String priorityType;

    private String patientMrn;

    private BillItemStatus status;

    private Doctor doctor;

    private String totalAverage;

    private String visit;

    private List<Bill> bills;

    private List<BillItem> billItems;

    private List<ItemCount> reportLabTestCounts;

    private List<CategoryCount> reportList;

    private List<Institution> collectionCenters;

    private List<AgentHistory> agentHistories;

    private Date warrentyStartDate;

    private Date warrentyEndDate;

    private Date amcStartDate;

    private Date amcEndDate;

    private PaymentMethod paymentMethod;

    private String invoiceNumber;

    private List<ItemLight> investigationsAndServices;

    private ItemLight itemLight;

    private List<PrescriptionSummaryReportRow> prescriptionSummaryReportRows;

    private List<BillLight> billLights;

    private List<ItemCount> reportOpdServiceCount;

    private List<DepartmentType> selectedDepartmentTypes;

    private ReportTemplateRowBundle bundle;

    private List<ReportTemplateRow> unifiedBundle;

    private List<ReportTemplateRowBundle> bundleList;

    private List<PatientDepositHistory> patientDepositHistories;

    private List<PatientInvestigation> patientInvestigations;

    private PatientInvestigationStatus patientInvestigationStatus;

    private List<AgentReferenceBook> agentReferenceBooks;

    private boolean showPaymentData;

    private boolean showData;

    private List<BillAndItemDataRow> billAndItemDataRows;

    private BillAndItemDataRow headerBillAndItemDataRow;

    private double totalCount;

    private double totalHosFee;

    private double totalCCFee;

    private double totalProFee;

    private double totalDiscount;

    private double totalNetHosFee;

    private double totalNetTotal;

    private Double staffFeeTotal;

    private Double grossFeeTotal;

    private Double discountTotal;

    private Double netTotal;

    private Double purchaseValueTotal;

    private Double costValueTotal;

    private Double retailValueTotal;

    private double calAllInTotal;

    private double calAllOutTotal;

    private List<String> voucherStatusOnDebtorSettlement;

    private String selectedVoucherStatusOnDebtorSettlement;

    private BillItem voucherItem;

    private Person person;

    private String type;

    private String reportType;

    private Speciality speciality;

    private List<StockHistory> stockLedgerHistories;

    private List<StockLedgerDTO> stockLedgerDtos;

    private List<Stock> stocks;

    private double stockSaleValue;

    private double stockPurchaseValue;

    private double stockCostValue;

    private double stockTotal;

    private List<PharmacyStockRow> pharmacyStockRows;

    private double stockTottal;

    private String dateRange;

    private String movementDateRange;

    private List<PharmacyRow> rows;

    BillType[] billTypes;

    List<MovementReportDto> movementRecords;

    List<MovementReportDto> movementRecordsQty;

    double valueOfQOH;

    double qoh;

    List<Item> items;

    private List<NonMovementReportDto> itemLastSuppliers;

    private String sortType;

    private Map<Item, Map<Long, List<Stock>>> itemStockMap;

    private Double quantity;

    private Double stockQty;

    private static final String EXPIRY_REPORT_TYPE_STOCK_LIST = "stockList";

    private static final String EXPIRY_REPORT_TYPE_ITEM_LIST = "itemList";

    private static final String EXPIRY_REPORT_TYPE_DETAILED = "detailed";

    private String expiryReportType = EXPIRY_REPORT_TYPE_STOCK_LIST;

    private List<ExpiryItemStockListDto> expiryStockListDtos;

    private List<ExpiryItemListDto> expiryItemListDtos;

    private Double totalValueAtCostRate = 0.0;

    private Double totalValueAtRetailRate = 0.0;

    private Institution fromSite;

    private Institution toSite;

    private boolean consignmentItem;

    private boolean includeArchived = false;

    private List<PharmacyRow> pharmacyRows;

    private List<BillItemDTO> billItemsDtos;

    private List<CostOfGoodSoldBillDTO> cogsBillDtos;

    private double totalCostValue;

    private double totalPurchaseValue;

    private double totalRetailValue;

    private double totalSaleValue;

    private List<StockConsumptionItemDto> stockConsumptionItemDtos;

    private double dtoStockConsumptionPurchaseTotal;

    private double dtoStockConsumptionCostTotal;

    private double dtoStockConsumptionRetailTotal;

    private List<OpDrugReturnRowDto> opDrugReturnRowDtos;

    private double dtoOpDrugReturnPurchaseTotal;

    private double dtoOpDrugReturnCostTotal;

    private double dtoOpDrugReturnRetailTotal;

    private double dtoOpDrugReturnTotal;

    private boolean opDrugReturnPrintAll;

    private Map<Long, Double> billItemRemainingQuantities = new HashMap<>();

    private Map<Long, Double> billItemRemainingRetailValues = new HashMap<>();

    private Map<Long, Double> billItemRemainingPurchaseValues = new HashMap<>();

    private Map<Long, Double> billItemRemainingCostValues = new HashMap<>();

    @Inject
    private PrescriptionListController prescriptionListController;

    private List<StockCorrectionRow> stockCorrectionRows;

    private Map<String, List<StockCorrectionRow>> positiveVarianceMap;

    private Map<String, List<StockCorrectionRow>> negativeVarianceMap;

    private List<DirectPurchaseReportDto> dtoList;

    private static final float[] STOCK_LEDGER_COLUMN_WIDTHS = new float[]{
        1, 2, 2, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2
    };

    private Map<String, Object> cogsRows = new LinkedHashMap<>();

    private static final List<BillTypeAtomic> BHT_ISSUE_STORED_SIGN_TYPES = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE,
            BillTypeAtomic.ACCEPT_ISSUED_MEDICINE_INWARD,
            BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE,
            BillTypeAtomic.ACCEPT_ISSUED_MEDICINE_THEATRE
    ));

    private static final List<BillTypeAtomic> BHT_ISSUE_DEDUCTED_TYPES = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.WARD_MEDICINE_ADMINISTRATION_CONSUMPTION
    ));

    private static final List<BillTypeAtomic> IP_DRUG_RETURN_DIRECT_TYPES = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN,
            BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_CANCELLATION,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION,
            BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_RETURN
    ));

    private static final List<BillTypeAtomic> IP_DRUG_RETURN_STORED_SIGN_TYPES = Collections.unmodifiableList(Arrays.asList(
                    BillTypeAtomic.ACCEPT_RETURN_MEDICINE_INWARD,
                    BillTypeAtomic.ACCEPT_RETURN_MEDICINE_THEATRE
            ));

    private static final List<BillTypeAtomic> IP_DRUG_RETURN_DEDUCTED_TYPES = Collections.unmodifiableList(Arrays.asList(
                    BillTypeAtomic.RETURN_MEDICINE_INWARD,
                    BillTypeAtomic.RETURN_MEDICINE_THEATRE
            ));

    double totalCalculatedClosingStockPurchaseValue = 0.0;

    double totalCalculatedClosingStockCostValue = 0.0;

    double totalCalculatedClosingStockRetailValue = 0.0;

    private List<TestWiseCountReport> testWiseCounts;

    @PostConstruct
    public void init() {
        registerPageMetadata();
        initializeExpiryReportFields();
    }

    private void initializeExpiryReportFields() {
        expiryStockListDtos = new ArrayList<>();
        expiryItemListDtos = new ArrayList<>();
        totalValueAtCostRate = 0.0;
        totalValueAtRetailRate = 0.0;
    }

    public void initExpiryReportDefaults() {
        LocalDate today = LocalDate.now();
        LocalDate endDate = today.plusMonths(3);
        fromDate = CommonFunctions.getStartOfDay(convertToDate(today));
        toDate = CommonFunctions.getEndOfDay(convertToDate(endDate));
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata();
        metadata.setPagePath("reports/inventoryReports/cost_of_goods_sold");
        metadata.setPageName("Cost of Goods Sold Report");
        metadata.setDescription("Comprehensive financial report showing cost of goods sold calculations including stock movements and adjustments");
        metadata.setControllerClass("PharmacyReportController");
        metadata.addConfigOption(new ConfigOptionInfo("Cost of Goods Sold Report - Display Stock Correction Section", "Controls whether the Stock Correction section is displayed and calculated in the Cost of Goods Sold report", "Line 6211: processCostOfGoodSoldReport() method - conditionally calculates stock correction", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Short Date Format", "Date formatting pattern used in report generation and PDF exports", "Line 5224: SimpleDateFormat creation for report date formatting", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to system configuration and page management", "Config button visibility - allows access to page configuration interface"));
        pageMetadataRegistry.registerPage(metadata);
        PageMetadata atsMetadata = new PageMetadata();
        atsMetadata.setPagePath("reports/inventoryReports/add_to_stock_bills");
        atsMetadata.setPageName("Add to Stock Bills Report");
        atsMetadata.setDescription("Report showing bills added to stock including cost rates, purchase values, and financial totals");
        atsMetadata.setControllerClass("PharmacyReportController");
        atsMetadata.addConfigOption(new ConfigOptionInfo("Short Date Format", "Date formatting pattern used in report generation and PDF exports", "Line 5280: SimpleDateFormat creation for report date formatting", OptionScope.APPLICATION));
        atsMetadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to system configuration and page management", "Config button visibility"));
        pageMetadataRegistry.registerPage(atsMetadata);
    }

    public List<Institution> getFromInstitutionList() {
        return fromInstitutionList;
    }

    public void setFromInstitutionList(List<Institution> fromInstitutionList) {
        this.fromInstitutionList = fromInstitutionList;
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    public void generateItemMovementByBillReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateItemMovementByBillReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    @Deprecated
    public void generateItemMovementByBillReportOld() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateItemMovementByBillReportOld — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    @Deprecated
    public void ccSummaryReportByItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for ccSummaryReportByItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    @Deprecated
    public void ccSummaryReportByBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for ccSummaryReportByBill — see lower::lir's module docs");
    }

    @Deprecated
    public ReportTemplateRowBundle combineBundles(ReportTemplateRowBundle billedBundle, ReportTemplateRowBundle crBundle) {
        ReportTemplateRowBundle combinedBundle = new ReportTemplateRowBundle();
        combinedBundle.setName("Combined Collecting Centre Report By Item");
        combinedBundle.setDescription("From : to :");

        Map<Institution, ReportTemplateRow> combinedResults = new HashMap<>();

        // Process the billed bundle
        for (ReportTemplateRow row : billedBundle.getReportTemplateRows()) {
            Institution institution = row.getInstitution();
            combinedResults.putIfAbsent(institution, new ReportTemplateRow(institution, 0L, 0.0, 0.0, 0.0, 0.0));
            ReportTemplateRow existingRow = combinedResults.get(institution);
            existingRow.setItemCount(existingRow.getItemCount() + row.getItemCount());
            existingRow.setItemHospitalFee(existingRow.getItemHospitalFee() + row.getItemHospitalFee());
            existingRow.setItemCollectingCentreFee(existingRow.getItemCollectingCentreFee() + row.getItemCollectingCentreFee());
            existingRow.setItemProfessionalFee(existingRow.getItemProfessionalFee() + row.getItemProfessionalFee());
            existingRow.setItemNetTotal(existingRow.getItemNetTotal() + row.getItemNetTotal());
        }

        // Process the CR bundle and adjust by taking absolute values and subtracting
        for (ReportTemplateRow row : crBundle.getReportTemplateRows()) {
            Institution institution = row.getInstitution();
            combinedResults.putIfAbsent(institution, new ReportTemplateRow(institution, 0L, 0.0, 0.0, 0.0, 0.0));
            ReportTemplateRow existingRow = combinedResults.get(institution);
            existingRow.setItemCount(existingRow.getItemCount() - row.getItemCount());  // Subtract the count
            existingRow.setItemHospitalFee(existingRow.getItemHospitalFee() - Math.abs(row.getItemHospitalFee()));  // Subtract the absolute value
            existingRow.setItemCollectingCentreFee(existingRow.getItemCollectingCentreFee() - Math.abs(row.getItemCollectingCentreFee()));
            existingRow.setItemProfessionalFee(existingRow.getItemProfessionalFee() + row.getItemProfessionalFee());  // Assuming this is correctly negative
            existingRow.setItemNetTotal(existingRow.getItemNetTotal() - Math.abs(row.getItemNetTotal()));
        }

        combinedBundle.setReportTemplateRows(new ArrayList<>(combinedResults.values()));

        long totalCount = combinedResults.values().stream().mapToLong(ReportTemplateRow::getItemCount).sum();
        double totalHospitalFee = combinedResults.values().stream().mapToDouble(ReportTemplateRow::getItemHospitalFee).sum();
        double totalCCFee = combinedResults.values().stream().mapToDouble(ReportTemplateRow::getItemCollectingCentreFee).sum();
        double totalProfessionalFee = combinedResults.values().stream().mapToDouble(ReportTemplateRow::getItemProfessionalFee).sum();
        double totalNet = combinedResults.values().stream().mapToDouble(ReportTemplateRow::getItemNetTotal).sum();

        combinedBundle.setCount(totalCount);
        combinedBundle.setTotal(totalNet);

        combinedBundle.setHospitalTotal(totalHospitalFee);
        combinedBundle.setCcTotal(totalCCFee);
        combinedBundle.setStaffTotal(totalProfessionalFee);

        return combinedBundle;
    }

    // TODO(body: retention_calls_stubbed_member:patientDepositHistoryFacade)
    @Deprecated
    public void createPatientDepositSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPatientDepositSummary — see lower::lir's module docs");
    }

    @Deprecated
    private void calculateTotals() {
        // Check if patientDepositHistories contains data
        if (patientDepositHistories == null || patientDepositHistories.isEmpty()) {
            return;
        }

        totalCredit = 0.0;
        totalDebit = 0.0;

        for (PatientDepositHistory pdh : patientDepositHistories) {
            double transactionValue = pdh.getTransactionValue();

            // Add to totalCredit if transactionValue > 0
            if (transactionValue > 0) {
                totalCredit += transactionValue;
            } // Add to totalDebit if transactionValue < 0
            else if (transactionValue < 0) {
                totalDebit += transactionValue;
            }
        }
    }

    public double getTotalCredit() {
        return totalCredit;
    }

    public double getTotalDebit() {
        return totalDebit;
    }

    private List<Bill> filterBillsByStatus(List<Bill> bills, String statusFilter) {
        List<Bill> filteredBills = new ArrayList<>();

        for (Bill bill : bills) {
            String status = classifyVoucherSettlementStatus(bill);

            // Only add bills that match the status filter
            if (status.equals(statusFilter)) {
                filteredBills.add(bill);
            }
        }

        return filteredBills; // Return the filtered list of bills
    }

    private String classifyVoucherSettlementStatus(Bill bill) {
        BillItem voucher = findVoucherIsAvailable(bill);
        if (voucher == null) {
            return "Unsettled";
        }
        if (bill.getNetTotal() == voucher.getBill().getNetTotal()) {
            return "Settled";
        }
        if (bill.getNetTotal() > voucher.getBill().getNetTotal()) {
            return "Partially Settled";
        }
        return "Unsettled";
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    public BillItem findVoucherIsAvailable(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findVoucherIsAvailable — see lower::lir's module docs");
    }

    public String navigatetoOPDLabReportByMenu() {
        return "/lab/report_for_opd_print?faces-redirect=true";
    }

    public String navigateToPrescriptionSummaryReport() {
        return "/pharmacy/prescription_summary_report?faces-redirect=true";
    }

    public String navigateToPrescriptionList() {
        return prescriptionListController.navigateToPrescriptionList();
    }

    public String navigateToExpiryItemReport() {
        initExpiryReportDefaults();
        return "/reports/inventoryReports/expiry_item?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:processPresciptionList)
    public String navigateToPrescriptionListFromPrescriptionSummery(Long personId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToPrescriptionListFromPrescriptionSummery — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billFacade)
    public void processPresciptionSummeryReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPresciptionSummeryReport — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billFacade)
    public void processPresciptionListEvenWhenNoPatientData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPresciptionListEvenWhenNoPatientData — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billFacade)
    public void processPresciptionList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPresciptionList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generatePaymentMethodColumnsByBills)
    @Deprecated
    public void createPharmacyCashInOutLedgerOld() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyCashInOutLedgerOld — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:paymentFacade)
    @Deprecated
    public ReportTemplateRowBundle generatePaymentMethodColumnsByBills(List<BillTypeAtomic> bts) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePaymentMethodColumnsByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:reportTimerController)
    public void generatePharmacyCashInOutLedger() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePharmacyCashInOutLedger — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billFacade)
    public void createPharmacyCashInOutLedger(List<BillTypeAtomic> billTypeAtomics) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyCashInOutLedger — see lower::lir's module docs");
    }

    public void makeNull() {
        doctor = null;
        prescriptionSummaryReportRows = null;
        fromDate = null;
        toDate = null;
        person = null;
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    public void processPharmacySaleItemCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPharmacySaleItemCount — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadPharmacySaleItemCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadPharmacySaleItemCount — see lower::lir's module docs");
    }

    public Workbook exportToExcel(List<CategoryCount> reportList, String reportName) {
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet(reportName);
        int rowCount = 0;
        int cateColNo = 0;
        int itemColNo = 1;
        int catCountColNo = 2;
        int itemCountColNo = 3;
        Long grandTotal = 0l;

        Row reportHeaderRow = sheet.createRow(rowCount++);
        Cell headerRowCatCell = reportHeaderRow.createCell(cateColNo);
        headerRowCatCell.setCellValue("Category");
        Cell headerRowItemCell = reportHeaderRow.createCell(itemColNo);
        headerRowItemCell.setCellValue("Item");
        Cell headerRowCatCountCell = reportHeaderRow.createCell(catCountColNo);
        headerRowCatCountCell.setCellValue("Category Count");
        Cell headerRowItemCountCell = reportHeaderRow.createCell(itemCountColNo);
        headerRowItemCountCell.setCellValue("Item Count");

        for (CategoryCount catCount : reportList) {
            Row headerRow = sheet.createRow(rowCount++);
            Cell headerCell1 = headerRow.createCell(cateColNo);
            headerCell1.setCellValue(catCount.getCategory());
            Cell headerCell2 = headerRow.createCell(catCountColNo);
            headerCell2.setCellValue(catCount.getTotal());
            grandTotal += catCount.getTotal();

            for (ItemCount itemCount : catCount.getItems()) {
                Row itemRow = sheet.createRow(rowCount++);
                Cell cell1 = itemRow.createCell(itemColNo);
                cell1.setCellValue(itemCount.getTestName());
                Cell cell2 = itemRow.createCell(itemCountColNo);
                cell2.setCellValue(itemCount.getTestCount());
            }
        }

        Row reportFooterRow = sheet.createRow(rowCount++);
        Cell reportFooterCellTotal = reportFooterRow.createCell(cateColNo);
        reportFooterCellTotal.setCellValue("Grand Total");
        Cell reportFooterRowItemCell = reportFooterRow.createCell(itemCountColNo);
        reportFooterRowItemCell.setCellValue(grandTotal);

        return workbook;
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

    public InstitutionController getInstitutionController() {
        return institutionController;
    }

    public void setInstitutionController(InstitutionController institutionController) {
        this.institutionController = institutionController;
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

    public Machine getMachine() {
        return machine;
    }

    public void setMachine(Machine machine) {
        this.machine = machine;
    }

    public int getReportIndex() {
        return reportIndex;
    }

    public void setReportIndex(int reportIndex) {
        this.reportIndex = reportIndex;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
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

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public List<ItemCount> getReportLabTestCounts() {
        return reportLabTestCounts;
    }

    public void setReportLabTestCounts(List<ItemCount> reportLabTestCounts) {
        this.reportLabTestCounts = reportLabTestCounts;
    }

    public List<CategoryCount> getReportList() {
        return reportList;
    }

    public void setReportList(List<CategoryCount> reportList) {
        this.reportList = reportList;
    }

    public String getProcessBy() {
        return processBy;
    }

    public void setProcessBy(String processBy) {
        this.processBy = processBy;
    }

    public double getInvestigationResult() {
        return investigationResult;
    }

    public void setInvestigationResult(double investigationResult) {
        this.investigationResult = investigationResult;
    }

    public String getVisitType() {
        return visitType;
    }

    public Sex[] getSex() {
        return Sex.values();
    }

    public void setVisitType(String visitType) {
        this.visitType = visitType;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public String getDiagnosis() {
        return diagnosis;
    }

    public void setDiagnosis(String diagnosis) {
        this.diagnosis = diagnosis;
    }

    public Investigation getInvestigation() {
        return investigation;
    }

    public void setInvestigation(Investigation investigation) {
        this.investigation = investigation;
    }

    public String getPriorityType() {
        return priorityType;
    }

    public void setPriorityType(String priorityType) {
        this.priorityType = priorityType;
    }

    public String getPatientMrn() {
        return patientMrn;
    }

    public void setPatientMrn(String patientMrn) {
        this.patientMrn = patientMrn;
    }

    public String getTotalAverage() {
        return totalAverage;
    }

    public void setTotalAverage(String totalAverage) {
        this.totalAverage = totalAverage;
    }

    public String getVisit() {
        return visit;
    }

    public void setVisit(String visit) {
        this.visit = visit;
    }

    public Date getFinancialYear() {
        return financialYear;
    }

    public void setFinancialYear(Date financialYear) {
        this.financialYear = financialYear;
    }

    public Speciality getCurrentSpeciality() {
        return currentSpeciality;
    }

    public void setCurrentSpeciality(Speciality currentSpeciality) {
        this.currentSpeciality = currentSpeciality;
    }

    public Date getWarrentyStartDate() {
        if (warrentyStartDate == null) {
            warrentyStartDate = CommonFunctions.getEndOfDay();
        }
        return warrentyStartDate;
    }

    public void setWarrentyStartDate(Date warrentyStartDate) {
        this.warrentyStartDate = warrentyStartDate;
    }

    public Date getWarrentyEndDate() {
        if (warrentyEndDate == null) {
            warrentyEndDate = CommonFunctions.getEndOfMonth(toDate);
        }
        return warrentyEndDate;
    }

    public void setWarrentyEndDate(Date warrentyEndDate) {
        this.warrentyEndDate = warrentyEndDate;
    }

    public Date getAmcStartDate() {
        if (amcStartDate == null) {
            amcStartDate = CommonFunctions.getEndOfDay();
        }
        return amcStartDate;
    }

    public void setAmcStartDate(Date amcStartDate) {
        this.amcStartDate = amcStartDate;
    }

    public Date getAmcEndDate() {
        if (amcEndDate == null) {
            amcEndDate = CommonFunctions.getEndOfMonth(toDate);
        }
        return amcEndDate;
    }

    public void setAmcEndDate(Date amcEndDate) {
        this.amcEndDate = amcEndDate;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public Service getService() {
        return service;
    }

    public void setService(Service service) {
        this.service = service;
    }

    public String getInvoiceNumber() {
        return invoiceNumber;
    }

    public void setInvoiceNumber(String invoiceNumber) {
        this.invoiceNumber = invoiceNumber;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public Institution getCollectingCentre() {
        return collectingCentre;
    }

    public void setCollectingCentre(Institution collectingCentre) {
        this.collectingCentre = collectingCentre;
    }

    public Route getRoute() {
        return route;
    }

    public void setRoute(Route route) {
        this.route = route;
    }

    public String getPhn() {
        return phn;
    }

    public void setPhn(String phn) {
        this.phn = phn;
    }

    public List<ItemLight> getInvestigationsAndServices() {
        if (investigationsAndServices == null) {
            investigationsAndServices = itemApplicationController.getInvestigationsAndServices();
        }
        return investigationsAndServices;
    }

    public void setInvestigationsAndServices(List<ItemLight> investigationsAndServices) {
        this.investigationsAndServices = investigationsAndServices;
    }

    public ItemLight getItemLight() {
        if (item == null) {
            itemLight = null;
        } else {
            itemLight = new ItemLight(item);
        }
        return itemLight;
    }

    public void setItemLight(ItemLight itemLight) {
        this.itemLight = itemLight;
        if (itemLight == null) {
            item = null;
        } else {
            item = itemController.findItem(itemLight.getId());
        }
    }

    public BillItemStatus getStatus() {
        return status;
    }

    public void setStatus(BillItemStatus status) {
        this.status = status;
    }

    public Doctor getDoctor() {
        return doctor;
    }

    public void setDoctor(Doctor doctor) {
        this.doctor = doctor;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    public void createStockCorrectionReportWithDTO() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStockCorrectionReportWithDTO — see lower::lir's module docs");
    }

    public BigDecimal calculatePreciseValue(Double rate, Double quantity) {
        if ((rate == null) || (quantity == null)) {
            return BigDecimal.ZERO;
        }
        BigDecimal bdRate = BigDecimal.valueOf(rate).setScale(2, RoundingMode.HALF_UP);
        BigDecimal bdQuantity = BigDecimal.valueOf(quantity);
        return bdRate.multiply(bdQuantity).setScale(2, RoundingMode.HALF_UP);
    }

    public Double getTotalStockCorrectionQty() {
        if (stockCorrectionRows == null || stockCorrectionRows.isEmpty()) {
            return 0.0;
        }
        return stockCorrectionRows.stream()
                .mapToDouble(row -> {
                    if (row.getQuantity() == null) {
                        return 0.0;
                    }
                    return row.getQuantity().doubleValue();
                })
                .sum();
    }

    public Double getTotalStockCorrectionCostValue() {
        if (stockCorrectionRows == null || stockCorrectionRows.isEmpty()) {
            return 0.0;
        }
        return stockCorrectionRows.stream()
                .mapToDouble(row -> {
                    double qty = row.getQuantity() != null ? row.getQuantity().doubleValue() : 0.0;
                    Double costRate = row.getCostRate();
                    double rate = costRate != null ? costRate : 0.0;
                    return qty * rate;
                })
                .sum();
    }

    public Double getTotalStockCorrectionOldValue() {
        if (stockCorrectionRows == null || stockCorrectionRows.isEmpty()) {
            return 0.0;
        }
        return stockCorrectionRows.stream()
                .mapToDouble(row -> {
                    if (row.getPreciseOldValue() != null) {
                        return row.getPreciseOldValue().doubleValue();
                    }
                    return 0.0;
                })
                .sum();
    }

    public Double getTotalStockCorrectionNewValue() {
        if (stockCorrectionRows == null || stockCorrectionRows.isEmpty()) {
            return 0.0;
        }
        return stockCorrectionRows.stream()
                .mapToDouble(row -> {
                    if (row.getPreciseNewValue() != null) {
                        return row.getPreciseNewValue().doubleValue();
                    }
                    return 0.0;
                })
                .sum();
    }

    public Double getTotalStockCorrectionVariance() {
        if (stockCorrectionRows == null || stockCorrectionRows.isEmpty()) {
            return 0.0;
        }
        return stockCorrectionRows.stream()
                .mapToDouble(row -> {
                    double qty = row.getQuantity() != null ? row.getQuantity().doubleValue() : 0.0;
                    Double beforeAdj = row.getBeforeAdjustment();
                    Double afterAdj = row.getAfterAdjustment();
                    double before = beforeAdj != null ? beforeAdj : 0.0;
                    double after = afterAdj != null ? afterAdj : 0.0;
                    return (after - before) * qty;
                })
                .sum();
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBillItems)
    public void processGrnCash() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processGrnCash — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportGrnCashToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGrnCashToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGrnCashToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGrnCashToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBillItems)
    public void processGrnCredit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processGrnCredit — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportGrnCreditToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGrnCreditToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGrnCreditToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGrnCreditToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBillItemsCompleted)
    private void retrieveBillItems(List<BillTypeAtomic> billTypeValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:computeBillItemFinanceTotals)
    private void retrieveBillItemsCompleted(List<BillTypeAtomic> billTypeValue, Boolean completed) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveBillItemsCompleted — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBillItems)
    private void retrieveBillItems(String billTypeField, Object billTypeValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void retrieveBillItems(String billTypeField, Object billTypeValue, Boolean completedOnly) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void retrieveBhtIssueBillItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveBhtIssueBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void retrieveIpDrugReturnBillItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveIpDrugReturnBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void retrieveBillItems(List<BillTypeAtomic> btas, List<PaymentMethod> paymentMethod) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:computeBillItemFinanceTotals)
    @Deprecated
    private void retrieveBillItems(String billTypeField, Object billTypeValue, Object paymentMethod) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveBillItems — see lower::lir's module docs");
    }

    private List<PaymentMethod> getCreditPaymentMethods() {
        return new ArrayList<>(CREDIT_PAYMENT_METHODS);
    }

    private List<PaymentMethod> getNonCreditPaymentMethods() {
        return PaymentMethod.getActivePaymentMethods().stream()
                .filter(pm -> !CREDIT_PAYMENT_METHODS.contains(pm))
                .filter(pm -> pm != PaymentMethod.MultiplePaymentMethods)
                .collect(Collectors.toList());
    }

    // TODO(body: retention_unresolved_type_name)
    private void computeBillItemFinanceTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for computeBillItemFinanceTotals — see lower::lir's module docs");
    }

    private double resolveCostValueFromItemBatch(BillItem billItem) {
        PharmaceuticalBillItem pharmaceuticalBillItem = billItem.getPharmaceuticalBillItem();
        if (pharmaceuticalBillItem == null) {
            return 0.0;
        }
        ItemBatch itemBatch = pharmaceuticalBillItem.getItemBatch();
        if (itemBatch == null) {
            return 0.0;
        }
        Double rate = itemBatch.getCostRate();
        if ((rate == null) || (rate == 0.0)) {
            double batchPurchaseRate = itemBatch.getPurcahseRate();
            if (batchPurchaseRate != 0.0) {
                rate = batchPurchaseRate;
            }
        }
        if ((rate == null) || (rate == 0.0)) {
            double pharmaCostRate = pharmaceuticalBillItem.getCostRate();
            if (pharmaCostRate != 0.0) {
                rate = pharmaCostRate;
            }
        }
        if ((rate == null) || (rate == 0.0)) {
            return 0.0;
        }
        double quantity = resolveQuantity(billItem.getBillItemFinanceDetails(), billItem);
        if (quantity == 0.0) {
            quantity = pharmaceuticalBillItem.getQty();
        }
        return rate * quantity;
    }

    // TODO(body: retention_unresolved_type_name)
    private double resolveFinanceValue(BillItem billItem, Function<BillItemFinanceDetails, BigDecimal> valueExtractor, Function<BillItemFinanceDetails, BigDecimal> rateExtractor, Function<PharmaceuticalBillItem, Double> pharmaRateExtractor, Function<ItemBatch, Double> itemBatchRateExtractor) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resolveFinanceValue — see lower::lir's module docs");
    }

    private double resolveQuantity(BillItemFinanceDetails financeDetails, BillItem billItem) {
        if (financeDetails != null) {
            if (financeDetails.getTotalQuantity() != null) {
                return financeDetails.getTotalQuantity().doubleValue();
            }
            if (financeDetails.getQuantity() != null) {
                return financeDetails.getQuantity().doubleValue();
            }
            if (financeDetails.getTotalQuantityByUnits() != null) {
                return financeDetails.getTotalQuantityByUnits().doubleValue();
            }
            if (financeDetails.getQuantityByUnits() != null) {
                return financeDetails.getQuantityByUnits().doubleValue();
            }
        }
        PharmaceuticalBillItem pharmaceuticalBillItem = billItem.getPharmaceuticalBillItem();
        if (pharmaceuticalBillItem != null) {
            return pharmaceuticalBillItem.getQty();
        }
        if (billItem.getQty() != null) {
            return billItem.getQty();
        }
        return 0.0;
    }

    private void resetFinanceTotals() {
        totalCostValue = 0.0;
        totalPurchaseValue = 0.0;
        totalRetailValue = 0.0;
        totalSaleValue = 0.0;
    }

    // TODO(body: retention_calls_stubbed_member:billFacade)
    private void retrieveBillWithoutReference(String billTypeField, Object billTypeValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveBillWithoutReference — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billFacade)
    private void retrieveNegativeReferenceBills(String billTypeField, Object billTypeValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveNegativeReferenceBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billFacade)
    private void retrievePreAddToStockBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrievePreAddToStockBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billFacade)
    private void retrieveBill(String billTypeField, Object billTypeValue, Object paymentMethod) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveIpDrugReturnBillItems)
    public void processIpDrugReturn() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processIpDrugReturn — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportIpDrugReturnToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportIpDrugReturnToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportIpDrugReturnToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportIpDrugReturnToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void processOpDrugReturn() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processOpDrugReturn — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    public void processOpDrugReturnDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processOpDrugReturnDto — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBillItems)
    public void processPurchaseReturn() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPurchaseReturn — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportPurchaseReturnToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportPurchaseReturnToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportPurchaseReturnToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportPurchaseReturnToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveStockAdjustmentBillItems)
    public void processStockAdjustmentReceive() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processStockAdjustmentReceive — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveStockAdjustmentBillItems)
    public void processStockAdjustmentIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processStockAdjustmentIssue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    public void retrieveStockAdjustmentBillItems(String operator) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveStockAdjustmentBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportStockAdjustmentReceiveToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockAdjustmentReceiveToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportStockAdjustmentIssueToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockAdjustmentIssueToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportStockAdjustmentReceiveToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockAdjustmentReceiveToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportStockAdjustmentIssueToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockAdjustmentIssueToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBillItemsCompleted)
    public void processStockConsumption() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processStockConsumption — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    public void processStockConsumptionDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processStockConsumptionDto — see lower::lir's module docs");
    }

    private static double stockConsumptionValueSign(BillTypeAtomic bta) {
        return -1.0;
    }

    private static double stockConsumptionQtySign(BillTypeAtomic bta) {
        if (bta == BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_RETURN
                || bta == BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_CANCELLED) {
            return -1.0;
        }
        return 1.0;
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportStockConsumptionToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockConsumptionToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportStockConsumptionToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockConsumptionToPDF — see lower::lir's module docs");
    }

    public void calculateStockConsumptionTotals(List<BillItem> items) {
        netTotal = 0.0;
        purchaseValueTotal = 0.0;
        costValueTotal = 0.0;
        retailValueTotal = 0.0;

        for (BillItem item : items) {
            // Simply sum the values from the columns without bill type manipulation
            if (item.getBillItemFinanceDetails() != null) {
                if (item.getBillItemFinanceDetails().getValueAtPurchaseRate() != null) {
                    purchaseValueTotal += item.getBillItemFinanceDetails().getValueAtPurchaseRate().doubleValue();
                }
                if (item.getBillItemFinanceDetails().getValueAtCostRate() != null) {
                    costValueTotal += item.getBillItemFinanceDetails().getValueAtCostRate().doubleValue();
                }
                if (item.getBillItemFinanceDetails().getValueAtRetailRate() != null) {
                    retailValueTotal += item.getBillItemFinanceDetails().getValueAtRetailRate().doubleValue();
                }
            } else {
                // Fallback: derive values from PharmaceuticalBillItem -> ItemBatch
                if (item.getPharmaceuticalBillItem() != null && item.getPharmaceuticalBillItem().getItemBatch() != null) {
                    double qty = item.getQty();

                    Double purchaseRate = item.getPharmaceuticalBillItem().getItemBatch().getPurcahseRate();
                    if (purchaseRate != null) {
                        purchaseValueTotal += purchaseRate * qty;
                    }

                    Double costRate = item.getPharmaceuticalBillItem().getItemBatch().getCostRate();
                    if (costRate != null) {
                        costValueTotal += costRate * qty;
                    }

                    Double retailRate = item.getPharmaceuticalBillItem().getItemBatch().getRetailsaleRate();
                    if (retailRate != null) {
                        retailValueTotal += retailRate * qty;
                    }
                }
            }
            netTotal += item.getNetValue();
        }
    }

    private double calculateItemTotal(BillItem item) {
        double itemTotal = item.getPharmaceuticalBillItem().getPurchaseRate() * item.getQty();
        if (item.getBill().getBillTypeAtomic() == BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE) {
            return itemTotal;
        } else {
            return 0.0 - itemTotal;
        }
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBillItems)
    public void processTransferIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processTransferIssue — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportTransferIssueToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportTransferIssueToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportTransferIssueToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportTransferIssueToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBillItems)
    public void processTransferReceive() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processTransferReceive — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportTransferReceiveToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportTransferReceiveToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportTransferReceiveToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportTransferReceiveToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBillItems)
    public void processSaleCredit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processSaleCredit — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportOpdCreditToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportOpdCreditToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportOpdCreditToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportOpdCreditToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBhtIssueBillItems)
    public void processBhtIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processBhtIssue — see lower::lir's module docs");
    }

    private boolean isBhtIssueDeductedType(BillItem billItem) {
        if ((billItem == null) || (billItem.getBill() == null)) {
            return false;
        }
        return BHT_ISSUE_DEDUCTED_TYPES.contains(billItem.getBill().getBillTypeAtomic());
    }

    public double bhtIssueEffectiveQty(BillItem billItem) {
        if (billItem == null || billItem.getPharmaceuticalBillItem() == null) {
            return 0.0;
        }
        double qty = billItem.getPharmaceuticalBillItem().getQty();
        return isBhtIssueDeductedType(billItem) ? -Math.abs(qty) : qty;
    }

    public double bhtIssueEffectivePurchaseValue(BillItem billItem) {
        if (((billItem == null) || (billItem.getPharmaceuticalBillItem() == null)) || (billItem.getPharmaceuticalBillItem().getItemBatch() == null)) {
            return 0.0;
        }
        return bhtIssueEffectiveQty(billItem) * billItem.getPharmaceuticalBillItem().getItemBatch().getPurcahseRate();
    }

    public double bhtIssueEffectiveCostValue(BillItem billItem) {
        if (((billItem == null) || (billItem.getPharmaceuticalBillItem() == null)) || (billItem.getPharmaceuticalBillItem().getItemBatch() == null)) {
            return 0.0;
        }
        Double costRate = billItem.getPharmaceuticalBillItem().getItemBatch().getCostRate();
        if (costRate == null) {
            return 0.0;
        }
        return bhtIssueEffectiveQty(billItem) * costRate;
    }

    public double bhtIssueEffectiveRetailValue(BillItem billItem) {
        if (((billItem == null) || (billItem.getPharmaceuticalBillItem() == null)) || (billItem.getPharmaceuticalBillItem().getItemBatch() == null)) {
            return 0.0;
        }
        return bhtIssueEffectiveQty(billItem) * billItem.getPharmaceuticalBillItem().getItemBatch().getRetailsaleRate();
    }

    private boolean isIpDrugReturnDeductedType(BillItem billItem) {
        if ((billItem == null) || (billItem.getBill() == null)) {
            return false;
        }
        return IP_DRUG_RETURN_DEDUCTED_TYPES.contains(billItem.getBill().getBillTypeAtomic());
    }

    public double ipDrugReturnEffectiveQty(BillItem billItem) {
        if (billItem == null || billItem.getPharmaceuticalBillItem() == null) {
            return 0.0;
        }
        double qty = billItem.getPharmaceuticalBillItem().getQty();
        return isIpDrugReturnDeductedType(billItem) ? -Math.abs(qty) : qty;
    }

    public double ipDrugReturnEffectivePurchaseValue(BillItem billItem) {
        if (((billItem == null) || (billItem.getPharmaceuticalBillItem() == null)) || (billItem.getPharmaceuticalBillItem().getItemBatch() == null)) {
            return 0.0;
        }
        return ipDrugReturnEffectiveQty(billItem) * billItem.getPharmaceuticalBillItem().getItemBatch().getPurcahseRate();
    }

    public double ipDrugReturnEffectiveCostValue(BillItem billItem) {
        if (((billItem == null) || (billItem.getPharmaceuticalBillItem() == null)) || (billItem.getPharmaceuticalBillItem().getItemBatch() == null)) {
            return 0.0;
        }
        Double costRate = billItem.getPharmaceuticalBillItem().getItemBatch().getCostRate();
        if (costRate == null) {
            return 0.0;
        }
        return ipDrugReturnEffectiveQty(billItem) * costRate;
    }

    public double ipDrugReturnEffectiveRetailValue(BillItem billItem) {
        if (((billItem == null) || (billItem.getPharmaceuticalBillItem() == null)) || (billItem.getPharmaceuticalBillItem().getItemBatch() == null)) {
            return 0.0;
        }
        return ipDrugReturnEffectiveQty(billItem) * billItem.getPharmaceuticalBillItem().getItemBatch().getRetailsaleRate();
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportBhtIssueToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportBhtIssueToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportBhtIssueToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportBhtIssueToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBill)
    public void processSaleCreditCard() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processSaleCreditCard — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBillWithoutReference)
    public void processAddToStockBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processAddToStockBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveBillItems)
    public void processSaleCash() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processSaleCash — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportPharmacyIssuePdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportPharmacyIssuePdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportTransferReceivePdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportTransferReceivePdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportSaleCashPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportSaleCashPdf — see lower::lir's module docs");
    }

    public void selectReportName(String name) {
        reportType = name;
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    public void processCollectingCentreTestWiseCountReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processCollectingCentreTestWiseCountReport — see lower::lir's module docs");
    }

    private void addFilter(StringBuilder sql, Map<String, Object> parameters, String sqlField, String paramKey, Object value) {
        if (value != null) {
            sql.append(" AND ").append(sqlField).append(" = :").append(paramKey).append(" ");
            parameters.put(paramKey, value);
        }
    }

    private void addFilter(StringBuilder sql, String condition) {
        if (condition != null && !condition.isEmpty()) {
            sql.append(" ").append(condition).append(" ");
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public void processGoodInTransistReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processGoodInTransistReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    private List<BillItem> findAcceptedGoodInTransitItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findAcceptedGoodInTransitItems — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    private List<BillItem> findPendingGoodInTransitItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findPendingGoodInTransitItems — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:itemBatchFacade)
    private List<ItemBatch> getItemBatchesByItems(List<Item> items) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getItemBatchesByItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<PharmacyRow> createPharmacyRowsByBillItemsAndItemBatch(List<BillItem> billItems, List<ItemBatch> itemBatches) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyRowsByBillItemsAndItemBatch — see lower::lir's module docs");
    }

    public String navigateToDirectPurchaseSummeryReport() {
        dtoList = null;
        return "/pharmacy/direct_purchase_summery_report?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:billFacade)
    public void processDirectPurchaseSummeryReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processDirectPurchaseSummeryReport — see lower::lir's module docs");
    }

    public List<DirectPurchaseReportDto> getDtoList() {
        return dtoList;
    }

    public void setDtoList(List<DirectPurchaseReportDto> dtoList) {
        this.dtoList = dtoList;
    }

    public double getTotalCostValue() {
        return totalCostValue;
    }

    public void setTotalCostValue(double totalCostValue) {
        this.totalCostValue = totalCostValue;
    }

    public double getTotalPurchaseValue() {
        return totalPurchaseValue;
    }

    public void setTotalPurchaseValue(double totalPurchaseValue) {
        this.totalPurchaseValue = totalPurchaseValue;
    }

    public double getTotalRetailValue() {
        return totalRetailValue;
    }

    public void setTotalRetailValue(double totalRetailValue) {
        this.totalRetailValue = totalRetailValue;
    }

    public double getTotalSaleValue() {
        return totalSaleValue;
    }

    public void setTotalSaleValue(double totalSaleValue) {
        this.totalSaleValue = totalSaleValue;
    }

    public Map<String, List<StockCorrectionRow>> getPositiveVarianceMap() {
        if (positiveVarianceMap == null) {
            positiveVarianceMap = new LinkedHashMap<>();
        }
        return positiveVarianceMap;
    }

    public void setPositiveVarianceMap(Map<String, List<StockCorrectionRow>> positiveVarianceMap) {
        this.positiveVarianceMap = positiveVarianceMap;
    }

    public Map<String, List<StockCorrectionRow>> getNegativeVarianceMap() {
        if (negativeVarianceMap == null) {
            negativeVarianceMap = new LinkedHashMap<>();
        }
        return negativeVarianceMap;
    }

    public void setNegativeVarianceMap(Map<String, List<StockCorrectionRow>> negativeVarianceMap) {
        this.negativeVarianceMap = negativeVarianceMap;
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    public void processStockLedgerReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processStockLedgerReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    @SuppressWarnings(value = "unchecked")
    public void processStockLedgerDtoReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processStockLedgerDtoReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportStockLedgerDtoToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockLedgerDtoToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    public void processClosingStockForItemReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processClosingStockForItemReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    public void processClosingStockForBatchReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processClosingStockForBatchReport — see lower::lir's module docs");
    }

    private void applyBatchScopeValues(PharmacyRow row) {
        if ((department != null) || (site != null)) {
            row.setQuantity(row.getStockQty());
        } else {
            if (institution != null) {
                row.setQuantity(row.getGrossTotal());
                row.setPurchaseValue(row.getDiscount());
                row.setSaleValue(row.getNetTotal());
                row.setCostValue(row.getHospitalTotal());
            } else {
                row.setQuantity(row.getPaidTotal());
                row.setPurchaseValue(row.getTax());
                row.setSaleValue(row.getActualTotal());
                row.setCostValue(row.getStaffTotal());
            }
        }
    }

    private List<PharmacyRow> sumSiteRowsPerBatch(List<PharmacyRow> departmentRows) {
        return sumSiteRows(departmentRows, r -> r.getItemBatch() == null ? null : r.getItemBatch().getId());
    }

    private List<PharmacyRow> sumSiteRowsPerItem(List<PharmacyRow> departmentRows) {
        return sumSiteRows(departmentRows, r -> r.getItem() == null ? null : r.getItem().getId());
    }

    private List<PharmacyRow> sumSiteRows(List<PharmacyRow> departmentRows, java.util.function.Function<PharmacyRow, Long> key) {
        if (site == null || department != null || departmentRows == null) {
            return departmentRows;
        }
        Map<Long, PharmacyRow> perKey = new java.util.LinkedHashMap<>();
        for (PharmacyRow r : departmentRows) {
            Long k = r == null ? null : key.apply(r);
            if (k == null) {
                continue;
            }
            PharmacyRow sum = perKey.get(k);
            if (sum == null) {
                perKey.put(k, r);
                continue;
            }
            sum.setStockQty(nz(sum.getStockQty()) + nz(r.getStockQty()));
            sum.setPurchaseValue(nz(sum.getPurchaseValue()) + nz(r.getPurchaseValue()));
            sum.setSaleValue(nz(sum.getSaleValue()) + nz(r.getSaleValue()));
            sum.setCostValue(nz(sum.getCostValue()) + nz(r.getCostValue()));
        }
        return new ArrayList<>(perKey.values());
    }

    private static double nz(Double d) {
        return d == null ? 0.0 : d;
    }

    public static <T> T safeGet(Supplier<T> supplier, T defaultValue) {
        try {
            T result = supplier.get();
            return result != null ? result : defaultValue;
        } catch (NullPointerException e) {
            return defaultValue;
        }
    }

    // TODO(body: retention_unresolved_type_name)
    private void addTableHeaders(PdfPTable table, Font headerFont, String[] headers) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addTableHeaders — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportStockLedgerToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockLedgerToPdf — see lower::lir's module docs");
    }

    private PdfPCell createCell(String content, Font font) {
        if ((content == null) || content.isEmpty()) {
            content = " ";
        }
        PdfPCell cell = new PdfPCell(new Phrase(content, font));
        cell.setHorizontalAlignment(Element.ALIGN_CENTER);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        return cell;
    }

    private String formatDate(Date date) {
        if (date == null) {
            return "N/A";
        }
        return new SimpleDateFormat("dd-MMM-yyyy").format(date);
    }

    private String getRefDocNo(StockHistory f) {
        return safeGet(() -> {
            if ("opSaleDoc".equals(documentType) || "ipSaleDoc".equals(documentType)) {
                return f.getPbItem().getBillItem().getBill().getReferenceBill().isCancelled()
                        ? f.getPbItem().getBillItem().getBill().getForwardReferenceBill().getDeptId()
                        : f.getPbItem().getBillItem().getBill().getBackwardReferenceBill().getDeptId();
            } else {
                return f.getPbItem().getBillItem().getBill().getCancelledBill() != null
                        ? f.getPbItem().getBillItem().getBill().getCancelledBill().getDeptId()
                        : f.getPbItem().getBillItem().getBill().getReferenceBill().getDeptId();
            }
        }, "");
    }

    private String getRefDocDate(StockHistory f) {
        Date refDocDate = safeGet(() -> {
            if (documentType.equals("opSaleDoc") || documentType.equals("ipSaleDoc")) {
                return f.getPbItem().getBillItem().getBill().getReferenceBill().isCancelled()
                        ? f.getPbItem().getBillItem().getBill().getForwardReferenceBill().getCreatedAt()
                        : f.getPbItem().getBillItem().getBill().getBackwardReferenceBill().getCreatedAt();
            } else {
                return f.getPbItem().getBillItem().getBill().getCancelledBill() != null
                        ? f.getPbItem().getBillItem().getBill().getCancelledBill().getCreatedAt()
                        : f.getPbItem().getBillItem().getBill().getReferenceBill().getCreatedAt();
            }
        }, null);

        return refDocDate != null ? formatDate(refDocDate) : "";
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void processClosingStockForItemReportOld() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processClosingStockForItemReportOld — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:reportTimerController)
    public void processClosingStock() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processClosingStock — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    private Map<String, Double> calculateStockTotals(Date date) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    private Map<String, Double> calculateStockCorrectionValues() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockCorrectionValues — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billFacade)
    public void calculateGrnCashAndCreditValues() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateGrnCashAndCreditValues — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    public Map<String, Double> retrieveValuesAtRates(String billTypeField, List<BillTypeAtomic> btas, Boolean completed) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveValuesAtRates — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    @Deprecated
    public Map<String, Double> retrievePurchaseAndCostValues(String billTypeField, Object billTypeValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrievePurchaseAndCostValues — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    public Map<String, Double> retrievePurchaseAndCostValues(String billTypeField, Object billTypeValue, Object paymentMethod) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrievePurchaseAndCostValues — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    public Map<String, Double> retrievePurchaseAndCostValues(List<BillTypeAtomic> billTypeValue, List<PaymentMethod> paymentMethods) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrievePurchaseAndCostValues — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    private Map<String, Double> retrievePreAddToStockBillsForValues() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrievePreAddToStockBillsForValues — see lower::lir's module docs");
    }

    public Map<String, Double> retrievePurchaseAndCostValues(List<BillTypeAtomic> billTypeValue) {
        return retrievePurchaseAndCostValuesWithComplete(billTypeValue, null);
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    public Map<String, Double> retrievePurchaseAndCostValuesWithoutReference(List<BillTypeAtomic> billTypeValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrievePurchaseAndCostValuesWithoutReference — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    private Map<String, Double> retrieveNegativeReferenceBillsForValues(List<BillTypeAtomic> billTypeValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveNegativeReferenceBillsForValues — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    public Map<String, Double> retrievePurchaseAndCostValuesWithComplete(List<BillTypeAtomic> billTypeValue, Boolean includeOnlyCompleted) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrievePurchaseAndCostValuesWithComplete — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateStockAdjustment)
    public void processCostOfGoodSoldReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processCostOfGoodSoldReport — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportCostOfGoodsSoldToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCostOfGoodsSoldToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportCostOfGoodsSoldToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCostOfGoodsSoldToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateStockTotals)
    public void calculateOpeningStockRow() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateOpeningStockRow — see lower::lir's module docs");
    }

    public void calculateStockCorrectionRow() {
        Map<String, Double> stockCorrection = calculateStockCorrectionValues();
        cogsRows.put("Stock Correction", stockCorrection);
    }

    // TODO(body: retention_calls_stubbed_member:calculateGrnCashAndCreditValues)
    public void calculateGrnCashAndCreditRows() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateGrnCashAndCreditRows — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateStockTotals)
    public void calculateClosingStockRow() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateClosingStockRow — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    private Map<String, Double> retrieveDeductedIpDrugReturnValues(List<BillTypeAtomic> billTypes) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrieveDeductedIpDrugReturnValues — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveDeductedIpDrugReturnValues)
    private void calculateDrugReturnIp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateDrugReturnIp — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrievePurchaseAndCostValues)
    private void calculateDrugReturnOp() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateDrugReturnOp — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportOpDrugReturnToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportOpDrugReturnToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportOpDrugReturnToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportOpDrugReturnToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrievePurchaseAndCostValuesWithComplete)
    private void calculateStockConsumption() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockConsumption — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    public Map<String, Double> retrievePurchaseAndCostValuesWithSignLogic(String billTypeField, Object billTypeValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retrievePurchaseAndCostValuesWithSignLogic — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrieveValuesAtRates)
    private void calculatePurchaseReturn() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculatePurchaseReturn — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:facade)
    private void calculateStockAdjustment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateStockAdjustment — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrievePurchaseAndCostValues)
    private void calculateTransferIssueValue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTransferIssueValue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrievePurchaseAndCostValues)
    private void calculateTransferReceiveValue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTransferReceiveValue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrievePurchaseAndCostValues)
    private void calculateSaleCreditValue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateSaleCreditValue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrievePurchaseAndCostValues)
    private void calculateBhtIssueValue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateBhtIssueValue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrievePurchaseAndCostValues)
    private void calculateSaleWithoutCreditPaymentMethod() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateSaleWithoutCreditPaymentMethod — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:retrievePurchaseAndCostValuesWithoutReference)
    private void calculateAddToStockBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateAddToStockBills — see lower::lir's module docs");
    }

    private Map<String, Double> calculateClosingStockValueByCalculatedRows() {
        try {
            Map<String, Double> calculatedClosingStockByCogsRows = new HashMap<>();

            totalCalculatedClosingStockPurchaseValue = this.cogsRows.entrySet().stream()
                    .filter(entry -> !entry.getKey().equals("Calculated Closing Stock Value"))
                    .filter(entry -> entry.getValue() instanceof Number || entry.getValue() instanceof Map)
                    .mapToDouble(entry -> {
                        Object value = entry.getValue();
                        if (value instanceof Number) {
                            return ((Number) value).doubleValue();
                        } else if (value instanceof Map) {
                            Map<?, ?> map = (Map<?, ?>) value;
                            Object purchaseValue = map.get("purchaseValue");
                            return purchaseValue instanceof Number ? ((Number) purchaseValue).doubleValue() : 0.0;
                        }
                        return 0.0;
                    })
                    .sum();

            totalCalculatedClosingStockCostValue = this.cogsRows.entrySet().stream()
                    .filter(entry -> !entry.getKey().equals("Calculated Closing Stock Value"))
                    .filter(entry -> entry.getValue() instanceof Number || entry.getValue() instanceof Map)
                    .mapToDouble(entry -> {
                        Object value = entry.getValue();
                        if (value instanceof Number) {
                            return ((Number) value).doubleValue();
                        } else if (value instanceof Map) {
                            Map<?, ?> map = (Map<?, ?>) value;
                            Object costValue = map.get("costValue");
                            return costValue instanceof Number ? ((Number) costValue).doubleValue() : 0.0;
                        }
                        return 0.0;
                    })
                    .sum();

            totalCalculatedClosingStockRetailValue = this.cogsRows.entrySet().stream()
                    .filter(entry -> !entry.getKey().equals("Calculated Closing Stock Value"))
                    .filter(entry -> entry.getValue() instanceof Number || entry.getValue() instanceof Map)
                    .mapToDouble(entry -> {
                        Object value = entry.getValue();
                        if (value instanceof Number) {
                            return ((Number) value).doubleValue();
                        } else if (value instanceof Map) {
                            Map<?, ?> map = (Map<?, ?>) value;
                            Object retailValue = map.get("retailValue");
                            return retailValue instanceof Number ? ((Number) retailValue).doubleValue() : 0.0;
                        }
                        return 0.0;
                    })
                    .sum();

            calculatedClosingStockByCogsRows.put("purchaseValue", totalCalculatedClosingStockPurchaseValue);
            calculatedClosingStockByCogsRows.put("costValue", totalCalculatedClosingStockCostValue);
            calculatedClosingStockByCogsRows.put("retailValue", totalCalculatedClosingStockRetailValue);

            cogsRows.put("Calculated Closing Stock Value", calculatedClosingStockByCogsRows);
            return calculatedClosingStockByCogsRows;

        } catch (Exception e) {
            Map<String, Double> error = new HashMap<>();
            JsfUtil.addErrorMessage(e, "Error calculating closing stock value");
            return error;
        }
    }

    private void calculateVariance(Map<String, Double> calculatedClosingStockByCogsRowValues) {
        try {
            Map<String, Double> varianceMap = new HashMap<>();

            Map<String, Double> closingStockFromDB = (Map<String, Double>) cogsRows.get("Closing Stock");

            double calculatedPurchaseValue = calculatedClosingStockByCogsRowValues.getOrDefault("purchaseValue", 0.0);
            double dbPurchaseValue = closingStockFromDB != null ? closingStockFromDB.getOrDefault("purchaseValue", 0.0) : 0.0;
            double purchaseVariance = calculatedPurchaseValue - dbPurchaseValue;

            double calculatedCostValue = calculatedClosingStockByCogsRowValues.getOrDefault("costValue", 0.0);
            double dbCostValue = closingStockFromDB != null ? closingStockFromDB.getOrDefault("costValue", 0.0) : 0.0;
            double costVariance = calculatedCostValue - dbCostValue;

            double calculatedRetailValue = calculatedClosingStockByCogsRowValues.getOrDefault("retailValue", 0.0);
            double dbRetailValue = closingStockFromDB != null ? closingStockFromDB.getOrDefault("retailValue", 0.0) : 0.0;
            double retailVariance = calculatedRetailValue - dbRetailValue;

            varianceMap.put("purchaseValue", purchaseVariance);
            varianceMap.put("costValue", costVariance);
            varianceMap.put("retailValue", retailVariance);

            cogsRows.put("Variance", varianceMap);

        } catch (Exception e) {
            JsfUtil.addErrorMessage(e, "Error calculating variance");
            Map<String, Double> errorMap = new HashMap<>();
            errorMap.put("ERROR", -1.0);
            cogsRows.put("Variance", errorMap);
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportPharmacySalesToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportPharmacySalesToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createDataCell)
    private void addBillRows(PdfPTable table, CostOfGoodSoldBillDTO billDto, SimpleDateFormat sdf) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addBillRows — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createDataCell)
    private void addItemCells(PdfPTable table, BillItemDTO item) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addItemCells — see lower::lir's module docs");
    }

    private void addMrpCells(PdfPTable table, BillItemDTO item) {
        table.addCell(createDataCell(String.format("%.2f", safeDouble(item.getRetailRate()))));
        table.addCell(createDataCell(String.format("%.2f", calculateItemValue(item))));
    }

    // TODO(body: retention_calls_stubbed_member:createPaymentCell)
    private void addPaymentMethodRow(PdfPTable table, String method, double amount) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPaymentMethodRow — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createPaymentCell)
    private void addPaymentMethodRow(PdfPTable table, PaymentMethod method, double amount) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPaymentMethodRow — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:addPaymentMethodRow)
    private void addPaymentBreakdownRows(PdfPTable table, CostOfGoodSoldBillDTO billDto) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPaymentBreakdownRows — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createDataCell)
    private void addSinglePaymentRow(PdfPTable table, String methodName, double amount) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addSinglePaymentRow — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createDataCell)
    private void addSinglePaymentRow(PdfPTable table, PaymentMethod methodName, double amount) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addSinglePaymentRow — see lower::lir's module docs");
    }

    private Map<PaymentMethod, Double> getPaymentBreakdown(CostOfGoodSoldBillDTO billDto) {
        Map<PaymentMethod, Double> paymentBreakdown = new LinkedHashMap<>();
        // Assuming searchController.getPaymentDetails(bill) returns List<Payment>
        List<Payment> payments = searchController.getPaymentDetals(billDto.getBill());
        for (Payment payment : payments) {
            // Make sure to get the name of the payment method as a String
            PaymentMethod methodName = payment.getPaymentMethod();
            double paidValue = payment.getPaidValue();
            paymentBreakdown.merge(methodName, paidValue, Double::sum);
        }
        return paymentBreakdown;
    }

    private String getBillDisplayNumber(CostOfGoodSoldBillDTO billDto) {
        // Use the actual bill number from your DTO
        if (billDto.getBillDeptId() != null && !billDto.getBillDeptId().isEmpty()) {
            return billDto.getBillDeptId();
        }
        return "";
    }

    private void addSpanningCell(PdfPTable table, String content, int rowspan, PdfPCell templateCell) {
        templateCell.setPhrase(new Phrase(content, templateCell.getPhrase().getFont()));
        templateCell.setRowspan(rowspan);
        table.addCell(templateCell);
    }

    // TODO(body: retention_unresolved_type_name)
    private void addHeaderRow(PdfPTable table) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addHeaderRow — see lower::lir's module docs");
    }

    private void addGrandTotalRow(PdfPTable table, double grandTotal) {
        PdfPCell totalLabel = new PdfPCell(new Phrase("Total", FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10)));
        totalLabel.setColspan(7);
        totalLabel.setHorizontalAlignment(Element.ALIGN_RIGHT);
        totalLabel.setPadding(5);
        totalLabel.setBorder(Rectangle.BOX);
        table.addCell(totalLabel);
        table.addCell(createTotalCell(String.format("%.2f", totalCostValue)));
        table.addCell(createTotalCell(""));
        table.addCell(createTotalCell(String.format("%.2f", totalPurchaseValue)));
        table.addCell(createTotalCell(String.format("%.2f", grandTotal)));
        table.addCell(createTotalCell(""));
        table.addCell(createTotalCell(""));
        table.addCell(createTotalCell(String.format("%.2f", totalRetailValue)));
        table.addCell(createTotalCell(""));
    }

    // TODO(body: retention_unresolved_type_name)
    private PdfPCell createTotalCell(String content) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTotalCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private PdfPCell createDateCell(String content) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDateCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private PdfPCell createDocNoCell(String content) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDocNoCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private PdfPCell createItemNameCell(String content) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createItemNameCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private PdfPCell createDataCell(String content) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDataCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private PdfPCell createNetTotalCell(String content) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createNetTotalCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private PdfPCell createPaymentCell(String content) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPaymentCell — see lower::lir's module docs");
    }

    private PdfPCell createEmptyCell() {
        PdfPCell cell = new PdfPCell(new Phrase("", FontFactory.getFont(FontFactory.HELVETICA, 8)));
        cell.setPadding(4);
        cell.setBorder(Rectangle.BOX);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        return cell;
    }

    private double calculateCostValue(BillItemDTO item) {
        if ((item.getCostRate() != null) && (item.getQty() != null)) {
            return item.getCostRate() * item.getQty();
        }
        return 0.0;
    }

    private double calculateItemValue(BillItemDTO item) {
        if ((item.getRetailRate() != null) && (item.getQty() != null)) {
            return item.getRetailRate() * item.getQty();
        }
        return 0.0;
    }

    private double calculatePurchaseValue(BillItemDTO item) {
        if ((item.getPurchaseRate() != null) && (item.getQty() != null)) {
            return item.getPurchaseRate() * item.getQty();
        }
        return 0.0;
    }

    // TODO(body: retention_unresolved_type_name)
    private void addSummary(Document document, double grandTotal) throws DocumentException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addSummary — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportBatchWisePharmacyStockToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportBatchWisePharmacyStockToPdf — see lower::lir's module docs");
    }

    private PdfPCell createSpacerCell() {
        PdfPCell cell = new PdfPCell(new Phrase(""));
        return cell;
    }

    // TODO(body: retention_unresolved_type_name)
    private PdfPTable createInfoTableClosingStockReport(SimpleDateFormat sdf) throws DocumentException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInfoTableClosingStockReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportItemWisePharmacyStockToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportItemWisePharmacyStockToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void processClosingStockReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processClosingStockReport — see lower::lir's module docs");
    }

    public void updateDateRange() {
        //System.out.println("Date Range Selected: " + dateRange);
        LocalDate today = LocalDate.now();

        switch (dateRange) {
            case "within3months":
                // Items expiring within the next 3 months (from today forward)
                fromDate = CommonFunctions.getStartOfDay(convertToDate(today));
                toDate = CommonFunctions.getEndOfDay(convertToDate(today.plusMonths(3)));
                break;
            case "within6months":
                // Items expiring within the next 6 months (from today forward)
                fromDate = CommonFunctions.getStartOfDay(convertToDate(today));
                toDate = CommonFunctions.getEndOfDay(convertToDate(today.plusMonths(6)));
                break;
            case "within12months":
                // Items expiring within the next 12 months (from today forward)
                fromDate = CommonFunctions.getStartOfDay(convertToDate(today));
                toDate = CommonFunctions.getEndOfDay(convertToDate(today.plusMonths(12)));
                break;
            case "shortexpiry":
                // Items that have already expired or expired recently (looking backward)
                fromDate = CommonFunctions.getStartOfDay(convertToDate(today.minusMonths(6)));
                toDate = CommonFunctions.getEndOfDay(convertToDate(today));
                break;
        }
        // System.out.println("Updated From Date: " + fromDate);
        // System.out.println("Updated To Date: " + toDate);
    }

    public void updateMovementDateRange() {
        LocalDate today = LocalDate.now();

        switch (movementDateRange) {
            case "within3months":
                fromDate = CommonFunctions.getStartOfDay(convertToDate(today.minusMonths(3)));
                toDate = CommonFunctions.getEndOfDay(convertToDate(today));
                break;
            case "within6months":
                fromDate = CommonFunctions.getStartOfDay(convertToDate(today.minusMonths(6)));
                toDate = CommonFunctions.getEndOfDay(convertToDate(today));
                break;
            case "within12months":
                fromDate = CommonFunctions.getStartOfDay(convertToDate(today.minusMonths(12)));
                toDate = CommonFunctions.getEndOfDay(convertToDate(today));
                break;
        }
    }

    private Date convertToDate(LocalDate localDate) {
        return Date.from(localDate.atStartOfDay(ZoneId.systemDefault()).toInstant());
    }

    // TODO(body: retention_unresolved_type_name)
    public void processExpiryItemReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processExpiryItemReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void groupExpiryItems(List<Stock> stocks) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for groupExpiryItems — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:stockFacade)
    private void processExpiryStockListReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processExpiryStockListReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:stockFacade)
    private void processExpiryItemListReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processExpiryItemListReport — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportExpiryItemReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportExpiryItemReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportExpiryItemReportToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportExpiryItemReportToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateBatchWiseTotalOfExpiredItems(Item item, Long batchNumber) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateBatchWiseTotalOfExpiredItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateBatchWiseQtyOfExpiredItems(Item item, Long batchNumber) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateBatchWiseQtyOfExpiredItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateItemWiseTotalOfExpiredItems(Item item) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateItemWiseTotalOfExpiredItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateItemWiseQtyOfExpiredItems(Item item) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateItemWiseQtyOfExpiredItems — see lower::lir's module docs");
    }

    public long calculateDaysRemaining(Date dateOfExpire) {
        if (dateOfExpire == null) {
            return 0;
        }
        LocalDate today = LocalDate.now();
        LocalDate expiryDate = dateOfExpire.toInstant().atZone(ZoneId.systemDefault()).toLocalDate();
        return ChronoUnit.DAYS.between(today, expiryDate);
    }

    // TODO(body: retention_calls_stubbed_member:fillDepartmentNonmovingStocks)
    public void processSlowFastNonMovementReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processSlowFastNonMovementReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillMoving)
    public void fillFastMoving() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillFastMoving — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillMoving)
    public void fillSlowMoving() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillSlowMoving — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    public Institution findLastPurchaseSupplier(Item item, Institution ins, Department dept) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findLastPurchaseSupplier — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getBillItemFacade)
    public Map<Long, String> findLastPurchaseSuppliersBatch(List<Item> itemList, Institution ins, Department dept, Institution site) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findLastPurchaseSuppliersBatch — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getBillItemFacade)
    public void fillMoving(boolean fast) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillMoving — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getBillItemFacade)
    public void fillMovingQty(boolean fast) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillMovingQty — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:itemFacade)
    public void fillDepartmentNonmovingStocks() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillDepartmentNonmovingStocks — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billItemFacade)
    public void processLabTestWiseCountReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processLabTestWiseCountReport — see lower::lir's module docs");
    }

    public Map<String, Object> getFiltersForCostOfGoodSoldSaleReport() {
        SimpleDateFormat sdf = new SimpleDateFormat(sessionController.getApplicationPreference().getLongDateTimeFormat());
        Map<String, Object> filters = new LinkedHashMap<>();

        filters.put("From Date", fromDate != null ? sdf.format(fromDate) : "None");
        filters.put("To Date", toDate != null ? sdf.format(toDate) : "None");
        filters.put("Department Type", getSelectedDepartmentTypesString());
        filters.put("Payment Method", paymentMethod != null ? paymentMethod.getLabel() : "All");
        filters.put("Institution", institution != null ? institution.getName() : "All");
        filters.put("Site", site != null ? site.getName() : "All");
        filters.put("Department", department != null ? department.getName() : "All");

        return filters;
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportBillsToExcel(String fileName, List<CostOfGoodSoldBillDTO> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportBillsToExcel — see lower::lir's module docs");
    }

    private void createHeaderRow(Sheet sheet, int rowIndex) {
        String[] headers = {
            "Date", "Doc. No", "NAME", "CODE", "BATCH NO", "QTY", "COST RATE",
            "COST VALUE", "PURCHASE RATE", "PURCHASE VALUE", "Net Total", "Payment Mode/Modes",
            "MRP", "MRP Value", "Discount"
        };
        Row headerRow = sheet.createRow(rowIndex);
        for (int i = 0; i < headers.length; i++) {
            Cell cell = headerRow.createCell(i);
            cell.setCellValue(headers[i]);
        }
    }

    private int populateDataRows(Sheet sheet, List<CostOfGoodSoldBillDTO> bills, int startRow) {
        AtomicInteger rowNum = new AtomicInteger(startRow);
        SimpleDateFormat sdf = new SimpleDateFormat(sessionController.getApplicationPreference().getLongDateTimeFormat());
        for (CostOfGoodSoldBillDTO bill : bills) {
            List<BillItemDTO> billItems = bill.getBillItems();
            if (billItems == null || billItems.isEmpty()) {
                continue;
            }

            for (int i = 0; i < billItems.size(); i++) {
                BillItemDTO item = billItems.get(i);
                Row row = sheet.createRow(rowNum.getAndIncrement());

                if (i == 0) {
                    row.createCell(0).setCellValue(bill.getBillCreatedAt() != null ? sdf.format(bill.getBillCreatedAt()) : "");
                    row.createCell(1).setCellValue(bill.getBillDeptId() != null ? bill.getBillDeptId() : "");
                }

                double qty = safeDouble(item.getQty());
                double costRate = safeDouble(item.getCostRate());
                double purchaseRate = safeDouble(item.getPurchaseRate());
                double retailRate = safeDouble(item.getRetailRate());

                row.createCell(2).setCellValue(item.getItemName() != null ? item.getItemName() : "");
                row.createCell(3).setCellValue(item.getItemCode() != null ? item.getItemCode() : "");
                row.createCell(4).setCellValue(item.getBatchNo() != null ? item.getBatchNo() : "");
                row.createCell(5).setCellValue(qty);
                row.createCell(6).setCellValue(costRate);
                row.createCell(7).setCellValue(qty * costRate);
                row.createCell(8).setCellValue(purchaseRate);
                row.createCell(9).setCellValue(qty * purchaseRate);
                row.createCell(12).setCellValue(retailRate);
                row.createCell(13).setCellValue(qty * retailRate);

                if (i == 0) {
                    row.createCell(10).setCellValue(safeDouble(bill.getNetTotal()));
                    String paymentModes = bill.getPaymentMethod() != null
                            ? formatPaymentMethods(bill.getPaymentMethod().toString(), bill) : "";
                    row.createCell(11).setCellValue(paymentModes);
                    row.createCell(14).setCellValue(safeDouble(bill.getDiscount()));
                }
            }
        }
        return rowNum.get();
    }

    private void createTotalRow(Sheet sheet, int rowIndex) {
        Row totalRow = sheet.createRow(rowIndex);
        totalRow.createCell(0).setCellValue("Total");
        totalRow.createCell(7).setCellValue(totalCostValue);
        totalRow.createCell(9).setCellValue(totalPurchaseValue);
        totalRow.createCell(10).setCellValue(safeDouble(netTotal));
        totalRow.createCell(13).setCellValue(totalRetailValue);
    }

    private double safeDouble(Double value) {
        return value != null ? value : 0.0;
    }

    private String formatPaymentMethods(String paymentMethod, CostOfGoodSoldBillDTO bill) {
        if ("Staff".equalsIgnoreCase(paymentMethod)) {
            return "Staff credit";
        } else if ("MultiplePaymentMethods".equalsIgnoreCase(paymentMethod)) {
            String paymentDetails = searchController.getPaymentDetals(bill.getBill()).stream()
                    .map(p -> String.format("%s - %.2f", p.getPaymentMethod(), p.getPaidValue()))
                    .collect(Collectors.joining("\n"));
            return paymentMethod + "\n" + paymentDetails;
        } else {
            return paymentMethod;
        }
    }

    public List<TestWiseCountReport> getTestWiseCounts() {
        return testWiseCounts;
    }

    public void setTestWiseCounts(List<TestWiseCountReport> testWiseCounts) {
        this.testWiseCounts = testWiseCounts;
    }

    public List<Institution> getCollectionCenters() {
        return collectionCenters;
    }

    public void setCollectionCenters(List<Institution> collectionCenters) {
        this.collectionCenters = collectionCenters;
    }

    public List<PrescriptionSummaryReportRow> getPrescriptionSummaryReportRows() {
        return prescriptionSummaryReportRows;
    }

    public void setPrescriptionSummaryReportRows(List<PrescriptionSummaryReportRow> prescriptionSummaryReportRows) {
        this.prescriptionSummaryReportRows = prescriptionSummaryReportRows;
    }

    public List<BillLight> getBillLights() {
        return billLights;
    }

    public void setBillLights(List<BillLight> billLights) {
        this.billLights = billLights;
    }

    public Person getPerson() {
        return person;
    }

    public void setPerson(Person person) {
        this.person = person;
    }

    public List<ItemCount> getReportOpdServiceCount() {
        return reportOpdServiceCount;
    }

    public void setReportOpdServiceCount(List<ItemCount> reportOpdServiceCount) {
        this.reportOpdServiceCount = reportOpdServiceCount;
    }

    public String navigateToDynamicReportSummary() {
        return "/reports/dynamic_reports/dynamic_report_summary?faces-redirect=true";
    }

    public List<AgentHistory> getAgentHistories() {
        return agentHistories;
    }

    public void setAgentHistories(List<AgentHistory> agentHistories) {
        this.agentHistories = agentHistories;
    }

    public Doctor getReferingDoctor() {
        return referingDoctor;
    }

    public void setReferingDoctor(Doctor referingDoctor) {
        this.referingDoctor = referingDoctor;
    }

    public PatientInvestigationStatus getPatientInvestigationStatus() {
        return patientInvestigationStatus;
    }

    public void setPatientInvestigationStatus(PatientInvestigationStatus patientInvestigationStatus) {
        this.patientInvestigationStatus = patientInvestigationStatus;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public Staff getToStaff() {
        return toStaff;
    }

    public void setToStaff(Staff toStaff) {
        this.toStaff = toStaff;
    }

    public WebUser getWebUser() {
        return webUser;
    }

    public void setWebUser(WebUser webUser) {
        this.webUser = webUser;
    }

    public void setPatientInvestigations(List<PatientInvestigation> patientInvestigations) {
        this.patientInvestigations = patientInvestigations;
    }

    public ReportTemplateRowBundle getBundle() {
        return bundle;
    }

    public void setBundle(ReportTemplateRowBundle bundle) {
        this.bundle = bundle;
    }

    public List<PatientInvestigation> getPatientInvestigations() {
        return patientInvestigations;
    }

    public List<PatientDepositHistory> getPatientDepositHistories() {
        return patientDepositHistories;
    }

    public void setPatientDepositHistories(List<PatientDepositHistory> patientDepositHistories) {
        this.patientDepositHistories = patientDepositHistories;
    }

    public List<AgentReferenceBook> getAgentReferenceBooks() {
        return agentReferenceBooks;
    }

    public void setAgentReferenceBooks(List<AgentReferenceBook> agentReferenceBooks) {
        this.agentReferenceBooks = agentReferenceBooks;
    }

    public boolean isShowPaymentData() {
        boolean allowedToChange;
        allowedToChange = webUserController.hasPrivilege("LabSummeriesLevel3");
        if (allowedToChange) {
            showPaymentData = false;
        }
        return showPaymentData;
    }

    public void setShowPaymentData(boolean showPaymentData) {
        this.showPaymentData = showPaymentData;
    }

    public List<BillAndItemDataRow> getBillAndItemDataRows() {
        if (billAndItemDataRows == null) {
            billAndItemDataRows = new ArrayList<>();
        }
        return billAndItemDataRows;
    }

    public void setBillAndItemDataRows(List<BillAndItemDataRow> billAndItemDataRows) {
        this.billAndItemDataRows = billAndItemDataRows;
    }

    public BillAndItemDataRow getHeaderBillAndItemDataRow() {
        return headerBillAndItemDataRow;
    }

    public void setHeaderBillAndItemDataRow(BillAndItemDataRow headerBillAndItemDataRow) {
        this.headerBillAndItemDataRow = headerBillAndItemDataRow;
    }

    public Double getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Double totalCount) {
        this.totalCount = totalCount;
    }

    public Double getTotalHosFee() {
        return totalHosFee;
    }

    public void setTotalHosFee(Double totalHosFee) {
        this.totalHosFee = totalHosFee;
    }

    public Double getTotalCCFee() {
        return totalCCFee;
    }

    public void setTotalCCFee(Double totalCCFee) {
        this.totalCCFee = totalCCFee;
    }

    public Double getTotalProFee() {
        return totalProFee;
    }

    public void setTotalProFee(Double totalProFee) {
        this.totalProFee = totalProFee;
    }

    public Double getTotalNetTotal() {
        return totalNetTotal;
    }

    public void setTotalNetTotal(Double totalNetTotal) {
        this.totalNetTotal = totalNetTotal;
    }

    public double getHospitalFeeTotal() {
        return hospitalFeeTotal;
    }

    public void setHospitalFeeTotal(double hospitalFeeTotal) {
        this.hospitalFeeTotal = hospitalFeeTotal;
    }

    public double getCcFeeTotal() {
        return ccFeeTotal;
    }

    public void setCcFeeTotal(double ccFeeTotal) {
        this.ccFeeTotal = ccFeeTotal;
    }

    public double getProfessionalFeeTotal() {
        return professionalFeeTotal;
    }

    public void setProfessionalFeeTotal(double professionalFeeTotal) {
        this.professionalFeeTotal = professionalFeeTotal;
    }

    public double getEntireTotal() {
        return entireTotal;
    }

    public void setEntireTotal(double entireTotal) {
        this.entireTotal = entireTotal;
    }

    public List<String> getVoucherStatusOnDebtorSettlement() {
        voucherStatusOnDebtorSettlement = new ArrayList<>(Arrays.asList("Settled", "Partially Settled", "Unsettled"));
        return voucherStatusOnDebtorSettlement;
    }

    public void setVoucherStatusOnDebtorSettlement(List<String> voucherStatusOnDebtorSettlement) {
        this.voucherStatusOnDebtorSettlement = voucherStatusOnDebtorSettlement;
    }

    public String getSelectedVoucherStatusOnDebtorSettlement() {
        return selectedVoucherStatusOnDebtorSettlement;
    }

    public void setSelectedVoucherStatusOnDebtorSettlement(String selectedVoucherStatusOnDebtorSettlement) {
        this.selectedVoucherStatusOnDebtorSettlement = selectedVoucherStatusOnDebtorSettlement;
    }

    public BillItem getVoucherItem() {
        return voucherItem;
    }

    public void setVoucherItem(BillItem voucherItem) {
        this.voucherItem = voucherItem;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public double getTotalDiscount() {
        return totalDiscount;
    }

    public void setTotalDiscount(double totalDiscount) {
        this.totalDiscount = totalDiscount;
    }

    public double getTotalNetHosFee() {
        return totalNetHosFee;
    }

    public void setTotalNetHosFee(double totalNetHosFee) {
        this.totalNetHosFee = totalNetHosFee;
    }

    public Speciality getSpeciality() {
        return speciality;
    }

    public void setSpeciality(Speciality speciality) {
        this.speciality = speciality;
    }

    public Double getStaffFeeTotal() {
        return staffFeeTotal;
    }

    public void setStaffFeeTotal(Double staffFeeTotal) {
        this.staffFeeTotal = staffFeeTotal;
    }

    public Double getGrossFeeTotal() {
        return grossFeeTotal;
    }

    public void setGrossFeeTotal(Double grossFeeTotal) {
        this.grossFeeTotal = grossFeeTotal;
    }

    public Double getDiscountTotal() {
        return discountTotal;
    }

    public void setDiscountTotal(Double discountTotal) {
        this.discountTotal = discountTotal;
    }

    public Double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(Double netTotal) {
        this.netTotal = netTotal;
    }

    public Double getPurchaseValueTotal() {
        return purchaseValueTotal;
    }

    public void setPurchaseValueTotal(Double purchaseValueTotal) {
        this.purchaseValueTotal = purchaseValueTotal;
    }

    public Double getCostValueTotal() {
        return costValueTotal;
    }

    public void setCostValueTotal(Double costValueTotal) {
        this.costValueTotal = costValueTotal;
    }

    public Double getRetailValueTotal() {
        return retailValueTotal;
    }

    public void setRetailValueTotal(Double retailValueTotal) {
        this.retailValueTotal = retailValueTotal;
    }

    public List<ReportTemplateRow> getUnifiedBundle() {
        return unifiedBundle;
    }

    public void setUnifiedBundle(List<ReportTemplateRow> unifiedBundle) {
        this.unifiedBundle = unifiedBundle;
    }

    public List<ReportTemplateRowBundle> getBundleList() {
        return bundleList;
    }

    public void setBundleList(List<ReportTemplateRowBundle> bundleList) {
        this.bundleList = bundleList;
    }

    public double getCalAllInTotal() {
        return calAllInTotal;
    }

    public void setCalAllInTotal(double calAllInTotal) {
        this.calAllInTotal = calAllInTotal;
    }

    public double getCalAllOutTotal() {
        return calAllOutTotal;
    }

    public void setCalAllOutTotal(double calAllOutTotal) {
        this.calAllOutTotal = calAllOutTotal;
    }

    public String getDocumentType() {
        return documentType;
    }

    public void setDocumentType(String documentType) {
        this.documentType = documentType;
    }

    public String getStockLedgerReportType() {
        return stockLedgerReportType;
    }

    public void setStockLedgerReportType(String stockLedgerReportType) {
        this.stockLedgerReportType = stockLedgerReportType;
    }

    public List<StockHistory> getStockLedgerHistories() {
        return stockLedgerHistories;
    }

    public void setStockLedgerHistories(List<StockHistory> stockLedgerHistories) {
        this.stockLedgerHistories = stockLedgerHistories;
    }

    public List<StockLedgerDTO> getStockLedgerDtos() {
        return stockLedgerDtos;
    }

    public void setStockLedgerDtos(List<StockLedgerDTO> stockLedgerDtos) {
        this.stockLedgerDtos = stockLedgerDtos;
    }

    public List<Stock> getStocks() {
        return stocks;
    }

    public void setStocks(List<Stock> stocks) {
        this.stocks = stocks;
    }

    public double getStockSaleValue() {
        return stockSaleValue;
    }

    public void setStockSaleValue(double stockSaleValue) {
        this.stockSaleValue = stockSaleValue;
    }

    public double getStockPurchaseValue() {
        return stockPurchaseValue;
    }

    public void setStockPurchaseValue(double stockPurchaseValue) {
        this.stockPurchaseValue = stockPurchaseValue;
    }

    public double getStockCostValue() {
        return stockCostValue;
    }

    public void setStockCostValue(double stockCostValue) {
        this.stockCostValue = stockCostValue;
    }

    // TODO(body: body_reaches_dropped_member:stockFacade)
    public StockFacade getStockFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStockFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:stockFacade)
    public void setStockFacade(StockFacade stockFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setStockFacade — see lower::lir's module docs");
    }

    public double getStockTotal() {
        return stockTotal;
    }

    public void setStockTotal(double stockTotal) {
        this.stockTotal = stockTotal;
    }

    public List<PharmacyStockRow> getPharmacyStockRows() {
        return pharmacyStockRows;
    }

    public void setPharmacyStockRows(List<PharmacyStockRow> pharmacyStockRows) {
        this.pharmacyStockRows = pharmacyStockRows;
    }

    public double getStockTottal() {
        return stockTottal;
    }

    public void setStockTottal(double stockTottal) {
        this.stockTottal = stockTottal;
    }

    public List<PharmacyRow> getRows() {
        return rows;
    }

    public void setRows(List<PharmacyRow> rows) {
        this.rows = rows;
    }

    public Amp getAmp() {
        return amp;
    }

    public void setAmp(Amp amp) {
        this.amp = amp;
    }

    public AmpDto getSelectedAmpDto() {
        return selectedAmpDto;
    }

    // TODO(body: retention_unresolved_type_name)
    public void setSelectedAmpDto(AmpDto selectedAmpDto) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setSelectedAmpDto — see lower::lir's module docs");
    }

    public String getDateRange() {
        return dateRange;
    }

    public void setDateRange(String dateRange) {
        this.dateRange = dateRange;
    }

    public String getMovementDateRange() {
        return movementDateRange;
    }

    public void setMovementDateRange(String movementDateRange) {
        this.movementDateRange = movementDateRange;
    }

    public Double getStockQty() {
        return stockQty;
    }

    public void setStockQty(Double stockQty) {
        this.stockQty = stockQty;
    }

    public BillType[] getBillTypes() {
        if (billTypes == null) {
            billTypes = new BillType[]{BillType.PharmacySale, BillType.PharmacyIssue, BillType.PharmacyPre, BillType.PharmacyWholesalePre};
        }
        return billTypes;
    }

    public void setBillTypes(BillType[] billTypes) {
        this.billTypes = billTypes;
    }

    // TODO(body: body_reaches_dropped_member:billItemFacade)
    public BillItemFacade getBillItemFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillItemFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billItemFacade)
    public void setBillItemFacade(BillItemFacade billItemFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setBillItemFacade — see lower::lir's module docs");
    }

    public List<MovementReportDto> getMovementRecords() {
        return movementRecords;
    }

    public void setMovementRecords(List<MovementReportDto> movementRecords) {
        this.movementRecords = movementRecords;
    }

    public List<MovementReportDto> getMovementRecordsQty() {
        return movementRecordsQty;
    }

    public void setMovementRecordsQty(List<MovementReportDto> movementRecordsQty) {
        this.movementRecordsQty = movementRecordsQty;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public double getValueOfQOH() {
        return valueOfQOH;
    }

    public void setValueOfQOH(double valueOfQOH) {
        this.valueOfQOH = valueOfQOH;
    }

    public double getQoh() {
        return qoh;
    }

    public void setQoh(double qoh) {
        this.qoh = qoh;
    }

    // TODO(body: body_reaches_dropped_member:itemFacade)
    public ItemFacade getItemFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getItemFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:itemFacade)
    public void setItemFacade(ItemFacade itemFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setItemFacade — see lower::lir's module docs");
    }

    public List<Item> getItems() {
        return items;
    }

    public void setItems(List<Item> items) {
        this.items = items;
    }

    public String getSortType() {
        return sortType;
    }

    public void setSortType(String sortType) {
        this.sortType = sortType;
    }

    public List<NonMovementReportDto> getItemLastSuppliers() {
        return itemLastSuppliers;
    }

    public void setItemLastSuppliers(List<NonMovementReportDto> itemLastSuppliers) {
        this.itemLastSuppliers = itemLastSuppliers;
    }

    public Map<Item, Map<Long, List<Stock>>> getItemStockMap() {
        return itemStockMap;
    }

    public void setItemStockMap(Map<Item, Map<Long, List<Stock>>> itemStockMap) {
        this.itemStockMap = itemStockMap;
    }

    public String getExpiryReportType() {
        return expiryReportType;
    }

    public void setExpiryReportType(String expiryReportType) {
        if (isValidExpiryReportType(expiryReportType)) {
            this.expiryReportType = expiryReportType;
        } else {
            this.expiryReportType = EXPIRY_REPORT_TYPE_STOCK_LIST;
        }
    }

    private boolean isValidExpiryReportType(String reportType) {
        return (reportType != null) && ((EXPIRY_REPORT_TYPE_STOCK_LIST.equals(reportType) || EXPIRY_REPORT_TYPE_ITEM_LIST.equals(reportType)) || EXPIRY_REPORT_TYPE_DETAILED.equals(reportType));
    }

    public List<ExpiryItemStockListDto> getExpiryStockListDtos() {
        if (expiryStockListDtos == null) {
            expiryStockListDtos = new ArrayList<>();
        }
        return expiryStockListDtos;
    }

    public void setExpiryStockListDtos(List<ExpiryItemStockListDto> expiryStockListDtos) {
        this.expiryStockListDtos = expiryStockListDtos;
    }

    public List<ExpiryItemListDto> getExpiryItemListDtos() {
        if (expiryItemListDtos == null) {
            expiryItemListDtos = new ArrayList<>();
        }
        return expiryItemListDtos;
    }

    public void setExpiryItemListDtos(List<ExpiryItemListDto> expiryItemListDtos) {
        this.expiryItemListDtos = expiryItemListDtos;
    }

    public Double getTotalValueAtCostRate() {
        if (totalValueAtCostRate == null) {
            totalValueAtCostRate = 0.0;
        }
        return totalValueAtCostRate;
    }

    public void setTotalValueAtCostRate(Double totalValueAtCostRate) {
        this.totalValueAtCostRate = totalValueAtCostRate != null ? totalValueAtCostRate : 0.0;
    }

    public Double getTotalValueAtRetailRate() {
        if (totalValueAtRetailRate == null) {
            totalValueAtRetailRate = 0.0;
        }
        return totalValueAtRetailRate;
    }

    public void setTotalValueAtRetailRate(Double totalValueAtRetailRate) {
        this.totalValueAtRetailRate = totalValueAtRetailRate != null ? totalValueAtRetailRate : 0.0;
    }

    public Double getQuantity() {
        return quantity;
    }

    public void setQuantity(Double quantity) {
        this.quantity = quantity;
    }

    public Institution getFromSite() {
        return fromSite;
    }

    public void setFromSite(Institution fromSite) {
        this.fromSite = fromSite;
    }

    public Institution getToSite() {
        return toSite;
    }

    public void setToSite(Institution toSite) {
        this.toSite = toSite;
    }

    public boolean isShowData() {
        return showData;
    }

    public void setShowData(boolean showData) {
        this.showData = showData;
    }

    public boolean isConsignmentItem() {
        return consignmentItem;
    }

    public void setConsignmentItem(boolean consignmentItem) {
        this.consignmentItem = consignmentItem;
    }

    public boolean isIncludeArchived() {
        return includeArchived;
    }

    public void setIncludeArchived(boolean includeArchived) {
        this.includeArchived = includeArchived;
    }

    public List<StockCorrectionRow> getStockCorrectionRows() {
        return stockCorrectionRows;
    }

    public void setStockCorrectionRows(List<StockCorrectionRow> stockCorrectionRows) {
        this.stockCorrectionRows = stockCorrectionRows;
    }

    public List<PharmacyRow> getPharmacyRows() {
        return pharmacyRows;
    }

    public void setPharmacyRows(List<PharmacyRow> pharmacyRows) {
        this.pharmacyRows = pharmacyRows;
    }

    public Map<String, Object> getCogsRows() {
        return cogsRows;
    }

    public void setCogsRows(Map<String, Object> cogsRows) {
        this.cogsRows = cogsRows;
    }

    public List<BillItemDTO> getBillItemsDtos() {
        return billItemsDtos;
    }

    public void setBillItemsDtos(List<BillItemDTO> billItemsDtos) {
        this.billItemsDtos = billItemsDtos;
    }

    public List<CostOfGoodSoldBillDTO> getCogsBillDtos() {
        return cogsBillDtos;
    }

    public void setCogsBillDtos(List<CostOfGoodSoldBillDTO> cogsBillDtos) {
        this.cogsBillDtos = cogsBillDtos;
    }

    public Map<Long, Double> getBillItemRemainingQuantities() {
        return billItemRemainingQuantities;
    }

    public void setBillItemRemainingQuantities(Map<Long, Double> billItemRemainingQuantities) {
        this.billItemRemainingQuantities = billItemRemainingQuantities;
    }

    public Map<Long, Double> getBillItemRemainingRetailValues() {
        return billItemRemainingRetailValues;
    }

    public void setBillItemRemainingRetailValues(Map<Long, Double> billItemRemainingRetailValues) {
        this.billItemRemainingRetailValues = billItemRemainingRetailValues;
    }

    public Map<Long, Double> getBillItemRemainingPurchaseValues() {
        return billItemRemainingPurchaseValues;
    }

    public void setBillItemRemainingPurchaseValues(Map<Long, Double> billItemRemainingPurchaseValues) {
        this.billItemRemainingPurchaseValues = billItemRemainingPurchaseValues;
    }

    public Map<Long, Double> getBillItemRemainingCostValues() {
        return billItemRemainingCostValues;
    }

    public void setBillItemRemainingCostValues(Map<Long, Double> billItemRemainingCostValues) {
        this.billItemRemainingCostValues = billItemRemainingCostValues;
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

    public String getDepartmentTypeFilterValue() {
        if (selectedDepartmentTypes != null && !selectedDepartmentTypes.isEmpty()) {

            return selectedDepartmentTypes.stream()
                    .map(dt -> dt.getLabel())
                    .sorted()
                    .collect(Collectors.joining(", "));
        }

        return "All";
    }

    public List<DepartmentType> getAvailableDepartmentTypes() {
        return Arrays.asList(DepartmentType.Pharmacy, DepartmentType.Store, DepartmentType.Lab, DepartmentType.Kitchen);
    }

    public boolean isStockCorrectionDisplayEnabled() {
        return configOptionApplicationController.getBooleanValueByKey("Cost of Goods Sold Report - Display Stock Correction Section", true);
    }

    public String getDocumentTypeAsString() {
        if (documentType == null || documentType.isEmpty()) {
            return "All Document Types";
        }

        switch (documentType) {
            case "opSaleDoc":
                return "OP Sale";
            case "ipSaleDoc":
                return "IP Sale";
            case "transferIssueDoc":
                return "Transfer Issue";
            case "transferReceiveDoc":
                return "Transfer Receive";
            case "consumptionDoc":
                return "Consumption";
            case "purchaseDoc":
                return "Purchase";
            case "grnDoc":
                return "GRN";
            case "returnWithoutReceiptDoc":
                return "Return Without Receipt";
            case "stockAdjustmentDoc":
                return "Stock Adjustment";
            case "rateAdjustmentDoc":
                return "Rate Adjustment";
            default:
                return "All Document Types";
        }
    }

    public String getSelectedDepartmentTypesString() {
        if (selectedDepartmentTypes == null || selectedDepartmentTypes.isEmpty()) {
            return "All";
        }
        return selectedDepartmentTypes.stream().map(dt -> {
            try {
                Method m = dt.getClass().getMethod("getLabel");
                Object v = m.invoke(dt);
                return v != null ? v.toString() : dt.toString();
            } catch (Exception ex) {
                return dt.toString();
            }
        }).collect(Collectors.joining(", "));
    }

    // TODO(body: retention_unresolved_qualified_name)
    public void postProcessXLSClosingStockReport(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessXLSClosingStockReport — see lower::lir's module docs");
    }

    private List<BillType> resolveMovementBillTypes() {
        if ((billTypes == null) || (billTypes.length == 0)) {
            return Arrays.asList(enumController.getPharmacyBillTypesForMovementReports());
        }
        return Arrays.asList(billTypes);
    }

    public String getMovementBillTypeLabel(BillType bt) {
        if (bt == null) {
            return "";
        }
        switch (bt) {
            case PharmacyDisposalIssue:
                return "Consumption";
            case PharmacyIssue:
                return "Pharmacy Direct Issue";
            default:
                return bt.getLabel();
        }
    }

    public String getBillTypesForMovementReportAsString() {
        if (billTypes == null || billTypes.length == 0) {
            return "All";
        }

        StringBuilder sb = new StringBuilder();

        for (BillType bt : billTypes) {
            if (bt != null) {
                if (sb.length() > 0) {
                    sb.append(", ");
                }
                sb.append(getMovementBillTypeLabel(bt));
            }
        }

        return sb.toString();
    }

    public String getDateRangeAsString() {
        if (dateRange == null) {
            return "-";
        }

        switch (dateRange) {
            case "within3months":
                return "Within 3 Months";
            case "within6months":
                return "Within 6 Months";
            case "within12months":
                return "Within 12 Months";
            case "shortexpiry":
                return "Expired Items";
            default:
                return "-";
        }
    }

    public String getMovementDateRangeAsString() {
        if (movementDateRange == null) {
            return "-";
        }

        switch (movementDateRange) {
            case "within3months":
                return "Within 3 Months";
            case "within6months":
                return "Within 6 Months";
            case "within12months":
                return "Within 12 Months";
            default:
                return "-";
        }
    }

    public Date getCurrentDateTime() {
        return new Date();
    }

    public String getExpiryReportTypeAsString() {
        if (expiryReportType == null) {
            return "-";
        }

        switch (expiryReportType) {
            case EXPIRY_REPORT_TYPE_STOCK_LIST:
                return "Stock List";
            case EXPIRY_REPORT_TYPE_ITEM_LIST:
                return "Item List";
            case EXPIRY_REPORT_TYPE_DETAILED:
                return "Detailed Report";
            default:
                return "-";
        }
    }

    public Map<String, Object> getFiltersForGoodInTransitReport() {
        SimpleDateFormat sdf = new SimpleDateFormat(sessionController.getApplicationPreference().getLongDateTimeFormat());
        Map<String, Object> filters = new LinkedHashMap<>();

        filters.put("From Date", fromDate != null ? sdf.format(fromDate) : "None");
        filters.put("To Date", toDate != null ? sdf.format(toDate) : "None");
        filters.put("Issuing Institution", fromInstitution != null ? fromInstitution.getName() : "All");
        filters.put("Issuing Site", fromSite != null ? fromSite.getName() : "All");
        filters.put("Issuing Department", fromDepartment != null ? fromDepartment.getName() : "All");
        filters.put("Receiving Institution", toInstitution != null ? toInstitution.getName() : "All");
        filters.put("Receiving Site", toSite != null ? toSite.getName() : "All");
        filters.put("Receiving Department", toDepartment != null ? toDepartment.getName() : "All");
        filters.put("Item Category", category != null ? category.getName() : "All");
        filters.put("Dosage Form", dosageForm != null ? dosageForm.getName() : "All");
        filters.put("Item Name/Code", item != null ? item.getName() + " / " + item.getCode() : "All");
        filters.put("Department Type", getSelectedDepartmentTypesString() != null ? getSelectedDepartmentTypesString() : "All");

        String docStatus;
        if (reportType == null) {
            docStatus = "None";
        } else {
            switch (reportType) {
                case "any":
                    docStatus = "Any";
                    break;
                case "pending":
                    docStatus = "Pending";
                    break;
                case "accepted":
                    docStatus = "Accepted";
                    break;
                case "issueCancel":
                    docStatus = "Cancelled by Issuing";
                    break;
                default:
                    docStatus = "None"; // Use raw value if it doesn't match known types
            }
        }
        filters.put("Report Type", docStatus);
        filters.put("Transit Staff", (toStaff != null && toStaff.getPerson() != null) ? toStaff.getPerson().getName() : " ");

        return filters;
    }

    public Map<String, Object> getFiltersForStockLedgerReport() {
        SimpleDateFormat sdf = new SimpleDateFormat("dd MM yyyy hh:mm:ss a");
        Map<String, Object> filters = new LinkedHashMap<>();

        filters.put("From Date", fromDate != null ? sdf.format(fromDate) : "None");
        filters.put("To Date", toDate != null ? sdf.format(toDate) : "None");
        filters.put("Document Type", getDocumentTypeAsString());
        filters.put("Institution", institution != null ? institution.getName() : "All");
        filters.put("Site", site != null ? site.getName() : "All");
        filters.put("Department", department != null ? department.getName() : "All");
        filters.put("Category", category != null ? category.getName() : "All");
        filters.put("Dosage Form", dosageForm != null ? dosageForm.getName() : "All");
        filters.put("Item", selectedAmpDto != null ? selectedAmpDto.getName() : "All");
        filters.put("Report Type", "byItem".equals(stockLedgerReportType) ? "By Item" : "By Batch");
        filters.put("Department Type", getSelectedDepartmentTypesString());

        return filters;
    }

    public Map<String, Object> getFiltersForExpiryItemReport() {
        SimpleDateFormat sdf = new SimpleDateFormat(sessionController.getApplicationPreference().getLongDateTimeFormat());
        Map<String, Object> filters = new LinkedHashMap<>();

        filters.put("From Date", fromDate != null ? sdf.format(fromDate) : "None");
        filters.put("To Date", toDate != null ? sdf.format(toDate) : "None");
        filters.put("Date Range", getDateRangeAsString());
        filters.put("Institution", institution != null ? institution.getName() : "All");
        filters.put("Site", site != null ? site.getName() : "All");
        filters.put("Department", department != null ? department.getName() : "All");
        filters.put("Report Type", getExpiryReportTypeAsString());
        filters.put("Item Category", category != null ? category.getName() : "All");
        filters.put("Dosage Form", dosageForm != null ? dosageForm.getName() : "All");
        filters.put("Item", selectedAmpDto != null ? selectedAmpDto.getName() : "All");
        filters.put("Department Type", getSelectedDepartmentTypesString());

        return filters;
    }

    public Map<String, Object> getFiltersForSlowFastNonMovementReport() {
        SimpleDateFormat sdf = new SimpleDateFormat("dd MM yyyy hh:mm:ss a");
        Map<String, Object> filters = new LinkedHashMap<>();

        filters.put("From Date", fromDate != null ? sdf.format(fromDate) : "None");
        filters.put("To Date", toDate != null ? sdf.format(toDate) : "None");
        filters.put("Date Range", getDateRangeAsString());
        filters.put("Institution", institution != null ? institution.getName() : "All");
        filters.put("Site", site != null ? site.getName() : "All");
        filters.put("Department", department != null ? department.getName() : "All");
        filters.put("Item Category", category != null ? category.getName() : "All");
        filters.put("Dosage Form", dosageForm != null ? dosageForm.getName() : "All");
        filters.put("Department Type", getSelectedDepartmentTypesString());
        filters.put("Item", selectedAmpDto != null ? selectedAmpDto.getName() : "All");

        String repType;
        if (reportType == null) {
            repType = "None";
        } else {
            switch (reportType) {
                case "fmovement":
                    repType = "Fast Movement";
                    break;
                case "smovement":
                    repType = "Slow Movement";
                    break;
                case "nmovement":
                    repType = "Non Movement";
                    break;
                default:
                    repType = "None"; // Use raw value if it doesn't match known types
            }
        }
        filters.put("Report Type", repType);
        filters.put("Sort Type", "byvalue".equals(sortType) ? "By Cost Value" : ("byquantity".equals(sortType) ? "By Quantity" : " "));
        filters.put("Bill Types", getBillTypesForMovementReportAsString());

        return filters;
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGoodInTransitToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGoodInTransitToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportGoodInTransitReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportGoodInTransitReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportSlowFastMovementReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportSlowFastMovementReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportNonMovementReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportNonMovementReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportSlowFastMovementReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportSlowFastMovementReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportNonMovementReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportNonMovementReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportStockLedgerDtoToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportStockLedgerDtoToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportExpireItemStockListToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportExpireItemStockListToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportExpireItemStockListToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportExpireItemStockListToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportExpireItemItemListToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportExpireItemItemListToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportExpireItemItemListToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportExpireItemItemListToExcel — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:addCellToPdfTable)
    private void addCellToPdfTable(PdfPTable table, String content, Font font) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addCellToPdfTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void addCellToPdfTable(PdfPTable table, String content, Font font, BaseColor backgroundColor, int alignment) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addCellToPdfTable — see lower::lir's module docs");
    }

    public String getClosingStockReportFileName() {
        String filename = "";

        String dates = "";
        if ("Opening Stock".equals(type)) {
            dates = CommonFunctions.dateRangeForFileName(fromDate, null, sessionController.getApplicationPreference().getLongDateFormat(), true);
        } else {
            dates = CommonFunctions.dateRangeForFileName(toDate, null, sessionController.getApplicationPreference().getLongDateFormat(), true);
        }

        if (reportType != null && reportType.equals("batchWise")) {
            filename = "Batch_Wise_Stock_Report";
        } else if (reportType != null && reportType.equals("itemWise")) {
            filename = "Item_Wise_Stock_Report";
        } else {
            filename = "Stock_Report";
        }

        if (dates != null && !dates.isEmpty()) {
            filename += "_" + dates;
        }
        return filename;
    }

    public List<StockConsumptionItemDto> getStockConsumptionItemDtos() {
        return stockConsumptionItemDtos;
    }

    public void setStockConsumptionItemDtos(List<StockConsumptionItemDto> stockConsumptionItemDtos) {
        this.stockConsumptionItemDtos = stockConsumptionItemDtos;
    }

    public double getDtoStockConsumptionPurchaseTotal() {
        return dtoStockConsumptionPurchaseTotal;
    }

    public void setDtoStockConsumptionPurchaseTotal(double dtoStockConsumptionPurchaseTotal) {
        this.dtoStockConsumptionPurchaseTotal = dtoStockConsumptionPurchaseTotal;
    }

    public double getDtoStockConsumptionCostTotal() {
        return dtoStockConsumptionCostTotal;
    }

    public void setDtoStockConsumptionCostTotal(double dtoStockConsumptionCostTotal) {
        this.dtoStockConsumptionCostTotal = dtoStockConsumptionCostTotal;
    }

    public double getDtoStockConsumptionRetailTotal() {
        return dtoStockConsumptionRetailTotal;
    }

    public void setDtoStockConsumptionRetailTotal(double dtoStockConsumptionRetailTotal) {
        this.dtoStockConsumptionRetailTotal = dtoStockConsumptionRetailTotal;
    }

    public List<OpDrugReturnRowDto> getOpDrugReturnRowDtos() {
        return opDrugReturnRowDtos;
    }

    public void setOpDrugReturnRowDtos(List<OpDrugReturnRowDto> opDrugReturnRowDtos) {
        this.opDrugReturnRowDtos = opDrugReturnRowDtos;
    }

    public double getDtoOpDrugReturnPurchaseTotal() {
        return dtoOpDrugReturnPurchaseTotal;
    }

    public void setDtoOpDrugReturnPurchaseTotal(double dtoOpDrugReturnPurchaseTotal) {
        this.dtoOpDrugReturnPurchaseTotal = dtoOpDrugReturnPurchaseTotal;
    }

    public double getDtoOpDrugReturnCostTotal() {
        return dtoOpDrugReturnCostTotal;
    }

    public void setDtoOpDrugReturnCostTotal(double dtoOpDrugReturnCostTotal) {
        this.dtoOpDrugReturnCostTotal = dtoOpDrugReturnCostTotal;
    }

    public double getDtoOpDrugReturnRetailTotal() {
        return dtoOpDrugReturnRetailTotal;
    }

    public void setDtoOpDrugReturnRetailTotal(double dtoOpDrugReturnRetailTotal) {
        this.dtoOpDrugReturnRetailTotal = dtoOpDrugReturnRetailTotal;
    }

    public double getDtoOpDrugReturnTotal() {
        return dtoOpDrugReturnTotal;
    }

    public void setDtoOpDrugReturnTotal(double dtoOpDrugReturnTotal) {
        this.dtoOpDrugReturnTotal = dtoOpDrugReturnTotal;
    }

    public boolean isOpDrugReturnPrintAll() {
        return opDrugReturnPrintAll;
    }

    public void setOpDrugReturnPrintAll(boolean opDrugReturnPrintAll) {
        this.opDrugReturnPrintAll = opDrugReturnPrintAll;
    }

    public void enableOpDrugReturnPrintAll() {
        opDrugReturnPrintAll = true;
    }

    public void disableOpDrugReturnPrintAll() {
        opDrugReturnPrintAll = false;
    }

    public static class DirectPurchaseReportDto {

        public DirectPurchaseReportDto(Long billId, Date billDate, Date doe, String billNo, String itemName, double quantity, double freeQuantity, double purchaseRate, double purchaseValue, double saleRate, double saleValue) {
            this.billId = billId;
            this.billDate = billDate;
            this.doe = doe;
            this.billNo = billNo;
            this.itemName = itemName;
            this.quantity = quantity;
            this.freeQuantity = freeQuantity;
            this.purchaseRate = purchaseRate;
            this.purchaseValue = purchaseValue;
            this.saleRate = saleRate;
            this.saleValue = saleValue;
        }
        private Long billId;
        private Date billDate;
        private Date doe;
        private String billNo;
        private String itemName;
        private double quantity;
        private double freeQuantity;
        private double purchaseRate;
        private double purchaseValue;
        private double saleRate;
        private double saleValue;

        public double getFreeQuantity() {
            return freeQuantity;
        }

        public void setFreeQuantity(double freeQuantity) {
            this.freeQuantity = freeQuantity;
        }

        public Long getBillId() {
            return billId;
        }

        public void setBillId(Long billId) {
            this.billId = billId;
        }

        public Date getBillDate() {
            return billDate;
        }

        public void setBillDate(Date billDate) {
            this.billDate = billDate;
        }

        public Date getDoe() {
            return doe;
        }

        public void setDoe(Date doe) {
            this.doe = doe;
        }

        public String getBillNo() {
            return billNo;
        }

        public void setBillNo(String billNo) {
            this.billNo = billNo;
        }

        public String getItemName() {
            return itemName;
        }

        public void setItemName(String itemName) {
            this.itemName = itemName;
        }

        public double getPurchaseRate() {
            return purchaseRate;
        }

        public void setPurchaseRate(double purchaseRate) {
            this.purchaseRate = purchaseRate;
        }

        public double getPurchaseValue() {
            return purchaseValue;
        }

        public void setPurchaseValue(double purchaseValue) {
            this.purchaseValue = purchaseValue;
        }

        public double getSaleRate() {
            return saleRate;
        }

        public void setSaleRate(double saleRate) {
            this.saleRate = saleRate;
        }

        public double getSaleValue() {
            return saleValue;
        }

        public void setSaleValue(double saleValue) {
            this.saleValue = saleValue;
        }

        public double getQuantity() {
            return quantity;
        }

        public void setQuantity(double quantity) {
            this.quantity = quantity;
        }
    }
}
