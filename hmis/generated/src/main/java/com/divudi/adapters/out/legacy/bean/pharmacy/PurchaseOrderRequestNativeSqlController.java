package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.ItemController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.MessageType;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.core.data.dto.PharmacyPurchaseOrderRateDTO;
import com.divudi.core.data.dto.pharmacy.PurchaseOrderRequestLineData;
import com.divudi.core.entity.AppEmail;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.EmailManagerEjb;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyCalculation;
import com.divudi.adapters.out.legacy.service.pharmacy.PurchaseOrderOpenItemService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Named;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: purchaseOrderRequestNativeSqlService: target_not_managed)
@Named
@SessionScope
public class PurchaseOrderRequestNativeSqlController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final Logger LOGGER = Logger.getLogger(PurchaseOrderRequestNativeSqlController.class.getName());

    private static final double MIN_PURCHASE_RATE = 0.00001;

    private final SessionController sessionController;

    private final WebUserController webUserController;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final ConfigOptionController configOptionController;

    private final EnumController enumController;

    private final ItemController itemController;

    private final PharmacyController pharmacyController;

    private final PharmacyCalculation pharmacyBillBean;

    private final PageMetadataRegistry pageMetadataRegistry;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private EmailFacade emailFacade;

    @Autowired
    @Lazy
    private EmailManagerEjb emailManagerEjb;

    @Autowired
    @Lazy
    private PurchaseOrderOpenItemService purchaseOrderOpenItemService;

    private Bill currentBill;

    private BillItem currentBillItem;

    private List<BillItem> billItems;

    private List<BillItem> selectedBillItems;

    private boolean printPreview;

    private boolean itemHistoryVisible;

    private Long billId;

    private String emailRecipient;

    public PurchaseOrderRequestNativeSqlController(SessionController sessionController, WebUserController webUserController, ConfigOptionApplicationController configOptionApplicationController, ConfigOptionController configOptionController, EnumController enumController, ItemController itemController, PharmacyController pharmacyController, PharmacyCalculation pharmacyBillBean, PageMetadataRegistry pageMetadataRegistry) {
        this.sessionController = sessionController;
        this.webUserController = webUserController;
        this.configOptionApplicationController = configOptionApplicationController;
        this.configOptionController = configOptionController;
        this.enumController = enumController;
        this.itemController = itemController;
        this.pharmacyController = pharmacyController;
        this.pharmacyBillBean = pharmacyBillBean;
        this.pageMetadataRegistry = pageMetadataRegistry;
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public String navigateToCreateNewPurchaseOrder() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCreateNewPurchaseOrder — see lower::lir's module docs");
    }

    public String navigateToUpdatePurchaseOrder(Long billId) {
        if (billId == null) {
            JsfUtil.addErrorMessage("No Bill");
            return "";
        }
        resetBillValues();
        Bill bill = billFacade.find(billId);
        if (bill == null) {
            JsfUtil.addErrorMessage("Bill not found");
            return "";
        }
        if (bill.getBillTypeAtomic() != BillTypeAtomic.PHARMACY_ORDER_PRE
                && bill.getBillTypeAtomic() != BillTypeAtomic.PHARMACY_ORDER) {
            JsfUtil.addErrorMessage("Bill is not a purchase order request");
            return "";
        }
        if (bill.isRetired() || bill.isCancelled()) {
            JsfUtil.addErrorMessage("Bill is retired or cancelled");
            return "";
        }
        if (bill.getDepartment() == null || sessionController.getLoggedUser() == null
                || !bill.getDepartment().equals(sessionController.getDepartment())) {
            JsfUtil.addErrorMessage("You are not authorized to view this purchase order request");
            return "";
        }
        this.billId = billId;
        currentBill = bill;
        billItems = loadBillItems(currentBill);
        return "/pharmacy/pharmacy_purhcase_order_request_native?faces-redirect=true";
    }

    private List<BillItem> loadBillItems(Bill bill) {
        String jpql = "select bi from BillItem bi where bi.retired=:ret and bi.bill=:bill order by bi.searialNo";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("bill", bill);
        List<BillItem> result = billItemFacade.findByJpql(jpql, m);
        return result != null ? result : new ArrayList<>();
    }

    public void resetBillValues() {
        currentBill = null;
        currentBillItem = new BillItem();
        billItems = new ArrayList<>();
        selectedBillItems = null;
        printPreview = false;
        itemHistoryVisible = false;
        billId = null;
    }

    private boolean isAuthorized(String action, String requiredPrivilege) {
        if (webUserController == null || sessionController == null) {
            LOGGER.log(Level.SEVERE, "Authorization failed - missing controllers: action={0}, userId=null, billId={1}",
                    new Object[]{action, currentBill != null ? currentBill.getId() : "null"});
            return false;
        }

        if (!webUserController.hasPrivilege(requiredPrivilege)) {
            Long userId = sessionController.getLoggedUser() != null ? sessionController.getLoggedUser().getId() : null;
            Long billIdForLog = currentBill != null ? currentBill.getId() : null;

            LOGGER.log(Level.WARNING, "SECURITY: Unauthorized Purchase Order access attempt - action={0}, userId={1}, billId={2}, requiredPrivilege={3}",
                    new Object[]{action, userId, billIdForLog, requiredPrivilege});

            JsfUtil.addErrorMessage("You don't have permission to " + action.toLowerCase() + " purchase order requests.");
            return false;
        }

        return true;
    }

    public List<Item> getDealorItems() {
        List<Item> lst;
        String sql;
        HashMap hm = new HashMap();
        sql = ((((("select c.item " + " from ItemsDistributors c") + " where c.retired=false ") + " and c.item.retired=false ") + " and c.item.inactive=false ") + " and c.institution=:ins ") + " order by c.item.name";
        hm.put("ins", getCurrentBill().getToInstitution());
        lst = itemFacade.findByJpql(sql, hm, 200);
        lst = itemController.removeAmppsIfNotListed(lst);
        if ((getCurrentBill().getDepartmentType() != null) && (lst != null)) {
            lst = filterItemsByDepartmentType(lst, getCurrentBill().getDepartmentType());
        }
        return lst;
    }

    private List<Item> filterItemsByDepartmentType(List<Item> items, DepartmentType departmentType) {
        if (items == null || departmentType == null) {
            return items;
        }

        // Check if the department type is allowed for pharmacy transactions
        List<DepartmentType> allowedTypes = sessionController.getAvailableDepartmentTypesForPharmacyTransactions();
        if (allowedTypes == null || !allowedTypes.contains(departmentType)) {
            return new ArrayList<>(); // Return empty list if department type not allowed
        }

        // For now, return all items if department type is allowed
        // Additional item-specific filtering can be added here if needed
        return items;
    }

    public List<Item> completeItemForSelectedDepartmentType(String query) {
        List<Item> allItems;
        if (getCurrentBill().getDepartmentType() == null) {
            allItems = itemController.completeAmpAndAmppItemForLoggedDepartment(query);
        } else {
            allItems = itemController.completeAmpAndAmppItemForLoggedDepartment(query, getCurrentBill().getDepartmentType());
        }
        if ((getCurrentBill().getDepartmentType() != null) && (allItems != null)) {
            return filterItemsByDepartmentType(allItems, getCurrentBill().getDepartmentType());
        }
        return allItems;
    }

    private void applyLastRatesToBillItem(BillItem billItem) {
        if (billItem == null || billItem.getItem() == null) {
            return;
        }

        List<Item> items = new ArrayList<>();
        items.add(billItem.getItem());

        Map<Long, Double> purchaseRates = fetchLastPurchaseRatesForItems(items);
        Map<Long, Double> retailRates = fetchLastRetailRatesForItems(items);

        applyLastRatesToBillItem(
                billItem,
                getRateForItem(purchaseRates, billItem.getItem()),
                getRateForItem(retailRates, billItem.getItem()));
    }

    private void applyLastRatesToBillItem(BillItem billItem, double purchaseRate, double retailRate) {
        PharmaceuticalBillItem pharmaceuticalBillItem = billItem.getPharmaceuticalBillItem();
        pharmaceuticalBillItem.setPurchaseRate(purchaseRate);
        pharmaceuticalBillItem.setRetailRate(retailRate);
        com.divudi.core.entity.BillItemFinanceDetails financeDetails = billItem.getBillItemFinanceDetails();
        financeDetails.setUnitsPerPack(getUnitsPerPack(billItem.getItem()));
        financeDetails.setLineGrossRate(BigDecimal.valueOf(purchaseRate));
        financeDetails.setLineNetRate(financeDetails.getLineGrossRate());
        financeDetails.setRetailSaleRate(BigDecimal.valueOf(retailRate));
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public void addItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:findOpenPurchaseOrderNumbersForItem)
    private void warnIfItemIsOnAnOpenPurchaseOrder(Item item) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for warnIfItemIsOnAnOpenPurchaseOrder — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:purchaseOrderRequestNativeSqlService)
    public void removeItem(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:purchaseOrderRequestNativeSqlService)
    public void removeSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeSelected — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:purchaseOrderRequestNativeSqlService)
    private void persistSurvivingSerialNumbers() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for persistSurvivingSerialNumbers — see lower::lir's module docs");
    }

    public void onEdit(BillItem bi) {
        if (bi.getBillItemFinanceDetails() != null
                && configOptionController.getBooleanValueByKey("Pharmacy Purchase - Quantity Must Be Integer", true)) {
            java.math.BigDecimal qty = bi.getBillItemFinanceDetails().getQuantity();
            java.math.BigDecimal freeQty = bi.getBillItemFinanceDetails().getFreeQuantity();
            if (qty != null && qty.remainder(java.math.BigDecimal.ONE).compareTo(java.math.BigDecimal.ZERO) != 0) {
                bi.getBillItemFinanceDetails().setQuantity(java.math.BigDecimal.ZERO);
                recalculateLineValues(bi);
                JsfUtil.addErrorMessage("Please enter only whole numbers (integers) for quantity. Decimal values are not allowed.");
                calculateBillTotals();
                return;
            }
            if (freeQty != null && freeQty.remainder(java.math.BigDecimal.ONE).compareTo(java.math.BigDecimal.ZERO) != 0) {
                bi.getBillItemFinanceDetails().setFreeQuantity(java.math.BigDecimal.ZERO);
                recalculateLineValues(bi);
                JsfUtil.addErrorMessage("Please enter only whole numbers (integers) for free quantity. Decimal values are not allowed.");
                calculateBillTotals();
                return;
            }
        }
        recalculateLineValues(bi);
        calculateBillTotals();
    }

    private void recalculateLineValues(BillItem bi) {
        if (bi == null || bi.getBillItemFinanceDetails() == null) {
            return;
        }
        java.math.BigDecimal qty = bi.getBillItemFinanceDetails().getQuantity();
        java.math.BigDecimal purchaseRate = bi.getBillItemFinanceDetails().getLineGrossRate();
        if (qty == null) {
            qty = java.math.BigDecimal.ZERO;
        }
        if (purchaseRate == null) {
            purchaseRate = java.math.BigDecimal.ZERO;
        }

        java.math.BigDecimal grossValue = purchaseRate.multiply(qty);
        java.math.BigDecimal netValue = grossValue;

        bi.setRate(purchaseRate.doubleValue());
        bi.setNetRate(purchaseRate.doubleValue());
        bi.setGrossValue(grossValue.doubleValue());
        bi.setNetValue(netValue.doubleValue());
    }

    private void calculateBillTotals() {
        double total = 0.0;
        int serialNo = 0;
        for (BillItem bi : billItems) {
            if (bi == null || bi.isRetired()) {
                continue;
            }
            bi.setSearialNo(serialNo++);
            total += bi.getNetValue();
        }
        currentBill.setNetTotal(total);
        currentBill.setTotal(total);
    }

    private double calculateTotalBillItemsCount(List<BillItem> items) {
        double total = 0d;
        if (items == null) {
            return total;
        }
        for (BillItem b : items) {
            if (b == null || b.isRetired()) {
                continue;
            }
            BigDecimal totalUnits = totalUnitsForLine(b);
            if (totalUnits.compareTo(BigDecimal.ZERO) > 0) {
                total += totalUnits.doubleValue();
            }
        }
        return total;
    }

    private boolean allBillItemsValid(List<BillItem> items) {
        if (items == null || items.isEmpty()) {
            return false;
        }
        boolean sawLine = false;
        for (BillItem bi : items) {
            if (bi == null || bi.isRetired()) {
                continue;
            }
            sawLine = true;
            com.divudi.core.entity.BillItemFinanceDetails fd = bi.getBillItemFinanceDetails();
            if (fd == null) {
                return false;
            }
            // Require at least one atomic unit (e.g., tablet)
            if (totalUnitsForLine(bi).compareTo(BigDecimal.ONE) < 0) {
                return false;
            }
            BigDecimal rate = fd.getLineGrossRate();
            if (rate == null || rate.compareTo(BigDecimal.valueOf(MIN_PURCHASE_RATE)) < 0) {
                return false;
            }
        }
        return sawLine;
    }

    private BigDecimal totalUnitsForLine(BillItem bi) {
        com.divudi.core.entity.BillItemFinanceDetails fd = bi.getBillItemFinanceDetails();
        if (fd == null) {
            return BigDecimal.ZERO;
        }
        BigDecimal qty = fd.getQuantity() != null ? fd.getQuantity() : BigDecimal.ZERO;
        BigDecimal freeQty = fd.getFreeQuantity() != null ? fd.getFreeQuantity() : BigDecimal.ZERO;
        BigDecimal unitsPerPack = (fd.getUnitsPerPack() != null && fd.getUnitsPerPack().compareTo(BigDecimal.ZERO) > 0)
                ? fd.getUnitsPerPack() : BigDecimal.ONE;
        if (bi.getItem() instanceof Ampp) {
            return qty.multiply(unitsPerPack).add(freeQty.multiply(unitsPerPack));
        }
        return qty.add(freeQty);
    }

    private void resyncPharmaceuticalBillItemIfEmpty(BillItem b) {
        if (b == null || b.isRetired() || b.getBillItemFinanceDetails() == null) {
            return;
        }
        PharmaceuticalBillItem pbi = b.getPharmaceuticalBillItem();
        if (pbi == null || pbi.getQty() != 0 || pbi.getFreeQty() != 0) {
            return;
        }
        BigDecimal qtyByUnits = b.getBillItemFinanceDetails().getQuantity();
        BigDecimal freeQtyByUnits = b.getBillItemFinanceDetails().getFreeQuantity();
        boolean financeDetailsHaveQty = (qtyByUnits != null && qtyByUnits.compareTo(BigDecimal.ZERO) > 0)
                || (freeQtyByUnits != null && freeQtyByUnits.compareTo(BigDecimal.ZERO) > 0);
        if (financeDetailsHaveQty) {
            recalculateLineValues(b);
        }
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public void generateBillComponentsForAllSupplierItems(List<Item> items) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateBillComponentsForAllSupplierItems — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:findItemNamesOnOpenPurchaseOrders)
    private void warnIfItemsAreOnOpenPurchaseOrders(List<Item> items) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for warnIfItemsAreOnOpenPurchaseOrders — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    private Long currentRequestBillId() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for currentRequestBillId — see lower::lir's module docs");
    }

    private Long currentApprovalBillId() {
        if ((getCurrentBill() == null) || (getCurrentBill().getReferenceBill() == null)) {
            return null;
        }
        return getCurrentBill().getReferenceBill().getId();
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public void addAllSupplierItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addAllSupplierItems — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public void addAllSupplierItemsBelowRol() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addAllSupplierItemsBelowRol — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:saveRequestWithoutMessage)
    public synchronized void saveRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:purchaseOrderRequestNativeSqlService)
    private boolean saveRequestWithoutMessage() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveRequestWithoutMessage — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:purchaseOrderRequestNativeSqlService)
    public synchronized void finalizeRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for finalizeRequest — see lower::lir's module docs");
    }

    private PurchaseOrderRequestLineData toLineData(BillItem bi) {
        PurchaseOrderRequestLineData line = new PurchaseOrderRequestLineData();
        line.setBillItemId(bi.getId());
        line.setPharmaceuticalBillItemId(bi.getPharmaceuticalBillItem() != null ? bi.getPharmaceuticalBillItem().getId() : null);
        line.setItemId(bi.getItem().getId());
        line.setAmpp(bi.getItem() instanceof com.divudi.core.entity.pharmacy.Ampp);
        line.setQuantity(bi.getBillItemFinanceDetails().getQuantity());
        line.setFreeQuantity(bi.getBillItemFinanceDetails().getFreeQuantity());
        line.setPurchaseRate(bi.getBillItemFinanceDetails().getLineGrossRate());
        line.setRetailRate(bi.getBillItemFinanceDetails().getRetailSaleRate());
        line.setUnitsPerPack(bi.getBillItemFinanceDetails().getUnitsPerPack());
        line.setSerialNo(bi.getSearialNo());
        line.setCreaterId(sessionController.getLoggedUser().getId());
        return line;
    }

    private BigDecimal getUnitsPerPack(Item item) {
        if (item instanceof Ampp) {
            BigDecimal unitsPerPack = BigDecimal.valueOf(item.getDblValue());
            if (unitsPerPack.doubleValue() > 0) {
                return unitsPerPack;
            }
        }
        return BigDecimal.ONE;
    }

    private Map<Long, Double> fetchLastPurchaseRatesForItems(List<Item> items) {
        Map<Long, Double> ratesByItemId = fetchLastRatesForItems(items,
                "billItemFinanceDetails.lineGrossRate",
                "pharmaceuticalBillItem.itemBatch.purcahseRate",
                "purchase",
                false);

        Department dept = getDepartmentLookupScope().department;
        if (dept != null) {
            for (Item item : getItemsMissingRates(getUniqueItemsWithIds(items), ratesByItemId)) {
                if (item instanceof Ampp) {
                    // This lookup returns the per-unit rate of the AMP; a pack never bought stays blank.
                    continue;
                }
                double rate = pharmacyBean.getLastPurchaseRate(item, dept, true);
                if (rate > 0.0) {
                    ratesByItemId.put(item.getId(), rate);
                }
            }
        }

        return ratesByItemId;
    }

    private Map<Long, Double> fetchLastRetailRatesForItems(List<Item> items) {
        Map<Long, Double> ratesByItemId = fetchLastRatesForItems(items,
                "billItemFinanceDetails.retailSaleRate",
                "pharmaceuticalBillItem.itemBatch.retailsaleRate",
                "retail");

        Department dept = getDepartmentLookupScope().department;
        if (dept != null) {
            for (Item item : getItemsMissingRates(getUniqueItemsWithIds(items), ratesByItemId)) {
                double rate = pharmacyBean.getLastRetailRate(item, dept, true);
                if (rate > 0.0) {
                    ratesByItemId.put(item.getId(), rate);
                }
            }
        }

        return ratesByItemId;
    }

    private Map<Long, Double> fetchLastRatesForItems(List<Item> items, String financeRatePath, String itemBatchRatePath, String rateLabel) {
        return fetchLastRatesForItems(items, financeRatePath, itemBatchRatePath, rateLabel, true);
    }

    private Map<Long, Double> fetchLastRatesForItems(List<Item> items, String financeRatePath, String itemBatchRatePath, String rateLabel, boolean useUnitBatchRateForPacks) {
        List<Item> lookupItems = getUniqueItemsWithIds(items);
        Map<Long, Double> ratesByItemId = new HashMap<>();
        if (lookupItems.isEmpty()) {
            return ratesByItemId;
        }

        DepartmentLookupScope scope = getDepartmentLookupScope();

        mergeMissingRates(ratesByItemId, fetchScopedFinanceRatesForItems(lookupItems, financeRatePath, rateLabel, "department", scope.department));
        mergeMissingRates(ratesByItemId, fetchScopedFinanceRatesForItems(getItemsMissingRates(lookupItems, ratesByItemId), financeRatePath, rateLabel, "institution", scope.institution));
        mergeMissingRates(ratesByItemId, fetchScopedFinanceRatesForItems(getItemsMissingRates(lookupItems, ratesByItemId), financeRatePath, rateLabel, "global", null));

        List<Item> batchLookupItems = new ArrayList<>();
        for (Item item : lookupItems) {
            if (useUnitBatchRateForPacks || !(item instanceof Ampp)) {
                batchLookupItems.add(item);
            }
        }
        mergeMissingItemBatchRates(ratesByItemId, batchLookupItems, itemBatchRatePath, rateLabel, "department", scope.department);
        mergeMissingItemBatchRates(ratesByItemId, batchLookupItems, itemBatchRatePath, rateLabel, "institution", scope.institution);
        mergeMissingItemBatchRates(ratesByItemId, batchLookupItems, itemBatchRatePath, rateLabel, "global", null);

        return ratesByItemId;
    }

    private List<Item> getUniqueItemsWithIds(List<Item> items) {
        Map<Long, Item> uniqueItems = new HashMap<>();
        if (items == null) {
            return new ArrayList<>();
        }
        for (Item item : items) {
            if (item != null && item.getId() != null && !uniqueItems.containsKey(item.getId())) {
                uniqueItems.put(item.getId(), item);
            }
        }
        return new ArrayList<>(uniqueItems.values());
    }

    private List<Item> getItemsMissingRates(List<Item> items, Map<Long, Double> ratesByItemId) {
        List<Item> missingItems = new ArrayList<>();
        if (items == null) {
            return missingItems;
        }
        for (Item item : items) {
            if (item != null && item.getId() != null && getRateForItem(ratesByItemId, item) <= 0.0) {
                missingItems.add(item);
            }
        }
        return missingItems;
    }

    private void mergeMissingRates(Map<Long, Double> ratesByItemId, Map<Long, Double> newRatesByItemId) {
        if (newRatesByItemId == null || newRatesByItemId.isEmpty()) {
            return;
        }
        for (Map.Entry<Long, Double> rateEntry : newRatesByItemId.entrySet()) {
            if (rateEntry.getKey() != null && rateEntry.getValue() != null && rateEntry.getValue() > 0.0
                    && getRateByItemId(ratesByItemId, rateEntry.getKey()) <= 0.0) {
                ratesByItemId.put(rateEntry.getKey(), rateEntry.getValue());
            }
        }
    }

    private Map<Long, Double> fetchScopedFinanceRatesForItems(List<Item> items, String ratePath, String rateLabel, String scope, Object scopeValue) {
        Map<Long, Double> ratesByItemId = new HashMap<>();
        if (items == null || items.isEmpty() || (scopeValue == null && !"global".equals(scope))) {
            return ratesByItemId;
        }

        String rateExpression = "bi." + ratePath;

        String jpql = "SELECT new com.divudi.core.data.dto.PharmacyPurchaseOrderRateDTO("
                + "bi.item.id, " + rateExpression + ", bi.id) "
                + "FROM BillItem bi "
                + "WHERE bi.item.id IN :itemIds "
                + "AND bi.retired = false "
                + "AND bi.bill.cancelled = false "
                + "AND bi.billItemFinanceDetails IS NOT NULL "
                + "AND " + rateExpression + " IS NOT NULL "
                + "AND " + rateExpression + " > 0 "
                + "AND bi.bill.billType IN :billTypes "
                + getScopeCondition(scope, "bi")
                + "ORDER BY bi.id DESC";

        Map<String, Object> params = createRateLookupParameters(items);
        addScopeParameter(params, scope, scopeValue);
        return fetchRateDtos(jpql, params, rateLabel);
    }

    private void mergeMissingItemBatchRates(Map<Long, Double> ratesByItemId, List<Item> originalItems, String ratePath, String rateLabel, String scope, Object scopeValue) {
        List<Item> missingItems = getItemsMissingRates(originalItems, ratesByItemId);
        if (missingItems.isEmpty() || (scopeValue == null && !"global".equals(scope))) {
            return;
        }

        List<Item> batchItems = new ArrayList<>();
        Map<Long, Long> batchItemIdByOriginalItemId = new HashMap<>();
        for (Item item : missingItems) {
            Item batchItem = getItemForItemBatchRate(item);
            if (batchItem != null && batchItem.getId() != null) {
                batchItems.add(batchItem);
                batchItemIdByOriginalItemId.put(item.getId(), batchItem.getId());
            }
        }

        Map<Long, Double> batchRatesByBatchItemId = fetchScopedItemBatchRatesForItems(getUniqueItemsWithIds(batchItems), ratePath, rateLabel, scope, scopeValue);
        for (Item item : missingItems) {
            Long batchItemId = batchItemIdByOriginalItemId.get(item.getId());
            Double rate = batchRatesByBatchItemId.get(batchItemId);
            if (rate != null && rate > 0.0 && getRateForItem(ratesByItemId, item) <= 0.0) {
                ratesByItemId.put(item.getId(), rate);
            }
        }
    }

    private Map<Long, Double> fetchScopedItemBatchRatesForItems(List<Item> items, String ratePath, String rateLabel, String scope, Object scopeValue) {
        Map<Long, Double> ratesByItemId = new HashMap<>();
        if (items == null || items.isEmpty() || (scopeValue == null && !"global".equals(scope))) {
            return ratesByItemId;
        }

        String rateExpression = "bi." + ratePath;

        String jpql = "SELECT new com.divudi.core.data.dto.PharmacyPurchaseOrderRateDTO("
                + "bi.pharmaceuticalBillItem.itemBatch.item.id, " + rateExpression + ", bi.id) "
                + "FROM BillItem bi "
                + "WHERE bi.retired = false "
                + "AND bi.bill.cancelled = false "
                + "AND bi.pharmaceuticalBillItem IS NOT NULL "
                + "AND bi.pharmaceuticalBillItem.itemBatch IS NOT NULL "
                + "AND bi.pharmaceuticalBillItem.itemBatch.item.id IN :itemIds "
                + "AND " + rateExpression + " > 0 "
                + "AND bi.bill.billType IN :billTypes "
                + getScopeCondition(scope, "bi")
                + "ORDER BY bi.id DESC";

        Map<String, Object> params = createRateLookupParameters(items);
        addScopeParameter(params, scope, scopeValue);
        return fetchRateDtos(jpql, params, rateLabel);
    }

    private Map<String, Object> createRateLookupParameters(List<Item> items) {
        List<BillType> purchaseBillTypes = new ArrayList<>();
        purchaseBillTypes.add(BillType.PharmacyGrnBill);
        purchaseBillTypes.add(BillType.PharmacyPurchaseBill);
        Map<String, Object> params = new HashMap<>();
        params.put("itemIds", getItemIds(items));
        params.put("billTypes", purchaseBillTypes);
        return params;
    }

    private List<Long> getItemIds(List<Item> items) {
        List<Long> itemIds = new ArrayList<>();
        if (items == null) {
            return itemIds;
        }
        for (Item item : items) {
            if (item != null && item.getId() != null && !itemIds.contains(item.getId())) {
                itemIds.add(item.getId());
            }
        }
        return itemIds;
    }

    private String getScopeCondition(String scope, String alias) {
        if ("department".equals(scope)) {
            return ("AND " + alias) + ".bill.department = :department ";
        }
        if ("institution".equals(scope)) {
            return ("AND " + alias) + ".bill.department.institution = :institution ";
        }
        return "";
    }

    private void addScopeParameter(Map<String, Object> params, String scope, Object scopeValue) {
        if ("department".equals(scope)) {
            params.put("department", scopeValue);
        } else {
            if ("institution".equals(scope)) {
                params.put("institution", scopeValue);
            }
        }
    }

    private Map<Long, Double> fetchRateDtos(String jpql, Map<String, Object> params, String rateLabel) {
        Map<Long, Double> ratesByItemId = new HashMap<>();
        try {
            @SuppressWarnings("unchecked")
            List<PharmacyPurchaseOrderRateDTO> results = (List<PharmacyPurchaseOrderRateDTO>) billItemFacade.findLightsByJpql(jpql, params);
            if (results == null) {
                return ratesByItemId;
            }
            for (PharmacyPurchaseOrderRateDTO result : results) {
                if (result != null && result.getItemId() != null && result.getRate() != null && result.getRate() > 0.0
                        && getRateByItemId(ratesByItemId, result.getItemId()) <= 0.0) {
                    ratesByItemId.put(result.getItemId(), result.getRate());
                }
            }
        } catch (Exception e) {
            LOGGER.log(Level.SEVERE, "Failed to fetch last " + rateLabel + " rates for purchase order request", e);
        }
        return ratesByItemId;
    }

    private Item getItemForItemBatchRate(Item item) {
        if (item instanceof Ampp) {
            return ((Ampp) item).getAmp();
        }
        return item;
    }

    private double getRateForItem(Map<Long, Double> ratesByItemId, Item item) {
        if ((item == null) || (item.getId() == null)) {
            return 0.0;
        }
        return getRateByItemId(ratesByItemId, item.getId());
    }

    private double getRateByItemId(Map<Long, Double> ratesByItemId, Long itemId) {
        if ((ratesByItemId == null) || (itemId == null)) {
            return 0.0;
        }
        Double rate = ratesByItemId.get(itemId);
        if ((rate == null) || (rate <= 0.0)) {
            return 0.0;
        }
        return rate;
    }

    private DepartmentLookupScope getDepartmentLookupScope() {
        DepartmentLookupScope scope = new DepartmentLookupScope();
        if (sessionController != null && sessionController.getDepartment() != null) {
            scope.department = sessionController.getDepartment();
            scope.institution = sessionController.getDepartment().getInstitution();
        }
        return scope;
    }

    private String[] createAndAssignBillNumber() {
        // Check if bill number suffix is configured, if not set default "POR" for Purchase Order Requests
        String billSuffix = configOptionApplicationController.getLongTextValueByKey("Bill Number Suffix for " + BillTypeAtomic.PHARMACY_ORDER_PRE, "");
        if (billSuffix == null || billSuffix.trim().isEmpty()) {
            // Set default suffix for Purchase Order Requests if not configured
            configOptionApplicationController.setLongTextValueByKey("Bill Number Suffix for " + BillTypeAtomic.PHARMACY_ORDER_PRE, "POR");
        }

        boolean stratDeptInsYear = configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Purchase Order Requests - Prefix + Department Code + Institution Code + Year + Yearly Number and Yearly Number", false);
        boolean stratInsDeptYear = configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Purchase Order Requests - Prefix + Institution Code + Department Code + Year + Yearly Number and Yearly Number", false);
        boolean stratInsYear = configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Purchase Order Requests - Prefix + Institution Code + Year + Yearly Number and Yearly Number", false);
        boolean stratInsIdInsYear = configOptionApplicationController.getBooleanValueByKey("Institution Number Generation Strategy for Purchase Order Requests - Prefix + Institution Code + Year + Yearly Number and Yearly Number", false);

        String deptId;
        if (stratDeptInsYear) {
            deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixDeptInsYearCount(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_ORDER_PRE);
        } else if (stratInsDeptYear) {
            deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsDeptYearCount(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_ORDER_PRE);
        } else if (stratInsYear) {
            deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_ORDER_PRE);
        } else {
            deptId = billNumberBean.departmentBillNumberGeneratorYearly(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_ORDER_PRE);
        }

        String insId;
        if (stratInsIdInsYear) {
            insId = (stratInsYear) ? deptId : billNumberBean.institutionBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_ORDER_PRE);
        } else {
            insId = (deptId != null && !deptId.trim().isEmpty()) ? deptId : null;
        }

        return new String[]{deptId, insId};
    }

    public void prepareEmailDialog() {
        if (currentBill == null) {
            JsfUtil.addErrorMessage("No Bill");
            return;
        }
        if ((currentBill.getToInstitution() != null) && (currentBill.getToInstitution().getEmail() != null)) {
            emailRecipient = currentBill.getToInstitution().getEmail();
        } else {
            emailRecipient = "";
        }
    }

    // TODO(body: retention_calls_stubbed_member:sendEmail)
    public void sendPurchaseOrderEmail() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendPurchaseOrderEmail — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private static String esc(String value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for esc — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:esc)
    private String generatePurchaseOrderHtml() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePurchaseOrderHtml — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getEnumValueByKey)
    public Bill getCurrentBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCurrentBill — see lower::lir's module docs");
    }

    public void setCurrentBill(Bill currentBill) {
        this.currentBill = currentBill;
    }

    public BillItem getCurrentBillItem() {
        return currentBillItem;
    }

    public void setCurrentBillItem(BillItem currentBillItem) {
        this.currentBillItem = currentBillItem;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public List<BillItem> getSelectedBillItems() {
        return selectedBillItems;
    }

    public void setSelectedBillItems(List<BillItem> selectedBillItems) {
        this.selectedBillItems = selectedBillItems;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public boolean isItemHistoryVisible() {
        return itemHistoryVisible;
    }

    public void setItemHistoryVisible(boolean itemHistoryVisible) {
        this.itemHistoryVisible = itemHistoryVisible;
    }

    public void displayItemDetails(BillItem bi) {
        pharmacyController.fillItemDetails(bi.getItem());
        itemHistoryVisible = true;
    }

    public void closeItemHistory() {
        itemHistoryVisible = false;
    }

    public Long getBillId() {
        return billId;
    }

    public void setBillId(Long billId) {
        this.billId = billId;
    }

    public String getEmailRecipient() {
        return emailRecipient;
    }

    public void setEmailRecipient(String emailRecipient) {
        this.emailRecipient = emailRecipient;
    }

    @PostConstruct
    public void init() {
        registerPageMetadata();
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata("pharmacy/pharmacy_purhcase_order_request_native", "Pharmacy Purchase Order Request (Native)", "Create and manage pharmacy purchase order requests to suppliers", "PurchaseOrderRequestNativeSqlController");
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy PO - Show Item History Above Items", "Controls whether item history panel appears above or below the items datatable", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Enable Consignment in Pharmacy Purchasing", "Shows or hides the consignment checkbox option in the purchase order panel", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Minimum Number of Characters to Search for Item", "Minimum characters required before item autocomplete search triggers", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Prevent Duplicate Items in Purchase Orders", "When enabled, prevents adding duplicate items to a purchase order", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy PO - Warn When Item Is On An Open Purchase Order", "Warns (without blocking) when an item added is already on a purchase order awaiting goods", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Consignment Option is checked in new Pharmacy Purchasing Bills", "Sets the default checked state of the consignment checkbox when creating a new purchase order", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Purchase Order Default Payment Method", "Sets the default payment method when creating a new purchase order", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for PHARMACY_ORDER_PRE", "Custom suffix for purchase order request bill numbers (default: POR)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Purchase Order Requests - Prefix + Department Code + Institution Code + Year + Yearly Number and Yearly Number", "Bill numbering format: Prefix-DeptCode-InstCode-Year-Number", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Purchase Order Requests - Prefix + Institution Code + Department Code + Year + Yearly Number and Yearly Number", "Bill numbering format: Prefix-InstCode-DeptCode-Year-Number", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Purchase Order Requests - Prefix + Institution Code + Year + Yearly Number and Yearly Number", "Bill numbering format: Prefix-InstCode-Year-Number (institution-wide)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Institution Number Generation Strategy for Purchase Order Requests - Prefix + Institution Code + Year + Yearly Number and Yearly Number", "Controls separate institution-wide number generation for the insId field", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Purchase Order Request Print - A4 Paper Custom 1", "Uses A4 Paper Custom Format 1 for purchase order request printing", OptionScope.INSTITUTION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Purchase Order Request Print - A4 Paper Custom 2", "Uses A4 Paper Custom Format 2 for purchase order request printing", OptionScope.INSTITUTION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Purchase - Quantity Must Be Integer", "Validates that quantity and free quantity values are whole numbers (no decimals)", OptionScope.INSTITUTION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to configuration interface", "Controls visibility of the Config button"));
        metadata.addPrivilege(new PrivilegeInfo("CreatePurchaseOrder", "Permission to create and manage purchase orders", "Controls access to the entire purchase order request page"));
        metadata.addPrivilege(new PrivilegeInfo("PurchaseOrderSave", "Permission to save purchase order requests", "Controls the Save button and Remove Selected action"));
        metadata.addPrivilege(new PrivilegeInfo("PurchaseOrderFinalize", "Permission to finalize purchase order requests", "Controls the Finalize button"));
        metadata.addPrivilege(new PrivilegeInfo("Developers", "Developer-only features", "Controls visibility of item ID column in autocomplete"));
        metadata.addPrivilege(new PrivilegeInfo("ChangeReceiptPrintingPaperTypes", "Access to receipt printing configuration settings", "Controls visibility of the Settings button in print preview"));
        pageMetadataRegistry.registerPage(metadata);
    }

    private static class DepartmentLookupScope implements Serializable {
        private static final long serialVersionUID = 1L;
        private Department department;
        private Institution institution;
    }
}
