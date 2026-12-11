package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import org.springframework.transaction.annotation.Transactional;

import com.divudi.bean.common.BillController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFinanceDetails;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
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

// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@SessionScope
public class TransferReceiveCancellationController implements Serializable {

    public TransferReceiveCancellationController() {
    }

    private static final long serialVersionUID = 1L;

    private static final Logger LOGGER = Logger.getLogger(TransferReceiveCancellationController.class.getName());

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

    @Inject
    private SessionController sessionController;

    @Inject
    private BillController billController;

    @Inject
    private PharmacyController pharmacyController;

    @Inject
    private WebUserController webUserController;

    private Bill originalReceiveBill;

    private Long originalReceiveBillId;

    private Bill cancellationBill;

    private List<BillItem> cancellationBillItems;

    private String cancellationReason;

    private boolean printPreview;

    public String navigateToCancellationPreviewById() {
        // Validation 1: Check if bill ID is provided
        if (originalReceiveBillId == null) {
            JsfUtil.addErrorMessage("No Bill Selected");
            return "";
        }

        // Load the original receive bill
        originalReceiveBill = billFacade.find(originalReceiveBillId);
        if (com.divudi.adapters.out.legacy.core.util.CancellationBillCheck.refuse(originalReceiveBill)) {
            return "";
        }

        // Validation 2: Check if bill exists
        if (originalReceiveBill == null) {
            JsfUtil.addErrorMessage("Bill not found");
            return "";
        }

        // Validation 3: Check if already cancelled
        if (!validateNotAlreadyCancelled()) {
            return "";
        }

        // Validation 4: Check if items have sufficient stock for reversal
        if (!validateSufficientStockForReversal()) {
            return "";
        }

        // Create cancellation bill preview
        createCancellationBillPreview();

        // Navigate to cancellation page
        return "/pharmacy/pharmacy_transfer_receive_cancel?faces-redirect=true";
    }

    private boolean validateNotAlreadyCancelled() {
        if (originalReceiveBill.isCancelled()) {
            JsfUtil.addErrorMessage("This bill has already been cancelled");
            return false;
        }
        if (originalReceiveBill.getCancelledBill() != null) {
            JsfUtil.addErrorMessage("A cancellation bill already exists for this transfer receive");
            return false;
        }
        return true;
    }

    private boolean validateSufficientStockForReversal() {
        if ((originalReceiveBill.getBillItems() == null) || originalReceiveBill.getBillItems().isEmpty()) {
            JsfUtil.addErrorMessage("No items found in the original bill");
            return false;
        }
        return true;
    }

    private void createCancellationBillPreview() {
        // Create new cancellation bill structure
        createCancellationBillStructure();

        // Create cancellation bill items
        createCancellationBillItems();

        // Calculate totals
        calculateCancellationTotals();
    }

