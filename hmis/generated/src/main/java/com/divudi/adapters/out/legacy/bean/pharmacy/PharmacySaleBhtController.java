package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.UserNotificationController;
import com.divudi.bean.common.WebUserController;
import com.divudi.adapters.out.legacy.bean.inward.InwardBeanController;
import com.divudi.adapters.out.legacy.bean.inward.SurgeryBillController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.adapters.out.legacy.core.data.StockQty;
import com.divudi.core.data.Title;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.core.data.dto.StockDTO;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.domain.core.data.inward.SurgeryBillType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.PriceMatrix;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.inward.RoomCategory;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.MeasurementUnit;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.core.entity.pharmacy.UserStockContainer;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.core.entity.pharmacy.Vmpp;
import com.divudi.core.entity.pharmacy.Vtm;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.core.facade.StockHistoryFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyCalculation;
import com.divudi.adapters.out.legacy.ejb.PharmacyService;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.pharmacy.DirectIssueBatchService;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyCostingService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.IdentityHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.ConcurrentHashMap;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: priceMatrixNativeSqlService: target_not_managed)
// TODO(field: ejb_reference_not_carried: pharmacySubstituteService: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PharmacySaleBhtController implements Serializable {

    public PharmacySaleBhtController() {
    }

    private static final Logger LOGGER = Logger.getLogger(PharmacySaleBhtController.class.getName());

    @Inject
    UserStockController userStockController;

    @Inject
    PaymentSchemeController PaymentSchemeController;

    @Inject
    SessionController sessionController;

    @Inject
    PharmacyCalculation pharmacyCalculation;

    @Inject
    UserNotificationController userNotificationController;

    @Inject
    WebUserController webUserController;

    @Inject
    SurgeryBillController surgeryBillController;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    ItemFacade itemFacade;

    @Autowired
    @Lazy
    ItemBatchFacade itemBatchFacade;

    @Autowired
    @Lazy
    StockFacade stockFacade;

    @Autowired
    @Lazy
    PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.ejb.PrescriptionToItemService prescriptionToItemService;

    @Autowired
    @Lazy
    private DirectIssueBatchService directIssueBatchService;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    BillService billService;

    @Autowired
    @Lazy
    private PharmacyService pharmacyService;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    ConfigOptionController configOptionController;

    @Inject
    PageMetadataRegistry pageMetadataRegistry;

    Item selectedAlternative;

    private PreBill preBill;

    Bill printBill;

    Bill bill;

    private Bill bhtRequestBill;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.pharmacy.BhtIssueRequestNativeSqlService bhtIssueRequestNativeSqlService;

    private com.divudi.domain.core.data.dto.pharmacy.BhtIssueRequestPrintDto bhtIssueRequestPrintDto;

    private Long bhtIssueRequestPrintDtoBillId;

    BillItem billItem;

    Stock replacableStock;

    Item selectedAvailableAmp;

    BillItem editingBillItem;

    Double qty;

    Stock stock;

    StockDTO stockDto;

    private StockDTO selectedStockDto;

    private Long selectedStockId;

    private List<StockDTO> lastAutocompleteResults;

    private ConcurrentHashMap<String, List<Long>> searchMetadataCache = new ConcurrentHashMap<>();

    private ConcurrentHashMap<String, Long> cacheTimestamps = new ConcurrentHashMap<>();

    private static final long CACHE_TTL_MS = 30000;

    private Boolean cachedMatrixByAdmissionDepartment;

    private Item item;

    private PatientEncounter patientEncounter;

    int activeIndex;

    boolean billPreview = false;

    boolean dischargeIssueMode = false;

    private boolean settlementStockDeducted = false;

    private boolean settlementPorterTransferred = false;

    private List<DischargeConversionRow> dischargeConversionReport = new ArrayList<>();

    private List<BhtIssueStockReportRow> bhtIssueStockReport = new ArrayList<>();

    Department department;

    String errorMessage = "";

    List<Stock> replaceableStocks;

    List<Item> itemsWithoutStocks;

    List<BillItem> billItems;

    private UserStockContainer userStockContainer;

    private List<ClinicalFindingValue> allergyListOfPatient;

    private Bill batchBill;

    @Inject
    private BillBeanController billBean;

    private Stock tmpStock;

    private Double billItemTotal;

    private Double billItemGrossTotal;

    private Double billItemMarginTotal;

    private Double billItemDiscountTotal;

    private BillItem itemForSubstitution;

    private StockDTO selectedSubstituteStock;

    private List<StockDTO> substituteStocks;

    private Map<BillItem, Stock> issuingSelections = new IdentityHashMap<>();

    @Inject
    VmpController vmpController;

    @Autowired
    @Lazy
    PharmacyCostingService pharmacyCostingService;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Inject
    private InwardBeanController inwardBean;

    @Inject
    PriceMatrixController priceMatrixController;

    @Autowired
    @Lazy
    private StockHistoryFacade stockHistoryFacade;
    // TODO(methods_dropped_legacy_signature: onEdit, onEditing, handleStockSelect, calculateBillItemListner, handleSelect, handleSelect, paymentSchemeChanged, calculateRateListner)

    @PostConstruct
    public void init() {
        registerPageMetadata();
        // Ensure clean state when page is accessed
        clearBillItem();
        makeNull();
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata();
        metadata.setPagePath("inward/pharmacy_bill_issue_bht");
        metadata.setPageName("Pharmacy BHT Direct Issue");
        metadata.setDescription("Direct issue of medicines to inpatients from pharmacy");
        metadata.setControllerClass("PharmacySaleBhtController");
        metadata.addConfigOption(new ConfigOptionInfo("Medicine Identification Codes Used", "Shows medicine identification codes in the autocomplete dropdown", "Autocomplete column: Medicine code visibility", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Bill Support for Native Printers", "Enables native printer support for pharmacy bills", "Bill preview section: Native printer button rendering", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Inward Direct Issue Bill is FiveFiveCustom3", "Displays bill in FiveFiveCustom3 paper format", "Bill preview section: 5.5 custom paper format rendering", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Inward Direct Issue Bill is PosHeaderPaper", "Displays bill in POS header paper format", "Bill preview section: POS header paper format rendering", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Nursing IP Billing - Show Rate and Value", "Controls whether rate/value columns are shown on the inward pharmacy BHT issue page (combined with the NursingIPBillingViewRates privilege)", "Item table, row-expansion panel, autocomplete columns: rate/value visibility", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Bill Sent to Ward - Show Rate and Value", "Controls whether the printed pharmacy bill handed to the ward shows any monetary field - item rate/value columns and totals (for users holding NursingIPBillingViewRates) and the discount line (for users holding IPBillingViewDiscount). A user without the relevant privilege never sees that field, on screen or on the printout. Default true (print for privileged users); institutions that don't want this on the ward printout can switch it off (issue #23834)", "Bill Preview print composite (phi:saleBill_Header_Inward): showRate attribute combined with NursingIPBillingViewRates, showDiscount attribute combined with IPBillingViewDiscount", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Access to page configuration management interface", "Page header: Config button visibility"));
        metadata.addPrivilege(new PrivilegeInfo("NursingWorkBench", "Access from nursing workbench interface - shows back to workbench button", "Page header and actions: Back to workbench navigation"));
        metadata.addPrivilege(new PrivilegeInfo("NursingIPBillingViewRates", "View drug rates, values, and net totals in the inward pharmacy BHT issue billing interface", "Item table rate/value columns, row-expansion Sale Rate/Cost Rate, header summary Net Total"));
        metadata.addPrivilege(new PrivilegeInfo("IPBillingViewDiscount", "View discount amounts and margin/matrix-value (service charge equivalent) on inward pharmacy BHT issue bills", "Header summary Discount field, row-expansion Matrix Value field"));
        pageMetadataRegistry.registerPage(metadata);
    }

    public com.divudi.domain.core.data.dto.pharmacy.BhtIssueRequestPrintDto getBhtIssueRequestPrintDto() {
        if (bhtRequestBill == null || bhtRequestBill.getId() == null) {
            return null;
        }
        if (!bhtRequestBill.getId().equals(bhtIssueRequestPrintDtoBillId)) {
            bhtIssueRequestPrintDto = bhtIssueRequestNativeSqlService.loadPrintDtoByBillId(bhtRequestBill.getId());
            bhtIssueRequestPrintDtoBillId = bhtRequestBill.getId();
            if (bhtIssueRequestPrintDto == null) {
                JsfUtil.addErrorMessage("BHT Issue Request not found");
            }
        }
        return bhtIssueRequestPrintDto;
    }

    public void selectSurgeryBillListener() {
        patientEncounter = getBatchBill().getPatientEncounter();
    }

    public void settleSurgeryBhtIssue() {
        if (getBatchBill() == null) {
            return;
        }
        if (getBatchBill().getBillType() == BillType.SurgeryBill
                && surgeryBillController.isSurgeryLockedForAdditions(getBatchBill())) {
            JsfUtil.addErrorMessage("This surgery has been validated and is locked. Revert validation to make changes.");
            return;
        }
        if (getPreBill().getBillItems().isEmpty()) {
            JsfUtil.addErrorMessage("There are No Medicines/Devices to Bill!!!");
            return;
        }
        if (getBatchBill().getProcedure() == null) {
            return;
        }
        if (patientEncounter == null) {
            patientEncounter = getBatchBill().getPatientEncounter();
        }
        if (patientEncounter.isNursingDischarged()) {
            JsfUtil.addErrorMessage("Cannot issue medicines: nursing discharge has already been confirmed for this patient.");
            return;
        }
        if (patientEncounter.isDischarged()) {
            JsfUtil.addErrorMessage("Sorry Patient is Discharged!!!");
            return;
        }
        if (hasAllergyConflicts(getPreBill().getBillItems())) {
            return;
        }
        BillTypeAtomic bta = BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE;
        BillType bt = BillType.PharmacyBhtPre;
        settleBhtIssue(bt, bta, getBatchBill().getFromDepartment());
        getBillBean().saveEncounterComponents(getPrintBill(), getBatchBill(), getSessionController().getLoggedUser());
        getBillBean().updateBatchBill(getBatchBill());
    }

    public void makeNull() {
        selectedAlternative = null;
        preBill = null;
        printBill = null;
        bhtIssueRequestPrintDtoBillId = null;
        bill = null;
        billItem = null;
        editingBillItem = null;
        qty = null;
        stock = null;
        stockDto = null;
        selectedStockDto = null;
        selectedStockId = null;
        lastAutocompleteResults = null;
        activeIndex = 0;
        billPreview = false;
        replaceableStocks = null;
        itemsWithoutStocks = null;
        patientEncounter = null;
        batchBill = null;
        allergyListOfPatient = null;
    }

    public void makeNullWithFill() {
        makeNull();
//        searchController.createInwardBHTForIssueTable();
    }

    public double getOldQty(BillItem bItem) {
        String sql = "Select b.qty From BillItem b" + " where b.retired=false and b.bill=:b and b=:itm";
        HashMap hm = new HashMap();
        hm.put("b", getPreBill());
        hm.put("itm", bItem);
        return getBillItemFacade().findDoubleByJpql(sql, hm);
    }

    public String navigateToCancelBhtRequest() {
        if (com.divudi.adapters.out.legacy.core.util.CancellationBillCheck.refuse(bill)) {
            return "";
        }
        if (bill == null) {
            JsfUtil.addErrorMessage("Nothing to cancel");
            return "";
        }

        return "/inward/bht_bill_cancel?faces-redirect=true";
    }

    // onEdit() not reproduced: its real signature needs org.primefaces.event.RowEditEvent — no equivalent in the target stack.

    // onEditing() not reproduced: its real signature needs org.primefaces.event.RowEditEvent — no equivalent in the target stack.

    private void recalculateEditedIssueRow(BillItem tmp) {
        if (tmp == null || tmp.getPharmaceuticalBillItem() == null) {
            return;
        }
        double editedQty = Math.abs(tmp.getQty());
        tmp.setQty(editedQty);
        tmp.getPharmaceuticalBillItem().setQtyInUnit((float) (0 - editedQty));
        tmp.getPharmaceuticalBillItem().setQty(0 - editedQty);
        calculateRates(tmp);
        calCurrentBillItemTotal(getBillItems());
        calTotal();
    }

    private void setZeroToQty(BillItem tmp) {
        tmp.setQty(0.0);
        tmp.getPharmaceuticalBillItem().setQtyInUnit(0.0f);
        userStockController.updateUserStock(tmp.getTransUserStock(), 0);
    }

    private void setQtyToMatchAvailability(BillItem tmp, Double availableQty) {
        tmp.setQty(availableQty);
        tmp.getPharmaceuticalBillItem().setQtyInUnit(availableQty);
        tmp.getPharmaceuticalBillItem().setQty(availableQty);
        userStockController.updateUserStock(tmp.getTransUserStock(), availableQty);
    }

    private boolean isDecimalQuantityNotAllowed(Double qty, Item item) {
        // If quantity is null or is already an integer, no validation needed
        if (qty == null || qty % 1 == 0) {
            return false;
        }

        // Priority 1: Check if decimals are allowed universally
        boolean allowDecimalsUniversally = configOptionApplicationController.getBooleanValueByKey(
            "Pharmacy Direct Issue to BHT - Allow Decimals Universally", false);
        if (allowDecimalsUniversally) {
            return false; // Decimals allowed universally
        }

        // Priority 2: Check if the specific item allows fractions
        boolean itemAllowsFractions = (item != null && item.isAllowFractions());
        if (itemAllowsFractions) {
            return false; // Item-specific setting allows decimals
        }

        // Priority 3: Integer-only enforcement (existing behavior)
        boolean mustBeInteger = configOptionApplicationController.getBooleanValueByKey(
            "Pharmacy Direct Issue to BHT - Quantity Must Be Integer", true);
        return mustBeInteger; // Decimals not allowed if integer-only is enforced
    }

    public boolean onEdit(BillItem tmp) {
        //Cheking Minus Value && Null
        if (tmp.getQty() <= 0 || tmp.getQty() == null) {
            setZeroToQty(tmp);
            onEditCalculation(tmp);

            JsfUtil.addErrorMessage("Can not enter a minus value");
            return true;
        }

        // Validate quantity based on three-tier configuration hierarchy
        if (isDecimalQuantityNotAllowed(tmp.getQty(), tmp.getItem())) {
            setZeroToQty(tmp);
            onEditCalculation(tmp);
            JsfUtil.addErrorMessage("Please enter only whole numbers (integers). Decimal values are not allowed for this item.");
            return true;
        }

        Stock fetchedStock = getStockFacade().find(tmp.getPharmaceuticalBillItem().getStock().getId());

        if (tmp.getQty() > fetchedStock.getStock()) {
            setQtyToMatchAvailability(tmp, fetchedStock.getStock());
            onEditCalculation(tmp);
            JsfUtil.addErrorMessage("There are no sufficient stocks. Please adjust quantity");
            return true;
        }

        //Check Is There Any Other User using same Stock
        if (!userStockController.isStockAvailable(tmp.getPharmaceuticalBillItem().getStock(), tmp.getQty(), getSessionController().getLoggedUser())) {

            setZeroToQty(tmp);
            onEditCalculation(tmp);

            JsfUtil.addErrorMessage("Another User On Change Bill Item "
                    + " Qty value is resetted");
            return true;
        }

        userStockController.updateUserStock(tmp.getTransUserStock(), tmp.getQty());

        onEditCalculation(tmp);

        return false;
    }

    private void onEditCalculation(BillItem tmp) {
        if (tmp == null) {
            return;
        }
        if (tmp.getPharmaceuticalBillItem() == null) {
            return;
        }
        if (tmp.getPharmaceuticalBillItem().getStock() == null) {
            return;
        }
        if (tmp.getPharmaceuticalBillItem().getStock().getItemBatch() == null) {
            return;
        }
        if (tmp.getPharmaceuticalBillItem().getStock().getItemBatch().getItem() == null) {
            return;
        }
        calculateRates(tmp);
        tmp.setGrossValue(tmp.getQty() * tmp.getRate());
        tmp.getPharmaceuticalBillItem().setQtyInUnit(0 - tmp.getQty());
//        calculateBillItemForEditing(tmp);
        calTotal();
    }

    public void changeBillItem(BillItem bi, Stock tempStock) {
        if (bi == null) {
            JsfUtil.addErrorMessage("Bill item is required");
            return;
        }
        if (tempStock == null) {
            JsfUtil.addErrorMessage("Item?");
            return;
        }
        if (tempStock.getItemBatch() == null) {
            JsfUtil.addErrorMessage("Invalid stock - missing batch information");
            return;
        }
        if (tempStock.getItemBatch().getDateOfExpire() != null
                && tempStock.getItemBatch().getDateOfExpire().before(CommonFunctions.getCurrentDateTime())) {
            JsfUtil.addErrorMessage("Please not select Expired Items");
            return;
        }
        if (tempStock.getStock() <= 0) {
            JsfUtil.addErrorMessage("No sufficient stock available");
            return;
        }
        bi.getPharmaceuticalBillItem().setItemBatch(tempStock.getItemBatch());
        bi.getPharmaceuticalBillItem().setStock(tempStock);
        bi.setItem(tempStock.getItemBatch().getItem());
        calculateRates(bi);
        calCurrentBillItemTotal(getBillItems());
    }

    public Title[] getTitle() {
        return Title.values();
    }

    public Sex[] getSex() {
        return Sex.values();
    }

    public List<Stock> getReplaceableStocks() {
        return replaceableStocks;
    }

    public Double getQty() {
        return qty;
    }

    public void setQty(Double qty) {
        if ((qty != null) && (qty <= 0)) {
            JsfUtil.addErrorMessage("Can not enter a minus value");
            return;
        }
        this.qty = qty;
    }

    public Stock getStock() {
        if ((stock == null) && (selectedStockId != null)) {
            stock = getStockFacade().find(selectedStockId);
        }
        return stock;
    }

    public void setStock(Stock stock) {
        this.stock = stock;
        // Update selectedStockId when stock is set directly
        this.selectedStockId = stock != null ? stock.getId() : null;
    }

    public StockDTO getSelectedStockDto() {
        return selectedStockDto;
    }

    public void setSelectedStockDto(StockDTO selectedStockDto) {
        this.selectedStockDto = selectedStockDto;
        this.selectedStockId = selectedStockDto != null ? selectedStockDto.getId() : null;
        this.stock = null; // Clear cached entity to force lazy loading
    }

    public Long getSelectedStockId() {
        return selectedStockId;
    }

    public void setSelectedStockId(Long selectedStockId) {
        this.selectedStockId = selectedStockId;
        this.stock = null;
    }

    public List<StockDTO> getLastAutocompleteResults() {
        return lastAutocompleteResults;
    }

    public void setLastAutocompleteResults(List<StockDTO> lastAutocompleteResults) {
        this.lastAutocompleteResults = lastAutocompleteResults;
    }

    // handleStockSelect() not reproduced: its real signature needs org.primefaces.event.SelectEvent — no equivalent in the target stack.

    public void setReplaceableStocks(List<Stock> replaceableStocks) {
        this.replaceableStocks = replaceableStocks;
    }

    public Item getSelectedAlternative() {
        return selectedAlternative;
    }

    public void setSelectedAlternative(Item selectedAlternative) {
        this.selectedAlternative = selectedAlternative;
    }

    public void selectReplaceableStocks() {
        if (selectedAlternative == null || !(selectedAlternative instanceof Amp)) {
            replaceableStocks = new ArrayList<>();
            return;
        }
        String sql;
        Map m = new HashMap();
        double d = 0.0;
        Amp amp = (Amp) selectedAlternative;
        m.put("d", getSessionController().getLoggedUser().getDepartment());
        m.put("s", d);
        m.put("vmp", amp.getVmp());
        sql = "select i from Stock i join treat(i.itemBatch.item as Amp) amp where i.stock >:s and i.department=:d and amp.vmp=:vmp order by i.itemBatch.item.name";
        replaceableStocks = getStockFacade().findByJpql(sql, m);
    }

    public List<Item> getItemsWithoutStocks() {
        return itemsWithoutStocks;
    }

    public void setItemsWithoutStocks(List<Item> itemsWithoutStocks) {
        this.itemsWithoutStocks = itemsWithoutStocks;
    }

    public void resetAll() {
        // PERFORMANCE OPTIMIZATION: UserStock cleanup removed to match cashier workflow
        // No longer needed since UserStock operations are eliminated
        clearBill();
        clearBillItem();
        billPreview = false;
        makeNull();
        department = null;
        replaceableStocks = new ArrayList<>();
        itemsWithoutStocks = new ArrayList<>();
        errorMessage = "";
        cachedMatrixByAdmissionDepartment = null;
        dischargeIssueMode = false;
        dischargeConversionReport = new ArrayList<>();
        bhtIssueStockReport = new ArrayList<>();
    }

    public void resetAllForDischargeIssue() {
        resetAll();
        dischargeIssueMode = true;
    }

    public String prepareDischargeIssueFromPrescriptions(PatientEncounter admission, List<com.divudi.core.entity.clinical.Prescription> prescriptions) {
        if (admission == null || admission.getId() == null) {
            JsfUtil.addErrorMessage("No admission selected.");
            return "";
        }
        if (prescriptions == null || prescriptions.isEmpty()) {
            JsfUtil.addErrorMessage("Select at least one discharge medicine.");
            return "";
        }
        Department dispensingDepartment = getSessionController().getLoggedUser().getDepartment();
        if (dispensingDepartment == null) {
            JsfUtil.addErrorMessage("No dispensing pharmacy (logged-in department) found.");
            return "";
        }

        resetAllForDischargeIssue();
        setPatientEncounter(admission);
        dischargeConversionReport = new ArrayList<>();

        int added = 0;
        int notAvailable = 0;
        for (com.divudi.core.entity.clinical.Prescription sourcePrescription : prescriptions) {
            DischargeConversionRow row = addDischargeBillItemFromPrescription(sourcePrescription, dispensingDepartment);
            if (row != null) {
                dischargeConversionReport.add(row);
                if (row.getStatus() != DischargeConversionRow.Status.NOT_AVAILABLE) {
                    added++;
                } else {
                    notAvailable++;
                }
            }
        }

        if (added == 0) {
            // Still navigate to the issue page so the conversion report (which the
            // message tells the pharmacist to review) is visible — every selected
            // medicine failed (no stock or conversion failure), so nothing is on
            // the bill, but the per-medicine outcomes must not be hidden.
            JsfUtil.addWarningMessage("None of the selected medicines could be issued from "
                    + dispensingDepartment.getName() + ". Review the conversion report and add them manually if needed.");
            calTotal();
            return "/inward/pharmacy_discharge_medicine_issue?faces-redirect=true";
        }
        if (notAvailable > 0) {
            JsfUtil.addWarningMessage(notAvailable + " medicine(s) could not be issued from "
                    + dispensingDepartment.getName() + " (no stock or conversion failed). See the conversion report and add them manually if needed.");
        }

        calTotal();
        return "/inward/pharmacy_discharge_medicine_issue?faces-redirect=true";
    }

    private DischargeConversionRow addDischargeBillItemFromPrescription(com.divudi.core.entity.clinical.Prescription sourcePrescription, Department dispensingDepartment) {
        // Never silently drop a selected prescription: a prescription with no
        // medicine still gets a visible report row so the omission is surfaced.
        DischargeConversionRow row = new DischargeConversionRow();
        if (sourcePrescription == null || sourcePrescription.getItem() == null) {
            row.setPrescribedText(sourcePrescription != null
                    ? sourcePrescription.getFormattedPrescription() : "Unknown prescription");
            row.setResolvedItemName("");
            row.setRequiredQty(0.0);
            row.setIssuedQty(0.0);
            row.setStatus(DischargeConversionRow.Status.NOT_AVAILABLE);
            row.setMessage("Prescription has no medicine selected. Review and add manually.");
            return row;
        }
        row.setPrescribedText(sourcePrescription.getFormattedPrescription());

        Item dispensableItem = sourcePrescription.getItem();
        Double calculatedQty = null;
        boolean conversionFailed = false;
        String conversionError = null;
        try {
            com.divudi.adapters.out.legacy.ejb.PrescriptionToItemService.PrescriptionToItemResult result
                    = prescriptionToItemService.calculateItemAndQuantity(sourcePrescription);
            if (result != null && result.isSuccess()) {
                if (result.getItem() != null) {
                    dispensableItem = result.getItem();
                }
                if (result.getQuantity() != null) {
                    calculatedQty = result.getQuantity();
                }
            } else {
                // The conversion did NOT succeed. Distinguish a genuine failure
                // (e.g. no suitable AMP for a VTM/VMP, unit-conversion error) from
                // a merely incomplete prescription. Only incomplete prescriptions
                // get the qty=1 fallback; a real failure is flagged and skipped so
                // the bill is never settled with an arbitrary under-dose.
                if (prescriptionToItemService.isCalculationPossible(sourcePrescription)) {
                    conversionFailed = true;
                    conversionError = (result != null && result.getErrorMessage() != null)
                            ? result.getErrorMessage()
                            : "could not be converted to a dispensable item";
                }
            }
        } catch (Exception e) {
            conversionFailed = true;
            conversionError = e.getMessage();
            LOGGER.log(Level.FINE, "Discharge prescription conversion failed for {0}: {1}",
                    new Object[]{dispensableItem.getName(), e.getMessage()});
        }

        row.setResolvedItemName(dispensableItem.getName());

        if (conversionFailed) {
            row.setRequiredQty(0.0);
            row.setIssuedQty(0.0);
            row.setStatus(DischargeConversionRow.Status.NOT_AVAILABLE);
            row.setMessage(dispensableItem.getName() + ": " + conversionError
                    + ". Not added — please add manually or omit.");
            return row;
        }

        boolean qtyDefaulted = false;
        if (calculatedQty == null || calculatedQty <= 0) {
            // Incomplete-prescription path: default to 1 and let the pharmacist
            // adjust on the issue page before settling (mirrors the ward request).
            calculatedQty = 1.0;
            qtyDefaulted = true;
        }

        // Round up to whole units so we never request a fractional dispense.
        double requiredQty = Math.ceil(calculatedQty);
        row.setRequiredQty(requiredQty);

        // FEFO via a lightweight DTO projection (NO entity graph loading — avoids
        // the ~46-query Stock/ItemBatch/Item cascade noted in issue #20138 that
        // made this slow). Earliest-expiry, in-date stock in the dispensing pharmacy.
        List<StockDTO> availableStocks = findFefoStockDtosForItem(dispensableItem, dispensingDepartment);
        if (availableStocks == null || availableStocks.isEmpty()) {
            row.setIssuedQty(0.0);
            row.setStatus(DischargeConversionRow.Status.NOT_AVAILABLE);
            row.setMessage("No stock of " + dispensableItem.getName() + " in " + dispensingDepartment.getName()
                    + ". Add manually from another batch/pharmacy or omit.");
            return row;
        }

        double requestQty = requiredQty;
        StockDTO chosenStock = null;
        for (StockDTO s : availableStocks) {
            if (s.getStockQty() != null && s.getStockQty() >= requestQty) {
                chosenStock = s;
                break;
            }
        }
        boolean partial = false;
        if (chosenStock == null) {
            // No single batch covers the full quantity; take the earliest-expiry
            // batch (the list is already FEFO-ordered) and cap qty to its stock.
            chosenStock = availableStocks.get(0);
            requestQty = Math.min(requestQty, chosenStock.getStockQty());
            if (requestQty <= 0) {
                row.setIssuedQty(0.0);
                row.setStatus(DischargeConversionRow.Status.NOT_AVAILABLE);
                row.setMessage("No usable stock of " + dispensableItem.getName() + " in "
                        + dispensingDepartment.getName() + ".");
                return row;
            }
            partial = true;
        }

        double retailRate = chosenStock.getRetailRate() != null ? chosenStock.getRetailRate() : 0.0;

        // Build the bill item from the DTO using getReference() proxies — never
        // find() — so no eager cascade fires (mirrors addBillItem(), issue #20138).
        Item itemRef = getItemFacade().getReference(chosenStock.getItemId());
        Stock stockRef = getStockFacade().getReference(chosenStock.getId());
        ItemBatch itemBatchRef = getItemBatchFacade().getReference(chosenStock.getItemBatchId());

        BillItem newBillItem = new BillItem();
        newBillItem.setItem(itemRef);
        newBillItem.setQty(requestQty);
        newBillItem.setInwardChargeType(InwardChargeType.Medicine);
        newBillItem.setBill(getPreBill());

        PharmaceuticalBillItem pbi = new PharmaceuticalBillItem();
        pbi.setBillItem(newBillItem);
        pbi.setStock(stockRef);
        pbi.setItemBatchWithRates(itemBatchRef, retailRate,
                chosenStock.getPurchaseRate() != null ? chosenStock.getPurchaseRate() : 0.0);
        pbi.setDoe(chosenStock.getDateOfExpire());
        pbi.setTransDisplayItemName(chosenStock.getItemName());
        pbi.setFreeQty(0.0f);
        pbi.setQty(0 - Math.abs(requestQty));
        pbi.setQtyInUnit(0 - Math.abs(requestQty));
        newBillItem.setPharmaceuticalBillItem(pbi);

        // Carry the prescription details onto a detached in-memory prescription
        // for the description (persisted later during settle).
        com.divudi.core.entity.clinical.Prescription inMemoryPrescription
                = new com.divudi.core.entity.clinical.Prescription();
        inMemoryPrescription.setItem(itemRef);
        inMemoryPrescription.setDose(sourcePrescription.getDose());
        inMemoryPrescription.setDoseUnit(sourcePrescription.getDoseUnit());
        inMemoryPrescription.setFrequencyUnit(sourcePrescription.getFrequencyUnit());
        inMemoryPrescription.setDuration(sourcePrescription.getDuration());
        inMemoryPrescription.setDurationUnit(sourcePrescription.getDurationUnit());
        inMemoryPrescription.setComment(sourcePrescription.getComment());
        inMemoryPrescription.setPatient(getPatientEncounter().getPatient());
        inMemoryPrescription.setEncounter(getPatientEncounter());
        inMemoryPrescription.setIndoor(true);
        newBillItem.setPrescription(inMemoryPrescription);

        // Build the description from the DTO name (avoids touching the Item proxy).
        StringBuilder desc = new StringBuilder(chosenStock.getItemName());
        if (sourcePrescription.getDose() != null) {
            desc.append(" ").append(sourcePrescription.getDose());
            if (sourcePrescription.getDoseUnit() != null) {
                desc.append(" ").append(sourcePrescription.getDoseUnit().getName());
            }
        }
        if (sourcePrescription.getFrequencyUnit() != null) {
            desc.append(" ").append(sourcePrescription.getFrequencyUnit().getName());
        }
        if (sourcePrescription.getDuration() != null) {
            desc.append(" for ").append(sourcePrescription.getDuration());
            if (sourcePrescription.getDurationUnit() != null) {
                desc.append(" ").append(sourcePrescription.getDurationUnit().getName());
            }
        }
        if (sourcePrescription.getComment() != null && !sourcePrescription.getComment().trim().isEmpty()) {
            desc.append(" - ").append(sourcePrescription.getComment());
        }
        newBillItem.setDescreption(desc.toString());

        // Discharge: retail rate with ZERO inward margin (no service charge).
        // Price directly from the DTO rate — no entity dereference, no price-matrix
        // lookup — so the whole conversion stays free of heavy entity loading.
        double grossValue = retailRate * requestQty;
        newBillItem.setRate(retailRate);
        newBillItem.setGrossValue(grossValue);
        newBillItem.setMarginValue(0.0);
        newBillItem.setMarginRate(0.0);
        newBillItem.setNetValue(grossValue);
        newBillItem.setNetRate(retailRate);
        newBillItem.setAdjustedValue(grossValue);
        newBillItem.setDiscount(0.0);

        if (getPreBill().getBillItems() == null) {
            getPreBill().setBillItems(new ArrayList<>());
        }
        newBillItem.setSearialNo(getPreBill().getBillItems().size() + 1);
        getPreBill().getBillItems().add(newBillItem);

        // Record the conversion outcome for the on-screen report.
        row.setIssuedQty(requestQty);
        if (partial) {
            row.setStatus(DischargeConversionRow.Status.PARTIAL_LOW_STOCK);
            row.setMessage("Only " + requestQty + " of " + requiredQty + " in stock at "
                    + dispensingDepartment.getName() + ". Issued the available quantity from the earliest-expiry batch — split the rest manually or omit.");
        } else if (qtyDefaulted) {
            row.setStatus(DischargeConversionRow.Status.QTY_DEFAULTED);
            row.setMessage("Quantity could not be calculated (incomplete prescription). Defaulted to "
                    + requestQty + " — verify before settling.");
        } else {
            row.setStatus(DischargeConversionRow.Status.ISSUED_FULL);
            row.setMessage("");
        }
        return row;
    }

    private List<StockDTO> findFefoStockDtosForItem(Item dispensableItem, Department dispensingDepartment) {
        List<Amp> amps = pharmacyBean.resolveAmps(dispensableItem);
        if (amps == null || amps.isEmpty()) {
            return new ArrayList<>();
        }

        Map<String, Object> params = new HashMap<>();
        params.put("amps", amps);
        params.put("d", dispensingDepartment);
        params.put("s", 0.0);
        params.put("doe", new Date());

        String jpql = "SELECT NEW com.divudi.core.data.dto.StockDTO("
                + "s.id, s.itemBatch.id, s.itemBatch.item.id, s.itemBatch.item.name, s.itemBatch.item.code, "
                + "s.itemBatch.item.vmp.name, s.itemBatch.retailsaleRate, s.itemBatch.purcahseRate, "
                + "s.stock, s.itemBatch.dateOfExpire) "
                + "FROM Stock s "
                + "WHERE s.itemBatch.item IN :amps "
                + "AND s.department = :d "
                + "AND s.stock > :s "
                + "AND s.itemBatch.dateOfExpire > :doe "
                + "ORDER BY s.itemBatch.dateOfExpire";

        @SuppressWarnings("unchecked")
        List<StockDTO> dtos = (List<StockDTO>) getStockFacade()
                .findLightsByJpqlWithoutCache(jpql, params, TemporalType.TIMESTAMP);
        return dtos != null ? dtos : new ArrayList<>();
    }

    public List<DischargeConversionRow> getDischargeConversionReport() {
        if (dischargeConversionReport == null) {
            dischargeConversionReport = new ArrayList<>();
        }
        return dischargeConversionReport;
    }

    public boolean isDischargeConversionHasAttentionItems() {
        for (DischargeConversionRow r : getDischargeConversionReport()) {
            if (r.isNeedsAttention()) {
                return true;
            }
        }
        return false;
    }

    public List<BhtIssueStockReportRow> getBhtIssueStockReport() {
        if (bhtIssueStockReport == null) {
            bhtIssueStockReport = new ArrayList<>();
        }
        return bhtIssueStockReport;
    }

    public boolean isBhtIssueStockReportHasAttentionItems() {
        for (BhtIssueStockReportRow r : getBhtIssueStockReport()) {
            if (r.isNeedsAttention()) {
                return true;
            }
        }
        return false;
    }

    public void selectReplaceableStocksNew() {
        if (selectedAvailableAmp == null || !(selectedAvailableAmp instanceof Amp)) {
            replaceableStocks = new ArrayList<>();
            return;
        }
        fillReplaceableStocksForAmp((Amp) selectedAvailableAmp);
    }

    public void makeStockAsBillItemStock() {
        ////// // System.out.println("replacableStock = " + replacableStock);
        setStock(replacableStock);
        getBillItem().getPharmaceuticalBillItem().setStock(getStock());
        calculateRates(billItem);
        ////// // System.out.println("getStock() = " + getStock());
    }

    public void fillReplaceableStocksForAmp(Amp ampIn) {
        String sql;
        Map m = new HashMap();
        double d = 0.0;
        Amp amp = ampIn;
        m.put("d", getDepartment());
        m.put("s", d);
        m.put("vmp", amp.getVmp());
        m.put("a", amp);
        sql = (((("select i from Stock i join treat(i.itemBatch.item as Amp) amp " + "where i.stock >:s and ") + "i.department=:d and ") + "amp.vmp=:vmp ") + "and amp<>:a ") + "order by i.itemBatch.item.name";
        replaceableStocks = getStockFacade().findByJpql(sql, m);
    }

    public List<Item> completeRetailSaleItems(String qry) {
        Map m = new HashMap<>();
        List<Item> items;
        String sql;
        sql = "select i from Item i"
                + " where i.retired=false "
                + " and (i.name) like :n "
                + " and type(i)=:t and i.id not "
                + " in(select ibs.id from Stock ibs "
                + " where ibs.stock >:s "
                + " and ibs.department=:d "
                + " and (ibs.itemBatch.item.name) like :n )"
                + " order by i.name ";
        m.put("t", Amp.class);
        m.put("d", getSessionController().getLoggedUser().getDepartment());
        m.put("n", "%" + qry + "%");
        double s = 0.0;
        m.put("s", s);
        items = getItemFacade().findByJpql(sql, m, 10);
        return items;
    }

    public List<Item> completeRetailSaleItems(String qry, Department d) {
        Map m = new HashMap<>();
        List<Item> items;
        String sql;
        sql = "select i from Item i"
                + " where i.retired=false "
                + " and (i.name) like :n "
                + " and i.vmp is not null "
                + " and type(i)=:t and i.id not "
                + " in(select ibs.id from Stock ibs "
                + " where ibs.stock >:s "
                + " and ibs.department=:d "
                + " and ibs.itemBatch.item.vmp is not null "
                + " and (ibs.itemBatch.item.name) like :n )"
                + " order by i.name ";
        m.put("t", Amp.class);
        m.put("d", d);
        m.put("n", "%" + qry + "%");
        double s = 0.0;
        m.put("s", s);
        items = getItemFacade().findByJpql(sql, m, 10);
        return items;
    }

    public List<Stock> completeAvailableStocks(String qry) {
        List<Stock> items;
        String sql;
        Map m = new HashMap();
        m.put("d", getSessionController().getLoggedUser().getDepartment());
        double d = 0.0;
        m.put("s", d);
        m.put("depTp", DepartmentType.Store);
        m.put("n", ("%" + qry.toUpperCase()) + "%");
        if (qry.length() > 4) {
            sql = ((((((("select i from Stock i" + " where i.stock >:s") + " and i.department=:d ") + " and i.itemBatch.item.departmentType is null ") + " or i.itemBatch.item.departmentType!=:depTp ") + " and ((i.itemBatch.item.name) like :n ") + " or (i.itemBatch.item.code) like :n ") + " or (i.itemBatch.item.barcode) like :n )  ") + " order by i.itemBatch.item.name, i.itemBatch.dateOfExpire";
        } else {
            sql = (((((("select i from Stock i " + " where i.stock >:s ") + " and i.department=:d") + " and i.itemBatch.item.departmentType is null ") + " or i.itemBatch.item.departmentType!=:depTp ") + "  and ((i.itemBatch.item.name) like :n ") + " or (i.itemBatch.item.code) like :n)  ") + " order by i.itemBatch.item.name, i.itemBatch.dateOfExpire";
        }
        items = getStockFacade().findByJpql(sql, m, 20);
        itemsWithoutStocks = completeRetailSaleItems(qry);
        return items;
    }

    public List<Stock> completeAvailableStocksStore(String qry) {
        List<Stock> items;
        String sql;
        Map m = new HashMap();
        m.put("d", getSessionController().getLoggedUser().getDepartment());
        double d = 0.0;
        m.put("s", d);
        m.put("depTp", DepartmentType.Store);
        m.put("n", ("%" + qry.toUpperCase()) + "%");
        if (qry.length() > 4) {
            sql = (((((("select i from Stock i" + " where i.stock >:s") + " and i.department=:d ") + " and i.itemBatch.item.departmentType=:depTp ") + " and ((i.itemBatch.item.name) like :n ") + " or (i.itemBatch.item.code) like :n ") + " or (i.itemBatch.item.barcode) like :n )  ") + " order by i.itemBatch.item.name, i.itemBatch.dateOfExpire";
        } else {
            sql = ((((("select i from Stock i " + " where i.stock >:s ") + " and i.department=:d") + " and i.itemBatch.item.departmentType=:depTp ") + "  and ((i.itemBatch.item.name) like :n ") + " or (i.itemBatch.item.code) like :n)  ") + " order by i.itemBatch.item.name, i.itemBatch.dateOfExpire";
        }
        items = getStockFacade().findByJpql(sql, m, 20);
        return items;
    }

    public BillItem getBillItem() {
        if (billItem == null) {
            billItem = new BillItem();
        }
        if (billItem.getPharmaceuticalBillItem() == null) {
            PharmaceuticalBillItem pbi = new PharmaceuticalBillItem();
            pbi.setBillItem(billItem);
            billItem.setPharmaceuticalBillItem(pbi);
        }
        return billItem;
    }

    public void setBillItem(BillItem billItem) {
        this.billItem = billItem;
    }

    private void savePreBillFinally(Patient pt, Department matrixDepartment, BillType billType, BillTypeAtomic billTypeAtomic) {
        getPreBill().setBillType(billType);
        getPreBill().setBillTypeAtomic(billTypeAtomic);
        String deptId = getBillNumberBean().departmentBillNumberGeneratorYearly(getSessionController().getLoggedUser().getDepartment(), billTypeAtomic);
        getPreBill().setInsId(deptId);
        getPreBill().setDeptId(deptId);

        getPreBill().setDepartment(getSessionController().getLoggedUser().getDepartment());
        getPreBill().setInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());

        getPreBill().setPatient(pt);
        getPreBill().setPatientEncounter(getPatientEncounter());
        getPreBill().setToDepartment(null);
        getPreBill().setToInstitution(null);
        getPreBill().setBillDate(new Date());
        getPreBill().setBillTime(new Date());

        getPreBill().setFromDepartment(matrixDepartment);
        getPreBill().setFromInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());

        //TODO: What is this doing here. Need to investigate
        getBillBean().setSurgeryData(getPreBill(), getBatchBill(), SurgeryBillType.PharmacyItem);

        // Bill.billItems is cascade=ALL, and getPreBill().getBillItems() may already be
        // aliased to the live Issuing Items grid list (generateIssueBillComponentsForBhtRequest()
        // sets it when the page is generated, well before settlement). Persisting/merging
        // the parent Bill here would cascade-persist those items as a side effect — BEFORE
        // savePreBillItemsFinally()'s stock-sufficiency check even runs — leaving orphan
        // BillItem rows behind on a rejected settlement. Detach the collection for this
        // call only; restore the reference right after so validation and the real persist
        // loop in savePreBillItemsFinally() still see the correct items. BillFacade is a
        // @Stateless EJB, so create()/edit() each commit as their own transaction — nulling
        // the reference here has no effect on anything already committed by an earlier
        // attempt. Issue #23358.
        List<BillItem> pendingBillItems = getPreBill().getBillItems();
        getPreBill().setBillItems(null);
        try {
            if (getPreBill().getId() == null) {
                getPreBill().setCreatedAt(Calendar.getInstance().getTime());
                getPreBill().setCreater(getSessionController().getLoggedUser());
                getBillFacade().create(getPreBill());
            } else {
                getBillFacade().edit(getPreBill());
            }
        } finally {
            getPreBill().setBillItems(pendingBillItems);
        }
    }

    private void savePreBillFinallyRequest(Patient pt, Department matrixDepartment, BillType billType, BillNumberSuffix billNumberSuffix) {
        getPreBill().setBillType(billType);
        getPreBill().setInsId(getBillNumberBean().institutionBillNumberGenerator(getSessionController().getInstitution(), billType, BillClassType.PreBill, billNumberSuffix));
        getPreBill().setDeptId(getBillNumberBean().institutionBillNumberGenerator(getSessionController().getDepartment(), billType, BillClassType.PreBill, billNumberSuffix));

        getPreBill().setDepartment(getSessionController().getLoggedUser().getDepartment());
        getPreBill().setInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());

        getPreBill().setCreatedAt(Calendar.getInstance().getTime());
        getPreBill().setCreater(getSessionController().getLoggedUser());

        getPreBill().setPatient(pt);
        getPreBill().setPatientEncounter(getPatientEncounter());

        getPreBill().setToDepartment(getDepartment());
        getPreBill().setToInstitution(getDepartment().getInstitution());
        getPreBill().setBillDate(new Date());
        getPreBill().setBillTime(new Date());

        getPreBill().setFromDepartment(matrixDepartment);
        getPreBill().setFromInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());

        getBillBean().setSurgeryData(getPreBill(), getBatchBill(), SurgeryBillType.PharmacyItem);

        if (getPreBill().getId() == null) {
            getBillFacade().create(getPreBill());
        }
    }

    private void savePreBillItemsFinally(List<BillItem> list) {
        if (getPreBill().getBillItems() == null) {
            getPreBill().setBillItems(new ArrayList<>());
        }

        // Validate BEFORE persisting anything. getPreBill().getBillItems() is
        // already aliased to `list` (generateIssueBillComponentsForBhtRequest()
        // does getPreBill().setBillItems(billItems) with the same List object
        // when the page is generated), so this check needs nothing persisted
        // first — it only reads each item's already-set stock/qty, never
        // item.getBill() or item.getId(). Moved ahead of the persist loop below
        // so a rejected settlement leaves no orphan BillItem behind: previously
        // this ran AFTER create()/edit(), so a correctly-rejected
        // insufficient-stock settlement still left a real, persisted BillItem
        // referencing the original request item, permanently inflating that
        // item's billed-quantity aggregate and making the request appear
        // "fully issued" forever even though nothing was actually issued.
        // Issue #23358.
        if (!directIssueBatchService.validateBillForSettlement(getPreBill())) {
            String errorMsg = "One or more items have insufficient stock. Please refresh and try again.";
            LOGGER.log(Level.SEVERE, "Batch stock validation failed during BHT settlement for Bill ID: {0}",
                    getPreBill().getId());
            JsfUtil.addErrorMessage(errorMsg);
            throw new RuntimeException(errorMsg);
        }

        for (BillItem tbi : list) {
            tbi.setInwardChargeType(InwardChargeType.Medicine);
            tbi.setBill(getPreBill());
            tbi.setCreatedAt(Calendar.getInstance().getTime());
            tbi.setCreater(getSessionController().getLoggedUser());
            if (tbi.getId() == null) {
                getBillItemFacade().create(tbi);
            } else {
                getBillItemFacade().edit(tbi);
            }
        }

        if (!settlementStockDeducted) {
            try {
                directIssueBatchService.batchStockDeduction(list);
                settlementStockDeducted = true;
                LOGGER.log(Level.INFO, "Successfully processed batch stock deduction for {0} items in Bill ID: {1}",
                        new Object[]{list.size(), getPreBill().getId()});
            } catch (Exception e) {
                String errorMsg = "Failed to process stock deductions. " + e.getMessage();
                LOGGER.log(Level.SEVERE, "Batch stock deduction failed during BHT settlement: {0}", errorMsg);
                LOGGER.log(Level.SEVERE, "Bill ID: {0}, Department: {1}, User: {2}",
                        new Object[]{
                            getPreBill().getId(),
                            getPreBill().getDepartment() != null ? getPreBill().getDepartment().getName() : "unknown",
                            getSessionController().getLoggedUser() != null
                                ? getSessionController().getLoggedUser().getName() : "unknown"
                        });
                JsfUtil.addErrorMessage(errorMsg);
                throw new RuntimeException(errorMsg);
            }
        } else {
            LOGGER.log(Level.INFO, "Stock already deducted for this settlement attempt (retrying after a later "
                    + "step failed) — skipping re-deduction for Bill ID: {0}", getPreBill().getId());
        }

        getBillFacade().edit(getPreBill());
    }

    private void transferIssuedStockToPorter(List<BillItem> list, Staff porter) {
        if (porter == null) {
            return;
        }
        if (settlementPorterTransferred) {
            LOGGER.log(Level.INFO, "Porter stock transfer already applied for this settlement attempt "
                    + "(retrying after a later step failed) — skipping re-transfer.");
            return;
        }
        for (BillItem tbi : list) {
            PharmaceuticalBillItem pbi = tbi.getPharmaceuticalBillItem();
            double qty = Math.abs(pbi.getQty());
            Stock staffStock = pharmacyBean.addToStock(pbi, qty, porter);
            pbi.setStaffStock(staffStock);
            getPharmaceuticalBillItemFacade().edit(pbi);
        }
        settlementPorterTransferred = true;
    }

    // TODO(body: retention_calls_stubbed_member:onEdit)
    private void savePreBillItemsFinallyRequest(List<BillItem> list) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePreBillItemsFinallyRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:onEdit)
    private boolean checkAllBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkAllBillItem — see lower::lir's module docs");
    }

    public void settlePharmacyBhtIssue() {
        if (getPreBill().getBillItems().isEmpty()) {
            JsfUtil.addErrorMessage("Please add items to the bill.");
            return;
        }
        if (errorCheck()) {
            return;
        }
        if (hasAllergyConflicts(getPreBill().getBillItems())) {
            return;
        }
        // Guarantee the inward price matrix IS applied even if a previous discharge
        // bill left dischargeIssueMode on in this @SessionScoped controller. Force
        // matrix mode and re-price every line before saving. (PR #21330 review)
        dischargeIssueMode = false;
        for (BillItem bi : getPreBill().getBillItems()) {
            calculateRates(bi);
        }
        calTotal();
        BillTypeAtomic bta = BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE;
        BillType bt = BillType.PharmacyBhtPre;
        Department matrixDept = null;
        boolean matrixByAdmissionDepartment;
        boolean matrixByIssuingDepartment;
        matrixByAdmissionDepartment = configOptionApplicationController.getBooleanValueByKey("Price Matrix is calculated from Inpatient Department for " + sessionController.getDepartment().getName(), true);
        matrixByIssuingDepartment = configOptionApplicationController.getBooleanValueByKey("Price Matrix is calculated from Issuing Department for " + sessionController.getDepartment().getName(), true);

        if (matrixByAdmissionDepartment) {
            if (getPatientEncounter() == null) {
                matrixDept = getSessionController().getDepartment();
            } else if (getPatientEncounter().getCurrentPatientRoom() == null) {
                matrixDept = getSessionController().getDepartment();
            } else if (getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge() != null) {
                matrixDept = getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge().getDepartment();
            }

        } else if (matrixByIssuingDepartment) {
            matrixDept = getSessionController().getDepartment();
        } else {
            matrixDept = getSessionController().getDepartment();
        }

        settleBhtIssue(bt, bta, matrixDept);
    }

    public void settlePharmacyDischargeIssue() {
        if (getPreBill().getBillItems().isEmpty()) {
            JsfUtil.addErrorMessage("Please add items to the bill.");
            return;
        }
        if (errorCheck(true)) {
            return;
        }
        if (hasAllergyConflicts(getPreBill().getBillItems())) {
            return;
        }
        // Guarantee no inward service charge regardless of how the page was reached
        // (e.g. opened/bookmarked directly without resetAllForDischargeIssue()).
        // Force discharge mode on and re-price every line at bare retail before saving.
        dischargeIssueMode = true;
        for (BillItem bi : getPreBill().getBillItems()) {
            calculateRates(bi);
        }
        calTotal();
        BillTypeAtomic bta = BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE;
        BillType bt = BillType.PharmacyBhtPre;
        // Matrix department is irrelevant for margin here (no matrix is applied),
        // but settleBhtIssue requires a non-null department for bill metadata.
        Department matrixDept = determineMatrixDepartment();
        settleBhtIssue(bt, bta, matrixDept);
    }

    private Department determineMatrixDepartment() {
        Department matrixDept = null;
        boolean matrixByAdmissionDepartment;
        boolean matrixByIssuingDepartment;
        matrixByAdmissionDepartment = configOptionApplicationController.getBooleanValueByKey("Price Matrix is calculated from Inpatient Department for " + sessionController.getDepartment().getName(), true);
        matrixByIssuingDepartment = configOptionApplicationController.getBooleanValueByKey("Price Matrix is calculated from Issuing Department for " + sessionController.getDepartment().getName(), true);
        if (matrixByAdmissionDepartment) {
            if (getPatientEncounter() == null) {
                matrixDept = getSessionController().getDepartment();
            } else {
                if (getPatientEncounter().getCurrentPatientRoom() == null) {
                    matrixDept = getPatientEncounter().getDepartment();
                } else {
                    if (getPatientEncounter().getCurrentPatientRoom() != null) {
                        if (getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge() != null) {
                            matrixDept = getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge().getDepartment();
                        }
                    }
                }
            }
        } else {
            if (matrixByIssuingDepartment) {
                matrixDept = getSessionController().getDepartment();
            } else {
                matrixDept = getSessionController().getDepartment();
            }
        }
        return matrixDept;
    }

    // TODO(body: retention_calls_stubbed_member:settleBhtIssueRequestAccept)
    public void settlePharmacyBhtIssueAccept() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settlePharmacyBhtIssueAccept — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:settleBhtIssueRequest)
    public void settlePharmacyBhtIssueRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settlePharmacyBhtIssueRequest — see lower::lir's module docs");
    }

    public void settleStoreBhtIssue() {
        if (errorCheck()) {
            return;
        }
        if (hasAllergyConflicts(getPreBill().getBillItems())) {
            return;
        }
        BillTypeAtomic bta = BillTypeAtomic.DIRECT_ISSUE_STORE_INWARD;
        BillType bt = BillType.StoreBhtPre;
        settleBhtIssue(bt, bta, getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge().getDepartment());
    }

    private boolean errorCheck() {
        return errorCheck(false);
    }

    private boolean errorCheck(boolean skipNursingDischargeCheck) {
        if (getPatientEncounter() == null || getPatientEncounter().getPatient() == null) {
            JsfUtil.addErrorMessage("Please Select a BHT");
            return true;
        }

        if (getPatientEncounter().getAdmissionType().isRoomChargesAllowed() || getPatientEncounter().getCurrentPatientRoom() != null) {

            if (getPatientEncounter().getCurrentPatientRoom() == null) {
                JsfUtil.addErrorMessage("Please Select Patient Room");
                return true;
            }

            if (getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge() == null) {
                JsfUtil.addErrorMessage("Please Set Room");
                return true;
            }

        }

        if (!skipNursingDischargeCheck && getPatientEncounter().isNursingDischarged()) {
            JsfUtil.addErrorMessage("Cannot issue medicines: nursing discharge has already been confirmed for this patient.");
            return true;
        }

        if (getPatientEncounter().isDischarged()) {
            JsfUtil.addErrorMessage("Sorry Patient is Discharged!!!");
            return true;
        }

        if (getPatientEncounter().isPaymentFinalized()) {
            JsfUtil.addErrorMessage("Sorry this BHT was Settled !!!");
            return true;
        }
        for (BillItem bi : getPreBill().getBillItems()) {
            if (bi.getItem() == null) {
                JsfUtil.addErrorMessage("Requested item could not empty" + bi.getItem().getName());
                return true;
            }
            if (bi.getPharmaceuticalBillItem() == null) {
                JsfUtil.addErrorMessage("Requested item not found" + bi.getItem().getName());
                return true;
            }
            if (bi.getPharmaceuticalBillItem().getStock() == null) {
                double requestedQtyForCheck = Math.abs(bi.getPharmaceuticalBillItem().getQty());
                JsfUtil.addErrorMessage("No stock available for " + bi.getItem().getName()
                        + ". Available: 0, Requested: " + requestedQtyForCheck
                        + ", Remaining not issued: " + requestedQtyForCheck
                        + ". Please select a substitute or check pharmacy stock.");
                return true;
            }
            if (bi.getPharmaceuticalBillItem().getStock().getItemBatch() == null) {
                JsfUtil.addErrorMessage("Please edit the item quantity to save" + bi.getItem().getName());
                return true;
            }

        }

//        if (checkAllBillItem()) {
//            //  UtilityController.addErrorMessage("Please Set Room 33");
//            return true;
//        }
        return false;
    }

    private boolean hasAllergyConflicts(List<BillItem> items) {
        if (!configOptionApplicationController.getBooleanValueByKey("Check for Allergies during Dispensing")) {
            return false;
        }
        if (items == null || items.isEmpty()) {
            return false;
        }
        PatientEncounter encounter = getPatientEncounter();
        Patient patient = encounter != null ? encounter.getPatient() : null;
        if (patient == null) {
            return false;
        }
        if (pharmacyService == null) {
            return false;
        }
        if (allergyListOfPatient == null) {
            allergyListOfPatient = pharmacyService.getAllergyListForPatient(patient);
        }
        String allergyMsg = pharmacyService.isAllergyForPatient(patient, items, allergyListOfPatient);
        if (!allergyMsg.isEmpty()) {
            JsfUtil.addErrorMessage(allergyMsg);
            return true;
        }
        return false;
    }

    private void settleBhtIssue(BillType btp, BillTypeAtomic bta, Department matrixDepartment) {
        if (matrixDepartment == null) {
            JsfUtil.addErrorMessage("This Bht can't issue as this Surgery Has No Department");
            return;
        }

        List<BillItem> itemsToIssue = getPreBill().getBillItems();
        if (hasAllergyConflicts(itemsToIssue)) {
            return;
        }

        Patient pt = getPatientEncounter().getPatient();
        getPreBill().setPaidAmount(0);

        List<BillItem> tmpBillItems = new ArrayList<>(itemsToIssue);

        try {
            savePreBillFinally(pt, matrixDepartment, btp, bta);
            savePreBillItemsFinally(tmpBillItems);
            billService.createBillFinancialDetailsForInpatientDirectIssueBill(getPreBill());
//        updateMargin(getPreBill().getBillItems(), getPreBill(), getPreBill().getFromDepartment(), getPatientEncounter().getPaymentMethod());
            setPrintBill(getBillFacade().find(getPreBill().getId()));
            clearBill();
            clearBillItem();
            billPreview = true;
        } catch (Exception e) {
            LOGGER.log(Level.SEVERE, "Error during BHT settlement for patient encounter: {0}",
                    new Object[]{getPatientEncounter() != null ? getPatientEncounter().getId() : "unknown"});
            LOGGER.log(Level.SEVERE, "Settlement failure details", e);
            JsfUtil.addErrorMessage("Failed to settle bill. Please try again. Error: " + e.getMessage());
            // DO NOT clear the bill - keep items visible so user doesn't lose their work
        }
    }

    // TODO(body: retention_calls_stubbed_member:savePreBillItemsFinallyRequest)
    private void settleBhtIssueRequest(BillType btp, Department matrixDepartment, BillNumberSuffix billNumberSuffix) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleBhtIssueRequest — see lower::lir's module docs");
    }

    public void removeBillItem(BillItem b) {
        // PERFORMANCE OPTIMIZATION: UserStock cleanup removed to match cashier workflow
        // No longer needed since UserStock operations are eliminated
        getPreBill().getBillItems().remove(b.getSearialNo());

        calTotal();
    }

    // TODO(body: retention_calls_stubbed_member:pharmacySubstituteService)
    public void prepareSubstitute(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareSubstitute — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:pharmacySubstituteService)
    public void replaceSelectedSubstitute() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for replaceSelectedSubstitute — see lower::lir's module docs");
    }

    public List<Stock> completeAllDepartmentStock(String query) {
        if (((sessionController.getDepartment() == null) || (query == null)) || (query.trim().length() < 2)) {
            return new ArrayList<>();
        }
        Map<String, Object> m = new HashMap<>();
        m.put("d", sessionController.getDepartment());
        m.put("s", 0.0);
        m.put("n", ("%" + query.trim().toUpperCase()) + "%");
        String sql = (("select i from Stock i where i.stock >:s and i.department=:d " + "and (UPPER(i.itemBatch.item.name) like :n or UPPER(i.itemBatch.item.code) like :n ") + "or UPPER(i.itemBatch.item.vmp.name) like :n) ") + "order by i.itemBatch.item.name, i.itemBatch.dateOfExpire";
        return getStockFacade().findByJpql(sql, m, 20);
    }

    // TODO(body: retention_calls_stubbed_member:replaceSelectedSubstitute)
    public void replaceIssuingBillItem(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for replaceIssuingBillItem — see lower::lir's module docs");
    }

    private StockDTO toSubstituteStockDto(Stock stock) {
        if ((stock == null) || (stock.getId() == null)) {
            return null;
        }
        StockDTO dto = new StockDTO();
        dto.setStockId(stock.getId());
        if ((stock.getItemBatch() != null) && (stock.getItemBatch().getId() != null)) {
            Map<String, Object> params = new HashMap<>();
            params.put("id", stock.getItemBatch().getId());
            Double rawCostRate = itemBatchFacade.findSingleResultByJpql("SELECT ib.costRate FROM ItemBatch ib WHERE ib.id = :id", params, TemporalType.DATE);
            dto.setCostRate(rawCostRate);
        }
        return dto;
    }

    public Map<BillItem, Stock> getIssuingSelections() {
        return issuingSelections;
    }

    private void calculateBillTotalsForTransferIssue(Bill bill) {
        if (bill == null || bill.getBillItems() == null) {
            return;
        }

        BigDecimal grossTotal = BigDecimal.ZERO;
        BigDecimal netTotal = BigDecimal.ZERO;
        BigDecimal lineGrossTotal = BigDecimal.ZERO;
        BigDecimal lineNetTotal = BigDecimal.ZERO;

        int serialNo = 1;

        for (BillItem bi : bill.getBillItems()) {
            if (bi.isRetired()) {
                continue;
            }

            bi.setSearialNo(serialNo++);

            // For transfer issue: stock goes out so qty is negative
            double absQty = Math.abs(bi.getQty());
            bi.setQty(-absQty);

            // Revenue is positive (we receive money/value for stock going out)
            double netValue = absQty * bi.getRate();
            bi.setNetValue(netValue);

            grossTotal = grossTotal.add(BigDecimal.valueOf(netValue));
            netTotal = netTotal.add(BigDecimal.valueOf(netValue));
            lineGrossTotal = lineGrossTotal.add(BigDecimal.valueOf(netValue));
            lineNetTotal = lineNetTotal.add(BigDecimal.valueOf(netValue));
        }

        // Set bill totals as positive (revenue)
        bill.setTotal(grossTotal.doubleValue());
        bill.setNetTotal(netTotal.doubleValue());

        // Set bill finance details totals as positive (revenue)
        if (bill.getBillFinanceDetails() != null) {
            bill.getBillFinanceDetails().setGrossTotal(grossTotal);
            bill.getBillFinanceDetails().setLineGrossTotal(lineGrossTotal);
            bill.getBillFinanceDetails().setNetTotal(netTotal);
            bill.getBillFinanceDetails().setLineNetTotal(lineNetTotal);
        }

//        getBillFacade().edit(bill);
    }

    public double getRemainingQuantityForItem(BillItem referenceItem, Item issuingItem) {
        if ((referenceItem == null) || (referenceItem.getId() == null)) {
            return 0.0;
        }
        String jpql = (((("SELECT SUM(" + "CASE WHEN bi.bill.billTypeAtomic = :issueBta THEN ABS(bi.qty) ") + "ELSE -ABS(bi.qty) END) FROM BillItem bi ") + "WHERE ((bi.bill.billTypeAtomic = :issueBta AND bi.referanceBillItem.id = :refId) ") + "OR (bi.bill.billTypeAtomic IN :reverseBtas AND bi.referanceBillItem.referanceBillItem.id = :refId)) ") + "AND (bi.bill.retired = false OR bi.bill.retired IS NULL)";
        Map<String, Object> params = new HashMap<>();
        params.put("refId", referenceItem.getId());
        params.put("issueBta", BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD);
        params.put("reverseBtas", Arrays.asList(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION, BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION, BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN));
        double alreadyIssued = getBillItemFacade().findDoubleByJpql(jpql, params);
        double remaining = Math.max(0.0, referenceItem.getQty() - alreadyIssued);
        return scaleForStrengthSubstitution(referenceItem.getItem(), issuingItem, remaining);
    }

    private double scaleForStrengthSubstitution(Item requestedItem, Item issuingItem, double remaining) {
        if (issuingItem == null || requestedItem == null || issuingItem.equals(requestedItem)) {
            return remaining;
        }
        Double reqStrength = requestedItem.getStrengthOfAnIssueUnit();
        Double issStrength = issuingItem.getStrengthOfAnIssueUnit();
        MeasurementUnit reqUnit = requestedItem.getStrengthUnit();
        MeasurementUnit issUnit = issuingItem.getStrengthUnit();
        if (reqStrength == null || reqStrength <= 0.0
                || issStrength == null || issStrength <= 0.0
                || reqUnit == null || issUnit == null
                || reqUnit.getId() == null || !reqUnit.getId().equals(issUnit.getId())) {
            return remaining;
        }
        return remaining * (reqStrength / issStrength);
    }

    public boolean isFullyIssued(Bill requestBill) {
        if (requestBill == null) {
            return false;
        }
        Bill freshBill = getBillFacade().findWithoutCache(requestBill.getId());
        if (freshBill == null || freshBill.getBillItems() == null || freshBill.getBillItems().isEmpty()) {
            return false;
        }
        for (BillItem item : freshBill.getBillItems()) {
            if (getRemainingQuantityForItem(item, null) > 0.001) {
                return false;
            }
        }
        return true;
    }

    private boolean hasRetailRate(Stock s) {
        return ((s != null) && (s.getItemBatch() != null)) && (s.getItemBatch().getRetailsaleRate() > 0);
    }

    // TODO(body: retention_calls_stubbed_member:updateMargin)
    private boolean settleBhtIssueRequestAccept(BillType btp, BillTypeAtomic bta, Department matrixDepartment, BillNumberSuffix billNumberSuffix) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleBhtIssueRequestAccept — see lower::lir's module docs");
    }

    private RoomCategory resolveCurrentRoomCategory(PatientEncounter encounter) {
        if (((encounter == null) || (encounter.getCurrentPatientRoom() == null)) || (encounter.getCurrentPatientRoom().getRoomFacilityCharge() == null)) {
            return null;
        }
        return encounter.getCurrentPatientRoom().getRoomFacilityCharge().getRoomCategory();
    }

    public void updateMargin(BillItem bi, Department matrixDepartment, PaymentMethod paymentMethod) {
        double rate = Math.abs(bi.getRate());
        double margin;
        PatientEncounter encounter = bi.getBill() != null ? bi.getBill().getPatientEncounter() : null;
        PriceMatrix priceMatrix = getPriceMatrixController().fetchInwardMargin(bi, rate, matrixDepartment, paymentMethod, null,
                encounter != null ? encounter.getAdmissionType() : null, resolveCurrentRoomCategory(encounter));
        if (priceMatrix != null) {
            margin = ((bi.getGrossValue() * priceMatrix.getMargin()) / 100);
            bi.setMarginRate((bi.getRate() * (priceMatrix.getMargin() + 100)) / 100);
        } else {
            margin = 0.0;
            bi.setMarginRate(0.0);
        }

        bi.setMarginValue(margin);
        bi.setNetValue(bi.getGrossValue() + bi.getMarginValue());
        bi.setAdjustedValue(bi.getNetValue());
    }

    // TODO(body: retention_calls_stubbed_member:priceMatrixNativeSqlService)
    @Deprecated
    public void updateMargin(List<BillItem> billItems, Bill bill, Department matrixDepartment, PaymentMethod paymentMethod) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateMargin — see lower::lir's module docs");
    }

    public InwardBeanController getInwardBean() {
        return inwardBean;
    }

    public void setInwardBean(InwardBeanController inwardBean) {
        this.inwardBean = inwardBean;
    }

    public PriceMatrixController getPriceMatrixController() {
        return priceMatrixController;
    }

    public void setPriceMatrixController(PriceMatrixController priceMatrixController) {
        this.priceMatrixController = priceMatrixController;
    }

    private boolean checkItemBatch() {
        // PERFORMANCE OPTIMIZATION: Use selectedStockId to avoid entity loading
        if (selectedStockId == null) {
            return false;
        }

        for (BillItem bItem : getPreBill().getBillItems()) {
            if (bItem.getPharmaceuticalBillItem() != null &&
                bItem.getPharmaceuticalBillItem().getStock() != null &&
                Objects.equals(bItem.getPharmaceuticalBillItem().getStock().getId(), selectedStockId)) {
                return true;
            }
        }

        return false;
    }

    private boolean isBatchAlreadyInBill(Long stockId) {
        if (stockId == null) {
            return false;
        }
        for (BillItem bItem : getBillItems()) {
            if (bItem.getPharmaceuticalBillItem() != null
                    && bItem.getPharmaceuticalBillItem().getStock() != null
                    && Objects.equals(bItem.getPharmaceuticalBillItem().getStock().getId(), stockId)) {
                return true;
            }
        }
        return false;
    }

    private List<StockQty> depleteStockForQtyExcludingReserved(List<Stock> rawStocks, double qty, Map<Long, Double> reservedQtyByStockId) {
        List<StockQty> list = new ArrayList<>();
        if (rawStocks == null) {
            return list;
        }
        double toAddQty = qty;
        for (Stock s : rawStocks) {
            double reserved = s.getId() != null ? reservedQtyByStockId.getOrDefault(s.getId(), 0.0) : 0.0;
            double available = s.getStock() - reserved;
            if (available <= 0) {
                continue;
            }
            if (available >= toAddQty) {
                list.add(new StockQty(s, toAddQty));
                break;
            } else {
                toAddQty = toAddQty - available;
                list.add(new StockQty(s, available));
            }
        }
        return list;
    }

    public void addBillItem() {
        if (getPreBill() == null) {
            JsfUtil.addErrorMessage("No Prebill");
            return;
        }
        if (getBillItem() == null) {
            JsfUtil.addErrorMessage("No Bill Item");
            return;
        }
        if (getBillItem().getPharmaceuticalBillItem() == null) {
            JsfUtil.addErrorMessage("No Pharmaceutical Bill Item");
            return;
        }
        if (selectedStockDto == null || selectedStockId == null) {
            JsfUtil.addErrorMessage("No Stock Selected");
            return;
        }
        if (getQty() == null || getQty() <= 0.0) {
            errorMessage = "Quantity?";
            JsfUtil.addErrorMessage("Please enter a Quantity?");
            return;
        }
        if (selectedStockDto.getDateOfExpire() != null
                && selectedStockDto.getDateOfExpire().before(CommonFunctions.getCurrentDateTime())) {
            JsfUtil.addErrorMessage("You are NOT allowed to select Expired Items");
            return;
        }
        if (getQty() > selectedStockDto.getStockQty()) {
            errorMessage = "No Sufficient Stocks?";
            JsfUtil.addErrorMessage("No Sufficient Stocks?");
            return;
        }

        // Use getReference() — a thin, uninitialised proxy — instead of find().
        // find(ItemBatch/Stock) triggers a cascading eager load (~46 SQL queries,
        // ~20s first time). We only need the ID here; rates come from the DTO.
        // Issue #20138.
        Stock stockRef = getStockFacade().getReference(selectedStockId);
        ItemBatch itemBatchRef = getItemBatchFacade().getReference(selectedStockDto.getItemBatchId());

        billItem.getPharmaceuticalBillItem().setStock(stockRef);

        double dtoRetailRate = selectedStockDto.getRetailRate() != null ? selectedStockDto.getRetailRate() : 0.0;
        double dtoPurchaseRate = selectedStockDto.getPurchaseRate() != null ? selectedStockDto.getPurchaseRate() : 0.0;
        billItem.getPharmaceuticalBillItem().setItemBatchWithRates(itemBatchRef, dtoRetailRate, dtoPurchaseRate);

        Item currentItem = billItem.getItem();
        if (currentItem == null && selectedStockDto.getItemId() != null) {
            // Use getReference — a proxy — instead of find. BillItem.setItem()
            // has no side effects, so the cascading eager load of Item never fires.
            billItem.setItem(getItemFacade().getReference(selectedStockDto.getItemId()));
        }

        if (checkItemBatch()) {
            errorMessage = "Already added this item batch";
            JsfUtil.addErrorMessage("Already added this item batch");
            return;
        }

        if (configOptionApplicationController.getBooleanValueByKey("Check for Allergies during Dispensing")) {
            List<ClinicalFindingValue> allergyListOfPatient = pharmacyService.getAllergyListForPatient(patientEncounter.getPatient());
            List<BillItem> billItems = new ArrayList<>();
            billItems.add(billItem);
            if (allergyListOfPatient != null && !allergyListOfPatient.isEmpty()) {
                String allergyMsg = pharmacyService.isAllergyForPatient(patientEncounter.getPatient(), billItems, allergyListOfPatient);
                if (!allergyMsg.isEmpty()) {
                    JsfUtil.addErrorMessage(allergyMsg);
                    clearBillItem();
                    return;
                }
            }
        }

        billItem.getPharmaceuticalBillItem().setQtyInUnit(0 - Math.abs(qty));
        billItem.getPharmaceuticalBillItem().setQty(0 - Math.abs(qty));
        billItem.setQty(qty);
        billItem.getPharmaceuticalBillItem().setDoe(selectedStockDto.getDateOfExpire());
        billItem.getPharmaceuticalBillItem().setTransDisplayItemName(selectedStockDto.getItemName());
        billItem.getPharmaceuticalBillItem().setFreeQty(0.0f);
        billItem.getPharmaceuticalBillItem().setQtyInUnit(0 - qty);
        billItem.getPharmaceuticalBillItem().setQty(0 - Math.abs(qty));

        calculateRates(billItem, selectedStockDto.getRetailRate());

        billItem.setInwardChargeType(InwardChargeType.Medicine);
        billItem.setBill(getPreBill());
        billItem.setSearialNo(getPreBill().getBillItems().size() + 1);
        getPreBill().getBillItems().add(billItem);

        calTotal();
        clearBillItem();
        errorMessage = "";
    }

    private void calTotal() {
        if (getPreBill().getBillItems() == null) {
            return;
        }
        getPreBill().setTotal(0);
        double netTot = 0.0;
        double discount = 0.0;
        double grossTot = 0.0;
        double marginTotal = 0.0;
        int index = 0;
        for (BillItem b : getPreBill().getBillItems()) {
            if (b.isRetired()) {
                continue;
            }
            b.setSearialNo(index++);
            netTot += b.getNetValue();
            grossTot += b.getGrossValue();
            discount += b.getDiscount();
            marginTotal += b.getMarginValue();
        }
        getPreBill().setNetTotal(netTot);
        getPreBill().setTotal(grossTot);
        getPreBill().setGrantTotal(grossTot);
        getPreBill().setDiscount(discount);
        getPreBill().setMargin(marginTotal);
    }

    public void addBillItemNew() {
        errorMessage = null;

        billItem = new BillItem();
        PharmaceuticalBillItem pharmaceuticalBillItem = new PharmaceuticalBillItem();
        pharmaceuticalBillItem.setBillItem(billItem);
        billItem.setPharmaceuticalBillItem(pharmaceuticalBillItem);
        if (getTmpStock() == null) {
            errorMessage = "Item?";
            JsfUtil.addErrorMessage("Item?");
            return;
        }
        Stock loadedTmpStock = stockFacade.findWithItemBatch(tmpStock.getId());
        if (loadedTmpStock == null) {
            errorMessage = "Selected stock is no longer available.";
            JsfUtil.addErrorMessage("Selected stock is no longer available.");
            return;
        }
        tmpStock = loadedTmpStock;
        if (tmpStock.getItemBatch() != null
                && tmpStock.getItemBatch().getDateOfExpire() != null
                && tmpStock.getItemBatch().getDateOfExpire().before(CommonFunctions.getCurrentDateTime())) {
            JsfUtil.addErrorMessage("Please not select Expired Items");
            return;
        }
        if (getQty() == null) {
            errorMessage = "Quantity?";
            JsfUtil.addErrorMessage("Quantity?");
            return;
        }
        if (getQty() == 0.0) {
            errorMessage = "Quantity Zero?";
            JsfUtil.addErrorMessage("Quentity Zero?");
            return;
        }
        if (getQty() > getTmpStock().getStock()) {
            errorMessage = "No sufficient stocks.";
            JsfUtil.addErrorMessage("No Sufficient Stocks?");
            return;
        }

        if (isBatchAlreadyInBill(getTmpStock().getId())) {
            errorMessage = "This batch is already in the bill.";
            JsfUtil.addErrorMessage("This batch is already in the bill. Edit the existing row's quantity instead.");
            return;
        }
//        if (CheckDateAfterOneMonthCurrentDateTime(getStock().getItemBatch().getDateOfExpire())) {
//            errorMessage = "This batch is Expire With in 31 Days.";
//            UtilityController.addErrorMessage("This batch is Expire With in 31 Days.");
//            return;
//        }
        //Checking User Stock Entity
        if (!userStockController.isStockAvailable(getTmpStock(), getQty(), getSessionController().getLoggedUser())) {
            JsfUtil.addErrorMessage("Sorry Already Other User Try to Billing This Stock You Cant Add");
            return;
        }

        billItem.getPharmaceuticalBillItem().setQtyInUnit(qty);
        billItem.getPharmaceuticalBillItem().setStock(getTmpStock());
        billItem.getPharmaceuticalBillItem().setItemBatch(getTmpStock().getItemBatch());

//        calculateBillItem();
        ////System.out.println("Rate*****" + billItem.getRate());
        billItem.setInwardChargeType(InwardChargeType.Medicine);

        billItem.setItem(getTmpStock().getItemBatch().getItem());

        String reorderMsg = pharmacyService.getReorderWarningMessage(patientEncounter, billItem.getItem());
        if (!reorderMsg.isEmpty()) {
            JsfUtil.addWarningMessage(reorderMsg);
        }

        billItem.setQty(qty);
//        billItem.setBill(getPreBill());
        billItem.setSearialNo(getBillItems().size() + 1);
        calculateRates(billItem);
        getBillItems().add(billItem);

        calCurrentBillItemTotal(getBillItems());

        qty = null;
        tmpStock = null;
        setActiveIndex(1);
    }

    public void removeBillItemFromBhtRequest(BillItem b) {
        if (b == null) {
            JsfUtil.addErrorMessage("Please selct item");
            return;
        }
        if (getBillItems() == null) {
            JsfUtil.addErrorMessage("No items in the bill");
            return;
        }
        getBillItems().remove(b);
        issuingSelections.remove(b);

        // calTotal() operates on the unrelated preBill.getBillItems() list, not the
        // grid actually rendered here — it left billItemTotal/Gross/Margin/Discount
        // stale after a deletion. calCurrentBillItemTotal() is the helper this
        // controller already uses elsewhere for the real billItems list. CodeRabbit
        // review on #23330.
        calCurrentBillItemTotal(getBillItems());
    }

    // calculateBillItemListner() not reproduced: its real signature needs javax.faces.event.AjaxBehaviorEvent — no equivalent in the target stack.

    public void calculateBillItemFromDto() {
        if (selectedStockDto == null || getBillItem() == null || getQty() == null) {
            return;
        }

        // Quick DTO-based calculation (no entity loading)
        double rate = selectedStockDto.getRetailRate();
        double quantity = getQty();
        double grossValue = rate * quantity;

        // Update BillItem with basic values for immediate display
        getBillItem().setQty(quantity);
        getBillItem().setRate(rate);
        getBillItem().setGrossValue(grossValue);
        getBillItem().setNetValue(grossValue); // Will be recalculated with margins in addBillItem
        getBillItem().setMarginValue(0.0); // Simplified for quick display
        getBillItem().setNetRate(rate);
        getBillItem().setDiscount(0.0);
    }

    public void calculateBillItem() {
        // Use lazy loading getStock() method which handles both direct stock and DTO-based stock
        Stock stockEntity = getStock();
        if (stockEntity == null) {
            return;
        }
        if (getPreBill() == null) {
            return;
        }
        if (getBillItem() == null) {
            return;
        }
        if (getBillItem().getPharmaceuticalBillItem() == null) {
            return;
        }
        if (getBillItem().getPharmaceuticalBillItem().getStock() == null) {
            getBillItem().getPharmaceuticalBillItem().setStock(stockEntity);
        }
        if (getQty() == null) {
            qty = 0.0;
        }

        //Bill Item
        billItem.setItem(getStock().getItemBatch().getItem());
        billItem.setQty(qty);

        //pharmaceutical Bill Item
        billItem.getPharmaceuticalBillItem().setDoe(getStock().getItemBatch().getDateOfExpire());
        billItem.getPharmaceuticalBillItem().setFreeQty(0.0f);
        billItem.getPharmaceuticalBillItem().setItemBatch(getStock().getItemBatch());
        billItem.getPharmaceuticalBillItem().setQtyInUnit(0 - qty);
        billItem.getPharmaceuticalBillItem().setQty(0 - Math.abs(qty));

        calculateRates(billItem);
    }

    public void calculateBillItemForEditing(BillItem bi) {
        if (getPreBill() == null || bi == null || bi.getPharmaceuticalBillItem() == null || bi.getPharmaceuticalBillItem().getStock() == null) {
            return;
        }
        calculateRates(bi);
    }

    // handleSelect() not reproduced: its real signature needs javax.faces.event.AjaxBehaviorEvent — no equivalent in the target stack.

    // handleSelect() not reproduced: its real signature needs org.primefaces.event.SelectEvent — no equivalent in the target stack.

    public void handleSelect() {
        if (getBillItem() == null) {
            return;
        }
        if (getBillItem().getPharmaceuticalBillItem() == null) {
            return;
        }

        // Use lazy loading getStock() method which handles both direct stock and DTO-based stock
        Stock stockEntity = getStock();
        if (stockEntity == null) {
            return;
        }

        getBillItem().getPharmaceuticalBillItem().setStock(stockEntity);
        if (getBillItem().getPharmaceuticalBillItem().getStock() == null) {
            return;
        }
        if (getBillItem().getPharmaceuticalBillItem().getStock().getItemBatch() == null) {
            return;
        }
        if (getBillItem().getPharmaceuticalBillItem().getStock().getItemBatch().getItem() == null) {
            return;
        }
        getBillItem().setItem(getBillItem().getPharmaceuticalBillItem().getStock().getItemBatch().getItem());
        calculateRates(getBillItem());
    }

    // paymentSchemeChanged() not reproduced: its real signature needs javax.faces.event.AjaxBehaviorEvent — no equivalent in the target stack.

    @Deprecated
    public void calculateAllRates() {
        for (BillItem tbi : getPreBill().getBillItems()) {
            calculateRates(tbi);
            calculateBillItemForEditing(tbi);
        }
        calTotal();
    }

    // calculateRateListner() not reproduced: its real signature needs javax.faces.event.AjaxBehaviorEvent — no equivalent in the target stack.

    private Department resolveMatrixDepartment() {
        if (cachedMatrixByAdmissionDepartment == null) {
            cachedMatrixByAdmissionDepartment = configOptionApplicationController.getBooleanValueByKey("Price Matrix is calculated from Inpatient Department for " + sessionController.getDepartment().getName(), true);
        }
        if (cachedMatrixByAdmissionDepartment) {
            if (getPatientEncounter() == null) {
                return getSessionController().getDepartment();
            }
            if (getPatientEncounter().getCurrentPatientRoom() == null) {
                return getPatientEncounter().getDepartment();
            }
            if (getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge() != null) {
                return getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge().getDepartment();
            }
            return null;
        }
        return getSessionController().getDepartment();
    }

    public void calculateRates(BillItem bi) {
        if (bi == null || bi.getPharmaceuticalBillItem() == null || bi.getItem() == null) {
            return;
        }

        if (selectedStockDto != null
                && bi.getPharmaceuticalBillItem().getStock() != null
                && Objects.equals(selectedStockDto.getId(), bi.getPharmaceuticalBillItem().getStock().getId())
                && selectedStockDto.getRetailRate() != null
                && selectedStockDto.getRetailRate() > 0) {
            // A missing or zero DTO rate is never trusted: fall through and read
            // the rate from the stock's item batch instead.
            calculateRates(bi, selectedStockDto.getRetailRate());
            return;
        }

        if (bi.getPharmaceuticalBillItem().getStock() == null
                || bi.getPharmaceuticalBillItem().getStock().getItemBatch() == null) {
            return;
        }

        long calcStartTime = LOGGER.isLoggable(Level.FINE) ? System.currentTimeMillis() : 0L;

        double originalRate;
        double estimatedValueBeforeAddingMarginToCalculateMatrix;
        double marginPercentage;
        double marginRate;
        double marginValue;
        double quantity;
        double grossValue;
        double netValue;

        Department matrixDept = resolveMatrixDepartment();

        quantity = bi.getQty();
        originalRate = bi.getPharmaceuticalBillItem().getStock().getItemBatch().getRetailsaleRate();
        // The matrix price band is a per-unit price band (issue #24245), the same
        // value issue-on-request uses — not the line value (rate x quantity).
        estimatedValueBeforeAddingMarginToCalculateMatrix = originalRate;

        PaymentMethod paymentMethod = null;
        if (getPatientEncounter() != null) {
            paymentMethod = getPatientEncounter().getPaymentMethod();
        }

        PriceMatrix priceMatrix = null;
        // Discharge medicines are issued without the inward price matrix (no service charge).
        if (!dischargeIssueMode && bi.getItem() != null) {
            priceMatrix = getPriceMatrixController().fetchInwardMargin(
                    bi,
                    estimatedValueBeforeAddingMarginToCalculateMatrix,
                    matrixDept,
                    paymentMethod,
                    null,
                    getPatientEncounter() != null ? getPatientEncounter().getAdmissionType() : null,
                    resolveCurrentRoomCategory(getPatientEncounter())
            );
        }

        if (priceMatrix != null) {
            marginPercentage = priceMatrix.getMargin() / 100;
        } else {
            marginPercentage = 0.0;
        }

        marginRate = marginPercentage * originalRate;
        marginValue = marginRate * quantity;
        grossValue = originalRate * quantity;
        netValue = grossValue + marginValue;

        bi.setRate(originalRate);
        bi.setGrossValue(grossValue);
        bi.setMarginValue(marginValue);
        bi.setNetValue(netValue);
        bi.setMarginRate(marginRate);
        bi.setNetRate(originalRate + marginRate);
        bi.setAdjustedValue(netValue);
        bi.setDiscount(0);

        if (LOGGER.isLoggable(Level.FINE)) {
            LOGGER.log(Level.FINE, "[calculateRates] TOTAL: {0}ms",
                    (System.currentTimeMillis() - calcStartTime));
        }
    }

    public void calculateRates(BillItem bi, double retailRate) {
        if (bi == null || bi.getPharmaceuticalBillItem() == null) {
            return;
        }

        Department matrixDept = resolveMatrixDepartment();
        double quantity = bi.getQty();
        // Per-unit price band, not line value (issue #24245).
        double estimatedValue = retailRate;
        PaymentMethod paymentMethod = getPatientEncounter() != null ? getPatientEncounter().getPaymentMethod() : null;

        PriceMatrix priceMatrix = null;
        // Discharge medicines are issued without the inward price matrix (no service charge).
        if (!dischargeIssueMode && bi.getItem() != null) {
            priceMatrix = getPriceMatrixController().fetchInwardMargin(bi, estimatedValue, matrixDept, paymentMethod, null,
                    getPatientEncounter() != null ? getPatientEncounter().getAdmissionType() : null, resolveCurrentRoomCategory(getPatientEncounter()));
        }

        double marginPercentage = priceMatrix != null ? priceMatrix.getMargin() / 100 : 0.0;
        double marginRate = marginPercentage * retailRate;
        double grossValue = retailRate * quantity;
        double netValue = grossValue + marginRate * quantity;

        bi.setRate(retailRate);
        bi.setGrossValue(grossValue);
        bi.setMarginValue(marginRate * quantity);
        bi.setNetValue(netValue);
        bi.setMarginRate(marginRate);
        bi.setNetRate(retailRate + marginRate);
        bi.setAdjustedValue(netValue);
        bi.setDiscount(0);
    }

    public void calculateRatesFromDto(BillItem bi, StockDTO stockDto) {
        if (bi == null || stockDto == null) {
            return;
        }

        double quantity = bi.getQty() != null ? bi.getQty() : 1.0;
        double originalRate = stockDto.getRetailRate();
        double grossValue = originalRate * quantity;

        // Display the base retail rate immediately; full margin is recalculated in addBillItem
        bi.setRate(originalRate);
        bi.setGrossValue(grossValue);
        bi.setMarginValue(0);
        bi.setNetValue(grossValue);
        bi.setMarginRate(0);
        bi.setNetRate(originalRate);
        bi.setAdjustedValue(grossValue);
        bi.setDiscount(0);
    }

    public List<Stock> completeAvailableStocksSelectedPharmacy(String qry) {
        if (department == null) {
            JsfUtil.addErrorMessage("Please Select Depatment");
            return new ArrayList<>();
        }

        String sql;
        Map m = new HashMap();
        m.put("d", department);
        double d = 0.0;
        m.put("s", d);
        m.put("n", "%" + qry.toUpperCase() + "%");
        if (qry.length() > 4) {
            sql = "select i from Stock i where i.stock >:s and i.department=:d and ((i.itemBatch.item.name) like :n or (i.itemBatch.item.code) like :n or (i.itemBatch.item.barcode) like :n or (i.itemBatch.item.vmp.name) like :n)  order by i.itemBatch.item.name, i.itemBatch.dateOfExpire";
        } else {
            sql = "select i from Stock i where i.stock >:s and i.department=:d and ((i.itemBatch.item.name) like :n or (i.itemBatch.item.code) like :n or (i.itemBatch.item.vmp.name) like :n)  order by i.itemBatch.item.name, i.itemBatch.dateOfExpire";
        }

        List<Stock> items = getStockFacade().findByJpql(sql, m, 20);

        if (qry.length() > 5 && items.size() == 1) {
            stock = items.get(0);
            replaceableStocks = new ArrayList<>();
            itemsWithoutStocks = new ArrayList<>();
            handleSelectAction();
        } else if (!qry.trim().isEmpty() && qry.length() > 4) {
            itemsWithoutStocks = completeRetailSaleItems(qry, department);
            if (itemsWithoutStocks != null && !itemsWithoutStocks.isEmpty()) {
                fillReplaceableStocksForAmp((Amp) itemsWithoutStocks.get(0));
            }
        }

        return items;
    }

    public String navigateToIssueMedicinesDirectlyForBhtRequest() {
        if (bhtRequestBill == null) {
            JsfUtil.addErrorMessage("No Bill");
            return "";
        }
        if (isFullyIssued(bhtRequestBill)) {
            JsfUtil.addErrorMessage("This request has already been fully issued.");
            return "";
        }
        if (bhtRequestBill.isCompleted()) {
            JsfUtil.addErrorMessage("This request has already been completed.");
            return "";
        }
        // The search-list render already initialized patientEncounter (and its
        // nested patient/person/room associations) on the session-stored entity.
        // Preserve it here because loadBillWithItemsFresh() does not join-fetch
        // patientEncounter, so the returned detached bill has an uninitialized proxy.
        PatientEncounter preservedEncounter = bhtRequestBill.getPatientEncounter();
        // Eager-fetch the bill with items, item details, and stock in one JOIN FETCH
        // query to avoid lazy-loading on the session-stored (detached) entity.
        Bill freshBill = getBillItemFacade().loadBillWithItemsFresh(bhtRequestBill.getId());
        if (freshBill == null) {
            JsfUtil.addErrorMessage("Request bill not found.");
            return "";
        }
        freshBill.setPatientEncounter(preservedEncounter);
        bhtRequestBill = freshBill;
        // Session-scoped: clear the previous issue's bill preview so the issue form shows.
        billPreview = false;
        generateIssueBillComponentsForBhtRequest(freshBill);
        return "/ward/ward_pharmacy_bht_issue?faces-redirect=true";
    }

    public void generateIssueBillComponentsForBhtRequest(Bill b) {
        // This is a normal (matrix-priced) inward issue flow. Clear any sticky
        // discharge-issue mode left over from a previous discharge bill in the
        // same @SessionScoped controller so items are priced with the inward
        // price matrix, not at bare retail. (PR #21330 review)
        dischargeIssueMode = false;
        // Reset the stock-availability report on every (re)generation so a stale
        // report from a previous request/navigation is never shown. Issue #22312.
        bhtIssueStockReport = new ArrayList<>();
        if (b == null) {
            JsfUtil.addErrorMessage("No bill");
            return;
        }
        if (b.getBillItems() == null) {
            JsfUtil.addErrorMessage("Bill Items Null");
            return;
        }
        if (b.getBillItems().isEmpty()) {
            JsfUtil.addErrorMessage("No Bill Items");
            return;
        }
        // Keep the session-scoped bhtRequestBill in sync with whichever request is
        // actually being generated here — settleBhtIssueRequestAccept() derives the
        // settled bill's reference from this field, so a caller that reaches this
        // method without updating it first (e.g. the legacy issue_for_bht_request_list
        // page's direct actionListener) would otherwise settle against a stale,
        // previously-selected request.
        bhtRequestBill = b;

        UserStockContainer usc = userStockController.saveUserStockContainer(getUserStockContainer(), getSessionController().getLoggedUser());

        setPatientEncounter(b.getPatientEncounter());
        billItems = new ArrayList<>();
        // Reset per-row autocomplete state on every (re)generation, same reasoning as
        // bhtIssueStockReport above — the old rows are being discarded entirely here, so
        // stale identity-keyed entries would just leak memory otherwise. Issue #23055.
        issuingSelections = new IdentityHashMap<>();

        // --- Batch pre-computation to avoid the N+1 pattern this loop used to
        // have (3 aggregate queries + AMP-resolution + stock query per candidate,
        // per requested BillItem). See issue #22153. Caches are local variables
        // only (never controller/EJB fields) since this controller is
        // @SessionScoped and PharmacyBean/PharmacyCalculation are shared beans.
        Department dept = getSessionController().getDepartment();
        List<BillItem> allRequestItems = new ArrayList<>();
        java.util.Set<Vmp> vmpsNeeded = new java.util.HashSet<>();
        for (BillItem i : b.getBillItems()) {
            if (i.getItem() == null || i.getQty() == null) {
                continue;
            }
            allRequestItems.add(i);
            Item requestedItem = i.getItem();
            if (requestedItem instanceof Amp) {
                Vmp vmp = ((Amp) requestedItem).getVmp();
                if (vmp != null) {
                    vmpsNeeded.add(vmp);
                }
            } else if (requestedItem instanceof Vmp) {
                vmpsNeeded.add((Vmp) requestedItem);
            } else if (requestedItem instanceof Vmpp) {
                Vmp vmp = ((Vmpp) requestedItem).getVmp();
                if (vmp != null) {
                    vmpsNeeded.add(vmp);
                }
            }
        }
        Map<Long, List<Amp>> ampsByVmpId = pharmacyBean.findAmpsForVmpsBatch(new ArrayList<>(vmpsNeeded));
        Map<Long, Double> billedMap = getPharmacyCalculation().getBilledInwardPharmacyRequestBatch(allRequestItems, BillType.PharmacyBhtPre);
        Map<Long, Double> cancelledMap = getPharmacyCalculation().getCancelledInwardPharmacyRequestBatch(allRequestItems, BillType.PharmacyBhtPre);
        Map<Long, Double> refundedMap = getPharmacyCalculation().getRefundedInwardPharmacyRequestBatch(allRequestItems, BillType.PharmacyBhtPre);
        Map<Long, List<Stock>> rawStockByAmpId = new HashMap<>();
        // Cache for cross-VMP (same VTM / generic ingredient) substitution candidates,
        // e.g. Amoxicillin 500mg -> Amoxicillin 250mg when the exact strength is out of
        // stock. Populated lazily per request so a VTM shared by multiple requested lines
        // is only queried once. Issue #23055.
        Map<Long, List<Amp>> ampsByVtmId = new HashMap<>();
        // Tracks how much of each Stock (by id) has already been assigned to an earlier
        // requested line within THIS generation pass. rawStockByAmpId caches the raw
        // Stock list per AMP so repeated requested lines for the same medicine don't
        // re-query, but that means two lines resolving to the same AMP would otherwise
        // see the exact same (unmodified) Stock.getStock() figures and could both get
        // auto-assigned the same batch. This map is purely in-memory bookkeeping — it
        // never mutates the Stock entities themselves (they're JPA-managed; touching
        // their qty field here would risk a premature, unintended stock deduction on
        // flush, before the bill is even settled). CodeRabbit review on #23343.
        Map<Long, Double> reservedQtyByStockId = new HashMap<>();

        for (BillItem i : b.getBillItems()) {
            if (i.getItem() == null) {
                continue;
            }
            if (i.getQty() == null) {
                continue;
            }
            Item requestedItem = i.getItem();

            double billedIssue = billedMap.getOrDefault(i.getId(), 0.0);
            double cancelledIssue = cancelledMap.getOrDefault(i.getId(), 0.0);
            double refundedIssue = refundedMap.getOrDefault(i.getId(), 0.0);
            double issuableQty = Math.abs(i.getQty()) - (Math.abs(billedIssue) - (Math.abs(cancelledIssue) + Math.abs(refundedIssue)));
            if (issuableQty <= 0) {
                continue;
            }

            // Resolve VTM/VMP/AMP/ATM to concrete AMP candidates with stock priority:
            // 1. Exact requested AMP  2. Same-strength sibling AMP  3. Any available AMP
            // For AMP requests also include VMP siblings so substitution can fire when
            // the exact brand is out of stock.
            List<Amp> candidateAmps = new ArrayList<>(pharmacyBean.resolveAmps(requestedItem, ampsByVmpId));
            Vmp requestedVmp = null;
            if (requestedItem instanceof Amp) {
                requestedVmp = ((Amp) requestedItem).getVmp();
            } else if (requestedItem instanceof Vmp) {
                requestedVmp = (Vmp) requestedItem;
            } else if (requestedItem instanceof Vmpp) {
                requestedVmp = ((Vmpp) requestedItem).getVmp();
            }
            java.util.Set<Long> candidateAmpIds = new HashSet<>();
            for (Amp c : candidateAmps) {
                if (c.getId() != null) {
                    candidateAmpIds.add(c.getId());
                }
            }
            if (requestedVmp != null) {
                List<Amp> siblings = ampsByVmpId.getOrDefault(requestedVmp.getId(), java.util.Collections.emptyList());
                if (siblings != null) {
                    for (Amp sibling : siblings) {
                        if (sibling.getId() != null && candidateAmpIds.add(sibling.getId())) {
                            candidateAmps.add(sibling);
                        }
                    }
                }
            }
            // Cross-strength substitution: when the exact VMP has no candidates with
            // stock, also consider AMPs under sibling VMPs sharing the same VTM (generic
            // ingredient) — e.g. propose Amoxicillin 250mg when 500mg is unavailable. The
            // existing isSameStrength/quantity-conversion logic below already handles the
            // dose-equivalent quantity math once these are in the candidate pool; it just
            // never had cross-VMP candidates to work with before. Issue #23055.
            // Item.getVtm()/setVtm() are legacy-typed as Item, not Vtm (see Item.java) — cast.
            Vtm requestedVtm = requestedVmp != null && requestedVmp.getVtm() instanceof Vtm
                    ? (Vtm) requestedVmp.getVtm() : null;
            // Same dosage form only — a capsule request must not be silently proposed a
            // syrup/injection substitute just because they share a VTM. Compare against
            // the sibling's own VMP's dosage form (not the AMP's, which can be null on
            // older records) since VMP-level dosage form is what the demonstrated bug
            // scenario (500mg capsule -> 250mg capsule) is scoped to. Issue #23055.
            Category requestedDosageForm = requestedVmp != null ? requestedVmp.getDosageForm() : null;
            if (requestedVtm != null && requestedVtm.getId() != null && requestedDosageForm != null
                    && requestedDosageForm.getId() != null) {
                List<Amp> vtmSiblings = ampsByVtmId.computeIfAbsent(requestedVtm.getId(), id -> pharmacyBean.findAmpsForVtm(requestedVtm));
                if (vtmSiblings != null) {
                    for (Amp sibling : vtmSiblings) {
                        if (sibling.getId() == null || candidateAmpIds.contains(sibling.getId())) {
                            continue;
                        }
                        Vmp siblingVmp = sibling.getVmp();
                        Category siblingDosageForm = siblingVmp != null ? siblingVmp.getDosageForm() : null;
                        if (siblingDosageForm == null || siblingDosageForm.getId() == null
                                || !siblingDosageForm.getId().equals(requestedDosageForm.getId())) {
                            continue;
                        }
                        candidateAmpIds.add(sibling.getId());
                        candidateAmps.add(sibling);
                    }
                }
            }
            Double requestedStrength = requestedItem.getStrengthOfAnIssueUnit();

            Amp exactAmp = null;
            List<StockQty> exactStockQtys = null;
            double exactCandidateQty = 0;

            Amp sameStrengthAmp = null;
            List<StockQty> sameStrengthStockQtys = null;
            Date sameStrengthEarliestExpiry = null;
            double sameStrengthCandidateQty = 0;

            Amp fallbackAmp = null;
            List<StockQty> fallbackStockQtys = null;
            Date fallbackEarliestExpiry = null;
            double fallbackCandidateQty = 0;

            for (Amp candidate : candidateAmps) {
                Double ampStrength = candidate.getStrengthOfAnIssueUnit();
                double candidateQty;
                if (requestedStrength != null && requestedStrength > 0
                        && ampStrength != null && ampStrength > 0) {
                    candidateQty = Math.ceil(issuableQty * requestedStrength / ampStrength);
                } else {
                    candidateQty = issuableQty;
                }

                List<Stock> rawStocks = rawStockByAmpId.computeIfAbsent(candidate.getId(), id -> pharmacyBean.getRawStockListForAmp(candidate, dept));
                List<StockQty> stockQtys = depleteStockForQtyExcludingReserved(rawStocks, candidateQty, reservedQtyByStockId);
                if (stockQtys == null || stockQtys.isEmpty()) {
                    continue;
                }

                // getStockByQty returns batches ORDER BY dateOfExpire, so first entry is earliest
                Date candidateEarliestExpiry = null;
                StockQty first = stockQtys.get(0);
                if (first.getStock() != null && first.getStock().getItemBatch() != null) {
                    candidateEarliestExpiry = first.getStock().getItemBatch().getDateOfExpire();
                }

                boolean isExact = (requestedItem instanceof Amp)
                        && requestedItem.getId() != null
                        && requestedItem.getId().equals(candidate.getId());
                boolean isSameStrength = (requestedStrength == null || ampStrength == null)
                        || (requestedStrength.doubleValue() == ampStrength.doubleValue());

                if (isExact) {
                    exactAmp = candidate;
                    exactStockQtys = stockQtys;
                    exactCandidateQty = candidateQty;
                    break; // exact match is optimal
                } else if (isSameStrength
                        && (sameStrengthAmp == null
                        || (candidateEarliestExpiry != null && (sameStrengthEarliestExpiry == null
                        || candidateEarliestExpiry.before(sameStrengthEarliestExpiry))))) {
                    sameStrengthAmp = candidate;
                    sameStrengthStockQtys = stockQtys;
                    sameStrengthEarliestExpiry = candidateEarliestExpiry;
                    sameStrengthCandidateQty = candidateQty;
                } else if (!isSameStrength
                        && (fallbackAmp == null
                        || (candidateEarliestExpiry != null && (fallbackEarliestExpiry == null
                        || candidateEarliestExpiry.before(fallbackEarliestExpiry))))) {
                    fallbackAmp = candidate;
                    fallbackStockQtys = stockQtys;
                    fallbackEarliestExpiry = candidateEarliestExpiry;
                    fallbackCandidateQty = candidateQty;
                }
            }

            // Pick best available candidate
            final List<StockQty> selectedStockQtys;
            final boolean isSubstitute;
            final double selectedCandidateQty;

            if (exactAmp != null) {
                selectedStockQtys = exactStockQtys;
                isSubstitute = false;
                selectedCandidateQty = exactCandidateQty;
            } else if (sameStrengthAmp != null) {
                selectedStockQtys = sameStrengthStockQtys;
                isSubstitute = true;
                selectedCandidateQty = sameStrengthCandidateQty;
            } else if (fallbackAmp != null) {
                selectedStockQtys = fallbackStockQtys;
                isSubstitute = true;
                selectedCandidateQty = fallbackCandidateQty;
            } else {
                selectedStockQtys = null;
                isSubstitute = false;
                selectedCandidateQty = issuableQty;
            }

            // Reserve what this line actually consumed so a later requested line
            // resolving to the same AMP/stock sees reduced availability instead of
            // being offered the same batch again. Must happen only for the finally
            // selected candidate, not the ones evaluated and discarded above.
            if (selectedStockQtys != null) {
                for (StockQty sq : selectedStockQtys) {
                    if (sq.getStock() == null || sq.getStock().getId() == null || sq.getQty() <= 0) {
                        continue;
                    }
                    reservedQtyByStockId.merge(sq.getStock().getId(), sq.getQty(), Double::sum);
                }
            }

            if (selectedStockQtys != null && !selectedStockQtys.isEmpty()) {
                double issuedQtyForLine = 0.0;
                for (StockQty sq : selectedStockQtys) {
                    if (sq.getQty() == 0) {
                        continue;
                    }
                    if (!userStockController.isStockAvailable(sq.getStock(), sq.getQty(), getSessionController().getLoggedUser())) {
                        JsfUtil.addErrorMessage("Sorry Already Other User Try to Billing This Stock You Cant Add");
                        continue;
                    }
                    billItem = new BillItem();
                    billItem.setPharmaceuticalBillItem(new PharmaceuticalBillItem());
                    billItem.getPharmaceuticalBillItem().setQtyInUnit(0 - sq.getQty());
                    billItem.getPharmaceuticalBillItem().setQty(0 - sq.getQty());
                    billItem.getPharmaceuticalBillItem().setStock(sq.getStock());
                    billItem.getPharmaceuticalBillItem().setItemBatch(sq.getStock().getItemBatch());
                    billItem.setItem(sq.getStock().getItemBatch().getItem());
                    billItem.setQty(sq.getQty());
                    billItem.setDescreption(i.getDescreption());
                    billItem.getPharmaceuticalBillItem().setDoe(sq.getStock().getItemBatch().getDateOfExpire());
                    billItem.getPharmaceuticalBillItem().setFreeQty(0.0f);
                    billItem.getPharmaceuticalBillItem().setItemBatch(sq.getStock().getItemBatch());
                    billItem.setGrossValue(sq.getStock().getItemBatch().getRetailsaleRate() * sq.getQty());
                    billItem.setNetValue(sq.getQty() * sq.getStock().getItemBatch().getRetailsaleRate());
                    billItem.setInwardChargeType(InwardChargeType.Medicine);
                    billItem.getPharmaceuticalBillItem().setBillItem(billItem);
                    billItem.setReferanceBillItem(i);
                    billItem.setSearialNo(getBillItems().size() + 1);
                    if (isSubstitute) {
                        billItem.setAutoSubstituted(true);
                        billItem.setRequestedItemName(requestedItem.getName());
                    }
                    calculateRates(billItem);
                    billItems.add(billItem);
                    // Seed this row's autocomplete state with the stock it was actually
                    // resolved to, so the initial render shows real data instead of an
                    // empty/blank-templated input. Issue #23055.
                    issuingSelections.put(billItem, sq.getStock());
                    issuedQtyForLine += sq.getQty();
                }

                // Stock-availability report row for this requested line. Issue #22312.
                BhtIssueStockReportRow reportRow = new BhtIssueStockReportRow();
                reportRow.setRequestedItemName(requestedItem.getName());
                reportRow.setRequestedQty(selectedCandidateQty);
                reportRow.setIssuedQty(issuedQtyForLine);
                if (issuedQtyForLine >= selectedCandidateQty) {
                    reportRow.setStatus(BhtIssueStockReportRow.Status.ISSUED_FULL);
                    reportRow.setMessage("");
                } else {
                    double remaining = selectedCandidateQty - issuedQtyForLine;
                    reportRow.setStatus(BhtIssueStockReportRow.Status.PARTIAL_LOW_STOCK);
                    reportRow.setMessage("Available: " + issuedQtyForLine + ", Requested: " + selectedCandidateQty
                            + ", Remaining not issued: " + remaining + " of " + requestedItem.getName()
                            + " at " + dept.getName()
                            + ". Issued the available quantity — use \"Select a Substitute\" or split the rest manually.");
                }
                bhtIssueStockReport.add(reportRow);
            } else {
                // No stock found for any AMP — add placeholder for manual resolution
                billItem = new BillItem();
                billItem.setPharmaceuticalBillItem(new PharmaceuticalBillItem());
                billItem.getPharmaceuticalBillItem().setQtyInUnit(0 - issuableQty);
                billItem.getPharmaceuticalBillItem().setQty(0 - issuableQty);
                billItem.getPharmaceuticalBillItem().setStock(null);
                billItem.getPharmaceuticalBillItem().setItemBatch(null);
                billItem.setItem(requestedItem);
                billItem.setQty(issuableQty);
                billItem.setDescreption(i.getDescreption());
                billItem.setInwardChargeType(InwardChargeType.Medicine);
                billItem.setReferanceBillItem(i);
                billItem.setSearialNo(getBillItems().size() + 1);
                billItem.getPharmaceuticalBillItem().setBillItem(billItem);
                calculateRates(billItem);
                billItems.add(billItem);

                // Stock-availability report row for this requested line. Issue #22312.
                BhtIssueStockReportRow reportRow = new BhtIssueStockReportRow();
                reportRow.setRequestedItemName(requestedItem.getName());
                reportRow.setRequestedQty(issuableQty);
                reportRow.setIssuedQty(0.0);
                reportRow.setStatus(BhtIssueStockReportRow.Status.NOT_AVAILABLE);
                reportRow.setMessage("Available: 0, Requested: " + issuableQty
                        + ", Remaining not issued: " + issuableQty + " of " + requestedItem.getName()
                        + " at " + dept.getName()
                        + ". No stock found — use \"Select a Substitute\" to resolve before settling.");
                bhtIssueStockReport.add(reportRow);
            }
        }

        calCurrentBillItemTotal(billItems);
        getPreBill().setBillItems(billItems);

//        boolean flag = false;
//        for (BillItem bi : getBillItems()) {
//            if (Objects.equals(bi.getPharmaceuticalBillItem().getStock().getId(), stock.getId())) {
//                flag = true;
//                break;
//            }
//            stock = bi.getPharmaceuticalBillItem().getStock();
//        }
//
//        if (flag) {
//            billItems = null;
//            JsfUtil.addErrorMessage("There is Some Item in request that are added Multiple Time in Transfer request!!! please check request you can't issue errornus transfer request");
//        }
    }

    public void calCurrentBillItemTotal(List<BillItem> billItems) {
        billItemTotal = 0.0;
        billItemGrossTotal = 0.0;
        billItemMarginTotal = 0.0;
        billItemDiscountTotal = 0.0;
        for (BillItem bi : billItems) {
            billItemTotal += bi.getNetValue();
            billItemGrossTotal += bi.getGrossValue();
            billItemMarginTotal += bi.getMarginValue();
            billItemDiscountTotal += bi.getDiscount();
        }
    }

    public boolean checkBillComponent(Bill b) {
        boolean flag = false;
        for (PharmaceuticalBillItem i : getPharmaceuticalBillItemFacade().getPharmaceuticalBillItems(b)) {
//            //// // System.out.println("i.getQtyInUnit() = " + i.getQtyInUnit());
            double billedIssue = getPharmacyCalculation().getBilledInwardPharmacyRequest(i.getBillItem(), BillType.PharmacyBhtPre);
//            //// // System.out.println("billedIssue = " + billedIssue);
            double cancelledIssue = getPharmacyCalculation().getCancelledInwardPharmacyRequest(i.getBillItem(), BillType.PharmacyBhtPre);
//            //// // System.out.println("cancelledIssue = " + cancelledIssue);
            double refundedIssue = getPharmacyCalculation().getRefundedInwardPharmacyRequest(i.getBillItem(), BillType.PharmacyBhtPre);
//            //// // System.out.println("refundedIssue = " + refundedIssue);

            double issuableQty = Math.abs(i.getQtyInUnit()) - (Math.abs(billedIssue) - (Math.abs(cancelledIssue) + Math.abs(refundedIssue)));
            if (issuableQty > 0) {
                flag = true;
            }

        }

        return flag;
    }

    public Map<Long, Boolean> checkBillComponentBatch(List<Bill> bills) {
        if (bills == null || bills.isEmpty()) {
            return java.util.Collections.emptyMap();
        }

        List<PharmaceuticalBillItem> items = getPharmaceuticalBillItemFacade().getPharmaceuticalBillItemsForBills(bills);
        List<BillItem> billItemsForCalc = new ArrayList<>();
        for (PharmaceuticalBillItem pbi : items) {
            if (pbi.getBillItem() != null) {
                billItemsForCalc.add(pbi.getBillItem());
            }
        }

        Map<Long, Double> billedMap = getPharmacyCalculation().getBilledInwardPharmacyRequestBatch(billItemsForCalc, BillType.PharmacyBhtPre);
        Map<Long, Double> cancelledMap = getPharmacyCalculation().getCancelledInwardPharmacyRequestBatch(billItemsForCalc, BillType.PharmacyBhtPre);
        Map<Long, Double> refundedMap = getPharmacyCalculation().getRefundedInwardPharmacyRequestBatch(billItemsForCalc, BillType.PharmacyBhtPre);

        Map<Long, Boolean> result = new HashMap<>();
        for (PharmaceuticalBillItem pbi : items) {
            if (pbi.getBillItem() == null || pbi.getBillItem().getBill() == null) {
                continue;
            }
            Long billId = pbi.getBillItem().getBill().getId();
            Long billItemId = pbi.getBillItem().getId();

            double billedIssue = billedMap.getOrDefault(billItemId, 0.0);
            double cancelledIssue = cancelledMap.getOrDefault(billItemId, 0.0);
            double refundedIssue = refundedMap.getOrDefault(billItemId, 0.0);
            double issuableQty = Math.abs(pbi.getQtyInUnit()) - (Math.abs(billedIssue) - (Math.abs(cancelledIssue) + Math.abs(refundedIssue)));

            if (issuableQty > 0) {
                result.put(billId, true);
            } else {
                result.putIfAbsent(billId, false);
            }
        }

        return result;
    }

    public void handleSelectAction() {
        if (stock == null) {
            //////// // System.out.println("Stock NOT selected.");
        }
        if (getBillItem() == null || getBillItem().getPharmaceuticalBillItem() == null) {
            //////// // System.out.println("Internal Error at PharmacySaleController.java > handleSelectAction");
        }

        getBillItem().getPharmaceuticalBillItem().setStock(stock);
        calculateRates(billItem);
        if (stock != null && stock.getItemBatch() != null) {
            fillReplaceableStocksForAmp((Amp) stock.getItemBatch().getItem());
        }
    }

    private void clearBill() {
        // Properly clear all PreBill data including items and totals
        if (preBill != null) {
            if (preBill.getBillItems() != null) {
                preBill.getBillItems().clear();
            }
            preBill.setTotal(0);
            preBill.setNetTotal(0);
            preBill.setGrantTotal(0);
            preBill.setDiscount(0);
            preBill.setMargin(0);
        }
        preBill = null;
        userStockContainer = null;
        // A settlement actually completed — reset the idempotency guards so the
        // NEXT bill's genuinely-new stock deduction/porter transfer isn't
        // skipped. See the field javadoc on settlementStockDeducted.
        settlementStockDeducted = false;
        settlementPorterTransferred = false;
    }

    private void clearBillItem() {
        billItem = null;
        editingBillItem = null;
        qty = null;
        stock = null;
        stockDto = null;
        selectedStockDto = null;
        selectedStockId = null;
        lastAutocompleteResults = null;
    }

    public boolean CheckDateAfterOneMonthCurrentDateTime(Date date) {
        Calendar calDateOfExpiry = Calendar.getInstance();
        calDateOfExpiry.setTime(CommonFunctions.getEndOfDay(date));
        Calendar cal = Calendar.getInstance();
        cal.setTime(CommonFunctions.getEndOfDay(new Date()));
        cal.add(Calendar.DATE, 31);
        if (cal.getTimeInMillis() <= calDateOfExpiry.getTimeInMillis()) {
            return false;
        } else {
            return true;
        }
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

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public ItemFacade getItemFacade() {
        return itemFacade;
    }

    public void setItemFacade(ItemFacade itemFacade) {
        this.itemFacade = itemFacade;
    }

    public ItemBatchFacade getItemBatchFacade() {
        return itemBatchFacade;
    }

    public void setItemBatchFacade(ItemBatchFacade itemBatchFacade) {
        this.itemBatchFacade = itemBatchFacade;
    }

    public BillItem getEditingBillItem() {
        return editingBillItem;
    }

    public void setEditingBillItem(BillItem editingBillItem) {
        this.editingBillItem = editingBillItem;
    }

    public StockFacade getStockFacade() {
        return stockFacade;
    }

    public void setStockFacade(StockFacade stockFacade) {
        this.stockFacade = stockFacade;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public PreBill getPreBill() {
        if (preBill == null) {
            preBill = new PreBill();
        }
        return preBill;
    }

    public void setPreBill(PreBill preBill) {
        this.preBill = preBill;
    }

    public PersonFacade getPersonFacade() {
        return personFacade;
    }

    public void setPersonFacade(PersonFacade personFacade) {
        this.personFacade = personFacade;
    }

    public PatientFacade getPatientFacade() {
        return patientFacade;
    }

    public void setPatientFacade(PatientFacade patientFacade) {
        this.patientFacade = patientFacade;
    }

    public PharmaceuticalBillItemFacade getPharmaceuticalBillItemFacade() {
        return pharmaceuticalBillItemFacade;
    }

    public void setPharmaceuticalBillItemFacade(PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade) {
        this.pharmaceuticalBillItemFacade = pharmaceuticalBillItemFacade;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    public boolean isBillPreview() {
        return billPreview;
    }

    public void setBillPreview(boolean billPreview) {
        this.billPreview = billPreview;
    }

    public boolean isDischargeIssueMode() {
        return dischargeIssueMode;
    }

    public void setDischargeIssueMode(boolean dischargeIssueMode) {
        this.dischargeIssueMode = dischargeIssueMode;
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public int getActiveIndex() {
        return activeIndex;
    }

    public void setActiveIndex(int activeIndex) {
        this.activeIndex = activeIndex;
    }

    public Bill getPrintBill() {
        return printBill;
    }

    public void setPrintBill(Bill printBill) {
        this.printBill = printBill;
    }

    public PaymentSchemeController getPaymentSchemeController() {
        return PaymentSchemeController;
    }

    public void setPaymentSchemeController(PaymentSchemeController PaymentSchemeController) {
        this.PaymentSchemeController = PaymentSchemeController;
    }

    public StockHistoryFacade getStockHistoryFacade() {
        return stockHistoryFacade;
    }

    public void setStockHistoryFacade(StockHistoryFacade stockHistoryFacade) {
        this.stockHistoryFacade = stockHistoryFacade;
    }

    public UserStockContainer getUserStockContainer() {
        if (userStockContainer == null) {
            userStockContainer = new UserStockContainer();
        }
        return userStockContainer;
    }

    public void setUserStockContainer(UserStockContainer userStockContainer) {
        this.userStockContainer = userStockContainer;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
        this.allergyListOfPatient = null;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public Bill getBatchBill() {
        return batchBill;
    }

    public void setBatchBill(Bill batchBill) {
        this.batchBill = batchBill;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public PharmacyCalculation getPharmacyCalculation() {
        return pharmacyCalculation;
    }

    public void setPharmacyCalculation(PharmacyCalculation pharmacyCalculation) {
        this.pharmacyCalculation = pharmacyCalculation;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public Stock getReplacableStock() {
        return replacableStock;
    }

    public void setReplacableStock(Stock replacableStock) {
        this.replacableStock = replacableStock;
    }

    public Item getSelectedAvailableAmp() {
        return selectedAvailableAmp;
    }

    public void setSelectedAvailableAmp(Item selectedAvailableAmp) {
        this.selectedAvailableAmp = selectedAvailableAmp;
    }

    public String getErrorMessage() {
        return errorMessage;
    }

    public void setErrorMessage(String errorMessage) {
        this.errorMessage = errorMessage;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public Bill getBhtRequestBill() {
        return bhtRequestBill;
    }

    public void setBhtRequestBill(Bill bhtRequestBill) {
        this.bhtRequestBill = bhtRequestBill;
    }

    public Stock getTmpStock() {
        return tmpStock;
    }

    public void setTmpStock(Stock tmpStock) {
        this.tmpStock = tmpStock;
    }

    public Double getBillItemTotal() {
        return billItemTotal;
    }

    public void setBillItemTotal(Double billItemTotal) {
        this.billItemTotal = billItemTotal;
    }

    public Double getBillItemGrossTotal() {
        return billItemGrossTotal;
    }

    public void setBillItemGrossTotal(Double billItemGrossTotal) {
        this.billItemGrossTotal = billItemGrossTotal;
    }

    public Double getBillItemMarginTotal() {
        return billItemMarginTotal;
    }

    public void setBillItemMarginTotal(Double billItemMarginTotal) {
        this.billItemMarginTotal = billItemMarginTotal;
    }

    public Double getBillItemDiscountTotal() {
        return billItemDiscountTotal;
    }

    public void setBillItemDiscountTotal(Double billItemDiscountTotal) {
        this.billItemDiscountTotal = billItemDiscountTotal;
    }

    public StockDTO getStockDto() {
        return stockDto;
    }

    public void setStockDto(StockDTO stockDto) {
        this.stockDto = stockDto;
        if (stockDto != null) {
            this.stock = convertStockDtoToEntity(stockDto);
        }
    }

    public Stock convertStockDtoToEntity(StockDTO stockDto) {
        if ((stockDto == null) || (stockDto.getId() == null)) {
            return null;
        }
        return stockFacade.find(stockDto.getId());
    }

    private List<StockDTO> getFreshStockDataForIds(List<Long> stockIds) {
        if (stockIds == null || stockIds.isEmpty()) {
            return new ArrayList<>();
        }

        Map<String, Object> parameters = new HashMap<>();
        parameters.put("stockIds", stockIds);
        parameters.put("stockMin", 0.0);

        String sql = "SELECT NEW com.divudi.core.data.dto.StockDTO("
                + "s.id, s.itemBatch.id, s.itemBatch.item.id, s.itemBatch.item.name, s.itemBatch.item.code, "
                + "s.itemBatch.item.vmp.name, s.itemBatch.retailsaleRate, s.stock, s.itemBatch.dateOfExpire) "
                + "FROM Stock s "
                + "WHERE s.id IN :stockIds AND s.stock > :stockMin";

        List<StockDTO> freshResults = (List<StockDTO>) getStockFacade().findLightsByJpql(sql, parameters, TemporalType.TIMESTAMP, 50);

        // Preserve order from cached metadata
        List<StockDTO> orderedResults = new ArrayList<>();
        Map<Long, StockDTO> resultMap = new HashMap<>();
        for (StockDTO dto : freshResults) {
            resultMap.put(dto.getId(), dto);
        }

        for (Long id : stockIds) {
            StockDTO dto = resultMap.get(id);
            if (dto != null) {
                orderedResults.add(dto);
            }
        }

        return orderedResults;
    }

    private List<StockDTO> executeFullSearchAndCacheMetadata(String qry, String cacheKey) {
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("department", getSessionController().getLoggedUser().getDepartment());
        parameters.put("stockMin", 0.0);
        parameters.put("query", "%" + qry + "%");

        boolean searchByItemCode = configOptionApplicationController.getBooleanValueByKey(
                "Enable search medicines by item code", true);
        boolean searchByBarcode = qry.length() > 6
                ? configOptionApplicationController.getBooleanValueByKey(
                        "Enable search medicines by barcode", true)
                : configOptionApplicationController.getBooleanValueByKey(
                        "Enable search medicines by barcode", false);
        boolean searchByGeneric = configOptionApplicationController.getBooleanValueByKey(
                "Enable search medicines by generic name(VMP)", false);

        StringBuilder sql = new StringBuilder("SELECT NEW com.divudi.core.data.dto.StockDTO(")
                .append("i.id, i.itemBatch.id, i.itemBatch.item.id, i.itemBatch.item.name, i.itemBatch.item.code, ")
                .append("i.itemBatch.item.vmp.name, i.itemBatch.retailsaleRate, i.stock, i.itemBatch.dateOfExpire) ")
                .append("FROM Stock i ")
                .append("WHERE i.stock > :stockMin ")
                .append("AND i.department = :department ")
                .append("AND (");

        sql.append("i.itemBatch.item.name LIKE :query ");

        if (searchByItemCode) {
            sql.append("OR i.itemBatch.item.code LIKE :query ");
        }

        if (searchByBarcode) {
            parameters.put("barcodeQuery", qry);
            sql.append("OR i.itemBatch.item.barcode = :barcodeQuery ");
        }

        if (searchByGeneric) {
            sql.append("OR i.itemBatch.item.vmp.vtm.name LIKE :query ");
        }

        sql.append(") ORDER BY i.itemBatch.item.name, i.itemBatch.dateOfExpire");

        List<StockDTO> results = (List<StockDTO>) getStockFacade().findLightsByJpql(sql.toString(), parameters, TemporalType.TIMESTAMP, 20);

        // Cache metadata (stock IDs) for future use
        List<Long> stockIds = new ArrayList<>();
        for (StockDTO dto : results) {
            stockIds.add(dto.getId());
        }
        searchMetadataCache.put(cacheKey, stockIds);
        cacheTimestamps.put(cacheKey, System.currentTimeMillis());

        return results;
    }

    private List<Long> getCachedMetadata(String cacheKey) {
        Long cacheTime = cacheTimestamps.get(cacheKey);
        if ((cacheTime != null) && ((System.currentTimeMillis() - cacheTime) < CACHE_TTL_MS)) {
            return searchMetadataCache.get(cacheKey);
        }
        searchMetadataCache.remove(cacheKey);
        cacheTimestamps.remove(cacheKey);
        return null;
    }

    public List<StockDTO> completeAvailableStockOptimizedDto(String qry) {
        if (qry == null || qry.trim().isEmpty()) {
            lastAutocompleteResults = new ArrayList<>();
            return lastAutocompleteResults;
        }

        qry = qry.replaceAll("[\\n\\r]", "").trim();

        String cacheKey = qry.toLowerCase().trim() + "_" +
            getSessionController().getLoggedUser().getDepartment().getId();

        List<Long> cachedStockIds = getCachedMetadata(cacheKey);
        List<StockDTO> results;

        if (cachedStockIds != null) {
            results = getFreshStockDataForIds(cachedStockIds);
        } else {
            results = executeFullSearchAndCacheMetadata(qry, cacheKey);
        }

        lastAutocompleteResults = results != null ? results : new ArrayList<>();
        return lastAutocompleteResults;
    }

    public StockDtoConverter getStockDtoConverter() {
        return new StockDtoConverter();
    }

    public BillItem getItemForSubstitution() {
        return itemForSubstitution;
    }

    public void setItemForSubstitution(BillItem itemForSubstitution) {
        this.itemForSubstitution = itemForSubstitution;
    }

    public StockDTO getSelectedSubstituteStock() {
        return selectedSubstituteStock;
    }

    public void setSelectedSubstituteStock(StockDTO selectedSubstituteStock) {
        this.selectedSubstituteStock = selectedSubstituteStock;
    }

    public List<StockDTO> getSubstituteStocks() {
        return substituteStocks;
    }

    public void setSubstituteStocks(List<StockDTO> substituteStocks) {
        this.substituteStocks = substituteStocks;
    }

    // TODO(nested_supertype_dropped: Converter)
    public static class StockDtoConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }

    public static class DischargeConversionRow implements Serializable {

        public DischargeConversionRow() {
        }
        private static final long serialVersionUID = 1L;
        private String prescribedText;
        private String resolvedItemName;
        private Double requiredQty;
        private Double issuedQty;
        private Status status;
        private String message;

        public String getPrescribedText() {
            return prescribedText;
        }

        public void setPrescribedText(String prescribedText) {
            this.prescribedText = prescribedText;
        }

        public String getResolvedItemName() {
            return resolvedItemName;
        }

        public void setResolvedItemName(String resolvedItemName) {
            this.resolvedItemName = resolvedItemName;
        }

        public Double getRequiredQty() {
            return requiredQty;
        }

        public void setRequiredQty(Double requiredQty) {
            this.requiredQty = requiredQty;
        }

        public Double getIssuedQty() {
            return issuedQty;
        }

        public void setIssuedQty(Double issuedQty) {
            this.issuedQty = issuedQty;
        }

        public Status getStatus() {
            return status;
        }

        public void setStatus(Status status) {
            this.status = status;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }

        public boolean isNeedsAttention() {
            return status != Status.ISSUED_FULL;
        }

        public String getSeverity() {
            if (status == null) {
                return "info";
            }
            switch (status) {
                case ISSUED_FULL:
                    return "success";
                case QTY_DEFAULTED:
                case PARTIAL_LOW_STOCK:
                    return "warning";
                case NOT_AVAILABLE:
                    return "danger";
                default:
                    return "info";
            }
        }

        public String getStatusLabel() {
            if (status == null) {
                return "";
            }
            switch (status) {
                case ISSUED_FULL:
                    return "Issued in full";
                case QTY_DEFAULTED:
                    return "Qty defaulted — verify";
                case PARTIAL_LOW_STOCK:
                    return "Partial — low stock";
                case NOT_AVAILABLE:
                    return "Not available";
                default:
                    return "";
            }
        }

        public enum Status {
            ISSUED_FULL,
            QTY_DEFAULTED,
            PARTIAL_LOW_STOCK,
            NOT_AVAILABLE,
            ;
        }
    }

    public static class BhtIssueStockReportRow implements Serializable {

        public BhtIssueStockReportRow() {
        }
        private static final long serialVersionUID = 1L;
        private String requestedItemName;
        private Double requestedQty;
        private Double issuedQty;
        private Status status;
        private String message;

        public String getRequestedItemName() {
            return requestedItemName;
        }

        public void setRequestedItemName(String requestedItemName) {
            this.requestedItemName = requestedItemName;
        }

        public Double getRequestedQty() {
            return requestedQty;
        }

        public void setRequestedQty(Double requestedQty) {
            this.requestedQty = requestedQty;
        }

        public Double getIssuedQty() {
            return issuedQty;
        }

        public void setIssuedQty(Double issuedQty) {
            this.issuedQty = issuedQty;
        }

        public Status getStatus() {
            return status;
        }

        public void setStatus(Status status) {
            this.status = status;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }

        public boolean isNeedsAttention() {
            return status != Status.ISSUED_FULL;
        }

        public String getSeverity() {
            if (status == null) {
                return "info";
            }
            switch (status) {
                case ISSUED_FULL:
                    return "success";
                case PARTIAL_LOW_STOCK:
                    return "warning";
                case NOT_AVAILABLE:
                    return "danger";
                default:
                    return "info";
            }
        }

        public String getStatusLabel() {
            if (status == null) {
                return "";
            }
            switch (status) {
                case ISSUED_FULL:
                    return "Issued in full";
                case PARTIAL_LOW_STOCK:
                    return "Partial — low stock";
                case NOT_AVAILABLE:
                    return "Not available";
                default:
                    return "";
            }
        }

        public enum Status {
            ISSUED_FULL,
            PARTIAL_LOW_STOCK,
            NOT_AVAILABLE,
            ;
        }
    }
}
