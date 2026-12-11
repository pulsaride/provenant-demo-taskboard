package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.core.entity.Bill; import com.divudi.core.entity.BillComponent; import com.divudi.core.entity.BillEntry; import com.divudi.core.entity.BillFee; import com.divudi.core.entity.BillFinanceDetails; import com.divudi.core.entity.BillItem; import com.divudi.core.entity.BillNumber; import com.divudi.core.entity.BillSession; import com.divudi.core.entity.Category; import com.divudi.core.entity.Department; import com.divudi.core.entity.Institution; import com.divudi.core.entity.Item; import com.divudi.core.entity.PatientDeposit; import com.divudi.core.entity.PatientDepositHistory; import com.divudi.core.entity.Payment; import com.divudi.core.entity.ServiceSession;
import java.nio.file.*;
import java.time.*;
import java.util.*;

import com.divudi.adapters.out.legacy.bean.lab.InvestigationController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.BillListWithTotals;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.cashTransaction.CashBook;
import com.divudi.core.entity.cashTransaction.CashBookEntry;
import com.divudi.core.entity.cashTransaction.CashTransaction;
import com.divudi.core.entity.cashTransaction.CashTransactionHistory;
import com.divudi.core.entity.cashTransaction.Drawer;
import com.divudi.core.entity.cashTransaction.DrawerEntry;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.core.entity.lab.PatientReportItemValue;
import com.divudi.core.entity.lab.PatientSample;
import com.divudi.core.entity.lab.PatientSampleComponant;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.PharmaceuticalItem;
import com.divudi.core.entity.pharmacy.PharmaceuticalItemCategory;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.core.entity.pharmacy.StockHistory;
import com.divudi.core.entity.pharmacy.StockVarientBillItem;
import com.divudi.core.entity.pharmacy.UserStock;
import com.divudi.core.entity.pharmacy.UserStockContainer;
import com.divudi.adapters.out.legacy.core.facade.AbstractFacade;
import com.divudi.adapters.out.legacy.core.facade.BillComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillEntryFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.BillNumberFacade;
import com.divudi.adapters.out.legacy.core.facade.BillSessionFacade;
import com.divudi.adapters.out.legacy.core.facade.CashBookEntryFacade;
import com.divudi.adapters.out.legacy.core.facade.CashBookFacade;
import com.divudi.adapters.out.legacy.core.facade.CashTransactionFacade;
import com.divudi.adapters.out.legacy.core.facade.CashTransactionHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.DrawerEntryFacade;
import com.divudi.adapters.out.legacy.core.facade.DrawerFacade;
import com.divudi.adapters.out.legacy.core.facade.FamilyFacade;
import com.divudi.adapters.out.legacy.core.facade.FamilyMemberFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientDepositFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientDepositHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFlagFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationItemValueFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportItemValueFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientSampleComponantFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientSampleFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalItemCategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceSessionFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.core.facade.StockHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.StockVarientBillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.UserStockContainerFacade;
import com.divudi.adapters.out.legacy.core.facade.UserStockFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillEjb;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.DatabaseMigrationService;
import com.divudi.adapters.out.legacy.service.LogFileService;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyBfdBackfillService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.Entity;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.Serializable;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.reflections.Reflections;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: auditDatabaseFacade: target_not_managed)
// TODO(field: ejb_reference_not_carried: databaseMigrationFacade: target_not_managed)
// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named
@SessionScope
public class DataAdministrationController implements Serializable {

    public DataAdministrationController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    PatientInvestigationItemValueFacade patientInvestigationItemValueFacade;

    @Autowired
    @Lazy
    PatientReportItemValueFacade patientReportItemValueFacade;

    @Autowired
    @Lazy
    PatientReportFacade patientReportFacade;

    @Autowired
    @Lazy
    PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    BillComponentFacade billComponentFacade;

    @Autowired
    @Lazy
    BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    BillEntryFacade billEntryFacade;

    @Autowired
    @Lazy
    BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    BillFacade billFacade;

    @Autowired
    @Lazy
    PatientFacade patientFacade;

    @Autowired
    @Lazy
    FamilyMemberFacade familyMemberFacade;

    @Autowired
    @Lazy
    FamilyFacade familyFacade;

    @Autowired
    @Lazy
    PatientDepositFacade patientDepositFacade;

    @Autowired
    @Lazy
    PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    PatientDepositHistoryFacade patientDepositHistoryFacade;

    @Autowired
    @Lazy
    PatientFlagFacade patientFlagFacade;

    @Autowired
    @Lazy
    PatientItemFacade patientItemFacade;

    @Autowired
    @Lazy
    PatientRoomFacade patientRoomFacade;

    @Autowired
    @Lazy
    PatientSampleFacade patientSampleFacade;

    @Autowired
    @Lazy
    PatientSampleComponantFacade patientSampleComponantFacade;

    @Autowired
    @Lazy
    BillNumberFacade billNumberFacade;

    @Autowired
    @Lazy
    PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    PharmaceuticalItemCategoryFacade pharmaceuticalItemCategoryFacade;

    @Autowired
    @Lazy
    protected BillSessionFacade billSessionFacade;

    @Autowired
    @Lazy
    protected PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    protected CashBookFacade cashBookFacade;

    @Autowired
    @Lazy
    protected CashBookEntryFacade cashBookEntryFacade;

    @Autowired
    @Lazy
    protected CashTransactionFacade cashTransactionFacade;

    @Autowired
    @Lazy
    protected CashTransactionHistoryFacade cashTransactionHistoryFacade;

    @Autowired
    @Lazy
    protected DrawerFacade drawerFacade;

    @Autowired
    @Lazy
    protected DrawerEntryFacade drawerEntryFacade;

    @Inject
    SessionController sessionController;

    @Inject
    BillSearch billSearch;

    @Inject
    InstitutionController institutionController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    com.divudi.adapters.out.legacy.service.CacheAdminService cacheAdminService;

    @Inject
    com.divudi.adapters.out.legacy.service.pharmacy.PharmacyCostingService pharmacyCostingService;

    @Autowired
    @Lazy
    com.divudi.adapters.out.legacy.service.pharmacy.PharmacyBfdBackfillService pharmacyBfdBackfillService;

    @Autowired
    @Lazy
    ItemFacade itemFacade;

    @Autowired
    @Lazy
    CategoryFacade categoryFacade;

    @Autowired
    @Lazy
    ItemBatchFacade itemBatchFacade;

    @Autowired
    @Lazy
    StaffFacade staffFacade;

    @Autowired
    @Lazy
    PersonFacade personFacade;

    @Autowired
    @Lazy
    ServiceSessionFacade serviceSessionFacade;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    BillNumberGenerator billNumberGenerator;

    @Autowired
    @Lazy
    protected PharmaceuticalItemFacade pharmaceuticalItemFacade;

    @Autowired
    @Lazy
    protected StockFacade stockFacade;

    @Autowired
    @Lazy
    protected StockHistoryFacade stockHistoryFacade;

    @Autowired
    @Lazy
    protected StockVarientBillItemFacade stockVarientBillItemFacade;

    @Autowired
    @Lazy
    protected UserStockFacade userStockFacade;

    @Autowired
    @Lazy
    protected UserStockContainerFacade userStockContainerFacade;

    @Autowired
    @Lazy
    BillEjb billEjb;

    @Autowired
    @Lazy
    private LogFileService logService;

    @Autowired
    @Lazy
    private BillService billService;

    @Autowired
    @Lazy
    private DatabaseMigrationService databaseMigrationService;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.DatabaseMigrationVersionCheckService databaseMigrationVersionCheckService;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.BillFinanceDetailsFacade billFinanceDetailsFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.BillItemFinanceDetailsFacade billItemFinanceDetailsFacade;

    @Inject
    WebUserController webUserController;

    List<Bill> bills;

    List<Bill> selectedBills;

    List<Institution> institutions;

    List<Institution> selectedInstitutions;

    private List<Item> items;

    private List<Item> selectedItems;

    private List<Department> departments;

    private List<PatientInvestigation> patientInvestigations;

    List<PharmaceuticalItemCategory> pharmaceuticalItemCategorys;

    List<PharmaceuticalItemCategory> selectedPharmaceuticalItemCategorys;

    double val1;

    double val2;

    double val3;

    double val4;

    boolean bool1;

    boolean bool2;

    boolean bool3;

    boolean bool4;

    private boolean vatableItem = true;

    private boolean editableVatableItem = true;

    private boolean vatableStatus = false;

    private ReportKeyWord reportKeyWord;

    private String item;

    private Category itemCategory;

    private Double vatPrecentage = 0.0;

    private DepartmentType departmentType;

    private SearchKeyword searchKeyword;

    private int manageCheckEnteredDataIndex;

    private String errors;

    private String suggestedSql;

    private String allCreateStetements;

    private String createdSql;

    private String alterSql;

    private String executionFeedback;

    private boolean runOnMainDatabase = true;

    private boolean runOnAuditDatabase = true;

    private String mainDatabaseErrors;

    private String auditDatabaseErrors;

    private String mainDatabaseSuggestedSql;

    private String auditDatabaseSuggestedSql;

    private String mainDatabaseExecutionFeedback;

    private String auditDatabaseExecutionFeedback;

    private static final String WIKI_DDL_RAW_URL = "https://raw.githubusercontent.com/wiki/hmislk/hmis/files/createDDL.sql";

    private static final String CONFIG_KEY_DDL_VERSION = "DATABASE_DDL_VERSION";

    private String wikiDdlVersion;

    private String wikiFetchedDdl;

    private String wikiFetchedDdlInfo;

    private String selectedWikiTableName;

    Date fromDate;

    Date toDate;

    private String name;

    private String code;

    private int tabIndex;

    private int tabIndexMissingFields;

    private int progress;

    private String progressMessage;

    int processedRecords = 0;

    int totalRecords = 0;

    private List<Path> logs;

    private Path selected;

