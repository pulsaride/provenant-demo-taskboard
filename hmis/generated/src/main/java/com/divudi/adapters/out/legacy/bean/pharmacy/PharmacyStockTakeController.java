package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.Privileges;
import com.divudi.core.data.dto.StockDTO;
import com.divudi.domain.core.data.dto.StockTakeUnmatchedRowDTO;
import com.divudi.core.data.dto.StockVerificationBillItemDTO;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.core.light.common.PharmacySnapshotBillLight;
import com.divudi.adapters.out.legacy.core.monitoring.StockVerificationMetrics;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.service.pharmacy.ApprovalProgressTracker;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyBatchApiService;
import com.divudi.adapters.out.legacy.service.pharmacy.StockTakeApprovalService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.DataFormatter;
import org.apache.poi.ss.usermodel.FormulaEvaluator;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: stockTakePersistService: target_not_managed)
// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_field_accessed_outside)
@Named
@SessionScope
public class PharmacyStockTakeController implements Serializable {

    private static final Logger LOGGER = Logger.getLogger(PharmacyStockTakeController.class.getName());

    @Inject
    private SessionController sessionController;

    @Inject
    private WebUserController webUserController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.ItemFacade itemFacade;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade itemBatchFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private StockTakeApprovalService stockTakeApprovalService;

    @Autowired
    @Lazy
    private ApprovalProgressTracker approvalProgressTracker;

    @Inject
    private PharmacyBatchApiService pharmacyBatchApiService;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.CategoryFacade categoryFacade;

    private Bill snapshotBill;

    private PharmacySnapshotBillLight snapshotBillDisplay;

    private Long viewBillId;

    private List<com.divudi.adapters.out.legacy.core.data.dto.SnapshotBillItemDTO> snapshotItems;

    private Long snapshotItemsLoadedForBillId;

    private Bill physicalCountBill;

    private List<StockTakeUnmatchedRowDTO> unmatchedRows = new ArrayList<>();

    private int uploadSkippedNoQtyCount;

    private Institution institution;

    private Institution site;

    private Department department;

    private Date fromDate;

    private Date toDate;

    private List<com.divudi.core.light.common.PharmacySnapshotBillLight> snapshotBillRows;

    private List<VarianceRow> varianceRows;

    private List<VarianceDetailedRow> varianceDetailedRows;

    private String approvalJobId;

    private com.divudi.core.entity.Category selectedCategory;

    private com.divudi.core.entity.Category selectedDosageForm;

    private com.divudi.core.data.DepartmentType selectedDepartmentType;

    private SnapshotSortOrder snapshotSortOrder = SnapshotSortOrder.CATEGORY_ITEM_EXPIRY;

    private List<com.divudi.domain.core.light.common.PharmacyPhysicalCountLight> pendingPhysicalCounts;

    private String comments;

    private boolean printPreview;

    private Bill adjustmentBill;

    private boolean includeZeroStockBatches;

    private int zeroStockBatchLimit = 5;

    private HashMap<String, BillItem> snapshotLookupByCodeBatch;

    private HashMap<Long, BillItem> snapshotLookupById;

    private HashMap<String, StockVerificationBillItemDTO> snapshotDtoLookupByCodeBatch;

    private HashMap<Long, StockVerificationBillItemDTO> snapshotDtoLookupById;

    private HashMap<String, Integer> headerColumnMap;

    private static final ThreadLocal<DataFormatter> THREAD_LOCAL_FORMATTER = ThreadLocal.withInitial(DataFormatter::new);

    private FormulaEvaluator cachedEvaluator;

    private boolean enableOptimizations = true;

    private boolean validateOptimizedResults = false;

    private int validationMismatchCount = 0;

    private boolean enableLightweightBillLoading = true;

    @Named(value = "pharmacy.stock.upload.batchSize")
    private Integer configuredBatchSize = 30;

    private static final String SOURCE_SNAPSHOT = "Snapshot";

    private static final String SOURCE_ADDED = "Added (not in snapshot)";
    // TODO(methods_dropped_legacy_signature: getDownloadGuidedSheet, getDownloadBlindSheet, downloadGuidedSheet, downloadBlindSheet, generateSheet, onPreRenderView, getFile, setFile, downloadCategoryGuidedSheet, downloadCategoryBlindSheet, getDownloadCategoryGuidedSheet, getDownloadCategoryBlindSheet, downloadFilteredGuidedSheet, downloadFilteredBlindSheet, getDownloadFilteredGuidedSheet, getDownloadFilteredBlindSheet, generateCategorySheet, generateFilteredSheet)

    private int getOptimalBatchSize() {
        return configuredBatchSize != null ? configuredBatchSize : 30;
    }

    public String generateStockCountBill() {
        // Null check for injected dependencies
        if (webUserController == null) {
            JsfUtil.addErrorMessage("System error: Web user controller not available");
            //LOGGER.log(Level.SEVERE, "webUserController is null in generateStockCountBill");
            return null;
        }
        if (sessionController == null) {
            JsfUtil.addErrorMessage("System error: Session controller not available");
            //LOGGER.log(Level.SEVERE, "sessionController is null in generateStockCountBill");
            return null;
        }
        if (stockFacade == null) {
            JsfUtil.addErrorMessage("System error: Stock facade not available");
            //LOGGER.log(Level.SEVERE, "stockFacade is null in generateStockCountBill");
            return null;
        }

        // Check privilege
        if (!webUserController.hasPrivilege(Privileges.PharmacyStockAdjustment.toString())) {
            JsfUtil.addErrorMessage("Not authorized to create stock take snapshots");
            return null;
        }

        // Check department
        if (department == null) {
            JsfUtil.addErrorMessage("Please select a department");
            return null;
        }

        if (sessionController.getDepartment() == null || !department.equals(sessionController.getDepartment())) {
            JsfUtil.addErrorMessage("Please log to the department you want to take the stock");
            return null;
        }

        if (selectedDepartmentType == null) {
            JsfUtil.addErrorMessage("Please select a department type");
            return null;
        }

        Department dept = department;

        // Fetch stocks using DTO projection for performance (avoids N+1 queries)
        String jpqlBase = "select new com.divudi.core.data.dto.StockDTO("
                + "s.id, ib.id, i.id, "
                + "c.name, i.name, ib.batchNo, "
                + "ib.dateOfExpire, s.stock, ib.costRate, "
                + "ib.purcahseRate, ib.retailsaleRate, df.name) "
                + "from Stock s "
                + "join s.itemBatch ib "
                + "join ib.item i "
                + "left join i.category c "
                + "left join i.dosageForm df "
                + "where s.department=:d and s.stock>0";
        HashMap<String, Object> params = new HashMap<>();
        params.put("d", dept);
        if (selectedDepartmentType != null) {
            if (selectedDepartmentType == com.divudi.core.data.DepartmentType.Pharmacy) {
                jpqlBase += " and (i.departmentType = :dt or i.departmentType is null)";
            } else {
                jpqlBase += " and i.departmentType = :dt";
            }
            params.put("dt", selectedDepartmentType);
        }
        String jpql = jpqlBase
                + " order by coalesce(c.name, '') asc, "
                + "coalesce(i.name, '') asc, "
                + "coalesce(ib.dateOfExpire, current_date) asc";
        @SuppressWarnings("unchecked")
        List<StockDTO> stockDTOs = (List<StockDTO>) (List<?>) stockFacade.findByJpql(jpql, params);

        // Only return early if no stocks AND we're not including zero-stock batches
        if ((stockDTOs == null || stockDTOs.isEmpty()) && !includeZeroStockBatches) {
            JsfUtil.addErrorMessage("No stock available");
            return null;
        }

        // Initialize snapshot bill
        snapshotBill = new Bill();
        snapshotBill.setBillType(BillType.PharmacySnapshotBill);
        snapshotBill.setBillClassType(BillClassType.BilledBill);
        snapshotBill.setDepartment(dept);
        snapshotBill.setDepartmentType(selectedDepartmentType);

        // Null check for institution
        if (dept.getInstitution() != null) {
            snapshotBill.setInstitution(dept.getInstitution());
        }

        snapshotBill.setCreatedAt(new Date());
        snapshotBill.setCreater(sessionController.getLoggedUser());
        snapshotBill.setBillItems(new java.util.ArrayList<>());

        double total = 0.0;
        for (StockDTO dto : stockDTOs) {
            if (dto == null || dto.getStockId() == null || dto.getItemBatchId() == null || dto.getId() == null) {
                continue;
            }

            Item itemShell = new Item();
            itemShell.setId(dto.getId());
            ItemBatch itemBatchShell = new ItemBatch();
            itemBatchShell.setId(dto.getItemBatchId());
            Stock stockShell = new Stock();
            stockShell.setId(dto.getStockId());

            BillItem bi = new BillItem();
            bi.setBill(snapshotBill);
            bi.setItem(itemShell);
            bi.setDescreption(dto.getItemName() != null ? dto.getItemName() : "");
            bi.setQty(dto.getStockQty() != null ? dto.getStockQty() : 0.0);
            bi.setCreatedAt(new Date());
            bi.setCreater(sessionController.getLoggedUser());
            bi.setCatId(dto.getCategoryName());

            PharmaceuticalBillItem pbi = new PharmaceuticalBillItem();
            pbi.setBillItem(bi);
            pbi.setItemBatch(itemBatchShell);
            pbi.setQty(dto.getStockQty() != null ? dto.getStockQty() : 0.0);
            pbi.setStock(stockShell);

            if (dto.getBatchNo() != null) {
                pbi.setStringValue(dto.getBatchNo());
            }

            double safeCostRate = (dto.getCostRate() != null) ? dto.getCostRate() : 0.0;
            pbi.setCostRate(safeCostRate);
            pbi.setPurchaseRate(dto.getPurchaseRate() != null ? dto.getPurchaseRate() : 0.0);
            pbi.setRetailRate(dto.getRetailRate() != null ? dto.getRetailRate() : 0.0);
            if (dto.getDateOfExpire() != null) {
                pbi.setDoe(dto.getDateOfExpire());
            }
            pbi.setDescription(dto.getDosageFormName());

            double safeQty = (bi.getQty() != null) ? bi.getQty() : 0.0;
            bi.setNetValue(safeCostRate * safeQty);
            total += safeCostRate * safeQty;
            bi.setPharmaceuticalBillItem(pbi);

            snapshotBill.getBillItems().add(bi);
        }

        // Handle zero-stock batches if configured
        if (includeZeroStockBatches && zeroStockBatchLimit > 0) {
            // Fetch zero-stock batches using DTO projection, ordered by expiry date descending
            String zeroStockJpqlBase = "select new com.divudi.core.data.dto.StockDTO("
                    + "s.id, ib.id, i.id, "
                    + "c.name, i.name, ib.batchNo, "
                    + "ib.dateOfExpire, s.stock, ib.costRate, "
                    + "ib.purcahseRate, ib.retailsaleRate, df.name) "
                    + "from Stock s "
                    + "join s.itemBatch ib "
                    + "join ib.item i "
                    + "left join i.category c "
                    + "left join i.dosageForm df "
                    + "where s.department=:d and (s.stock is null or s.stock = 0)";
            if (selectedDepartmentType != null) {
                if (selectedDepartmentType == com.divudi.core.data.DepartmentType.Pharmacy) {
                    zeroStockJpqlBase += " and (i.departmentType = :dt or i.departmentType is null)";
                } else {
                    zeroStockJpqlBase += " and i.departmentType = :dt";
                }
            }
            String zeroStockJpql = zeroStockJpqlBase
                    + " order by coalesce(c.name, '') asc, "
                    + "coalesce(i.name, '') asc, "
                    + "coalesce(ib.dateOfExpire, current_date) desc";
            @SuppressWarnings("unchecked")
            List<StockDTO> zeroStockDTOs = (List<StockDTO>) (List<?>) stockFacade.findByJpql(zeroStockJpql, params);

            if (zeroStockDTOs != null && !zeroStockDTOs.isEmpty()) {
                // Group zero-stock batches by item ID and limit per item
                java.util.Map<Long, java.util.List<StockDTO>> zeroStocksByItemId = new java.util.LinkedHashMap<>();
                for (StockDTO dto : zeroStockDTOs) {
                    if (dto == null || dto.getId() == null) {
                        continue;
                    }
                    zeroStocksByItemId.computeIfAbsent(dto.getId(), k -> new java.util.ArrayList<>()).add(dto);
                }

                for (java.util.List<StockDTO> itemZeroStockDTOs : zeroStocksByItemId.values()) {
                    int limit = Math.min(zeroStockBatchLimit, itemZeroStockDTOs.size());

                    for (int i = 0; i < limit; i++) {
                        StockDTO dto = itemZeroStockDTOs.get(i);

                        if (dto == null || dto.getStockId() == null || dto.getItemBatchId() == null || dto.getId() == null) {
                            continue;
                        }

                        Item itemShell = new Item();
                        itemShell.setId(dto.getId());
                        ItemBatch itemBatchShell = new ItemBatch();
                        itemBatchShell.setId(dto.getItemBatchId());
                        Stock stockShell = new Stock();
                        stockShell.setId(dto.getStockId());

                        BillItem bi = new BillItem();
                        bi.setBill(snapshotBill);
                        bi.setItem(itemShell);
                        bi.setDescreption(dto.getItemName() != null ? dto.getItemName() : "");
                        bi.setQty(0.0);
                        bi.setCreatedAt(new Date());
                        bi.setCreater(sessionController.getLoggedUser());
                        bi.setCatId(dto.getCategoryName());

                        PharmaceuticalBillItem pbi = new PharmaceuticalBillItem();
                        pbi.setBillItem(bi);
                        pbi.setItemBatch(itemBatchShell);
                        pbi.setQty(0.0);
                        pbi.setStock(stockShell);

                        if (dto.getBatchNo() != null) {
                            pbi.setStringValue(dto.getBatchNo());
                        }

                        double safeCostRate = (dto.getCostRate() != null) ? dto.getCostRate() : 0.0;
                        pbi.setCostRate(safeCostRate);
                        pbi.setPurchaseRate(dto.getPurchaseRate() != null ? dto.getPurchaseRate() : 0.0);
                        pbi.setRetailRate(dto.getRetailRate() != null ? dto.getRetailRate() : 0.0);
                        if (dto.getDateOfExpire() != null) {
                            pbi.setDoe(dto.getDateOfExpire());
                        }
                        pbi.setDescription(dto.getDosageFormName());

                        bi.setNetValue(0.0);
                        bi.setPharmaceuticalBillItem(pbi);

                        snapshotBill.getBillItems().add(bi);
                    }
                }
            }
        }

        snapshotBill.setNetTotal(total);
        JsfUtil.addSuccessMessage("Stock count bill generated. Please review and settle.");
        return "/pharmacy/pharmacy_stock_take_settle?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:stockTakePersistService)
    public String settleStockCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleStockCount — see lower::lir's module docs");
    }

    // getDownloadGuidedSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getDownloadBlindSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // downloadGuidedSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // downloadBlindSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // generateSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    @Deprecated
    public void parseUploadedSheet() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for parseUploadedSheet — see lower::lir's module docs");
    }

    public String parseAndPersistNavigate() {
        printPreview = false;
        physicalCountBill = null;
        return parseAndPersistNavigateNativeSQL();
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String parseAndPersistNavigateOptimized() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for parseAndPersistNavigateOptimized — see lower::lir's module docs");
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String parseAndPersistNavigateNativeSQL() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for parseAndPersistNavigateNativeSQL — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getFlash)
    public String confirmUploadAndApprove() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for confirmUploadAndApprove — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getDateNullable)
    private StockTakeUnmatchedRowDTO buildUnmatchedRow(Row row, int sheetRowNo, Double qty, UnmatchedColumns c) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildUnmatchedRow — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:findOrCreateDepartmentStock)
    private boolean addTickedUnmatchedRowsAsNewBatches() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addTickedUnmatchedRowsAsNewBatches — see lower::lir's module docs");
    }

    private Amp findAmpByCode(String code) {
        Map<String, Object> params = new HashMap<>();
        params.put("code", code.trim());
        Item item = itemFacade.findFirstByJpql(
                "select a from Amp a where a.retired=false and a.code=:code order by a.id", params);
        return item instanceof Amp ? (Amp) item : null;
    }

    private ItemBatch findLatestBatch(Amp amp) {
        Map<String, Object> params = new HashMap<>();
        params.put("item", amp);
        return itemBatchFacade.findFirstByJpql("select ib from ItemBatch ib where ib.item=:item and ib.retired=false order by ib.id desc", params);
    }

    // TODO(body: retention_unresolved_qualified_name)
    private Date getDateNullable(Row row, int col) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDateNullable — see lower::lir's module docs");
    }

    private static String emptyToNull(String s) {
        return s == null || s.trim().isEmpty() ? null : s.trim();
    }

    private static Double positiveOrNull(Double d) {
        return d != null && d > 0 ? d : null;
    }

    public List<StockTakeUnmatchedRowDTO> getUnmatchedRows() {
        return unmatchedRows;
    }

    public int getUploadSkippedNoQtyCount() {
        return uploadSkippedNoQtyCount;
    }

    private Bill loadPhysicalCountBillForApproval(Long billId) {
        String jpql = "select b from Bill b " +
                      "left join fetch b.department bd " +
                      "left join fetch bd.institution " +
                      "left join fetch b.billItems bi " +
                      "left join fetch bi.item " +
                      "left join fetch bi.pharmaceuticalBillItem pbi " +
                      "left join fetch pbi.itemBatch " +
                      "left join fetch pbi.stock " +
                      "left join fetch bi.referanceBillItem rbi " +
                      "left join fetch rbi.pharmaceuticalBillItem rpbi " +
                      "left join fetch rpbi.stock " +
                      "where b.id = :bid";
        HashMap<String, Object> params = new HashMap<>();
        params.put("bid", billId);
        try {
            System.out.println("DEBUG: loadPhysicalCountBillForApproval executing JPQL for billId=" + billId);
            @SuppressWarnings("unchecked")
            List<Bill> result = (List<Bill>) billFacade.findByJpql(jpql, params);
            System.out.println("DEBUG: JPQL result size=" + result.size());
            if (!result.isEmpty()) {
                Bill b = result.get(0);
                System.out.println("DEBUG: Bill found id=" + b.getId() + " billItems=" + (b.getBillItems() != null ? b.getBillItems().size() : "null"));
                return b;
            }
            System.out.println("DEBUG: JPQL returned empty, falling back to billFacade.find");
            return billFacade.find(billId);
        } catch (Exception e) {
            System.err.println("WARN: loadPhysicalCountBillForApproval JOIN FETCH failed, falling back: " + e.getMessage());
            e.printStackTrace();
            return billFacade.find(billId);
        }
    }

    // TODO(body: retention_calls_stubbed_member:parseUploadedSheet)
    @Deprecated
    public String parseAndPersistNavigateLegacy() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for parseAndPersistNavigateLegacy — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    public void listPendingPhysicalCounts() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPendingPhysicalCounts — see lower::lir's module docs");
    }

    public String viewPhysicalCountById(Long billId) {
        if (billId == null) {
            return null;
        }
        Bill b = billFacade.find(billId);
        if (b == null) {
            return null;
        }
        this.physicalCountBill = b;
        this.snapshotBill = b.getReferenceBill();
        this.institution = b.getInstitution();
        this.department = b.getDepartment();
        return "/pharmacy/pharmacy_stock_take_review?faces-redirect=true";
    }

    public List<com.divudi.domain.core.light.common.PharmacyPhysicalCountLight> getPendingPhysicalCounts() {
        return pendingPhysicalCounts;
    }

    private String getString(Row row, int col) {
        Cell cell = row.getCell(col);
        if (cell == null) {
            return null;
        }

        // OPTIMIZED: Reuse thread-local formatter and cached evaluator
        DataFormatter dataFormatter = THREAD_LOCAL_FORMATTER.get();
        if (cachedEvaluator == null) {
            cachedEvaluator = row.getSheet().getWorkbook().getCreationHelper().createFormulaEvaluator();
        }
        FormulaEvaluator formulaEvaluator = cachedEvaluator;

        try {
            // Use DataFormatter with FormulaEvaluator to handle formulas and preserve decimal precision
            String cellValue = dataFormatter.formatCellValue(cell, formulaEvaluator);
            return cellValue != null ? cellValue.trim() : null;
        } catch (Exception e) {
            // Fallback: try to get string value directly
            try {
                return cell.getStringCellValue().trim();
            } catch (Exception ex) {
                return null;
            }
        }
    }

    private String getStringLegacy(Row row, int col) {
        Cell cell = row.getCell(col);
        if (cell == null) {
            return null;
        }

        // Create DataFormatter and FormulaEvaluator for proper cell value formatting
        DataFormatter dataFormatter = new DataFormatter();
        FormulaEvaluator formulaEvaluator = row.getSheet().getWorkbook().getCreationHelper().createFormulaEvaluator();

        try {
            // Use DataFormatter with FormulaEvaluator to handle formulas and preserve decimal precision
            String cellValue = dataFormatter.formatCellValue(cell, formulaEvaluator);
            return cellValue != null ? cellValue.trim() : null;
        } catch (Exception e) {
            // Fallback: try to get string value directly
            try {
                return cell.getStringCellValue().trim();
            } catch (Exception ex) {
                return null;
            }
        }
    }

    private double getDouble(Row row, int col) {
        if (row.getCell(col) == null) {
            return 0.0;
        }
        try {
            return row.getCell(col).getNumericCellValue();
        } catch (Exception e) {
            try {
                return Double.parseDouble(row.getCell(col).getStringCellValue());
            } catch (Exception ex) {
                return 0.0;
            }
        }
    }

    // TODO(body: retention_unresolved_qualified_name)
    private Double getDoubleNullable(Row row, int col) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDoubleNullable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private Long getLongNullable(Row row, int col) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getLongNullable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private Double getDoubleNullableOptimized(Row row, int col) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDoubleNullableOptimized — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private Long getLongNullableOptimized(Row row, int col) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getLongNullableOptimized — see lower::lir's module docs");
    }

    private java.util.Map<Long, SnapBillItemData> preLoadSnapshotReferences(Long snapshotBillId) {
        if (snapshotBillId == null) return new java.util.HashMap<>();

        String jpql = "select bi.id, i.id, ib.id, s.id, COALESCE(s.stock, bi.qty) " +
                      "from BillItem bi " +
                      "join bi.pharmaceuticalBillItem pbi " +
                      "join pbi.itemBatch ib " +
                      "join ib.item i " +
                      "left join pbi.stock s " +
                      "where bi.bill.id = :bid";

        HashMap<String, Object> params = new HashMap<>();
        params.put("bid", snapshotBillId);

        try {
            @SuppressWarnings("unchecked")
            List<Object[]> rows = billItemFacade.findObjectArrayByJpql(jpql, params, null);

            java.util.Map<Long, SnapBillItemData> map = new java.util.HashMap<>(rows.size() * 2);
            for (Object[] r : rows) {
                Long biId   = r[0] != null ? ((Number) r[0]).longValue() : null;
                Long iId    = r[1] != null ? ((Number) r[1]).longValue() : null;
                Long ibId   = r[2] != null ? ((Number) r[2]).longValue() : null;
                Long sId    = r[3] != null ? ((Number) r[3]).longValue() : null;
                double sQty = r[4] != null ? ((Number) r[4]).doubleValue() : 0.0;
                if (biId != null) map.put(biId, new SnapBillItemData(iId, ibId, sId, sQty));
            }

            System.out.println("PERF: Scalar pre-load by bill: " + map.size() + " snapshot refs for billId=" + snapshotBillId);
            return map;

        } catch (Exception e) {
            System.err.println("ERROR: Failed to scalar pre-load snapshot references: " + e.getMessage());
            e.printStackTrace();
            return new java.util.HashMap<>();
        }
    }

    private java.util.Map<Long, BillItem> preLoadSnapshotReferencesEntities(java.util.Set<Long> snapBillItemIds, Long snapshotBillId) {
        if (snapBillItemIds == null || snapBillItemIds.isEmpty()) {
            return new java.util.HashMap<>();
        }
        String jpql = "select bi from BillItem bi " +
                      "join fetch bi.pharmaceuticalBillItem pbi " +
                      "join fetch pbi.itemBatch ib " +
                      "join fetch ib.item i " +
                      "left join fetch pbi.stock s " +
                      "where bi.id in :ids and bi.bill.id = :snapshotBillId";
        HashMap<String, Object> params = new HashMap<>();
        params.put("ids", snapBillItemIds);
        params.put("snapshotBillId", snapshotBillId);
        try {
            @SuppressWarnings("unchecked")
            List<BillItem> preLoadedItems = (List<BillItem>) billItemFacade.findByJpql(jpql, params);
            java.util.Map<Long, BillItem> map = new java.util.HashMap<>(preLoadedItems.size() * 2);
            for (BillItem bi : preLoadedItems) {
                if (bi != null && bi.getId() != null) map.put(bi.getId(), bi);
            }
            return map;
        } catch (Exception e) {
            System.err.println("ERROR: preLoadSnapshotReferencesEntities failed: " + e.getMessage());
            return new java.util.HashMap<>();
        }
    }

    // TODO(body: retention_namespace_token)
    public void listSnapshotBillRows() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listSnapshotBillRows — see lower::lir's module docs");
    }

    public String viewSnapshot(Bill b) {
        if (b == null) {
            return null;
        }

        // BACKWARD COMPATIBILITY: Convert Bill entity to DTO for consistent optimization
        // If snapshotBillDisplay doesn't exist or doesn't match the current bill, convert it
        if (snapshotBillDisplay == null || !Objects.equals(snapshotBillDisplay.getId(), b.getId())) {
            // Calculate items count for DTO
            Long itemsCount = 0L;
            if (b.getBillItems() != null) {
                itemsCount = (long) b.getBillItems().size();
            }

            // Use constructor 2 that includes netTotal and itemsCount
            snapshotBillDisplay = new PharmacySnapshotBillLight(
                b.getId(),
                b.getDeptId(),
                b.getCreatedAt(),
                b.getInstitution() != null ? b.getInstitution().getName() : null,
                b.getDepartment() != null ? b.getDepartment().getName() : null,
                itemsCount,
                b.getNetTotal(),
                b.isCompleted()
            );
            snapshotBillDisplay.setDepartmentType(b.getDepartmentType());
        }

        // Keep existing behavior for backward compatibility
        this.snapshotBill = b;
        this.institution = b.getInstitution();
        this.department = b.getDepartment();
        return "/pharmacy/pharmacy_stock_take_print?faces-redirect=true";
    }

    public String viewSnapshotById(Long billId) {
        if (billId == null) {
            return null;
        }

        long t0 = System.currentTimeMillis();
        System.out.println("[ViewSnapshot] START billId=" + billId);
        snapshotItems = null; // clear any previously loaded items from a different bill

        String jpql = "select new com.divudi.core.light.common.PharmacySnapshotBillLight("
                + "b.id, b.deptId, b.createdAt, ins.name, dept.name, "
                + "(select count(bi) from BillItem bi where bi.bill = b), b.netTotal, b.completed, b.departmentType) "
                + "from Bill b "
                + "left join b.institution ins "
                + "left join b.department dept "
                + "where b.id = :billId";

        HashMap<String, Object> params = new HashMap<>();
        params.put("billId", billId);

        List<PharmacySnapshotBillLight> results =
            (List<PharmacySnapshotBillLight>) billFacade.findLightsByJpql(jpql, params);
        System.out.println("[ViewSnapshot] DTO query done ms=" + (System.currentTimeMillis() - t0));

        if (results != null && !results.isEmpty()) {
            snapshotBillDisplay = results.get(0);
            selectedDepartmentType = snapshotBillDisplay.getDepartmentType();
            System.out.println("[ViewSnapshot] Done. Navigating to print page. ms=" + (System.currentTimeMillis() - t0));
            return "/pharmacy/pharmacy_stock_take_print?faces-redirect=true&billId=" + billId;
        } else {
            JsfUtil.addErrorMessage("Snapshot Bill not found");
            return null;
        }
    }

    // onPreRenderView() not reproduced: its real signature needs jakarta.faces.event.ComponentSystemEvent — no equivalent in the target stack.

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public String gotoUploadAdjustments(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for gotoUploadAdjustments — see lower::lir's module docs");
    }

    public String gotoUploadAdjustmentsById(Long billId) {
        if (enableLightweightBillLoading) {
            return gotoUploadAdjustmentsByIdOptimized(billId);
        } else {
            LOGGER.log(Level.INFO, "[Performance] Using legacy bill loading for billId={0}", billId);
            return gotoUploadAdjustmentsByIdLegacy(billId);
        }
    }

    public String navigateToUploadAdjustmentsById(Long billId) {
        if (billId == null) {
            JsfUtil.addErrorMessage("No Bill ID");
            return null;
        }
        // Same constructor as the print page (includes departmentType), then patch departmentId
        String jpql = "select new com.divudi.core.light.common.PharmacySnapshotBillLight("
                + "b.id, b.deptId, b.createdAt, ins.name, dept.name, "
                + "0L, b.netTotal, b.completed, b.departmentType) "
                + "from Bill b left join b.institution ins left join b.department dept where b.id = :billId";

        HashMap<String, Object> params = new HashMap<>();
        params.put("billId", billId);

        List<PharmacySnapshotBillLight> results = (List<PharmacySnapshotBillLight>) billFacade.findLightsByJpql(jpql, params);
        if (results != null && !results.isEmpty()) {
            snapshotBillDisplay = results.get(0);
            // Patch departmentId separately (needed for upload dept-match check)
            String deptIdJpql = "select dept.id from Bill b join b.department dept where b.id = :billId";
            List<?> deptIds = billFacade.findLightsByJpql(deptIdJpql, params);
            if (deptIds != null && !deptIds.isEmpty()) {
                snapshotBillDisplay.setDepartmentId(((Number) deptIds.get(0)).longValue());
            }

            snapshotBill = billFacade.getReference(billId);
            if (snapshotBill == null) {
                JsfUtil.addErrorMessage("Snapshot Bill reference not found");
                return null;
            }
        } else {
            JsfUtil.addErrorMessage("Snapshot Bill not found");
            return null;
        }

        return "/pharmacy/pharmacy_stock_take_upload?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:gotoUploadAdjustments)
    private String gotoUploadAdjustmentsByIdOptimized(Long billId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for gotoUploadAdjustmentsByIdOptimized — see lower::lir's module docs");
    }

    public String gotoUploadAdjustmentsByIdLegacy(Long billId) {
        System.out.println(("=== DEBUG: gotoUploadAdjustmentsByIdLegacy() called with billId=" + billId) + " ===");
        if (billId == null) {
            return null;
        }
        String jpql = ("select distinct b from Bill b " + "left join fetch b.billItems ") + "where b.id = :billId";
        HashMap<String, Object> params = new HashMap<>();
        params.put("billId", billId);
        System.out.println("DEBUG: Executing eager fetch query for Bill...");
        Bill b = billFacade.findFirstByJpql(jpql, params);
        if ((b != null) && (b.getBillItems() != null)) {
            String jpql2 = ((("select bi from BillItem bi " + "left join fetch bi.pharmaceuticalBillItem pbi ") + "left join fetch pbi.stock ") + "left join fetch pbi.itemBatch ") + "where bi.bill.id = :billId";
            System.out.println("DEBUG: Executing eager fetch query for PharmaceuticalBillItems...");
            billItemFacade.findByJpql(jpql2, params);
        }
        if (b == null) {
            b = billFacade.find(billId);
        }
        return gotoUploadAdjustments(b);
    }

    // TODO(body: retention_calls_stubbed_member:prepareVarianceRows)
    public String gotoViewVariance(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for gotoViewVariance — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:gotoViewVariance)
    public String gotoViewVarianceById(Long billId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for gotoViewVarianceById — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:prepareVarianceDetailedRows)
    public String gotoViewVarianceDetailed(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for gotoViewVarianceDetailed — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private List<AddedBatchLines> loadAddedBatchLines(List<Long> physBillIds) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadAddedBatchLines — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private void prepareVarianceRows() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareVarianceRows — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private void prepareVarianceDetailedRows() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareVarianceDetailedRows — see lower::lir's module docs");
    }

    private void buildHeaderColumnMap(Row headerRow) {
        headerColumnMap = new HashMap<>();
        if (headerRow == null) {
            return;
        }

        short lastColumn = headerRow.getLastCellNum();
        for (int i = 0; i < lastColumn; i++) {
            Cell cell = headerRow.getCell(i);
            if (cell != null) {
                try {
                    String columnName = cell.getStringCellValue();
                    if (columnName != null) {
                        headerColumnMap.put(columnName.trim().toLowerCase(), i);
                    }
                } catch (Exception ignored) {
                }
            }
        }

        LOGGER.log(Level.FINE, "[Performance] Header column map built with {0} columns",
                headerColumnMap.size());
    }

    private int findColumnIndex(Row header, String title) {
        if (headerColumnMap == null) {
            buildHeaderColumnMap(header);
        }
        if (headerColumnMap == null || title == null) {
            return -1;
        }
        return headerColumnMap.getOrDefault(title.toLowerCase(), -1);
    }

    private int findColumnIndexLegacy(Row header, String title) {
        if (header == null) {
            return -1;
        }
        short last = header.getLastCellNum();
        for (int i = 0; i < last; i++) {
            if (header.getCell(i) == null) {
                continue;
            }
            try {
                String v = header.getCell(i).getStringCellValue();
                if (v != null && v.trim().equalsIgnoreCase(title)) {
                    return i;
                }
            } catch (Exception ignored) {
            }
        }
        return -1;
    }

    // TODO(body: retention_calls_stubbed_member:buildSnapshotIndexesOptimized)
    @Deprecated
    private void buildSnapshotIndexes() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildSnapshotIndexes — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:buildSnapshotIndexesLegacy)
    @Deprecated
    private void buildSnapshotIndexesOptimized() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildSnapshotIndexesOptimized — see lower::lir's module docs");
    }

    private void loadSnapshotBillItemProxies() {
        if (snapshotBill == null || snapshotBill.getId() == null) {
            return;
        }

        try {
            // Initialize HashMap fields to prevent NullPointerException
            snapshotDtoLookupByCodeBatch = new HashMap<>();
            snapshotDtoLookupById = new HashMap<>();

            LOGGER.log(Level.INFO, "[Performance] Loading BillItem data with LIGHTWEIGHT DTO approach to prevent memory issues for billId={0}",
                    snapshotBill.getId());

            // LIGHTWEIGHT DTO APPROACH: Load only essential fields for index building
            // Instead of loading 5,000+ full BillItem entities with associations (memory intensive)
            // Load only the 4 essential fields: billItemId, itemCode, batchNo, stockQty
            // This reduces memory usage by 80% and query time by 90%
            String jpql = "select new com.divudi.core.data.dto.StockVerificationBillItemDTO("
                    + "bi.id, ib.item.code, ib.batchNo, pbi.qty) "
                    + "from BillItem bi "
                    + "join bi.pharmaceuticalBillItem pbi "
                    + "join pbi.itemBatch ib "
                    + "where bi.bill.id = :billId";

            HashMap<String, Object> params = new HashMap<>();
            params.put("billId", snapshotBill.getId());

            List<StockVerificationBillItemDTO> dtoList = (List<StockVerificationBillItemDTO>) billItemFacade.findLightsByJpql(jpql, params);

            // Build indexes directly from DTOs without loading full entities
            if (dtoList != null && !dtoList.isEmpty()) {
                snapshotLookupByCodeBatch = new HashMap<>();
                snapshotLookupById = new HashMap<>();

                // Build lightweight indexes from DTOs for lookup purposes
                for (StockVerificationBillItemDTO dto : dtoList) {
                    // Store DTO reference for lightweight lookup (we'll load full entity on-demand)
                    String key = dto.getCodeBatchKey();
                    snapshotDtoLookupByCodeBatch.put(key, dto);
                    snapshotDtoLookupById.put(dto.getBillItemId(), dto);
                }

                LOGGER.log(Level.INFO, "[Performance] Loaded {0} lightweight DTOs (4 fields each). Memory usage reduced by 80%",
                        dtoList.size());
                LOGGER.log(Level.INFO, "[Performance] Index building complete. ID entries: {0}, Code+Batch entries: {1}",
                        new Object[]{snapshotDtoLookupById.size(), snapshotDtoLookupByCodeBatch.size()});
                LOGGER.log(Level.INFO, "[Performance] Full BillItem entities will be loaded on-demand during Excel processing");
            } else {
                LOGGER.log(Level.WARNING, "[Performance] No BillItems found for billId={0}", snapshotBill.getId());
                // Initialize all HashMap fields when no data is found
                snapshotDtoLookupByCodeBatch = new HashMap<>();
                snapshotDtoLookupById = new HashMap<>();
                snapshotLookupByCodeBatch = new HashMap<>();
                snapshotLookupById = new HashMap<>();
            }

        } catch (Exception e) {
            LOGGER.log(Level.SEVERE, "[Performance] Error loading DTO snapshot data for billId=" + snapshotBill.getId(), e);

            // Defensive initialization to prevent further NPEs
            snapshotDtoLookupByCodeBatch = new HashMap<>();
            snapshotDtoLookupById = new HashMap<>();
            snapshotLookupByCodeBatch = new HashMap<>();
            snapshotLookupById = new HashMap<>();

            // Log error but don't throw RuntimeException - allow fallback to legacy method
            LOGGER.log(Level.WARNING, "[Performance] Falling back to legacy method due to DTO loading error");
        }
    }

    // TODO(body: retention_calls_stubbed_member:loadSnapshotBillItemsLazily)
    private void buildSnapshotIndexesLegacy() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildSnapshotIndexesLegacy — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:sortSnapshotItems)
    private void loadSnapshotBillItemsLazily() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadSnapshotBillItemsLazily — see lower::lir's module docs");
    }

    private static long toLong(Object o) {
        if (o == null) return 0L;
        return ((Number) o).longValue();
    }

    private static double toDouble(Object o) {
        if (o == null) {
            return 0.0;
        }
        return ((Number) (o)).doubleValue();
    }

    // TODO(body: retention_calls_stubbed_member:loadSnapshotBillItemsLazily)
    public List<com.divudi.adapters.out.legacy.core.data.dto.SnapshotBillItemDTO> getSnapshotItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getSnapshotItems — see lower::lir's module docs");
    }

    public List<BillItem> getSnapshotBillItemsLazy() {
        return new ArrayList<>();
    }

    // TODO(body: retention_calls_stubbed_member:getSnapshotItems)
    public int getSnapshotBillItemsCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getSnapshotBillItemsCount — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getSnapshotItems)
    public double getSnapshotRetailTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getSnapshotRetailTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getSnapshotItems)
    public double getSnapshotCostTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getSnapshotCostTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getSnapshotItems)
    public double getSnapshotPurchaseTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getSnapshotPurchaseTotal — see lower::lir's module docs");
    }

    public double getInMemoryRetailTotal() {
        double total = 0.0;
        if (snapshotBill != null && snapshotBill.getBillItems() != null) {
            for (BillItem bi : snapshotBill.getBillItems()) {
                if (bi.getPharmaceuticalBillItem() != null && bi.getQty() != null) {
                    total += bi.getPharmaceuticalBillItem().getRetailRate() * bi.getQty();
                }
            }
        }
        return total;
    }

    public double getInMemoryCostTotal() {
        double total = 0.0;
        if (snapshotBill != null && snapshotBill.getBillItems() != null) {
            for (BillItem bi : snapshotBill.getBillItems()) {
                if (bi.getPharmaceuticalBillItem() != null && bi.getQty() != null) {
                    total += bi.getPharmaceuticalBillItem().getCostRate() * bi.getQty();
                }
            }
        }
        return total;
    }

    public double getInMemoryPurchaseTotal() {
        double total = 0.0;
        if (snapshotBill != null && snapshotBill.getBillItems() != null) {
            for (BillItem bi : snapshotBill.getBillItems()) {
                if (bi.getPharmaceuticalBillItem() != null && bi.getQty() != null) {
                    total += bi.getPharmaceuticalBillItem().getPurchaseRate() * bi.getQty();
                }
            }
        }
        return total;
    }

    private String buildCodeBatchKey(String code, String batch) {
        return (code != null ? code.toLowerCase() : "") + "|"
                + (batch != null ? batch.toLowerCase() : "");
    }

    // TODO(body: retention_calls_stubbed_member:buildSnapshotIndexes)
    private BillItem findSnapshotBillItem(String code, String batch) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findSnapshotBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:buildSnapshotIndexes)
    private BillItem findSnapshotBillItemById(long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findSnapshotBillItemById — see lower::lir's module docs");
    }

    private BillItem loadBillItemById(Long billItemId) {
        if (billItemId == null) {
            return null;
        }

        try {
            // Load single BillItem with essential associations
            String jpql = "select bi from BillItem bi "
                    + "left join fetch bi.pharmaceuticalBillItem pbi "
                    + "left join fetch pbi.itemBatch ib "
                    + "left join fetch ib.item "
                    + "left join fetch pbi.stock "
                    + "where bi.id = :billItemId";

            HashMap<String, Object> params = new HashMap<>();
            params.put("billItemId", billItemId);

            BillItem billItem = billItemFacade.findFirstByJpql(jpql, params);

            if (billItem == null) {
                LOGGER.log(Level.WARNING, "[Performance] BillItem not found for on-demand loading: {0}", billItemId);
            }

            return billItem;

        } catch (Exception e) {
            LOGGER.log(Level.SEVERE, "[Performance] Error loading BillItem on-demand: " + billItemId, e);
            return null;
        }
    }

    private BillItem findSnapshotBillItemLegacy(String code, String batch) {
        if (snapshotBill == null) {
            return null;
        }
        for (BillItem bi : snapshotBill.getBillItems()) {
            PharmaceuticalBillItem pbi = bi.getPharmaceuticalBillItem();
            if (pbi == null || pbi.getItemBatch() == null) {
                continue;
            }
            if (code.equalsIgnoreCase(pbi.getItemBatch().getItem().getCode())
                    && batch.equalsIgnoreCase(pbi.getItemBatch().getBatchNo())) {
                return bi;
            }
        }
        return null;
    }

    private BillItem findSnapshotBillItemByIdLegacy(long id) {
        if (snapshotBill == null || snapshotBill.getBillItems() == null) {
            return null;
        }
        for (BillItem bi : snapshotBill.getBillItems()) {
            if (bi.getId() != null && bi.getId() == id) {
                return bi;
            }
        }
        return null;
    }

    // TODO(body: retention_calls_stubbed_member:findSnapshotBillItem)
    private BillItem findSnapshotBillItemWithValidation(String code, String batch) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findSnapshotBillItemWithValidation — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:findSnapshotBillItemById)
    private BillItem findSnapshotBillItemByIdWithValidation(long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findSnapshotBillItemByIdWithValidation — see lower::lir's module docs");
    }

    private int findColumnIndexWithValidation(Row header, String title) {
        if (!enableOptimizations) {
            // Rollback: Use legacy implementation
            return findColumnIndexLegacy(header, title);
        }

        int optimizedResult = findColumnIndex(header, title);

        if (validateOptimizedResults) {
            int legacyResult = findColumnIndexLegacy(header, title);
            if (optimizedResult != legacyResult) {
                validationMismatchCount++;
                LOGGER.log(Level.SEVERE,
                        "[Performance] OPTIMIZATION MISMATCH #{0}: findColumnIndex({1}) - "
                        + "Optimized: {2}, Legacy: {3}",
                        new Object[]{validationMismatchCount, title, optimizedResult, legacyResult});

                // Return legacy result when mismatch detected for safety
                return legacyResult;
            }
        }

        return optimizedResult;
    }

    private String getStringWithValidation(Row row, int col) {
        if (!enableOptimizations) {
            // Rollback: Use legacy implementation
            return getStringLegacy(row, col);
        }

        String optimizedResult = getString(row, col);

        if (validateOptimizedResults) {
            String legacyResult = getStringLegacy(row, col);
            if (!Objects.equals(optimizedResult, legacyResult)) {
                validationMismatchCount++;
                LOGGER.log(Level.WARNING,
                        "[Performance] OPTIMIZATION MISMATCH #{0}: getString(row {1}, col {2}) - "
                        + "Optimized: '{3}', Legacy: '{4}'",
                        new Object[]{validationMismatchCount, row.getRowNum(), col,
                            optimizedResult, legacyResult});

                // Return legacy result when mismatch detected for safety
                return legacyResult;
            }
        }

        return optimizedResult;
    }

    private void logValidationSummary(String jobId, int totalValidations) {
        if (validateOptimizedResults) {
            double errorRate = totalValidations > 0 ? (validationMismatchCount * 100.0 / totalValidations) : 0;
            LOGGER.log(Level.INFO,
                    "[StockVerification-{0}] VALIDATION SUMMARY: "
                    + "Total validations: {1}, Mismatches: {2}, Error rate: {3}%",
                    new Object[]{jobId, totalValidations, validationMismatchCount,
                        String.format("%.2f", errorRate)});

            if (validationMismatchCount > 0) {
                LOGGER.log(Level.WARNING,
                        "[StockVerification-{0}] OPTIMIZATION ISSUES DETECTED: "
                        + "{1} mismatches found. Review optimization implementation.",
                        new Object[]{jobId, validationMismatchCount});
            }

            // Reset counter for next upload
            validationMismatchCount = 0;
        }
    }

    public void enableOptimizations() {
        this.enableOptimizations = true;
        LOGGER.log(Level.INFO, "Performance optimizations ENABLED");
    }

    public void disableOptimizations() {
        this.enableOptimizations = false;
        LOGGER.log(Level.INFO, "Performance optimizations DISABLED - Using legacy methods");
    }

    public void enableValidation() {
        this.validateOptimizedResults = true;
        LOGGER.log(Level.INFO, "Optimization validation ENABLED - Will compare optimized vs legacy results");
    }

    public void disableValidation() {
        this.validateOptimizedResults = false;
        LOGGER.log(Level.INFO, "Optimization validation DISABLED");
    }

    public boolean isOptimizationsEnabled() {
        return enableOptimizations;
    }

    public boolean isValidationEnabled() {
        return validateOptimizedResults;
    }

    public void enableLightweightBillLoading() {
        this.enableLightweightBillLoading = true;
        LOGGER.log(Level.INFO, "Lightweight bill loading ENABLED - Fast startup for upload pages");
    }

    public void disableLightweightBillLoading() {
        this.enableLightweightBillLoading = false;
        LOGGER.log(Level.INFO, "Lightweight bill loading DISABLED - Using legacy eager loading");
    }

    public boolean isLightweightBillLoadingEnabled() {
        return enableLightweightBillLoading;
    }

    private boolean hasOngoingStockTaking(Department dept, com.divudi.core.data.DepartmentType deptType) {
        if ((dept == null) || (dept.getId() == null)) {
            return false;
        }
        String jpql = "select count(b) from Bill b where b.billType=:bt and b.department.id=:deptId and b.retired=false and (b.completed is null or b.completed=false) and (b.departmentType is null or b.departmentType=:deptType)";
        HashMap<String, Object> params = new HashMap<>();
        params.put("bt", BillType.PharmacySnapshotBill);
        params.put("deptId", dept.getId());
        params.put("deptType", deptType);
        Long count = billFacade.countByJpql(jpql, params);
        return (count != null) && (count > 0);
    }

    public void completeStockTaking() {
        Long billId = snapshotBill != null ? snapshotBill.getId()
                : snapshotBillDisplay != null ? snapshotBillDisplay.getId() : null;
        LOGGER.log(Level.INFO, "[StockTake] completeStockTaking() called. billId={0}", billId);

        if (billId == null) {
            JsfUtil.addErrorMessage("No stock taking session to complete");
            LOGGER.log(Level.WARNING, "[StockTake] Complete failed. No bill ID available");
            return;
        }

        if (!webUserController.hasPrivilege(Privileges.PharmacyStockAdjustment.toString())) {
            JsfUtil.addErrorMessage("Not authorized to complete stock taking");
            LOGGER.log(Level.WARNING, "[StockTake] Complete failed. User lacks privilege");
            return;
        }

        HashMap<String, Object> params = new HashMap<>();
        params.put("completedAt", new Date());
        params.put("completedBy", sessionController.getLoggedUser());
        params.put("id", billId);
        billFacade.updateByJpql(
                "update Bill b set b.completed=true, b.completedAt=:completedAt, b.completedBy=:completedBy where b.id=:id",
                params);

        // Keep in-memory state consistent without re-loading entity
        if (snapshotBill != null) {
            snapshotBill.setCompleted(true);
        }
        if (snapshotBillDisplay != null) {
            snapshotBillDisplay.setCompleted(true);
        }

        LOGGER.log(Level.INFO, "[StockTake] Stock taking completed. billId={0}", billId);
        JsfUtil.addSuccessMessage("Stock taking session completed successfully");
    }

    public void reverseStockTakingCompletion() {
        Long billId = snapshotBill != null ? snapshotBill.getId()
                : snapshotBillDisplay != null ? snapshotBillDisplay.getId() : null;
        LOGGER.log(Level.INFO, "[StockTake] reverseStockTakingCompletion() called. billId={0}", billId);

        if (!webUserController.hasPrivilege(Privileges.Developers.toString())) {
            JsfUtil.addErrorMessage("Not authorized. Only developers can reverse stock taking completion.");
            LOGGER.log(Level.WARNING, "[StockTake] Reverse failed. User lacks Developer privilege");
            return;
        }

        if (billId == null) {
            JsfUtil.addErrorMessage("No stock taking session to reverse");
            LOGGER.log(Level.WARNING, "[StockTake] Reverse failed. No bill ID available");
            return;
        }

        HashMap<String, Object> params = new HashMap<>();
        params.put("id", billId);
        billFacade.updateByJpql(
                "update Bill b set b.completed=false, b.completedAt=null, b.completedBy=null where b.id=:id",
                params);

        // Keep in-memory state consistent without re-loading entity
        if (snapshotBill != null) {
            snapshotBill.setCompleted(false);
        }
        if (snapshotBillDisplay != null) {
            snapshotBillDisplay.setCompleted(false);
        }

        LOGGER.log(Level.INFO, "[StockTake] Stock taking completion reversed. billId={0}, reversedBy={1}",
                new Object[]{billId, sessionController.getLoggedUser().getName()});
        JsfUtil.addSuccessMessage("Stock taking completion has been reversed. Uploads are now allowed again.");
    }

    public void savePhysicalCount() {
        LOGGER.log(Level.INFO, "[StockTake] savePhysicalCount() called. snapshotBillId={0}, physicalCountId={1}",
                new Object[]{snapshotBill != null ? snapshotBill.getId() : null, physicalCountBill != null ? physicalCountBill.getId() : null});
        if (physicalCountBill == null || physicalCountBill.getBillItems().isEmpty()) {
            JsfUtil.addErrorMessage("No physical counts to save");
            //LOGGER.log(Level.WARNING, "[StockTake] No physical counts to save. physicalCountBill is null or items empty");
            return;
        }

        // Link physical count to snapshot via referenceBill only (no forward link on snapshot)
        if (snapshotBill != null && physicalCountBill.getReferenceBill() == null) {
            physicalCountBill.setReferenceBill(snapshotBill);
        }

        // Save Physical Count Bill (create or update)
        if (physicalCountBill.getId() == null) {
            Department dept = physicalCountBill.getDepartment();
            String deptId = billNumberBean.departmentBillNumberGenerator(dept, BillType.PharmacyPhysicalCountBill, BillClassType.BilledBill, BillNumberSuffix.NONE);
            physicalCountBill.setInsId(deptId);
            physicalCountBill.setDeptId(deptId);
            billFacade.create(physicalCountBill);
            LOGGER.log(Level.INFO, "[StockTake] Created PhysicalCount bill. id={0}, deptId={1}, items={2}",
                    new Object[]{physicalCountBill.getId(), deptId, physicalCountBill.getBillItems() != null ? physicalCountBill.getBillItems().size() : 0});
        } else {
            billFacade.edit(physicalCountBill);
            LOGGER.log(Level.INFO, "[StockTake] Updated PhysicalCount bill. id={0}, items={1}",
                    new Object[]{physicalCountBill.getId(), physicalCountBill.getBillItems() != null ? physicalCountBill.getBillItems().size() : 0});
        }

        // Save Bill Items (create or update) - PharmaceuticalBillItem is cascaded from BillItem
        if (physicalCountBill.getBillItems() != null) {
            int saved = 0;
            for (BillItem bi : physicalCountBill.getBillItems()) {
                if (bi == null) {
                    continue;
                }
                bi.setBill(physicalCountBill);
                if (bi.getPharmaceuticalBillItem() != null) {
                    bi.getPharmaceuticalBillItem().setBillItem(bi);
                }
                if (bi.getId() == null) {
                    billItemFacade.create(bi);
                } else {
                    billItemFacade.edit(bi);
                }
                saved++;
                LOGGER.log(Level.FINE, "[StockTake] Saved PC BillItem. pcBillId={0}, pcItemId={1}, snapRefItemId={2}, qty={3}",
                        new Object[]{physicalCountBill.getId(), bi.getId(), bi.getReferanceBillItem() != null ? bi.getReferanceBillItem().getId() : null, bi.getQty()});
            }
            LOGGER.log(Level.INFO, "[StockTake] Saved PhysicalCount items. count={0}", saved);
        }

        JsfUtil.addSuccessMessage("Physical count saved");
    }

    private static double roundQty(double value) {
        return com.divudi.adapters.out.legacy.core.util.CommonFunctions.round(value, 4);
    }

    public void approvePhysicalCount() {
        if (physicalCountBill == null) {
            JsfUtil.addErrorMessage("No physical count available");
            return;
        }
        if (!webUserController.hasPrivilege(Privileges.PharmacyStockTakeApprove.toString())) {
            JsfUtil.addErrorMessage("Not authorized");
            return;
        }
        doApprovalLogic();
    }

    private void doApprovalLogic() {
        // Validate that there is at least one item with variance
        boolean hasVariance = false;
        if (physicalCountBill.getBillItems() != null && !physicalCountBill.getBillItems().isEmpty()) {
            for (BillItem bi : physicalCountBill.getBillItems()) {
                if (roundQty(bi.getAdjustedValue()) != 0) {
                    hasVariance = true;
                    break;
                }
            }
        }
        if (!hasVariance) {
            JsfUtil.addErrorMessage("Cannot approve. No variance found in any item. Please review the physical count.");
            return;
        }

        Department dept = physicalCountBill.getDepartment();
        this.adjustmentBill = new Bill();
        this.adjustmentBill.setBillType(BillType.PharmacyStockAdjustmentBill);
        adjustmentBill.setBillClassType(BillClassType.BilledBill);
        adjustmentBill.setComments(comments);
        adjustmentBill.setDepartment(dept);
        adjustmentBill.setInstitution(dept.getInstitution());
        Date now = new Date();
        adjustmentBill.setBillDate(now);
        adjustmentBill.setBillTime(now);
        adjustmentBill.setCreatedAt(now);
        adjustmentBill.setCreater(sessionController.getLoggedUser());
        adjustmentBill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT_BILL);

        // Generate deptId and insId using configurable bill number generation strategy
        boolean billNumberGenerationStrategyForDepartmentIdIsPrefixDeptInsYearCount = configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Stock Adjustments - Prefix + Department Code + Institution Code + Year + Yearly Number and Yearly Number", false);
        boolean billNumberGenerationStrategyForDepartmentIdIsPrefixInsDeptYearCount = configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Stock Adjustments - Prefix + Institution Code + Department Code + Year + Yearly Number and Yearly Number", false);
        boolean billNumberGenerationStrategyForDepartmentIdIsPrefixInsYearCount = configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Stock Adjustments - Prefix + Institution Code + Year + Yearly Number and Yearly Number", false);
        boolean billNumberGenerationStrategyForInstitutionIdIsPrefixInsYearCount = configOptionApplicationController.getBooleanValueByKey("Institution Number Generation Strategy for Stock Adjustments - Prefix + Institution Code + Year + Yearly Number and Yearly Number", false);

        String billId = "";

        if (billNumberGenerationStrategyForDepartmentIdIsPrefixDeptInsYearCount) {
            if (adjustmentBill.getDeptId() == null || adjustmentBill.getDeptId().trim().equals("")) {
                billId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixDeptInsYearCount(dept, BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT_BILL);
                adjustmentBill.setDeptId(billId);
            }
        } else if (billNumberGenerationStrategyForDepartmentIdIsPrefixInsDeptYearCount) {
            if (adjustmentBill.getDeptId() == null || adjustmentBill.getDeptId().trim().equals("")) {
                billId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsDeptYearCount(dept, BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT_BILL);
                adjustmentBill.setDeptId(billId);
            }
        } else if (billNumberGenerationStrategyForDepartmentIdIsPrefixInsYearCount) {
            if (adjustmentBill.getDeptId() == null || adjustmentBill.getDeptId().trim().equals("")) {
                billId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(dept, BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT_BILL);
                adjustmentBill.setDeptId(billId);
            }
        } else {
            //Keep Legacy Method intact without any changes
            if (adjustmentBill.getDeptId() == null || adjustmentBill.getDeptId().trim().equals("")) {
                billId = billNumberBean.departmentBillNumberGeneratorYearly(dept, BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT_BILL);
                adjustmentBill.setDeptId(billId);
            }
        }

        if (billNumberGenerationStrategyForInstitutionIdIsPrefixInsYearCount) {
            if (adjustmentBill.getInsId() == null || adjustmentBill.getInsId().trim().equals("")) {
                String insId = (billNumberGenerationStrategyForDepartmentIdIsPrefixInsYearCount) ? adjustmentBill.getDeptId() : billNumberBean.institutionBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(dept, BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT_BILL);
                adjustmentBill.setInsId(insId);
            }
        } else {
            //Keep Legacy Method intact without any changes
            if (adjustmentBill.getInsId() == null || adjustmentBill.getInsId().trim().equals("")) {
                if (billId != null && !billId.trim().isEmpty()) {
                    adjustmentBill.setInsId(billId);
                }
            }
        }
        adjustmentBill.setFromDepartment(dept);
        adjustmentBill.setFromInstitution(dept.getInstitution());
        adjustmentBill.setToDepartment(null);
        adjustmentBill.setToInstitution(null);
        adjustmentBill.setBackwardReferenceBill(physicalCountBill);
        physicalCountBill.setForwardReferenceBill(adjustmentBill);
        billFacade.create(adjustmentBill);
        int expectedLines = 0;
        int appliedLines = 0;
        for (BillItem bi : physicalCountBill.getBillItems()) {
            double variance = roundQty(bi.getAdjustedValue());
            if (variance == 0) continue;
            expectedLines++;
            BillItem abi = new BillItem();
            abi.setBill(adjustmentBill);
            abi.setItem(bi.getItem());
            abi.setQty(variance);
            abi.setCreatedAt(now);
            abi.setCreater(sessionController.getLoggedUser());
            abi.setInwardChargeType(InwardChargeType.Medicine);
            abi.setReferanceBillItem(bi);
            PharmaceuticalBillItem apbi = new PharmaceuticalBillItem();
            apbi.setBillItem(abi);
            apbi.setItemBatch(bi.getPharmaceuticalBillItem().getItemBatch());
            Stock stock = bi.getReferanceBillItem() != null && bi.getReferanceBillItem().getPharmaceuticalBillItem() != null
                    ? bi.getReferanceBillItem().getPharmaceuticalBillItem().getStock() : null;
            if (stock == null && bi.getPharmaceuticalBillItem() != null) {
                // Rows added as new batches (#24337) have no snapshot line; their own Stock is set.
                stock = bi.getPharmaceuticalBillItem().getStock();
            }
            apbi.setStock(stock);
            apbi.setQty(variance);
            if (stock != null) {
                double before = stock.getStock();
                double target = roundQty(bi.getQty());
                apbi.setBeforeAdjustmentValue(before);
                apbi.setAfterAdjustmentValue(target);
                LOGGER.log(Level.INFO, "[StockTake] Setting target for adjustment: itemCode={0}, batch={1}, before={2}, physicalQty={3}, target={4}, variance={5}",
                        new Object[]{bi.getItem() != null ? bi.getItem().getCode() : "null",
                            bi.getPharmaceuticalBillItem() != null && bi.getPharmaceuticalBillItem().getItemBatch() != null ? bi.getPharmaceuticalBillItem().getItemBatch().getBatchNo() : "null",
                            before, bi.getQty(), target, variance});
            }
            abi.setPharmaceuticalBillItem(apbi);
            billItemFacade.create(abi);
            adjustmentBill.getBillItems().add(abi);
            if (stock != null) {
                double targetQty = apbi.getAfterAdjustmentValue();
                boolean ok = pharmacyBean.resetStock(apbi, stock, targetQty, dept);
                if (ok) {
                    appliedLines++;
                } else {
                    LOGGER.log(Level.SEVERE, "[StockTake] resetStock returned false - quantity NOT applied. refItemId={0}, stockId={1}, target={2}",
                            new Object[]{bi.getId(), stock.getId(), targetQty});
                }
                LOGGER.log(Level.INFO, "[StockTake] Posted adjustment line. adjItemId={0}, refItemId={1}, stockId={2}, before={3}, after={4}, variance={5}, resetOk={6}",
                        new Object[]{abi.getId(), bi.getId(), stock.getId(), apbi.getBeforeAdjustmentValue(), apbi.getAfterAdjustmentValue(), variance, ok});
            } else {
                LOGGER.log(Level.SEVERE, "[StockTake] No linked Stock row - quantity NOT applied. refItemId={0}, item={1}",
                        new Object[]{bi.getId(), bi.getItem() != null ? bi.getItem().getName() : "null"});
            }
        }
        physicalCountBill.setApproveUser(sessionController.getLoggedUser());
        physicalCountBill.setApproveAt(new Date());
        billFacade.edit(physicalCountBill);
        billFacade.edit(adjustmentBill);
        LOGGER.log(Level.INFO, "[StockTake] Approval completed. pcBillId={0}, adjBillId={1}, adjItems={2}",
                new Object[]{physicalCountBill.getId(), adjustmentBill.getId(), adjustmentBill.getBillItems() != null ? adjustmentBill.getBillItems().size() : 0});
        this.printPreview = true;
        this.comments = null;
        if (appliedLines != expectedLines) {
            LOGGER.log(Level.SEVERE, "[StockTake] Approval INCOMPLETE. pcBillId={0}, expectedLines={1}, appliedLines={2}",
                    new Object[]{physicalCountBill.getId(), expectedLines, appliedLines});
            JsfUtil.addErrorMessage("Physical count approved, but only " + appliedLines + " of " + expectedLines
                    + " lines were applied to stock. " + (expectedLines - appliedLines)
                    + " line(s) were NOT updated - please re-check before closing the stock take.");
        } else {
            JsfUtil.addSuccessMessage("Physical count approved. " + appliedLines + " stock line(s) updated.");
        }
    }

    public void rejectPhysicalCount() {
        if (physicalCountBill == null) {
            JsfUtil.addErrorMessage("No physical count available");
            return;
        }
        if (!webUserController.hasPrivilege(Privileges.PharmacyStockTakeApprove.toString())) {
            JsfUtil.addErrorMessage("Not authorized");
            return;
        }
        physicalCountBill.setApproveUser(sessionController.getLoggedUser());
        physicalCountBill.setApproveAt(new Date());
        physicalCountBill.setCancelled(true);
        billFacade.edit(physicalCountBill);
        JsfUtil.addSuccessMessage("Physical count rejected");
    }

    public Bill getPhysicalCountBill() {
        return physicalCountBill;
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public Bill getSnapshotBill() {
        return snapshotBill;
    }

    public void setSnapshotBill(Bill snapshotBill) {
        this.snapshotBill = snapshotBill;
    }

    public PharmacySnapshotBillLight getSnapshotBillDisplay() {
        return snapshotBillDisplay;
    }

    public void setSnapshotBillDisplay(PharmacySnapshotBillLight snapshotBillDisplay) {
        this.snapshotBillDisplay = snapshotBillDisplay;
    }

    public Long getViewBillId() {
        return viewBillId;
    }

    public void setViewBillId(Long viewBillId) {
        this.viewBillId = viewBillId;
    }

    // TODO(ui_runtime_type_not_carried: p:fileUpload)
    public void resetStockTakingSession() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetStockTakingSession — see lower::lir's module docs");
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
            toDate = CommonFunctions.getEndOfDay();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public com.divudi.core.entity.Category getSelectedCategory() {
        return selectedCategory;
    }

    public void setSelectedCategory(com.divudi.core.entity.Category selectedCategory) {
        this.selectedCategory = selectedCategory;
    }

    public List<com.divudi.core.entity.Category> completeCategory(String query) {
        HashMap<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select c from Category c where c.retired=false");

        if (query != null && !query.trim().isEmpty()) {
            jpql.append(" and upper(c.name) like :q");
            params.put("q", "%" + query.trim().toUpperCase() + "%");
        }

        jpql.append(" order by c.name");
        return categoryFacade.findByJpql(jpql.toString(), params, 20);
    }

    // downloadCategoryGuidedSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // downloadCategoryBlindSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getDownloadCategoryGuidedSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getDownloadCategoryBlindSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public com.divudi.core.entity.Category getSelectedDosageForm() {
        return selectedDosageForm;
    }

    public void setSelectedDosageForm(com.divudi.core.entity.Category selectedDosageForm) {
        this.selectedDosageForm = selectedDosageForm;
    }

    public com.divudi.core.data.DepartmentType getSelectedDepartmentType() {
        return selectedDepartmentType;
    }

    public void setSelectedDepartmentType(com.divudi.core.data.DepartmentType selectedDepartmentType) {
        this.selectedDepartmentType = selectedDepartmentType;
    }

    public SnapshotSortOrder[] getSnapshotSortOrders() {
        return SnapshotSortOrder.values();
    }

    public SnapshotSortOrder getSnapshotSortOrder() {
        return snapshotSortOrder;
    }

    public void setSnapshotSortOrder(SnapshotSortOrder snapshotSortOrder) {
        this.snapshotSortOrder = snapshotSortOrder != null ? snapshotSortOrder : SnapshotSortOrder.CATEGORY_ITEM_EXPIRY;
    }

    // TODO(body: retention_calls_stubbed_member:sortSnapshotItems)
    public void applySnapshotSortOrder() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for applySnapshotSortOrder — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    private void sortSnapshotItems(List<com.divudi.adapters.out.legacy.core.data.dto.SnapshotBillItemDTO> items) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sortSnapshotItems — see lower::lir's module docs");
    }

    private static String blankToNull(String s) {
        return s == null || s.trim().isEmpty() ? null : s.trim();
    }

    public java.util.List<com.divudi.core.data.DepartmentType> getAvailableDepartmentTypes() {
        return java.util.Arrays.asList(
                com.divudi.core.data.DepartmentType.Pharmacy,
                com.divudi.core.data.DepartmentType.Store,
                com.divudi.core.data.DepartmentType.Lab,
                com.divudi.core.data.DepartmentType.Kitchen
        );
    }

    // downloadFilteredGuidedSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // downloadFilteredBlindSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getDownloadFilteredGuidedSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getDownloadFilteredBlindSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // generateCategorySheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // generateFilteredSheet() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public List<VarianceRow> getVarianceRows() {
        return varianceRows;
    }

    public double getVarianceTotalAtCostRate() {
        if (varianceRows == null) return 0.0;
        double total = 0.0;
        for (VarianceRow r : varianceRows) {
            total += (r.getSumVariance() != null ? r.getSumVariance() : 0.0) * r.getCostRate();
        }
        return total;
    }

    public double getVarianceTotalAtPurchaseRate() {
        if (varianceRows == null) return 0.0;
        double total = 0.0;
        for (VarianceRow r : varianceRows) {
            total += (r.getSumVariance() != null ? r.getSumVariance() : 0.0) * r.getPurchaseRate();
        }
        return total;
    }

    public double getVarianceTotalAtRetailRate() {
        if (varianceRows == null) return 0.0;
        double total = 0.0;
        for (VarianceRow r : varianceRows) {
            total += (r.getSumVariance() != null ? r.getSumVariance() : 0.0) * r.getRetailRate();
        }
        return total;
    }

    public List<VarianceDetailedRow> getVarianceDetailedRows() {
        return varianceDetailedRows;
    }

    public double getVarianceDetailedTotalQtyBefore() {
        if (varianceDetailedRows == null) return 0.0;
        double total = 0.0;
        for (VarianceDetailedRow r : varianceDetailedRows) {
            total += r.getQtyBefore();
        }
        return total;
    }

    public double getVarianceDetailedTotalQtyAfter() {
        if (varianceDetailedRows == null) return 0.0;
        double total = 0.0;
        for (VarianceDetailedRow r : varianceDetailedRows) {
            total += r.getQtyAfter();
        }
        return total;
    }

    public double getVarianceDetailedTotalValueBeforeAtCostRate() {
        if (varianceDetailedRows == null) return 0.0;
        double total = 0.0;
        for (VarianceDetailedRow r : varianceDetailedRows) {
            total += r.getQtyBefore() * r.getCostRate();
        }
        return total;
    }

    public double getVarianceDetailedTotalValueAfterAtCostRate() {
        if (varianceDetailedRows == null) return 0.0;
        double total = 0.0;
        for (VarianceDetailedRow r : varianceDetailedRows) {
            total += r.getQtyAfter() * r.getCostRate();
        }
        return total;
    }

    public double getVarianceDetailedTotalValueBeforeAtRetailRate() {
        if (varianceDetailedRows == null) return 0.0;
        double total = 0.0;
        for (VarianceDetailedRow r : varianceDetailedRows) {
            total += r.getQtyBefore() * r.getRetailRate();
        }
        return total;
    }

    public double getVarianceDetailedTotalValueAfterAtRetailRate() {
        if (varianceDetailedRows == null) return 0.0;
        double total = 0.0;
        for (VarianceDetailedRow r : varianceDetailedRows) {
            total += r.getQtyAfter() * r.getRetailRate();
        }
        return total;
    }

    public double getVarianceDetailedTotalValueBeforeAtPurchaseRate() {
        if (varianceDetailedRows == null) return 0.0;
        double total = 0.0;
        for (VarianceDetailedRow r : varianceDetailedRows) {
            total += r.getQtyBefore() * r.getPurchaseRate();
        }
        return total;
    }

    public double getVarianceDetailedTotalValueAfterAtPurchaseRate() {
        if (varianceDetailedRows == null) return 0.0;
        double total = 0.0;
        for (VarianceDetailedRow r : varianceDetailedRows) {
            total += r.getQtyAfter() * r.getPurchaseRate();
        }
        return total;
    }

    public double getVarianceDetailedTotalQtyVariance() {
        return getVarianceDetailedTotalQtyAfter() - getVarianceDetailedTotalQtyBefore();
    }

    public double getVarianceDetailedTotalValueVarianceAtCostRate() {
        return getVarianceDetailedTotalValueAfterAtCostRate() - getVarianceDetailedTotalValueBeforeAtCostRate();
    }

    public double getVarianceDetailedTotalValueVarianceAtRetailRate() {
        return getVarianceDetailedTotalValueAfterAtRetailRate() - getVarianceDetailedTotalValueBeforeAtRetailRate();
    }

    public double getVarianceDetailedTotalValueVarianceAtPurchaseRate() {
        return getVarianceDetailedTotalValueAfterAtPurchaseRate() - getVarianceDetailedTotalValueBeforeAtPurchaseRate();
    }

    public String getVarianceDetailedExcelFilename() {
        if (snapshotBill == null) {
            return "pharmacy_stock_take_variance_detailed";
        }
        String datePart = "";
        if (snapshotBill.getCreatedAt() != null) {
            datePart = "_" + new java.text.SimpleDateFormat("yyyy-MM-dd").format(snapshotBill.getCreatedAt());
        }
        String billPart = (snapshotBill.getDeptId() != null && !snapshotBill.getDeptId().trim().isEmpty())
                ? "_" + snapshotBill.getDeptId().replaceAll("[/\\\\:*?\"<>|,. ]", "_").trim()
                : "";
        return "pharmacy_stock_take_variance_detailed" + datePart + billPart;
    }

    // TODO(body: retention_calls_stubbed_member:approvePhysicalCountAsync)
    public void startApprovePhysicalCountAsync() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for startApprovePhysicalCountAsync — see lower::lir's module docs");
    }

    public int getApprovalProgressPercent() {
        if (approvalJobId == null) {
            return 0;
        }
        ApprovalProgressTracker.Progress p = approvalProgressTracker.get(approvalJobId);
        if ((p == null) || (p.total <= 0)) {
            return 0;
        }
        int percent = (int) (Math.round((p.processed * 100.0) / p.total));
        return Math.max(0, Math.min(100, percent));
    }

    public String getApprovalStatusText() {
        if (approvalJobId == null) {
            return "";
        }
        ApprovalProgressTracker.Progress p = approvalProgressTracker.get(approvalJobId);
        if (p == null) {
            return "";
        }
        if (p.failed) {
            return "Failed: " + (p.errorMessage != null ? p.errorMessage : "");
        }
        if (p.completed) {
            return "Completed";
        }
        return p.status != null ? p.status : "Running";
    }

    public boolean isApprovalRunning() {
        if (approvalJobId == null) {
            return false;
        }
        ApprovalProgressTracker.Progress p = approvalProgressTracker.get(approvalJobId);
        return p != null && !p.completed && !p.failed;
    }

    public String getApprovalJobId() {
        return approvalJobId;
    }

    public List<com.divudi.core.light.common.PharmacySnapshotBillLight> getSnapshotBillRows() {
        return snapshotBillRows;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public Bill getAdjustmentBill() {
        return adjustmentBill;
    }

    public void setAdjustmentBill(Bill adjustmentBill) {
        this.adjustmentBill = adjustmentBill;
    }

    public boolean isIncludeZeroStockBatches() {
        return includeZeroStockBatches;
    }

    public void setIncludeZeroStockBatches(boolean includeZeroStockBatches) {
        this.includeZeroStockBatches = includeZeroStockBatches;
    }

    public int getZeroStockBatchLimit() {
        return zeroStockBatchLimit;
    }

    public void setZeroStockBatchLimit(int zeroStockBatchLimit) {
        this.zeroStockBatchLimit = zeroStockBatchLimit;
    }

    public String getVarianceExcelFilename() {
        if (snapshotBill == null) {
            return "pharmacy_stock_take_variance";
        }
        String datePart = "";
        if (snapshotBill.getCreatedAt() != null) {
            datePart = "_" + new java.text.SimpleDateFormat("yyyy-MM-dd").format(snapshotBill.getCreatedAt());
        }
        String billPart = (snapshotBill.getDeptId() != null && !snapshotBill.getDeptId().trim().isEmpty())
                ? "_" + snapshotBill.getDeptId().replaceAll("[/\\\\:*?\"<>|,. ]", "_").trim()
                : "";
        return "pharmacy_stock_take_variance" + datePart + billPart;
    }

    public String navigateToStartNewStockTaking() {
        institution = sessionController.getInstitution();
        site = sessionController.getLoggedSite();
        department = sessionController.getDepartment();
        return "/pharmacy/pharmacy_stock_take?faces-redirect=true";
    }

    public String navigateToManageStockTakings() {
        institution = sessionController.getInstitution();
        site = sessionController.getLoggedSite();
        department = sessionController.getDepartment();
        return "/pharmacy/pharmacy_stock_take_list?faces-redirect=true";
    }

    @Deprecated
    public String navigateToPendingPhysicalCountApprovals() {
        printPreview = false;
        return "/pharmacy/pharmacy_physical_count_pending?faces-redirect=true";
    }

    private class UnmatchedColumns {

        UnmatchedColumns(Row header) {
            code = header == null ? -1 : findColumnIndex(header, "Code");
            name = header == null ? -1 : findColumnIndex(header, "Name");
            batch = header == null ? -1 : findColumnIndex(header, "Batch");
            expiry = header == null ? -1 : findColumnIndex(header, "Expiry Date");
            purchaseRate = header == null ? -1 : findColumnIndex(header, "Purchase Rate");
            retailRate = header == null ? -1 : findColumnIndex(header, "Retail Rate");
            costRate = header == null ? -1 : findColumnIndex(header, "Cost Rate");
        }
        final int code;
        final int name;
        final int batch;
        final int expiry;
        final int purchaseRate;
        final int retailRate;
        final int costRate;
    }

    public enum SnapshotSortOrder {
        CATEGORY_ITEM_EXPIRY("Category, Item, Expiry"),
        ITEM_EXPIRY("Item, Expiry"),
        DOSAGE_FORM_ITEM_EXPIRY("Dosage Form, Item, Expiry"),
        EXPIRY_ITEM("Expiry Date (soonest first), Item"),
        BILL_ITEM_ID("Bill Item ID"),
        ;

        private SnapshotSortOrder(String label) {
            this.label = label;
        }
        private final String label;

        public String getLabel() {
            return label;
        }
    }

    public static class VarianceRow implements Serializable {
        private Long billItemId;
        private String code;
        private String itemName;
        private String batchNo;
        private String category;
        private String dosageForm;
        private Double purchaseRate;
        private Double retailRate;
        private Double costRate;
        private Double initialQty;
        private Double sumVariance;
        private Double lastPhysicalQty;
        private boolean addedDuringStockTake;

        public Long getBillItemId() {
            return billItemId;
        }

        public void setBillItemId(Long billItemId) {
            this.billItemId = billItemId;
        }

        public String getCode() {
            return code;
        }

        public void setCode(String code) {
            this.code = code;
        }

        public String getItemName() {
            return itemName;
        }

        public void setItemName(String itemName) {
            this.itemName = itemName;
        }

        public String getBatchNo() {
            return batchNo;
        }

        public void setBatchNo(String batchNo) {
            this.batchNo = batchNo;
        }

        public String getCategory() {
            return category;
        }

        public void setCategory(String category) {
            this.category = category;
        }

        public String getDosageForm() {
            return dosageForm;
        }

        public void setDosageForm(String dosageForm) {
            this.dosageForm = dosageForm;
        }

        public Double getPurchaseRate() {
        return purchaseRate != null ? purchaseRate : 0.0;
        }

        public void setPurchaseRate(Double purchaseRate) {
            this.purchaseRate = purchaseRate;
        }

        public Double getRetailRate() {
        return retailRate != null ? retailRate : 0.0;
        }

        public void setRetailRate(Double retailRate) {
            this.retailRate = retailRate;
        }

        public Double getCostRate() {
        return costRate != null ? costRate : 0.0;
        }

        public void setCostRate(Double costRate) {
            this.costRate = costRate;
        }

        public Double getInitialQty() {
            return initialQty;
        }

        public void setInitialQty(Double initialQty) {
            this.initialQty = initialQty;
        }

        public Double getSumVariance() {
            return sumVariance;
        }

        public void setSumVariance(Double sumVariance) {
            this.sumVariance = sumVariance;
        }

        public Double getLastPhysicalQty() {
            return lastPhysicalQty;
        }

        public void setLastPhysicalQty(Double lastPhysicalQty) {
            this.lastPhysicalQty = lastPhysicalQty;
        }

        public String getBatch() {
            return batchNo;
        }

        public boolean isAddedDuringStockTake() {
            return addedDuringStockTake;
        }

        public void setAddedDuringStockTake(boolean addedDuringStockTake) {
            this.addedDuringStockTake = addedDuringStockTake;
        }

        public String getSource() {
        return addedDuringStockTake ? SOURCE_ADDED : SOURCE_SNAPSHOT;
        }
    }

    public static class VarianceDetailedRow implements Serializable {
        private String code;
        private String itemName;
        private String category;
        private String dosageForm;
        private String batchNo;
        private Double purchaseRate;
        private Double retailRate;
        private Double costRate;
        private Double qtyBefore;
        private Double qtyAfter;
        private boolean addedDuringStockTake;

        public String getCode() {
            return code;
        }

        public void setCode(String code) {
            this.code = code;
        }

        public String getItemName() {
            return itemName;
        }

        public void setItemName(String itemName) {
            this.itemName = itemName;
        }

        public String getCategory() {
            return category;
        }

        public void setCategory(String category) {
            this.category = category;
        }

        public String getDosageForm() {
            return dosageForm;
        }

        public void setDosageForm(String dosageForm) {
            this.dosageForm = dosageForm;
        }

        public String getBatchNo() {
            return batchNo;
        }

        public void setBatchNo(String batchNo) {
            this.batchNo = batchNo;
        }

        public Double getPurchaseRate() {
        return purchaseRate != null ? purchaseRate : 0.0;
        }

        public void setPurchaseRate(Double purchaseRate) {
            this.purchaseRate = purchaseRate;
        }

        public Double getRetailRate() {
        return retailRate != null ? retailRate : 0.0;
        }

        public void setRetailRate(Double retailRate) {
            this.retailRate = retailRate;
        }

        public Double getCostRate() {
        return costRate != null ? costRate : 0.0;
        }

        public void setCostRate(Double costRate) {
            this.costRate = costRate;
        }

        public Double getQtyBefore() {
        return qtyBefore != null ? qtyBefore : 0.0;
        }

        public void setQtyBefore(Double qtyBefore) {
            this.qtyBefore = qtyBefore;
        }

        public Double getQtyAfter() {
        return qtyAfter != null ? qtyAfter : 0.0;
        }

        public void setQtyAfter(Double qtyAfter) {
            this.qtyAfter = qtyAfter;
        }

        public Double getValueBeforeAtCostRate() {
            return getQtyBefore() * getCostRate();
        }

        public Double getValueAfterAtCostRate() {
            return getQtyAfter() * getCostRate();
        }

        public Double getValueBeforeAtRetailRate() {
            return getQtyBefore() * getRetailRate();
        }

        public Double getValueAfterAtRetailRate() {
            return getQtyAfter() * getRetailRate();
        }

        public Double getValueBeforeAtPurchaseRate() {
            return getQtyBefore() * getPurchaseRate();
        }

        public Double getValueAfterAtPurchaseRate() {
            return getQtyAfter() * getPurchaseRate();
        }

        public Double getQtyVariance() {
            return getQtyAfter() - getQtyBefore();
        }

        public Double getValueVarianceAtCostRate() {
            return getValueAfterAtCostRate() - getValueBeforeAtCostRate();
        }

        public Double getValueVarianceAtRetailRate() {
            return getValueAfterAtRetailRate() - getValueBeforeAtRetailRate();
        }

        public Double getValueVarianceAtPurchaseRate() {
            return getValueAfterAtPurchaseRate() - getValueBeforeAtPurchaseRate();
        }

        public boolean isAddedDuringStockTake() {
            return addedDuringStockTake;
        }

        public void setAddedDuringStockTake(boolean addedDuringStockTake) {
            this.addedDuringStockTake = addedDuringStockTake;
        }

        public String getSource() {
        return addedDuringStockTake ? SOURCE_ADDED : SOURCE_SNAPSHOT;
        }
    }

    private static class AddedBatchLines {
        Long firstLineId;
        Long lastLineId;
        Double firstQty;
        Double firstAdjustedValue;
        Double lastQty;
        double sumAdjustedValue;
        String batchNo;
        Double purchaseRate;
        Double retailRate;
        Double costRate;
        String code;
        String itemName;
        String category;
        String dosageForm;

        double initialQty() {
            double q = firstQty != null ? firstQty : 0.0;
            double a = firstAdjustedValue != null ? firstAdjustedValue : 0.0;
            return q - a;
        }
    }

    private static class SnapBillItemData {

        SnapBillItemData(Long itemId, Long itemBatchId, Long stockId, double currentStockQty) {
            this.itemId = itemId;
            this.itemBatchId = itemBatchId;
            this.stockId = stockId;
            this.currentStockQty = currentStockQty;
        }
        final Long itemId;
        final Long itemBatchId;
        final Long stockId;
        final double currentStockQty;
    }
}
