package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillFinanceDetails;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.CashTransactionBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyCalculation;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.PaymentService;
import com.divudi.adapters.out.legacy.service.PharmacyRetailSaleReturnPolicyService;
import com.divudi.adapters.out.legacy.service.StaffService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class SaleReturnController implements Serializable, com.divudi.adapters.out.legacy.bean.common.ControllerWithMultiplePayments {

    private Bill bill;

    private Bill returnBill;

    private Bill finalReturnBill;

    private boolean printPreview;

    private String returnBillcomment;

    private PaymentMethod returnPaymentMethod;

    private Staff toStaff;

    private List<BillItem> billItems;

    @Autowired
    @Lazy
    private PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    BillService billService;

    @Inject
    private PharmaceuticalItemController pharmaceuticalItemController;

    @Inject
    private PharmacyController pharmacyController;

    @Inject
    DrawerController drawerController;

    @Inject
    private SessionController sessionController;

    @Inject
    private com.divudi.bean.common.PatientDepositController patientDepositController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    StaffService staffBean;

    @Autowired
    @Lazy
    PaymentService paymentService;

    @Inject
    PageMetadataRegistry pageMetadataRegistry;

    @Inject
    private PharmacyRetailSaleReturnPolicyService pharmacyRetailSaleReturnPolicyService;

    PaymentMethodData paymentMethodData;

    @Inject
    private PharmacyCalculation pharmacyRecieveBean;

    @Autowired
    @Lazy
    CashTransactionBean cashTransactionBean;

    @PostConstruct
    public void init() {
        registerPageMetadata();
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata();
        metadata.setPagePath("pharmacy/pharmacy_bill_return_retail");
        metadata.setPageName("Pharmacy Retail Sale Return (Items and Payments)");
        metadata.setDescription("Accept return items and process refund payments for pharmacy retail sales");
        metadata.setControllerClass("SaleReturnController");
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Return Bill is POS Paper", "Uses standard POS paper format for return bill printing", "Line 363 (XHTML): Print format selection for return bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Return Bill is Five Five Paper", "Uses standard 5x5 inch paper format for return bill printing", "Line 368 (XHTML): Print format selection for return bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Return Bill is POS Header Paper", "Uses POS header paper format for return bill printing", "Line 374 (XHTML): Print format selection for return bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Return Bill is Five Five Custom 3 Paper", "Uses 5.5 inch custom format 3 for return bill printing", "Line 378 (XHTML): Print format selection for return bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Return Bill is POS Paper Custom 1 Paper", "Uses POS paper custom 1 format for return bill printing", "Line 382 (XHTML): Print format selection for return bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Sale Refund Pre Bill - Prefix + Department Code + Institution Code + Year + Yearly Number", "Pre-bill number format: Prefix-DeptCode-InsCode-Year-Number (e.g., PHREFPRE-PH-HOS-2025-001)", "Line 274 (Controller): Return pre-bill department ID generation", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Sale Refund Pre Bill - Prefix + Institution Code + Department Code + Year + Yearly Number", "Pre-bill number format: Prefix-InsCode-DeptCode-Year-Number (e.g., PHREFPRE-HOS-PH-2025-001)", "Line 277 (Controller): Return pre-bill department ID generation", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Sale Refund Pre Bill - Prefix + Institution Code + Year + Yearly Number", "Pre-bill number format: Prefix-InsCode-Year-Number (e.g., PHREFPRE-HOS-2025-001) - institution-wide numbering", "Line 280 (Controller): Return pre-bill department and institution ID generation", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Sale Return Items and Payments - Prefix + Department Code + Institution Code + Year + Yearly Number", "Final return bill number format: Prefix-DeptCode-InsCode-Year-Number (e.g., PHREF-PH-HOS-2025-001)", "Line 334 (Controller): Final return bill department ID generation", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Sale Return Items and Payments - Prefix + Institution Code + Department Code + Year + Yearly Number", "Final return bill number format: Prefix-InsCode-DeptCode-Year-Number (e.g., PHREF-HOS-PH-2025-001)", "Line 337 (Controller): Final return bill department ID generation", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Sale Return Items and Payments - Prefix + Institution Code + Year + Yearly Number", "Final return bill number format: Prefix-InsCode-Year-Number (e.g., PHREF-HOS-2025-001) - institution-wide numbering", "Line 340 (Controller): Final return bill department and institution ID generation", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Return - Days Allowed Without Approval", "Number of days after the original sale a return is allowed without needing an approval request (default 3)", "PharmacyRetailSaleReturnPolicyService.getNoApprovalDayLimit()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Return - Days Allowed With Approval", "Number of days after the original sale a return remains possible with an approved request, beyond which it is hard-blocked (default 7)", "PharmacyRetailSaleReturnPolicyService.getWithApprovalDayLimit()", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to system configuration and page settings", "Config button visibility (added via implementation)"));
        metadata.addPrivilege(new PrivilegeInfo("ChangeReceiptPrintingPaperTypes", "Ability to change receipt printing paper format settings", "Lines 332, 392 (XHTML): Settings button visibility for paper format configuration"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyRetailSaleReturnApproval", "Ability to approve or reject a pharmacy retail sale return approval request", "RequestController.approvePharmacyRetailSaleReturnRequest() / navigateToApproveRequest()"));
        pageMetadataRegistry.registerPage(metadata);
    }

    // TODO(body: retention_shadowed_type_name)
    public String navigateToReturnItemsAndPaymentsForPharmacyRetailSale() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReturnItemsAndPaymentsForPharmacyRetailSale — see lower::lir's module docs");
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

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public Bill getReturnBill() {
        if (returnBill == null) {
            returnBill = new RefundBill();
        }
        return returnBill;
    }

    public void setReturnBill(Bill returnBill) {
        this.returnBill = returnBill;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    // TODO(body: retention_shadowed_type_name)
    public void onEdit(BillItem tmp) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for onEdit — see lower::lir's module docs");
    }

    public void makeNull() {
        bill = null;
        returnBill = null;
        finalReturnBill = null;
        printPreview = false;
        billItems = null;
    }

    public String getReturnBillcomment() {
        return returnBillcomment;
    }

    public void setReturnBillcomment(String returnBillcomment) {
        this.returnBillcomment = returnBillcomment;
    }

    // TODO(body: retention_shadowed_type_name)
    private void savePreReturnBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePreReturnBill — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private Bill saveSaleFinalReturnBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSaleFinalReturnBill — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void savePreReturnBillComponents() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePreReturnBillComponents — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void saveSaleComponent(Bill finalReturnBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveSaleComponent — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void saveBillFee(BillItem bi) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillFee — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void updateReturnTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateReturnTotal — see lower::lir's module docs");
    }

    public CashTransactionBean getCashTransactionBean() {
        return cashTransactionBean;
    }

    public void setCashTransactionBean(CashTransactionBean cashTransactionBean) {
        this.cashTransactionBean = cashTransactionBean;
    }

    // TODO(body: retention_shadowed_type_name)
    private boolean validatePaymentRefundMatch() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for validatePaymentRefundMatch — see lower::lir's module docs");
    }

    private boolean isCreditSettled(Bill billToCheck) {
        if (billToCheck == null) {
            return false;
        }
        if (billToCheck.getPaymentMethod() != PaymentMethod.Credit) {
            return false;
        }
        boolean hasSettlement = ((billToCheck.getPaidAmount() > 0.01) || (billToCheck.getSettledAmountByPatient() > 0.01)) || (billToCheck.getSettledAmountBySponsor() > 0.01);
        return hasSettlement;
    }

    private boolean validateCreditReturnPaymentMethod() {
        if ((getBill() == null) || (returnPaymentMethod == null)) {
            return false;
        }
        Bill paymentBill = getOriginalPaymentBill();
        if (paymentBill == null) {
            return false;
        }
        if (paymentBill.getPaymentMethod() == PaymentMethod.Credit) {
            if (returnPaymentMethod != PaymentMethod.Credit) {
                JsfUtil.addErrorMessage("This sale was paid using Credit payment method. Returns must also use Credit payment method only.");
                return true;
            }
        }
        return false;
    }

    // TODO(body: retention_shadowed_type_name)
    private Bill getOriginalPaymentBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getOriginalPaymentBill — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void settle() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settle — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void updateOriginalBillsForReturn() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateOriginalBillsForReturn — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void updateBillFinancialFields(Bill billToUpdate, double returnAmount) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateBillFinancialFields — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void applyRefundSignToPaymentData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for applyRefundSignToPaymentData — see lower::lir's module docs");
    }

    private void negatePaymentMethodData(PaymentMethodData paymentMethodData) {
        if (paymentMethodData == null) {
            return;
        }

        negateComponentTotal(paymentMethodData.getCash());
        negateComponentTotal(paymentMethodData.getCreditCard());
        negateComponentTotal(paymentMethodData.getCheque());
        negateComponentTotal(paymentMethodData.getSlip());
        negateComponentTotal(paymentMethodData.getEwallet());
        negateComponentTotal(paymentMethodData.getPatient_deposit());
        negateComponentTotal(paymentMethodData.getCredit());
        negateComponentTotal(paymentMethodData.getStaffCredit());
        negateComponentTotal(paymentMethodData.getStaffWelfare());
        negateComponentTotal(paymentMethodData.getOnlineSettlement());
        negateComponentTotal(paymentMethodData.getIou());
    }

    private void negateComponentTotal(ComponentDetail componentDetail) {
        if (componentDetail == null) {
            return;
        }
        componentDetail.setTotalValue(0 - Math.abs(componentDetail.getTotalValue()));
    }

    // TODO(body: retention_shadowed_type_name)
    public void fillReturningQty() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillReturningQty — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void initializeRefundPaymentFromOriginalPayments(List<Payment> originalPayments) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for initializeRefundPaymentFromOriginalPayments — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void calTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void generateBillComponent() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateBillComponent — see lower::lir's module docs");
    }

    public PharmaceuticalBillItemFacade getPharmaceuticalBillItemFacade() {
        return pharmaceuticalBillItemFacade;
    }

    public void setPharmaceuticalBillItemFacade(PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade) {
        this.pharmaceuticalBillItemFacade = pharmaceuticalBillItemFacade;
    }

    public PharmaceuticalItemController getPharmaceuticalItemController() {
        return pharmaceuticalItemController;
    }

    public void setPharmaceuticalItemController(PharmaceuticalItemController pharmaceuticalItemController) {
        this.pharmaceuticalItemController = pharmaceuticalItemController;
    }

    public PharmacyController getPharmacyController() {
        return pharmacyController;
    }

    public void setPharmacyController(PharmacyController pharmacyController) {
        this.pharmacyController = pharmacyController;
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

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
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

    public PharmacyCalculation getPharmacyRecieveBean() {
        return pharmacyRecieveBean;
    }

    public void setPharmacyRecieveBean(PharmacyCalculation pharmacyRecieveBean) {
        this.pharmacyRecieveBean = pharmacyRecieveBean;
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

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public PaymentFacade getPaymentFacade() {
        return paymentFacade;
    }

    public void setPaymentFacade(PaymentFacade paymentFacade) {
        this.paymentFacade = paymentFacade;
    }

    public StaffService getStaffBean() {
        return staffBean;
    }

    public void setStaffBean(StaffService staffBean) {
        this.staffBean = staffBean;
    }

    public PaymentMethod getReturnPaymentMethod() {
        return returnPaymentMethod;
    }

    public void setReturnPaymentMethod(PaymentMethod returnPaymentMethod) {
        this.returnPaymentMethod = returnPaymentMethod;
    }

    public Staff getToStaff() {
        return toStaff;
    }

    public void setToStaff(Staff toStaff) {
        this.toStaff = toStaff;
    }

    public Bill getFinalReturnBill() {
        return finalReturnBill;
    }

    public void setFinalReturnBill(Bill finalReturnBill) {
        this.finalReturnBill = finalReturnBill;
    }

    // TODO(body: retention_shadowed_type_name)
    public List<Payment> getOriginalBillPayments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getOriginalBillPayments — see lower::lir's module docs");
    }

    public boolean isOriginalBillCredit() {
        Bill paymentBill = getOriginalPaymentBill();
        if (paymentBill == null) {
            return false;
        }
        return paymentBill.getPaymentMethod() == PaymentMethod.Credit;
    }

    public boolean isReturnBlockedByDayLimit(Bill saleBill) {
        return (pharmacyRetailSaleReturnPolicyService.checkReturnAllowed(saleBill) != null) && (pharmacyRetailSaleReturnPolicyService.daysSinceBillCreation(saleBill) > pharmacyRetailSaleReturnPolicyService.getWithApprovalDayLimit());
    }

    public boolean needsReturnApproval(Bill saleBill) {
        return pharmacyRetailSaleReturnPolicyService.checkReturnAllowed(saleBill) != null
                && !isReturnBlockedByDayLimit(saleBill)
                && !pharmacyRetailSaleReturnPolicyService.hasActiveReturnRequest(saleBill);
    }

    private double componentTotal(ComponentDetail detail) {
        if (detail == null) {
            return 0.0;
        }
        return detail.getTotalValue();
    }

    private double multiplePaymentComponentValue(ComponentDetail componentDetail) {
        if (componentDetail == null) {
            return 0.0;
        }
        PaymentMethodData data = componentDetail.getPaymentMethodData();
        if (data == null) {
            return 0.0;
        }
        double total = 0.0;
        total += componentTotal(data.getCash());
        total += componentTotal(data.getCreditCard());
        total += componentTotal(data.getCheque());
        total += componentTotal(data.getSlip());
        total += componentTotal(data.getEwallet());
        total += componentTotal(data.getPatient_deposit());
        total += componentTotal(data.getCredit());
        total += componentTotal(data.getStaffCredit());
        total += componentTotal(data.getStaffWelfare());
        total += componentTotal(data.getOnlineSettlement());
        total += componentTotal(data.getIou());
        if (total == 0.0) {
            total = Math.abs(componentDetail.getTotalValue());
        }
        return total;
    }

    // TODO(body: retention_shadowed_type_name)
    // TODO(annotation: Override)
    public double calculatRemainForMultiplePaymentTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculatRemainForMultiplePaymentTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    // TODO(annotation: Override)
    public void recieveRemainAmountAutomatically() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for recieveRemainAmountAutomatically — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public boolean isLastPaymentEntry(ComponentDetail cd) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isLastPaymentEntry — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void calculateAndRecordCostingValues(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateAndRecordCostingValues — see lower::lir's module docs");
    }
}
