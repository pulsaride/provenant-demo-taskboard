package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.NotificationController;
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
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.core.data.dto.PharmacyPurchaseOrderRateDTO;
import com.divudi.core.entity.AppEmail;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemsDistributorsFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.EmailManagerEjb;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyCalculation;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.pharmacy.PurchaseOrderOpenItemService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class PurchaseOrderRequestController implements Serializable {

    public PurchaseOrderRequestController() {
    }

    private static final Logger LOGGER = Logger.getLogger(PurchaseOrderRequestController.class.getName());

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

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
    private PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private ItemsDistributorsFacade itemsDistributorsFacade;

    @Autowired
    @Lazy
    private EmailFacade emailFacade;

    @Autowired
    @Lazy
    private EmailManagerEjb emailManagerEjb;

    @Autowired
    @Lazy
    private PurchaseOrderOpenItemService purchaseOrderOpenItemService;

    @Inject
    private SessionController sessionController;

    @Inject
    private WebUserController webUserController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    EnumController enumController;

    @Inject
    ConfigOptionController configOptionController;

    @Inject
    private PageMetadataRegistry pageMetadataRegistry;

    private Bill currentBill;

    private BillItem currentBillItem;

    private List<BillItem> selectedBillItems;

    private List<BillItem> billItems;

    private boolean printPreview;

    private boolean itemHistoryVisible;

    private double totalBillItemsCount;

    private Long billId;

    @Inject
    PharmacyCalculation pharmacyBillBean;

    private PaymentMethodData paymentMethodData;

    @Inject
    NotificationController notificationController;

    @Autowired
    @Lazy
    BillService billService;

    private String emailRecipient;

    @Inject
    private PharmacyController pharmacyController;

    private static final double MIN_PURCHASE_RATE = 0.00001;

    @Inject
    private ItemController itemController;

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public void removeSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeSelected — see lower::lir's module docs");
    }

    public PharmacyCalculation getPharmacyBillBean() {
        return pharmacyBillBean;
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public String navigateToCreateNewPurchaseOrder() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCreateNewPurchaseOrder — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateBillTotals)
    public String navigateToUpdatePurchaseOrder() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToUpdatePurchaseOrder — see lower::lir's module docs");
    }

    public List<BillItem> generateBillItems(Bill bill) {
        String jpql = (("select bi " + " from BillItem bi ") + " where bi.retired=:ret ") + " and bi.bill=:bill";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("bill", bill);
        return billItemFacade.findByJpql(jpql, m);
    }

    public PharmaceuticalBillItem generatePharmaceuticalBillItem(BillItem billItem) {
        String jpql = ("select pbi " + " from PharmaceuticalBillItem pbi ") + " where bi.billItem=:bi";
        Map m = new HashMap();
        m.put("bi", billItem);
        return pharmaceuticalBillItemFacade.findFirstByJpql(jpql, m);
    }

    public void setPharmacyBillBean(PharmacyCalculation pharmacyBillBean) {
        this.pharmacyBillBean = pharmacyBillBean;
    }

    public void resetBillValues() {
        currentBill = null;
        currentBillItem = null;
        billItems = null;
        printPreview = false;
        itemHistoryVisible = false;
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public void addItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:findOpenPurchaseOrderNumbersForItem)
    private void warnIfItemIsOnAnOpenPurchaseOrder(Item item) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for warnIfItemIsOnAnOpenPurchaseOrder — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateBillTotals)
    public void removeItem(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateBillTotals)
    public void onEdit(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for onEdit — see lower::lir's module docs");
    }

    public void calculateLineValues(BillItem lineBillItem) {
        BigDecimal bdQty = lineBillItem.getBillItemFinanceDetails().getQuantity(); // User Input Captured 
        BigDecimal bdFreeQty = lineBillItem.getBillItemFinanceDetails().getFreeQuantity(); // User input captured
        BigDecimal bdPurchaseRate = lineBillItem.getBillItemFinanceDetails().getLineGrossRate(); // User input captured
        BigDecimal bdRetailRate = lineBillItem.getBillItemFinanceDetails().getRetailSaleRate(); // User input captured
        BigDecimal bdUnitsPerPack = lineBillItem.getBillItemFinanceDetails().getUnitsPerPack(); // Taken at Item Add

        // Null safety checks
        if (bdQty == null) {
            bdQty = BigDecimal.ZERO;
        }
        if (bdFreeQty == null) {
            bdFreeQty = BigDecimal.ZERO;
        }
        if (bdPurchaseRate == null) {
            bdPurchaseRate = BigDecimal.ZERO;
        }
        if (bdRetailRate == null) {
            bdRetailRate = BigDecimal.ZERO;
        }
        if (bdUnitsPerPack == null || bdUnitsPerPack.doubleValue() <= 0) {
            bdUnitsPerPack = BigDecimal.ONE;
        }

        // Calculate values for BillItemFinanceDetails
        BigDecimal bdGrossValue = bdPurchaseRate.multiply(bdQty); // purchase rate * quantity
        BigDecimal bdNetValue = bdGrossValue; // assign gross value as no discount here
        BigDecimal bdRetailValue = bdRetailRate.multiply(bdQty.add(bdFreeQty)); // retail rate * (qty + free qty)
        BigDecimal bdPurchaseValue = bdPurchaseRate.multiply(bdQty.add(bdFreeQty)); // purchase rate * (qty + free qty)

        // Assign calculated values for BillItemFinanceDetails
        // Since discounts, tax, expenses are zero: net rate = gross rate, net value = gross value
        lineBillItem.getBillItemFinanceDetails().setLineNetRate(bdPurchaseRate);
        lineBillItem.getBillItemFinanceDetails().setLineGrossRate(bdPurchaseRate);
        lineBillItem.getBillItemFinanceDetails().setGrossRate(bdPurchaseRate);

        lineBillItem.getBillItemFinanceDetails().setLineNetTotal(bdNetValue);
        lineBillItem.getBillItemFinanceDetails().setLineGrossTotal(bdGrossValue);
        lineBillItem.getBillItemFinanceDetails().setGrossTotal(bdGrossValue);

        lineBillItem.getBillItemFinanceDetails().setQuantity(bdQty);
        lineBillItem.getBillItemFinanceDetails().setFreeQuantity(bdFreeQty);

        // Calculate quantity by units (for AMPP items)
        BigDecimal quantityByUnits;
        if (lineBillItem.getItem() instanceof Ampp) {
            quantityByUnits = bdQty.multiply(bdUnitsPerPack);
        } else {
            quantityByUnits = bdQty;
        }
        lineBillItem.getBillItemFinanceDetails().setQuantityByUnits(quantityByUnits);

        // Calculate free quantity by units (for AMPP items)
        BigDecimal freeQuantityByUnits;
        if (lineBillItem.getItem() instanceof Ampp) {
            freeQuantityByUnits = bdFreeQty.multiply(bdUnitsPerPack);
        } else {
            freeQuantityByUnits = bdFreeQty;
        }
        lineBillItem.getBillItemFinanceDetails().setFreeQuantityByUnits(freeQuantityByUnits);

        lineBillItem.getBillItemFinanceDetails().setValueAtPurchaseRate(bdPurchaseValue);
        lineBillItem.getBillItemFinanceDetails().setValueAtRetailRate(bdRetailValue);

        // Set costing values to zero (not relevant for purchase orders)
        lineBillItem.getBillItemFinanceDetails().setLineCost(BigDecimal.ZERO);
        lineBillItem.getBillItemFinanceDetails().setLineCostRate(BigDecimal.ZERO);
        lineBillItem.getBillItemFinanceDetails().setValueAtCostRate(BigDecimal.ZERO);

        // Set audit fields for BillItemFinanceDetails
        if (lineBillItem.getBillItemFinanceDetails().getId() == null) {
            lineBillItem.getBillItemFinanceDetails().setCreatedAt(new Date());
            // Note: BillItemFinanceDetails may not have setCreater method, skip if not available
        }

        // Update pharmaceuticalBillItem quantities and rates
        double quantity = bdQty.doubleValue();
        double freeQuantity = bdFreeQty.doubleValue();

        if (lineBillItem.getItem() instanceof Ampp) {
            // For AMPP items, billItemFinanceDetails stores packs, convert to units
            double unitsPerPack = bdUnitsPerPack.doubleValue();
            lineBillItem.getPharmaceuticalBillItem().setQty(quantity * unitsPerPack);
            lineBillItem.getPharmaceuticalBillItem().setFreeQty(freeQuantity * unitsPerPack);

            lineBillItem.getPharmaceuticalBillItem().setPurchaseRate(bdPurchaseRate.doubleValue() / unitsPerPack);
            lineBillItem.getPharmaceuticalBillItem().setPurchaseRatePack(bdPurchaseRate.doubleValue());
            lineBillItem.getPharmaceuticalBillItem().setPurchaseValue(bdPurchaseValue.doubleValue());

            lineBillItem.getPharmaceuticalBillItem().setRetailRate(bdRetailRate.doubleValue() / unitsPerPack);
            lineBillItem.getPharmaceuticalBillItem().setRetailRatePack(bdRetailRate.doubleValue());
            lineBillItem.getPharmaceuticalBillItem().setRetailRateInUnit(bdRetailRate.doubleValue() / unitsPerPack);
            lineBillItem.getPharmaceuticalBillItem().setRetailValue(bdRetailValue.doubleValue());

        } else {
            // For AMP items, quantities are already in units
            lineBillItem.getPharmaceuticalBillItem().setQty(quantity);
            lineBillItem.getPharmaceuticalBillItem().setFreeQty(freeQuantity);

            lineBillItem.getPharmaceuticalBillItem().setPurchaseRate(bdPurchaseRate.doubleValue());
            lineBillItem.getPharmaceuticalBillItem().setPurchaseRatePack(bdPurchaseRate.doubleValue());
            lineBillItem.getPharmaceuticalBillItem().setPurchaseValue(bdPurchaseValue.doubleValue());

            lineBillItem.getPharmaceuticalBillItem().setRetailRate(bdRetailRate.doubleValue());
            lineBillItem.getPharmaceuticalBillItem().setRetailRatePack(bdRetailRate.doubleValue());
            lineBillItem.getPharmaceuticalBillItem().setRetailRateInUnit(bdRetailRate.doubleValue());
            lineBillItem.getPharmaceuticalBillItem().setRetailValue(bdRetailValue.doubleValue());
        }

        lineBillItem.getPharmaceuticalBillItem().setCostRate(0.0); // Not relevant for purchase orders
        lineBillItem.getPharmaceuticalBillItem().setCostRatePack(0.0); // Not relevant for purchase orders  
        lineBillItem.getPharmaceuticalBillItem().setCostValue(0.0); // Not relevant for purchase orders

        // Set audit fields for PharmaceuticalBillItem
        if (lineBillItem.getPharmaceuticalBillItem().getId() == null) {
            lineBillItem.getPharmaceuticalBillItem().setCreatedAt(new Date());
            lineBillItem.getPharmaceuticalBillItem().setCreater(getSessionController().getLoggedUser());
        }

        // Update BillItem values - always record as user entered (no pack/unit conversion)
        lineBillItem.setQty(bdQty.doubleValue()); // User entered quantity (packs for AMPP, units for AMP)

        lineBillItem.setRate(bdPurchaseRate.doubleValue()); // User entered rate (rate per pack for AMPP, rate per unit for AMP)
        lineBillItem.setNetRate(bdPurchaseRate.doubleValue()); // Net rate = gross rate (no discount)

        lineBillItem.setNetValue(bdNetValue.doubleValue()); // User entered rate × user entered quantity
        lineBillItem.setGrossValue(bdGrossValue.doubleValue()); // Same as net value (no discount)

        // Set audit fields for BillItem
        if (lineBillItem.getId() == null) {
            lineBillItem.setCreatedAt(new Date());
            lineBillItem.setCreater(getSessionController().getLoggedUser());
        }
    }

    public void displayItemDetails(BillItem bi) {
        getPharmacyController().fillItemDetails(bi.getItem());
        itemHistoryVisible = true;
    }

    public void closeItemHistory() {
        itemHistoryVisible = false;
    }

    public boolean isItemHistoryVisible() {
        return itemHistoryVisible;
    }

    public void setItemHistoryVisible(boolean itemHistoryVisible) {
        this.itemHistoryVisible = itemHistoryVisible;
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
        BillItemFinanceDetails financeDetails = billItem.getBillItemFinanceDetails();
        financeDetails.setUnitsPerPack(getUnitsPerPack(billItem.getItem()));
        financeDetails.setLineGrossRate(BigDecimal.valueOf(purchaseRate));
        financeDetails.setLineNetRate(financeDetails.getLineGrossRate());
        financeDetails.setRetailSaleRate(BigDecimal.valueOf(retailRate));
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

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public void saveBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    private void syncBillItemsCollectionFromDatabase() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for syncBillItemsCollectionFromDatabase — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    private void createAndAssignBillNumber() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createAndAssignBillNumber — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void finalizeBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for finalizeBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateBillTotals)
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
    public void saveBillComponent() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillComponent — see lower::lir's module docs");
    }

    private void resyncPharmaceuticalBillItemIfEmpty(BillItem b) {
        if (b == null || b.isRetired() || b.getBillItemFinanceDetails() == null) {
            return;
        }
        PharmaceuticalBillItem pbi = b.getPharmaceuticalBillItem();
        if (pbi.getQty() != 0 || pbi.getFreeQty() != 0) {
            return;
        }
        BigDecimal qtyByUnits = b.getBillItemFinanceDetails().getQuantityByUnits();
        BigDecimal freeQtyByUnits = b.getBillItemFinanceDetails().getFreeQuantityByUnits();
        boolean financeDetailsHaveQty = (qtyByUnits != null && qtyByUnits.compareTo(BigDecimal.ZERO) > 0)
                || (freeQtyByUnits != null && freeQtyByUnits.compareTo(BigDecimal.ZERO) > 0);
        if (financeDetailsHaveQty) {
            calculateLineValues(b);
        }
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public void finalizeBillComponent() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for finalizeBillComponent — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public void addAllSupplierItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addAllSupplierItems — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public void addAllSupplierItemsBelowRol() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addAllSupplierItemsBelowRol — see lower::lir's module docs");
    }

    private boolean isAuthorized(String action, String requiredPrivilege) {
        if (webUserController == null || sessionController == null) {
            LOGGER.log(Level.SEVERE, "Authorization failed - missing controllers: action={0}, userId=null, billId={1}",
                    new Object[]{action, currentBill != null ? currentBill.getId() : "null"});
            return false;
        }

        if (!webUserController.hasPrivilege(requiredPrivilege)) {
            Long userId = sessionController.getLoggedUser() != null ? sessionController.getLoggedUser().getId() : null;
            Long billId = currentBill != null ? currentBill.getId() : null;

            LOGGER.log(Level.WARNING, "SECURITY: Unauthorized Purchase Order access attempt - action={0}, userId={1}, billId={2}, requiredPrivilege={3}",
                    new Object[]{action, userId, billId, requiredPrivilege});

            JsfUtil.addErrorMessage("You don't have permission to " + action.toLowerCase() + " purchase order requests.");
            return false;
        }

        return true;
    }

    // TODO(body: retention_calls_stubbed_member:saveRequestWithoutMessage)
    public void saveRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    private synchronized boolean saveRequestWithoutMessage() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveRequestWithoutMessage — see lower::lir's module docs");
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

    // TODO(body: retention_calls_stubbed_member:finalizeBill)
    public synchronized void finalizeRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for finalizeRequest — see lower::lir's module docs");
    }

    private double calculateTotalBillItemsCount(List<BillItem> billItems) {
        double total = 0d;
        if (billItems == null) {
            return total;
        }
        for (BillItem b : billItems) {
            BigDecimal qUnits = (b.getBillItemFinanceDetails() != null && b.getBillItemFinanceDetails().getQuantityByUnits() != null)
                    ? b.getBillItemFinanceDetails().getQuantityByUnits() : BigDecimal.ZERO;
            BigDecimal fqUnits = (b.getBillItemFinanceDetails() != null && b.getBillItemFinanceDetails().getFreeQuantityByUnits() != null)
                    ? b.getBillItemFinanceDetails().getFreeQuantityByUnits() : BigDecimal.ZERO;
            BigDecimal totalUnits = qUnits.add(fqUnits);
            if (totalUnits.compareTo(BigDecimal.ZERO) > 0) {
                total += totalUnits.doubleValue();
            }
        }
        return total;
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

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private String generatePurchaseOrderHtml() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePurchaseOrderHtml — see lower::lir's module docs");
    }

    private boolean allBillItemsValid(List<BillItem> items) {
        if (items == null || items.isEmpty()) {
            return false;
        }
        for (BillItem bi : items) {
            BillItemFinanceDetails fd = bi.getBillItemFinanceDetails();
            if (fd == null) {
                return false;
            }
            BigDecimal qtyUnits = fd.getQuantityByUnits() != null
                    ? fd.getQuantityByUnits() : BigDecimal.ZERO;
            BigDecimal freeUnits = fd.getFreeQuantityByUnits() != null
                    ? fd.getFreeQuantityByUnits() : BigDecimal.ZERO;
            BigDecimal totalUnits = qtyUnits.add(freeUnits);
            // Require at least one atomic unit (e.g., tablet)
            if (totalUnits.compareTo(BigDecimal.ONE) < 0) {
                return false;
            }
            BigDecimal rate = fd.getLineGrossRate();
            if (rate == null || rate.compareTo(BigDecimal.valueOf(MIN_PURCHASE_RATE)) < 0) {
                return false;
            }
        }
        return true;
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public void calculateBillTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateBillTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentBill)
    public void setInsListener() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setInsListener — see lower::lir's module docs");
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public ItemFacade getItemFacade() {
        return itemFacade;
    }

    public void setItemFacade(ItemFacade itemFacade) {
        this.itemFacade = itemFacade;
    }

    // TODO(body: retention_calls_stubbed_member:getEnumValueByKey)
    public Bill getCurrentBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCurrentBill — see lower::lir's module docs");
    }

    public void setCurrentBill(Bill currentBill) {
        this.currentBill = currentBill;
    }

    public Long getBillId() {
        return billId;
    }

    public void setBillId(Long billId) {
        this.billId = billId;
        if (billId != null) {
            this.currentBill = billFacade.find(billId);
        }
    }

    private BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    private PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    private PharmacyController getPharmacyController() {
        return pharmacyController;
    }

    public List<BillItem> getSelectedBillItems() {
        return selectedBillItems;
    }

    public void setSelectedBillItems(List<BillItem> selectedBillItems) {
        this.selectedBillItems = selectedBillItems;
    }

    public ItemController getItemController() {
        return itemController;
    }

    public void setItemController(ItemController itemController) {
        this.itemController = itemController;
    }

    public BillItem getCurrentBillItem() {
        if (currentBillItem == null) {
            currentBillItem = new BillItem();
            PharmaceuticalBillItem ph = new PharmaceuticalBillItem();
            currentBillItem.setPharmaceuticalBillItem(ph);
            ph.setBillItem(currentBillItem);
        }
        return currentBillItem;
    }

    public void setCurrentBillItem(BillItem currentBillItem) {
        this.currentBillItem = currentBillItem;
    }

    public List<BillItem> getBillItems() {
        if (billItems == null) {
            billItems = new ArrayList<>();
        }
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public PaymentMethodData getPaymentMethodData() {
        return paymentMethodData;
    }

    public void setPaymentMethodData(PaymentMethodData paymentMethodData) {
        this.paymentMethodData = paymentMethodData;
    }

    public double getTotalBillItemsCount() {
        return totalBillItemsCount;
    }

    public void setTotalBillItemsCount(double totalBillItemsCount) {
        this.totalBillItemsCount = totalBillItemsCount;
    }

    public EmailFacade getEmailFacade() {
        return emailFacade;
    }

    public void setEmailFacade(EmailFacade emailFacade) {
        this.emailFacade = emailFacade;
    }

    public EmailManagerEjb getEmailManagerEjb() {
        return emailManagerEjb;
    }

    public void setEmailManagerEjb(EmailManagerEjb emailManagerEjb) {
        this.emailManagerEjb = emailManagerEjb;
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
        PageMetadata metadata = new PageMetadata("pharmacy/pharmacy_purhcase_order_request", "Pharmacy Purchase Order Request", "Create and manage pharmacy purchase order requests to suppliers", "PurchaseOrderRequestController");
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
