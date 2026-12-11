package com.divudi.adapters.out.legacy.bean.pharmacy;

import com.divudi.adapters.out.legacy.UiEffects;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.domain.core.data.dto.pharmacy.GrnApproveLineData;
import com.divudi.adapters.out.legacy.core.data.dto.pharmacy.GrnApproveRequest;
import com.divudi.domain.core.data.dto.pharmacy.GrnLineData;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFinanceDetails;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.domain.core.util.BigDecimalUtil;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.domain.service.pharmacy.GrnApprovalException;
import com.divudi.adapters.out.legacy.service.pharmacy.GrnCostingNativeSqlService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.math.BigDecimal;
import java.math.MathContext;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.domain.bean.pharmacy.PurchaseValueRate;

// TODO(field: ejb_reference_not_carried: grnCostingNativeSqlService: target_not_managed)
// TODO(field: ejb_reference_not_carried: grnApprovingNativeSqlService: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named(value = "grnCostingNativeSqlController")
@SessionScope
public class GrnCostingNativeSqlController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final Logger LOGGER = Logger.getLogger(GrnCostingNativeSqlController.class.getName());

    @Inject
    private SessionController sessionController;

    @Inject
    private WebUserController webUserController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private ConfigOptionController configOptionController;

    @Inject
    private PageMetadataRegistry pageMetadataRegistry;

    @Inject
    private GrnCostingController grnCostingController;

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

    private Bill approveBill;

    private Bill currentGrnBillPre;

    private boolean printPreview;

    private List<BillItem> selectedBillItems;

    private SearchKeyword searchKeyword;

    private String txtSearch;

    private double insTotal;

    private double difference;

    private Institution fromInstitution;

    private Institution referenceInstitution;

    private BillItem currentExpense;

    private Item freeItemToAdd;

    private BillItem billItemPendingDuplication;

    private Bill grnBillPendingDuplication;

    private String duplicateComment;
    // TODO(methods_dropped_legacy_signature: onEdit)

    @PostConstruct
    public void init() {
        registerPageMetadata();
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata("pharmacy/pharmacy_grn_costing_native", "Pharmacy GRN Costing (Native)", "Receive, cost, finalize and approve Goods Received Notes (GRN) against purchase orders using the native-SQL write path", "GrnCostingNativeSqlController");
        metadata.addConfigOption(new ConfigOptionInfo("Manage Costing", "Enables full landed-cost tracking (batch costRate/valueAtCostRate) when a GRN is approved", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Generate Payments for GRN, GRN Returns, Direct Purchase, and Direct Purchase Returns", "Automatically creates a Payment record when a GRN is approved", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for PHARMACY_GRN", "Custom suffix for approved GRN bill numbers (default: GRN)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy GRN - Prefix + Institution Code + Department Code + Year + Yearly Number and Yearly Number", "Bill numbering format: Prefix-InstCode-DeptCode-Year-Number", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy GRN - Prefix + Institution Code + Year + Yearly Number and Yearly Number", "Bill numbering format: Prefix-InstCode-Year-Number (institution-wide)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Institution Number Generation Strategy for Pharmacy GRN - Prefix + Institution Code + Year + Yearly Number and Yearly Number", "Controls separate institution-wide number generation for the insId field", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Purchase Value Includes Free Items", "Controls whether free-quantity items are included when computing purchase/cost values", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("GRN - Allow Free Items Not in Purchase Order", "Allows adding ad-hoc free-quantity lines to a GRN that were not on the source purchase order", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Enable Free Quantity Validation in GRN", "When enabled, blocks a GRN line's free quantity from exceeding the purchase order's ordered free quantity", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Show Profit Percentage in GRN", "Shows or hides the computed profit-margin percentage column on the GRN costing page", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("GRN - Highlight Rows With Expiry Date and Batch No Entered", "Highlights GRN item rows in green once both Date of Expiry and Batch No are entered (low-profit-margin rows keep their red warning)", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Purchase - Quantity Must Be Integer", "Validates that quantity and free quantity values are whole numbers (no decimals)", OptionScope.INSTITUTION));
        metadata.addConfigOption(new ConfigOptionInfo("Allow Entering Total Purchase Value to Calculate the Purchase Rate in Direct Purchase and GRN Costing", ("When on, the Purchase Value box on Direct Purchase and the Purchase Value column on the native GRN costing page can be edited. " + "The user enters quantity and total purchase value (paid quantity only, before line discount) and the purchase rate is ") + "calculated as value / quantity, per pack for a pack item. When off, the rate is typed as before.", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("GoodsRecipt", "Permission to receive goods against purchase orders", "Controls access to the GRN costing page and the Purchase Order receive list"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyGrnSave", "Permission to save a draft GRN", "Controls access to the Save button"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyGrnFinalize", "Permission to finalize a GRN", "Controls access to the Finalize button"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyGrnApprove", "Permission to approve a GRN (adds stock and creates the payment)", "Controls access to the Approve button"));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to configuration interface", "Controls visibility of the Config button"));
        pageMetadataRegistry.registerPage(metadata);
    }

    public void clear() {
        currentGrnBillPre = null;
        printPreview = false;
        currentExpense = null;
        difference = 0;
        insTotal = 0;
        cancelDuplicatePrompt();
    }

    // TODO(body: retention_calls_stubbed_member:getRequestParameter)
    public synchronized String navigateToResiveCostingWithSaveApprove() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToResiveCostingWithSaveApprove — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:deduplicateBillExpensesInMemory)
    public String navigateToEditGrnCosting() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToEditGrnCosting — see lower::lir's module docs");
    }

    public String navigateToLegacyView() {
        if ((currentGrnBillPre == null) || (currentGrnBillPre.getId() == null)) {
            JsfUtil.addErrorMessage("Please save this GRN before switching to Legacy View");
            return "";
        }
        Bill reloaded = billFacade.find(currentGrnBillPre.getId());
        if (reloaded == null) {
            JsfUtil.addErrorMessage("Bill not found");
            return "";
        }
        grnCostingController.setCurrentGrnBillPre(reloaded);
        return grnCostingController.navigateToEditGrnCosting();
    }

    // TODO(body: retention_calls_stubbed_member:doRequestWithSaveApprove)
    public synchronized void requestWithSaveApprove() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for requestWithSaveApprove — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:grnCostingNativeSqlService)
    private void saveExpenseLines(long billId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveExpenseLines — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:grnCostingNativeSqlService)
    private void doRequestWithSaveApprove() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for doRequestWithSaveApprove — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:grnCostingNativeSqlService)
    public synchronized void finalizeGrnWithSaveApprove() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for finalizeGrnWithSaveApprove — see lower::lir's module docs");
    }

    private void warnFreeOnlyLinesWithoutPurchaseRate() {
        List<String> itemNames = new ArrayList<>();
        for (BillItem bi : getBillItems()) {
            BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
            if (f != null && bi.getItem() != null
                    && !BigDecimalUtil.isPositive(f.getQuantity())
                    && BigDecimalUtil.isPositive(f.getFreeQuantity())
                    && !BigDecimalUtil.isPositive(f.getLineGrossRate())) {
                itemNames.add(bi.getItem().getName());
            }
        }
        if (!itemNames.isEmpty()) {
            JsfUtil.addWarningMessage("No purchase rate on free-only items: " + String.join(", ", itemNames)
                    + ". Their free value will be zero. Enter a purchase rate if you know it.");
        }
    }

    // TODO(body: retention_calls_stubbed_member:grnApprovingNativeSqlService)
    public synchronized void approveGrnWithSaveApprove() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveGrnWithSaveApprove — see lower::lir's module docs");
    }

    private void reloadCurrentGrnBillPreAfterApprove() {
        Long billId = currentGrnBillPre != null ? currentGrnBillPre.getId() : null;
        if (billId == null) {
            return;
        }
        Bill reloaded = billFacade.find(billId);
        if (reloaded == null) {
            return;
        }
        String jpql = "SELECT bi FROM BillItem bi WHERE bi.bill.id = :billId AND bi.retired = false ORDER BY bi.searialNo";
        Map<String, Object> params = new HashMap<>();
        params.put("billId", billId);
        List<BillItem> reloadedItems = billItemFacade.findByJpql(jpql, params);
        reloaded.setBillItems(reloadedItems);
        currentGrnBillPre = reloaded;
    }

    private String[] resolveGrnBillNumbers() {
        String billSuffix = configOptionApplicationController.getLongTextValueByKey("Bill Number Suffix for " + BillTypeAtomic.PHARMACY_GRN, "");
        if (billSuffix == null || billSuffix.trim().isEmpty()) {
            configOptionApplicationController.setLongTextValueByKey("Bill Number Suffix for " + BillTypeAtomic.PHARMACY_GRN, "GRN");
        }

        boolean stratInsDeptYear = configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy GRN - Prefix + Institution Code + Department Code + Year + Yearly Number and Yearly Number", false);
        boolean stratInsYear = configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy GRN - Prefix + Institution Code + Year + Yearly Number and Yearly Number", false);
        boolean stratInsIdInsYear = configOptionApplicationController.getBooleanValueByKey("Institution Number Generation Strategy for Pharmacy GRN - Prefix + Institution Code + Year + Yearly Number and Yearly Number", false);

        String deptId;
        if (stratInsDeptYear) {
            deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsDeptYearCount(
                    sessionController.getDepartment(), BillTypeAtomic.PHARMACY_GRN);
        } else if (stratInsYear) {
            deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(
                    sessionController.getDepartment(), BillTypeAtomic.PHARMACY_GRN);
        } else {
            deptId = billNumberBean.departmentBillNumberGeneratorYearly(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_GRN);
        }

        String insId;
        if (stratInsIdInsYear) {
            insId = (stratInsYear) ? deptId : billNumberBean.institutionBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(
                    sessionController.getDepartment(), BillTypeAtomic.PHARMACY_GRN);
        } else {
            if (stratInsDeptYear || stratInsYear) {
                insId = deptId;
            } else {
                insId = billNumberBean.institutionBillNumberGenerator(getSessionController().getInstitution(), BillType.PharmacyGrnBill, BillClassType.BilledBill, BillNumberSuffix.GRN);
            }
        }

        return new String[]{deptId, insId};
    }

    private void populateLineData(GrnLineData line, BillItem bi) {
        BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
        line.setBillItemId(bi.getId());
        line.setPharmaceuticalBillItemId(bi.getPharmaceuticalBillItem() != null ? bi.getPharmaceuticalBillItem().getId() : null);
        line.setBillItemFinanceDetailsId(f != null ? f.getId() : null);
        line.setItemId(bi.getItem() != null ? bi.getItem().getId() : 0L);
        line.setAmpp(bi.getItem() instanceof Ampp);
        line.setReferenceBillItemId(bi.getReferanceBillItem() != null ? bi.getReferanceBillItem().getId() : null);
        line.setSerialNo(bi.getSearialNo());
        line.setCreaterId(sessionController.getLoggedUser().getId());
        line.setDescription(bi.getDescreption());

        if (f == null) {
            return;
        }
        line.setQuantity(BigDecimalUtil.valueOrZero(f.getQuantity()).doubleValue());
        line.setFreeQuantity(BigDecimalUtil.valueOrZero(f.getFreeQuantity()).doubleValue());
        line.setQuantityByUnits(BigDecimalUtil.valueOrZero(f.getQuantityByUnits()).doubleValue());
        line.setFreeQuantityByUnits(BigDecimalUtil.valueOrZero(f.getFreeQuantityByUnits()).doubleValue());
        line.setLineGrossRate(BigDecimalUtil.valueOrZero(f.getLineGrossRate()).doubleValue());
        line.setLineDiscountRate(BigDecimalUtil.valueOrZero(f.getLineDiscountRate()).doubleValue());
        line.setLineNetRate(BigDecimalUtil.valueOrZero(f.getLineNetRate()).doubleValue());
        // grossRate feeds the Save-stage pack/unit gross purchase rate on
        // pharmaceuticalbillitem -- see GrnCostingNativeSqlService.saveLine()'s
        // Javadoc; refined to the net-of-discount rate at Approve.
        line.setGrossRate(BigDecimalUtil.valueOrZero(f.getLineGrossRate()).doubleValue());
        line.setLineGrossTotal(BigDecimalUtil.valueOrZero(f.getLineGrossTotal()).doubleValue());
        line.setLineNetTotal(BigDecimalUtil.valueOrZero(f.getLineNetTotal()).doubleValue());
        line.setGrossTotal(BigDecimalUtil.valueOrZero(f.getGrossTotal()).doubleValue());
        line.setRetailSaleRate(BigDecimalUtil.valueOrZero(f.getRetailSaleRate()).doubleValue());
        line.setRetailSaleRatePerUnit(BigDecimalUtil.valueOrZero(f.getRetailSaleRatePerUnit()).doubleValue());
        line.setWholesaleRate(BigDecimalUtil.valueOrZero(f.getWholesaleRate()).doubleValue());
        line.setWholesaleRatePerUnit(BigDecimalUtil.valueOrZero(f.getWholesaleRatePerUnit()).doubleValue());
        line.setUnitsPerPack(BigDecimalUtil.valueOrZero(f.getUnitsPerPack()).doubleValue());
        line.setValueAtPurchaseRate(BigDecimalUtil.valueOrZero(f.getValueAtPurchaseRate()).doubleValue());
        line.setValueAtRetailRate(BigDecimalUtil.valueOrZero(f.getValueAtRetailRate()).doubleValue());
        line.setLineCost(BigDecimalUtil.valueOrZero(f.getLineCost()).doubleValue());
        line.setLineCostRate(BigDecimalUtil.valueOrZero(f.getLineCostRate()).doubleValue());
        line.setValueAtCostRate(BigDecimalUtil.valueOrZero(f.getValueAtCostRate()).doubleValue());
        line.setTotalCostRate(BigDecimalUtil.valueOrZero(f.getTotalCostRate()).doubleValue());
        // Recompute rather than copy f.getProfitMargin(): several edit
        // listeners (e.g. qtyChangedListner) redistribute bill discounts/
        // expenses into totalCost without refreshing the margin, so the
        // stored value can be stale.
        BigDecimal currentProfitMargin = calculateProfitMarginForPurchasesBigDecimal(bi);
        f.setProfitMargin(currentProfitMargin);
        line.setProfitMargin(currentProfitMargin.doubleValue());
        PharmaceuticalBillItem pbi = bi.getPharmaceuticalBillItem();
        if (pbi != null) {
            line.setLastPurchaseRate(pbi.getLastPurchaseRate());
            line.setLastPurchaseRatePack(pbi.getLastPurchaseRatePack());
        }
    }

    private GrnLineData toLineData(BillItem bi) {
        GrnLineData line = new GrnLineData();
        populateLineData(line, bi);

        // Batch No / Date of Expiry, entered on this page pre-Finalize --
        // read here (Save-stage) so GrnCostingNativeSqlService.saveLine()
        // can persist them to pharmaceuticalbillitem.doe/stringValue. Without
        // this, they only ever existed in-memory and were silently dropped
        // on any fresh page reload before Finalize/Approve (#22892).
        PharmaceuticalBillItem pbi = bi.getPharmaceuticalBillItem();
        if (pbi != null) {
            line.setDoe(pbi.getDoe());
            line.setBatchNumber(pbi.getStringValue());
        }

        return line;
    }

    private GrnLineData toExpenseLineData(BillItem expense) {
        GrnLineData line = new GrnLineData();
        line.setBillItemId(expense.getId());
        line.setItemId(expense.getItem() != null ? expense.getItem().getId() : 0L);
        line.setSerialNo(expense.getSearialNo());
        line.setCreaterId(sessionController.getLoggedUser().getId());
        line.setQuantity(expense.getQty() != null ? expense.getQty() : 0.0);
        line.setLineGrossRate(expense.getRate());
        line.setLineNetRate(expense.getNetRate());
        line.setLineGrossTotal(expense.getGrossValue());
        line.setLineNetTotal(expense.getNetValue());
        line.setConsideredForCosting(expense.isConsideredForCosting());
        line.setDescription(expense.getDescreption());
        return line;
    }

    private GrnApproveLineData toApproveLineData(BillItem bi) {
        applyFinanceDetailsToPharmaceutical(bi, true);

        GrnApproveLineData line = new GrnApproveLineData();
        populateLineData(line, bi);

        PharmaceuticalBillItem pbi = bi.getPharmaceuticalBillItem();
        line.setExpiryDate(pbi != null ? pbi.getDoe() : null);
        line.setBatchNo(pbi != null ? pbi.getStringValue() : null);
        line.setPoBillItemId(bi.getReferanceBillItem() != null && bi.getReferanceBillItem().getId() != null
                ? bi.getReferanceBillItem().getId() : 0L);
        line.setPoReceivedQty(pbi != null ? Math.abs(pbi.getQty()) : 0.0);
        line.setPoReceivedFreeQty(pbi != null ? Math.abs(pbi.getFreeQty()) : 0.0);
        line.setCostRatePerUnit(pbi != null ? pbi.getCostRate() : 0.0);
        line.setPurchaseRatePerUnit(pbi != null ? pbi.getPurchaseRate() : 0.0);
        line.setRetailRatePerUnit(pbi != null ? pbi.getRetailRate() : 0.0);
        return line;
    }

    public List<BillItem> findAllBillItemsRefernceToOriginalItem(BillItem referenceBillItem) {
        List<BillItem> tmpBillItems = new ArrayList<>();
        for (BillItem i : getBillItems()) {
            if (i.getReferanceBillItem() == referenceBillItem) {
                tmpBillItems.add(i);
            }
        }
        return tmpBillItems;
    }

    public void promptDuplicateItem(BillItem originalBillItemToDuplicate) {
        if (originalBillItemToDuplicate == null) {
            return;
        }
        if (originalBillItemToDuplicate.getReferanceBillItem() == null) {
            JsfUtil.addInfoMessage("Cannot duplicate an ad-hoc free item line");
            return;
        }
        billItemPendingDuplication = originalBillItemToDuplicate;
        grnBillPendingDuplication = currentGrnBillPre;
        duplicateComment = null;
    }

    public void confirmDuplicateItem() {
        if (billItemPendingDuplication == null) {
            return;
        }
        // Session-scoped bean: the GRN in view can change (tab reuse, navigation)
        // between staging and confirming a duplication -- reject a stale prompt
        // rather than adding the staged row to a different GRN's item list.
        if (grnBillPendingDuplication != currentGrnBillPre) {
            JsfUtil.addErrorMessage("The GRN changed since this row was staged for duplication. Please try again.");
            cancelDuplicatePrompt();
            return;
        }
        if (duplicateComment == null || duplicateComment.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please enter a comment explaining why this row is being duplicated.");
            return;
        }
        performDuplicateItem(billItemPendingDuplication, duplicateComment.trim());
        cancelDuplicatePrompt();
        UiEffects.current().dialogWidget("dlgConfirmDuplicateGrnRow", false);
    }

    public void cancelDuplicatePrompt() {
        billItemPendingDuplication = null;
        grnBillPendingDuplication = null;
        duplicateComment = null;
    }

    private void performDuplicateItem(BillItem originalBillItemToDuplicate, String comment) {
        BigDecimal totalQuantityOfBillItemsRefernceToOriginalItem = BigDecimal.ZERO;
        BigDecimal totalFreeQuantityOfBillItemsRefernceToOriginalItem = BigDecimal.ZERO;

        BigDecimal remainFreeQty;
        BigDecimal remainQty;

        BillItem newBillItemCreatedByDuplication = new BillItem();
        newBillItemCreatedByDuplication.copy(originalBillItemToDuplicate);
        newBillItemCreatedByDuplication.setId(null);
        newBillItemCreatedByDuplication.setDescreption(comment);

        BillItemFinanceDetails newBifd = originalBillItemToDuplicate.getBillItemFinanceDetails().clone();
        newBifd.setId(null);
        newBifd.setBillItem(newBillItemCreatedByDuplication);

        PharmaceuticalBillItem newPharmaceuticalBillItemCreatedByDuplication = new PharmaceuticalBillItem();
        newPharmaceuticalBillItemCreatedByDuplication.copy(originalBillItemToDuplicate.getPharmaceuticalBillItem());
        newPharmaceuticalBillItemCreatedByDuplication.setId(null);
        newPharmaceuticalBillItemCreatedByDuplication.setBillItem(newBillItemCreatedByDuplication);

        newBillItemCreatedByDuplication.setItem(originalBillItemToDuplicate.getItem());
        newBillItemCreatedByDuplication.setReferanceBillItem(originalBillItemToDuplicate.getReferanceBillItem());
        newBillItemCreatedByDuplication.setPharmaceuticalBillItem(newPharmaceuticalBillItemCreatedByDuplication);
        newBillItemCreatedByDuplication.setBillItemFinanceDetails(newBifd);

        List<BillItem> tmpBillItems = findAllBillItemsRefernceToOriginalItem(originalBillItemToDuplicate.getReferanceBillItem());

        for (BillItem bi : tmpBillItems) {
            totalQuantityOfBillItemsRefernceToOriginalItem = totalQuantityOfBillItemsRefernceToOriginalItem.add(bi.getBillItemFinanceDetails().getQuantity());
            totalFreeQuantityOfBillItemsRefernceToOriginalItem = totalFreeQuantityOfBillItemsRefernceToOriginalItem.add(bi.getBillItemFinanceDetails().getFreeQuantity());
        }
        remainQty = BigDecimal.valueOf(originalBillItemToDuplicate.getPreviousRecieveQtyInUnit()).subtract(totalQuantityOfBillItemsRefernceToOriginalItem);
        remainFreeQty = BigDecimal.valueOf(originalBillItemToDuplicate.getPreviousRecieveFreeQtyInUnit()).subtract(totalFreeQuantityOfBillItemsRefernceToOriginalItem);

        newBillItemCreatedByDuplication.getPharmaceuticalBillItem().setQty(remainQty.doubleValue());
        newBifd.setQuantity(remainQty);
        newBillItemCreatedByDuplication.getPharmaceuticalBillItem().setQtyInUnit(remainQty.doubleValue());
        newBifd.setFreeQuantity(remainFreeQty);

        newBillItemCreatedByDuplication.getPharmaceuticalBillItem().setFreeQty(remainFreeQty.doubleValue());
        newBillItemCreatedByDuplication.getPharmaceuticalBillItem().setFreeQtyInUnit(remainFreeQty.doubleValue());

        newBillItemCreatedByDuplication.setTmpQty(remainQty.doubleValue());
        newBillItemCreatedByDuplication.setTmpFreeQty(remainFreeQty.doubleValue());

        newBillItemCreatedByDuplication.setPreviousRecieveQtyInUnit(originalBillItemToDuplicate.getPreviousRecieveQtyInUnit());
        newBillItemCreatedByDuplication.setPreviousRecieveFreeQtyInUnit(originalBillItemToDuplicate.getPreviousRecieveFreeQtyInUnit());
        getBillItems().add(newBillItemCreatedByDuplication);
        recalculateFinancialsBeforeAddingBillItem(newBillItemCreatedByDuplication.getBillItemFinanceDetails());
        calculateBillTotalsFromItems();
        distributeProportionalBillValuesToItems(getBillItems(), getGrnBill());
        recalculateProfitMarginsForAllItems();
        calDifference();
    }

    public void addFreeItemNotInPo() {
        if (!configOptionApplicationController.getBooleanValueByKey("GRN - Allow Free Items Not in Purchase Order", false)) {
            JsfUtil.addErrorMessage("Adding free items not in the purchase order is not enabled.");
            return;
        }
        if (freeItemToAdd == null) {
            JsfUtil.addErrorMessage("Please select an item");
            return;
        }

        List<Item> singleItemList = new ArrayList<>();
        singleItemList.add(freeItemToAdd);
        Map<Long, double[]> lastRatesMap = buildLastRatesMap(singleItemList);
        double[] rates = lastRatesMap.get(freeItemToAdd.getId());
        double lastPr = rates != null ? rates[0] : 0.0;
        double lastRr = rates != null ? rates[1] : 0.0;

        BillItem freeBillItem = new BillItem();
        freeBillItem.setSearialNo(getBillItems().size());
        freeBillItem.setItem(freeItemToAdd);
        freeBillItem.setReferanceBillItem(null);
        freeBillItem.setQty(0.0);
        freeBillItem.setTmpQty(0.0);
        freeBillItem.setTmpFreeQty(0.0);

        PharmaceuticalBillItem freePbi = new PharmaceuticalBillItem();
        freePbi.setBillItem(freeBillItem);
        freePbi.setQty(0.0);
        freePbi.setQtyInUnit(0.0);
        freePbi.setFreeQty(0.0);
        freePbi.setFreeQtyInUnit(0.0);
        freePbi.setPurchaseRate(0.0);
        freePbi.setRetailRate(lastRr);

        freeBillItem.setPharmaceuticalBillItem(freePbi);

        BillItemFinanceDetails fd = new BillItemFinanceDetails(freeBillItem);
        fd.setQuantity(BigDecimal.ZERO);
        fd.setFreeQuantity(BigDecimal.ZERO);
        fd.setLineGrossRate(BigDecimal.ZERO);
        fd.setLineDiscountRate(BigDecimal.ZERO);
        fd.setLineNetRate(BigDecimal.ZERO);
        fd.setRetailSaleRate(BigDecimal.valueOf(lastRr));

        freeBillItem.setBillItemFinanceDetails(fd);
        recalculateFinancialsBeforeAddingBillItem(fd);

        double lastGrnUnitRate = buildLastGrnUnitRateMap(singleItemList, getSessionController().getDepartment())
                .getOrDefault(freeItemToAdd.getId(), 0.0);
        freePbi.setLastPurchaseRate(lastGrnUnitRate);
        freePbi.setLastPurchaseRateInUnit(lastGrnUnitRate);
        freePbi.setLastPurchaseRatePack(lastGrnUnitRate * fd.getUnitsPerPack().doubleValue());

        getBillItems().add(freeBillItem);

        ensureBillDiscountSynchronization();
        calculateBillTotalsFromItems();
        distributeProportionalBillValuesToItems(getBillItems(), getGrnBill());
        calDifference();
        recalculateProfitMarginsForAllItems();

        freeItemToAdd = null;
        JsfUtil.addSuccessMessage("Free item added. Enter the received free quantity.");
    }

    // TODO(body: retention_calls_stubbed_member:grnCostingNativeSqlService)
    public void removeItem(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:grnCostingNativeSqlService)
    public void removeSelected() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeSelected — see lower::lir's module docs");
    }

    public void setBatch(BillItem pid) {
        if (pid.getPharmaceuticalBillItem().getDoe() == null) {
            return;
        }
        if (pid.getPharmaceuticalBillItem().getDoe().getTime() < Calendar.getInstance().getTimeInMillis()) {
            pid.getPharmaceuticalBillItem().setStringValue(null);
            return;
        }
        if (pid.getPharmaceuticalBillItem().getStringValue().trim().isEmpty()) {
            Date date = pid.getPharmaceuticalBillItem().getDoe();
            java.text.DateFormat df = new java.text.SimpleDateFormat("ddMMyyyy");
            String reportDate = df.format(date);
            pid.getPharmaceuticalBillItem().setStringValue(reportDate);
        }
    }

    // onEdit() not reproduced: its real signature needs org.primefaces.event.RowEditEvent — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:onEdit)
    public void checkQty(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkQty — see lower::lir's module docs");
    }

    private void clampQuantityToRemaining(BillItem tmp, BillItemFinanceDetails f) {
        if (tmp.getReferanceBillItem() != null) {
            double remains = getRemainingQty(tmp.getPharmaceuticalBillItem());
            if (remains < f.getQuantity().doubleValue()) {
                f.setQuantity(BigDecimal.valueOf(remains));
                tmp.setTmpQty(remains);
                JsfUtil.addErrorMessage("You cant Change Qty than Remaining qty");
            }
        }
    }

    public void onEdit(BillItem tmp) {
        setBatch(tmp);
        BillItemFinanceDetails f = tmp.getBillItemFinanceDetails();
        if (f == null) {
            return;
        }
        clampQuantityToRemaining(tmp, f);

        if (f.getLineGrossRate().compareTo(f.getRetailSaleRatePerUnit()) > 0) {
            f.setRetailSaleRatePerUnit(f.getLineGrossRate());
            JsfUtil.addErrorMessage("You cant set retail price below purchase rate");
        }
        recalculateFinancialsBeforeAddingBillItem(f);
        calculateBillTotalsFromItems();
        distributeProportionalBillValuesToItems(getBillItems(), getGrnBill());

        calDifference();
        recalculateProfitMarginsForAllItems();
    }

    private void restoreEnteredPurchaseValue(BillItemFinanceDetails f) {
        if (f == null || f.getEnteredLineGrossTotal() != null || !isPurchaseValueEntryEnabled()) {
            return;
        }
        if (PurchaseValueRate.isValueDerivedLine(f.getLineGrossTotal(), f.getQuantity(), f.getLineGrossRate())) {
            f.setEnteredLineGrossTotal(f.getLineGrossTotal());
        }
    }

    private BigDecimal exactPurchaseValue(BillItemFinanceDetails f, BigDecimal lineNetTotal, boolean includeFree) {
        BigDecimal qty = BigDecimalUtil.valueOrZero(f.getQuantity());
        if (f.getEnteredLineGrossTotal() == null || !BigDecimalUtil.isPositive(qty)) {
            return null;
        }
        if (!includeFree) {
            return lineNetTotal;
        }
        BigDecimal free = BigDecimalUtil.valueOrZero(f.getFreeQuantity());
        return lineNetTotal.multiply(qty.add(free)).divide(qty, MathContext.DECIMAL64);
    }

    // TODO(body: retention_calls_stubbed_member:onEdit)
    public void purchaseRateChangedListner(BillItem tmp) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for purchaseRateChangedListner — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:onEdit)
    public void purchaseValueChangedListner(BillItem tmp) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for purchaseValueChangedListner — see lower::lir's module docs");
    }

    public boolean isPurchaseValueEntryEnabled() {
        return configOptionApplicationController.getBooleanValueByKey("Allow Entering Total Purchase Value to Calculate the Purchase Rate in Direct Purchase and GRN Costing", false);
    }

    // getPurchaseMoneyConverter() not reproduced: its real signature needs a view class the run does not emit (com.divudi.bean.pharmacy.PurchaseMoneyDisplayConverter) — no equivalent in the target stack.

    // getPurchaseValueConverter() not reproduced: its real signature needs a view class the run does not emit (com.divudi.bean.pharmacy.PurchaseMoneyDisplayConverter) — no equivalent in the target stack.

    public void lineDiscountRateChangedListner(BillItem tmp) {
        BillItemFinanceDetails f = tmp.getBillItemFinanceDetails();
        if (f == null) {
            return;
        }
        recalculateFinancialsBeforeAddingBillItem(f);
        ensureBillDiscountSynchronization();
        calculateBillTotalsFromItems();
        distributeProportionalBillValuesToItems(getBillItems(), getGrnBill());
        calDifference();
        recalculateProfitMarginsForAllItems();
    }

    public void retailRateChangedListner(BillItem tmp) {
        BillItemFinanceDetails f = tmp.getBillItemFinanceDetails();
        if (f == null) {
            return;
        }
        recalculateFinancialsBeforeAddingBillItem(f);
        ensureBillDiscountSynchronization();
        calculateBillTotalsFromItems();
        distributeProportionalBillValuesToItems(getBillItems(), getGrnBill());
        recalculateProfitMarginsForAllItems();
        calDifference();
    }

    public void wholesaleRateChangedListner(BillItem tmp) {
        BillItemFinanceDetails f = tmp.getBillItemFinanceDetails();
        if (f == null) {
            return;
        }
        recalculateFinancialsBeforeAddingBillItem(f);
        ensureBillDiscountSynchronization();
        calculateBillTotalsFromItems();
        distributeProportionalBillValuesToItems(getBillItems(), getGrnBill());
        recalculateProfitMarginsForAllItems();
        calDifference();
    }

    public void freeQtyChangedListner(BillItem tmp) {
        BillItemFinanceDetails f = tmp.getBillItemFinanceDetails();
        if (f == null) {
            return;
        }
        if (configOptionController.getBooleanValueByKey("Pharmacy Purchase - Quantity Must Be Integer", true)) {
            BigDecimal freeQty = f.getFreeQuantity();
            if (freeQty != null && freeQty.remainder(BigDecimal.ONE).compareTo(BigDecimal.ZERO) != 0) {
                f.setFreeQuantity(BigDecimal.ZERO);
                recalculateFinancialsBeforeAddingBillItem(f);
                ensureBillDiscountSynchronization();
                calculateBillTotalsFromItems();
                distributeProportionalBillValuesToItems(getBillItems(), getGrnBill());
                calDifference();
                recalculateProfitMarginsForAllItems();
                JsfUtil.addErrorMessage("Please enter only whole numbers (integers) for free quantity. Decimal values are not allowed.");
                return;
            }
        }

        recalculateFinancialsBeforeAddingBillItem(f);
        ensureBillDiscountSynchronization();
        calculateBillTotalsFromItems();
        distributeProportionalBillValuesToItems(getBillItems(), getGrnBill());
        calDifference();
        recalculateProfitMarginsForAllItems();
    }

    public void qtyChangedListner(BillItem tmp) {
        BillItemFinanceDetails f = tmp.getBillItemFinanceDetails();
        if (f == null) {
            return;
        }
        if (configOptionController.getBooleanValueByKey("Pharmacy Purchase - Quantity Must Be Integer", true)) {
            BigDecimal qty = f.getQuantity();
            if (qty != null && qty.remainder(BigDecimal.ONE).compareTo(BigDecimal.ZERO) != 0) {
                f.setQuantity(BigDecimal.ZERO);
                recalculateFinancialsBeforeAddingBillItem(f);
                ensureBillDiscountSynchronization();
                calculateBillTotalsFromItems();
                distributeProportionalBillValuesToItems(getBillItems(), getGrnBill());
                calDifference();
                JsfUtil.addErrorMessage("Please enter only whole numbers (integers) for quantity. Decimal values are not allowed.");
                return;
            }
        }

        clampQuantityToRemaining(tmp, f);

        recalculateFinancialsBeforeAddingBillItem(f);
        ensureBillDiscountSynchronization();
        calculateBillTotalsFromItems();
        distributeProportionalBillValuesToItems(getBillItems(), getGrnBill());
        calDifference();
        recalculateProfitMarginsForAllItems();
    }

    public BillItem getCurrentExpense() {
        if (currentExpense == null) {
            currentExpense = new BillItem();
            currentExpense.setQty(1.0);
            currentExpense.setConsideredForCosting(true);
        }
        return currentExpense;
    }

    public void setCurrentExpense(BillItem currentExpense) {
        this.currentExpense = currentExpense;
    }

    public void clearCurrentExpense() {
        this.currentExpense = null;
    }

    public void onExpenseItemSelect() {
    }

    public void addExpense() {
        if (getCurrentExpense().getItem() == null) {
            JsfUtil.addErrorMessage("Expense ?");
            return;
        }
        if (currentExpense.getQty() == null || currentExpense.getQty().equals(0.0)) {
            currentExpense.setQty(1.0);
        }
        if (currentExpense.getNetRate() == 0.0) {
            currentExpense.setNetRate(currentExpense.getRate());
        }

        currentExpense.setNetValue(currentExpense.getNetRate() * currentExpense.getQty());
        currentExpense.setGrossValue(currentExpense.getRate() * currentExpense.getQty());

        getCurrentExpense().setSearialNo(getGrnBill().getBillExpenses().size());
        getCurrentExpense().setExpenseBill(getGrnBill());

        getGrnBill().getBillExpenses().add(currentExpense);

        recalculateExpenseTotals();
        calculateBillTotalsFromItems();
        distributeProportionalBillValuesToItems(getBillItems(), getGrnBill());
        calDifference();
        recalculateProfitMarginsForAllItems();

        currentExpense = null;
    }

    // TODO(body: retention_calls_stubbed_member:grnCostingNativeSqlService)
    public void removeExpense(BillItem expense) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeExpense — see lower::lir's module docs");
    }

    public void recalculateExpenseTotals() {
        double totalExpenses = 0.0;
        double expensesForCosting = 0.0;
        double expensesNotForCosting = 0.0;

        if (getGrnBill().getBillExpenses() != null) {
            for (BillItem expense : getGrnBill().getBillExpenses()) {
                if (expense.isRetired()) {
                    continue;
                }
                double expenseValue = expense.getNetValue();
                totalExpenses += expenseValue;
                if (expense.isConsideredForCosting()) {
                    expensesForCosting += expenseValue;
                } else {
                    expensesNotForCosting += expenseValue;
                }
            }
        }

        getGrnBill().setExpenseTotal(totalExpenses);
        getGrnBill().setExpensesTotalConsideredForCosting(expensesForCosting);
        getGrnBill().setExpensesTotalNotConsideredForCosting(expensesNotForCosting);
    }

    public double getExpensesTotalConsideredForCosting() {
        if (getGrnBill() == null || getGrnBill().getBillExpenses() == null || getGrnBill().getBillExpenses().isEmpty()) {
            return 0.0;
        }
        double total = 0.0;
        for (BillItem expense : getGrnBill().getBillExpenses()) {
            if (!expense.isRetired() && expense.isConsideredForCosting()) {
                total += expense.getNetValue();
            }
        }
        return total;
    }

    public double getExpensesTotalNotConsideredForCosting() {
        if (getGrnBill() == null || getGrnBill().getBillExpenses() == null || getGrnBill().getBillExpenses().isEmpty()) {
            return 0.0;
        }
        double total = 0.0;
        for (BillItem expense : getGrnBill().getBillExpenses()) {
            if (!expense.isRetired() && !expense.isConsideredForCosting()) {
                total += expense.getNetValue();
            }
        }
        return total;
    }

    public double calExpenses() {
        double tot = 0.0;
        if (getGrnBill().getBillExpenses() != null) {
            for (BillItem be : getGrnBill().getBillExpenses()) {
                if (!be.isRetired()) {
                    tot = tot + be.getNetValue();
                }
            }
        }
        return tot;
    }

    // TODO(body: retention_calls_stubbed_member:grnCostingNativeSqlService)
    private void deduplicateBillExpensesInMemory() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deduplicateBillExpensesInMemory — see lower::lir's module docs");
    }

    public boolean isShowProfitInGrnBill() {
        return configOptionApplicationController.getBooleanValueByKey("Show Profit Percentage in GRN", true);
    }

    public double calculateProfitMargin(BillItem bi) {
        return calculateProfitMarginForPurchases(bi);
    }

    public double calDifference() {
        double netTotal = getGrnBill().getNetTotal();
        difference = Math.abs(insTotal) - Math.abs(netTotal);
        return difference;
    }

    public void calculateBillTotalsFromItems() {
        calculateBillTotalsFromItemsForPurchases(getGrnBill(), getBillItems());
    }

    public void calculateBillTotalsFromItemsForPurchases(Bill bill, List<BillItem> billItems) {
        boolean includeFreeItemsInPurchaseValue = configOptionApplicationController.getBooleanValueByKey("Purchase Value Includes Free Items", true);

        recalculateExpenseTotals();

        if (billItems != null && !billItems.isEmpty()) {
            for (BillItem bi : billItems) {
                BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
                if (f != null) {
                    f.setBillExpense(BigDecimal.ZERO);
                    f.setBillDiscount(BigDecimal.ZERO);
                    f.setBillTax(BigDecimal.ZERO);

                    f.setTotalExpense(BigDecimalUtil.valueOrZero(f.getLineExpense()));
                    f.setTotalDiscount(BigDecimalUtil.valueOrZero(f.getLineDiscount()));
                    f.setTotalTax(BigDecimalUtil.valueOrZero(f.getLineTax()));

                    f.setNetTotal(BigDecimalUtil.valueOrZero(f.getLineNetTotal()));
                    f.setTotalCost(BigDecimalUtil.valueOrZero(f.getLineNetTotal()));
                }
            }
        }

        int serialNo = 0;

        BigDecimal billDiscount = BigDecimal.valueOf(bill.getDiscount());
        BigDecimal billExpense = BigDecimal.valueOf(bill.getExpensesTotalConsideredForCosting());
        BigDecimal billTax = BigDecimal.valueOf(bill.getTax());
        BigDecimal billCost = billDiscount.subtract(billExpense.add(billTax));

        BigDecimal totalLineDiscounts = BigDecimal.ZERO;
        BigDecimal totalLineExpenses = BigDecimal.ZERO;
        BigDecimal totalLineCosts = BigDecimal.ZERO;
        BigDecimal totalTaxLines = BigDecimal.ZERO;

        BigDecimal totalFreeItemValue = BigDecimal.ZERO;
        BigDecimal totalPurchase = BigDecimal.ZERO;
        BigDecimal totalRetail = BigDecimal.ZERO;
        BigDecimal totalWholesale = BigDecimal.ZERO;

        BigDecimal totalPurchaseValueFree = BigDecimal.ZERO;
        BigDecimal totalPurchaseValueNonFree = BigDecimal.ZERO;
        BigDecimal totalCostValueFree = BigDecimal.ZERO;
        BigDecimal totalRetailSaleValueFree = BigDecimal.ZERO;

        BigDecimal totalQty = BigDecimal.ZERO;
        BigDecimal totalFreeQty = BigDecimal.ZERO;
        BigDecimal totalQtyAtomic = BigDecimal.ZERO;
        BigDecimal totalFreeQtyAtomic = BigDecimal.ZERO;

        BigDecimal grossTotal = BigDecimal.ZERO;
        BigDecimal lineGrossTotal = BigDecimal.ZERO;
        BigDecimal netTotal = BigDecimal.ZERO;
        BigDecimal lineNetTotal = BigDecimal.ZERO;

        BigDecimal totalDiscount = BigDecimal.ZERO;
        BigDecimal totalExpense = BigDecimal.ZERO;
        BigDecimal totalCost = BigDecimal.ZERO;
        BigDecimal totalTax = BigDecimal.ZERO;

        for (BillItem bi : billItems) {
            PharmaceuticalBillItem pbi = bi.getPharmaceuticalBillItem();
            BillItemFinanceDetails f = bi.getBillItemFinanceDetails();

            if (bi.getQty() == null || bi.getQty() == 0.0) {
                if (bi.getItem() instanceof Ampp) {
                    bi.setQty(pbi.getQtyPacks());
                    bi.setRate(pbi.getPurchaseRatePack());
                } else if (bi.getItem() instanceof Amp) {
                    bi.setQty(pbi.getQty());
                    bi.setRate(pbi.getPurchaseRate());
                }
            } else {
                if (bi.getItem() instanceof Ampp) {
                    bi.setRate(pbi.getPurchaseRatePack());
                } else if (bi.getItem() instanceof Amp) {
                    bi.setRate(pbi.getPurchaseRate());
                }
            }

            bi.setSearialNo(serialNo++);
            double netValue = bi.getQty() * bi.getNetRate();
            if (f != null && f.getEnteredLineGrossTotal() != null && f.getLineNetTotal() != null) {
                netValue = f.getLineNetTotal().doubleValue();
            }
            bi.setNetValue(-netValue);

            if (f != null) {
                BigDecimal qty = Optional.ofNullable(f.getQuantity()).orElse(BigDecimal.ZERO);
                BigDecimal freeQty = Optional.ofNullable(f.getFreeQuantity()).orElse(BigDecimal.ZERO);
                BigDecimal qtyTotal = qty.add(freeQty);

                BigDecimal costRate = Optional.ofNullable(f.getLineCostRate()).orElse(BigDecimal.ZERO);
                BigDecimal purchaseRate = Optional.ofNullable(f.getLineNetRate()).orElse(BigDecimal.ZERO);
                BigDecimal retailRate = Optional.ofNullable(f.getRetailSaleRate()).orElse(BigDecimal.ZERO);
                BigDecimal wholesaleRate = Optional.ofNullable(f.getWholesaleRate()).orElse(BigDecimal.ZERO);

                BigDecimal retailValue = retailRate.multiply(qtyTotal);
                BigDecimal wholesaleValue = wholesaleRate.multiply(qtyTotal);
                BigDecimal freeItemValue = costRate.multiply(freeQty);

                BigDecimal freeItemCostValue = costRate.multiply(freeQty);
                BigDecimal freeItemRetailValue = retailRate.multiply(freeQty);

                totalLineDiscounts = totalLineDiscounts.add(Optional.ofNullable(f.getLineDiscount()).orElse(BigDecimal.ZERO));
                totalLineExpenses = totalLineExpenses.add(Optional.ofNullable(f.getLineExpense()).orElse(BigDecimal.ZERO));
                totalTaxLines = totalTaxLines.add(Optional.ofNullable(f.getLineTax()).orElse(BigDecimal.ZERO));
                totalLineCosts = totalLineCosts.add(Optional.ofNullable(f.getLineCost()).orElse(BigDecimal.ZERO));

                totalFreeItemValue = totalFreeItemValue.add(freeItemValue);
                totalPurchase = totalPurchase.add(Optional.ofNullable(f.getValueAtPurchaseRate()).orElse(BigDecimal.ZERO));
                totalRetail = totalRetail.add(retailValue);
                totalWholesale = totalWholesale.add(wholesaleValue);

                if (includeFreeItemsInPurchaseValue) {
                    BigDecimal freeItemPurchaseValue = purchaseRate.multiply(freeQty);
                    BigDecimal paidItemPurchaseValue = purchaseRate.multiply(qty);
                    totalPurchaseValueFree = totalPurchaseValueFree.add(freeItemPurchaseValue);
                    totalPurchaseValueNonFree = totalPurchaseValueNonFree.add(paidItemPurchaseValue);
                } else {
                    totalPurchaseValueFree = totalPurchaseValueFree.add(BigDecimal.ZERO);
                    totalPurchaseValueNonFree = totalPurchaseValueNonFree.add(Optional.ofNullable(f.getValueAtPurchaseRate()).orElse(BigDecimal.ZERO));
                }

                totalCostValueFree = totalCostValueFree.add(freeItemCostValue);
                totalRetailSaleValueFree = totalRetailSaleValueFree.add(freeItemRetailValue);

                totalQty = totalQty.add(qty);
                totalFreeQty = totalFreeQty.add(freeQty);
                totalQtyAtomic = totalQtyAtomic.add(Optional.ofNullable(f.getQuantityByUnits()).orElse(BigDecimal.ZERO));
                totalFreeQtyAtomic = totalFreeQtyAtomic.add(Optional.ofNullable(f.getFreeQuantityByUnits()).orElse(BigDecimal.ZERO));

                grossTotal = grossTotal.add(Optional.ofNullable(f.getLineNetTotal()).orElse(BigDecimal.ZERO));
                lineGrossTotal = lineGrossTotal.add(Optional.ofNullable(f.getLineGrossTotal()).orElse(BigDecimal.ZERO));
                netTotal = netTotal.add(Optional.ofNullable(f.getNetTotal()).orElse(BigDecimal.ZERO));
                lineNetTotal = lineNetTotal.add(Optional.ofNullable(f.getLineNetTotal()).orElse(BigDecimal.ZERO));

                totalDiscount = totalDiscount.add(Optional.ofNullable(f.getTotalDiscount()).orElse(BigDecimal.ZERO));
                totalExpense = totalExpense.add(Optional.ofNullable(f.getTotalExpense()).orElse(BigDecimal.ZERO));
                totalCost = totalCost.add(Optional.ofNullable(f.getTotalCost()).orElse(BigDecimal.ZERO));
                totalTax = totalTax.add(Optional.ofNullable(f.getTotalTax()).orElse(BigDecimal.ZERO));
            }
        }

        double currentBillExpensesConsideredForCosting = 0.0;
        if (bill.getBillExpenses() != null && !bill.getBillExpenses().isEmpty()) {
            for (BillItem expense : bill.getBillExpenses()) {
                if (expense.isRetired()) {
                    continue;
                }
                if (expense.isConsideredForCosting()) {
                    currentBillExpensesConsideredForCosting += expense.getNetValue();
                }
            }
        }

        netTotal = lineNetTotal.abs().add(billTax.abs()).add(BigDecimal.valueOf(currentBillExpensesConsideredForCosting).abs()).subtract(billDiscount.abs());

        BigDecimal expensesNotForCosting = BigDecimal.valueOf(bill.getExpensesTotalNotConsideredForCosting());
        BigDecimal totalBillValue = netTotal.add(expensesNotForCosting);

        bill.setTotal(lineNetTotal.doubleValue());
        bill.setNetTotal(netTotal.doubleValue());
        bill.setSaleValue(totalRetail.doubleValue());

        BillFinanceDetails bfd = bill.getBillFinanceDetails();
        if (bfd == null) {
            bfd = new BillFinanceDetails(bill);
            bill.setBillFinanceDetails(bfd);
        }

        bfd.setBillDiscount(billDiscount);
        bfd.setBillExpense(billExpense);
        bfd.setBillTaxValue(billTax);
        bfd.setBillCostValue(billCost);

        bfd.setLineDiscount(totalLineDiscounts);
        bfd.setLineExpense(totalLineExpenses);
        bfd.setItemTaxValue(totalTaxLines);
        bfd.setLineCostValue(totalLineCosts);

        bfd.setTotalDiscount(totalLineDiscounts.add(billDiscount));
        bfd.setTotalExpense(totalLineExpenses.add(billExpense));
        bfd.setTotalTaxValue(totalTaxLines.add(billTax));
        bfd.setTotalCostValue(totalLineCosts);

        bfd.setTotalOfFreeItemValues(totalFreeItemValue);
        bfd.setTotalPurchaseValue(totalPurchase);
        bfd.setTotalRetailSaleValue(totalRetail);
        bfd.setTotalWholesaleValue(totalWholesale);

        bfd.setTotalPurchaseValueFree(totalPurchaseValueFree);
        bfd.setTotalPurchaseValueNonFree(totalPurchaseValueNonFree);
        bfd.setTotalCostValueFree(totalCostValueFree);
        bfd.setTotalRetailSaleValueFree(totalRetailSaleValueFree);

        bfd.setTotalQuantity(totalQty);
        bfd.setTotalFreeQuantity(totalFreeQty);
        bfd.setTotalQuantityInAtomicUnitOfMeasurement(totalQtyAtomic);
        bfd.setTotalFreeQuantityInAtomicUnitOfMeasurement(totalFreeQtyAtomic);

        bfd.setGrossTotal(lineGrossTotal);
        bfd.setLineGrossTotal(lineGrossTotal);
        bfd.setNetTotal(netTotal);
        bfd.setLineNetTotal(lineNetTotal);

        bfd.setBillExpensesConsideredForCosting(BigDecimal.valueOf(bill.getExpensesTotalConsideredForCosting()));
        bfd.setBillExpensesNotConsideredForCosting(expensesNotForCosting);
        bfd.setTotalBillValue(totalBillValue);
    }

    public void distributeProportionalBillValuesToItems(List<BillItem> billItems, Bill bill) {
        if (bill == null) {
            return;
        }

        if (bill.getBillFinanceDetails() == null) {
            bill.setBillFinanceDetails(new BillFinanceDetails(bill));
        }

        double expenseTotal = 0.0;
        double expensesTotalConsideredForCosting = 0.0;
        double expensesTotalNotConsideredForCosting = 0.0;

        if (bill.getBillExpenses() != null && !bill.getBillExpenses().isEmpty()) {
            for (BillItem expense : bill.getBillExpenses()) {
                if (expense.isRetired()) {
                    continue;
                }
                double expenseValue = expense.getNetValue();
                boolean isConsidered = expense.isConsideredForCosting();
                expenseTotal += expenseValue;
                if (isConsidered) {
                    expensesTotalConsideredForCosting += expenseValue;
                } else {
                    expensesTotalNotConsideredForCosting += expenseValue;
                }
            }
        }

        bill.setExpenseTotal(expenseTotal);
        bill.setExpensesTotalConsideredForCosting(expensesTotalConsideredForCosting);
        bill.setExpensesTotalNotConsideredForCosting(expensesTotalNotConsideredForCosting);

        bill.getBillFinanceDetails().setBillDiscount(BigDecimal.valueOf(bill.getDiscount()));
        bill.getBillFinanceDetails().setBillTaxValue(BigDecimal.valueOf(bill.getTax()));
        bill.getBillFinanceDetails().setBillExpense(BigDecimal.valueOf(expensesTotalConsideredForCosting));

        if (billItems == null || billItems.isEmpty()) {
            return;
        }

        BigDecimal totalBasis = BigDecimal.ZERO;
        Map<BillItem, BigDecimal> itemBases = new HashMap<>();
        for (BillItem bi : billItems) {
            BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
            if (f == null) {
                continue;
            }
            BigDecimal lineNetTotal = BigDecimalUtil.valueOrZero(f.getLineNetTotal());
            BigDecimal basis = lineNetTotal;
            itemBases.put(bi, basis);
            totalBasis = totalBasis.add(basis);
        }

        if (BigDecimalUtil.isNullOrZero(totalBasis)) {
            // Nothing to distribute on a bill of free-only lines. Clear any cost left from
            // when a line still had a paid quantity, or it would reach the batch (#24932).
            for (BillItem bi : billItems) {
                if (bi.getBillItemFinanceDetails() != null) {
                    bi.getBillItemFinanceDetails().setTotalCostRate(BigDecimal.ZERO);
                }
            }
            return;
        }

        BigDecimal billDiscountTotal = BigDecimalUtil.valueOrZero(bill.getBillFinanceDetails().getBillDiscount());
        BigDecimal billExpenseTotal = BigDecimalUtil.valueOrZero(bill.getBillFinanceDetails().getBillExpense());
        BigDecimal billTaxTotal = BigDecimalUtil.valueOrZero(bill.getBillFinanceDetails().getBillTaxValue());

        for (BillItem bi : billItems) {
            BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
            if (f == null) {
                continue;
            }
            BigDecimal basis = itemBases.get(bi);
            BigDecimal ratio = basis.divide(totalBasis, 12, RoundingMode.HALF_UP);

            BigDecimal lineDiscount = BigDecimalUtil.valueOrZero(f.getLineDiscount());
            BigDecimal lineExpense = BigDecimalUtil.valueOrZero(f.getLineExpense());
            BigDecimal lineTax = BigDecimalUtil.valueOrZero(f.getLineTax());
            BigDecimal lineNetTotal = BigDecimalUtil.valueOrZero(f.getLineNetTotal());
            BigDecimal lineGrossTotal = BigDecimalUtil.valueOrZero(f.getLineGrossTotal());
            BigDecimal lineGrossRate = BigDecimalUtil.valueOrZero(f.getLineGrossRate());

            BigDecimal billDiscount = billDiscountTotal.multiply(ratio).setScale(2, RoundingMode.HALF_UP);
            BigDecimal billExpense = billExpenseTotal.multiply(ratio).setScale(2, RoundingMode.HALF_UP);
            BigDecimal billTax = billTaxTotal.multiply(ratio).setScale(2, RoundingMode.HALF_UP);

            f.setBillDiscount(billDiscount);
            f.setBillExpense(billExpense);
            f.setBillTax(billTax);

            BigDecimal totalDiscount = lineDiscount.add(billDiscount);
            BigDecimal totalExpense = lineExpense.add(billExpense);
            BigDecimal totalTax = lineTax.add(billTax);

            f.setTotalDiscount(totalDiscount);
            f.setTotalExpense(totalExpense);
            f.setTotalTax(totalTax);

            BigDecimal quantity = Optional.ofNullable(f.getQuantity()).orElse(BigDecimal.ZERO);
            BigDecimal freeQty = Optional.ofNullable(f.getFreeQuantity()).orElse(BigDecimal.ZERO);
            BigDecimal totalQty = quantity.add(freeQty);
            f.setTotalQuantity(totalQty);

            BigDecimal billDiscountRate = quantity.compareTo(BigDecimal.ZERO) > 0
                    ? billDiscount.divide(quantity, 4, RoundingMode.HALF_UP)
                    : BigDecimal.ZERO;
            f.setBillDiscountRate(billDiscountRate);

            BigDecimal totalDiscountRate = quantity.compareTo(BigDecimal.ZERO) > 0
                    ? totalDiscount.divide(quantity, 4, RoundingMode.HALF_UP)
                    : BigDecimal.ZERO;
            f.setTotalDiscountRate(totalDiscountRate);

            BigDecimal netTotal = lineGrossTotal.subtract(totalDiscount).add(totalTax).add(totalExpense);
            f.setNetTotal(netTotal);
            f.setTotalCost(netTotal);

            BigDecimal billCost = netTotal.subtract(lineNetTotal);
            f.setBillCost(billCost);

            BigDecimal qtyUnits = Optional.ofNullable(f.getTotalQuantityByUnits()).orElse(totalQty);

            BigDecimal lineCostRate = qtyUnits.compareTo(BigDecimal.ZERO) > 0
                    ? lineNetTotal.divide(qtyUnits, 6, RoundingMode.HALF_UP)
                    : BigDecimal.ZERO;
            BigDecimal billCostRate = qtyUnits.compareTo(BigDecimal.ZERO) > 0
                    ? billCost.divide(qtyUnits, 6, RoundingMode.HALF_UP)
                    : BigDecimal.ZERO;
            BigDecimal totalCostRate = qtyUnits.compareTo(BigDecimal.ZERO) > 0
                    ? netTotal.divide(qtyUnits, 6, RoundingMode.HALF_UP)
                    : BigDecimal.ZERO;

            f.setLineCostRate(lineCostRate.setScale(4, RoundingMode.HALF_UP));
            f.setBillCostRate(billCostRate.setScale(4, RoundingMode.HALF_UP));
            f.setTotalCostRate(totalCostRate.setScale(4, RoundingMode.HALF_UP));

            BigDecimal unitsPerPack = BigDecimalUtil.valueOrZero(f.getUnitsPerPack());
            if (unitsPerPack.compareTo(BigDecimal.ZERO) == 0) {
                unitsPerPack = BigDecimal.ONE;
            }
            BigDecimal costRate = BigDecimalUtil.multiply(totalCostRate, unitsPerPack);
            f.setCostRate(costRate);

            BigDecimal valueAtCostRate = BigDecimalUtil.multiply(qtyUnits, totalCostRate);
            f.setValueAtCostRate(valueAtCostRate);

            if (bi.getPharmaceuticalBillItem() != null) {
                bi.getPharmaceuticalBillItem().setCostRate(totalCostRate.doubleValue());
                BigDecimal qtyByUnits = BigDecimalUtil.valueOrZero(f.getQuantityByUnits());
                BigDecimal costValue = BigDecimalUtil.multiply(qtyByUnits, totalCostRate);
                bi.getPharmaceuticalBillItem().setCostValue(costValue.doubleValue());
            }

            f.setLineGrossRate(lineGrossRate);
            f.setBillGrossRate(BigDecimal.ZERO);
            f.setGrossRate(lineGrossRate);

            f.setLineGrossTotal(lineGrossTotal);
            f.setBillGrossTotal(BigDecimal.ZERO);
            f.setGrossTotal(lineGrossTotal);

            if (f.getLineNetRate() == null || f.getLineNetRate().compareTo(BigDecimal.ZERO) == 0) {
                BigDecimal lineNetRate = quantity.compareTo(BigDecimal.ZERO) > 0
                        ? lineNetTotal.divide(quantity, 4, RoundingMode.HALF_UP)
                        : lineGrossRate.subtract(BigDecimalUtil.valueOrZero(f.getLineDiscountRate()));
                f.setLineNetRate(lineNetRate);
            }

            BigDecimal billNetRate = quantity.compareTo(BigDecimal.ZERO) > 0
                    ? billCost.divide(quantity, 4, RoundingMode.HALF_UP)
                    : BigDecimal.ZERO;
            f.setBillNetRate(billNetRate);

            BigDecimal netRate = quantity.compareTo(BigDecimal.ZERO) > 0
                    ? netTotal.divide(quantity, 4, RoundingMode.HALF_UP)
                    : BigDecimal.ZERO;
            f.setNetRate(netRate);

            Item item = bi.getItem();
            BigDecimal freeQuantity = BigDecimalUtil.valueOrZero(f.getFreeQuantity());
            BigDecimal totalQuantity = quantity.add(freeQuantity);
            BigDecimal lineNetRateForCalc = BigDecimalUtil.valueOrZero(f.getLineNetRate());

            if (item instanceof Ampp) {
                unitsPerPack = BigDecimalUtil.valueOrZero(f.getUnitsPerPack());
                if (unitsPerPack.compareTo(BigDecimal.ZERO) == 0) {
                    unitsPerPack = BigDecimal.ONE;
                }
                BigDecimal totalQuantityInUnits = totalQuantity.multiply(unitsPerPack);
                BigDecimal lineNetRatePerUnit = lineNetRateForCalc.divide(unitsPerPack, 4, RoundingMode.HALF_UP);

                if (configOptionApplicationController.getBooleanValueByKey("Purchase Value Includes Free Items", true)) {
                    f.setValueAtPurchaseRate(totalQuantityInUnits.multiply(lineNetRatePerUnit));
                } else {
                    f.setValueAtPurchaseRate(lineNetRateForCalc.multiply(quantity));
                }
            } else {
                BigDecimal totalQuantityInUnits = totalQuantity;
                if (configOptionApplicationController.getBooleanValueByKey("Purchase Value Includes Free Items", true)) {
                    f.setValueAtPurchaseRate(totalQuantityInUnits.multiply(lineNetRateForCalc));
                } else {
                    f.setValueAtPurchaseRate(lineNetRateForCalc.multiply(quantity));
                }
            }
            // Issue #22864: a value-derived line keeps the exact value instead of qty x 4-decimal rate
            boolean includeFreeInValue = configOptionApplicationController.getBooleanValueByKey("Purchase Value Includes Free Items", true);
            BigDecimal exactValue = exactPurchaseValue(f, lineNetTotal, includeFreeInValue);
            if (exactValue != null) {
                f.setValueAtPurchaseRate(exactValue);
            }
        }

        aggregateBillTotalsFromDistributedItems(bill, billItems);
    }

    private void aggregateBillTotalsFromDistributedItems(Bill bill, List<BillItem> billItems) {
        BigDecimal totalNetTotal = BigDecimal.ZERO;
        BigDecimal totalLineNetTotal = BigDecimal.ZERO;

        BigDecimal totalCostValue = BigDecimal.ZERO;
        BigDecimal totalCostValueFree = BigDecimal.ZERO;
        BigDecimal totalCostValueNonFree = BigDecimal.ZERO;

        for (BillItem bi : billItems) {
            BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
            if (f != null) {
                totalNetTotal = totalNetTotal.add(Optional.ofNullable(f.getNetTotal()).orElse(BigDecimal.ZERO));
                totalLineNetTotal = totalLineNetTotal.add(Optional.ofNullable(f.getLineNetTotal()).orElse(BigDecimal.ZERO));

                BigDecimal itemCostValue = BigDecimalUtil.valueOrZero(f.getValueAtCostRate());
                totalCostValue = totalCostValue.add(itemCostValue);

                BigDecimal qtyByUnits = BigDecimalUtil.valueOrZero(f.getQuantityByUnits());
                BigDecimal freeQtyByUnits = BigDecimalUtil.valueOrZero(f.getFreeQuantityByUnits());
                BigDecimal costRatePerUnit = BigDecimalUtil.valueOrZero(f.getTotalCostRate());

                BigDecimal costValueNonFree = BigDecimalUtil.multiply(qtyByUnits, costRatePerUnit);
                BigDecimal costValueFree = BigDecimalUtil.multiply(freeQtyByUnits, costRatePerUnit);

                totalCostValueNonFree = totalCostValueNonFree.add(costValueNonFree);
                totalCostValueFree = totalCostValueFree.add(costValueFree);
            }
        }

        bill.setNetTotal(totalNetTotal.doubleValue());
        bill.setTotal(totalLineNetTotal.doubleValue());

        if (bill.getBillFinanceDetails() != null) {
            BillFinanceDetails bfd = bill.getBillFinanceDetails();
            bfd.setTotalCostValue(totalCostValue);
            bfd.setTotalCostValueFree(totalCostValueFree);
            bfd.setTotalCostValueNonFree(totalCostValueNonFree);
        }
    }

    public void recalculateFinancialsBeforeAddingBillItem(BillItemFinanceDetails billItemFinanceDetails) {
        if (billItemFinanceDetails == null || billItemFinanceDetails.getBillItem() == null) {
            return;
        }
        BillItem billItem = billItemFinanceDetails.getBillItem();
        if (billItem.getPharmaceuticalBillItem() == null) {
            return;
        }
        PharmaceuticalBillItem pbi = billItem.getPharmaceuticalBillItem();

        Double prPerUnit;
        Double rrPerUnit;
        BigDecimal qty = BigDecimalUtil.valueOrZero(billItemFinanceDetails.getQuantity());
        BigDecimal freeQty = BigDecimalUtil.valueOrZero(billItemFinanceDetails.getFreeQuantity());
        BigDecimal lineGrossRate = BigDecimalUtil.valueOrZero(billItemFinanceDetails.getLineGrossRate());
        BigDecimal lineDiscountRate = BigDecimalUtil.valueOrZero(billItemFinanceDetails.getLineDiscountRate());
        BigDecimal retailRate = BigDecimalUtil.valueOrZero(billItemFinanceDetails.getRetailSaleRate());

        BigDecimal lineGrossTotal = lineGrossRate.multiply(qty);
        if (billItemFinanceDetails.getEnteredLineGrossTotal() != null && BigDecimalUtil.isPositive(qty)) {
            // Issue #22864: the typed purchase value is the truth. The rate follows it at full
            // precision and the gross stays exactly what was typed (it matches the invoice).
            lineGrossTotal = billItemFinanceDetails.getEnteredLineGrossTotal();
            lineGrossRate = PurchaseValueRate.derive(lineGrossTotal, qty);
        }
        BigDecimal lineDiscountValue = lineDiscountRate.multiply(qty);
        BigDecimal lineNetTotal = lineGrossTotal.subtract(lineDiscountValue);
        // A free-only line (qty 0) keeps its entered rate, as Direct Purchase does. Its line
        // totals stay 0, so bill totals and cost are unaffected (#24932).
        BigDecimal lineNetRate = BigDecimalUtil.isPositive(qty)
                ? lineNetTotal.divide(qty, 4, RoundingMode.HALF_UP)
                : lineGrossRate.subtract(lineDiscountRate);

        Item item = billItemFinanceDetails.getBillItem().getItem();
        BigDecimal totalQty = qty.add(freeQty);

        BigDecimal unitsPerPack;
        BigDecimal qtyInUnits;
        BigDecimal freeQtyInUnits;
        BigDecimal totalQtyInUnits;
        if (item instanceof Ampp) {
            double dblVal = item.getDblValue();
            unitsPerPack = dblVal > 0.0 ? BigDecimal.valueOf(dblVal) : BigDecimal.ONE;
            qtyInUnits = qty.multiply(unitsPerPack);
            freeQtyInUnits = freeQty.multiply(unitsPerPack);
            totalQtyInUnits = totalQty.multiply(unitsPerPack);
            prPerUnit = lineNetRate.divide(unitsPerPack, 4, RoundingMode.HALF_UP).doubleValue();
            rrPerUnit = retailRate.divide(unitsPerPack, 4, RoundingMode.HALF_UP).doubleValue();
        } else {
            unitsPerPack = BigDecimal.ONE;
            qtyInUnits = qty;
            freeQtyInUnits = freeQty;
            totalQtyInUnits = totalQty;
            prPerUnit = lineNetRate.doubleValue();
            rrPerUnit = retailRate.doubleValue();
        }

        billItemFinanceDetails.setUnitsPerPack(unitsPerPack);
        billItemFinanceDetails.setQuantityByUnits(qtyInUnits);
        billItemFinanceDetails.setFreeQuantityByUnits(freeQtyInUnits);
        billItemFinanceDetails.setTotalQuantityByUnits(totalQtyInUnits);

        BigDecimal lineCostRate = BigDecimalUtil.isPositive(totalQtyInUnits)
                ? lineNetTotal.divide(totalQtyInUnits, 4, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;

        BigDecimal retailValue = BigDecimal.valueOf(rrPerUnit).multiply(totalQtyInUnits);
        BigDecimal purchaseValue = BigDecimal.valueOf(prPerUnit).multiply(totalQtyInUnits);
        BigDecimal exactPurchaseValueWithFree = exactPurchaseValue(billItemFinanceDetails, lineNetTotal, true);
        if (exactPurchaseValueWithFree != null) {
            purchaseValue = exactPurchaseValueWithFree;
        }

        billItemFinanceDetails.setLineGrossRate(lineGrossRate);
        billItemFinanceDetails.setLineNetRate(lineNetRate);

        billItemFinanceDetails.setRetailSaleRatePerUnit(
                BigDecimalUtil.isPositive(unitsPerPack)
                ? retailRate.divide(unitsPerPack, 4, RoundingMode.HALF_UP)
                : BigDecimal.ZERO
        );

        BigDecimal wholesaleRate = BigDecimalUtil.valueOrZero(billItemFinanceDetails.getWholesaleRate());
        billItemFinanceDetails.setWholesaleRatePerUnit(
                BigDecimalUtil.isPositive(unitsPerPack)
                ? wholesaleRate.divide(unitsPerPack, 4, RoundingMode.HALF_UP)
                : BigDecimal.ZERO
        );

        billItemFinanceDetails.setLineDiscount(lineDiscountValue);
        billItemFinanceDetails.setLineGrossTotal(lineGrossTotal);
        billItemFinanceDetails.setLineNetTotal(lineNetTotal);
        billItemFinanceDetails.setLineCost(lineNetTotal);
        billItemFinanceDetails.setLineCostRate(lineCostRate);
        billItemFinanceDetails.setTotalQuantity(totalQty);

        billItemFinanceDetails.setCostRate(lineCostRate.multiply(unitsPerPack));

        billItemFinanceDetails.setPurchaseRate(lineNetRate);

        billItemFinanceDetails.setValueAtCostRate(
                lineCostRate.multiply(totalQtyInUnits)
        );

        if (configOptionApplicationController.getBooleanValueByKey("Purchase Value Includes Free Items", true)) {
            BigDecimal purchaseRatePerUnit = BigDecimal.valueOf(prPerUnit);
            billItemFinanceDetails.setValueAtPurchaseRate(
                    totalQtyInUnits.multiply(purchaseRatePerUnit)
            );
        } else {
            billItemFinanceDetails.setValueAtPurchaseRate(
                    billItemFinanceDetails.getLineNetRate().multiply(qty)
            );
        }
        if (exactPurchaseValueWithFree != null) {
            boolean includeFree = configOptionApplicationController.getBooleanValueByKey("Purchase Value Includes Free Items", true);
            billItemFinanceDetails.setValueAtPurchaseRate(includeFree ? exactPurchaseValueWithFree : lineNetTotal);
        }

        if (BigDecimalUtil.isPositive(totalQtyInUnits)) {
            BigDecimal retailRatePerUnit = BigDecimal.valueOf(rrPerUnit);
            billItemFinanceDetails.setValueAtRetailRate(
                    totalQtyInUnits.multiply(retailRatePerUnit)
            );

            BigDecimal wholesaleRatePerUnit = billItemFinanceDetails.getWholesaleRatePerUnit();
            if (wholesaleRatePerUnit != null && wholesaleRatePerUnit.compareTo(BigDecimal.ZERO) > 0) {
                billItemFinanceDetails.setValueAtWholesaleRate(
                        totalQtyInUnits.multiply(wholesaleRatePerUnit)
                );
            }
        } else {
            billItemFinanceDetails.setValueAtRetailRate(BigDecimal.ZERO);
            billItemFinanceDetails.setValueAtWholesaleRate(BigDecimal.ZERO);
        }

        billItemFinanceDetails.setProfitMargin(calculateProfitMarginForPurchasesBigDecimal(billItemFinanceDetails.getBillItem()));

        BillItem bi = billItemFinanceDetails.getBillItem();
        if (bi != null) {
            bi.setRate(lineGrossRate.doubleValue());
            bi.setQty(qty.doubleValue());
            bi.setNetRate(lineNetRate.doubleValue());
            bi.setGrossValue(lineGrossTotal.doubleValue());
            BigDecimal biNetValue = lineNetRate.multiply(qty);
            if (billItemFinanceDetails.getEnteredLineGrossTotal() != null && BigDecimalUtil.isPositive(qty)) {
                biNetValue = lineNetTotal;
            }
            bi.setNetValue(0 - biNetValue.doubleValue());
        }

        pbi.setRetailRate(rrPerUnit);
        pbi.setRetailRateInUnit(rrPerUnit);
        pbi.setRetailRatePack(retailRate.doubleValue());

        pbi.setRetailPackValue(retailValue.doubleValue());
        pbi.setRetailValue(retailValue.doubleValue());

        pbi.setPurchaseRate(prPerUnit);
        pbi.setPurchaseRatePack(lineNetRate.doubleValue());

        pbi.setPurchaseRatePackValue(purchaseValue.doubleValue());
        pbi.setPurchaseValue(purchaseValue.doubleValue());

        pbi.setCostRate(lineCostRate.doubleValue());

        pbi.setQty(qtyInUnits.doubleValue());
        pbi.setFreeQty(freeQtyInUnits.doubleValue());
    }

    public void recalculateFinancialsBeforeAddingBillItemPreservingDistributedCosts(BillItemFinanceDetails billItemFinanceDetails) {
        BillItem billItem = billItemFinanceDetails.getBillItem();
        if (billItem == null || billItem.getPharmaceuticalBillItem() == null) {
            return;
        }
        PharmaceuticalBillItem pbi = billItem.getPharmaceuticalBillItem();
        Item item = billItem.getItem();

        BigDecimal lineNetRate = BigDecimalUtil.valueOrZero(billItemFinanceDetails.getLineNetRate());
        BigDecimal quantity = BigDecimalUtil.valueOrZero(billItemFinanceDetails.getQuantity());
        BigDecimal freeQuantity = BigDecimalUtil.valueOrZero(billItemFinanceDetails.getFreeQuantity());
        BigDecimal unitsPerPack = BigDecimalUtil.valueOrZero(billItemFinanceDetails.getUnitsPerPack());
        if (unitsPerPack.compareTo(BigDecimal.ZERO) == 0) {
            unitsPerPack = BigDecimal.ONE;
        }

        BigDecimal totalQtyByUnits = BigDecimalUtil.valueOrZero(billItemFinanceDetails.getTotalQuantityByUnits());
        BigDecimal totalCostRate = billItemFinanceDetails.getTotalCostRate();

        Double prPerUnit;
        if (item instanceof Ampp) {
            prPerUnit = lineNetRate.divide(unitsPerPack, 4, RoundingMode.HALF_UP).doubleValue();
        } else {
            prPerUnit = lineNetRate.doubleValue();
        }

        pbi.setPurchaseRate(prPerUnit);
        pbi.setPurchaseRatePack(lineNetRate.doubleValue());

        BigDecimal purchaseValue;
        if (configOptionApplicationController.getBooleanValueByKey("Purchase Value Includes Free Items", true)) {
            purchaseValue = BigDecimal.valueOf(prPerUnit).multiply(totalQtyByUnits);
        } else {
            BigDecimal paidQtyInUnits = quantity.multiply(unitsPerPack);
            purchaseValue = BigDecimal.valueOf(prPerUnit).multiply(paidQtyInUnits);
        }
        BigDecimal exactValueKept = exactPurchaseValue(billItemFinanceDetails,
                BigDecimalUtil.valueOrZero(billItemFinanceDetails.getLineNetTotal()),
                configOptionApplicationController.getBooleanValueByKey("Purchase Value Includes Free Items", true));
        if (exactValueKept != null) {
            purchaseValue = exactValueKept;
        }
        pbi.setPurchaseRatePackValue(purchaseValue.doubleValue());
        pbi.setPurchaseValue(purchaseValue.doubleValue());

        if (totalCostRate != null && totalCostRate.compareTo(BigDecimal.ZERO) > 0) {
            BigDecimal costRate = BigDecimalUtil.multiply(totalCostRate, unitsPerPack);
            billItemFinanceDetails.setCostRate(costRate);

            BigDecimal valueAtCostRate = BigDecimalUtil.multiply(totalQtyByUnits, totalCostRate);
            billItemFinanceDetails.setValueAtCostRate(valueAtCostRate);

            pbi.setCostRate(totalCostRate.doubleValue());
        }

        billItemFinanceDetails.setValueAtPurchaseRate(purchaseValue);
    }

    private void applyFinanceDetailsToPharmaceutical(BillItem bi) {
        applyFinanceDetailsToPharmaceutical(bi, false);
    }

    private void applyFinanceDetailsToPharmaceutical(BillItem bi, boolean preserveDistributedCosts) {
        if (bi == null) {
            return;
        }

        BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
        PharmaceuticalBillItem pbi = bi.getPharmaceuticalBillItem();

        if (f == null || pbi == null) {
            return;
        }

        if (preserveDistributedCosts) {
            recalculateFinancialsBeforeAddingBillItemPreservingDistributedCosts(f);
        } else {
            recalculateFinancialsBeforeAddingBillItem(f);
        }

        if (bi.getItem() instanceof Ampp) {
            BigDecimal unitsPerPack = Optional.ofNullable(f.getUnitsPerPack()).orElse(BigDecimal.ONE);
            BigDecimal qtyPacks = Optional.ofNullable(f.getQuantity()).orElse(BigDecimal.ZERO);
            BigDecimal qtyUnits = qtyPacks.multiply(unitsPerPack);
            BigDecimal freeQtyPacks = Optional.ofNullable(f.getFreeQuantity()).orElse(BigDecimal.ZERO);
            BigDecimal freeQtyUnits = freeQtyPacks.multiply(unitsPerPack);

            pbi.setQty(qtyUnits.doubleValue());
            pbi.setQtyInUnit(pbi.getQty());
            pbi.setQtyPacks(qtyPacks.doubleValue());

            pbi.setFreeQty(freeQtyUnits.doubleValue());
            pbi.setFreeQtyInUnit(pbi.getFreeQty());
            pbi.setFreeQtyPacks(freeQtyPacks.doubleValue());

            BigDecimal totalCostRate = Optional.ofNullable(f.getTotalCostRate()).orElse(BigDecimal.ZERO);
            pbi.setCostRate(totalCostRate.doubleValue());

            pbi.setRetailRate(Optional.ofNullable(f.getRetailSaleRatePerUnit()).orElse(BigDecimal.ZERO).doubleValue());
            pbi.setRetailRatePack(Optional.ofNullable(f.getRetailSaleRate()).orElse(BigDecimal.ZERO).doubleValue());
            pbi.setRetailRateInUnit(Optional.ofNullable(f.getRetailSaleRatePerUnit()).orElse(BigDecimal.ZERO).doubleValue());

            pbi.setWholesaleRate(Optional.ofNullable(f.getWholesaleRatePerUnit()).orElse(BigDecimal.ZERO).doubleValue());
            pbi.setWholesaleRatePack(Optional.ofNullable(f.getWholesaleRate()).orElse(BigDecimal.ZERO).doubleValue());

            bi.setQty(qtyPacks.doubleValue());
            bi.setRate(pbi.getPurchaseRatePack());
        } else {
            BigDecimal qty = Optional.ofNullable(f.getQuantityByUnits()).orElse(BigDecimal.ZERO);
            BigDecimal freeQty = Optional.ofNullable(f.getFreeQuantityByUnits()).orElse(BigDecimal.ZERO);

            pbi.setQty(qty.doubleValue());
            pbi.setQtyInUnit(pbi.getQty());
            pbi.setQtyPacks(pbi.getQty());

            pbi.setFreeQty(freeQty.doubleValue());
            pbi.setFreeQtyInUnit(pbi.getFreeQty());
            pbi.setFreeQtyPacks(pbi.getFreeQty());

            BigDecimal totalCostRate = Optional.ofNullable(f.getTotalCostRate()).orElse(BigDecimal.ZERO);
            pbi.setCostRate(totalCostRate.doubleValue());

            double r = Optional.ofNullable(f.getRetailSaleRatePerUnit()).orElse(BigDecimal.ZERO).doubleValue();
            pbi.setRetailRate(r);
            pbi.setRetailRatePack(r);
            pbi.setRetailRateInUnit(r);

            double wr = Optional.ofNullable(f.getWholesaleRatePerUnit()).orElse(BigDecimal.ZERO).doubleValue();
            pbi.setWholesaleRate(wr);
            pbi.setWholesaleRatePack(wr);

            bi.setQty(qty.doubleValue());
            bi.setRate(pbi.getPurchaseRate());
        }
    }

    public double calculateProfitMarginForPurchases(BillItem bi) {
        return calculateProfitMarginForPurchasesBigDecimal(bi).doubleValue();
    }

    public BigDecimal calculateProfitMarginForPurchasesBigDecimal(BillItem bi) {
        if (bi == null) {
            return BigDecimal.ZERO;
        }

        BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
        if (f == null) {
            return BigDecimal.ZERO;
        }

        BigDecimal effectiveCost = BigDecimalUtil.valueOrZero(f.getTotalCost());
        if (effectiveCost.compareTo(BigDecimal.ZERO) == 0) {
            effectiveCost = BigDecimalUtil.valueOrZero(
                    f.getNetTotal() != null ? f.getNetTotal() : f.getLineNetTotal()
            );
        }
        if (effectiveCost.compareTo(BigDecimal.ZERO) <= 0) {
            return BigDecimal.ZERO;
        }

        BigDecimal totalUnits = BigDecimalUtil.valueOrZero(f.getTotalQuantityByUnits());
        BigDecimal retailPerUnit = BigDecimalUtil.valueOrZero(f.getRetailSaleRatePerUnit());
        BigDecimal totalPotentialIncome = totalUnits.multiply(retailPerUnit);

        return totalPotentialIncome.subtract(effectiveCost)
                .divide(effectiveCost, 4, RoundingMode.HALF_UP)
                .multiply(BigDecimal.valueOf(100));
    }

    private void recalculateProfitMarginsForAllItems() {
        if (getBillItems() == null || getBillItems().isEmpty()) {
            return;
        }
        for (BillItem item : getBillItems()) {
            if (item != null && item.getBillItemFinanceDetails() != null) {
                BigDecimal profitMargin = calculateProfitMarginForPurchasesBigDecimal(item);
                item.getBillItemFinanceDetails().setProfitMargin(profitMargin);
            }
        }
    }

    private void ensureBillDiscountSynchronization() {
        if (getGrnBill() == null) {
            return;
        }
        if (getGrnBill().getBillFinanceDetails() == null) {
            getGrnBill().setBillFinanceDetails(new BillFinanceDetails(getGrnBill()));
        }
        getGrnBill().getBillFinanceDetails().setBillDiscount(BigDecimal.valueOf(getGrnBill().getDiscount()));
        getGrnBill().getBillFinanceDetails().setBillTaxValue(BigDecimal.valueOf(getGrnBill().getTax()));
    }

    public void calculateRetailSaleValueAndFreeValueAtPurchaseRate(Bill b) {
        double sale = 0.0;
        double free = 0.0;

        for (BillItem i : b.getBillItems()) {
            PharmaceuticalBillItem ph = i.getPharmaceuticalBillItem();
            if (ph == null) {
                continue;
            }
            sale += (ph.getQty() + ph.getFreeQty()) * ph.getRetailRate();
            free += ph.getFreeQty() * ph.getPurchaseRate();
        }
        b.setSaleValue(Math.abs(sale));
        b.setFreeValue(Math.abs(free));
    }

    private double updateBalanceForGrn(Bill grn) {
        if (grn == null || grn.getPaymentMethod() == null) {
            return 0.0;
        }
        double balance;
        switch (grn.getPaymentMethod()) {
            case Agent:
            case Card:
            case Cash:
            case Cheque:
            case MultiplePaymentMethods:
            case OnCall:
            case OnlineSettlement:
            case PatientDeposit:
            case Slip:
            case Staff:
            case YouOweMe:
            case ewallet:
                balance = 0.0;
                break;
            case Credit:
                balance = Math.abs(grn.getNetTotal());
                break;
            default:
                balance = 0.0;
        }
        grn.setBalance(balance);
        return balance;
    }

    public String errorCheck(Bill b, List<BillItem> billItems) {
        String msg = "";

        if (b.getInvoiceNumber() == null || b.getInvoiceNumber().trim().isEmpty()) {
            msg = "Please Fill invoice number";
        }

        if (b.getPaymentMethod() != null && b.getPaymentMethod() == PaymentMethod.Cheque) {
            if (b.getBank() == null || b.getBank().getId() == null || b.getChequeRefNo() == null) {
                msg = "Please select Cheque Number and Bank";
            }
        }

        if (b.getPaymentMethod() != null && b.getPaymentMethod() == PaymentMethod.Slip) {
            if (b.getBank() == null || b.getBank().getId() == null || b.getComments() == null) {
                msg = "Please Fill Memo and Bank";
            }
        }

        if (billItems.isEmpty()) {
            msg = "There is no Item to receive";
        }

        if (checkItemBatch(billItems)) {
            msg = "Please Fill Batch deatail and Sale Price to All Item";
        }

        if (b.getReferenceInstitution() == null) {
            msg = "Please Fill Reference Institution";
        }

        String quantityValidationMsg = validateGrnQuantities(billItems);
        if (!quantityValidationMsg.isEmpty()) {
            msg = quantityValidationMsg;
        }

        String discountValidationMsg = validateLineDiscountRates(billItems);
        if (!discountValidationMsg.isEmpty()) {
            msg = discountValidationMsg;
        }

        return msg;
    }

    private String validateLineDiscountRates(List<BillItem> billItems) {
        for (BillItem bi : billItems) {
            BillItemFinanceDetails f = bi.getBillItemFinanceDetails();
            if (f == null) {
                continue;
            }
            BigDecimal grossRate = f.getLineGrossRate();
            BigDecimal discountRate = f.getLineDiscountRate();
            if (grossRate == null || discountRate == null) {
                continue;
            }
            if (discountRate.compareTo(grossRate) > 0) {
                String itemName = bi.getItem() != null ? bi.getItem().getName() : "Unknown Item";
                return "Item " + itemName + ": Discount Rate cannot exceed Purchase Rate (results in a negative net rate)";
            }
        }
        return "";
    }

    private String validateGrnQuantities(List<BillItem> billItems) {
        if (getApproveBill() == null) {
            return "";
        }

        // Aggregate THIS GRN's own lines by PO item first. A single PO line can
        // be split/duplicated across multiple GRN lines for the same item, and
        // each line individually staying under the remaining qty does not
        // guarantee their SUM does -- checking line-by-line against
        // "previously received (other GRNs) + this one line" let an aggregate
        // over-receipt slip through silently (#22893: 20 received against 15
        // ordered, split across 2 duplicate lines, no validation error).
        Map<Long, Double> currentGrnQtyByPoItem = new HashMap<>();
        Map<Long, Double> currentGrnFreeQtyByPoItem = new HashMap<>();
        Map<Long, PharmaceuticalBillItem> poItemById = new HashMap<>();
        Map<Long, String> itemNameByPoItem = new HashMap<>();

        for (BillItem grnItem : billItems) {
            if (grnItem.getReferanceBillItem() == null || grnItem.getPharmaceuticalBillItem() == null) {
                continue;
            }

            BillItem purchaseOrderItem = grnItem.getReferanceBillItem();
            PharmaceuticalBillItem poItem = purchaseOrderItem.getPharmaceuticalBillItem();

            if (poItem == null || poItem.getId() == null) {
                continue;
            }

            PharmaceuticalBillItem currentGrnPbi = grnItem.getPharmaceuticalBillItem();

            Long poItemId = poItem.getId();
            currentGrnQtyByPoItem.merge(poItemId, currentGrnPbi.getQty(), Double::sum);
            currentGrnFreeQtyByPoItem.merge(poItemId, currentGrnPbi.getFreeQty(), Double::sum);
            poItemById.putIfAbsent(poItemId, poItem);
            itemNameByPoItem.putIfAbsent(poItemId, grnItem.getItem() != null ? grnItem.getItem().getName() : "Unknown Item");
        }

        boolean enableFreeQtyValidation = configOptionApplicationController.getBooleanValueByKey("Enable Free Quantity Validation in GRN", false);

        for (Map.Entry<Long, PharmaceuticalBillItem> e : poItemById.entrySet()) {
            Long poItemId = e.getKey();
            PharmaceuticalBillItem poItem = e.getValue();

            double orderedQty = poItem.getQty();
            double orderedFreeQty = poItem.getFreeQty();
            double currentGrnQty = currentGrnQtyByPoItem.getOrDefault(poItemId, 0.0);
            double currentGrnFreeQty = currentGrnFreeQtyByPoItem.getOrDefault(poItemId, 0.0);

            double previouslyReceivedQty = calculateRemainigQtyFromOrder(poItem);
            double previouslyReceivedFreeQty = calculateRemainingFreeQtyFromOrder(poItem);
            // Remaining is floored at 0 (#25284): once an earlier GRN has
            // over-received, a line clamped to 0 is valid and must pass, while
            // any positive quantity is still refused.
            double remainingQty = Math.max(0.0, orderedQty - previouslyReceivedQty);
            double remainingFreeQty = Math.max(0.0, orderedFreeQty - previouslyReceivedFreeQty);

            if (currentGrnQty > remainingQty) {
                return "Item " + itemNameByPoItem.get(poItemId) + " cannot receive " + currentGrnQty
                        + " as it exceeds ordered quantity. Ordered: " + orderedQty + ", Already received: " + previouslyReceivedQty
                        + ", Remaining: " + remainingQty;
            }

            if (enableFreeQtyValidation && currentGrnFreeQty > remainingFreeQty) {
                return "Item " + itemNameByPoItem.get(poItemId) + " cannot receive " + currentGrnFreeQty
                        + " free quantity as it exceeds ordered free quantity. Ordered free: " + orderedFreeQty
                        + ", Already received free: " + previouslyReceivedFreeQty
                        + ", Remaining free: " + remainingFreeQty;
            }
        }

        return "";
    }

    public boolean checkItemBatch(List<BillItem> list) {
        for (BillItem i : list) {
            PharmaceuticalBillItem ph = i.getPharmaceuticalBillItem();
            if (ph == null) {
                continue;
            }
            if (ph.getQty() != 0.0 || ph.getFreeQty() != 0.0) {
                if (ph.getDoe() == null || ph.getStringValue() == null || ph.getStringValue().trim().isEmpty()) {
                    return true;
                }
            }
            if (ph.getQty() != 0.0 && ph.getPurchaseRate() > ph.getRetailRate()) {
                return true;
            }
        }
        return false;
    }

    private boolean isPurchaseOrderFullyReceived(Bill purchaseOrderBill) {
        if (purchaseOrderBill == null) {
            return false;
        }

        List<PharmaceuticalBillItem> orderItems = pharmaceuticalBillItemFacade.getPharmaceuticalBillItems(purchaseOrderBill);

        if (orderItems == null || orderItems.isEmpty()) {
            return true;
        }

        for (PharmaceuticalBillItem orderItem : orderItems) {
            double calculatedReturns = calculateRemainigQtyFromOrder(orderItem);
            double remainingQty = Math.abs(orderItem.getQtyInUnit()) - Math.abs(calculatedReturns);
            double remainingFreeQty = orderItem.getFreeQty() - calculateRemainingFreeQtyFromOrder(orderItem);

            if (remainingQty > 0 || remainingFreeQty > 0) {
                return false;
            }
        }

        return true;
    }

    public double calculateRemainigQtyFromOrder(PharmaceuticalBillItem po) {
        double billed = getTotalQty(po.getBillItem(), BillTypeAtomic.PHARMACY_GRN);
        double cancelled = getTotalQty(po.getBillItem(), BillTypeAtomic.PHARMACY_GRN_CANCELLED);
        double recieveNet = Math.abs(billed) - Math.abs(cancelled);
        return Math.abs(recieveNet);
    }

    public double calculateRemainingFreeQtyFromOrder(PharmaceuticalBillItem po) {
        double billed = getTotalFreeQty(po.getBillItem(), BillTypeAtomic.PHARMACY_GRN);
        double cancelled = getTotalFreeQty(po.getBillItem(), BillTypeAtomic.PHARMACY_GRN_CANCELLED);
        double recieveNet = Math.abs(billed) - Math.abs(cancelled);
        return Math.abs(recieveNet);
    }

    public double getTotalQty(BillItem pobi, BillTypeAtomic billTypeAtomic) {
        String sql = (((("Select COALESCE(SUM(COALESCE(bi.pharmaceuticalBillItem.qty,0)),0) " + " from BillItem bi ") + " where (bi.retired=false or bi.retired is null) ") + " and (bi.bill.retired=false or bi.bill.retired is null) ") + " and bi.referanceBillItem=:pobi ") + " and bi.bill.billTypeAtomic=:bta";
        Map<String, Object> hm = new HashMap<>();
        hm.put("pobi", pobi);
        hm.put("bta", billTypeAtomic);
        return pharmaceuticalBillItemFacade.findDoubleByJpql(sql, hm);
    }

    public double getTotalFreeQty(BillItem pobi, BillTypeAtomic billTypeAtomic) {
        String sql = (((("Select COALESCE(SUM(COALESCE(bi.pharmaceuticalBillItem.freeQty,0)),0) " + " from BillItem bi ") + " where (bi.retired=false or bi.retired is null) ") + " and (bi.bill.retired=false or bi.bill.retired is null) ") + " and bi.referanceBillItem=:pobi ") + " and bi.bill.billTypeAtomic=:bta";
        Map<String, Object> hm = new HashMap<>();
        hm.put("pobi", pobi);
        hm.put("bta", billTypeAtomic);
        return pharmaceuticalBillItemFacade.findDoubleByJpql(sql, hm);
    }

    public double getRemainingQty(PharmaceuticalBillItem ph) {
        String sql = "Select p from PharmaceuticalBillItem p where p.billItem.id = " + ph.getBillItem().getReferanceBillItem().getId();
        PharmaceuticalBillItem po = pharmaceuticalBillItemFacade.findFirstByJpql(sql);
        double poQty;
        double remainsFree;
        poQty = po.getQtyInUnit();
        remainsFree = poQty - calculateRemainingFreeQtyFromOrder(po);
        return remainsFree;
    }

    private Map<Long, Double> buildReceivedQtyMap(Bill poBill, BillTypeAtomic billTypeAtomic) {
        String jpql = "SELECT bi.referanceBillItem.id,"
                + " COALESCE(SUM(COALESCE(bi.pharmaceuticalBillItem.qty, 0)), 0)"
                + " FROM BillItem bi"
                + " WHERE bi.referanceBillItem.bill = :poBill"
                + " AND (bi.retired = false OR bi.retired IS NULL)"
                + " AND (bi.bill.retired = false OR bi.bill.retired IS NULL)"
                + " AND bi.bill.billTypeAtomic = :bta"
                + " GROUP BY bi.referanceBillItem.id";
        Map<String, Object> params = new HashMap<>();
        params.put("poBill", poBill);
        params.put("bta", billTypeAtomic);
        Map<Long, Double> result = new HashMap<>();
        List<Object> rows = billItemFacade.findObjects(jpql, params);
        if (rows != null) {
            for (Object row : rows) {
                Object[] cols = (Object[]) row;
                Long billItemId = ((Number) cols[0]).longValue();
                double qty = cols[1] instanceof Number ? ((Number) cols[1]).doubleValue() : 0.0;
                result.put(billItemId, qty);
            }
        }
        return result;
    }

    private Map<Long, Double> buildReceivedFreeQtyMap(Bill poBill, BillTypeAtomic billTypeAtomic) {
        String jpql = "SELECT bi.referanceBillItem.id,"
                + " COALESCE(SUM(COALESCE(bi.pharmaceuticalBillItem.freeQty, 0)), 0)"
                + " FROM BillItem bi"
                + " WHERE bi.referanceBillItem.bill = :poBill"
                + " AND (bi.retired = false OR bi.retired IS NULL)"
                + " AND (bi.bill.retired = false OR bi.bill.retired IS NULL)"
                + " AND bi.bill.billTypeAtomic = :bta"
                + " GROUP BY bi.referanceBillItem.id";
        Map<String, Object> params = new HashMap<>();
        params.put("poBill", poBill);
        params.put("bta", billTypeAtomic);
        Map<Long, Double> result = new HashMap<>();
        List<Object> rows = billItemFacade.findObjects(jpql, params);
        if (rows != null) {
            for (Object row : rows) {
                Object[] cols = (Object[]) row;
                Long billItemId = ((Number) cols[0]).longValue();
                double qty = cols[1] instanceof Number ? ((Number) cols[1]).doubleValue() : 0.0;
                result.put(billItemId, qty);
            }
        }
        return result;
    }

    private Map<Long, double[]> buildLastRatesMap(List<Item> items) {
        if (items == null || items.isEmpty()) {
            return new HashMap<>();
        }
        String jpql = "SELECT bi.item.id,"
                + " bi.billItemFinanceDetails.lineGrossRate,"
                + " bi.billItemFinanceDetails.retailSaleRate"
                + " FROM BillItem bi"
                + " WHERE bi.retired = false"
                + " AND bi.bill.cancelled = false"
                + " AND bi.item IN :items"
                + " AND (bi.bill.billType = :t OR bi.bill.billType = :t1)"
                + " ORDER BY bi.id DESC";
        Map<String, Object> params = new HashMap<>();
        params.put("items", items);
        params.put("t", BillType.PharmacyGrnBill);
        params.put("t1", BillType.PharmacyPurchaseBill);
        Map<Long, double[]> result = new HashMap<>();
        List<Object> rows = billItemFacade.findObjects(jpql, params);
        if (rows != null) {
            for (Object row : rows) {
                Object[] cols = (Object[]) row;
                Long itemId = ((Number) cols[0]).longValue();
                if (!result.containsKey(itemId)) {
                    double pr = cols[1] instanceof Number ? ((Number) cols[1]).doubleValue() : 0.0;
                    double rr = cols[2] instanceof Number ? ((Number) cols[2]).doubleValue() : 0.0;
                    result.put(itemId, new double[]{pr, rr});
                }
            }
        }
        return result;
    }

    private Map<Long, Double> buildLastGrnUnitRateMap(List<Item> items, Department department) {
        Map<Long, Double> result = new HashMap<>();
        if (items == null || items.isEmpty() || department == null) {
            return result;
        }
        String jpql = "SELECT bi.item.id,"
                + " bi.billItemFinanceDetails.lineGrossRate,"
                + " bi.billItemFinanceDetails.unitsPerPack"
                + " FROM BillItem bi"
                + " WHERE bi.retired = false"
                + " AND bi.bill.retired = false"
                + " AND bi.bill.cancelled = false"
                + " AND bi.bill.billTypeAtomic IN :btas"
                + " AND bi.bill.department = :dept"
                + " AND bi.item IN :items"
                + " AND bi.billItemFinanceDetails.lineGrossRate > 0"
                + " ORDER BY bi.id DESC";
        Map<String, Object> params = new HashMap<>();
        params.put("btas", Arrays.asList(BillTypeAtomic.PHARMACY_GRN, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE));
        params.put("dept", department);
        params.put("items", items);
        List<Object> rows = billItemFacade.findObjects(jpql, params);
        if (rows != null) {
            for (Object row : rows) {
                Object[] cols = (Object[]) row;
                Long itemId = ((Number) cols[0]).longValue();
                if (!result.containsKey(itemId)) {
                    double rate = cols[1] instanceof Number ? ((Number) cols[1]).doubleValue() : 0.0;
                    double upp = cols[2] instanceof Number ? ((Number) cols[2]).doubleValue() : 0.0;
                    result.put(itemId, upp > 0 ? rate / upp : rate);
                }
            }
        }
        return result;
    }

    private void generateBillComponent() {
        Bill poBill = getApproveBill();
        Map<Long, Double> grnQtyMap = buildReceivedQtyMap(poBill, BillTypeAtomic.PHARMACY_GRN);
        Map<Long, Double> grnCancelledQtyMap = buildReceivedQtyMap(poBill, BillTypeAtomic.PHARMACY_GRN_CANCELLED);
        Map<Long, Double> grnFreeQtyMap = buildReceivedFreeQtyMap(poBill, BillTypeAtomic.PHARMACY_GRN);
        Map<Long, Double> grnCancelledFreeQtyMap = buildReceivedFreeQtyMap(poBill, BillTypeAtomic.PHARMACY_GRN_CANCELLED);

        List<PharmaceuticalBillItem> poBillItems = pharmaceuticalBillItemFacade.getPharmaceuticalBillItemsWithItemAndCategory(poBill);

        List<Item> allPoItems = new ArrayList<>();
        for (PharmaceuticalBillItem pbi : poBillItems) {
            if (pbi.getBillItem() != null && pbi.getBillItem().getItem() != null) {
                allPoItems.add(pbi.getBillItem().getItem());
            }
        }
        Map<Long, double[]> lastRatesMap = buildLastRatesMap(allPoItems);
        Map<Long, Double> lastGrnUnitRateMap = buildLastGrnUnitRateMap(allPoItems, getSessionController().getDepartment());

        for (PharmaceuticalBillItem pbiInApprovedOrder : poBillItems) {

            if (pbiInApprovedOrder.getBillItem() == null) {
                continue;
            }

            Long poItemId = pbiInApprovedOrder.getBillItem().getId();
            double receivedQty = Math.abs(grnQtyMap.getOrDefault(poItemId, 0.0))
                    - Math.abs(grnCancelledQtyMap.getOrDefault(poItemId, 0.0));
            double receivedFreeQty = Math.abs(grnFreeQtyMap.getOrDefault(poItemId, 0.0))
                    - Math.abs(grnCancelledFreeQtyMap.getOrDefault(poItemId, 0.0));

            double remains = Math.max(0.0, Math.abs(pbiInApprovedOrder.getQty()) - Math.abs(receivedQty));
            double remainFreeQty = Math.max(0.0, pbiInApprovedOrder.getFreeQty() - Math.abs(receivedFreeQty));

            if (remains > 0 || remainFreeQty > 0) {
                BillItem newlyCreatedBillItemForGrn = new BillItem();
                newlyCreatedBillItemForGrn.setSearialNo(getBillItems().size());
                newlyCreatedBillItemForGrn.setItem(pbiInApprovedOrder.getBillItem().getItem());
                newlyCreatedBillItemForGrn.setReferanceBillItem(pbiInApprovedOrder.getBillItem());

                if (pbiInApprovedOrder.getBillItem().getItem() instanceof Ampp) {
                    double unitsPerPack = pbiInApprovedOrder.getBillItem().getItem().getDblValue();
                    unitsPerPack = unitsPerPack > 0 ? unitsPerPack : 1.0;
                    newlyCreatedBillItemForGrn.setQty(remains / unitsPerPack);
                    newlyCreatedBillItemForGrn.setTmpQty(remains / unitsPerPack);
                    newlyCreatedBillItemForGrn.setTmpFreeQty(remainFreeQty / unitsPerPack);
                } else {
                    newlyCreatedBillItemForGrn.setQty(remains);
                    newlyCreatedBillItemForGrn.setTmpFreeQty(remainFreeQty);
                }

                PharmaceuticalBillItem newlyCreatedPbiForGrn = new PharmaceuticalBillItem();
                newlyCreatedPbiForGrn.setBillItem(newlyCreatedBillItemForGrn);

                newlyCreatedBillItemForGrn.setPreviousRecieveQtyInUnit(remains);
                newlyCreatedBillItemForGrn.setPreviousRecieveFreeQtyInUnit(remainFreeQty);

                newlyCreatedPbiForGrn.setQty(remains);
                newlyCreatedPbiForGrn.setFreeQty(remainFreeQty);

                double pr = pbiInApprovedOrder.getPurchaseRate();
                double rr = pbiInApprovedOrder.getRetailRate();

                if (pr == 0.0) {
                    double[] rates = lastRatesMap.get(newlyCreatedBillItemForGrn.getItem().getId());
                    if (rates != null && rates[0] > 0.0) {
                        pr = rates[0];
                    }
                }

                if (rr == 0.0) {
                    double[] rates = lastRatesMap.get(newlyCreatedBillItemForGrn.getItem().getId());
                    if (rates != null && rates[1] > 0.0) {
                        rr = rates[1];
                    }
                }

                newlyCreatedPbiForGrn.setPurchaseRate(pr);
                newlyCreatedPbiForGrn.setRetailRate(rr);

                double lineGrossRateForBillItem = pr;
                double retailRateForBillItem = rr;

                if (pbiInApprovedOrder.getBillItem().getItem() instanceof Ampp) {
                    double unitsPerPack = pbiInApprovedOrder.getBillItem().getItem().getDblValue();
                    unitsPerPack = unitsPerPack > 0 ? unitsPerPack : 1.0;
                    lineGrossRateForBillItem = pr * unitsPerPack;

                    double retailRatePack = pbiInApprovedOrder.getRetailRatePack();
                    if (retailRatePack > 0) {
                        retailRateForBillItem = retailRatePack;
                    } else if (pbiInApprovedOrder.getRetailRate() > 0) {
                        retailRateForBillItem = pbiInApprovedOrder.getRetailRate() * unitsPerPack;
                    } else {
                        retailRateForBillItem = rr;
                    }
                }

                newlyCreatedBillItemForGrn.setPharmaceuticalBillItem(newlyCreatedPbiForGrn);

                BillItemFinanceDetails fd = new BillItemFinanceDetails(newlyCreatedBillItemForGrn);

                fd.setQuantity(BigDecimal.valueOf(newlyCreatedBillItemForGrn.getQty()));
                fd.setFreeQuantity(BigDecimal.valueOf(newlyCreatedBillItemForGrn.getTmpFreeQty()));
                fd.setLineGrossRate(BigDecimal.valueOf(lineGrossRateForBillItem));
                fd.setLineDiscountRate(BigDecimal.ZERO);
                fd.setRetailSaleRate(BigDecimal.valueOf(retailRateForBillItem));
                fd.setLineNetRate(BigDecimal.valueOf(lineGrossRateForBillItem));

                newlyCreatedBillItemForGrn.setBillItemFinanceDetails(fd);
                recalculateFinancialsBeforeAddingBillItem(fd);

                double lastGrnUnitRate = lastGrnUnitRateMap.getOrDefault(newlyCreatedBillItemForGrn.getItem().getId(), 0.0);
                newlyCreatedBillItemForGrn.getPharmaceuticalBillItem().setLastPurchaseRate(lastGrnUnitRate);
                newlyCreatedBillItemForGrn.getPharmaceuticalBillItem().setLastPurchaseRateInUnit(lastGrnUnitRate);
                newlyCreatedBillItemForGrn.getPharmaceuticalBillItem().setLastPurchaseRatePack(lastGrnUnitRate * fd.getUnitsPerPack().doubleValue());

                getBillItems().add(newlyCreatedBillItemForGrn);
            }
        }
    }

    private boolean isAuthorized(String action, String requiredPrivilege) {
        if (webUserController == null || sessionController == null) {
            LOGGER.log(Level.SEVERE, "Authorization failed - missing controllers: action={0}, userId=null",
                    action);
            return false;
        }

        if (!webUserController.hasPrivilege(requiredPrivilege)) {
            Long userId = sessionController.getLoggedUser() != null ? sessionController.getLoggedUser().getId() : null;
            Long billId = null;
            if (currentGrnBillPre != null) {
                billId = currentGrnBillPre.getId();
            } else if (approveBill != null) {
                billId = approveBill.getId();
            }

            LOGGER.log(Level.WARNING, "SECURITY: Unauthorized GRN Costing access attempt - action={0}, userId={1}, billId={2}, requiredPrivilege={3}",
                    new Object[]{action, userId, billId, requiredPrivilege});

            JsfUtil.addErrorMessage("You don't have permission to " + action.toLowerCase() + " GRN.");
            return false;
        }

        return true;
    }

    public String convertToWord(Double d) {
        return d == null ? "" : CommonFunctions.convertToWord(d);
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public Bill getApproveBill() {
        if (approveBill == null) {
            approveBill = new BilledBill();
        }
        return approveBill;
    }

    public void setApproveBill(Bill approveBill) {
        this.approveBill = approveBill;
    }

    public Bill getCurrentGrnBillPre() {
        if (currentGrnBillPre == null) {
            currentGrnBillPre = new BilledBill();
            currentGrnBillPre.setBillType(BillType.PharmacyGrnBill);
            currentGrnBillPre.setBillTypeAtomic(BillTypeAtomic.PHARMACY_GRN_PRE);
            if (getApproveBill() != null) {
                currentGrnBillPre.setConsignment(getApproveBill().isConsignment());
            }
        }
        return currentGrnBillPre;
    }

    public void setCurrentGrnBillPre(Bill currentGrnBillPre) {
        this.currentGrnBillPre = currentGrnBillPre;
    }

    private Bill getGrnBill() {
        Bill bill = getCurrentGrnBillPre();
        if (bill.getBillFinanceDetails() == null) {
            bill.setBillFinanceDetails(new BillFinanceDetails(bill));
        }
        return bill;
    }

    public List<BillItem> getBillItems() {
        if (getCurrentGrnBillPre().getBillItems() == null) {
            getCurrentGrnBillPre().setBillItems(new ArrayList<>());
        }
        return getCurrentGrnBillPre().getBillItems();
    }

    public List<BillItem> getSelectedBillItems() {
        return selectedBillItems;
    }

    public void setSelectedBillItems(List<BillItem> selectedBillItems) {
        this.selectedBillItems = selectedBillItems;
    }

    public Item getFreeItemToAdd() {
        return freeItemToAdd;
    }

    public void setFreeItemToAdd(Item freeItemToAdd) {
        this.freeItemToAdd = freeItemToAdd;
    }

    public BillItem getBillItemPendingDuplication() {
        return billItemPendingDuplication;
    }

    public void setBillItemPendingDuplication(BillItem billItemPendingDuplication) {
        this.billItemPendingDuplication = billItemPendingDuplication;
    }

    public String getDuplicateComment() {
        return duplicateComment;
    }

    public void setDuplicateComment(String duplicateComment) {
        this.duplicateComment = duplicateComment;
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

    public String getTxtSearch() {
        return txtSearch;
    }

    public void setTxtSearch(String txtSearch) {
        this.txtSearch = txtSearch;
    }

    public double getInsTotal() {
        return insTotal;
    }

    public void setInsTotal(double insTotal) {
        this.insTotal = insTotal;
    }

    public double getDifference() {
        return difference;
    }

    public void setDifference(double difference) {
        this.difference = difference;
    }

    public Institution getFromInstitution() {
        return fromInstitution;
    }

    public void setFromInstitution(Institution fromInstitution) {
        this.fromInstitution = fromInstitution;
    }

    public Institution getReferenceInstitution() {
        return referenceInstitution;
    }

    public void setReferenceInstitution(Institution referenceInstitution) {
        this.referenceInstitution = referenceInstitution;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public boolean isCompleted() {
        return (currentGrnBillPre != null) && currentGrnBillPre.isCompleted();
    }
}
