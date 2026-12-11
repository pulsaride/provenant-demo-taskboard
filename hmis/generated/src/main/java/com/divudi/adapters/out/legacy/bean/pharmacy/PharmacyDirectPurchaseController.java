package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.ItemController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.adapters.out.legacy.core.data.dataStructure.BillListWithTotals;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.core.data.dataStructure.PharmacyStockRow;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillFinanceDetails;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.BillNumber;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.adapters.out.legacy.core.facade.AmpFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.domain.core.util.BigDecimalUtil;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillEjb;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.CashTransactionBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyCalculation;
import com.divudi.adapters.out.legacy.service.PaymentService;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyCostingService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.math.BigDecimal;
import java.math.MathContext;
import java.math.RoundingMode;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.domain.bean.pharmacy.PurchaseValueRate;

// TODO(field: ejb_reference_not_carried: directPurchaseApprovingService: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PharmacyDirectPurchaseController implements Serializable {

    public PharmacyDirectPurchaseController() {
    }

    private BilledBill bill;

    private List<BillItem> billItems;

    private BillItem currentBillItem;

    private BillItem editingBillItem;

    private boolean printPreview;

    private boolean showAllBillFormats = false;

    private BillItem currentExpense;

    private List<BillItem> billExpenses;

    private String warningMessage;

    private boolean draftMode;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private AmpFacade ampFacade;

    @Autowired
    @Lazy
    BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    BillEjb billEjb;

    @Autowired
    @Lazy
    PaymentService paymentService;

    @Autowired
    @Lazy
    PharmacyCostingService pharmacyCostingService;

    @Autowired
    @Lazy
    com.divudi.adapters.out.legacy.service.BillService billService;

    @Inject
    private SessionController sessionController;

    @Inject
    PharmacyCalculation pharmacyBillBean;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    PageMetadataRegistry pageMetadataRegistry;

    @Inject
    ConfigOptionController configOptionController;

    @Inject
    private PharmacyController pharmacyController;

    @Inject
    private ItemController itemController;

    double saleRate;

    double wsRate;

    AmpController ampController;

    Institution institution;

    Department department;

    Date fromDate;

    Date toDate;

    List<PharmacyStockRow> rows;

    BillListWithTotals billListWithTotals;

    private double billItemsTotalQty;

    private PaymentMethodData paymentMethodData;

    private Institution site;

    private Institution toInstitution;

    private PaymentMethod paymentMethod;

    private String lastAutoBatch;

    private BillItem lastAutoBatchOwner;

    private Date editDoe;

    private String editBatch;

    private String editLastAutoBatch;

    @Autowired
    @Lazy
    CashTransactionBean cashTransactionBean;
    // TODO(methods_dropped_legacy_signature: getEditPurchaseRateConverter, onItemSelect, onExpenseItemSelect)

    public String navigateToStartNewDirectPurchaseBill() {
        prepareForNewDIrectPurchaseBill();
        draftMode = false;
        return "/pharmacy/direct_purchase?faces-redirect=true";
    }

    public String navigateToStartNewDirectPurchaseDraft() {
        prepareForNewDIrectPurchaseBill();
        draftMode = true;
        return "/pharmacy/direct_purchase?faces-redirect=true";
    }

    public String loadDraftForEditing(com.divudi.core.entity.Bill draft) {
        if (draft == null) {
            com.divudi.adapters.out.legacy.core.util.JsfUtil.addErrorMessage("No draft selected");
            return null;
        }
        com.divudi.core.entity.Bill freshBill = billService.reloadBill(draft);
        if (freshBill == null) {
            com.divudi.adapters.out.legacy.core.util.JsfUtil.addErrorMessage("Draft bill could not be loaded");
            return null;
        }
        prepareForNewDIrectPurchaseBill();
        bill = (com.divudi.core.entity.BilledBill) freshBill;
        java.util.Map<String, Object> params = new java.util.HashMap<>();
        params.put("billId", freshBill.getId());
        billItems = billItemFacade.findByJpql(
            "SELECT bi FROM BillItem bi WHERE bi.bill.id = :billId AND bi.retired = false ORDER BY bi.searialNo",
            params);
        String expJpql = "SELECT be FROM BillItem be WHERE be.expenseBill.id = :billId AND be.retired = false ORDER BY be.searialNo";
        billExpenses = billItemFacade.findByJpql(expJpql, params);
        draftMode = true;
        printPreview = false;
        return "/pharmacy/direct_purchase?faces-redirect=true";
    }

    public void prepareForNewDIrectPurchaseBill() {
        printPreview = false;
        currentBillItem = null;
        if (bill != null) {
            bill.setDepartmentType(null);
        }
        bill = null;
        billItems = null;
        billExpenses = null;
        currentExpense = null;
        warningMessage = null;
    }

    private void recalculateProfitMarginsForAllItems() {
        if (getBillItems() == null || getBillItems().isEmpty()) {
            return;
        }

        for (BillItem item : getBillItems()) {
            if (item != null && item.getBillItemFinanceDetails() != null) {
                // Recalculate profit margin using the updated total cost (which includes distributed discount)
                BigDecimal profitMargin = calculateProfitMarginForPurchasesBigDecimal(item);
                item.getBillItemFinanceDetails().setProfitMargin(profitMargin);
            }
        }
    }

    public void addItem() {
        Item item = getCurrentBillItem().getItem();
        BillItemFinanceDetails f = getCurrentBillItem().getBillItemFinanceDetails();
        PharmaceuticalBillItem pbi = getCurrentBillItem().getPharmaceuticalBillItem();

        if (item == null) {
            JsfUtil.addErrorMessage("Please select an item");
            return;
        }

        // Auto-set department type if not already set
        if (getBill().getDepartmentType() == null) {
            if (item.getDepartmentType() != null) {
                getBill().setDepartmentType(item.getDepartmentType());
            } else {
                getBill().setDepartmentType(DepartmentType.Pharmacy);
            }
        }

        // Validate item's department type matches bill's department type
        if (getBill().getDepartmentType() != null) {
            DepartmentType itemDepartmentType = item.getDepartmentType();

            if (itemDepartmentType != null && !itemDepartmentType.equals(getBill().getDepartmentType())) {
                JsfUtil.addErrorMessage("Cannot add items from different department types. "
                        + "Bill is set for " + getBill().getDepartmentType().getLabel()
                        + " items, but you are trying to add a " + itemDepartmentType.getLabel() + " item.");
                return;
            }

            // Verify department type is allowed
            List<DepartmentType> allowedTypes = sessionController.getAvailableDepartmentTypesForPharmacyTransactions();
            if (allowedTypes == null || !allowedTypes.contains(getBill().getDepartmentType())) {
                JsfUtil.addErrorMessage("Items are not allowed for the selected department type: " + getBill().getDepartmentType().getLabel());
                return;
            }
        }

        // ChatGPT contributed
        boolean allowAddingDirectPurchaseItemsWhenNormalQuantityIsZeroAndFreeQuantityIsPresent
                = configOptionApplicationController.getBooleanValueByKey(
                        "Allow Adding Direct Purchase Items When Normal Quantity Is Zero And Free Quantity Is Present",
                        false
                );

        if (f == null || pbi == null) {
            JsfUtil.addErrorMessage("Invalid internal structure. Cannot proceed.");
            return;
        }

        // Quantity validation according to configuration
        // Common: disallow negative quantities
        if (BigDecimalUtil.isNegative(f.getQuantity())) {
            JsfUtil.addErrorMessage("Quantity cannot be negative");
            return;
        }
        if (BigDecimalUtil.isNegative(f.getFreeQuantity())) {
            JsfUtil.addErrorMessage("Free quantity cannot be negative");
            return;
        }
        if (allowAddingDirectPurchaseItemsWhenNormalQuantityIsZeroAndFreeQuantityIsPresent) {
            // Option true: require either quantity or free quantity to be present
            boolean hasQty = BigDecimalUtil.isPositive(f.getQuantity());
            boolean hasFree = BigDecimalUtil.isPositive(f.getFreeQuantity());
            if (!(hasQty || hasFree)) {
                JsfUtil.addErrorMessage("Please enter quantity or free quantity");
                return;
            }
        } else {
            // Option false: require quantity > 0; ignore free quantity
            if (!BigDecimalUtil.isPositive(f.getQuantity())) {
                JsfUtil.addErrorMessage("Please enter quantity");
                return;
            }
        }

        if (f.getLineGrossRate() == null || BigDecimalUtil.isNegative(f.getLineGrossRate())) {
            JsfUtil.addErrorMessage("Please enter a valid purchase rate (negative values not allowed)");
            return;
        }

        if (BigDecimalUtil.isNullOrZero(f.getRetailSaleRatePerUnit()) || BigDecimalUtil.isNegative(f.getRetailSaleRatePerUnit())) {
            JsfUtil.addErrorMessage("Please enter the sale rate");
            return;
        }

        // Issue #21635 / #13103 / #21837: block a retail rate below the purchase rate (selling
        // at a loss) unless config allows it (clearance / loss-leader pricing). Normalize AMPP
        // pack rates to per-unit before comparing.
        if (!isAllowRetailRateBelowPurchaseRate() && isRetailRateBelowPurchaseRate(item, f)) {
            JsfUtil.addErrorMessage("Retail rate is below the purchase rate. Enable 'Allow Retail Rate Below Purchase Rate in Pharmacy Purchasing' to proceed.");
            return;
        }

        if (pbi.getDoe() == null) {
            JsfUtil.addErrorMessage("Please set the date of expiry");
            return;
        }

        // Check if expired items are allowed (for stock upload scenarios)
        boolean allowExpiredItems = configOptionApplicationController.getBooleanValueByKey(
                "Allow Expired Items in Direct Purchase Stock Upload", false);

        if (!allowExpiredItems && pbi.getDoe() != null) {
            if (pbi.getDoe().getTime() < Calendar.getInstance().getTimeInMillis()) {
                JsfUtil.addErrorMessage("Check Date of Expiry");
                return;
            }
        }
        // Setup basic quantity and rate fields for AMP/AMPP handling
        BigDecimal qty = BigDecimalUtil.valueOrZero(f.getQuantity());

        // Ensure free quantity is properly initialized when left blank
        if (f.getFreeQuantity() == null) {
            f.setFreeQuantity(BigDecimal.ZERO);
        }
        BigDecimal freeQty = BigDecimalUtil.valueOrZero(f.getFreeQuantity());

        if (!BigDecimalUtil.isPositive(qty) && BigDecimalUtil.isPositive(freeQty)
                && !BigDecimalUtil.isPositive(f.getLineGrossRate())) {
            JsfUtil.addWarningMessage("No purchase rate on this free-only item. Its free value will be zero. Enter a purchase rate if you know it.");
        }

        if (item instanceof Ampp) {
            // AMPP: User enters packs, need to set units per pack and quantity by units
            BigDecimal unitsPerPack = Optional.ofNullable(f.getUnitsPerPack()).orElse(BigDecimal.ONE);
            if (unitsPerPack.compareTo(BigDecimal.ZERO) <= 0) {
                unitsPerPack = BigDecimal.valueOf(item.getDblValue() > 0 ? item.getDblValue() : 1);
                f.setUnitsPerPack(unitsPerPack);
            }

            f.setQuantityByUnits(BigDecimalUtil.multiply(qty, unitsPerPack));
            f.setFreeQuantityByUnits(BigDecimalUtil.multiply(freeQty, unitsPerPack));
            f.setTotalQuantityByUnits(BigDecimalUtil.add(f.getQuantityByUnits(), f.getFreeQuantityByUnits()));

            // For AMPP, only set grossRate from lineGrossRate if grossRate is null or zero
            // grossRate will be calculated elsewhere from bill components
            BigDecimal existingGrossRate = BigDecimalUtil.valueOrZero(f.getGrossRate());
            if (existingGrossRate.compareTo(BigDecimal.ZERO) == 0) {
                f.setGrossRate(f.getLineGrossRate());
            }

            // Set netRate from lineNetRate if netRate is null or zero
            BigDecimal existingNetRate = BigDecimalUtil.valueOrZero(f.getNetRate());
            if (existingNetRate.compareTo(BigDecimal.ZERO) == 0) {
                f.setNetRate(f.getLineNetRate());
            }

            // Set retail rates
            if (f.getRetailSaleRatePerUnit() != null) {
                f.setRetailSaleRate(BigDecimalUtil.multiply(f.getRetailSaleRatePerUnit(), unitsPerPack));
            }
        } else {
            // AMP: User enters units, everything is unit-based
            f.setUnitsPerPack(BigDecimal.ONE);
            f.setQuantityByUnits(qty);
            f.setFreeQuantityByUnits(freeQty);
            f.setTotalQuantityByUnits(BigDecimalUtil.add(qty, freeQty));

            // For AMP, only set grossRate from lineGrossRate if grossRate is null or zero
            // grossRate will be calculated elsewhere from bill components
            BigDecimal existingGrossRate = BigDecimalUtil.valueOrZero(f.getGrossRate());
            if (existingGrossRate.compareTo(BigDecimal.ZERO) == 0) {
                f.setGrossRate(f.getLineGrossRate());
            }

            // Set netRate from lineNetRate if netRate is null or zero
            BigDecimal existingNetRate = BigDecimalUtil.valueOrZero(f.getNetRate());
            if (existingNetRate.compareTo(BigDecimal.ZERO) == 0) {
                f.setNetRate(f.getLineNetRate());
            }

            f.setRetailSaleRate(f.getRetailSaleRatePerUnit());
        }

        // Set PharmaceuticalBillItem basic values - calculations will be done by calculateItemTotals()
        pbi.setQty(BigDecimalUtil.valueOrZero(f.getQuantityByUnits()).doubleValue());
        pbi.setFreeQty(BigDecimalUtil.valueOrZero(f.getFreeQuantityByUnits()).doubleValue());

        if (item instanceof Ampp) {
            pbi.setQtyPacks(BigDecimalUtil.valueOrZero(f.getQuantity()).doubleValue());
            // Use null-safe free quantity to avoid NPEs
            pbi.setFreeQtyPacks(BigDecimalUtil.valueOrZero(f.getFreeQuantity()).doubleValue());
            pbi.setPurchaseRatePack(BigDecimalUtil.valueOrZero(f.getLineNetRate()).doubleValue());
            pbi.setRetailRatePack(BigDecimalUtil.valueOrZero(f.getRetailSaleRate()).doubleValue());
        } else {
            pbi.setQtyPacks(BigDecimalUtil.valueOrZero(f.getQuantityByUnits()).doubleValue());
            pbi.setFreeQtyPacks(BigDecimalUtil.valueOrZero(f.getFreeQuantityByUnits()).doubleValue());
            pbi.setPurchaseRatePack(BigDecimalUtil.valueOrZero(f.getLineNetRate()).doubleValue());
            pbi.setRetailRatePack(BigDecimalUtil.valueOrZero(f.getRetailSaleRatePerUnit()).doubleValue());
        }

        // Set basic rates - will be recalculated by calculateItemTotals()
        if (item instanceof Ampp) {
            // For AMPP: netRate is pack price, but purchaseRate should be unit price
            BigDecimal unitsPerPack = BigDecimalUtil.valueOrZero(f.getUnitsPerPack());
            if (unitsPerPack.compareTo(BigDecimal.ZERO) == 0) {
                unitsPerPack = BigDecimal.ONE; // Avoid division by zero
            }
            BigDecimal unitPurchaseRate = BigDecimalUtil.valueOrZero(f.getNetRate()).divide(unitsPerPack, 4, RoundingMode.HALF_UP);
            pbi.setPurchaseRate(unitPurchaseRate.doubleValue());
        } else {
            // For AMP: netRate is already unit price
            pbi.setPurchaseRate(BigDecimalUtil.valueOrZero(f.getNetRate()).doubleValue());
        }
        pbi.setRetailRate(BigDecimalUtil.valueOrZero(f.getRetailSaleRatePerUnit()).doubleValue());
        pbi.setRetailRateInUnit(BigDecimalUtil.valueOrZero(f.getRetailSaleRatePerUnit()).doubleValue());

        // Set BillItem basic rate fields - calculations will be done by calculateItemTotals()
        getCurrentBillItem().setRate(BigDecimalUtil.valueOrZero(f.getLineGrossRate()).doubleValue());
        getCurrentBillItem().setQty(BigDecimalUtil.valueOrZero(f.getQuantity()).doubleValue());

        // Calculate item totals using internal logic
        calculateItemTotals(getCurrentBillItem());
        // The typed purchase value only drives the entry row (issue #22864); an added line is edited by rate
        f.setEnteredLineGrossTotal(null);

        getCurrentBillItem().setSearialNo(getBillItems().size());
        getBillItems().add(currentBillItem);

        currentBillItem = null;
        // Calculate bill totals using internal methods
        calculateBillTotalsFromItems();

        // Distribute bill-level adjustments proportionally to line items
        distributeProportionalBillValuesToItems();

        // Recalculate profit margins after distributions have been applied
        recalculateProfitMarginsForAllItems();

//        calulateTotalsWhenAddingItemsOldMethod();
    }

    public void onQuantityChange() {
        BillItem bi = currentBillItem;
        if (bi == null || bi.getBillItemFinanceDetails() == null) {
            return;
        }

        // Validate integer-only quantity if configuration is enabled
        if (configOptionController.getBooleanValueByKey("Pharmacy Purchase - Quantity Must Be Integer", true)) {
            BigDecimal qty = bi.getBillItemFinanceDetails().getQuantity();
            if (qty != null && qty.remainder(BigDecimal.ONE).compareTo(BigDecimal.ZERO) != 0) {
                bi.getBillItemFinanceDetails().setQuantity(BigDecimal.ZERO);
                calculateItemTotals(bi);
                JsfUtil.addErrorMessage("Please enter only whole numbers (integers) for quantity. Decimal values are not allowed.");
                return;
            }
        }

        // Recalculate item totals when quantity changes. When a total purchase value was typed
        // (issue #22864) the purchase rate is derived from it again inside calculateItemTotals.
        if (bi.getBillItemFinanceDetails().getEnteredLineGrossTotal() != null
                && !BigDecimalUtil.isPositive(bi.getBillItemFinanceDetails().getQuantity())) {
            JsfUtil.addErrorMessage("Enter a quantity greater than zero so that the purchase rate can be calculated from the purchase value.");
        }
        calculateItemTotals(bi);
    }

    public void onFreeQuantityChange() {
        BillItem bi = currentBillItem;
        if (bi == null || bi.getBillItemFinanceDetails() == null) {
            return;
        }

        // Ensure free quantity is properly initialized when left blank
        BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
        if (f.getFreeQuantity() == null) {
            f.setFreeQuantity(BigDecimal.ZERO);
        }

        // Validate integer-only free quantity if configuration is enabled
        if (configOptionController.getBooleanValueByKey("Pharmacy Purchase - Quantity Must Be Integer", true)) {
            BigDecimal freeQty = f.getFreeQuantity();
            if (freeQty != null && freeQty.remainder(BigDecimal.ONE).compareTo(BigDecimal.ZERO) != 0) {
                f.setFreeQuantity(BigDecimal.ZERO);
                calculateItemTotals(bi);
                JsfUtil.addErrorMessage("Please enter only whole numbers (integers) for free quantity. Decimal values are not allowed.");
                return;
            }
        }

        // Recalculate item totals when free quantity changes
        calculateItemTotals(bi);
    }

    public void onLineGrossRateChange() {
        BillItem bi = currentBillItem;
        if (bi == null || bi.getBillItemFinanceDetails() == null) {
            return;
        }
        BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
        if (f.getEnteredLineGrossTotal() != null) {
            // The rate box shows the derived rate with 2 decimals, so leaving the box without
            // touching it sends back that rounded text. Only a different rate is a real edit.
            if (!PurchaseValueRate.isRateUntouched(f.getEnteredLineGrossTotal(), f.getQuantity(), f.getLineGrossRate())) {
                // The user typed their own rate, so the rate wins and the value follows it
                f.setEnteredLineGrossTotal(null);
            }
        }
        // Recalculate item totals when purchase rate changes
        calculateItemTotals(bi);
    }

    public void onPurchaseValueChange() {
        BillItem bi = currentBillItem;
        if (bi == null || bi.getBillItemFinanceDetails() == null || !isPurchaseValueEntryEnabled()) {
            return;
        }
        BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
        BigDecimal value = f.getLineGrossTotal();
        if (value == null) {
            // Box cleared: go back to rate entry without an error.
            f.setEnteredLineGrossTotal(null);
            calculateItemTotals(bi);
            return;
        }
        if (BigDecimalUtil.isNegative(value)) {
            f.setEnteredLineGrossTotal(null);
            calculateItemTotals(bi);
            JsfUtil.addErrorMessage("Please enter a valid purchase value (negative values not allowed)");
            return;
        }
        if (!BigDecimalUtil.isPositive(f.getQuantity())) {
            f.setEnteredLineGrossTotal(null);
            calculateItemTotals(bi);
            JsfUtil.addErrorMessage("Enter the quantity first. The purchase rate cannot be calculated from the purchase value without a quantity.");
            return;
        }
        f.setEnteredLineGrossTotal(value);
        calculateItemTotals(bi);
    }

    public boolean isPurchaseValueEntryEnabled() {
        return configOptionApplicationController.getBooleanValueByKey("Allow Entering Total Purchase Value to Calculate the Purchase Rate in Direct Purchase and GRN Costing", false);
    }

    // getPurchaseMoneyConverter() not reproduced: its real signature needs a view class the run does not emit (com.divudi.bean.pharmacy.PurchaseMoneyDisplayConverter) — no equivalent in the target stack.

    // getPurchaseValueConverter() not reproduced: its real signature needs a view class the run does not emit (com.divudi.bean.pharmacy.PurchaseMoneyDisplayConverter) — no equivalent in the target stack.

    // getEditPurchaseRateConverter() not reproduced: its real signature needs jakarta.faces.convert.Converter — no equivalent in the target stack.

    public void onLineDiscountRateChange() {
        BillItem bi = currentBillItem;
        if (bi == null || bi.getBillItemFinanceDetails() == null) {
            return;
        }
        // Recalculate item totals when discount rate changes
        calculateItemTotals(bi);
    }

    public void onRetailSaleRateChange() {
        if (currentBillItem == null) {
            return;
        }

        BillItemFinanceDetails f = currentBillItem.getBillItemFinanceDetails();
        if (f == null || f.getRetailSaleRate() == null) {
            return;
        }

        Item item = currentBillItem.getItem();
        if (item instanceof Ampp) {
            double dblVal = item.getDblValue();
            BigDecimal unitsPerPack = dblVal > 0.0 ? BigDecimal.valueOf(dblVal) : BigDecimal.ONE;
            f.setRetailSaleRatePerUnit(f.getRetailSaleRate().divide(unitsPerPack, MathContext.DECIMAL64));
        } else {
            f.setRetailSaleRatePerUnit(f.getRetailSaleRate());
        }

        // Recalculate item totals when retail rate changes
        calculateItemTotals(currentBillItem);
    }

    public void onWholesaleRateChange() {
        if (currentBillItem == null) {
            return;
        }

        BillItemFinanceDetails f = currentBillItem.getBillItemFinanceDetails();
        if (f == null || f.getWholesaleRate() == null) {
            return;
        }

        Item item = currentBillItem.getItem();
        if (item instanceof Ampp) {
            double dblVal = item.getDblValue();
            BigDecimal unitsPerPack = dblVal > 0.0 ? BigDecimal.valueOf(dblVal) : BigDecimal.ONE;
            f.setWholesaleRatePerUnit(f.getWholesaleRate().divide(unitsPerPack, MathContext.DECIMAL64));
        } else {
            f.setWholesaleRatePerUnit(f.getWholesaleRate());
        }

        // Recalculate item totals when wholesale rate changes
        calculateItemTotals(currentBillItem);
    }

    public List<BillItem> getBillExpenses() {
        if (billExpenses == null) {
            billExpenses = new ArrayList<>();
        }
        return billExpenses;
    }

    public void setBillExpenses(List<BillItem> billExpenses) {
        this.billExpenses = billExpenses;
    }

    public BillItem getCurrentExpense() {
        if (currentExpense == null) {
            currentExpense = new BillItem();
        }
        return currentExpense;
    }

    public void setCurrentExpense(BillItem currentExpense) {
        this.currentExpense = currentExpense;
    }

    // onItemSelect() not reproduced: its real signature needs org.primefaces.event.SelectEvent — no equivalent in the target stack.

    // onExpenseItemSelect() not reproduced: its real signature needs org.primefaces.event.SelectEvent — no equivalent in the target stack.

    public void updateExpenseCosting(BillItem expense) {
        if (expense == null) {
            return;
        }
        billEjb.updateExpenseCosting(expense, getBill(), getBillItems(), pharmacyCostingService);
    }

    private void recalculateExpenseTotals() {
        Bill bill = getBill(); // Cache the bill reference
        if (bill == null) {
            return;
        }

        double billExpensesConsideredTotal = 0.0;
        double billExpensesNotConsideredTotal = 0.0;
        double billExpensesTotal = 0.0;

        // Calculate totals from bill-level expense BillItems (use Bill entity's list)
        if (bill.getBillExpenses() != null && !bill.getBillExpenses().isEmpty()) {
            for (BillItem expense : bill.getBillExpenses()) {
                billExpensesTotal += expense.getNetValue();
                if (expense.isConsideredForCosting()) {
                    billExpensesConsideredTotal += expense.getNetValue();
                } else {
                    billExpensesNotConsideredTotal += expense.getNetValue();
                }
            }
        }

        // Update the bill's expense totals
        bill.setExpenseTotal(billExpensesTotal);
        bill.setExpensesTotalConsideredForCosting(billExpensesConsideredTotal);
        bill.setExpensesTotalNotConsideredForCosting(billExpensesNotConsideredTotal);

        // Also update BillFinanceDetails if it exists
        if (bill.getBillFinanceDetails() != null) {
            bill.getBillFinanceDetails().setBillExpense(BigDecimal.valueOf(billExpensesTotal));
            bill.getBillFinanceDetails().setBillExpensesConsideredForCosting(BigDecimal.valueOf(billExpensesConsideredTotal));
            bill.getBillFinanceDetails().setBillExpensesNotConsideredForCosting(BigDecimal.valueOf(billExpensesNotConsideredTotal));
        }

        // Recalculate bill totals and distribute adjustments to line items
        calculateBillTotalsFromItems();
        distributeProportionalBillValuesToItems();
    }

    public double calculateProfitMargin(BillItem bi) {
        if (bi == null || bi.getBillItemFinanceDetails() == null) {
            return 0.0;
        }

        BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
        BigDecimal purchaseRatePerUnit;
        BigDecimal retailRatePerUnit = BigDecimalUtil.valueOrZero(f.getRetailSaleRatePerUnit());

        // For AMPP items, convert pack rates to unit rates for profit calculation
        if (bi.getItem() instanceof Ampp) {
            BigDecimal packPurchaseRate = BigDecimalUtil.valueOrZero(f.getNetRate());
            BigDecimal unitsPerPack = BigDecimalUtil.valueOrZero(f.getUnitsPerPack());

            if (unitsPerPack.compareTo(BigDecimal.ZERO) == 0) {
                unitsPerPack = BigDecimal.ONE; // Avoid division by zero
            }

            // Convert pack rate to unit rate for profit calculation
            purchaseRatePerUnit = packPurchaseRate.divide(unitsPerPack, 4, RoundingMode.HALF_UP);
            // DEBUG: Log the values to identify AMPP calculation issue
            // DEBUG: Log the values to identify AMPP calculation issue
            // DEBUG: Log the values to identify AMPP calculation issue
            // DEBUG: Log the values to identify AMPP calculation issue
            // DEBUG: Log the values to identify AMPP calculation issue
        } else {
            // For AMP items, netRate is already per unit
            purchaseRatePerUnit = BigDecimalUtil.valueOrZero(f.getNetRate());

        }

        if (purchaseRatePerUnit.compareTo(BigDecimal.ZERO) == 0) {
            return 0.0;
        }

        // Profit Margin = ((Retail Rate - Purchase Rate) / Purchase Rate) * 100
        BigDecimal profit = retailRatePerUnit.subtract(purchaseRatePerUnit);
        BigDecimal margin = profit.divide(purchaseRatePerUnit, 4, RoundingMode.HALF_UP);
        double result = margin.multiply(BigDecimal.valueOf(100)).doubleValue();


        return result;
    }

    public boolean isProfitMarginExcessive(BillItem ph) {
        if (((ph == null) || (ph.getItem() == null)) || (ph.getItem().getCategory() == null)) {
            return false;
        }
        double margin = calculateProfitMargin(ph);
        return ph.getItem().getCategory().getProfitMargin() > margin;
    }

    public void displayItemDetails(BillItem bi) {
        if ((bi == null) || (bi.getItem() == null)) {
            return;
        }
        pharmacyController.fillItemDetails(bi.getItem());
    }

    public List<PharmacyStockRow> getRows() {
        return rows;
    }

    public Institution getInstitution() {
        if (institution == null) {
            institution = getSessionController().getInstitution();
        }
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
            fromDate = CommonFunctions.getStartOfMonth(new Date());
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

    public PaymentMethod[] getPaymentMethods() {
        return PaymentMethod.values();
    }

    public PharmacyCalculation getPharmacyBillBean() {
        return pharmacyBillBean;
    }

    public void setPharmacyBillBean(PharmacyCalculation pharmacyBillBean) {
        this.pharmacyBillBean = pharmacyBillBean;
    }

    public void setBatch() {
        deriveBatchFromExpiry(getCurrentBillItem());
    }

    public void setEditingBatch() {
        if (editDoe == null) {
            return;
        }
        boolean empty = (editBatch == null) || editBatch.trim().isEmpty();
        boolean wasAutoDerived = (editLastAutoBatch != null) && editLastAutoBatch.equals(editBatch);
        if (empty || wasAutoDerived) {
            editBatch = batchFromExpiry(editDoe);
            editLastAutoBatch = editBatch;
        }
    }

    public Date getEditDoe() {
        return editDoe;
    }

    public void setEditDoe(Date editDoe) {
        this.editDoe = editDoe;
    }

    public String getEditBatch() {
        return editBatch;
    }

    public void setEditBatch(String editBatch) {
        this.editBatch = editBatch;
    }

    private static String batchFromExpiry(Date date) {
        return date == null ? null : new SimpleDateFormat("ddMMyyyy").format(date);
    }

    private void deriveBatchFromExpiry(BillItem billItem) {
        if (billItem == null) {
            return;
        }
        PharmaceuticalBillItem pharmaceuticalBillItem = billItem.getPharmaceuticalBillItem();
        if (pharmaceuticalBillItem == null) {
            return;
        }
        Date date = pharmaceuticalBillItem.getDoe();
        if (date == null) {
            return;
        }
        String batch = pharmaceuticalBillItem.getStringValue();
        String previousAuto = (lastAutoBatchOwner == billItem) ? lastAutoBatch : null;
        boolean empty = batch == null || batch.trim().isEmpty();
        boolean wasAutoDerived = previousAuto != null && previousAuto.equals(batch);
        if (empty || wasAutoDerived) {
            String derived = batchFromExpiry(date);
            pharmaceuticalBillItem.setStringValue(derived);
            lastAutoBatch = derived;
            lastAutoBatchOwner = billItem;
        }
    }

    public String errorCheck() {
        String msg = "";
        if (getBill().getFromInstitution() == null) {
            msg = "Please select Dealor";
            return msg;
        }
        if (getBillItems().isEmpty()) {
            msg = "Empty Items";
            return msg;
        }
        return msg;
    }

    public CashTransactionBean getCashTransactionBean() {
        return cashTransactionBean;
    }

    public void setCashTransactionBean(CashTransactionBean cashTransactionBean) {
        this.cashTransactionBean = cashTransactionBean;
    }

    public void billDiscountChangedByUser() {
        ensureBillDiscountAndTaxSynchronization();
        // Recalculate bill totals when bill discount changes
        calculateBillTotalsFromItems();
        // Distribute bill-level adjustments proportionally to line items
        distributeProportionalBillValuesToItems();
        recalculateProfitMarginsForAllItems();
    }

    public void billTaxChangedByUser() {
        ensureBillDiscountAndTaxSynchronization();
        // Recalculate bill totals when bill tax changes
        calculateBillTotalsFromItems();
        // Distribute bill-level adjustments proportionally to line items
        distributeProportionalBillValuesToItems();
        recalculateProfitMarginsForAllItems();
    }

    private void ensureBillDiscountAndTaxSynchronization() {
        if (getBill() == null) {
            return;
        }

        // Ensure BillFinanceDetails exists
        if (getBill().getBillFinanceDetails() == null) {
            getBill().setBillFinanceDetails(new BillFinanceDetails(getBill()));
        }

        // Synchronize discount and tax from bill to billFinanceDetails
        getBill().getBillFinanceDetails().setBillDiscount(BigDecimal.valueOf(getBill().getDiscount()));
        getBill().getBillFinanceDetails().setBillTaxValue(BigDecimal.valueOf(getBill().getTax()));
    }

    // TODO(body: retention_calls_stubbed_member:markEditValidationFailed)
    public void addExpense() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addExpense — see lower::lir's module docs");
    }

    public void removeExpense(BillItem expense) {
        if (expense == null) {
            return;
        }
        if (getBill().isCompleted()) {
            JsfUtil.addErrorMessage("This bill is completed and cannot be edited.");
            return;
        }

        if (billExpenses != null) {
            billExpenses.remove(expense);
            int index = 0;
            for (BillItem be : billExpenses) {
                be.setSearialNo(index++);
            }
        }

        if (getBill().getBillExpenses() != null) {
            getBill().getBillExpenses().remove(expense);
        }

        // Retire the persisted row - removing it from the in-memory list alone
        // does not delete it (Bill.billExpenses has no orphanRemoval), so an
        // "un-retired" removal would silently reappear on reload (issue #21856).
        if (expense.getId() != null) {
            expense.setRetired(true);
            expense.setRetireComments("Removed during draft edit");
            getBillItemFacade().edit(expense);
        }

        recalculateExpenseTotals();
        recalculateProfitMarginsForAllItems();

        if (getBill().getId() != null) {
            billFacade.edit(getBill());
        }
    }

    private boolean isPaymentMethodValid(com.divudi.core.entity.Bill b) {
        if (b.getPaymentMethod() == null) {
            JsfUtil.addErrorMessage("Select Payment Method");
            return false;
        }
        if (b.getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {
            JsfUtil.addErrorMessage("MultiplePayments Not Allowed.");
            return false;
        }
        return true;
    }

    // TODO(body: retention_calls_stubbed_member:createPayment)
    public void settleDirectPurchaseBillFinally() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleDirectPurchaseBillFinally — see lower::lir's module docs");
    }

    public void removeItem(BillItem bi) {
        if (getBill().isCompleted()) {
            JsfUtil.addErrorMessage("This bill is completed and cannot be edited.");
            return;
        }
        getBillItems().remove(bi);

        int i = 0;
        for (BillItem it : getBillItems()) {
            it.setSearialNo(i++);
        }

        // Clear department type if all items are removed
        if (getBillItems().isEmpty()) {
            getBill().setDepartmentType(null);
        }

        calculateBillTotalsFromItems();
        currentBillItem = null;
    }

    public void prepareEditBillItem(BillItem bi) {
        this.editingBillItem = bi;
        // Buffer expiry and batch. A batch already on the saved row is treated as
        // the user's own unless it equals the value derived from its current expiry.
        PharmaceuticalBillItem pbi = bi == null ? null : bi.getPharmaceuticalBillItem();
        editDoe = pbi == null ? null : pbi.getDoe();
        editBatch = pbi == null ? null : pbi.getStringValue();
        editLastAutoBatch = batchFromExpiry(editDoe);
    }

    // TODO(body: retention_calls_stubbed_member:markEditValidationFailed)
    public void updateBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type)
    private void markEditValidationFailed() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for markEditValidationFailed — see lower::lir's module docs");
    }

    private boolean isRetailRateBelowPurchaseRate(Item item, BillItemFinanceDetails f) {
        BigDecimal purchaseRatePerUnit = BigDecimalUtil.valueOrZero(f.getLineGrossRate());
        if (item instanceof Ampp) {
            BigDecimal unitsPerPack = BigDecimalUtil.valueOrZero(f.getUnitsPerPack());
            if (unitsPerPack.compareTo(BigDecimal.ZERO) <= 0) {
                double dblVal = item.getDblValue();
                unitsPerPack = BigDecimal.valueOf(dblVal > 0 ? dblVal : 1);
            }
            purchaseRatePerUnit = purchaseRatePerUnit.divide(unitsPerPack, 6, RoundingMode.HALF_UP);
        }
        return purchaseRatePerUnit.compareTo(BigDecimalUtil.valueOrZero(f.getRetailSaleRatePerUnit())) > 0;
    }

    public List<Item> completeItemsFilteredByDepartmentType(String query) {
        DepartmentType filterType = null;
        if ((getBill() != null) && (getBill().getDepartmentType() != null)) {
            filterType = getBill().getDepartmentType();
        }
        return itemController.completeAmpAndAmppItemForLoggedDepartment(query, filterType);
    }

    public Payment createPayment(Bill bill) {
        Payment p = new Payment();
        p.setBill(bill);
        setPaymentMethodData(p, bill.getPaymentMethod());
        return p;
    }

    public void setPaymentMethodData(Payment p, PaymentMethod pm) {
        p.setInstitution(getSessionController().getInstitution());
        p.setDepartment(getSessionController().getDepartment());
        p.setCreatedAt(new Date());
        p.setCreater(getSessionController().getLoggedUser());
        p.setPaymentMethod(pm);
        p.setPaidValue(p.getBill().getNetTotal());
        if (p.getId() == null) {
            paymentFacade.create(p);
        }
    }

    public void saveBillFee(BillItem bi) {
        BillFee bf = new BillFee();
        bf.setCreatedAt(Calendar.getInstance().getTime());
        bf.setCreater(getSessionController().getLoggedUser());
        bf.setBillItem(bi);
        bf.setPatienEncounter(bi.getBill().getPatientEncounter());
        bf.setPatient(bi.getBill().getPatient());
        bf.setFeeValue(bi.getNetValue());
        bf.setFeeGrossValue(bi.getGrossValue());
        bf.setSettleValue(bi.getNetValue());
        bf.setCreatedAt(new Date());
        bf.setDepartment(getSessionController().getDepartment());
        bf.setInstitution(getSessionController().getInstitution());
        bf.setBill(bi.getBill());

        if (bf.getId() == null) {
            getBillFeeFacade().create(bf);
        }
//        createBillFeePaymentAndPayment(bf, p);
    }

    public void saveBill() {
        // Handle Department ID generation (independent)
        String deptId;
        if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Department Id is Prefix Dept Ins Year Count", false)) {
            deptId = getBillNumberBean().departmentBillNumberGeneratorYearlyWithPrefixDeptInsYearCount(
                    sessionController.getDepartment(), BillTypeAtomic.PHARMACY_DIRECT_PURCHASE);
        } else if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Direct Purchase - Prefix + Institution Code + Department Code + Year + Yearly Number and Yearly Number", false)) {
            deptId = getBillNumberBean().departmentBillNumberGeneratorYearlyWithPrefixInsDeptYearCount(
                    sessionController.getDepartment(), BillTypeAtomic.PHARMACY_DIRECT_PURCHASE);
        } else if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Department Id is Prefix Ins Year Count", false)) {
            deptId = getBillNumberBean().departmentBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(
                    sessionController.getDepartment(), BillTypeAtomic.PHARMACY_DIRECT_PURCHASE);
        } else {
            deptId = getBillNumberBean().departmentBillNumberGeneratorYearly(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_DIRECT_PURCHASE);
        }

        // Handle Institution ID generation (completely separate)
        String insId;
        if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Institution Id is Prefix Ins Year Count", false)) {
            insId = (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Department Id is Prefix Ins Year Count", false)) ? deptId : getBillNumberBean().institutionBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(
                    sessionController.getDepartment(), BillTypeAtomic.PHARMACY_DIRECT_PURCHASE);
        } else {
            // Smart fallback logic
            if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Department Id is Prefix Dept Ins Year Count", false)
                    || configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Department Id is Prefix Ins Year Count", false)) {
                insId = deptId; // Use same number as department
            } else {
                // Use existing institution method for backward compatibility
                insId = getBillNumberBean().departmentBillNumberGeneratorYearly(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_DIRECT_PURCHASE);
            }
        }

        getBill().setDeptId(deptId);
        getBill().setInsId(insId);
        getBill().setBillTypeAtomic(BillTypeAtomic.PHARMACY_DIRECT_PURCHASE);

        getBill().setInstitution(getSessionController().getInstitution());
        getBill().setDepartment(getSessionController().getDepartment());

        getBill().setCreatedAt(new Date());
        getBill().setCreater(getSessionController().getLoggedUser());

        if (getBill().getId() == null) {
            getBillFacade().create(getBill());
        } else {
            getBillFacade().edit(getBill());
        }
    }

    public void finalizeBill() {
        getBill().setChecked(true);
        getBill().setCheckeAt(new Date());
        getBill().setCheckedBy(getSessionController().getLoggedUser());
        if (getBill().getId() == null) {
            getBillFacade().create(getBill());
        } else {
            getBillFacade().edit(getBill());
        }
    }

    public void approveBill() {
        getBill().setCompleted(true);
        getBill().setCompletedAt(new Date());
        getBill().setCompletedBy(getSessionController().getLoggedUser());

        // Add missing approval tracking variables to match GRN approve process
        getBill().setApproveUser(getSessionController().getLoggedUser());
        getBill().setApproveAt(new Date());
        getBill().setEditor(getSessionController().getLoggedUser());
        getBill().setEditedAt(new Date());

        if (getBill().getId() == null) {
            getBillFacade().create(getBill());
        } else {
            getBillFacade().edit(getBill());
        }
    }

    private boolean persistDraftDirectPurchase() {
        if (getBillItems() == null || getBillItems().isEmpty()) {
            JsfUtil.addErrorMessage("Please add items before saving");
            return false;
        }
        if (getBill().getFromInstitution() == null) {
            JsfUtil.addErrorMessage("Please select a Supplier");
            return false;
        }

        // Guard against a stale session (this bean's in-memory `bill` was loaded
        // before another user finalized/approved it) blindly reopening an
        // already-completed bill: the writes below unconditionally reset
        // billTypeAtomic/checked/completed, which would silently un-approve it
        // if this check weren't here first. Only relevant for a bill that's
        // already persisted (getId() != null) — a brand-new bill can't be
        // completed by anyone yet.
        if (getBill().getId() != null) {
            com.divudi.core.entity.Bill freshCheck = billService.reloadBill(getBill());
            if (freshCheck != null && freshCheck.isCompleted()) {
                JsfUtil.addErrorMessage("This bill has already been finalized/approved by another user and cannot be edited. Please refresh.");
                return false;
            }
        }

        // Save bill header as PRE type — no bill number yet, no stock
        getBill().setBillTypeAtomic(BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_PRE);
        getBill().setBillType(com.divudi.domain.core.data.BillType.PharmacyPurchaseBill);
        getBill().setDepartment(getSessionController().getDepartment());
        getBill().setInstitution(getSessionController().getInstitution());
        getBill().setCreatedAt(new Date());
        getBill().setCreater(getSessionController().getLoggedUser());
        getBill().setChecked(false);
        getBill().setCompleted(false);

        // For a brand-new bill, create it now so items/expenses below have a
        // real Bill FK to attach to. For an already-persisted draft, do NOT
        // edit(bill) here yet: at this point Bill.billExpenses (CascadeType.ALL)
        // may still hold a newly-added, not-yet-persisted expense (added via
        // addExpense(), which also appends to Bill.billExpenses for live total
        // calculations). An early edit()/merge() here would cascade-persist
        // that transient expense as a phantom row (with a generated ID this
        // in-memory session never learns about), which the explicit
        // create()-vs-edit() check in the expense-persist loop below can't
        // see -- causing a duplicate BillItem row (caught and soft-retired by
        // the "retire removed expenses" cleanup, but still wasteful, same
        // flavor of bug as the #23005 orphan-bill issue). The header field
        // changes made above are flushed later by this method's final
        // syncBillItemsCollectionFromDatabase()+edit(bill) call, once every
        // item/expense already has a real ID and cascade-merge can no longer
        // duplicate anything.
        if (getBill().getId() == null) {
            getBillFacade().create(getBill());
        }

        // Retire any previously persisted items that were removed from the session list
        if (getBill().getId() != null) {
            java.util.Map<String, Object> retireParams = new java.util.HashMap<>();
            retireParams.put("billId", getBill().getId());
            List<BillItem> persistedItems = getBillItemFacade().findByJpql(
                "SELECT bi FROM BillItem bi WHERE bi.bill.id = :billId AND bi.retired = false",
                retireParams);
            java.util.Set<Long> sessionIds = new java.util.HashSet<>();
            for (BillItem bi : getBillItems()) {
                if (bi.getId() != null) {
                    sessionIds.add(bi.getId());
                }
            }
            for (BillItem persisted : persistedItems) {
                if (!sessionIds.contains(persisted.getId())) {
                    persisted.setRetired(true);
                    persisted.setRetireComments("Removed during draft edit");
                    getBillItemFacade().edit(persisted);
                }
            }
        }

        // Save each bill item (PharmaceuticalBillItem cascades automatically)
        int serial = 0;
        for (BillItem bi : getBillItems()) {
            bi.setSearialNo(serial++);
            bi.setBill(getBill());
            bi.setCreatedAt(new Date());
            bi.setCreater(getSessionController().getLoggedUser());
            if (bi.getId() == null) {
                getBillItemFacade().create(bi);
            } else {
                getBillItemFacade().edit(bi);
            }
        }

        // Retire any previously persisted expenses that were removed from the session list
        java.util.Map<String, Object> retireExpenseParams = new java.util.HashMap<>();
        retireExpenseParams.put("billId", getBill().getId());
        List<BillItem> persistedExpenses = getBillItemFacade().findByJpql(
            "SELECT be FROM BillItem be WHERE be.expenseBill.id = :billId AND be.retired = false",
            retireExpenseParams);
        java.util.Set<Long> sessionExpenseIds = new java.util.HashSet<>();
        for (BillItem be : getBillExpenses()) {
            if (be.getId() != null) {
                sessionExpenseIds.add(be.getId());
            }
        }
        for (BillItem persisted : persistedExpenses) {
            if (!sessionExpenseIds.contains(persisted.getId())) {
                persisted.setRetired(true);
                persisted.setRetireComments("Removed during draft edit");
                getBillItemFacade().edit(persisted);
            }
        }

        // Save each bill expense explicitly - do not rely on Bill.billExpenses'
        // cascade alone, since the owning-side expenseBill FK must be set on
        // each child for the cascade-insert to actually link back to this bill
        int expenseSerial = 0;
        double totalForExpenses = 0.0;
        for (BillItem expense : getBillExpenses()) {
            expense.setSearialNo(expenseSerial++);
            expense.setExpenseBill(getBill());
            expense.setCreatedAt(new Date());
            expense.setCreater(getSessionController().getLoggedUser());
            if (expense.getId() == null) {
                getBillItemFacade().create(expense);
            } else {
                getBillItemFacade().edit(expense);
            }
            totalForExpenses += expense.getNetValue();
        }
        getBill().setExpenseTotal(-Math.abs(totalForExpenses));

        syncBillItemsCollectionFromDatabase();
        getBillFacade().edit(getBill());
        draftMode = true;
        return true;
    }

    private void syncBillItemsCollectionFromDatabase() {
        if (getBill().getId() == null) {
            return;
        }
        java.util.Map<String, Object> params = new java.util.HashMap<>();
        params.put("billId", getBill().getId());
        List<BillItem> currentlyPersistedItems = getBillItemFacade().findByJpql(
            "SELECT bi FROM BillItem bi WHERE bi.bill.id = :billId", params);
        getBill().getBillItems().clear();
        getBill().getBillItems().addAll(currentlyPersistedItems);
    }

    public void saveDraftDirectPurchase() {
        if (persistDraftDirectPurchase()) {
            JsfUtil.addSuccessMessage("Direct Purchase draft saved successfully.");
        }
    }

    // TODO(body: retention_calls_stubbed_member:directPurchaseApprovingService)
    public void finalizeDraftDirectPurchase() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for finalizeDraftDirectPurchase — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:directPurchaseApprovingService)
    public void approveDirectPurchaseDraft() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveDirectPurchaseDraft — see lower::lir's module docs");
    }

    public boolean isDraftMode() {
        return draftMode;
    }

    public void setDraftMode(boolean draftMode) {
        this.draftMode = draftMode;
    }

    public double getNetTotal() {
        // If NetTotal has already been calculated by the service (includes expenses), return it as-is
        if (getBill().getNetTotal() != 0.0) {
            return getBill().getNetTotal(); // Return the calculated value (negative for purchases)
        }

        // Fallback calculation for cases where service hasn't calculated yet
        double tmp = getBill().getTotal() + getBill().getTax() - getBill().getDiscount();
        getBill().setNetTotal(0 - tmp);

        return 0 - tmp; // Return negative value for purchase transactions
    }

    public void calTotal() {
        double tot = 0.0;
        double saleValue = 0.0;
        int serialNo = 0;
        for (BillItem p : getBillItems()) {
            p.setQty(p.getPharmaceuticalBillItem().getQtyInUnit());
            p.setRate(p.getPharmaceuticalBillItem().getPurchaseRateInUnit());
            p.setSearialNo(serialNo++);
            double netValue = p.getQty() * p.getRate();
            p.setNetValue(0 - netValue);
            tot += p.getNetValue();
            saleValue += (p.getPharmaceuticalBillItem().getQtyInUnit() + p.getPharmaceuticalBillItem().getFreeQtyInUnit()) * p.getPharmaceuticalBillItem().getRetailRate();
        }
        getBill().setTotal(tot);
        getBill().setNetTotal(tot);
        getBill().setSaleValue(saleValue);
    }

    private void calculateItemTotals(BillItem billItem) {
        if (billItem == null || billItem.getBillItemFinanceDetails() == null) {
            return;
        }

        BillItemFinanceDetails f = billItem.getBillItemFinanceDetails();

        // Safe null handling for all finance detail fields
        BigDecimal qty = BigDecimalUtil.valueOrZero(f.getQuantity());
        BigDecimal purchaseRate = BigDecimalUtil.valueOrZero(f.getLineGrossRate());
        BigDecimal discountRate = BigDecimalUtil.valueOrZero(f.getLineDiscountRate());

        // Item Gross = Quantity × Purchase Rate
        BigDecimal itemGross = BigDecimalUtil.multiply(qty, purchaseRate);
        if (f.getEnteredLineGrossTotal() != null && BigDecimalUtil.isPositive(qty)) {
            // Issue #22864: the typed purchase value is the truth. The rate follows it at full
            // precision and the gross stays exactly what was typed (it matches the invoice).
            itemGross = f.getEnteredLineGrossTotal();
            purchaseRate = PurchaseValueRate.derive(itemGross, qty);
            f.setLineGrossRate(purchaseRate);
        }
        f.setLineGrossTotal(itemGross);

        // Item Discount = Quantity × Discount Rate
        BigDecimal itemDiscount = BigDecimalUtil.multiply(qty, discountRate);
        f.setLineDiscount(itemDiscount);

        // Item Net = Gross - Discount
        BigDecimal itemNet = BigDecimalUtil.subtract(itemGross, itemDiscount);
        f.setLineNetTotal(itemNet);

        // Set line net rate (safe division)
        if (qty != null && qty.compareTo(BigDecimal.ZERO) > 0) {
            f.setLineNetRate(itemNet.divide(qty, 4, RoundingMode.HALF_UP));
        } else {
            // When quantity is zero, preserve the user's entered purchase rate as line net rate
            // This ensures the purchase rate is retained for free items
            f.setLineNetRate(BigDecimalUtil.valueOrZero(f.getLineGrossRate()));
        }

        // Calculate cost value (line cost = net total for purchases)
        f.setLineCost(itemNet);

        // Ensure unit-based calculations are updated for UI display
        // Ensure free quantity is properly initialized when left blank
        if (f.getFreeQuantity() == null) {
            f.setFreeQuantity(BigDecimal.ZERO);
        }
        BigDecimal freeQty = BigDecimalUtil.valueOrZero(f.getFreeQuantity());
        BigDecimal unitsPerPack = BigDecimalUtil.valueOrZero(f.getUnitsPerPack());

        // Recalculate quantities by units based on current quantities and units per pack
        BigDecimal qtyByUnits = BigDecimalUtil.multiply(qty, unitsPerPack);
        BigDecimal freeQtyByUnits = BigDecimalUtil.multiply(freeQty, unitsPerPack);
        BigDecimal totalQtyByUnits = BigDecimalUtil.add(qtyByUnits, freeQtyByUnits);

        // Update all unit-based quantities
        f.setQuantityByUnits(qtyByUnits);
        f.setFreeQuantityByUnits(freeQtyByUnits);
        f.setTotalQuantityByUnits(totalQtyByUnits);

        // Calculate total cost rate per unit (needed for ItemBatch costing)
        BigDecimal totalCostRate = totalQtyByUnits.compareTo(BigDecimal.ZERO) > 0
                ? itemNet.divide(totalQtyByUnits, 6, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;
        f.setTotalCostRate(totalCostRate);


        // CRITICAL: Set missing BIFD fields identified by code reviewer
        // 1. Set gross total and net total (main fields, not just line totals)
        f.setGrossTotal(itemGross);
        f.setNetTotal(itemNet);

        // 2. Calculate and set gross rate (grossTotal divided by quantity)
        if (qty != null && qty.compareTo(BigDecimal.ZERO) > 0) {
            f.setGrossRate(itemGross.divide(qty, 4, RoundingMode.HALF_UP));
        } else {
            // When quantity is zero, preserve the user's entered purchase rate (lineGrossRate)
            // This is needed for free items where user enters purchase rate but quantity is zero
            f.setGrossRate(BigDecimalUtil.valueOrZero(f.getLineGrossRate()));
        }

        // 2b. Calculate and set net rate (netTotal divided by quantity)
        if (qty != null && qty.compareTo(BigDecimal.ZERO) > 0) {
            f.setNetRate(itemNet.divide(qty, 4, RoundingMode.HALF_UP));
        } else {
            // When quantity is zero, preserve the user's entered purchase rate as net rate
            // This ensures consistency for free items
            f.setNetRate(BigDecimalUtil.valueOrZero(f.getLineGrossRate()));
        }

        // 3. Calculate and set line cost rate per unit
        if (totalQtyByUnits != null && totalQtyByUnits.compareTo(BigDecimal.ZERO) > 0) {
            f.setLineCostRate(itemNet.divide(totalQtyByUnits, 4, RoundingMode.HALF_UP));
        } else {
            f.setLineCostRate(BigDecimal.ZERO);
        }

        // Set costRate (as user enters - pack rate for AMPP, unit rate for AMP)
        f.setCostRate(BigDecimalUtil.multiply(BigDecimalUtil.valueOrZero(f.getLineCostRate()), unitsPerPack));

        // Set purchaseRate (line net rate - purchase rate after discount, as user enters)
        f.setPurchaseRate(BigDecimalUtil.valueOrZero(f.getLineNetRate()));

        // Normalize purchase rate to per-unit; AMPP items enter pack rate so we divide by pack size
        // Regression note: prevents AMPP purchases from multiplying pack size twice (Oct 2025 change)
        BigDecimal netRateAtEntry = BigDecimalUtil.valueOrZero(f.getNetRate());
        BigDecimal purchaseRatePerUnit = netRateAtEntry;
        if (billItem.getItem() instanceof Ampp) {
            // Guard against null/zero pack sizes to avoid divide-by-zero
            BigDecimal safeUnitsPerPack = unitsPerPack.compareTo(BigDecimal.ZERO) > 0 ? unitsPerPack : BigDecimal.ONE;
            // Convert the pack-level net rate to a unit-level rate for downstream value calculations
            purchaseRatePerUnit = netRateAtEntry.divide(safeUnitsPerPack, 6, RoundingMode.HALF_UP);
        }

        // 4. Calculate value fields for all rate types using total quantity by units
        BigDecimal totalUnits = BigDecimalUtil.valueOrZero(f.getTotalQuantityByUnits());
        if (totalUnits.compareTo(BigDecimal.ZERO) > 0) {
            // Value at retail rate
            f.setValueAtRetailRate(BigDecimalUtil.multiply(totalUnits,
                    BigDecimalUtil.valueOrZero(f.getRetailSaleRatePerUnit())));

            // Value at cost rate (using the calculated line cost rate)
            f.setValueAtCostRate(BigDecimalUtil.multiply(totalUnits,
                    BigDecimalUtil.valueOrZero(f.getLineCostRate())));

            // Value at wholesale rate (if wholesale rate is set)
            BigDecimal wholesaleRate = f.getWholesaleRatePerUnit();
            if (wholesaleRate != null) {
                f.setValueAtWholesaleRate(BigDecimalUtil.multiply(totalUnits, wholesaleRate));
            }
        } else {
            // Set zero values if no quantity
            f.setValueAtRetailRate(BigDecimal.ZERO);
            f.setValueAtCostRate(BigDecimal.ZERO);
            f.setValueAtWholesaleRate(BigDecimal.ZERO);
        }

        // Issue #22864: when a typed purchase value drives the line, the purchase values come from
        // the exact line net total, not from the 4-decimal net rate (3 x 833.3333 = 2499.9999).
        boolean valueEntered = f.getEnteredLineGrossTotal() != null && BigDecimalUtil.isPositive(qty);
        BigDecimal exactLineNet = BigDecimalUtil.valueOrZero(f.getLineNetTotal());

        // Calculate valueAtPurchaseRate based on configuration
        if (configOptionApplicationController.getBooleanValueByKey("Purchase Value Includes Free Items", true)) {
            // Net Rate × Total Quantity (includes free items)
            // Value at purchase becomes unit rate × total units, keeping AMPP aligned with AMP
            if (valueEntered) {
                // Line net pro-rated to paid + free quantity, same rule as GRN Costing
                f.setValueAtPurchaseRate(exactLineNet
                        .multiply(qty.add(BigDecimalUtil.valueOrZero(f.getFreeQuantity())))
                        .divide(qty, MathContext.DECIMAL64));
            } else {
                f.setValueAtPurchaseRate(
                        BigDecimalUtil.multiply(totalUnits, purchaseRatePerUnit)
                );
            }
        } else if (valueEntered) {
            f.setValueAtPurchaseRate(exactLineNet);
        } else {
            // Net Rate × Paid Quantity (actual money spent, excludes free items)
            f.setValueAtPurchaseRate(
                    BigDecimalUtil.multiply(BigDecimalUtil.valueOrZero(f.getLineNetRate()), qty)
            );
        }

        // Update BillItem values with safe null handling
        billItem.setGrossValue(itemGross != null ? itemGross.doubleValue() : 0.0);
        billItem.setNetValue(itemNet != null ? itemNet.doubleValue() : 0.0);
        billItem.setRate(purchaseRate != null ? purchaseRate.doubleValue() : 0.0);
        billItem.setNetRate(f.getLineNetRate() != null ? f.getLineNetRate().doubleValue() : 0.0);

        // Update PharmaceuticalBillItem with calculated values in units
        PharmaceuticalBillItem pbi = billItem.getPharmaceuticalBillItem();
        // pbi will never be null as it is created in the getter
        BigDecimal retailRatePerUnit = BigDecimalUtil.valueOrZero(f.getRetailSaleRatePerUnit());
        BigDecimal costRatePerUnit = BigDecimalUtil.valueOrZero(f.getLineCostRate());
        // Update quantities in units (important for stock calculations)
        pbi.setQty(qtyByUnits.doubleValue()); // Paid quantity in units
        pbi.setFreeQty(freeQtyByUnits.doubleValue()); // Free quantity in units

        // Update rates per unit using normalized purchase rate (AMPP-aware)
        pbi.setPurchaseRate(purchaseRatePerUnit.doubleValue()); // Purchase rate per unit
        pbi.setCostRate(costRatePerUnit.doubleValue()); // Cost rate per unit
        pbi.setRetailRate(retailRatePerUnit.doubleValue()); // Retail rate per unit

        // Calculate values (quantity × rate) so unit-level totals remain consistent
        // Paid units × net rate per unit equals the line net total; use it exactly when typed (#22864)
        BigDecimal pbiPurchaseValue = valueEntered
                ? exactLineNet
                : BigDecimalUtil.multiply(qtyByUnits, purchaseRatePerUnit);
        BigDecimal pbiCostValue = BigDecimalUtil.multiply(qtyByUnits, costRatePerUnit);
        BigDecimal pbiRetailValue = BigDecimalUtil.multiply(qtyByUnits, retailRatePerUnit);

        pbi.setPurchaseValue(BigDecimalUtil.valueOrZero(pbiPurchaseValue).doubleValue());
        pbi.setCostValue(BigDecimalUtil.valueOrZero(pbiCostValue).doubleValue());
        pbi.setRetailValue(BigDecimalUtil.valueOrZero(pbiRetailValue).doubleValue());
    }

    private BigDecimal calculateSaleValue(BillItem billItem) {
        if ((billItem == null) || (billItem.getBillItemFinanceDetails() == null)) {
            return BigDecimal.ZERO;
        }
        BillItemFinanceDetails f = billItem.getBillItemFinanceDetails();
        BigDecimal totalQtyByUnits = BigDecimalUtil.valueOrZero(f.getTotalQuantityByUnits());
        BigDecimal retailRatePerUnit = BigDecimalUtil.valueOrZero(f.getRetailSaleRatePerUnit());
        return BigDecimalUtil.multiply(totalQtyByUnits, retailRatePerUnit);
    }

    public void calculateBillTotalsFromItems() {
        if (getBill() == null || getBillItems() == null || getBillItems().isEmpty()) {
            return;
        }

        // Read config once before the loop for consistency
        boolean purchaseValueIncludesFreeItems = configOptionApplicationController.getBooleanValueByKey("Purchase Value Includes Free Items", true);

        // Initialize aggregates
        BigDecimal totalLineDiscounts = BigDecimal.ZERO;
        BigDecimal totalLineExpenses = BigDecimal.ZERO;
        BigDecimal totalLineCosts = BigDecimal.ZERO;
        BigDecimal totalTaxLines = BigDecimal.ZERO;

        BigDecimal totalFreeItemValue = BigDecimal.ZERO;
        BigDecimal totalPurchase = BigDecimal.ZERO;
        BigDecimal totalRetail = BigDecimal.ZERO;
        BigDecimal totalWholesale = BigDecimal.ZERO;

        BigDecimal totalQty = BigDecimal.ZERO;
        BigDecimal totalFreeQty = BigDecimal.ZERO;
        BigDecimal totalQtyAtomic = BigDecimal.ZERO;
        BigDecimal totalFreeQtyAtomic = BigDecimal.ZERO;

        // Free/Non-free breakdowns
        BigDecimal purchaseValueFree = BigDecimal.ZERO;
        BigDecimal purchaseValueNonFree = BigDecimal.ZERO;
        BigDecimal costValueFree = BigDecimal.ZERO;
        BigDecimal costValueNonFree = BigDecimal.ZERO;
        BigDecimal retailValueFree = BigDecimal.ZERO;
        BigDecimal retailValueNonFree = BigDecimal.ZERO;
        BigDecimal wholesaleValueFree = BigDecimal.ZERO;
        BigDecimal wholesaleValueNonFree = BigDecimal.ZERO;

        BigDecimal grossTotalLines = BigDecimal.ZERO;      // Sum of line gross totals
        BigDecimal netTotalLines = BigDecimal.ZERO;        // Sum of line net totals

        // Walk through items and aggregate
        for (BillItem bi : getBillItems()) {
            BillItemFinanceDetails f = (bi != null) ? bi.getBillItemFinanceDetails() : null;
            if (f == null) {
                continue;
            }

            BigDecimal qty = BigDecimalUtil.valueOrZero(f.getQuantity());
            BigDecimal freeQty = BigDecimalUtil.valueOrZero(f.getFreeQuantity());
            BigDecimal totalQtyPacks = qty.add(freeQty);

            // Fallbacks for missing computed fields
            BigDecimal lineGrossRate = BigDecimalUtil.valueOrZero(f.getLineGrossRate());
            if (f.getLineGrossTotal() == null) {
                f.setLineGrossTotal(lineGrossRate.multiply(qty));
            }
            if (f.getGrossTotal() == null || f.getGrossTotal().compareTo(BigDecimal.ZERO) == 0) {
                f.setGrossTotal(lineGrossRate.multiply(qty));
            }
            if (f.getLineNetTotal() == null) {
                BigDecimal lineDiscount = BigDecimalUtil.valueOrZero(f.getLineDiscount());
                f.setLineNetTotal(BigDecimalUtil.subtract(f.getLineGrossTotal(), lineDiscount));
            }
            if (f.getNetTotal() == null) {
                f.setNetTotal(f.getLineNetTotal());
            }

            // Use unit-quantities for value-at-rate fields when available
            BigDecimal qtyUnits = BigDecimalUtil.valueOrZero(f.getQuantityByUnits());
            BigDecimal freeUnits = BigDecimalUtil.valueOrZero(f.getFreeQuantityByUnits());
            BigDecimal totalUnits = BigDecimalUtil.add(qtyUnits, freeUnits);
            BigDecimal retailPerUnit = BigDecimalUtil.valueOrZero(f.getRetailSaleRatePerUnit());
            BigDecimal netRateAtEntry = BigDecimalUtil.valueOrZero(f.getNetRate());
            BigDecimal unitsPerPackForEntry = BigDecimalUtil.valueOrZero(f.getUnitsPerPack());
            BigDecimal netPerUnit = netRateAtEntry;
            if (bi != null && bi.getItem() instanceof Ampp) {
                // Bill items store AMPP net rate per pack; convert to per unit so aggregations stay consistent
                BigDecimal safeUnitsPerPack = unitsPerPackForEntry.compareTo(BigDecimal.ZERO) > 0 ? unitsPerPackForEntry : BigDecimal.ONE;
                // Division uses HALF_UP to retain accuracy without extra rounding drift across the bill
                netPerUnit = netRateAtEntry.divide(safeUnitsPerPack, 6, RoundingMode.HALF_UP);
            }
            BigDecimal costPerUnit = BigDecimalUtil.valueOrZero(f.getLineCostRate());
            if (BigDecimalUtil.isNullOrZero(costPerUnit) && totalUnits.compareTo(BigDecimal.ZERO) > 0 && f.getValueAtCostRate() != null) {
                // Derive if not set
                costPerUnit = f.getValueAtCostRate().divide(totalUnits, 4, RoundingMode.HALF_UP);
                f.setLineCostRate(costPerUnit);
            }

            // Compute value-at-rate fields if missing
            if (f.getValueAtRetailRate() == null) {
                f.setValueAtRetailRate(totalUnits.multiply(retailPerUnit));
            }
            if (f.getValueAtPurchaseRate() == null) {
                if (configOptionApplicationController.getBooleanValueByKey("Purchase Value Includes Free Items", true)) {
                    // Net Rate × Total Quantity (includes free items)
                    f.setValueAtPurchaseRate(totalUnits.multiply(netPerUnit));
                } else {
                    // Net Rate × Paid Quantity (excludes free items)
                    BigDecimal lineNetRate = BigDecimalUtil.valueOrZero(f.getLineNetRate());
                    f.setValueAtPurchaseRate(lineNetRate.multiply(qty));
                }
            }
            if (f.getValueAtCostRate() == null) {
                f.setValueAtCostRate(totalUnits.multiply(costPerUnit));
            }

            // Compute free/non-free breakdowns per item based on config
            if (purchaseValueIncludesFreeItems) {
                // Use net rate for both free and non-free
                purchaseValueNonFree = purchaseValueNonFree.add(netPerUnit.multiply(qtyUnits));
                purchaseValueFree = purchaseValueFree.add(netPerUnit.multiply(freeUnits));
            } else {
                // Use actual paid value (valueAtPurchaseRate) for non-free, zero for free
                purchaseValueNonFree = purchaseValueNonFree.add(BigDecimalUtil.valueOrZero(f.getValueAtPurchaseRate()));
                purchaseValueFree = purchaseValueFree.add(BigDecimal.ZERO);
            }

            costValueNonFree = costValueNonFree.add(costPerUnit.multiply(qtyUnits));
            costValueFree = costValueFree.add(costPerUnit.multiply(freeUnits));
            retailValueNonFree = retailValueNonFree.add(retailPerUnit.multiply(qtyUnits));
            retailValueFree = retailValueFree.add(retailPerUnit.multiply(freeUnits));
            BigDecimal wholesalePerUnit = BigDecimalUtil.valueOrZero(f.getWholesaleRatePerUnit());
            wholesaleValueNonFree = wholesaleValueNonFree.add(wholesalePerUnit.multiply(qtyUnits));
            wholesaleValueFree = wholesaleValueFree.add(wholesalePerUnit.multiply(freeUnits));

            // Aggregate line-level components
            totalLineDiscounts = totalLineDiscounts.add(BigDecimalUtil.valueOrZero(f.getLineDiscount()));
            totalLineExpenses = totalLineExpenses.add(BigDecimalUtil.valueOrZero(f.getLineExpense()));
            totalTaxLines = totalTaxLines.add(BigDecimalUtil.valueOrZero(f.getLineTax()));
            totalLineCosts = totalLineCosts.add(BigDecimalUtil.valueOrZero(f.getLineCost()));

            BigDecimal freeItemValue = costPerUnit.multiply(freeUnits);
            totalFreeItemValue = totalFreeItemValue.add(freeItemValue);

            // Totals at different rates
            totalPurchase = totalPurchase.add(BigDecimalUtil.valueOrZero(f.getValueAtPurchaseRate()));
            totalRetail = totalRetail.add(BigDecimalUtil.valueOrZero(f.getValueAtRetailRate()));
            totalWholesale = totalWholesale.add(BigDecimalUtil.valueOrZero(f.getValueAtWholesaleRate()));

            // Quantities
            totalQty = totalQty.add(qty);
            totalFreeQty = totalFreeQty.add(freeQty);
            totalQtyAtomic = totalQtyAtomic.add(BigDecimalUtil.valueOrZero(f.getQuantityByUnits()));
            totalFreeQtyAtomic = totalFreeQtyAtomic.add(BigDecimalUtil.valueOrZero(f.getFreeQuantityByUnits()));

            // Line totals
            grossTotalLines = grossTotalLines.add(BigDecimalUtil.valueOrZero(f.getLineGrossTotal()));
            netTotalLines = netTotalLines.add(BigDecimalUtil.valueOrZero(f.getLineNetTotal()));
        }

        // Sum current bill-level expenses (from expense bill items)
        double billExpensesTotal = 0.0;
        if (getBill().getBillExpenses() != null) {
            for (BillItem expense : getBill().getBillExpenses()) {
                if (expense != null && !expense.isRetired()) {
                    billExpensesTotal += expense.getNetValue();
                }
            }
        }

        // Bill-level values directly entered by user
        BigDecimal billDiscount = BigDecimal.valueOf(getBill().getDiscount());
        BigDecimal billTax = BigDecimal.valueOf(getBill().getTax());
        BigDecimal billExpenseConsidered = BigDecimal.valueOf(getBill().getExpensesTotalConsideredForCosting());
        BigDecimal billCost = billDiscount.subtract(billExpenseConsidered.add(billTax));

        // For purchase bills, legacy controller logic keeps totals negative.
        // Compute final net as line net + tax - discount + bill expenses considered for costing, then set negative on Bill.
        BigDecimal finalNet = netTotalLines.add(billTax).subtract(billDiscount).add(billExpenseConsidered);
        getBill().setTotal(-BigDecimalUtil.valueOrZero(netTotalLines).doubleValue());
        getBill().setNetTotal(-BigDecimalUtil.valueOrZero(finalNet).doubleValue());
        getBill().setSaleValue(BigDecimalUtil.valueOrZero(totalRetail).doubleValue());

        // Ensure and populate BillFinanceDetails
        BillFinanceDetails bfd = getBill().getBillFinanceDetails();
        if (bfd == null) {
            bfd = new BillFinanceDetails(getBill());
            getBill().setBillFinanceDetails(bfd);
        }

        bfd.setBillDiscount(billDiscount);
        bfd.setBillExpense(billExpenseConsidered);
        bfd.setBillTaxValue(billTax);
        bfd.setBillCostValue(billCost);

        bfd.setLineDiscount(totalLineDiscounts);
        bfd.setLineExpense(totalLineExpenses);
        bfd.setItemTaxValue(totalTaxLines);
        bfd.setLineCostValue(totalLineCosts);

        // Totals (line totals + bill-level where applicable)
        bfd.setTotalDiscount(totalLineDiscounts.add(billDiscount));
        bfd.setTotalExpense(totalLineExpenses.add(billExpenseConsidered));
        // Total Tax should include both line-level tax and bill-level tax
        bfd.setTotalTaxValue(totalTaxLines.add(billTax));
        bfd.setTotalCostValue(totalLineCosts);

        // Values at purchase/retail/cost
        bfd.setTotalOfFreeItemValues(totalFreeItemValue);
        bfd.setTotalPurchaseValue(totalPurchase);
        bfd.setTotalRetailSaleValue(totalRetail);
        bfd.setTotalWholesaleValue(totalWholesale);
        // Set free/non-free breakdowns used by UI panels
        bfd.setTotalPurchaseValueFree(purchaseValueFree);
        bfd.setTotalPurchaseValueNonFree(purchaseValueNonFree);
        bfd.setTotalCostValueFree(costValueFree);
        bfd.setTotalCostValueNonFree(costValueNonFree);
        bfd.setTotalRetailSaleValueFree(retailValueFree);
        bfd.setTotalRetailSaleValueNonFree(retailValueNonFree);
        bfd.setTotalWholesaleValueFree(wholesaleValueFree);
        bfd.setTotalWholesaleValueNonFree(wholesaleValueNonFree);

        // Quantities
        bfd.setTotalQuantity(totalQty);
        bfd.setTotalFreeQuantity(totalFreeQty);
        bfd.setTotalQuantityInAtomicUnitOfMeasurement(totalQtyAtomic);
        bfd.setTotalFreeQuantityInAtomicUnitOfMeasurement(totalFreeQtyAtomic);

        // Gross/Net totals snapshot (positive numbers inside BFD)
        bfd.setGrossTotal(grossTotalLines);
        bfd.setLineGrossTotal(grossTotalLines);
        bfd.setNetTotal(finalNet);
        bfd.setLineNetTotal(netTotalLines);
        BigDecimal expensesNotForCosting = BigDecimal.valueOf(getBill().getExpensesTotalNotConsideredForCosting());
        bfd.setBillExpensesConsideredForCosting(BigDecimal.valueOf(getBill().getExpensesTotalConsideredForCosting()));
        bfd.setBillExpensesNotConsideredForCosting(expensesNotForCosting);
        bfd.setTotalBillValue(finalNet.add(expensesNotForCosting));
    }

    private void distributeProportionalBillValuesToItems() {
        BilledBill bill = getBill();
        List<BillItem> billItems = getBillItems();

        if (bill == null || billItems == null || billItems.isEmpty()) {
            return;
        }

        if (bill.getBillFinanceDetails() == null) {
            bill.setBillFinanceDetails(new BillFinanceDetails(bill));
        }

        // Get bill-level adjustments
        BigDecimal billDiscount = BigDecimal.valueOf(bill.getDiscount());
        BigDecimal billTax = BigDecimal.valueOf(bill.getTax());
        BigDecimal billExpensesConsidered = BigDecimal.valueOf(bill.getExpensesTotalConsideredForCosting());

        // Calculate total basis for proportional distribution (sum of all line net totals)
        BigDecimal totalBasis = BigDecimal.ZERO;
        Map<BillItem, BigDecimal> itemBases = new HashMap<>();

        for (BillItem bi : billItems) {
            BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
            if (f == null) {
                continue;
            }

            BigDecimal lineNetTotal = BigDecimalUtil.valueOrZero(f.getLineNetTotal());
            itemBases.put(bi, lineNetTotal);
            totalBasis = totalBasis.add(lineNetTotal);
        }

        if (BigDecimalUtil.isNullOrZero(totalBasis)) {
            return;
        }

        // Distribute bill-level values proportionally to each item
        for (BillItem bi : billItems) {
            BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
            if (f == null) {
                continue;
            }

            BigDecimal basis = itemBases.get(bi);
            BigDecimal ratio = basis.divide(totalBasis, 12, RoundingMode.HALF_UP);

            // Calculate distributed amounts
            BigDecimal distributedDiscount = billDiscount.multiply(ratio).setScale(2, RoundingMode.HALF_UP);
            BigDecimal distributedTax = billTax.multiply(ratio).setScale(2, RoundingMode.HALF_UP);
            BigDecimal distributedExpense = billExpensesConsidered.multiply(ratio).setScale(2, RoundingMode.HALF_UP);

            // Set bill-level distribution values (these are additional to line values)
            f.setBillDiscount(distributedDiscount);
            f.setBillTax(distributedTax);
            f.setBillExpense(distributedExpense);

            // Calculate totals including both line and bill-level values
            BigDecimal lineDiscount = BigDecimalUtil.valueOrZero(f.getLineDiscount());
            BigDecimal lineTax = BigDecimalUtil.valueOrZero(f.getLineTax());
            BigDecimal lineExpense = BigDecimalUtil.valueOrZero(f.getLineExpense());

            BigDecimal totalDiscount = lineDiscount.add(distributedDiscount);
            BigDecimal totalTax = lineTax.add(distributedTax);
            BigDecimal totalExpense = lineExpense.add(distributedExpense);

            f.setTotalDiscount(totalDiscount);
            f.setTotalTax(totalTax);
            f.setTotalExpense(totalExpense);

            // Calculate final net total for the item
            // Net Total = Line Gross - Total Discount + Total Tax + Total Expense
            BigDecimal lineGrossTotal = BigDecimalUtil.valueOrZero(f.getLineGrossTotal());
            BigDecimal finalNetTotal = lineGrossTotal.subtract(totalDiscount).add(totalTax).add(totalExpense);

            f.setNetTotal(finalNetTotal);
            f.setTotalCost(finalNetTotal);

            // Recalculate totalCostRate to include distributed bill-level expenses
            // This ensures that ItemBatch gets the correct cost rate when settled
            BigDecimal totalQtyByUnits = BigDecimalUtil.valueOrZero(f.getTotalQuantityByUnits());
            BigDecimal oldTotalCostRate = f.getTotalCostRate();
            BigDecimal oldCostRate = f.getCostRate();
            BigDecimal unitsPerPack = BigDecimalUtil.valueOrZero(f.getUnitsPerPack());
            if (unitsPerPack.compareTo(BigDecimal.ZERO) == 0) {
                unitsPerPack = BigDecimal.ONE;
            }

            if (totalQtyByUnits.compareTo(BigDecimal.ZERO) > 0) {
                // Update totalCostRate (per unit)
                BigDecimal updatedTotalCostRate = finalNetTotal.divide(totalQtyByUnits, 6, RoundingMode.HALF_UP);
                f.setTotalCostRate(updatedTotalCostRate);

                // Update costRate (per pack for AMPP, per unit for AMP)
                BigDecimal updatedCostRate = BigDecimalUtil.multiply(updatedTotalCostRate, unitsPerPack);
                f.setCostRate(updatedCostRate);

                // Update valueAtCostRate (totalQtyByUnits × updatedTotalCostRate)
                BigDecimal updatedValueAtCostRate = BigDecimalUtil.multiply(totalQtyByUnits, updatedTotalCostRate);
                f.setValueAtCostRate(updatedValueAtCostRate);

                // Also update PharmaceuticalBillItem with the correct costRate
                if (bi.getPharmaceuticalBillItem() != null) {
                    double oldPbiCostRate = bi.getPharmaceuticalBillItem().getCostRate();
                    bi.getPharmaceuticalBillItem().setCostRate(updatedTotalCostRate.doubleValue());

                    // Update costValue as well (qty × costRate)
                    BigDecimal qtyByUnits = BigDecimalUtil.valueOrZero(f.getQuantityByUnits());
                    BigDecimal updatedCostValue = BigDecimalUtil.multiply(qtyByUnits, updatedTotalCostRate);
                    bi.getPharmaceuticalBillItem().setCostValue(updatedCostValue.doubleValue());


                }
            } else {
                f.setTotalCostRate(BigDecimal.ZERO);
                f.setCostRate(BigDecimal.ZERO);
                f.setValueAtCostRate(BigDecimal.ZERO);
                if (bi.getPharmaceuticalBillItem() != null) {
                    bi.getPharmaceuticalBillItem().setCostRate(0.0);
                    bi.getPharmaceuticalBillItem().setCostValue(0.0);
                }
            }

            // Calculate bill cost (the additional cost from bill-level adjustments)
            BigDecimal lineNetTotal = BigDecimalUtil.valueOrZero(f.getLineNetTotal());
            BigDecimal billCost = finalNetTotal.subtract(lineNetTotal);
            f.setBillCost(billCost);
        }
    }

    private void recalculateBillFinanceDetailsCostAggregates() {
        if (getBill() == null || getBill().getBillFinanceDetails() == null || getBillItems() == null || getBillItems().isEmpty()) {
            return;
        }

        BillFinanceDetails bfd = getBill().getBillFinanceDetails();

        // Recalculate cost aggregates from updated line items
        BigDecimal totalCostValue = BigDecimal.ZERO;
        BigDecimal totalCostValueFree = BigDecimal.ZERO;
        BigDecimal totalCostValueNonFree = BigDecimal.ZERO;

        for (BillItem bi : getBillItems()) {
            BillItemFinanceDetails f = (bi != null) ? bi.getBillItemFinanceDetails() : null;
            if (f == null) {
                continue;
            }

            // Sum up the updated valueAtCostRate (which now includes distributed expenses)
            BigDecimal itemCostValue = BigDecimalUtil.valueOrZero(f.getValueAtCostRate());
            totalCostValue = totalCostValue.add(itemCostValue);

            // Calculate free/non-free breakdown
            BigDecimal qtyByUnits = BigDecimalUtil.valueOrZero(f.getQuantityByUnits());
            BigDecimal freeQtyByUnits = BigDecimalUtil.valueOrZero(f.getFreeQuantityByUnits());
            BigDecimal costRatePerUnit = BigDecimalUtil.valueOrZero(f.getTotalCostRate());

            BigDecimal costValueNonFree = BigDecimalUtil.multiply(qtyByUnits, costRatePerUnit);
            BigDecimal costValueFree = BigDecimalUtil.multiply(freeQtyByUnits, costRatePerUnit);

            totalCostValueNonFree = totalCostValueNonFree.add(costValueNonFree);
            totalCostValueFree = totalCostValueFree.add(costValueFree);
        }

        // Update BillFinanceDetails with recalculated values
        BigDecimal oldTotalCostValue = bfd.getTotalCostValue();
        bfd.setTotalCostValue(totalCostValue);
        bfd.setTotalCostValueFree(totalCostValueFree);
        bfd.setTotalCostValueNonFree(totalCostValueNonFree);
    }

    public BigDecimal calculateProfitMarginForPurchasesBigDecimal(BillItem bi) {
        if (bi == null) {
            return BigDecimal.ZERO;
        }
        BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
        if (f == null) {
            return BigDecimal.ZERO;
        }
        BigDecimal totalCost = f.getTotalCost();
        BigDecimal retailRate = f.getRetailSaleRate();
        BigDecimal qty = f.getQuantity();
        BigDecimal freeQty = f.getFreeQuantity();
        if ((((totalCost == null) || (retailRate == null)) || (qty == null)) || (freeQty == null)) {
            return BigDecimal.ZERO;
        }
        if (totalCost.compareTo(BigDecimal.ZERO) == 0) {
            return BigDecimal.ZERO;
        }
        if (freeQty == null) {
            freeQty = BigDecimal.ZERO;
        }
        BigDecimal totalQty = qty.add(freeQty);
        BigDecimal totalPotentialIncome = retailRate.multiply(totalQty);
        return totalPotentialIncome.subtract(totalCost).divide(totalCost, 4, RoundingMode.HALF_UP).multiply(BigDecimal.valueOf(100));
    }

    public double calculateProfitMarginForPurchases(BillItem bi) {
        return calculateProfitMarginForPurchasesBigDecimal(bi).doubleValue();
    }

    public BilledBill getBill() {
        if (bill == null) {
            bill = new BilledBill();
            bill.setBillType(BillType.PharmacyPurchaseBill);
            bill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_PRE);
            bill.setReferenceInstitution(getSessionController().getInstitution());
            boolean consignmentEnabled = configOptionApplicationController.getBooleanValueByKey("Consignment Option is checked in new Pharmacy Purchasing Bills", true);
            bill.setConsignment(consignmentEnabled);
        }
        return bill;
    }

    public void setBill(BilledBill bill) {
        this.bill = bill;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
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

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public AmpFacade getAmpFacade() {
        return ampFacade;
    }

    public void setAmpFacade(AmpFacade ampFacade) {
        this.ampFacade = ampFacade;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public boolean isAllowRetailRateBelowPurchaseRate() {
        return configOptionApplicationController.getBooleanValueByKey("Allow Retail Rate Below Purchase Rate in Pharmacy Purchasing", false);
    }

    public boolean isWholesaleTransactionsAllowed() {
        return configOptionApplicationController.getBooleanValueByKey("Allow Wholesale Transactions in Pharmacy Purchasing", false);
    }

    public BillItem getCurrentBillItem() {
        if (currentBillItem == null) {
            currentBillItem = new BillItem();
            PharmaceuticalBillItem cuPharmaceuticalBillItem = new PharmaceuticalBillItem();
            currentBillItem.setPharmaceuticalBillItem(cuPharmaceuticalBillItem);
            cuPharmaceuticalBillItem.setBillItem(currentBillItem);
            BillItemFinanceDetails fd = new BillItemFinanceDetails(currentBillItem);
            currentBillItem.setBillItemFinanceDetails(fd);
        }
        return currentBillItem;
    }

    public void setCurrentBillItem(BillItem currentBillItem) {
        this.currentBillItem = currentBillItem;
    }

    public BillItem getEditingBillItem() {
        return editingBillItem;
    }

    public void setEditingBillItem(BillItem editingBillItem) {
        this.editingBillItem = editingBillItem;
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

    public double getSaleRate() {
        return saleRate;
    }

    public void setSaleRate(double saleRate) {
        this.saleRate = saleRate;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public BillListWithTotals getBillListWithTotals() {
        return billListWithTotals;
    }

    public void setBillListWithTotals(BillListWithTotals billListWithTotals) {
        this.billListWithTotals = billListWithTotals;
    }

    public double getBillItemsTotalQty() {
        return billItemsTotalQty;
    }

    public void setBillItemsTotalQty(double billItemsTotalQty) {
        this.billItemsTotalQty = billItemsTotalQty;
    }

    public PaymentMethodData getPaymentMethodData() {
        if (paymentMethodData == null) {
            paymentMethodData = new PaymentMethodData();
        }
        return paymentMethodData;
    }

    public void setPaymentMethodData(PaymentMethodData paymentMethodData) {
        this.paymentMethodData = paymentMethodData;
    }

    public String getWarningMessage() {
        return warningMessage;
    }

    public void setWarningMessage(String warningMessage) {
        this.warningMessage = warningMessage;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public Institution getToInstitution() {
        return toInstitution;
    }

    public void setToInstitution(Institution toInstitution) {
        this.toInstitution = toInstitution;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public boolean isShowAllBillFormats() {
        return showAllBillFormats;
    }

    public void setShowAllBillFormats(boolean showAllBillFormats) {
        this.showAllBillFormats = showAllBillFormats;
    }

    public String toggleShowAllBillFormats() {
        this.showAllBillFormats = !this.showAllBillFormats;
        return "";
    }

    @PostConstruct
    public void init() {
        registerPageMetadata();
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata("pharmacy/direct_purchase", "Pharmacy Direct Purchase", "Create and manage direct purchase bills for pharmacy stock", "PharmacyDirectPurchaseController");
        metadata.addConfigOption(new ConfigOptionInfo("Allow Entering Total Purchase Value to Calculate the Purchase Rate in Direct Purchase and GRN Costing", ("When on, the Purchase Value box on Direct Purchase and the Purchase Value column on the native GRN costing page can be edited. " + "The user enters quantity and total purchase value (paid quantity only, before line discount) and the purchase rate is ") + "calculated as value / quantity, per pack for a pack item. When off, the rate is typed as before.", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Allow Wholesale Transactions in Pharmacy Purchasing", "Shows the Wholesale Rate field on the Add New Item row and item edit dialog", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Allow Retail Rate Below Purchase Rate in Pharmacy Purchasing", "Allows saving a retail rate below the purchase rate (clearance / loss-leader pricing)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Allow Adding Direct Purchase Items When Normal Quantity Is Zero And Free Quantity Is Present", "Allows adding a direct purchase item with zero normal quantity as long as free quantity is entered, " + "for fully-free supplier items. When off, quantity must be greater than zero to add an item.", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Use Save Finalize Approve Workflow for Direct Purchase", "Switches the page from single-step Settle to a Save Draft / Finalize / Approve workflow", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Enable Consignment in Pharmacy Purchasing", "Shows or hides the consignment checkbox option in the purchasing details panel", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Direct Purchase Bill Print - A4", "Renders the standard A4 print format for direct purchase bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Direct Purchase Bill Print - A4 (Custom 1)", "Renders the A4 (Custom 1) print format for direct purchase bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Direct Purchase Bill Print - A4 Details", "Renders the A4 format with costing details for direct purchase bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Direct Purchase Bill Print - Custom 1", "Renders custom print format 1 with costing details for direct purchase bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Direct Purchase Bill Print - Custom 2", "Renders custom print format 2 with costing details for direct purchase bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Direct Purchase Bill Print - Custom Letter Format", "Renders the custom letter format with costing details for direct purchase bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Show Profit % in Direct Purchase Bill", "Shows the profit percentage column on direct purchase bill printouts", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Show Retail Value in Direct Purchase Bill", "Shows the retail value column on direct purchase bill printouts", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to page configuration", "Config button visibility"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyDirectPurchaseSave", "Permission to save a direct purchase draft", "Save Draft button visibility"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyDirectPurchaseFinalize", "Permission to finalize a direct purchase draft", "Finalize button visibility"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyDirectPurchaseApprove", "Permission to approve a finalized direct purchase draft", "Controls access to the Approve Direct Purchase list page"));
        metadata.addPrivilege(new PrivilegeInfo("ChangeReceiptPrintingPaperTypes", "Access to receipt printing configuration settings", "Controls visibility of the Settings button in print preview"));
        pageMetadataRegistry.registerPage(metadata);
    }
}
