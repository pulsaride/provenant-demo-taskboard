package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.NotificationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.MessageType;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.core.entity.AppEmail;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.EmailManagerEjb;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ui_component_library_type_not_emitted: searchBills: LazyDataModel<Bill>)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PurchaseOrderController implements Serializable {

    private static final Logger LOGGER = Logger.getLogger(PurchaseOrderController.class.getName());

    @Inject
    private SessionController sessionController;

    @Inject
    private WebUserController webUserController;

    @Autowired
    @Lazy
    private BillFacade billFacade;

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
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private EmailFacade emailFacade;

    @Autowired
    @Lazy
    private EmailManagerEjb emailManagerEjb;

    private Bill requestedBill;

    private Long requestedBillId;

    private Bill aprovedBill;

    private Date fromDate;

    Date toDate;

    private boolean printPreview;

    private String txtSearch;

    private List<PharmaceuticalBillItem> filteredValue;

    private List<BillItem> billItems;

    private List<BillItem> selectedItems;

    private List<Bill> billsToApprove;

    private List<Bill> bills;

    private SearchKeyword searchKeyword;

    private PaymentMethodData paymentMethodData;

    private double totalBillItemsCount;

    @Inject
    NotificationController notificationController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    ConfigOptionController configOptionController;

    private String emailRecipient;

    private int maxResult = 50;

    @Inject
    private PharmacyController pharmacyController;
    // TODO(methods_dropped_legacy_signature: getSearchBills, setSearchBills)

    public synchronized String removeSelected() {
        if (selectedItems == null || selectedItems.isEmpty()) {
            JsfUtil.addErrorMessage("No items selected to remove");
            return "";
        }

        getBillItems().removeAll(selectedItems);
        calTotal();
        selectedItems = null;
        return "";
    }

    public void displayItemDetails(BillItem bi) {
        getPharmacyController().fillItemDetails(bi.getItem());
    }

    public synchronized String removeItem(BillItem billItem) {
        if (billItem == null || !getBillItems().contains(billItem)) {
            JsfUtil.addErrorMessage("Item not found or already removed");
            return "";
        }
        getBillItems().remove(billItem);
        calTotal();
        return "";
    }

    public void clearList() {
        filteredValue = null;
        billsToApprove = null;
        printPreview = true;
        billItems = null;
        aprovedBill = null;
        requestedBill = null;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public synchronized String navigateToPurchaseOrderApproval() {
        Bill temRequestedBill = requestedBill;

        // Check if the requested bill is already approved
        if (temRequestedBill != null && temRequestedBill.getReferenceBill() != null) {
            JsfUtil.addErrorMessage("This purchase order is already approved");
            return "";
        }

        clearList();
        requestedBill = temRequestedBill;
        getAprovedBill().setPaymentMethod(getRequestedBill().getPaymentMethod());
        getAprovedBill().setToInstitution(getRequestedBill().getToInstitution());
        getAprovedBill().setCreditDuration(getRequestedBill().getCreditDuration());
        generateBillComponent();
        printPreview = false;
        return "/pharmacy/pharmacy_purhcase_order_approving?faces-redirect=true";
    }

    private boolean isAuthorized(String action, String requiredPrivilege) {
        if (webUserController == null || sessionController == null) {
            LOGGER.log(Level.SEVERE, "Authorization failed - missing controllers: action={0}, userId=null, billId={1}",
                    new Object[]{action, requestedBill != null ? requestedBill.getId() : "null"});
            return false;
        }

        if (!webUserController.hasPrivilege(requiredPrivilege)) {
            Long userId = sessionController.getLoggedUser() != null ? sessionController.getLoggedUser().getId() : null;
            Long billId = requestedBill != null ? requestedBill.getId() : null;

            LOGGER.log(Level.WARNING, "SECURITY: Unauthorized Purchase Order access attempt - action={0}, userId={1}, billId={2}, requiredPrivilege={3}",
                    new Object[]{action, userId, billId, requiredPrivilege});

            JsfUtil.addErrorMessage("You don't have permission to " + action.toLowerCase() + " purchase orders.");
            return false;
        }

        return true;
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public synchronized String approve() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approve — see lower::lir's module docs");
    }

    public String viewRequestedList() {
        clearList();
        return "/pharmacy_purhcase_order_list_to_approve?faces-redirect=true";
    }

    public void onEdit(BillItem bi) {
        // Validate integer-only quantity if configuration is enabled
        if (configOptionController.getBooleanValueByKey("Pharmacy Purchase - Quantity Must Be Integer", true)) {
            BigDecimal qty = bi.getBillItemFinanceDetails().getQuantity();
            BigDecimal freeQty = bi.getBillItemFinanceDetails().getFreeQuantity();

            // Check quantity for decimal values
            if (qty != null && qty.remainder(BigDecimal.ONE).compareTo(BigDecimal.ZERO) != 0) {
                bi.getBillItemFinanceDetails().setQuantity(BigDecimal.ZERO);
                calculateLineValues(bi);
                calculateBillTotals();
                JsfUtil.addErrorMessage("Please enter only whole numbers (integers) for quantity. Decimal values are not allowed.");
                return;
            }

            // Check free quantity for decimal values
            if (freeQty != null && freeQty.remainder(BigDecimal.ONE).compareTo(BigDecimal.ZERO) != 0) {
                bi.getBillItemFinanceDetails().setFreeQuantity(BigDecimal.ZERO);
                calculateLineValues(bi);
                calculateBillTotals();
                JsfUtil.addErrorMessage("Please enter only whole numbers (integers) for free quantity. Decimal values are not allowed.");
                return;
            }
        }

        // During approving, only recalculate if BillItemFinanceDetails is missing or incomplete
        // This prevents unnecessary recalculations when data is already correct from request phase
        if (bi.getBillItemFinanceDetails() == null
                || bi.getBillItemFinanceDetails().getLineNetTotal() == null
                || bi.getBillItemFinanceDetails().getQuantity() == null
                || bi.getBillItemFinanceDetails().getLineGrossRate() == null) {
            calculateLineValues(bi);
        } else {
            // Just ensure the values are synchronized for user changes
            updateCalculatedValues(bi);
        }
        calculateBillTotals();
    }

    private void updateCalculatedValues(BillItem lineBillItem) {
        // Quick update without full recalculation - just synchronize user input
        BigDecimal bdQty = lineBillItem.getBillItemFinanceDetails().getQuantity();
        BigDecimal bdFreeQty = lineBillItem.getBillItemFinanceDetails().getFreeQuantity();
        BigDecimal bdPurchaseRate = lineBillItem.getBillItemFinanceDetails().getLineGrossRate();

        if (bdQty == null) {
            bdQty = BigDecimal.ZERO;
        }
        if (bdFreeQty == null) {
            bdFreeQty = BigDecimal.ZERO;
        }
        if (bdPurchaseRate == null) {
            bdPurchaseRate = BigDecimal.ZERO;
        }

        // Recalculate only the essential values that depend on user input
        BigDecimal bdGrossValue = bdPurchaseRate.multiply(bdQty);
        BigDecimal bdNetValue = bdGrossValue;

        lineBillItem.getBillItemFinanceDetails().setLineNetTotal(bdNetValue);
        lineBillItem.getBillItemFinanceDetails().setLineGrossTotal(bdGrossValue);
        lineBillItem.setNetValue(bdNetValue.doubleValue());

        // Update PharmaceuticalBillItem values
        double quantity = bdQty.doubleValue();
        double freeQuantity = bdFreeQty.doubleValue();

        if (lineBillItem.getItem() instanceof Ampp) {
            BigDecimal unitsPerPackDecimal = lineBillItem.getBillItemFinanceDetails().getUnitsPerPack();
            double unitsPerPack = (unitsPerPackDecimal == null || unitsPerPackDecimal.doubleValue() == 0) ? 1.0 : unitsPerPackDecimal.doubleValue();

            lineBillItem.getPharmaceuticalBillItem().setQty(quantity * unitsPerPack);
            lineBillItem.getPharmaceuticalBillItem().setFreeQty(freeQuantity * unitsPerPack);
            lineBillItem.getPharmaceuticalBillItem().setPurchaseRate(bdPurchaseRate.doubleValue() / unitsPerPack);
            lineBillItem.getPharmaceuticalBillItem().setPurchaseRatePack(bdPurchaseRate.doubleValue());
        } else {
            lineBillItem.getPharmaceuticalBillItem().setQty(quantity);
            lineBillItem.getPharmaceuticalBillItem().setFreeQty(freeQuantity);
            lineBillItem.getPharmaceuticalBillItem().setPurchaseRate(bdPurchaseRate.doubleValue());
            lineBillItem.getPharmaceuticalBillItem().setPurchaseRatePack(bdPurchaseRate.doubleValue());
        }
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
        if (bdUnitsPerPack == null || bdUnitsPerPack.doubleValue() == 0) {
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

        // Set audit fields for PharmaceuticalBillItem (set if null, regardless of ID)
        if (lineBillItem.getPharmaceuticalBillItem().getCreatedAt() == null) {
            lineBillItem.getPharmaceuticalBillItem().setCreatedAt(new Date());
        }
        if (lineBillItem.getPharmaceuticalBillItem().getCreater() == null) {
            lineBillItem.getPharmaceuticalBillItem().setCreater(sessionController.getLoggedUser());
        }

        // Set audit fields for BillItem
        if (lineBillItem.getId() == null) {
            lineBillItem.setCreatedAt(new Date());
            lineBillItem.setCreater(sessionController.getLoggedUser());
        }

        // Update pharmaceuticalBillItem quantities and rates
        double quantity = bdQty.doubleValue();
        double freeQuantity = bdFreeQty.doubleValue();
        double unitsPerPack = bdUnitsPerPack.doubleValue();

        if (lineBillItem.getItem() instanceof Ampp) {
            // For AMPP items, billItemFinanceDetails stores packs, convert to units
            lineBillItem.getPharmaceuticalBillItem().setQty(quantity * unitsPerPack);
            lineBillItem.getPharmaceuticalBillItem().setFreeQty(freeQuantity * unitsPerPack);

            lineBillItem.getPharmaceuticalBillItem().setPurchaseRate(bdPurchaseRate.doubleValue() / unitsPerPack);
            lineBillItem.getPharmaceuticalBillItem().setPurchaseRatePack(bdPurchaseRate.doubleValue());
            lineBillItem.getPharmaceuticalBillItem().setPurchaseValue(bdPurchaseValue.doubleValue());
        } else {
            // For AMP items, billItemFinanceDetails and pharmaceuticalBillItem use same units
            lineBillItem.getPharmaceuticalBillItem().setQty(quantity);
            lineBillItem.getPharmaceuticalBillItem().setFreeQty(freeQuantity);

            lineBillItem.getPharmaceuticalBillItem().setPurchaseRate(bdPurchaseRate.doubleValue());
            lineBillItem.getPharmaceuticalBillItem().setPurchaseRatePack(bdPurchaseRate.doubleValue()); // For AMP, rate per pack = rate per unit
            lineBillItem.getPharmaceuticalBillItem().setPurchaseValue(bdPurchaseValue.doubleValue());
        }

        // Set netValue for legacy compatibility
        lineBillItem.setNetValue(bdNetValue.doubleValue());
    }

    public void onFocus(BillItem ph) {
        getPharmacyController().setPharmacyItem(ph.getItem());
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public Bill getRequestedBill() {
        if (requestedBill == null) {
            requestedBill = new BilledBill();
        }
        return requestedBill;
    }

    public void saveBill() {
        getAprovedBill().setCreditDuration(getAprovedBill().getCreditDuration());
//        getAprovedBill().setPaymentMethod(getRequestedBill().getPaymentMethod());
        getAprovedBill().setFromDepartment(getRequestedBill().getDepartment());
        getAprovedBill().setFromInstitution(getRequestedBill().getInstitution());
        getAprovedBill().setReferenceBill(getRequestedBill());
        getAprovedBill().setBackwardReferenceBill(getRequestedBill());

        getAprovedBill().setDepartment(getSessionController().getLoggedUser().getDepartment());
        getAprovedBill().setInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());

        getAprovedBill().setCreater(getSessionController().getLoggedUser());
        getAprovedBill().setCreatedAt(Calendar.getInstance().getTime());

        getAprovedBill().setBillTypeAtomic(BillTypeAtomic.PHARMACY_ORDER_APPROVAL);

        try {
            if (getAprovedBill().getId() == null) {
                getBillFacade().create(getAprovedBill());
            } else {
                getBillFacade().edit(getAprovedBill());
            }
        } catch (Exception e) {
        }
    }

    public void saveBillComponent() {
        for (BillItem i : getBillItems()) {
            i.setBill(getAprovedBill());
            i.setCreatedAt(Calendar.getInstance().getTime());
            i.setCreater(getSessionController().getLoggedUser());
            i.setNetValue(i.getPharmaceuticalBillItem().getQty() * i.getPharmaceuticalBillItem().getPurchaseRate());

            double qty;
            qty = i.getPharmaceuticalBillItem().getQty() + i.getPharmaceuticalBillItem().getFreeQty();

            i.getPharmaceuticalBillItem().setRemainingQty(i.getPharmaceuticalBillItem().getQty());
            i.getPharmaceuticalBillItem().setRemainingFreeQty(i.getPharmaceuticalBillItem().getFreeQty());

            if (qty <= 0.0) {
                i.setRetired(true);
                i.setRetirer(sessionController.getLoggedUser());
                i.setRetiredAt(new Date());
                i.setRetireComments("Retired at Approving PO");
            }
            if (i.getId() == null) {
                getBillItemFacade().create(i);
            } else {
                getBillItemFacade().edit(i);
            }

            getAprovedBill().getBillItems().add(i);
        }

        getBillFacade().edit(getAprovedBill());
    }

    public void generateBillComponent() {
        // Clear any previously generated items to prevent duplicates from repeated calls
        billItems = null;

        for (PharmaceuticalBillItem i : pharmaceuticalBillItemFacade.getPharmaceuticalBillItems(getRequestedBill())) {
            BillItem bi = new BillItem();
            bi.copy(i.getBillItem());

            PharmaceuticalBillItem ph = new PharmaceuticalBillItem();
            ph.setBillItem(bi);

            // Set audit fields for the new PharmaceuticalBillItem
            ph.setCreatedAt(new Date());
            ph.setCreater(sessionController.getLoggedUser());

            ph.setFreeQty(i.getFreeQty());
            ph.setQty(i.getQty());
            ph.setPurchaseRate(i.getPurchaseRate());
            ph.setPurchaseRatePack(i.getPurchaseRatePack());
            ph.setRetailRate(i.getRetailRate());
            ph.setPurchaseValue(i.getPurchaseValue());
            bi.setPharmaceuticalBillItem(ph);

            // Create a new BillItemFinanceDetails instance and copy values from the original request
            if (i.getBillItem().getBillItemFinanceDetails() != null) {
                BillItemFinanceDetails originalBifd = i.getBillItem().getBillItemFinanceDetails();
                BillItemFinanceDetails newBifd = bi.getBillItemFinanceDetails();

                // Copy all values from original to new instance
                newBifd.setUnitsPerPack(originalBifd.getUnitsPerPack());
                newBifd.setLineGrossRate(originalBifd.getLineGrossRate());
                newBifd.setBillGrossRate(originalBifd.getBillGrossRate());
                newBifd.setGrossRate(originalBifd.getGrossRate());
                newBifd.setLineNetRate(originalBifd.getLineNetRate());
                newBifd.setBillNetRate(originalBifd.getBillNetRate());
                newBifd.setNetRate(originalBifd.getNetRate());
                newBifd.setLineDiscountRate(originalBifd.getLineDiscountRate());
                newBifd.setBillDiscountRate(originalBifd.getBillDiscountRate());
                newBifd.setTotalDiscountRate(originalBifd.getTotalDiscountRate());
                newBifd.setLineExpenseRate(originalBifd.getLineExpenseRate());
                newBifd.setBillExpenseRate(originalBifd.getBillExpenseRate());
                newBifd.setTotalExpenseRate(originalBifd.getTotalExpenseRate());
                newBifd.setBillTaxRate(originalBifd.getBillTaxRate());
                newBifd.setLineTaxRate(originalBifd.getLineTaxRate());
                newBifd.setTotalTaxRate(originalBifd.getTotalTaxRate());
                newBifd.setBillCostRate(originalBifd.getBillCostRate());
                newBifd.setLineCostRate(originalBifd.getLineCostRate());
                newBifd.setTotalCostRate(originalBifd.getTotalCostRate());
                newBifd.setLineGrossTotal(originalBifd.getLineGrossTotal());
                newBifd.setBillGrossTotal(originalBifd.getBillGrossTotal());
                newBifd.setGrossTotal(originalBifd.getGrossTotal());
                newBifd.setLineNetTotal(originalBifd.getLineNetTotal());
                newBifd.setBillNetTotal(originalBifd.getBillNetTotal());
                newBifd.setNetTotal(originalBifd.getNetTotal());
                newBifd.setQuantity(originalBifd.getQuantity());
                newBifd.setFreeQuantity(originalBifd.getFreeQuantity());
                newBifd.setQuantityByUnits(originalBifd.getQuantityByUnits());
                newBifd.setLineCost(originalBifd.getLineCost());
                newBifd.setLineCostRate(originalBifd.getLineCostRate());
                newBifd.setValueAtCostRate(originalBifd.getValueAtCostRate());
                newBifd.setValueAtPurchaseRate(originalBifd.getValueAtPurchaseRate());
                newBifd.setValueAtRetailRate(originalBifd.getValueAtRetailRate());
                newBifd.setRetailSaleRate(originalBifd.getRetailSaleRate());
                newBifd.setWholesaleRate(originalBifd.getWholesaleRate());

                // Set the new instance (this will automatically set the bidirectional relationship)
                bi.setBillItemFinanceDetails(newBifd);
            }

            // Set the netValue from BillItemFinanceDetails for display compatibility
            if (bi.getBillItemFinanceDetails() != null && bi.getBillItemFinanceDetails().getLineNetTotal() != null) {
                bi.setNetValue(bi.getBillItemFinanceDetails().getLineNetTotal().doubleValue());
            } else {
                // Fallback to legacy calculation if BillItemFinanceDetails is missing
                bi.setNetValue(ph.getQty() * ph.getPurchaseRate());
            }

            getBillItems().add(bi);
        }

        calculateBillTotals();
    }

    public void setRequestedBill(Bill requestedBill) {
        this.requestedBill = requestedBill;
    }

    public Long getRequestedBillId() {
        return requestedBillId;
    }

    public void setRequestedBillId(Long requestedBillId) {
        this.requestedBillId = requestedBillId;
        if (requestedBillId != null) {
            this.requestedBill = billFacade.find(requestedBillId);
        }
    }

    public Bill getAprovedBill() {
        if (aprovedBill == null) {
            aprovedBill = new BilledBill();
            aprovedBill.setBillType(BillType.PharmacyOrderApprove);
            aprovedBill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_ORDER_APPROVAL);
            if (getRequestedBill() != null) {
                aprovedBill.setConsignment(getRequestedBill().isConsignment());
                aprovedBill.setDepartmentType(getRequestedBill().getDepartmentType());
            }
        }
        return aprovedBill;
    }

    public void setAprovedBill(Bill aprovedBill) {
        this.aprovedBill = aprovedBill;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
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

    public void calculateBillTotals() {
        BigDecimal billNetTotal = BigDecimal.ZERO;
        BigDecimal billGrossTotal = BigDecimal.ZERO;
        BigDecimal totalPurchaseValueFree = BigDecimal.ZERO;
        BigDecimal totalPurchaseValueNonFree = BigDecimal.ZERO;
        BigDecimal totalRetailSaleValueFree = BigDecimal.ZERO;
        BigDecimal totalRetailSaleValueNonFree = BigDecimal.ZERO;
        int serialNo = 0;

        for (BillItem handlingBillItem : getBillItems()) {
            if (handlingBillItem == null || handlingBillItem.isRetired()) {
                continue;
            }

            // Set serial number
            handlingBillItem.setSearialNo(serialNo++);

            // Collect totals from BillItemFinanceDetails
            if (handlingBillItem.getBillItemFinanceDetails() != null) {
                BigDecimal lineNetTotal = handlingBillItem.getBillItemFinanceDetails().getLineNetTotal();
                BigDecimal lineGrossTotal = handlingBillItem.getBillItemFinanceDetails().getLineGrossTotal();
                BigDecimal purchaseValue = handlingBillItem.getBillItemFinanceDetails().getValueAtPurchaseRate();
                BigDecimal retailValue = handlingBillItem.getBillItemFinanceDetails().getValueAtRetailRate();

                if (lineNetTotal != null) {
                    billNetTotal = billNetTotal.add(lineNetTotal);
                }
                if (lineGrossTotal != null) {
                    billGrossTotal = billGrossTotal.add(lineGrossTotal);
                }
                if (purchaseValue != null) {
                    totalPurchaseValueNonFree = totalPurchaseValueNonFree.add(purchaseValue);
                }
                if (retailValue != null) {
                    totalRetailSaleValueNonFree = totalRetailSaleValueNonFree.add(retailValue);
                }
            }

            // Set the netValue for display compatibility
            if (handlingBillItem.getBillItemFinanceDetails() != null
                    && handlingBillItem.getBillItemFinanceDetails().getLineNetTotal() != null) {
                handlingBillItem.setNetValue(handlingBillItem.getBillItemFinanceDetails().getLineNetTotal().doubleValue());
            }
        }

        // Update bill totals
        getAprovedBill().setTotal(billGrossTotal.doubleValue());
        getAprovedBill().setNetTotal(billNetTotal.doubleValue());
    }

    public void calTotal() {
        calculateBillTotals();
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public List<PharmaceuticalBillItem> getFilteredValue() {
        return filteredValue;
    }

    public void setFilteredValue(List<PharmaceuticalBillItem> filteredValue) {
        this.filteredValue = filteredValue;
    }

    public List<Bill> getBillsToApprove() {
        return billsToApprove;
    }

    public void setBillsToApprove(List<Bill> billsToApprove) {
        this.billsToApprove = billsToApprove;
    }

    public PharmacyController getPharmacyController() {
        return pharmacyController;
    }

    public void setPharmacyController(PharmacyController pharmacyController) {
        this.pharmacyController = pharmacyController;
    }

    public boolean getPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    // TODO(body: body_reaches_dropped_member:searchBills)
    public void makeListNull() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for makeListNull — see lower::lir's module docs");
    }

    // getSearchBills() not reproduced: its real signature needs org.primefaces.model.LazyDataModel — no equivalent in the target stack.

    // setSearchBills() not reproduced: its real signature needs org.primefaces.model.LazyDataModel — no equivalent in the target stack.

    public String getTxtSearch() {
        return txtSearch;
    }

    public void setTxtSearch(String txtSearch) {
        this.txtSearch = txtSearch;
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

    public List<BillItem> getSelectedItems() {
        return selectedItems;
    }

    public void setSelectedItems(List<BillItem> selectedItems) {
        this.selectedItems = selectedItems;
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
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

    public int getMaxResult() {
        return maxResult;
    }

    public void setMaxResult(int maxResult) {
        this.maxResult = maxResult;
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

    public double getTotalBillItemsCount() {
        return totalBillItemsCount;
    }

    public void setTotalBillItemsCount(double totalBillItemsCount) {
        this.totalBillItemsCount = totalBillItemsCount;
    }

    public void prepareEmailDialog() {
        if (aprovedBill == null) {
            JsfUtil.addErrorMessage("No Bill");
            return;
        }
        if ((aprovedBill.getToInstitution() != null) && (aprovedBill.getToInstitution().getEmail() != null)) {
            emailRecipient = aprovedBill.getToInstitution().getEmail();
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
}
