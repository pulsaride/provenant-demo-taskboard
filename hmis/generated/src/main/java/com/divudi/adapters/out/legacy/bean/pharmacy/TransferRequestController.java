package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.domain.core.data.BillType; import com.divudi.core.data.BillTypeAtomic; import com.divudi.core.data.DepartmentType; import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.entity.Bill; import com.divudi.core.entity.BillItem; import com.divudi.core.entity.BillItemFinanceDetails; import com.divudi.core.entity.BilledBill; import com.divudi.core.entity.Department; import com.divudi.core.entity.Institution; import com.divudi.core.entity.Item;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.NotificationController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.bean.common.SearchController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.domain.core.data.dto.ItemRatesDTO;
import com.divudi.core.data.dto.search.ItemDTO;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemsDistributorsFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.domain.core.util.BigDecimalUtil;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyCalculation;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.StockService;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyCostingService;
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
import java.util.Objects;
import java.util.Optional;
import java.util.WeakHashMap;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class TransferRequestController implements Serializable {

    public TransferRequestController() {
    }

    private static final Logger LOGGER = Logger.getLogger(TransferRequestController.class.getName());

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
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private PharmacyCostingService pharmacyCostingService;

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    BillService billService;

    @Autowired
    @Lazy
    private StockService stockService;

    @Inject
    private SessionController sessionController;

    @Inject
    private WebUserController webUserController;

    @Inject
    private PharmacyCalculation pharmacyBillBean;

    @Inject
    private NotificationController notificationController;

    @Inject
    private PharmacyController pharmacyController;

    @Inject
    private SearchController searchController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private PageMetadataRegistry pageMetadataRegistry;

    private Bill bill;

    private Bill transferRequestBillPre;

    private Long billId;

    private Institution dealor;

    private BillItem currentBillItem;

    private List<BillItem> billItems;

    private String rejectionReason;

    private boolean printPreview;

    private boolean showAllBillFormats = false;

    private Department toDepartment;

    private static final int RECENT_REQUEST_DAYS = 90;

    private List<Department> recentToDepartments;

    private ItemDTO currentItemDto;

    private ItemRatesDTO currentItemRates;

    private List<String> cachedAvailableDeptTypesForDisplay;

    private List<String> cachedLoggedDeptTypesForDisplay;

    private List<String> cachedToDeptTypesForDisplay;

    @Inject
    ItemController itemController;

    private final Map<BillItem, Double> availableQtyAtOrderingStoreCache = new WeakHashMap<>();

    private final Map<BillItem, Double> availableQtyAtRequestingDepartmentCache = new WeakHashMap<>();

    public String navigateToCreateANewTransferRequest() {
        recreate();

        return "/pharmacy/pharmacy_transfer_request?faces-redirect=true";
    }

    public void recreate() {
        toDepartment = null;
        bill = null;
        currentBillItem = null;
        currentItemDto = null;
        currentItemRates = null;
        cachedAvailableDeptTypesForDisplay = null;
        cachedLoggedDeptTypesForDisplay = null;
        cachedToDeptTypesForDisplay = null;
        dealor = null;
        billItems = null;
        rejectionReason = null;
        printPreview = false;
        transferRequestBillPre = null;
        recentToDepartments = null;
    }

    public void changeDepartment() {
        billItems = null;
        setToDepartment(null);
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean checkItems(Item item) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkItems — see lower::lir's module docs");
    }

    public List<ItemDTO> completeAmpAmppVmpVmppItemsForRequestingDepartment(String query) {
        DepartmentType typeFilter = getBill().getDepartmentType();
        return itemController.completeAmpAmppVmpVmppItemDtosForRequestingDepartment(query, toDepartment, typeFilter);
    }

    public String fillHeaderDataOfTransferRequest(String s, Bill b) {
        if (b != null) {
            String filledHeader;

            String fromDepartment = b.getFromDepartment().getName();
            String fromInstitution = b.getFromDepartment().getInstitution().getName();
            String toDepartment = b.getToDepartment().getName();
            String toInstitution = b.getToDepartment().getInstitution().getName();
            String billId = b.getDeptId();
            String user = b.getCreater().getWebUserPerson().getName();
            String billDate = (b != null ? CommonFunctions.getDateFormat(b.getCreatedAt(), sessionController.getApplicationPreference().getLongDateTimeFormat()) : "");
            String billStatus = b.getStatus() == null ? "" : b.getStatus().toString();

            filledHeader = s.replace("{{from_dept}}", fromDepartment)
                    .replace("{{from_ins}}", fromInstitution)
                    .replace("{{to_dept}}", toDepartment)
                    .replace("{{to_ins}}", toInstitution)
                    .replace("{{bill_id}}", billId)
                    .replace("{{user}}", user)
                    .replace("{{bill_date}}", billDate)
                    .replace("{{bill_status}}", billStatus);

            return filledHeader;
        } else {
            return s;
        }
    }

    private boolean errorCheck() {
        if (getToDepartment() == null) {
            JsfUtil.addErrorMessage("Select Department");
            return true;
        }
        if (Objects.equals(getToDepartment().getId(), getSessionController().getDepartment().getId())) {
            JsfUtil.addErrorMessage("U can't request same department");
            return true;
        }
        if (getCurrentBillItem().getItem() == null) {
            JsfUtil.addErrorMessage("Select Item");
            return true;
        }
        if (getCurrentBillItem().getQty() == 0) {
            JsfUtil.addErrorMessage("Set Ordering Qty");
            return true;
        }
        if (checkItems(getCurrentBillItem().getItem())) {
            JsfUtil.addErrorMessage("Item is Already Added");
            return true;
        }
        return false;
    }

    // TODO(body: retention_calls_stubbed_member:addItem)
    public void addAllItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addAllItem — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void addItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateFinancials)
    public void onEdit(BillItem tmp) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for onEdit — see lower::lir's module docs");
    }

    public void displayItemDetails(BillItem bi) {
        getPharmacyController().fillItemDetails(bi.getItem());
    }

    // TODO(body: retention_calls_stubbed_member:calculateAvailableQtyAtOrderingStore)
    public double getAvailableQtyAtOrderingStore(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getAvailableQtyAtOrderingStore — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private double calculateAvailableQtyAtOrderingStore(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateAvailableQtyAtOrderingStore — see lower::lir's module docs");
    }

    public boolean isAvailableQtyShortAtOrderingStore(BillItem bi) {
        return getAvailableQtyAtOrderingStore(bi) < bi.getQty();
    }

    // TODO(body: retention_calls_stubbed_member:calculateAvailableQtyAtRequestingDepartment)
    public double getAvailableQtyAtRequestingDepartment(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getAvailableQtyAtRequestingDepartment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private double calculateAvailableQtyAtRequestingDepartment(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateAvailableQtyAtRequestingDepartment — see lower::lir's module docs");
    }

    public double getTotalDrugAmountAtOrderingStore(BillItem bi) {
        if ((bi == null) || (bi.getBillItemFinanceDetails() == null)) {
            return 0.0;
        }
        BigDecimal rate = bi.getBillItemFinanceDetails().getLineGrossRate();
        if (rate == null) {
            return 0.0;
        }
        return getAvailableQtyAtOrderingStore(bi) * rate.doubleValue();
    }

    public void saveBill() {
        if (getBill().getId() == null) {

            getBill().setInstitution(getSessionController().getInstitution());
            getBill().setDepartment(getSessionController().getDepartment());

            getBill().setToInstitution(getBill().getToDepartment().getInstitution());

            getBillFacade().create(getBill());
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public synchronized void approveTransferRequestBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveTransferRequestBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public synchronized String rejectTransferRequestBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for rejectTransferRequestBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public synchronized Bill createNewApprovedTransferRequestBill(Bill preBillToCreateApprovedBill, List<BillItem> transferRequestPreBillItems, Bill newApprovedBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createNewApprovedTransferRequestBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public void request() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for request — see lower::lir's module docs");
    }

    public boolean errorsPresent() {
        if (getTransferRequestBillPre() == null) {
            JsfUtil.addErrorMessage("Please select a bill");
            return true;
        }
        if (getBillItems() == null) {
            JsfUtil.addErrorMessage("No Item Selected to Request");
            return true;
        }
        if (getBillItems().isEmpty()) {
            JsfUtil.addErrorMessage("No Item Selected to Request");
            return true;
        }
        if (getToDepartment() == null) {
            JsfUtil.addErrorMessage("Select Requested Department");
            return true;
        }
        return false;
    }

    // TODO(body: retention_unresolved_type_name)
    public synchronized void saveTransferRequestPreBillAndBillItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveTransferRequestPreBillAndBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:saveTransferRequestPreBillAndBillItems)
    public void saveTranserRequestPreBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveTranserRequestPreBill — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:calculateBillTotalsFromItemsForTransferRequests)
    public String navigateToEditRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToEditRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public synchronized String navigateToApproveRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToApproveRequest — see lower::lir's module docs");
    }

    public String navigateToEditRequestById() {
        if (billId == null) {
            JsfUtil.addErrorMessage("No Bill Selected");
            return "";
        }
        transferRequestBillPre = billFacade.find(billId);
        return navigateToEditRequest();
    }

    public synchronized String navigateToApproveRequestById() {
        if (billId == null) {
            JsfUtil.addErrorMessage("No Bill Selected");
            return "";
        }
        transferRequestBillPre = billFacade.find(billId);
        return navigateToApproveRequest();
    }

    public String navigateToViewApprovedRequestById() {
        if (billId == null) {
            JsfUtil.addErrorMessage("No Bill Selected");
            return "";
        }
        bill = billFacade.find(billId);
        if (bill == null) {
            JsfUtil.addErrorMessage("Selected bill is no longer available");
            return "";
        }
        printPreview = true;
        return "/pharmacy/pharmacy_transfer_request_approval?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:saveTransferRequestPreBillAndBillItems)
    public void finalizeTranserRequestPreBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for finalizeTranserRequestPreBill — see lower::lir's module docs");
    }

    public String processTransferRequest() {
        if (toDepartment == null) {
            JsfUtil.addErrorMessage("Please Select a Department");
            return "";
        }
        if (Objects.equals(toDepartment, sessionController.getLoggedUser().getDepartment())) {
            JsfUtil.addErrorMessage("Cannot Make a Request with the Same Department");
            return "";
        }
        getTransferRequestBillPre().setFromInstitution(sessionController.getInstitution());
        getTransferRequestBillPre().setFromDepartment(sessionController.getDepartment());
        getTransferRequestBillPre().setToDepartment(toDepartment);
        getTransferRequestBillPre().setToInstitution(toDepartment.getInstitution());

        return "/pharmacy/pharmacy_transfer_request";
    }

    // TODO(body: retention_unresolved_type_name)
    public void remove(BillItem billItem) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for remove — see lower::lir's module docs");
    }

    private boolean isTransferRequestLockedForEditing() {
        if ((transferRequestBillPre == null) || (transferRequestBillPre.getId() == null)) {
            return false;
        }
        Bill freshPreBill = billFacade.findWithoutCache(transferRequestBillPre.getId());
        if (freshPreBill == null) {
            JsfUtil.addErrorMessage("This transfer request is no longer available");
            return true;
        }
        if (freshPreBill.isCancelled()) {
            JsfUtil.addErrorMessage("This transfer request has been rejected and can no longer be edited");
            return true;
        }
        if (freshPreBill.getReferenceBill() != null) {
            JsfUtil.addErrorMessage("This transfer request is already approved and can no longer be edited");
            return true;
        }
        if (freshPreBill.getCheckedBy() != null) {
            JsfUtil.addErrorMessage("This transfer request is already finalized and can no longer be edited");
            return true;
        }
        return false;
    }

    // TODO(body: retention_unresolved_type_name)
    private List<BillItem> fetchBillItems(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchBillItems — see lower::lir's module docs");
    }

    public Institution getDealor() {
        return dealor;
    }

    public void setDealor(Institution dealor) {
        this.dealor = dealor;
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

    public Bill getBill() {
        if (bill == null) {
            bill = new BilledBill();
            bill.setBillType(BillType.PharmacyTransferRequest);
        }
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public Long getBillId() {
        return billId;
    }

    public void setBillId(Long billId) {
        this.billId = billId;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public PharmaceuticalBillItemFacade getPharmaceuticalBillItemFacade() {
        return pharmaceuticalBillItemFacade;
    }

    public void setPharmaceuticalBillItemFacade(PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade) {
        this.pharmaceuticalBillItemFacade = pharmaceuticalBillItemFacade;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public ItemsDistributorsFacade getItemsDistributorsFacade() {
        return itemsDistributorsFacade;
    }

    public void setItemsDistributorsFacade(ItemsDistributorsFacade itemsDistributorsFacade) {
        this.itemsDistributorsFacade = itemsDistributorsFacade;
    }

    public PharmacyCalculation getPharmacyBillBean() {
        return pharmacyBillBean;
    }

    public void setPharmacyBillBean(PharmacyCalculation pharmacyBillBean) {
        this.pharmacyBillBean = pharmacyBillBean;
    }

    public PharmacyController getPharmacyController() {
        return pharmacyController;
    }

    public void setPharmacyController(PharmacyController pharmacyController) {
        this.pharmacyController = pharmacyController;
    }

    public BillItem getCurrentBillItem() {
        if (currentBillItem == null) {
            currentBillItem = new BillItem();
            PharmaceuticalBillItem ph = new PharmaceuticalBillItem();
            ph.setBillItem(currentBillItem);
            currentBillItem.setPharmaceuticalBillItem(ph);
            BillItemFinanceDetails fd = new BillItemFinanceDetails(currentBillItem);
            currentBillItem.setBillItemFinanceDetails(fd);
        }
        return currentBillItem;
    }

    public void setCurrentBillItem(BillItem currentBillItem) {
        this.currentBillItem = currentBillItem;
        if (currentBillItem != null && currentBillItem.getItem() != null) {
            getPharmacyController().setPharmacyItem(currentBillItem.getItem());
        }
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

    public String getRejectionReason() {
        return rejectionReason;
    }

    public void setRejectionReason(String rejectionReason) {
        this.rejectionReason = rejectionReason;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public Bill getTransferRequestBillPre() {
        if (transferRequestBillPre == null) {
            transferRequestBillPre = new BilledBill();
            transferRequestBillPre.setBillType(BillType.PharmacyTransferRequest);
        }
        return transferRequestBillPre;
    }

    public void setTransferRequestBillPre(Bill transferRequestBillPre) {
        this.transferRequestBillPre = transferRequestBillPre;
    }

    public Department getToDepartment() {
        return toDepartment;
    }

    public void setToDepartment(Department toDepartment) {
        this.toDepartment = toDepartment;
    }

    // TODO(body: retention_unresolved_type_name)
    public void handleToDepartmentChange() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for handleToDepartmentChange — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void updateFinancials(BillItemFinanceDetails fd) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateFinancials — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void populateRatesOnItemSelect() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateRatesOnItemSelect — see lower::lir's module docs");
    }

    private BigDecimal determineTransferRateFromRates(ItemRatesDTO rates) {
        boolean byPurchase = configOptionApplicationController.getBooleanValueByKey("Pharmacy Transfer is by Purchase Rate", false);
        boolean byCost = configOptionApplicationController.getBooleanValueByKey("Pharmacy Transfer is by Cost Rate", false);
        if (byPurchase) {
            return BigDecimal.valueOf(rates.getPurchaseRate());
        } else {
            if (byCost) {
                return BigDecimal.valueOf(rates.getCostRate());
            } else {
                return BigDecimal.valueOf(rates.getRetailRate());
            }
        }
    }

    // TODO(body: body_reaches_dropped_member:recalculateTransferRequestBillTotals)
    public void onLineGrossRateChange(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for onLineGrossRateChange — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:updateFinancials)
    public void onCurrentQtyChange() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for onCurrentQtyChange — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:updateFinancials)
    public void onCurrentLineGrossRateChange() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for onCurrentLineGrossRateChange — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calculateBillTotalsFromItemsForTransferRequests)
    private void recalculateTransferRequestBillTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for recalculateTransferRequestBillTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateBillTotalsFromItemsForTransferRequests(Bill billForRequest, List<BillItem> requestBillItems) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateBillTotalsFromItemsForTransferRequests — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean validateItemDepartmentType(Item item) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for validateItemDepartmentType — see lower::lir's module docs");
    }

    public boolean isDepartmentTypeLocked() {
        return billItems != null && !billItems.isEmpty();
    }

    public void changeDepartmentType() {
        // Reset items if department type is changed manually
        if (billItems != null && !billItems.isEmpty()) {
            JsfUtil.addErrorMessage("Cannot change department type when items are already added");
            return;
        }

        // Clear existing items and reset
        billItems = new ArrayList<>();
    }

    private BigDecimal determineTransferRate(Item item) {
        boolean byPurchase = configOptionApplicationController.getBooleanValueByKey("Pharmacy Transfer is by Purchase Rate", false);
        boolean byCost = configOptionApplicationController.getBooleanValueByKey("Pharmacy Transfer is by Cost Rate", false);
        boolean byRetail = configOptionApplicationController.getBooleanValueByKey("Pharmacy Transfer is by Retail Rate", true);
        if (byPurchase) {
            return BigDecimal.valueOf(pharmacyBean.getLastPurchaseRate(item, sessionController.getDepartment()));
        } else {
            if (byCost) {
                return BigDecimal.valueOf(pharmacyBean.getLastCostRate(item, sessionController.getDepartment()));
            } else {
                return BigDecimal.valueOf(pharmacyBean.getLastRetailRate(item, sessionController.getDepartment()));
            }
        }
    }

    public List<Department> getRecentToDepartments() {
        if (recentToDepartments == null) {
            recentToDepartments = departmentFacade.findRecentToDepartments(BillTypeAtomic.PHARMACY_TRANSFER_REQUEST, sessionController.getDepartment(), RECENT_REQUEST_DAYS, 10);
        }
        return recentToDepartments;
    }

    public String selectFromRecentDepartment(Department d) {
        if (d == null) {
            return "";
        }
        setToDepartment(d);
        return processTransferRequest();
    }

    // TODO(body: retention_unresolved_type_name)
    public List<DepartmentType> getAvailableDepartmentTypesForTransfer() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getAvailableDepartmentTypesForTransfer — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<DepartmentType> getAvailableDepartmentTypesForToDepartment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getAvailableDepartmentTypesForToDepartment — see lower::lir's module docs");
    }

    private boolean isDepartmentTypeAllowedForToDepartment(DepartmentType departmentType) {
        if ((toDepartment == null) || (departmentType == null)) {
            return false;
        }
        String configKey = (("Allow " + departmentType.getLabel()) + " Items In Pharmacy Transactions for ") + toDepartment.getName();
        boolean defaultValue = (departmentType == DepartmentType.Pharmacy) || (departmentType == DepartmentType.Store);
        return configOptionApplicationController.getBooleanValueByKey(configKey, defaultValue);
    }

    // TODO(body: retention_unresolved_type_name)
    public List<String> getAvailableDepartmentTypesForDisplay() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getAvailableDepartmentTypesForDisplay — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<String> getLoggedDepartmentSupportedTypesForDisplay() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getLoggedDepartmentSupportedTypesForDisplay — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<String> getToDepartmentSupportedTypesForDisplay() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getToDepartmentSupportedTypesForDisplay — see lower::lir's module docs");
    }

    public ItemDTO getCurrentItemDto() {
        return currentItemDto;
    }

    public void setCurrentItemDto(ItemDTO currentItemDto) {
        this.currentItemDto = currentItemDto;
    }

    public ItemRatesDTO getCurrentItemRates() {
        return currentItemRates;
    }

    public void setCurrentItemRates(ItemRatesDTO currentItemRates) {
        this.currentItemRates = currentItemRates;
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
        PageMetadata requestMetadata = new PageMetadata();
        requestMetadata.setPagePath("pharmacy/pharmacy_transfer_request");
        requestMetadata.setPageName("Pharmacy Transfer Request");
        requestMetadata.setDescription("Create and manage pharmacy transfer requests between departments");
        requestMetadata.setControllerClass("TransferRequestController");
        requestMetadata.addConfigOption(new ConfigOptionInfo("Stock Request - Show Rate and Value", "Controls visibility of rate and value fields in transfer request forms", "Lines 169, 179, 251, 258, 292-294 (XHTML): Rate/value input fields and display", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Request Receipt is A4", "Uses A4 paper format for transfer request receipts", "Line 347 (XHTML): Receipt format selection", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Request Receipt is Custom 1", "Uses Custom Format 1 for transfer request receipts", "Line 351 (XHTML): Receipt format selection", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Request Receipt is Custom 2", "Uses Custom Format 2 for transfer request receipts", "Line 356 (XHTML): Receipt format selection", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Transfer Request - Prefix + Department Code + Institution Code + Year + Yearly Number", "Bill numbering format: Prefix-DeptCode-InstCode-Year-Number", "Lines 421, 531 (Controller): Bill number generation logic", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Transfer Request - Prefix + Institution Code + Year + Yearly Number", "Bill numbering format: Prefix-InstCode-Year-Number", "Lines 423, 533 (Controller): Bill number generation logic", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Transfer Request - Prefix + Institution Code + Department Code + Year + Yearly Number", "Bill numbering format: Prefix-InstCode-DeptCode-Year-Number", "Lines 430, 548 (Controller): Bill number generation logic", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for PHARMACY_TRANSFER_REQUEST", "Custom suffix to append to pharmacy transfer request bill numbers (used by BillNumberGenerator methods)", "Lines 436, 440, 443 (Controller): Bill number generation method calls", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer is by Purchase Rate", "Uses purchase rate for transfer pricing calculations", "Line 1328 (Controller): Transfer rate determination", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer is by Cost Rate", "Uses cost rate for transfer pricing calculations", "Line 1329 (Controller): Transfer rate determination", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer is by Retail Rate", "Uses retail rate for transfer pricing calculations", "Line 1330 (Controller): Transfer rate determination", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Allow Pharmacy Items In Pharmacy Transactions for [Department Name]", "Allows pharmacy items to be included in transfer requests for the specific department", "ItemController.getAvailableDepartmentTypesForPharmacyTransactions(): Department type filtering for item autocomplete", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Allow Lab Items In Pharmacy Transactions for [Department Name]", "Allows lab items to be included in transfer requests for the specific department", "ItemController.getAvailableDepartmentTypesForPharmacyTransactions(): Department type filtering for item autocomplete", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Allow Store Items In Pharmacy Transactions for [Department Name]", "Allows store items to be included in transfer requests for the specific department", "ItemController.getAvailableDepartmentTypesForPharmacyTransactions(): Department type filtering for item autocomplete", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Allow Etu Items In Pharmacy Transactions for [Department Name]", "Allows ETU (Emergency Treatment Unit) items to be included in transfer requests for the specific department", "ItemController.getAvailableDepartmentTypesForPharmacyTransactions(): Department type filtering for item autocomplete", OptionScope.APPLICATION));
        requestMetadata.addConfigOption(new ConfigOptionInfo("Allow Theatre Items In Pharmacy Transactions for [Department Name]", "Allows theatre/operating room items to be included in transfer requests for the specific department", "ItemController.getAvailableDepartmentTypesForPharmacyTransactions(): Department type filtering for item autocomplete", OptionScope.APPLICATION));
        requestMetadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to configuration interface", "Config button visibility"));
        requestMetadata.addPrivilege(new PrivilegeInfo("StockRequestViewRates", "View rate and value information in stock requests", "Lines 169, 179, 251, 258, 292-294 (XHTML): Rate and value fields visibility"));
        requestMetadata.addPrivilege(new PrivilegeInfo("ChangeReceiptPrintingPaperTypes", "Access to receipt printing configuration settings", "Line 319 (XHTML): Settings button visibility"));
        pageMetadataRegistry.registerPage(requestMetadata);
        PageMetadata approvalMetadata = new PageMetadata();
        approvalMetadata.setPagePath("pharmacy/pharmacy_transfer_request_approval");
        approvalMetadata.setPageName("Pharmacy Transfer Request Approval");
        approvalMetadata.setDescription("Approve transfer requests from other departments");
        approvalMetadata.setControllerClass("TransferRequestController");
        approvalMetadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Request Receipt is A4", "Uses A4 paper format for transfer request receipts", "Line 174 (XHTML): Receipt format selection", OptionScope.APPLICATION));
        approvalMetadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Request Receipt is Custom 1", "Uses Custom Format 1 for transfer request receipts", "Line 178 (XHTML): Receipt format selection", OptionScope.APPLICATION));
        approvalMetadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Request Receipt is Custom 2", "Uses Custom Format 2 for transfer request receipts", "Line 183 (XHTML): Receipt format selection", OptionScope.APPLICATION));
        approvalMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Transfer Request - Prefix + Department Code + Institution Code + Year + Yearly Number", "Bill numbering format: Prefix-DeptCode-InstCode-Year-Number (inherited from original request)", "Lines 328-329 (Controller): Bill number inherited from pre-bill created with this strategy", OptionScope.APPLICATION));
        approvalMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Transfer Request - Prefix + Institution Code + Year + Yearly Number", "Bill numbering format: Prefix-InstCode-Year-Number (inherited from original request)", "Lines 328-329 (Controller): Bill number inherited from pre-bill created with this strategy", OptionScope.APPLICATION));
        approvalMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Transfer Request - Prefix + Institution Code + Department Code + Year + Yearly Number", "Bill numbering format: Prefix-InstCode-DeptCode-Year-Number (inherited from original request)", "Lines 328-329 (Controller): Bill number inherited from pre-bill created with this strategy", OptionScope.APPLICATION));
        approvalMetadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer is by Purchase Rate", "Uses purchase rate for transfer pricing calculations when editing transfer rates", "Line 1335 (Controller): Transfer rate determination", OptionScope.APPLICATION));
        approvalMetadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer is by Cost Rate", "Uses cost rate for transfer pricing calculations when editing transfer rates", "Line 1336 (Controller): Transfer rate determination", OptionScope.APPLICATION));
        approvalMetadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer is by Retail Rate", "Uses retail rate for transfer pricing calculations when editing transfer rates", "Line 1337 (Controller): Transfer rate determination", OptionScope.APPLICATION));
        approvalMetadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to configuration interface", "Config button visibility"));
        approvalMetadata.addPrivilege(new PrivilegeInfo("ChangeReceiptPrintingPaperTypes", "Access to receipt printing configuration settings", "Line 150 (XHTML): Settings button visibility"));
        pageMetadataRegistry.registerPage(approvalMetadata);
        PageMetadata finalizeListMetadata = new PageMetadata();
        finalizeListMetadata.setPagePath("pharmacy/pharmacy_transfer_request_list_to_finalize");
        finalizeListMetadata.setPageName("Pharmacy Transfer Requests to Finalize");
        finalizeListMetadata.setDescription("List of saved transfer requests that need to be finalized");
        finalizeListMetadata.setControllerClass("SearchController");
        finalizeListMetadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to configuration interface", "Config button visibility"));
        pageMetadataRegistry.registerPage(finalizeListMetadata);
        PageMetadata approveListMetadata = new PageMetadata();
        approveListMetadata.setPagePath("pharmacy/pharmacy_transfer_request_list_to_approve");
        approveListMetadata.setPageName("Pharmacy Transfer Requests to Approve");
        approveListMetadata.setDescription("List of finalized transfer requests awaiting approval");
        approveListMetadata.setControllerClass("SearchController");
        approveListMetadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to configuration interface", "Config button visibility"));
        pageMetadataRegistry.registerPage(approveListMetadata);
        PageMetadata requestListMetadata = new PageMetadata();
        requestListMetadata.setPagePath("pharmacy/pharmacy_transfer_request_list");
        requestListMetadata.setPageName("Pharmacy Transfer Request List");
        requestListMetadata.setDescription("List of approved transfer requests ready for issue");
        requestListMetadata.setControllerClass("SearchController");
        requestListMetadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to configuration interface", "Config button visibility"));
        pageMetadataRegistry.registerPage(requestListMetadata);
    }

    private boolean isAuthorized(String action, String requiredPrivilege) {
        if (webUserController == null || sessionController == null) {
            LOGGER.log(Level.SEVERE, "Authorization failed - missing controllers: action={0}, userId=null, billId={1}",
                    new Object[]{action, bill != null ? bill.getId() : "null"});
            return false;
        }

        if (!webUserController.hasPrivilege(requiredPrivilege)) {
            // Audit denied access attempt
            Long userId = sessionController.getLoggedUser() != null ? sessionController.getLoggedUser().getId() : null;
            Long billId = bill != null ? bill.getId() : null;

            LOGGER.log(Level.WARNING, "SECURITY: Unauthorized Pharmacy Transfer Request access attempt - action={0}, userId={1}, billId={2}, requiredPrivilege={3}",
                    new Object[]{action, userId, billId, requiredPrivilege});

            JsfUtil.addErrorMessage("You don't have permission to " + action.toLowerCase() + " transfer requests.");
            return false;
        }

        return true;
    }
}