    private void createCancellationBillStructure() {
        cancellationBill = new CancelledBill();
        cancellationBill.setBillType(BillType.PharmacyTransferReceive);
        cancellationBill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_RECEIVE_CANCELLED);
        cancellationBill.setBillClassType(BillClassType.CancelledBill);
        cancellationBill.setDepartment(originalReceiveBill.getDepartment());
        cancellationBill.setInstitution(originalReceiveBill.getInstitution());
        cancellationBill.setFromDepartment(originalReceiveBill.getFromDepartment());
        cancellationBill.setFromInstitution(originalReceiveBill.getFromInstitution());
        cancellationBill.setToDepartment(originalReceiveBill.getToDepartment());
        cancellationBill.setToInstitution(originalReceiveBill.getToInstitution());
        cancellationBill.setDepartmentType(originalReceiveBill.getDepartmentType());
        if (cancellationBill.getDepartmentType() == null) {
            cancellationBill.setDepartmentType(singleDepartmentTypeOfItems(originalReceiveBill.getBillItems()));
        }
        cancellationBill.setCreater(sessionController.getLoggedUser());
        cancellationBill.setCreatedAt(Calendar.getInstance().getTime());
        cancellationBill.setBilledBill(originalReceiveBill);
        if (originalReceiveBill.getBackwardReferenceBill() != null) {
            cancellationBill.setBackwardReferenceBill(originalReceiveBill.getBackwardReferenceBill());
        }
        cancellationBill.setCancelled(false);
        cancellationBill.setBillItems(new ArrayList<>());
    }

    private DepartmentType singleDepartmentTypeOfItems(List<BillItem> items) {
        if (items == null) {
            return null;
        }
        DepartmentType found = null;
        for (BillItem bi : items) {
            if (bi.isRetired() || bi.getItem() == null || bi.getItem().getDepartmentType() == null) {
                continue;
            }
            if (found == null) {
                found = bi.getItem().getDepartmentType();
            } else if (!found.equals(bi.getItem().getDepartmentType())) {
                return null;
            }
        }
        return found;
    }

    private void createCancellationBillItems() {
        cancellationBillItems = new ArrayList<>();

        if (originalReceiveBill.getBillItems() == null || originalReceiveBill.getBillItems().isEmpty()) {
            JsfUtil.addErrorMessage("No items found in the original bill");
            return;
        }

        for (BillItem originalItem : originalReceiveBill.getBillItems()) {
            if (originalItem.isRetired() || originalItem.getPharmaceuticalBillItem() == null) {
                continue;
            }

            // Create new bill item for cancellation
            BillItem cancellationItem = new BillItem();
            cancellationItem.setBill(cancellationBill);
            cancellationItem.setItem(originalItem.getItem());
            cancellationItem.setRetired(false);
            cancellationItem.setCreatedAt(new Date());
            cancellationItem.setCreater(sessionController.getLoggedUser());

            // Reverse quantity - original was positive, cancellation is negative
            double originalQty = originalItem.getQty();
            cancellationItem.setQty(-1 * Math.abs(originalQty)); // Make negative for cancellation

            // Create reversed pharmaceutical bill item
            createReversedPharmaceuticalBillItem(cancellationItem, originalItem);

            // Create reversed finance details (CRITICAL for Issue #15797)
            createReversedFinanceDetails(cancellationItem, originalItem);

            // Set revenue values - POSITIVE for cancellation (money comes back in)
            double rate = originalItem.getRate();
            cancellationItem.setRate(rate);
            cancellationItem.setNetRate(rate);
            // POSITIVE revenue for cancellation (money comes back in)
            cancellationItem.setNetValue(rate * Math.abs(originalQty)); // POSITIVE
            cancellationItem.setGrossValue(rate * Math.abs(originalQty)); // POSITIVE

            cancellationBillItems.add(cancellationItem);
        }

        cancellationBill.setBillItems(cancellationBillItems);
    }

    private void createReversedPharmaceuticalBillItem(BillItem cancellationItem, BillItem originalItem) {
        PharmaceuticalBillItem originalPhItem = originalItem.getPharmaceuticalBillItem();
        PharmaceuticalBillItem cancellationPhItem = new PharmaceuticalBillItem();

        cancellationPhItem.setBillItem(cancellationItem);
        cancellationPhItem.setItemBatch(originalPhItem.getItemBatch());

        // Reverse quantity - original was positive, cancellation is negative
        double originalQtyInUnits = originalPhItem.getQty();
        cancellationPhItem.setQty(-1 * Math.abs(originalQtyInUnits)); // Negative for stock reversal

        // Copy rate values
        ItemBatch batch = originalPhItem.getItemBatch();
        if (batch != null) {
            double unitsPerPack = (originalItem.getItem() != null) ? originalItem.getItem().getDblValue() : 1.0;
            cancellationPhItem.setPurchaseRatePack(batch.getPurcahseRate() * unitsPerPack);
            cancellationPhItem.setRetailRatePack(batch.getRetailsaleRate() * unitsPerPack);
            cancellationPhItem.setCostRatePack(batch.getCostRate() * unitsPerPack);

            // Negative values for cancellation (cost burden removed)
            cancellationPhItem.setPurchaseValue(-1 * batch.getPurcahseRate() * Math.abs(originalQtyInUnits));
            cancellationPhItem.setRetailValue(-1 * batch.getRetailsaleRate() * Math.abs(originalQtyInUnits));
            cancellationPhItem.setCostValue(-1 * batch.getCostRate() * Math.abs(originalQtyInUnits));
        }

        // Set stock references (for tracking which stock is affected by this cancellation)
        // These point to the same stock entities as the original receive for audit trail
        cancellationPhItem.setStock(originalPhItem.getStock());
        cancellationPhItem.setStaffStock(originalPhItem.getStaffStock());

        cancellationItem.setPharmaceuticalBillItem(cancellationPhItem);
    }

    private void createReversedFinanceDetails(BillItem cancellationItem, BillItem originalItem) {
        BillItemFinanceDetails originalBifd = originalItem.getBillItemFinanceDetails();
        BillItemFinanceDetails cancellationBifd = new BillItemFinanceDetails();

        // Get values from original
        ItemBatch batch = originalItem.getPharmaceuticalBillItem().getItemBatch();
        double unitsPerPack = (originalBifd != null && originalBifd.getUnitsPerPack() != null)
            ? originalBifd.getUnitsPerPack().doubleValue()
            : 1.0;

        // Set units per pack
        cancellationBifd.setUnitsPerPack(BigDecimal.valueOf(unitsPerPack));

        // Quantities - NEGATIVE for cancellation (stock goes out)
        double qtyInPacks = Math.abs(cancellationItem.getQty());
        double qtyInUnits = Math.abs(cancellationItem.getPharmaceuticalBillItem().getQty());

        cancellationBifd.setQuantity(BigDecimal.valueOf(-1 * qtyInPacks)); // NEGATIVE
        cancellationBifd.setTotalQuantity(BigDecimal.valueOf(-1 * qtyInPacks)); // NEGATIVE
        cancellationBifd.setQuantityByUnits(BigDecimal.valueOf(-1 * qtyInUnits)); // NEGATIVE

        // Rates - always positive (intrinsic properties)
        BigDecimal rate = BigDecimal.valueOf(originalItem.getRate());
        cancellationBifd.setLineGrossRate(rate);
        cancellationBifd.setLineNetRate(rate);
        cancellationBifd.setGrossRate(rate);

        // Gross totals - POSITIVE for cancellation (money comes back in)
        cancellationBifd.setLineGrossTotal(rate.multiply(BigDecimal.valueOf(qtyInPacks))); // POSITIVE
        cancellationBifd.setLineNetTotal(rate.multiply(BigDecimal.valueOf(qtyInPacks))); // POSITIVE
        cancellationBifd.setGrossTotal(rate.multiply(BigDecimal.valueOf(qtyInPacks))); // POSITIVE

        if (batch != null) {
            // Cost rates - always positive (intrinsic properties)
            BigDecimal costRate = BigDecimal.valueOf(batch.getCostRate());
            BigDecimal purchaseRate = BigDecimal.valueOf(batch.getPurcahseRate());
            BigDecimal retailRate = BigDecimal.valueOf(batch.getRetailsaleRate());

            cancellationBifd.setCostRate(costRate);
            cancellationBifd.setLineCostRate(costRate);
            cancellationBifd.setBillCostRate(BigDecimal.ZERO);
            cancellationBifd.setTotalCostRate(costRate);
            cancellationBifd.setPurchaseRate(purchaseRate);
            cancellationBifd.setRetailSaleRate(retailRate);

            // Cost values - NEGATIVE for cancellation (cost burden removed)
            BigDecimal qtyInUnitsBD = BigDecimal.valueOf(qtyInUnits);
            cancellationBifd.setLineCost(costRate.multiply(qtyInUnitsBD).negate()); // NEGATIVE
            cancellationBifd.setBillCost(BigDecimal.ZERO);
            cancellationBifd.setTotalCost(costRate.multiply(qtyInUnitsBD).negate()); // NEGATIVE

            // Inventory valuations - NEGATIVE for cancellation (stock goes out, values decrease)
            cancellationBifd.setValueAtCostRate(costRate.multiply(qtyInUnitsBD).negate()); // NEGATIVE
            cancellationBifd.setValueAtPurchaseRate(purchaseRate.multiply(qtyInUnitsBD).negate()); // NEGATIVE
            cancellationBifd.setValueAtRetailRate(retailRate.multiply(qtyInUnitsBD).negate()); // NEGATIVE
        }

        cancellationItem.setBillItemFinanceDetails(cancellationBifd);
    }

    private void calculateCancellationTotals() {
        double netTotal = 0.0;

        if (cancellationBillItems != null) {
            for (BillItem item : cancellationBillItems) {
                netTotal += item.getNetValue(); // This will be POSITIVE for cancellation (money in)
            }
        }

        cancellationBill.setNetTotal(netTotal); // POSITIVE (money comes back in)
        cancellationBill.setTotal(netTotal);

        // Create and aggregate Bill-level finance details (CRITICAL for Issue #15797)
        createBillFinanceDetails();
    }

    private void createBillFinanceDetails() {
        BillFinanceDetails bfd = new BillFinanceDetails();

        // Initialize aggregated values
        BigDecimal totalCostValue = BigDecimal.ZERO;
        BigDecimal totalPurchaseValue = BigDecimal.ZERO;
        BigDecimal totalRetailSaleValue = BigDecimal.ZERO;
        BigDecimal lineNetTotal = BigDecimal.ZERO;

        // Aggregate from all bill item finance details
        if (cancellationBillItems != null) {
            for (BillItem item : cancellationBillItems) {
                BillItemFinanceDetails itemFd = item.getBillItemFinanceDetails();
                if (itemFd != null) {
                    // Aggregate cost values (NEGATIVE for cancellation - cost removed)
                    if (itemFd.getTotalCost() != null) {
                        totalCostValue = totalCostValue.add(itemFd.getTotalCost());
                    }

                    // Aggregate purchase values (NEGATIVE for cancellation - inventory value removed)
                    if (itemFd.getValueAtPurchaseRate() != null) {
                        totalPurchaseValue = totalPurchaseValue.add(itemFd.getValueAtPurchaseRate());
                    }

                    // Aggregate retail sale values (NEGATIVE for cancellation - inventory value removed)
                    if (itemFd.getValueAtRetailRate() != null) {
                        totalRetailSaleValue = totalRetailSaleValue.add(itemFd.getValueAtRetailRate());
                    }

                    // Aggregate line net totals (POSITIVE for cancellation - money comes back in)
                    if (itemFd.getLineNetTotal() != null) {
                        lineNetTotal = lineNetTotal.add(itemFd.getLineNetTotal());
                    }
                }
            }
        }

        // Set aggregated values
        bfd.setTotalCostValue(totalCostValue); // NEGATIVE
        bfd.setTotalPurchaseValue(totalPurchaseValue); // NEGATIVE
        bfd.setTotalRetailSaleValue(totalRetailSaleValue); // NEGATIVE
        bfd.setLineNetTotal(lineNetTotal); // POSITIVE

        // Link to cancellation bill (bi-directional)
        bfd.setBill(cancellationBill);
        cancellationBill.setBillFinanceDetails(bfd);
    }

    @Transactional
    // TODO(jta_transactional: jta_participation_rollback_semantics)
    public void confirmCancellation() {
        if (com.divudi.adapters.out.legacy.core.util.CancellationBillCheck.refuse(originalReceiveBill)) {
            return;
        }
        if (!isAuthorized("CANCEL", "PharmacyTransferReceiveCancel")) {
            return;
        }
        try {
            // Validation: Check cancellation reason
            if (cancellationReason == null || cancellationReason.trim().isEmpty()) {
                JsfUtil.addErrorMessage("Cancellation reason is required");
                return;
            }

            // Re-validate the original receive bill hasn't been cancelled in the meantime
            Bill freshOriginalReceiveBill = billFacade.find(originalReceiveBill.getId());
            if (freshOriginalReceiveBill.isCancelled()) {
                JsfUtil.addErrorMessage("This bill has been cancelled by another user");
                makeNull();
                return;
            }

            // Re-validate sufficient stock
            if (!validateSufficientStockForReversal()) {
                return;
            }

            // Save cancellation bill
            cancellationBill.setComments(cancellationReason);
            billFacade.create(cancellationBill);

            // Save all bill items (cascade will handle PharmaceuticalBillItem and BillItemFinanceDetails)
            for (BillItem item : cancellationBill.getBillItems()) {
                // Save bill item - cascade will persist PharmaceuticalBillItem
                billItemFacade.create(item);

                // Update finance details with bill item reference (for bi-directional link)
                if (item.getBillItemFinanceDetails() != null) {
                    item.getBillItemFinanceDetails().setBillItem(item);
                }
            }

            // Generate bill numbers
            String deptId = billNumberBean.institutionBillNumberGenerator(
                sessionController.getDepartment(),
                BillType.PharmacyTransferReceive,
                BillClassType.CancelledBill,
                BillNumberSuffix.PHTRCAN
            );
            String insId = billNumberBean.institutionBillNumberGenerator(
                sessionController.getInstitution(),
                BillType.PharmacyTransferReceive,
                BillClassType.CancelledBill,
                BillNumberSuffix.PHTRCAN
            );

            cancellationBill.setDeptId(deptId);
            cancellationBill.setInsId(insId);
            billFacade.edit(cancellationBill);

            // Reverse stock movements (deduct from receiving dept, add back to issuer)
            reverseStockMovements();

            // Update original receive bill as cancelled
            freshOriginalReceiveBill.setCancelled(true);
            freshOriginalReceiveBill.setCancelledBill(cancellationBill);

            // Initialize forwardReferenceBills if null to avoid NPE
            if (freshOriginalReceiveBill.getForwardReferenceBills() == null) {
                freshOriginalReceiveBill.setForwardReferenceBills(new ArrayList<>());
            }
            freshOriginalReceiveBill.getForwardReferenceBills().add(cancellationBill);

            billFacade.edit(freshOriginalReceiveBill);

            // CRITICAL: Update original Transfer Issue bill's fullyIssued status
            updateOriginalTransferIssueBill(freshOriginalReceiveBill);

            // Reload the cancellation bill to get all persisted data
            Bill savedCancellationBill = billFacade.find(cancellationBill.getId());
            cancellationBill = savedCancellationBill;

            // Show success message
            JsfUtil.addSuccessMessage("Transfer Receive Cancelled Successfully. Cancellation Bill: " + cancellationBill.getInsId());

            // Set print preview
            printPreview = true;

        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error cancelling transfer receive: " + e.getMessage());
            e.printStackTrace();
            // Rethrow to ensure transaction rollback
            throw new RuntimeException("Cancellation failed - all changes rolled back", e);
        }
    }

    private void reverseStockMovements() {
        for (BillItem item : cancellationBill.getBillItems()) {
            PharmaceuticalBillItem phItem = item.getPharmaceuticalBillItem();

            if (phItem != null && phItem.getItemBatch() != null) {
                double qtyToReverse = Math.abs(phItem.getQty());

                if (qtyToReverse <= 0) {
                    // Nothing was actually received for this line (e.g. a phantom
                    // line left over from a partially-failed receive), so there is
                    // no stock movement to reverse.
                    continue;
                }

                // 1. Deduct from receiving department stock.
                // Uses the ItemBatch+PharmaceuticalBillItem+Department overload rather
                // than the bare ItemBatch+Department one, because only overloads that
                // take a PharmaceuticalBillItem call addToStockHistory() — the bare one
                // silently skips it, so the department's Stock total was correct but the
                // reversal never showed up on the Bin Card (issue #19837). Resolving the
                // Stock row by batch (rather than trusting phItem.getStock(), which is
                // just copied from the original receive item and may be stale or unset)
                // also avoids rejecting a cancellation when department stock does exist.
                boolean deductSuccess = pharmacyBean.deductFromStock(
                    phItem.getItemBatch(),
                    qtyToReverse,
                    phItem,
                    originalReceiveBill.getToDepartment()
                );

                if (!deductSuccess) {
                    // Critical failure - throw exception to rollback entire transaction
                    throw new RuntimeException("Failed to deduct stock for item: " +
                        item.getItem().getName() + ". Insufficient stock in receiving department. Transaction rolled back.");
                }

                // 2. Add back to issuing staff stock (the staff who originally issued the transfer)
                // This reverses the receive and puts the stock back where it was after the issue
                if (phItem.getStaffStock() != null) {
                    pharmacyBean.addToStock(
                        phItem,
                        qtyToReverse,
                        phItem.getStaffStock().getStaff()
                    );
                }
            }
        }
    }

    private void updateOriginalTransferIssueBill(Bill cancelledReceiveBill) {
        // Get the original Transfer Issue bill
        Bill originalIssueBill = cancelledReceiveBill.getBackwardReferenceBill();

        if (originalIssueBill == null) {
            // No issue bill linked, nothing to update
            return;
        }

        // Recalculate if issue is still fully received
        boolean stillFullyReceived = calculateIfFullyReceived(originalIssueBill);

        if (!stillFullyReceived && originalIssueBill.isFullyIssued()) {
            // Reset fullyIssued flags
            originalIssueBill.setFullyIssued(false);
            originalIssueBill.setFullyIssuedAt(null);
            originalIssueBill.setFullyIssuedBy(null);
            billFacade.edit(originalIssueBill);
        }
    }

    private boolean calculateIfFullyReceived(Bill issueBill) {
        if (issueBill == null || issueBill.getBillItems() == null || issueBill.getBillItems().isEmpty()) {
            return false;
        }

        // For each issue item, check if fully received
        for (BillItem issueItem : issueBill.getBillItems()) {
            if (issueItem.isRetired() || issueItem.getPharmaceuticalBillItem() == null) {
                continue;
            }

            double issuedQty = Math.abs(issueItem.getQty());

            // Calculate total received quantity (excluding cancelled receives)
            double receivedQty = calculateReceivedQuantityForItem(issueBill, issueItem.getItem());

            // If any item is not fully received, return false
            if (receivedQty < issuedQty) {
                return false;
            }
        }

        return true;
    }

    private double calculateReceivedQuantityForItem(Bill issueBill, Item item) {
        double totalReceived = 0.0;

        if (issueBill.getForwardReferenceBills() == null || issueBill.getForwardReferenceBills().isEmpty()) {
            return totalReceived;
        }

        // Sum up quantities from all non-cancelled receive bills
        for (Bill refBill : issueBill.getForwardReferenceBills()) {
            // Only consider non-cancelled receive bills
            if (refBill.getBillTypeAtomic() == BillTypeAtomic.PHARMACY_RECEIVE
                && !refBill.isRetired() && !refBill.isCancelled()) {

                // Find the matching item in the receive bill
                if (refBill.getBillItems() != null) {
                    for (BillItem receiveItem : refBill.getBillItems()) {
                        if (receiveItem.getItem() != null && receiveItem.getItem().equals(item)
                            && !receiveItem.isRetired()) {
                            totalReceived += Math.abs(receiveItem.getQty());
                        }
                    }
                }
            }
        }

        return totalReceived;
    }

    public void makeNull() {
        originalReceiveBill = null;
        originalReceiveBillId = null;
        cancellationBill = null;
        cancellationBillItems = null;
        cancellationReason = null;
        printPreview = false;
    }

    public void displayItemDetails(BillItem billItem) {
        if ((billItem == null) || (billItem.getItem() == null)) {
            JsfUtil.addErrorMessage("No item selected");
            return;
        }
        Item item = billItem.getItem();
        pharmacyController.setPharmacyItem(item);
        pharmacyController.fillDetails();
    }

    public Bill getOriginalReceiveBill() {
        return originalReceiveBill;
    }

    public void setOriginalReceiveBill(Bill originalReceiveBill) {
        this.originalReceiveBill = originalReceiveBill;
    }

    public Long getOriginalReceiveBillId() {
        return originalReceiveBillId;
    }

    public void setOriginalReceiveBillId(Long originalReceiveBillId) {
        this.originalReceiveBillId = originalReceiveBillId;
    }

    public Bill getCancellationBill() {
        return cancellationBill;
    }

    public void setCancellationBill(Bill cancellationBill) {
        this.cancellationBill = cancellationBill;
    }

    public List<BillItem> getCancellationBillItems() {
        return cancellationBillItems;
    }

    public void setCancellationBillItems(List<BillItem> cancellationBillItems) {
        this.cancellationBillItems = cancellationBillItems;
    }

    public String getCancellationReason() {
        return cancellationReason;
    }

    public void setCancellationReason(String cancellationReason) {
        this.cancellationReason = cancellationReason;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public PharmaceuticalBillItemFacade getPharmaceuticalBillItemFacade() {
        return pharmaceuticalBillItemFacade;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public BillController getBillController() {
        return billController;
    }

    private boolean isAuthorized(String action, String requiredPrivilege) {
        if (webUserController == null || sessionController == null) {
            LOGGER.log(Level.SEVERE, "Authorization failed - missing controllers: action={0}, userId=null, billId={1}",
                    new Object[]{action, originalReceiveBillId});
            return false;
        }

        if (!webUserController.hasPrivilege(requiredPrivilege)) {
            // Audit denied access attempt
            Long userId = sessionController.getLoggedUser() != null ? sessionController.getLoggedUser().getId() : null;

            LOGGER.log(Level.WARNING, "SECURITY: Unauthorized Transfer Receive Cancellation access attempt - action={0}, userId={1}, billId={2}, requiredPrivilege={3}",
                    new Object[]{action, userId, originalReceiveBillId, requiredPrivilege});

            JsfUtil.addErrorMessage("You don't have permission to " + action.toLowerCase() + " transfer receive requests.");
            return false;
        }

        return true;
    }
}
