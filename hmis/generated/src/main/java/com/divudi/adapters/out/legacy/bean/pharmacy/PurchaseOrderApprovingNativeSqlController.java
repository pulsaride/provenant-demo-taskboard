package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.NotificationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.MessageType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.pharmacy.PurchaseOrderRequestLineData;
import com.divudi.core.entity.AppEmail;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.pharmacy.Ampp;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.EmailManagerEjb;
import jakarta.inject.Named;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: purchaseOrderApprovingNativeSqlService: target_not_managed)
@Named
@SessionScope
public class PurchaseOrderApprovingNativeSqlController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final Logger LOGGER = Logger.getLogger(PurchaseOrderApprovingNativeSqlController.class.getName());

    private final SessionController sessionController;

    private final WebUserController webUserController;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final ConfigOptionController configOptionController;

    private final PharmacyController pharmacyController;

    private final NotificationController notificationController;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private EmailFacade emailFacade;

    @Autowired
    @Lazy
    private EmailManagerEjb emailManagerEjb;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.core.facade.ItemFacade itemFacade;

    private Bill requestedBill;

    private Bill approvedBill;

    private List<BillItem> billItems;

    private List<BillItem> selectedItems;

    private boolean printPreview;

    private String emailRecipient;

    public PurchaseOrderApprovingNativeSqlController(SessionController sessionController, WebUserController webUserController, ConfigOptionApplicationController configOptionApplicationController, ConfigOptionController configOptionController, PharmacyController pharmacyController, NotificationController notificationController) {
        this.sessionController = sessionController;
        this.webUserController = webUserController;
        this.configOptionApplicationController = configOptionApplicationController;
        this.configOptionController = configOptionController;
        this.pharmacyController = pharmacyController;
        this.notificationController = notificationController;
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
            LOGGER.log(Level.WARNING, "SECURITY: Unauthorized Purchase Order Approving access attempt - action={0}, userId={1}, billId={2}, requiredPrivilege={3}",
                    new Object[]{action, userId, billId, requiredPrivilege});
            JsfUtil.addErrorMessage("You don't have permission to " + action.toLowerCase() + " purchase orders.");
            return false;
        }
        return true;
    }

    public void resetBillValues() {
        requestedBill = null;
        approvedBill = null;
        billItems = new ArrayList<>();
        selectedItems = null;
        printPreview = false;
    }

    public Bill getApprovedBill() {
        if (approvedBill == null) {
            approvedBill = new BilledBill();
            approvedBill.setBillType(BillType.PharmacyOrderApprove);
            approvedBill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_ORDER_APPROVAL);
            if (requestedBill != null) {
                approvedBill.setConsignment(requestedBill.isConsignment());
                approvedBill.setDepartmentType(requestedBill.getDepartmentType());
            }
        }
        return approvedBill;
    }

    // TODO(body: retention_calls_stubbed_member:generateBillComponent)
    public synchronized String navigateToPurchaseOrderApproval(Long requestedBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToPurchaseOrderApproval — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:purchaseOrderApprovingNativeSqlService)
    public void generateBillComponent() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateBillComponent — see lower::lir's module docs");
    }

    public void onEdit(BillItem bi) {
        if (bi.getBillItemFinanceDetails() != null
                && configOptionController.getBooleanValueByKey("Pharmacy Purchase - Quantity Must Be Integer", true)) {
            BigDecimal qty = bi.getBillItemFinanceDetails().getQuantity();
            BigDecimal freeQty = bi.getBillItemFinanceDetails().getFreeQuantity();
            if (qty != null && qty.remainder(BigDecimal.ONE).compareTo(BigDecimal.ZERO) != 0) {
                bi.getBillItemFinanceDetails().setQuantity(BigDecimal.ZERO);
                recalculateLineValues(bi);
                JsfUtil.addErrorMessage("Please enter only whole numbers (integers) for quantity. Decimal values are not allowed.");
                calculateBillTotals();
                return;
            }
            if (freeQty != null && freeQty.remainder(BigDecimal.ONE).compareTo(BigDecimal.ZERO) != 0) {
                bi.getBillItemFinanceDetails().setFreeQuantity(BigDecimal.ZERO);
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
        BigDecimal qty = bi.getBillItemFinanceDetails().getQuantity();
        BigDecimal purchaseRate = bi.getBillItemFinanceDetails().getLineGrossRate();
        if (qty == null) qty = BigDecimal.ZERO;
        if (purchaseRate == null) purchaseRate = BigDecimal.ZERO;

        BigDecimal grossValue = purchaseRate.multiply(qty);
        bi.setRate(purchaseRate.doubleValue());
        bi.setNetRate(purchaseRate.doubleValue());
        bi.setGrossValue(grossValue.doubleValue());
        bi.setNetValue(grossValue.doubleValue());
        bi.getBillItemFinanceDetails().setLineGrossTotal(grossValue);
        bi.getBillItemFinanceDetails().setLineNetTotal(grossValue);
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
        getApprovedBill().setNetTotal(total);
        getApprovedBill().setTotal(total);
    }

    public void removeItem(BillItem billItem) {
        if (billItem == null || !billItems.contains(billItem)) {
            JsfUtil.addErrorMessage("Item not found or already removed");
            return;
        }
        billItems.remove(billItem);
        calculateBillTotals();
    }

    public void removeSelected() {
        if (selectedItems == null || selectedItems.isEmpty()) {
            JsfUtil.addErrorMessage("No items selected to remove");
            return;
        }
        billItems.removeAll(selectedItems);
        calculateBillTotals();
        selectedItems = null;
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public synchronized void approve() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approve — see lower::lir's module docs");
    }

    private String[] createAndAssignBillNumber() {
        String billSuffix = configOptionApplicationController.getLongTextValueByKey("Bill Number Suffix for " + BillTypeAtomic.PHARMACY_ORDER_APPROVAL, "");
        if (billSuffix == null || billSuffix.trim().isEmpty()) {
            configOptionApplicationController.setLongTextValueByKey("Bill Number Suffix for " + BillTypeAtomic.PHARMACY_ORDER_APPROVAL, "POA");
        }

        boolean stratInsDeptYear = configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Purchase Order Approvals - Prefix + Institution Code + Department Code + Year + Yearly Number and Yearly Number", false);
        boolean stratInsYear = configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Purchase Order Approvals - Prefix + Institution Code + Year + Yearly Number and Yearly Number", false);
        boolean stratInsIdInsYear = configOptionApplicationController.getBooleanValueByKey("Institution Number Generation Strategy for Purchase Order Approvals - Prefix + Institution Code + Year + Yearly Number and Yearly Number", false);

        String deptId;
        if (stratInsDeptYear) {
            deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsDeptYearCount(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_ORDER_APPROVAL);
        } else if (stratInsYear) {
            deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_ORDER_APPROVAL);
        } else {
            deptId = billNumberBean.departmentBillNumberGeneratorYearly(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_ORDER_APPROVAL);
        }

        String insId;
        if (stratInsIdInsYear) {
            insId = (stratInsYear) ? deptId : billNumberBean.institutionBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_ORDER_APPROVAL);
        } else {
            insId = deptId;
        }

        return new String[]{deptId, insId};
    }

    // TODO(body: retention_unresolved_qualified_name)
    private static String esc(String value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for esc — see lower::lir's module docs");
    }

    public void prepareEmailDialog() {
        if (approvedBill == null) {
            JsfUtil.addErrorMessage("No Bill");
            return;
        }
        if ((approvedBill.getToInstitution() != null) && (approvedBill.getToInstitution().getEmail() != null)) {
            emailRecipient = approvedBill.getToInstitution().getEmail();
        } else {
            emailRecipient = "";
        }
    }

    // TODO(body: retention_calls_stubbed_member:sendEmail)
    public void sendPurchaseOrderEmail() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendPurchaseOrderEmail — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:esc)
    private String generatePurchaseOrderHtml() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePurchaseOrderHtml — see lower::lir's module docs");
    }

    public void displayItemDetails(BillItem bi) {
        pharmacyController.fillItemDetails(bi.getItem());
    }

    public void onFocus(BillItem bi) {
        pharmacyController.setPharmacyItem(bi.getItem());
    }

    public Bill getRequestedBill() {
        return requestedBill;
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

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public String getEmailRecipient() {
        return emailRecipient;
    }

    public void setEmailRecipient(String emailRecipient) {
        this.emailRecipient = emailRecipient;
    }
}