    private Path logDir;

    @Inject
    InvestigationController investigationController;

    @Inject
    BillController billController;

    private static final int BATCH_SIZE_FOR_FINANCE_CORRECTION = 100;

    private int staleEncounterDays = 60;
    // TODO(methods_dropped_legacy_signature: downloadFile)

    private Path findLogDir(String p) {
        return Paths.get(p.trim()).normalize();
    }

    private String getExceptionMessage(Throwable throwable) {
        if (throwable == null) {
            return "Unknown exception";
        }
        return throwable.getMessage() != null ? throwable.getMessage() : throwable.getClass().getName();
    }

    // TODO(body: retention_unresolved_type_name)
    public void refresh() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for refresh — see lower::lir's module docs");
    }

    // downloadFile() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private static LocalDate toLocalDate(Date d) {
        return d.toInstant().atZone(ZoneId.systemDefault()).toLocalDate();
    }

    public void convertNameToCode() {
        code = CommonFunctions.nameToCode(name);
    }

    // TODO(body: retention_calls_stubbed_member:findAll)
    public void addWholesalePrices() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addWholesalePrices — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void removeUnsedPharmaceuticalCategories() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeUnsedPharmaceuticalCategories — see lower::lir's module docs");
    }

    public void addInstitutionToInvestigationsWithoutInstitution() {
        List<Investigation> lst = investigationController.getItems();
        for (Investigation ix : lst) {
            if (ix.getInstitution() == null) {
                ix.setInstitution(ix.getDepartment().getInstitution());
                itemFacade.edit(ix);
            }
        }
    }

    public void assignPharmacyDepartmentTypeToPharmaceuticalItems() {
        billController.setOutput(""); // Reset output

        try {
            Map<String, Object> params = new HashMap<>();
            String jpql = "SELECT p FROM PharmaceuticalItem p WHERE p.departmentType IS NULL AND p.retired = false";
            List<PharmaceuticalItem> items = pharmaceuticalItemFacade.findByJpql(jpql, params);

            billController.setOutput("Found " + items.size() + " PharmaceuticalItem(s) without department type.\n");

            int updatedCount = 0;
            for (PharmaceuticalItem item : items) {
                item.setDepartmentType(DepartmentType.Pharmacy);
                pharmaceuticalItemFacade.edit(item);
                updatedCount++;
            }

            billController.setOutput(billController.getOutput() + "Successfully updated " + updatedCount + " PharmaceuticalItem(s) with Pharmacy department type.");
        } catch (Exception e) {
            billController.setOutput("Error updating PharmaceuticalItems: " + getExceptionMessage(e));
            e.printStackTrace();
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public void correctCancellationAndRefundPaymentValues() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctCancellationAndRefundPaymentValues — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void correctBillFinanceDetailsSigns() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctBillFinanceDetailsSigns — see lower::lir's module docs");
    }

    public void updateHistoricalStockData() {
        executionFeedback = "";
        StringBuilder output = new StringBuilder();

        try {
            // Build JPQL query with JOIN FETCH to prevent N+1 queries
            // Filter on createdAt (audit timestamp)
            // Pre-filter to only records with missing data
            Map<String, Object> params = new HashMap<>();
            params.put("ret", false);

            StringBuilder jpql = new StringBuilder(
                "SELECT sh FROM StockHistory sh JOIN FETCH sh.itemBatch ib WHERE sh.retired = :ret"
            );

            if (fromDate != null) {
                jpql.append(" AND sh.createdAt >= :fromDate");
                params.put("fromDate", fromDate);
            }
            if (toDate != null) {
                jpql.append(" AND sh.createdAt <= :toDate");
                params.put("toDate", toDate);
            }

            // Only fetch records where at least one target field needs updating
            jpql.append(" AND (sh.purchaseRate IS NULL OR sh.purchaseRate <= 0")
                .append(" OR sh.retailRate IS NULL OR sh.retailRate <= 0")
                .append(" OR sh.costRate IS NULL OR sh.costRate <= 0")
                .append(" OR sh.stockPurchaseValue IS NULL OR sh.stockPurchaseValue <= 0")
                .append(" OR sh.stockSaleValue IS NULL OR sh.stockSaleValue <= 0")
                .append(" OR sh.stockCostValue IS NULL OR sh.stockCostValue <= 0)");

            List<StockHistory> stockHistories = stockHistoryFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);

            if (stockHistories == null || stockHistories.isEmpty()) {
                executionFeedback = "No stock history records found for the selected date range.";
                return;
            }

            int recordsProcessed = 0;
            int recordsUpdated = 0;
            int recordsSkipped = 0;

            for (StockHistory sh : stockHistories) {
                if (sh == null) {
                    continue;
                }

                recordsProcessed++;

                // Get the referenced ItemBatch
                ItemBatch ib = sh.getItemBatch();
                if (ib == null) {
                    recordsSkipped++;
                    continue;
                }

                // Check if any fields need updating and apply changes
                boolean changed = markIfChanged(sh, ib);

                // Only persist if changes were made
                if (changed) {
                    stockHistoryFacade.edit(sh);
                    recordsUpdated++;
                }
            }

            output.append("Historical Stock Data Update Results:\n");
            output.append("Total records processed: ").append(recordsProcessed).append("\n");
            output.append("Records updated: ").append(recordsUpdated).append("\n");
            output.append("Records skipped (no ItemBatch): ").append(recordsSkipped).append("\n");

            if (fromDate != null || toDate != null) {
                output.append("\nDate range: ");
                if (fromDate != null) {
                    output.append("from ").append(fromDate);
                }
                if (fromDate != null && toDate != null) {
                    output.append(" to ");
                }
                if (toDate != null) {
                    if (fromDate == null) {
                        output.append("up to ");
                    }
                    output.append(toDate);
                }
            }

            executionFeedback = output.toString();

        } catch (Exception e) {
            executionFeedback = "Error updating historical stock data: " + getExceptionMessage(e);
            e.printStackTrace();
        }
    }

    private boolean shouldUpdate(Number existing, Number candidate) {
        if (existing == null) {
            return true;
        }
        double value = existing.doubleValue();
        return value <= 0.0;
    }

    private boolean markIfChanged(StockHistory sh, ItemBatch ib) {
        boolean changed = false;

        // Track if rates were updated (will trigger value recalculation)
        boolean ratesUpdated = false;

        // Update purchaseRate if missing
        if (shouldUpdate(sh.getPurchaseRate(), ib.getPurcahseRate())) {
            sh.setPurchaseRate(ib.getPurcahseRate());  // Note: typo in ItemBatch field name
            changed = true;
            ratesUpdated = true;
        }

        // Update retailRate if missing
        if (shouldUpdate(sh.getRetailRate(), ib.getRetailsaleRate())) {
            sh.setRetailRate(ib.getRetailsaleRate());
            changed = true;
            ratesUpdated = true;
        }

        // Update costRate if missing (handle null properly)
        if (shouldUpdate(sh.getCostRate(), null)) {
            Double costRate = ib.getCostRate();
            sh.setCostRate(costRate != null ? costRate : 0.0);
            changed = true;
            ratesUpdated = true;
        }

        // Recalculate stock values only if rates were updated or values are missing
        double stockQty = sh.getStockQty();

        if (ratesUpdated || shouldUpdate(sh.getStockPurchaseValue(), null)) {
            sh.setStockPurchaseValue(sh.getPurchaseRate() * stockQty);
            changed = true;
        }

        if (ratesUpdated || shouldUpdate(sh.getStockSaleValue(), null)) {
            sh.setStockSaleValue(sh.getRetailRate() * stockQty);
            changed = true;
        }

        if (ratesUpdated || shouldUpdate(sh.getStockCostValue(), null)) {
            sh.setStockCostValue(sh.getCostRate() * stockQty);
            changed = true;
        }

        return changed;
    }

    // TODO(body: retention_unresolved_type_name)
    public void addCompletedStateToBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addCompletedStateToBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void markStaleHandoverCreateBillsAsCompleted() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for markStaleHandoverCreateBillsAsCompleted — see lower::lir's module docs");
    }

    private boolean correctToNegative(BillFinanceDetails bfd) {
        boolean corrected = false;
        if ((bfd.getTotalPurchaseValue() != null) && (bfd.getTotalPurchaseValue().compareTo(BigDecimal.ZERO) > 0)) {
            bfd.setTotalPurchaseValue(bfd.getTotalPurchaseValue().abs().negate());
            corrected = true;
        }
        if ((bfd.getTotalCostValue() != null) && (bfd.getTotalCostValue().compareTo(BigDecimal.ZERO) > 0)) {
            bfd.setTotalCostValue(bfd.getTotalCostValue().abs().negate());
            corrected = true;
        }
        if ((bfd.getTotalRetailSaleValue() != null) && (bfd.getTotalRetailSaleValue().compareTo(BigDecimal.ZERO) > 0)) {
            bfd.setTotalRetailSaleValue(bfd.getTotalRetailSaleValue().abs().negate());
            corrected = true;
        }
        return corrected;
    }

    private boolean correctToPositive(BillFinanceDetails bfd) {
        boolean corrected = false;
        if ((bfd.getTotalPurchaseValue() != null) && (bfd.getTotalPurchaseValue().compareTo(BigDecimal.ZERO) < 0)) {
            bfd.setTotalPurchaseValue(bfd.getTotalPurchaseValue().abs());
            corrected = true;
        }
        if ((bfd.getTotalCostValue() != null) && (bfd.getTotalCostValue().compareTo(BigDecimal.ZERO) < 0)) {
            bfd.setTotalCostValue(bfd.getTotalCostValue().abs());
            corrected = true;
        }
        if ((bfd.getTotalRetailSaleValue() != null) && (bfd.getTotalRetailSaleValue().compareTo(BigDecimal.ZERO) < 0)) {
            bfd.setTotalRetailSaleValue(bfd.getTotalRetailSaleValue().abs());
            corrected = true;
        }
        return corrected;
    }

    // TODO(body: retention_unresolved_type_name)
    public void correctPharmacyDisbursementSigns() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctPharmacyDisbursementSigns — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:correctPharmacyDisbursementSignsNative)
    public void correctPharmacyDisbursementSignsNative() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctPharmacyDisbursementSignsNative — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:correctPharmacyDisbursementSignsNative)
    public void previewPharmacyDisbursementSignsCorrection() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for previewPharmacyDisbursementSignsCorrection — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void correctDirectIssueInwardMedicineCancellationStockValues() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctDirectIssueInwardMedicineCancellationStockValues — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void backfillBfdForPreToSettleAtCashierBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for backfillBfdForPreToSettleAtCashierBills — see lower::lir's module docs");
    }

    public void backfillBfdForStockAdjustmentBills() {
        runBfdBackfill(Arrays.asList(BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT.name()),
                "Stock Adjustment", true);
    }

    public void previewBackfillBfdForStockAdjustmentBills() {
        runBfdBackfill(Arrays.asList(BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT.name()),
                "Stock Adjustment", false);
    }

    public void backfillBfdForRetailRateAdjustmentBills() {
        runBfdBackfill(Arrays.asList(BillTypeAtomic.PHARMACY_RETAIL_RATE_ADJUSTMENT.name()),
                "Retail Rate Adjustment", true);
    }

    public void previewBackfillBfdForRetailRateAdjustmentBills() {
        runBfdBackfill(Arrays.asList(BillTypeAtomic.PHARMACY_RETAIL_RATE_ADJUSTMENT.name()),
                "Retail Rate Adjustment", false);
    }

    private void runBfdBackfill(List<String> billTypeAtomicNames, String label, boolean apply) {
        executionFeedback = "";
        StringBuilder out = new StringBuilder();

        if (fromDate == null || toDate == null) {
            executionFeedback = "Select both a From and a To date before running the backfill.";
            return;
        }

        try {
            WebUser user = sessionController.getLoggedUser();
            PharmacyBfdBackfillService.BackfillReport report =
                    pharmacyBfdBackfillService.backfillAdjustmentBfds(
                            billTypeAtomicNames,
                            null,
                            fromDate,
                            toDate,
                            apply,
                            label + " BFD backfill from the Admin Backfill page",
                            user == null ? "Unknown" : user.getName(),
                            user);

            out.append(apply ? "=== " : "=== DRY RUN - nothing was saved - ")
                    .append(label).append(" BFD Backfill ===\n");
            out.append("Candidates in range: ").append(report.getCandidatesFound()).append("\n");
            out.append(apply ? "Corrected:     " : "Would correct: ")
                    .append(apply ? report.getBackfilled() : report.getWouldUpdate()).append("\n");
            out.append("Skipped:       ").append(report.getSkipped()).append(" (nothing to correct)\n");
            out.append("Unresolved:    ").append(report.getUnresolved())
                    .append(" (stored values could not be interpreted - left untouched)\n");
            out.append("Errors:        ").append(report.getErrors()).append("\n");
            out.append("Net value ").append(apply ? "added to" : "that would be added to")
                    .append(" F15: ")
                    .append(report.getTotalNetChange().setScale(2, java.math.RoundingMode.HALF_UP))
                    .append("\n");

            appendBackfillDetail(out, report, apply);

        } catch (Exception e) {
            out.append("Error: ").append(getExceptionMessage(e));
            JsfUtil.addErrorMessage("Error during " + label + " BFD backfill: " + getExceptionMessage(e));
            e.printStackTrace();
        }

        executionFeedback = out.toString();
    }

    private void appendBackfillDetail(StringBuilder out, PharmacyBfdBackfillService.BackfillReport report, boolean apply) {
        List<PharmacyBfdBackfillService.BillBackfillResult> interesting = new ArrayList<>();
        for (PharmacyBfdBackfillService.BillBackfillResult r : report.getResults()) {
            boolean needsAttention = r.getStatus() == PharmacyBfdBackfillService.BackfillStatus.UNRESOLVED
                    || r.getStatus() == PharmacyBfdBackfillService.BackfillStatus.ERROR;
            if (needsAttention
                    || (!apply && r.getStatus() == PharmacyBfdBackfillService.BackfillStatus.WOULD_UPDATE)) {
                interesting.add(r);
            }
        }
        if (interesting.isEmpty()) {
            return;
        }

        SimpleDateFormat df = new SimpleDateFormat("yyyy-MM-dd HH:mm");
        out.append("\nBill No           | Date             | Status       | Reading  | Net value\n");
        out.append("------------------|------------------|--------------|----------|-------------\n");
        for (PharmacyBfdBackfillService.BillBackfillResult r : interesting) {
            out.append(padRight(r.getDeptId(), 17)).append(" | ")
                    .append(padRight(r.getBillDate() == null ? "" : df.format(r.getBillDate()), 16)).append(" | ")
                    .append(padRight(String.valueOf(r.getStatus()), 12)).append(" | ")
                    .append(padRight(r.getSemantics() == null ? "-" : r.getSemantics().name(), 8)).append(" | ")
                    .append(r.getComputedNetTotal() == null
                            ? "-"
                            : r.getComputedNetTotal().setScale(2, java.math.RoundingMode.HALF_UP).toPlainString())
                    .append("\n");
            if (r.getNote() != null
                    && r.getStatus() != PharmacyBfdBackfillService.BackfillStatus.WOULD_UPDATE) {
                out.append("    ").append(r.getNote()).append("\n");
            }
        }
    }

    private String padRight(String value, int width) {
        String v = (value == null) ? "" : value;
        if (v.length() >= width) {
            return v.substring(0, width);
        }
        StringBuilder sb = new StringBuilder(v);
        while (sb.length() < width) {
            sb.append(' ');
        }
        return sb.toString();
    }

    private boolean isFinanceValueNegative(BillTypeAtomic bta) {
        switch (bta) {
            case PHARMACY_ISSUE:
            case PHARMACY_DIRECT_ISSUE:
            case PHARMACY_DISPOSAL_ISSUE:
                return true; // Stock out flows negative for finance values
            case PHARMACY_ISSUE_CANCELLED:
            case PHARMACY_ISSUE_RETURN:
            case PHARMACY_DIRECT_ISSUE_CANCELLED:
            case PHARMACY_DISPOSAL_ISSUE_CANCELLED:
            case PHARMACY_DISPOSAL_ISSUE_RETURN:
            case PHARMACY_RECEIVE:
            case PHARMACY_RECEIVE_PRE:
                return false; // Positive
            case PHARMACY_RECEIVE_CANCELLED:
                return true; // Cancel receive => negative
            default:
                return false;
        }
    }

    private boolean isBillAndItemTotalsPositive(BillTypeAtomic bta) {
        switch (bta) {
            case PHARMACY_ISSUE:
            case PHARMACY_DIRECT_ISSUE:
            case PHARMACY_DISPOSAL_ISSUE:
                return true; // Positive totals on issues
            case PHARMACY_ISSUE_CANCELLED:
            case PHARMACY_ISSUE_RETURN:
            case PHARMACY_DIRECT_ISSUE_CANCELLED:
            case PHARMACY_DISPOSAL_ISSUE_CANCELLED:
            case PHARMACY_DISPOSAL_ISSUE_RETURN:
            case PHARMACY_RECEIVE:
            case PHARMACY_RECEIVE_PRE:
                return false; // Negative for returns/receives
            case PHARMACY_RECEIVE_CANCELLED:
                return true; // Positive on cancel receive
            default:
                return true;
        }
    }

    private BigDecimal applySign(BigDecimal v, boolean negative) {
        if (v == null) {
            return null;
        }
        BigDecimal abs = v.abs();
        return negative ? abs.negate() : abs;
    }

    private double applySign(double v, boolean negative) {
        double abs = Math.abs(v);
        return negative ? -abs : abs;
    }

    // TODO(body: retention_unresolved_type_name)
    public void migrateTransferBillItemFinanceDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for migrateTransferBillItemFinanceDetails — see lower::lir's module docs");
    }

    public String getPayaraLogLocation() {
        return configOptionApplicationController.getLongTextValueByKey("Location of the Payara Log", "/opt/payara/logs/app/");
    }

    public void retireAllPharmacyRelatedData() {
        progress = 0;
        progressMessage = "Starting retirement process for pharmacy-related data...";
        Date retiredAt = new Date();
        WebUser retirer = sessionController.getLoggedUser();
        String uuid = CommonFunctions.generateUuid();
        List<PharmaceuticalItem> pharmaceuticalItems = pharmaceuticalItemFacade.findAll();
        List<ItemBatch> itemBatches = itemBatchFacade.findAll();
        List<Stock> stocks = stockFacade.findAll();
        List<StockHistory> stockHistories = stockHistoryFacade.findAll();
        List<StockVarientBillItem> stockVarientBillItems = stockVarientBillItemFacade.findAll();
        List<UserStock> userStocks = userStockFacade.findAll();
        List<UserStockContainer> userStockContainers = userStockContainerFacade.findAll();
        totalRecords = (((((safeCount(pharmaceuticalItems) + safeCount(itemBatches)) + safeCount(stocks)) + safeCount(stockHistories)) + safeCount(stockVarientBillItems)) + safeCount(userStocks)) + safeCount(userStockContainers);
        if (totalRecords == 0) {
            progress = 100;
            progressMessage = "No pharmacy-related records to retire.";
            return;
        }
        processedRecords += retireEntities(pharmaceuticalItems, retiredAt, retirer, uuid, pharmaceuticalItemFacade);
        processedRecords += retireEntities(itemBatches, retiredAt, retirer, uuid, itemBatchFacade);
        processedRecords += retireEntities(stocks, retiredAt, retirer, uuid, stockFacade);
        processedRecords += retireEntities(stockHistories, retiredAt, retirer, uuid, stockHistoryFacade);
        processedRecords += retireEntities(stockVarientBillItems, retiredAt, retirer, uuid, stockVarientBillItemFacade);
        processedRecords += retireEntities(userStocks, retiredAt, retirer, uuid, userStockFacade);
        processedRecords += retireEntities(userStockContainers, retiredAt, retirer, uuid, userStockContainerFacade);
        progress = 100;
        progressMessage = "Retirement process for pharmacy-related data completed.";
    }

    public void retireAllBillRelatedData() {
        progress = 0;
        progressMessage = "Starting retirement process for bill-related data...";
        Date retiredAt = new Date();
        WebUser retirer = sessionController.getLoggedUser();
        String uuid = CommonFunctions.generateUuid();
        List<Bill> bills = billFacade.findAll();
        List<BillItem> billItems = billItemFacade.findAll();
        List<BillComponent> billComponents = billComponentFacade.findAll();
        List<BillSession> billSessions = billSessionFacade.findAll();
        List<BillFee> billFees = billFeeFacade.findAll();
        List<Payment> payments = paymentFacade.findAll();
        List<BillEntry> billEntries = billEntryFacade.findAll();
        List<BillNumber> billNumbers = billNumberFacade.findAll();
        List<CashBook> cashBooks = cashBookFacade.findAll();
        List<CashBookEntry> cashBookEntries = cashBookEntryFacade.findAll();
        List<CashTransaction> cashTransactions = cashTransactionFacade.findAll();
        List<CashTransactionHistory> cashTransactionHistories = cashTransactionHistoryFacade.findAll();
        List<Drawer> drawers = drawerFacade.findAll();
        List<DrawerEntry> drawerEntries = drawerEntryFacade.findAll();
        List<PatientDeposit> deposits = patientDepositFacade.findAll();
        List<PatientDepositHistory> depositHistories = patientDepositHistoryFacade.findAll();
        List<PharmaceuticalBillItem> pharmaceuticalBillItems = pharmaceuticalBillItemFacade.findAll();
        totalRecords = (((((((((((((((safeCount(bills) + safeCount(billItems)) + safeCount(billComponents)) + safeCount(billSessions)) + safeCount(billFees)) + safeCount(payments)) + safeCount(billEntries)) + safeCount(billNumbers)) + safeCount(cashBooks)) + safeCount(cashBookEntries)) + safeCount(cashTransactions)) + safeCount(cashTransactionHistories)) + safeCount(drawers)) + safeCount(drawerEntries)) + safeCount(deposits)) + safeCount(depositHistories)) + safeCount(pharmaceuticalBillItems);
        if (totalRecords == 0) {
            progress = 100;
            progressMessage = "No bill-related records to retire.";
            return;
        }
        processedRecords += retireEntities(bills, retiredAt, retirer, uuid, billFacade);
        processedRecords += retireEntities(billItems, retiredAt, retirer, uuid, billItemFacade);
        processedRecords += retireEntities(billComponents, retiredAt, retirer, uuid, billComponentFacade);
        processedRecords += retireEntities(billSessions, retiredAt, retirer, uuid, billSessionFacade);
        processedRecords += retireEntities(billFees, retiredAt, retirer, uuid, billFeeFacade);
        processedRecords += retireEntities(payments, retiredAt, retirer, uuid, paymentFacade);
        processedRecords += retireEntities(billEntries, retiredAt, retirer, uuid, billEntryFacade);
        processedRecords += retireEntities(billNumbers, retiredAt, retirer, uuid, billNumberFacade);
        processedRecords += retireEntities(cashBooks, retiredAt, retirer, uuid, cashBookFacade);
        processedRecords += retireEntities(cashBookEntries, retiredAt, retirer, uuid, cashBookEntryFacade);
        processedRecords += retireEntities(cashTransactions, retiredAt, retirer, uuid, cashTransactionFacade);
        processedRecords += retireEntities(cashTransactionHistories, retiredAt, retirer, uuid, cashTransactionHistoryFacade);
        processedRecords += retireEntities(drawers, retiredAt, retirer, uuid, drawerFacade);
        processedRecords += retireEntities(drawerEntries, retiredAt, retirer, uuid, drawerEntryFacade);
        processedRecords += retireEntities(deposits, retiredAt, retirer, uuid, patientDepositFacade);
        processedRecords += retireEntities(depositHistories, retiredAt, retirer, uuid, patientDepositHistoryFacade);
        processedRecords += retireEntities(pharmaceuticalBillItems, retiredAt, retirer, uuid, pharmaceuticalBillItemFacade);
        progress = 100;
        progressMessage = "Retirement process for bill-related data completed.";
    }

    // TODO(body: retention_unresolved_type_name)
    public void retireAllMembershipData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireAllMembershipData — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void retireAllPatientInvestigationRelatedData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireAllPatientInvestigationRelatedData — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private <T> int retireEntities(List<T> entities, Date retiredAt, WebUser retirer, String uuid, AbstractFacade<T> facade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireEntities — see lower::lir's module docs");
    }

    private int safeCount(List<?> list) {
        return (list == null) ? 0 : list.size();
    }

    private void updateProgress() {
        progress = (processedRecords * 100) / totalRecords;
    }

    // TODO(body: retention_unresolved_type_name)
    public void detectWholeSaleBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for detectWholeSaleBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:correctOpdBillingBugData)
    public void correctHistoricalOpdBillingFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctHistoricalOpdBillingFees — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:correctOpdBillingBugData)
    public void executeHistoricalOpdBillingFeesCorrection() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeHistoricalOpdBillingFeesCorrection — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:correctHistoricalBillFeeAggregation)
    public void correctCustomDateRangeBillingFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctCustomDateRangeBillingFees — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:correctHistoricalBillFeeAggregation)
    public void executeCustomDateRangeBillingFeesCorrection() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeCustomDateRangeBillingFeesCorrection — see lower::lir's module docs");
    }

    private String buildBillingFeeCorrectionErrorMessage(String exceptionMessage, String prefix, String schemaGuidance) {
        String errorMsg = prefix + exceptionMessage;
        if ((exceptionMessage.contains("doesn't exist") || exceptionMessage.contains("Table")) || exceptionMessage.contains("SQLSyntaxErrorException")) {
            errorMsg += schemaGuidance;
        }
        return errorMsg;
    }

    public String navigateToCheckMissingFields() {
        allCreateStetements = "";
        executionFeedback = "";
        errors = "";
        createdSql = "";
        suggestedSql = "";
        return "/dataAdmin/missing_database_fields?faces-redirect=true";
    }

    public String navigateToDownloadLogFiles() {
        return "/dataAdmin/download_log_files?faces-redirect=true";
    }

    public String navigateToNameToCode() {
        return "/dataAdmin/name_to_code?faces-redirect=true";
    }

    public String navigateToReportExecutionLogs() {
        return "/dataAdmin/report_execution_logs?faces-redirect=true";
    }

    public String navigateToListOpdBillsAndBillItemsFields() {
        return "/dataAdmin/opd_bills_and_bill_items?faces-redirect=true";
    }

    public String navigateToListMissingBillDeptNumber() {
        return "/dataAdmin/fill_missing_dept_bill_number?faces-redirect=true";
    }

    public void addMissingDeptBillNumber(Bill bill) {
        Bill originalBill = billFacade.find(bill.getId());
        if (originalBill.getDeptId().trim().length() != 0) {
            JsfUtil.addErrorMessage("Already Add Dept Bill Number");
            return;
        }
        String genarateeddeptID = bill.getInsId();
        originalBill.setDeptId(genarateeddeptID);
        billFacade.edit(originalBill);
        JsfUtil.addSuccessMessage("Added Dept Bill Number");
    }

    public boolean canAccessMigrationPage() {
        if (databaseMigrationService.isMigrationPending()) {
            return true;
        }
        return webUserController.hasPrivilege("Admin");
    }

    public boolean isMigrationPageAccessDenied() {
        return !canAccessMigrationPage();
    }

    public boolean isMigrationPending() {
        return databaseMigrationService.isMigrationPending();
    }

    public void markMigrationComplete() {
        String version = fetchWikiDdlVersion();
        if (version != null) {
            configOptionApplicationController.saveShortTextOption(CONFIG_KEY_DDL_VERSION, version);
            wikiDdlVersion = version;
        } else {
            configOptionApplicationController.saveShortTextOption(CONFIG_KEY_DDL_VERSION, "CONFIRMED");
            JsfUtil.addInfoMessage("Wiki unreachable. Schema confirmation saved locally — banner will not return after restart.");
        }
        databaseMigrationService.markMigrationComplete();
        JsfUtil.addSuccessMessage("Migration marked as complete. The migration page is now restricted to administrators.");
    }

    public void markMigrationNotNecessary() {
        String version = fetchWikiDdlVersion();
        if (version != null) {
            configOptionApplicationController.saveShortTextOption(CONFIG_KEY_DDL_VERSION, version);
            wikiDdlVersion = version;
        } else {
            configOptionApplicationController.saveShortTextOption(CONFIG_KEY_DDL_VERSION, "CONFIRMED");
            JsfUtil.addInfoMessage("Wiki unreachable. Schema confirmation saved locally — banner will not return after restart.");
        }
        databaseMigrationService.markMigrationNotNecessary();
        JsfUtil.addSuccessMessage("Migration marked as not necessary. The migration page is now restricted to administrators.");
    }

    // TODO(body: retention_calls_stubbed_member:checkMissingFieldsForDatabase)
    public void checkMissingFieldsForced() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkMissingFieldsForced — see lower::lir's module docs");
    }

    public String fetchWikiDdlVersion() {
        return databaseMigrationVersionCheckService.fetchWikiDdlVersion();
    }

    public void loadDdlFromWiki() {
        executionFeedback = "";
        mainDatabaseExecutionFeedback = "";
        auditDatabaseExecutionFeedback = "";
        wikiFetchedDdl = null;
        wikiFetchedDdlInfo = null;
        java.net.HttpURLConnection conn = null;
        try {
            java.net.URL url = new java.net.URL(WIKI_DDL_RAW_URL);
            conn = (java.net.HttpURLConnection) url.openConnection();
            conn.setRequestMethod("GET");
            conn.setConnectTimeout(10000);
            conn.setReadTimeout(60000);
            conn.setRequestProperty("User-Agent", "HMIS-Schema-Checker/1.0");
            int status = conn.getResponseCode();
            if (status != 200) {
                executionFeedback = "Could not download DDL from wiki (HTTP " + status + "). URL: " + WIKI_DDL_RAW_URL;
                JsfUtil.addErrorMessage(executionFeedback);
                return;
            }
            StringBuilder sb = new StringBuilder();
            try (java.io.BufferedReader reader = new java.io.BufferedReader(
                    new java.io.InputStreamReader(conn.getInputStream(), java.nio.charset.StandardCharsets.UTF_8))) {
                char[] buffer = new char[8192];
                int read;
                while ((read = reader.read(buffer)) != -1) {
                    sb.append(buffer, 0, read);
                }
            }
            String ddl = sb.toString();
            if (ddl.trim().isEmpty() || !ddl.toUpperCase().contains("CREATE TABLE")) {
                executionFeedback = "Downloaded file from wiki contains no CREATE TABLE statements — not applying.";
                JsfUtil.addErrorMessage(executionFeedback);
                return;
            }
            wikiFetchedDdl = ddl;
            int createCount = ddl.split("(?i)CREATE TABLE", -1).length - 1;
            wikiFetchedDdlInfo = "Loaded from wiki: " + ddl.length() + " characters, "
                    + createCount + " CREATE TABLE statements. Click 'Update Database' to apply.";
            executionFeedback = wikiFetchedDdlInfo;
            JsfUtil.addSuccessMessage(wikiFetchedDdlInfo);
        } catch (Exception e) {
            executionFeedback = "Failed to download DDL from wiki: " + getExceptionMessage(e)
                    + " — if this server has no internet access, download " + WIKI_DDL_RAW_URL
                    + " on another machine and apply it in smaller parts, or increase the server's max POST size.";
            JsfUtil.addErrorMessage(executionFeedback);
        } finally {
            if (conn != null) {
                conn.disconnect();
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:createTablesAndFieldsForAllCreateStatements)
    public void loadDdlFromWikiAndUpdateBothDatabases() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadDdlFromWikiAndUpdateBothDatabases — see lower::lir's module docs");
    }

    private String getEffectiveDdl() {
        if (allCreateStetements != null && !allCreateStetements.trim().isEmpty()) {
            return allCreateStetements;
        }
        return wikiFetchedDdl;
    }

    public String getWikiFetchedDdlInfo() {
        return wikiFetchedDdlInfo;
    }

    // TODO(body: retention_unresolved_type_name)
    public List<String> getWikiTableNames() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getWikiTableNames — see lower::lir's module docs");
    }

    public void loadCreateStatementForSelectedTable() {
        if (wikiFetchedDdl == null || wikiFetchedDdl.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Load the latest DDL from wiki first.");
            return;
        }
        if (selectedWikiTableName == null || selectedWikiTableName.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Select a table first.");
            return;
        }
        String[] rawParts = wikiFetchedDdl.split("(?i)CREATE TABLE");
        for (String part : rawParts) {
            part = part.trim();
            if (part.isEmpty()) {
                continue;
            }
            String createStatement = "CREATE TABLE " + part;
            String tableName = extractTableName(createStatement);
            if (selectedWikiTableName.equals(tableName)) {
                createdSql = createStatement;
                JsfUtil.addSuccessMessage("Loaded CREATE TABLE statement for '" + tableName + "'. Click 'Generate Alter Statements' to continue.");
                return;
            }
        }
        JsfUtil.addErrorMessage("Table '" + selectedWikiTableName + "' not found in the fetched DDL.");
    }

    // TODO(body: retention_calls_stubbed_member:checkMissingFieldsForDatabase)
    public void checkMissingFields() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkMissingFields — see lower::lir's module docs");
    }

    public void markSchemaAsCurrent() {
        if (wikiDdlVersion == null) {
            wikiDdlVersion = fetchWikiDdlVersion();
        }
        if (wikiDdlVersion == null) {
            JsfUtil.addErrorMessage("Could not reach wiki to determine current DDL version.");
            return;
        }
        configOptionApplicationController.saveShortTextOption(CONFIG_KEY_DDL_VERSION, wikiDdlVersion);
        databaseMigrationService.markMigrationComplete();
        JsfUtil.addSuccessMessage(("Schema version " + wikiDdlVersion) + " saved. Migration banner cleared.");
    }

    private void markSchemaAsCurrentSilently(boolean executionPerformed) {
        if (!executionPerformed) {
            return;
        }
        try {
            String version = fetchWikiDdlVersion();
            if (version != null) {
                configOptionApplicationController.saveShortTextOption(CONFIG_KEY_DDL_VERSION, version);
                databaseMigrationService.markMigrationComplete();
                wikiDdlVersion = version;
                JsfUtil.addSuccessMessage("Migration applied and schema marked up to date (version " + version + ").");
            }
        } catch (Exception e) {
            // Schema operations succeeded; version tracking is secondary — swallow silently
        }
    }

    public String getStoredDdlVersion() {
        try {
            return configOptionApplicationController.getShortTextValueByKey(CONFIG_KEY_DDL_VERSION);
        } catch (Exception e) {
            // Reading/creating this config option can fail on a database that is itself
            // mid-migration (e.g. config_option.id not yet AUTO_INCREMENT) — this page
            // exists to fix that exact situation, so it must not crash rendering because of it.
            return null;
        }
    }

    public String getWikiDdlVersion() {
        return wikiDdlVersion;
    }

    // TODO(body: retention_namespace_token)
    private void checkMissingFieldsForDatabase(AbstractFacade<?> facade, String databaseName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkMissingFieldsForDatabase — see lower::lir's module docs");
    }

    public List<Class<?>> findEntityClassNames() {
        List<Class<?>> lst = new ArrayList<>();
        Reflections reflections = new Reflections("com.divudi.core.entity");
        Set<Class<?>> annotated = reflections.getTypesAnnotatedWith(Entity.class);
        lst.addAll(annotated);
        return lst;
    }

    public void generateAlterStatementFromCreateTableStatement() {
        alterSql = generateAlterStatements(createdSql);
        suggestedSql = alterSql;
    }

    public String generateAlterStatements(String createTableSql) {
        StringBuilder result = new StringBuilder();
        result.append("SET foreign_key_checks = 0;\n\n");

        // Extract the table name
        String tableName = extractTableName(createTableSql);

        // Extract column definitions
        List<String> columnDefinitions = extractColumnDefinitions(createTableSql);

        // Generate ALTER TABLE statements for columns
        for (String columnDef : columnDefinitions) {
            String alterStatement = generateAlterColumnStatement(tableName, columnDef);
            if (alterStatement != null) {
                result.append(alterStatement).append("\n");
            }
        }

        // Extract constraint definitions
        List<String> constraintDefinitions = extractConstraintDefinitions(createTableSql);

        // Generate ALTER TABLE statements for constraints
        for (String constraintDef : constraintDefinitions) {
            String alterStatement = generateAlterConstraintStatement(tableName, constraintDef);
            if (alterStatement != null) {
                result.append(alterStatement).append("\n");
            }
        }

        result.append("\nSET foreign_key_checks = 1;\n");
        return result.toString();
    }

    private String extractTableName(String sql) {
        sql = sql.trim();
        String upperSql = sql.toUpperCase();
        int createIndex = upperSql.indexOf("CREATE TABLE");
        int startIndex = createIndex + "CREATE TABLE".length();
        // Skip any whitespace after 'CREATE TABLE'
        while (Character.isWhitespace(sql.charAt(startIndex))) {
            startIndex++;
        }
        int endIndex = sql.indexOf("(", startIndex);
        String tableName = sql.substring(startIndex, endIndex).trim();
        // Remove backticks or quotes if present
        tableName = tableName.replaceAll("[`\"']", "");
        return tableName;
    }

    private List<String> extractColumnDefinitions(String sql) {
        List<String> columns = new ArrayList<>();
        int start = sql.indexOf("(");
        int end = sql.lastIndexOf(")");
        String columnsSection = sql.substring(start + 1, end);

        StringBuilder current = new StringBuilder();
        int parens = 0;

        for (char c : columnsSection.toCharArray()) {
            if (c == '(') {
                parens++;
            } else if (c == ')') {
                parens--;
            }

            if (c == ',' && parens == 0) {
                String def = current.toString().trim();
                if (!isConstraintDefinition(def)) {
                    columns.add(def);
                }
                current.setLength(0);
            } else {
                current.append(c);
            }
        }

        if (current.length() > 0) {
            String def = current.toString().trim();
            if (!isConstraintDefinition(def)) {
                columns.add(def);
            }
        }

        return columns;
    }

    private boolean isConstraintDefinition(String def) {
        String upper = def.toUpperCase();
        return (((upper.startsWith("PRIMARY KEY") || upper.startsWith("FOREIGN KEY")) || upper.startsWith("CONSTRAINT")) || upper.startsWith("UNIQUE")) || upper.startsWith("CHECK");
    }

    private List<String> extractConstraintDefinitions(String sql) {
        List<String> constraints = new ArrayList<>();
        int start = sql.indexOf("(");
        int end = sql.lastIndexOf(")");
        String columnsSection = sql.substring(start + 1, end);

        String[] definitions = columnsSection.split(",");
        for (String def : definitions) {
            def = def.trim();
            if (def.toUpperCase().startsWith("PRIMARY KEY")
                    || def.toUpperCase().startsWith("FOREIGN KEY")
                    || def.toUpperCase().startsWith("CONSTRAINT")
                    || def.toUpperCase().startsWith("UNIQUE")
                    || def.toUpperCase().startsWith("CHECK")) {
                constraints.add(def);
            }
        }
        return constraints;
    }

    private String generateAlterColumnStatement(String tableName, String columnDef) {
        // Extract column name and definition
        int firstSpace = columnDef.indexOf(" ");
        if (firstSpace == -1) {
            return null;
        }
        String columnName = columnDef.substring(0, firstSpace).trim();
        String columnDefinition = columnDef.substring(firstSpace).trim();

        return String.format("ALTER TABLE %s ADD COLUMN %s %s;", tableName, columnName, columnDefinition);
    }

    private String generateAlterConstraintStatement(String tableName, String constraintDef) {
        return String.format("ALTER TABLE %s ADD %s;", tableName, constraintDef);
    }

    // TODO(body: retention_calls_stubbed_member:auditDatabaseFacade)
    public void createTablesAndFieldsForAllCreateStatements() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTablesAndFieldsForAllCreateStatements — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:executeDdlForDatabase)
    private void createTablesOnDatabase(AbstractFacade<?> facade, String databaseName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTablesOnDatabase — see lower::lir's module docs");
    }

    private boolean isValidSqlStatement(String sql) {
        sql = sql.trim().toLowerCase();
        // Only allow CREATE TABLE, ALTER TABLE statements, and setting foreign key checks
        return (sql.startsWith("create table")
                || sql.startsWith("alter table")
                || sql.startsWith("set foreign_key_checks"))
                && !sql.contains("drop")
                && !sql.contains("truncate")
                && !sql.contains("delete")
                && !sql.contains("update");
    }

    // TODO(body: retention_calls_stubbed_member:auditDatabaseFacade)
    public void runSqlToCreateFields() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for runSqlToCreateFields — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fixMissingFieldsForDatabase)
    public void fixMissingFields() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fixMissingFields — see lower::lir's module docs");
    }

    public void fixMissingAutoIncrement() {
        executionFeedback = "";
        mainDatabaseExecutionFeedback = "";
        auditDatabaseExecutionFeedback = "";
        if (runOnMainDatabase) {
            mainDatabaseExecutionFeedback = fixAutoIncrementForMainDatabase();
        }
        if (runOnAuditDatabase) {
            auditDatabaseExecutionFeedback = fixAutoIncrementForAuditDatabase();
        }
    }

    // TODO(body: retention_calls_stubbed_member:databaseMigrationFacade)
    private String fixAutoIncrementForMainDatabase() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fixAutoIncrementForMainDatabase — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:auditDatabaseFacade)
    private String fixAutoIncrementForAuditDatabase() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fixAutoIncrementForAuditDatabase — see lower::lir's module docs");
    }

    private String formatAutoIncrementResult(String databaseName, List<String> altered) {
        if (altered.isEmpty()) {
            return ("=== " + databaseName) + " ===\nNo tables needed fixing — AUTO_INCREMENT already present on every ID primary key.";
        }
        return (("=== " + databaseName) + " ===\nFixed AUTO_INCREMENT on: ") + String.join(", ", altered);
    }

    // TODO(body: retention_namespace_token)
    private void fixMissingFieldsForDatabase(AbstractFacade<?> facade, String databaseName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fixMissingFieldsForDatabase — see lower::lir's module docs");
    }

    private String findCreateStatementInDdl(String entityName) {
        String ddl = getEffectiveDdl();
        if (ddl == null || ddl.trim().isEmpty()) {
            return null;
        }
        String upperEntityName = entityName.toUpperCase();
        String[] rawParts = ddl.split("(?i)CREATE TABLE");
        for (String part : rawParts) {
            String trimmedPart = part.trim();
            if (trimmedPart.toUpperCase().startsWith(upperEntityName + " ")
                    || trimmedPart.toUpperCase().startsWith(upperEntityName + "(")) {
                return "CREATE TABLE " + trimmedPart;
            }
        }
        return null;
    }

    // TODO(body: body_reaches_dropped_member:auditDatabaseFacade)
    private void executeDdlForDatabase(String databaseName, String sql) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeDdlForDatabase — see lower::lir's module docs");
    }

    private void runSqlOnDatabase(AbstractFacade<?> facade, String sql, String databaseName) {
        // Adjust the split pattern based on your actual SQL string format
        // Assuming statements end with semicolons
        String[] sqlStatements = sql.split(";");
        StringBuilder executionResults = new StringBuilder();
        executionResults.append("=== ").append(databaseName).append(" ===<br/>");

        for (String sqlStatement : sqlStatements) {
            sqlStatement = sqlStatement.trim();
            if (sqlStatement.isEmpty()) {
                continue; // Skip empty statements
            }
            try {
                // Execute the SQL statement
                facade.executeNativeSql(sqlStatement);

                // Append success message
                executionResults.append("<br/>Successfully executed: ").append(sqlStatement);
            } catch (Exception e) {
                // Append error message with exception details
                executionResults.append("<br/>Failed to execute: ").append(sqlStatement);
                executionResults.append("<br/>Error: ").append(getExceptionMessage(e));
            }
        }

        String databaseResult = executionResults.toString();

        // Store results based on database type
        if (databaseName.equals("Main Database")) {
            mainDatabaseExecutionFeedback = databaseResult;
        } else {
            auditDatabaseExecutionFeedback = databaseResult;
        }

        // Update the combined execution feedback
        if (executionFeedback.isEmpty()) {
            executionFeedback = databaseResult;
        } else {
            executionFeedback += "<br/><br/>" + databaseResult;
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public void addBillFeesToProfessionalCancelBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addBillFeesToProfessionalCancelBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void makeAllAmpsWithNullDepartmentTypeToPharmacyType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for makeAllAmpsWithNullDepartmentTypeToPharmacyType — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void addOPDBillFeesToProfessionalCancelBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addOPDBillFeesToProfessionalCancelBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void updateAllServiseAndInvestigationAsVatable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateAllServiseAndInvestigationAsVatable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void saveBillFee(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillFee — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void restBillNumber() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for restBillNumber — see lower::lir's module docs");
    }

    public PharmaceuticalBillItemFacade getPharmaceuticalBillItemFacade() {
        return pharmaceuticalBillItemFacade;
    }

    public void setPharmaceuticalBillItemFacade(PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade) {
        this.pharmaceuticalBillItemFacade = pharmaceuticalBillItemFacade;
    }

    // TODO(body: retention_unresolved_type_name)
    public void makeRateFromPurchaseRateToSaleInTransferBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for makeRateFromPurchaseRateToSaleInTransferBills — see lower::lir's module docs");
    }

    public double fetchPharmacyuticalBillitem(BillItem bi) {
        String sql;
        Map m = new HashMap();
        sql = "Select ph.stock.itemBatch.retailsaleRate from PharmaceuticalBillItem ph where ph.billItem =:bi ";
        m.put("bi", bi);
        return getPharmaceuticalBillItemFacade().findDoubleByJpql(sql, m);
    }

    public void createInwardServiceBillWithPaymentmethord() {
        bills = new ArrayList<>();
        String sql;
        Map temMap = new HashMap();
        sql = ((("select b from Bill b where " + " b.billType = :billType ") + " and b.retired=false ") + " and b.paymentMethod is not null ") + " order by b.createdAt ";
        temMap.put("billType", BillType.InwardBill);
        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public void updateInwardServiceBillWithPaymentmethord() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateInwardServiceBillWithPaymentmethord — see lower::lir's module docs");
    }

    public void fillAgencies() {
        institutions = institutionController.getAgencies();
    }

    // TODO(body: retention_unresolved_type_name)
    public void changeCreditLimts() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeCreditLimts — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void removeAllBillsAndBillItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeAllBillsAndBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void updateStaffSelectedIntitutionZoneCode() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateStaffSelectedIntitutionZoneCode — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createInvestigationsAndServiceTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInvestigationsAndServiceTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void editVatableOfVatableItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for editVatableOfVatableItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void addVatableToVatableItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addVatableToVatableItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void removeVatableFromVatableItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeVatableFromVatableItems — see lower::lir's module docs");
    }

    public boolean errorCheck() {
        if (selectedItems.isEmpty()) {
            JsfUtil.addErrorMessage("Please Select the item");
            return true;
        }
        if (vatPrecentage == null) {
            JsfUtil.addErrorMessage("Pleace Check your VAT presentage Value");
            return true;
        }
        if (vatPrecentage <= 0.0) {
            JsfUtil.addErrorMessage("Pleace Check your VAT presentage Value");
            return true;
        }
        return false;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createAllSessionAsVatable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createAllSessionAsVatable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createAllSessionAsChannel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createAllSessionAsChannel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createAllSessionAsNotVatable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createAllSessionAsNotVatable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<ServiceSession> fetchAllSessions() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchAllSessions — see lower::lir's module docs");
    }

    public void fillDepartmentss() {
        String sql;
        Map m = new HashMap();
        sql = "select d from Department d " + " where d.retired=false ";
        if (departmentType != null) {
            sql += " and d.departmentType=:depT";
            m.put("depT", departmentType);
        }
        departments = getDepartmentFacade().findByJpql(sql, m);
    }

    // TODO(body: retention_unresolved_type_name)
    public void createAllBillTypesFirstAndLastBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createAllBillTypesFirstAndLastBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createDuplicateBillTableByBillType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDuplicateBillTableByBillType — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createBillTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createBillTable — see lower::lir's module docs");
    }

    private List<Object> fetchAllBilledBillTypes() {
        List<Object> objects = new ArrayList<>();
        String sql;
        sql = (" select distinct(b.billType) from BilledBill b where " + " b.retired=false ") + " and b.billType is not null ";
        objects = getBillFacade().findObjectByJpql(sql);
        return objects;
    }

    private Bill fetchBill(BillType bt, boolean frist) {
        Bill b = new BilledBill();
        String sql;
        Map m = new HashMap();
        sql = (" select b from Bill b where " + " b.retired=false ") + " and b.billType=:bt ";
        if (frist) {
            sql += " order by b.createdAt ";
        } else {
            sql += " order by b.createdAt desc";
        }
        m.put("bt", bt);
        b = getBillFacade().findFirstByJpql(sql, m);
        return b;
    }

    public void createCodeSelectedCategory() {
        Map m = new HashMap();
        String sql = "select c from Amp c " + " where c.retired=false";
        if (departmentType != null) {
            sql += " and c.departmentType=:dep ";
            m.put("dep", departmentType);
        }
        if (itemCategory != null) {
            sql += " and c.category=:cat ";
            m.put("cat", itemCategory);
        }
        sql += " order by c.name";
        items = itemFacade.findByJpql(sql, m);
    }

    // TODO(body: retention_unresolved_type_name)
    public void createremoveAllCodes() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createremoveAllCodes — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createCodeSelectedCategoryStores() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCodeSelectedCategoryStores — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createremoveAllCodesStores() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createremoveAllCodesStores — see lower::lir's module docs");
    }

    public void createPatientInvestigationsTable() {
        Map temMap = new HashMap();
//        if (getSearchKeyword().getBillNo() == null && getSearchKeyword().getBillNo().trim().equals("")) {
//            JsfUtil.addErrorMessage("Please Select A bill Number");
//            return ;
//        }

        String sql = "select pi from PatientInvestigation pi join pi.investigation  "
                + " i join pi.billItem.bill b join b.patient.person p where "
                + " b.createdAt between :fromDate and :toDate  ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((i.name) like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        sql += " order by pi.id desc  ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());

        patientInvestigations = getPatientInvestigationFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
    }

    public void deActiveSelectedPatientReport(PatientReport pr) {
        pr.setRetired(true);
        pr.setRetiredAt(new Date());
        pr.setRetireComments("Admin Report Deactivated");
        getPatientReportFacade().edit(pr);
        JsfUtil.addSuccessMessage("Deactivated");
    }

    public void activeSelectedPatientReport(PatientReport pr) {
        pr.setRetired(false);
        pr.setRetiredAt(null);
        pr.setRetireComments("Admin Report Activated");
        getPatientReportFacade().edit(pr);
        JsfUtil.addSuccessMessage("Activated");
    }

    public void itemChangeListener() {
        itemCategory = null;
    }

    // TODO(body: retention_unresolved_type_name)
    public Class[] getItemTypes() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getItemTypes — see lower::lir's module docs");
    }

    public void fillPharmacyCategory() {
        if (getReportKeyWord().getString().equals("0")) {
            pharmaceuticalItemCategorys = fetchPharmacyCategories(true);
        } else {
            pharmaceuticalItemCategorys = fetchPharmacyCategories(false);
        }
    }

    public void actveSelectedCategories() {
        if (selectedPharmaceuticalItemCategorys.isEmpty()) {
            JsfUtil.addErrorMessage("Please Select Category");
            return;
        }
        for (PharmaceuticalItemCategory c : selectedPharmaceuticalItemCategorys) {
            c.setRetired(false);
            c.setRetireComments("Category Bulk Activate");
            c.setRetiredAt(new Date());
            c.setRetirer(sessionController.getLoggedUser());
            getPharmaceuticalItemCategoryFacade().edit(c);
        }
        fillPharmacyCategory();
    }

    public void causeError() {
        throw new RuntimeException("This is a test exception to verify error handling.");
    }

    public void deActveSelectedCategories() {
        if (selectedPharmaceuticalItemCategorys.isEmpty()) {
            JsfUtil.addErrorMessage("Please Select Category");
            return;
        }
        for (PharmaceuticalItemCategory c : selectedPharmaceuticalItemCategorys) {
            c.setRetired(true);
            c.setRetireComments("Category Bulk De-Activate");
            c.setRetiredAt(new Date());
            c.setRetirer(sessionController.getLoggedUser());
            getPharmaceuticalItemCategoryFacade().edit(c);
        }
        fillPharmacyCategory();
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void downloadAsExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAsExcel — see lower::lir's module docs");
    }

    private List<PharmaceuticalItemCategory> fetchPharmacyCategories(boolean active) {
        String sql = " select c from PharmaceuticalItemCategory c where ";
        if (active) {
            sql += " c.retired=false ";
        } else {
            sql += " c.retired!=false ";
        }
        sql += " order by c.description, c.name ";
        return getPharmaceuticalItemCategoryFacade().findByJpql(sql);
    }

    public PatientReportItemValueFacade getPatientReportItemValueFacade() {
        return patientReportItemValueFacade;
    }

    public void setPatientReportItemValueFacade(PatientReportItemValueFacade patientReportItemValueFacade) {
        this.patientReportItemValueFacade = patientReportItemValueFacade;
    }

    public PatientInvestigationItemValueFacade getPatientInvestigationItemValueFacade() {
        return patientInvestigationItemValueFacade;
    }

    public void setPatientInvestigationItemValueFacade(PatientInvestigationItemValueFacade patientInvestigationItemValueFacade) {
        this.patientInvestigationItemValueFacade = patientInvestigationItemValueFacade;
    }

    public PatientReportFacade getPatientReportFacade() {
        return patientReportFacade;
    }

    public void setPatientReportFacade(PatientReportFacade patientReportFacade) {
        this.patientReportFacade = patientReportFacade;
    }

    public PatientInvestigationFacade getPatientInvestigationFacade() {
        return patientInvestigationFacade;
    }

    public void setPatientInvestigationFacade(PatientInvestigationFacade patientInvestigationFacade) {
        this.patientInvestigationFacade = patientInvestigationFacade;
    }

    public BillComponentFacade getBillComponentFacade() {
        return billComponentFacade;
    }

    public void setBillComponentFacade(BillComponentFacade billComponentFacade) {
        this.billComponentFacade = billComponentFacade;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public BillEntryFacade getBillEntryFacade() {
        return billEntryFacade;
    }

    public void setBillEntryFacade(BillEntryFacade billEntryFacade) {
        this.billEntryFacade = billEntryFacade;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public List<Bill> getSelectedBills() {
        return selectedBills;
    }

    public void setSelectedBills(List<Bill> selectedBills) {
        this.selectedBills = selectedBills;
    }

    public List<Institution> getInstitutions() {
        if (institutions == null) {
            institutions = new ArrayList<>();
        }
        return institutions;
    }

    public void setInstitutions(List<Institution> institutions) {
        this.institutions = institutions;
    }

    public List<Institution> getSelectedInstitutions() {
        if (selectedInstitutions == null) {
            selectedInstitutions = new ArrayList<>();
        }
        return selectedInstitutions;
    }

    public void setSelectedInstitutions(List<Institution> selectedInstitutions) {
        this.selectedInstitutions = selectedInstitutions;
    }

    public double getVal1() {
        return val1;
    }

    public void setVal1(double val1) {
        this.val1 = val1;
    }

    public double getVal2() {
        return val2;
    }

    public void setVal2(double val2) {
        this.val2 = val2;
    }

    public double getVal3() {
        return val3;
    }

    public void setVal3(double val3) {
        this.val3 = val3;
    }

    public double getVal4() {
        return val4;
    }

    public void setVal4(double val4) {
        this.val4 = val4;
    }

    public boolean isBool1() {
        return bool1;
    }

    public void setBool1(boolean bool1) {
        this.bool1 = bool1;
    }

    public boolean isBool2() {
        return bool2;
    }

    public void setBool2(boolean bool2) {
        this.bool2 = bool2;
    }

    public boolean isBool3() {
        return bool3;
    }

    public void setBool3(boolean bool3) {
        this.bool3 = bool3;
    }

    public boolean isBool4() {
        return bool4;
    }

    public void setBool4(boolean bool4) {
        this.bool4 = bool4;
    }

    public ReportKeyWord getReportKeyWord() {
        if (reportKeyWord == null) {
            reportKeyWord = new ReportKeyWord();
        }
        return reportKeyWord;
    }

    public void setReportKeyWord(ReportKeyWord reportKeyWord) {
        this.reportKeyWord = reportKeyWord;
    }

    public StaffFacade getStaffFacade() {
        return staffFacade;
    }

    public void setStaffFacade(StaffFacade staffFacade) {
        this.staffFacade = staffFacade;
    }

    public PersonFacade getPersonFacade() {
        return personFacade;
    }

    public void setPersonFacade(PersonFacade personFacade) {
        this.personFacade = personFacade;
    }

    public Category getItemCategory() {
        return itemCategory;
    }

    public void setItemCategory(Category itemCategory) {
        this.itemCategory = itemCategory;
    }

    public String getItem() {
        return item;
    }

    public void setItem(String item) {
        this.item = item;
    }

    public List<Item> getItems() {
        return items;
    }

    public void setItems(List<Item> items) {
        this.items = items;
    }

    public boolean isVatableItem() {
        return vatableItem;
    }

    public void setVatableItem(boolean vatableItem) {
        this.vatableItem = vatableItem;
    }

    public List<Item> getSelectedItems() {
        return selectedItems;
    }

    public void setSelectedItems(List<Item> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public boolean isEditableVatableItem() {
        return editableVatableItem;
    }

    public void setEditableVatableItem(boolean editableVatableItem) {
        this.editableVatableItem = editableVatableItem;
    }

    public Double getVatPrecentage() {
        return vatPrecentage;
    }

    public void setVatPrecentage(Double vatPrecentage) {
        this.vatPrecentage = vatPrecentage;
    }

    public boolean isVatableStatus() {
        return vatableStatus;
    }

    public void setVatableStatus(boolean vatableStatus) {
        this.vatableStatus = vatableStatus;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public List<Department> getDepartments() {
        if (departments == null) {
            departments = new ArrayList<>();
        }
        return departments;
    }

    public void setDepartments(List<Department> departments) {
        this.departments = departments;
    }

    public DepartmentType getDepartmentType() {
        return departmentType;
    }

    public void setDepartmentType(DepartmentType departmentType) {
        this.departmentType = departmentType;
    }

    public List<DepartmentType> completeDepartmentType(String qry) {
        List<DepartmentType> filteredTypes = new ArrayList<>();
        if (qry == null || qry.trim().isEmpty()) {
            return Arrays.asList(DepartmentType.values());
        }

        String query = qry.toLowerCase().trim();
        for (DepartmentType type : DepartmentType.values()) {
            String label = type.getLabel();
            boolean labelMatches = label != null && label.toLowerCase().contains(query);
            boolean nameMatches = type.name().toLowerCase().contains(query);
            if (labelMatches || nameMatches) {
                filteredTypes.add(type);
            }
        }
        return filteredTypes;
    }

    public List<DepartmentType> getDepartmentTypeList() {
        return Arrays.asList(DepartmentType.values());
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfMonth(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfMonth(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public SearchKeyword getSearchKeyword() {
        if (searchKeyword == null) {
            searchKeyword = new SearchKeyword();
        }
        return searchKeyword;
    }

    public void setSearchKeyword(SearchKeyword searchKeyword) {
        this.searchKeyword = searchKeyword;
    }

    public List<PatientInvestigation> getPatientInvestigations() {
        return patientInvestigations;
    }

    public void setPatientInvestigations(List<PatientInvestigation> patientInvestigations) {
        this.patientInvestigations = patientInvestigations;
    }

    public PharmaceuticalItemCategoryFacade getPharmaceuticalItemCategoryFacade() {
        return pharmaceuticalItemCategoryFacade;
    }

    public void setPharmaceuticalItemCategoryFacade(PharmaceuticalItemCategoryFacade pharmaceuticalItemCategoryFacade) {
        this.pharmaceuticalItemCategoryFacade = pharmaceuticalItemCategoryFacade;
    }

    public List<PharmaceuticalItemCategory> getPharmaceuticalItemCategorys() {
        if (pharmaceuticalItemCategorys == null) {
            pharmaceuticalItemCategorys = new ArrayList<>();
        }
        return pharmaceuticalItemCategorys;
    }

    public void setPharmaceuticalItemCategorys(List<PharmaceuticalItemCategory> pharmaceuticalItemCategorys) {
        this.pharmaceuticalItemCategorys = pharmaceuticalItemCategorys;
    }

    public List<PharmaceuticalItemCategory> getSelectedPharmaceuticalItemCategorys() {
        if (selectedPharmaceuticalItemCategorys == null) {
            selectedPharmaceuticalItemCategorys = new ArrayList<>();
        }
        return selectedPharmaceuticalItemCategorys;
    }

    public void setSelectedPharmaceuticalItemCategorys(List<PharmaceuticalItemCategory> selectedPharmaceuticalItemCategorys) {
        this.selectedPharmaceuticalItemCategorys = selectedPharmaceuticalItemCategorys;
    }

    public int getManageCheckEnteredDataIndex() {
        return manageCheckEnteredDataIndex;
    }

    public void setManageCheckEnteredDataIndex(int manageCheckEnteredDataIndex) {
        this.manageCheckEnteredDataIndex = manageCheckEnteredDataIndex;
    }

    public String navigateToAdminDataAdministration() {
        return "/dataAdmin/admin_data_administration?faces-redirect=true";
    }

    public void clearAllJpaCaches() {
        try {
            if (cacheAdminService != null) {
                cacheAdminService.clearAll();
            }
            JsfUtil.addSuccessMessage("Cleared JPA shared caches.");
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Failed to clear caches: " + getExceptionMessage(e));
        }
    }

    public String getErrors() {
        return errors;
    }

    public void setErrors(String errors) {
        this.errors = errors;
    }

    public String getSuggestedSql() {
        return suggestedSql;
    }

    public void setSuggestedSql(String suggestedSql) {
        this.suggestedSql = suggestedSql;
    }

    public String getExecutionFeedback() {
        return executionFeedback;
    }

    public void setExecutionFeedback(String executionFeedback) {
        this.executionFeedback = executionFeedback;
    }

    public boolean isRunOnMainDatabase() {
        return runOnMainDatabase;
    }

    public void setRunOnMainDatabase(boolean runOnMainDatabase) {
        this.runOnMainDatabase = runOnMainDatabase;
    }

    public boolean isRunOnAuditDatabase() {
        return runOnAuditDatabase;
    }

    public void setRunOnAuditDatabase(boolean runOnAuditDatabase) {
        this.runOnAuditDatabase = runOnAuditDatabase;
    }

    public String getMainDatabaseErrors() {
        return mainDatabaseErrors;
    }

    public void setMainDatabaseErrors(String mainDatabaseErrors) {
        this.mainDatabaseErrors = mainDatabaseErrors;
    }

    public String getAuditDatabaseErrors() {
        return auditDatabaseErrors;
    }

    public void setAuditDatabaseErrors(String auditDatabaseErrors) {
        this.auditDatabaseErrors = auditDatabaseErrors;
    }

    public String getMainDatabaseSuggestedSql() {
        return mainDatabaseSuggestedSql;
    }

    public void setMainDatabaseSuggestedSql(String mainDatabaseSuggestedSql) {
        this.mainDatabaseSuggestedSql = mainDatabaseSuggestedSql;
    }

    public String getAuditDatabaseSuggestedSql() {
        return auditDatabaseSuggestedSql;
    }

    public void setAuditDatabaseSuggestedSql(String auditDatabaseSuggestedSql) {
        this.auditDatabaseSuggestedSql = auditDatabaseSuggestedSql;
    }

    public String getMainDatabaseExecutionFeedback() {
        return mainDatabaseExecutionFeedback;
    }

    public void setMainDatabaseExecutionFeedback(String mainDatabaseExecutionFeedback) {
        this.mainDatabaseExecutionFeedback = mainDatabaseExecutionFeedback;
    }

    public String getAuditDatabaseExecutionFeedback() {
        return auditDatabaseExecutionFeedback;
    }

    public void setAuditDatabaseExecutionFeedback(String auditDatabaseExecutionFeedback) {
        this.auditDatabaseExecutionFeedback = auditDatabaseExecutionFeedback;
    }

    public String getCreatedSql() {
        return createdSql;
    }

    public void setCreatedSql(String createdSql) {
        this.createdSql = createdSql;
    }

    public String getSelectedWikiTableName() {
        return selectedWikiTableName;
    }

    public void setSelectedWikiTableName(String selectedWikiTableName) {
        this.selectedWikiTableName = selectedWikiTableName;
    }

    public String getAlterSql() {
        return alterSql;
    }

    public void setAlterSql(String alterSql) {
        this.alterSql = alterSql;
    }

    public int getTabIndex() {
        return tabIndex;
    }

    public void setTabIndex(int tabIndex) {
        this.tabIndex = tabIndex;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getProgress() {
        return progress;
    }

    public void setProgress(int progress) {
        this.progress = progress;
    }

    public String getProgressMessage() {
        return progressMessage;
    }

    public void setProgressMessage(String progressMessage) {
        this.progressMessage = progressMessage;
    }

    public String getAllCreateStetements() {
        return allCreateStetements;
    }

    public void setAllCreateStetements(String allCreateStetements) {
        this.allCreateStetements = allCreateStetements;
    }

    public int getTabIndexMissingFields() {
        return tabIndexMissingFields;
    }

    public void setTabIndexMissingFields(int tabIndexMissingFields) {
        this.tabIndexMissingFields = tabIndexMissingFields;
    }

    public List<Path> getLogs() {
        return logs;
    }

    public void setLogs(List<Path> logs) {
        this.logs = logs;
    }

    public Path getSelected() {
        return selected;
    }

    public void setSelected(Path selected) {
        this.selected = selected;
    }

    // TODO(body: retention_unresolved_type_name)
    public void correctInpatientDirectIssueBillFinanceDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctInpatientDirectIssueBillFinanceDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void correctOpdAndPharmacyRetailSaleBillFinanceDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctOpdAndPharmacyRetailSaleBillFinanceDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void correctReturnWithoutTracingBillFinanceDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for correctReturnWithoutTracingBillFinanceDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void createFinanceDetailsForHistoricalReturnBill(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createFinanceDetailsForHistoricalReturnBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void createHistoricalBillItemFinanceDetails(BillItem billItem) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createHistoricalBillItemFinanceDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateHistoricalLineTotal(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateHistoricalLineTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void createHistoricalBillFinanceDetails(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createHistoricalBillFinanceDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean hasValidReturnFinanceDetails(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for hasValidReturnFinanceDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getTableName)
    public void dischargeOldDuplicateEncounters() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for dischargeOldDuplicateEncounters — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getTableName)
    public void dischargeStaleEncounters() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for dischargeStaleEncounters — see lower::lir's module docs");
    }

    public int getStaleEncounterDays() {
        return staleEncounterDays;
    }

    public void setStaleEncounterDays(int staleEncounterDays) {
        this.staleEncounterDays = staleEncounterDays;
    }

    // TODO(body: retention_unresolved_type_name)
    public void migrateInwardCreditCompanyBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for migrateInwardCreditCompanyBills — see lower::lir's module docs");
    }

    public class EntityFieldError {

        public EntityFieldError(String entityName) {
            this.entityName = entityName;
        }
        private String entityName;
        private Set<String> missingFields = new HashSet<>();

        public void addMissingField(String fieldName) {
            missingFields.add(fieldName);
        }

        @Override
        public String toString() {
            return (("Entity: " + entityName) + ", Missing Fields: ") + String.join(", ", missingFields);
        }

        public String getEntityName() {
            return entityName;
        }

        public void setEntityName(String entityName) {
            this.entityName = entityName;
        }

        public Set<String> getMissingFields() {
            return missingFields;
        }

        public void setMissingFields(Set<String> missingFields) {
            this.missingFields = missingFields;
        }
    }
}
