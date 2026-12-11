package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.adapters.out.legacy.bean.lab.LabTestHistoryController;
import com.divudi.adapters.out.legacy.bean.lab.PatientInvestigationController;
import com.divudi.adapters.out.legacy.bean.lab.PatientReportController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyPreSettleController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillComponent;
import com.divudi.core.entity.BillEntry;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.PatientDeposit;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.adapters.out.legacy.core.facade.AgentHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.BillComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.EmailFacade;
import com.divudi.adapters.out.legacy.core.facade.FeeFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientSampleComponantFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.StaffFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserFacade;
import com.divudi.core.light.common.BillLight;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.CashTransactionBean;
import com.divudi.adapters.out.legacy.ejb.EjbApplication;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.LabSampleLockService;
import com.divudi.adapters.out.legacy.service.PatientDepositService;
import com.divudi.adapters.out.legacy.service.PaymentService;
import com.divudi.adapters.out.legacy.service.ProfessionalPaymentService;
import com.divudi.adapters.out.legacy.service.StaffService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.BillController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.NotificationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;

// TODO(field: ejb_reference_not_carried: ejbApplication: target_not_managed)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class OpdBillCancellationController implements Serializable, ControllerWithMultiplePayments {

    public OpdBillCancellationController() {
    }

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacede;

    @Autowired
    @Lazy
    private BillComponentFacade billCommponentFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private AgentHistoryFacade agentHistoryFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private ItemBatchFacade itemBatchFacade;

    @Autowired
    @Lazy
    private StaffService staffBean;

    @Autowired
    @Lazy
    private WebUserFacade webUserFacade;

    @Autowired
    @Lazy
    CashTransactionBean cashTransactionBean;

    @Autowired
    @Lazy
    private EmailFacade emailFacade;

    @Autowired
    @Lazy
    FeeFacade feeFacade;

    @Autowired
    @Lazy
    private StaffFacade staffFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    BillService billService;

    @Autowired
    @Lazy
    LabSampleLockService labSampleLockService;

    @Autowired
    @Lazy
    ProfessionalPaymentService professionalPaymentService;

    @Autowired
    @Lazy
    PaymentService paymentService;

    @Autowired
    @Lazy
    PatientDepositService patientDepositService;

    @Inject
    private SessionController sessionController;

    @Inject
    private WebUserController webUserController;

    @Inject
    private PharmacyPreSettleController pharmacyPreSettleController;

    @Inject
    private OpdPreSettleController opdPreSettleController;

    @Inject
    private PatientInvestigationController patientInvestigationController;

    @Inject
    private BillController billController;

    @Inject
    private BillBeanController billBean;

    @Inject
    private SecurityController securityController;

    @Inject
    NotificationController notificationController;

    @Inject
    ConfigOptionController configOptionController;

    @Inject
    private AuditEventApplicationController auditEventApplicationController;

    @Inject
    PageMetadataRegistry pageMetadataRegistry;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    DrawerController drawerController;

    @Inject
    LabTestHistoryController labTestHistoryController;

    private Bill billForCancel;

    boolean showAllBills;

    private boolean printPreview = false;

    private double refundAmount;

    private Bill bill;

    private BillLight billLight;

    private Long selectedBillId;

    private Bill printingBill;

    private PaymentMethod paymentMethod;

    private List<PaymentMethod> paymentMethods;

    private List<ComponentDetail> originalPaymentDetails;

    private PaymentMethodData originalPaymentMethodData;

    @Temporal(value = TemporalType.TIME)
    private Date fromDate;

    @Temporal(value = TemporalType.TIME)
    private Date toDate;

    private String comment;

    private WebUser user;

    private BillType billType;

    private BillClassType billClassType;

    private List<Bill> billsToApproveCancellation;

    private List<Bill> billsApproving;

    private List<BillItem> refundingItems;

    private List<BillFee> refundingFees;

    private Bill refundingBill;

    private List<Bill> bills;

    private List<Bill> filteredBill;

    private List<BillEntry> billEntrys;

    private List<Payment> billPayments;

    private List<BillItem> billItems;

    private PaymentMethodData paymentMethodData;

    private List<BillComponent> billComponents;

    private List<BillFee> billFees;

    private List<BillItem> tempbillItems;

    private Institution creditCompany;

    private PatientInvestigation patientInvestigation;

    private Institution institution;

    private Department department;

    private Bill viewingBill;

    private List<Bill> viewingReferanceBills;

    private List<PharmaceuticalBillItem> viewingPharmaceuticalBillItems;

    private List<PatientInvestigation> viewingPatientInvestigations;

    private boolean duplicate;

    private int billItemSize;

    private List<BillItem> billItemList;

    @Inject
    EnumController enumController;

    @Autowired
    @Lazy
    PatientSampleComponantFacade patientSampleComponantFacade;

    @Inject
    PatientReportController patientReportController;

    @PostConstruct
    public void init() {
        registerPageMetadata();
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata();
        metadata.setPagePath("opd/bill_reprint");
        metadata.setPageName("OPD Bill Reprint");
        metadata.setDescription("Reprint OPD bills with various paper formats, cancel bills, and refund fees");
        metadata.setControllerClass("BillSearch");
        metadata.addConfigOption(new ConfigOptionInfo("Refund Allow for OPD Bill", "Enables the 'To Refund Fees' button for OPD bill refunds", "Line 76: Refund Fees button visibility", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Return Allow for OPD Bill", "Enables the 'To Return Items' button for OPD bill item returns", "Line 85: Return Items button visibility", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Sale Bill is FiveFiveCustom3", "Uses FiveFiveCustom3 format for OPD sale bill printing", "Line 204: Custom3 bill format rendering", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill Paper Size is FiveFivePaper", "Uses 5x5 inch paper with headings for OPD bills", "Line 210: FiveFive paper format", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill Paper Size is FiveFivePrintedPaper", "Uses 5x5 inch pre-printed paper without headings for OPD bills", "Line 216: FiveFive printed paper format", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill Paper Size is PosPaper", "Uses POS (Point of Sale) paper format for OPD bills", "Lines 222, 251: POS paper format for bills and refunds", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill Paper Size is FiveFivePaperCoustom1", "Uses 5x5 inch custom format 1 for OPD bills", "Lines 228, 259: Custom 1 format for bills and refunds", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill Paper Size is FiveFiveCustom3", "Uses 5x5 inch custom format 3 for OPD bills", "Lines 234, 275: Custom 3 format for bills and refunds", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill Paper Size is 5x8 inch Paper", "Uses 5x8 inch paper format for OPD bills", "Lines 240, 283: 5x8 paper format for bills and refunds", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to page configuration", "Config button visibility"));
        metadata.addPrivilege(new PrivilegeInfo("OpdReprintOriginalBill", "Access to reprint original OPD bills", "Line 40: 'Print to Original Bill' button"));
        metadata.addPrivilege(new PrivilegeInfo("OpdIndividualCancel", "Ability to cancel individual OPD bills", "Line 57: 'To Cancel' button"));
        metadata.addPrivilege(new PrivilegeInfo("EditData", "Edit bill data including referring doctor information", "Line 122: Edit bill button and dialog"));
        metadata.addPrivilege(new PrivilegeInfo("ChangeProfessionalFee", "Change the staff member assigned to professional fees", "Line 449: Professional fee staff assignment dropdown"));
        pageMetadataRegistry.registerPage(metadata);
    }

    public String navigateToCancelBillView() {
        if (bill == null) {
            JsfUtil.addErrorMessage("Bill is Missing..");
            return "";
        }

        // Load and store original payment details for cancellation
        loadOriginalPaymentDetails();

        printPreview = true;
        duplicate = true;
        return "/opd/bill_cancel?faces-redirect=true";
    }

    public List<Payment> fetchBillPayments(Bill bill) {
        return billService.fetchBillPayments(bill);
    }

    public void makeNull() {
        printPreview = false;
        refundAmount = 0;
        bill = null;
        paymentMethod = null;
        comment = "";
        user = null;
        refundingItems = null;
        bills = null;
        filteredBill = null;
        billEntrys = null;
        billItems = null;
        billComponents = null;
        billFees = null;
        tempbillItems = null;
    }

    public PatientInvestigation getPatientInvestigation() {
        return patientInvestigation;
    }

    // TODO(body: body_reaches_dropped_member:ejbApplication)
    public EjbApplication getEjbApplication() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getEjbApplication — see lower::lir's module docs");
    }

    public Bill getPrintingBill() {
        return printingBill;
    }

    public void setPrintingBill(Bill printingBill) {
        this.printingBill = printingBill;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setBillFees(List<BillFee> billFees) {
        this.billFees = billFees;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public void onPaymentMethodChange() {
        try {
            System.out.println("onPaymentMethodChange: Method started");
            System.out.println("onPaymentMethodChange: Payment method changed to " + this.paymentMethod);

            // Check if user selected the original payment method - if so, restore original details
            if (billPayments != null && !billPayments.isEmpty()) {
                // Check if selected payment method exists in any of the original payments
                for (Payment originalPayment : billPayments) {
                    // Get the actual payment method (already stored correctly in payment.paymentMethod)
                    PaymentMethod actualPaymentMethod = getActualPaymentMethod(originalPayment);
                    if (paymentMethod == actualPaymentMethod) {
                        // User switched to a payment method that was used in original bill
                        paymentMethodData = new PaymentMethodData();
                        initializePaymentDataFromOriginalPayments(billPayments);
                        System.out.println("onPaymentMethodChange: Used billPayments for original payment method: " + paymentMethod
                                + " (detected from: " + originalPayment.getPaymentMethod() + ")");
                        return;
                    }
                }
            } else if (originalPaymentDetails != null && !originalPaymentDetails.isEmpty()) {
                // Check stored original payment details when billPayments is not available
                for (ComponentDetail originalDetail : originalPaymentDetails) {
                    if (paymentMethod == originalDetail.getPaymentMethod()) {
                        // User selected a payment method that was used in original bill
                        paymentMethodData = new PaymentMethodData();
                        initializePaymentMethodData();
                        System.out.println("onPaymentMethodChange: Used stored payment details for original payment method");
                        return;
                    }
                }
            }

            // User selected a different payment method - create new payment data
            paymentMethodData = new PaymentMethodData();

            // Initialize basic payment data based on newly selected payment method
            if (paymentMethod != null && getBill() != null) {
                double netTotal = Math.abs(getBill().getNetTotal());

                switch (paymentMethod) {
                    case Cash:
                        paymentMethodData.getCash().setTotalValue(netTotal);
                        break;
                    case Card:
                        paymentMethodData.getCreditCard().setTotalValue(netTotal);
                        break;
                    case Cheque:
                        paymentMethodData.getCheque().setTotalValue(netTotal);
                        break;
                    case Slip:
                        paymentMethodData.getSlip().setTotalValue(netTotal);
                        break;
                    case ewallet:
                        paymentMethodData.getEwallet().setTotalValue(netTotal);
                        break;
                    case Staff_Welfare:
                        paymentMethodData.getStaffWelfare().setTotalValue(netTotal);
                        // Note: toStaff property may need to be set separately in UI
                        break;
                    case Staff:
                    case OnCall:
                        paymentMethodData.getStaffCredit().setTotalValue(netTotal);
                        // Note: toStaff property may need to be set separately in UI
                        break;
                    case Credit:
                        paymentMethodData.getCredit().setTotalValue(netTotal);
                        // Note: creditCompany property may need to be set separately in UI
                        break;
                    case PatientDeposit:
                        paymentMethodData.getPatient_deposit().setTotalValue(netTotal);
                        if (getBill().getPatient() != null) {
                            paymentMethodData.getPatient_deposit().setPatient(getBill().getPatient());
                        }
                        break;
                    case MultiplePaymentMethods:
                        // For multiple payments, clear the component details
                        paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().clear();
                        break;
                    default:
                        // For other payment methods, just initialize with net total
                        break;
                }
                System.out.println("onPaymentMethodChange: Created new payment data with net total for " + paymentMethod);
            }
            System.out.println("onPaymentMethodChange: Method completed successfully - payment method is now: " + this.paymentMethod);
        } catch (Exception e) {
            System.err.println("onPaymentMethodChange: ERROR - " + e.getMessage());
            e.printStackTrace();
        }
    }

    public void testAjaxMethod() {
        System.out.println("TEST: AJAX method called successfully! Payment method is: " + this.paymentMethod);
    }

    public void recreateModel() {
        refundAmount = 0.0;
        billFees = null;
        refundingItems = null;
        billComponents = null;
        billItems = null;
        bills = null;
        printPreview = false;
        tempbillItems = null;
        comment = null;
    }

    private CancelledBill createOpdCancelBill(Bill originalBill) {
        CancelledBill cb = new CancelledBill();
        if (originalBill == null) {
            return null;
        }
        cb.copy(originalBill);
        cb.copyValue(originalBill);
        cb.invertAndAssignValuesFromOtherBill(originalBill);
        cb.setBillType(BillType.OpdBill);
        cb.setBillTypeAtomic(BillTypeAtomic.OPD_BILL_CANCELLATION);
        String deptId = billNumberBean.departmentBillNumberGeneratorYearly(sessionController.getDepartment(), BillTypeAtomic.OPD_BILL_CANCELLATION);
        cb.setDeptId(deptId);
        cb.setInsId(deptId);
        cb.setBalance(0.0);
        cb.setPaymentMethod(paymentMethod);
        cb.setBilledBill(originalBill);
        cb.setBillDate(new Date());
        cb.setBillTime(new Date());
        cb.setCreatedAt(new Date());
        cb.setCreater(getSessionController().getLoggedUser());
        cb.setDepartment(getSessionController().getDepartment());
        cb.setInstitution(getSessionController().getInstitution());
        cb.setComments(comment);
        return cb;
    }

    private boolean errorsPresentOnOpdBillCancellation() {
        if (getBill().isCancelled()) {
            JsfUtil.addErrorMessage("Already Cancelled. Can not cancel again");
            return true;
        }
        if (getBill().isRefunded()) {
            JsfUtil.addErrorMessage("Already Returned. Can not cancel.");
            return true;
        }
        if (getBill().getBillType() == BillType.LabBill) {
            if (patientInvestigation.getCollected()) {
                JsfUtil.addErrorMessage("You can't cancell this bill. Sample is already taken");
                return true;
            }
            if (patientInvestigation.getPrinted()) {
                JsfUtil.addErrorMessage("You can't cancell this bill. Report is already printed");
                return true;
            }
        }
        if (getPaymentMethod() == null) {
            boolean hasMoreThanoneIndividualBillsForTHisIndividualBill = billService.hasMultipleIndividualBillsForBatchBillOfThisIndividualBill(getBill());
            if (hasMoreThanoneIndividualBillsForTHisIndividualBill) {
                JsfUtil.addErrorMessage("You can't use Same as Billed when there are multiple bills for a Batch bill. Please select a Payment Method");
                return true;
            }
        }
        if ((getComment() == null) || getComment().trim().equals("")) {
            JsfUtil.addErrorMessage("Please enter a comment");
            return true;
        }
        return false;
    }

    public CashTransactionBean getCashTransactionBean() {
        return cashTransactionBean;
    }

    public void setCashTransactionBean(CashTransactionBean cashTransactionBean) {
        this.cashTransactionBean = cashTransactionBean;
    }

    public boolean checkCancelBill(Bill originalBill) {
        List<PatientInvestigationStatus> availableStatus = enumController.getAvailableStatusforCancel();
        boolean canCancelBill = false;
        if (availableStatus.contains(originalBill.getStatus())) {
            canCancelBill = true;
        }
        return canCancelBill;
    }

    public boolean validatePaymentMethodData() {
        boolean error = false;
        if (getPaymentMethod() == PaymentMethod.Card) {
            if ((getPaymentMethodData() != null) && (getPaymentMethodData().getCreditCard() != null)) {
                String comment = getPaymentMethodData().getCreditCard().getComment();
                if (((comment == null) || comment.trim().isEmpty()) && configOptionApplicationController.getBooleanValueByKey("OPD Billing - CreditCard Comment is Mandatory", false)) {
                    JsfUtil.addErrorMessage("Please Enter a Credit Card Comment..");
                    error = true;
                }
            }
        } else {
            if (getPaymentMethod() == PaymentMethod.Cheque) {
                if ((getPaymentMethodData() != null) && (getPaymentMethodData().getCheque() != null)) {
                    String comment = getPaymentMethodData().getCheque().getComment();
                    if (((comment == null) || comment.trim().isEmpty()) && configOptionApplicationController.getBooleanValueByKey("OPD Billing - Cheque Comment is Mandatory", false)) {
                        JsfUtil.addErrorMessage("Please Enter a Cheque Comment..");
                        error = true;
                    }
                }
            } else {
                if (getPaymentMethod() == PaymentMethod.ewallet) {
                    if ((getPaymentMethodData() != null) && (getPaymentMethodData().getEwallet() != null)) {
                        String comment = getPaymentMethodData().getEwallet().getComment();
                        if (((comment == null) || comment.trim().isEmpty()) && configOptionApplicationController.getBooleanValueByKey("OPD Billing - E-Wallet Comment is Mandatory", false)) {
                            JsfUtil.addErrorMessage("Please Enter a E-Wallet Comment..");
                            error = true;
                        }
                    }
                } else {
                    if (getPaymentMethod() == PaymentMethod.Slip) {
                        if ((getPaymentMethodData() != null) && (getPaymentMethodData().getSlip() != null)) {
                            String comment = getPaymentMethodData().getSlip().getComment();
                            if (((comment == null) || comment.trim().isEmpty()) && configOptionApplicationController.getBooleanValueByKey("OPD Billing - Slip Comment is Mandatory", false)) {
                                JsfUtil.addErrorMessage("Please Enter a Slip Comment..");
                                error = true;
                            }
                        }
                    } else {
                        if (getPaymentMethod() == PaymentMethod.Credit) {
                            if ((getPaymentMethodData() != null) && (getPaymentMethodData().getCredit() != null)) {
                                String comment = getPaymentMethodData().getCredit().getComment();
                                if (((comment == null) || comment.trim().isEmpty()) && configOptionApplicationController.getBooleanValueByKey("OPD Billing - Credit Comment is Mandatory", false)) {
                                    JsfUtil.addErrorMessage("Please Enter a Credit Comment..");
                                    error = true;
                                }
                            }
                        }
                    }
                }
            }
        }
        return error;
    }

    // TODO(body: retention_calls_stubbed_member:createNotification)
    public void cancelOpdBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelOpdBill — see lower::lir's module docs");
    }

    public WebUserFacade getWebUserFacade() {
        return webUserFacade;
    }

    // TODO(body: retention_calls_stubbed_member:ejbApplication)
    public void approveCancellation() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveCancellation — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:ejbApplication)
    public List<Bill> getOpdBillsToApproveCancellation() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getOpdBillsToApproveCancellation — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:ejbApplication)
    public List<Bill> getBillsToApproveCancellation() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillsToApproveCancellation — see lower::lir's module docs");
    }

    public void setBillsToApproveCancellation(List<Bill> billsToApproveCancellation) {
        this.billsToApproveCancellation = billsToApproveCancellation;
    }

    public List<Bill> getBillsApproving() {
        return billsApproving;
    }

    public void setBillsApproving(List<Bill> billsApproving) {
        this.billsApproving = billsApproving;
    }

    private List<BillItem> cancelBillItems(Bill can) {
        List<BillItem> list = new ArrayList<>();
        for (BillItem nB : getBillItems()) {
            BillItem b = new BillItem();
            b.setBill(can);

            if (can.getBillType() != BillType.PaymentBill) {
                b.setItem(nB.getItem());
            } else {
                b.setReferanceBillItem(nB.getReferanceBillItem());
            }

            b.setNetValue(0 - nB.getNetValue());
            b.setGrossValue(0 - nB.getGrossValue());
            b.setRate(0 - nB.getRate());

            b.setCatId(nB.getCatId());
            b.setDeptId(nB.getDeptId());
            b.setInsId(nB.getInsId());
            b.setDiscount(nB.getDiscount());
            b.setQty(1.0);
            b.setRate(nB.getRate());

            b.setCreatedAt(new Date());
            b.setCreater(getSessionController().getLoggedUser());

            b.setPaidForBillFee(nB.getPaidForBillFee());

            billItemFacede.create(b);

//            cancelBillComponents(can, b);
            String sql = "Select bf From BillFee bf where bf.retired=false and bf.billItem.id=" + nB.getId();

            List<BillFee> originalBillFeesOfBillItem = getBillFeeFacade().findByJpql(sql);

            cancelBillFee(can, b, originalBillFeesOfBillItem);

            list.add(b);

        }

        return list;
    }

    private List<BillItem> cancelBillItems(Bill originalBill, Bill cancellationBill, List<Payment> ps) {
        List<BillItem> list = new ArrayList<>();
        for (BillItem nB : originalBill.getBillItems()) {
            BillItem b = new BillItem();
            b.setBill(cancellationBill);

            if (cancellationBill.getBillType() != BillType.PaymentBill) {
                b.setItem(nB.getItem());
            } else {
                b.setReferanceBillItem(nB.getReferanceBillItem());
            }

            b.setHospitalFee(0 - nB.getHospitalFee());
            b.setCollectingCentreFee(0 - nB.getCollectingCentreFee());
            b.setStaffFee(0 - nB.getStaffFee());
            b.setReagentFee(0 - nB.getReagentFee());
            b.setOtherFee(0 - nB.getOtherFee());

            b.setNetValue(0 - nB.getNetValue());
            b.setGrossValue(0 - nB.getGrossValue());
            b.setRate(0 - nB.getRate());
            b.setVat(0 - nB.getVat());
            b.setVatPlusNetValue(0 - nB.getVatPlusNetValue());

            b.setCatId(nB.getCatId());
            b.setDeptId(nB.getDeptId());
            b.setInsId(nB.getInsId());
            b.setDiscount(0 - nB.getDiscount());
            b.setQty(0 - nB.getQty());
            b.setRate(nB.getRate());

            b.setCreatedAt(new Date());
            b.setCreater(getSessionController().getLoggedUser());

            b.setPaidForBillFee(nB.getPaidForBillFee());

            billItemFacede.create(b);

            String sql = "Select bf From BillFee bf where bf.retired=false and bf.billItem.id=" + nB.getId();
            List<BillFee> tmp = getBillFeeFacade().findByJpql(sql);
            cancelBillFee(cancellationBill, b, tmp);
            list.add(b);

        }

        return list;
    }

    private void cancelBillFee(Bill cancellationProfessionalPaymentBill, BillItem cancellationProfessionalBillItem, List<BillFee> originalProfessionalPaymentFeesForBillItem) {
        for (BillFee originalProfessionalPaymentFeeForBillItem : originalProfessionalPaymentFeesForBillItem) {
            BillFee newCancellingBillFee = new BillFee();
            newCancellingBillFee.setFee(originalProfessionalPaymentFeeForBillItem.getFee());
            newCancellingBillFee.setPatienEncounter(originalProfessionalPaymentFeeForBillItem.getPatienEncounter());
            newCancellingBillFee.setPatient(originalProfessionalPaymentFeeForBillItem.getPatient());
            if (originalProfessionalPaymentFeeForBillItem.getReferenceBillFee() != null && newCancellingBillFee.getPatient() == null) {
                newCancellingBillFee.setPatient(originalProfessionalPaymentFeeForBillItem.getReferenceBillFee().getBill().getPatient());
            }
            newCancellingBillFee.setDepartment(originalProfessionalPaymentFeeForBillItem.getDepartment());
            newCancellingBillFee.setInstitution(originalProfessionalPaymentFeeForBillItem.getInstitution());
            newCancellingBillFee.setSpeciality(originalProfessionalPaymentFeeForBillItem.getSpeciality());
            newCancellingBillFee.setStaff(originalProfessionalPaymentFeeForBillItem.getStaff());

            newCancellingBillFee.setBill(cancellationProfessionalPaymentBill);
            newCancellingBillFee.setBillItem(cancellationProfessionalBillItem);
            newCancellingBillFee.setFeeValue(0 - originalProfessionalPaymentFeeForBillItem.getFeeValue());
            newCancellingBillFee.setFeeGrossValue(0 - originalProfessionalPaymentFeeForBillItem.getFeeGrossValue());
            newCancellingBillFee.setFeeDiscount(0 - originalProfessionalPaymentFeeForBillItem.getFeeDiscount());
            newCancellingBillFee.setSettleValue(0 - originalProfessionalPaymentFeeForBillItem.getSettleValue());
            newCancellingBillFee.setFeeVat(0 - originalProfessionalPaymentFeeForBillItem.getFeeVat());
            newCancellingBillFee.setFeeVatPlusValue(0 - originalProfessionalPaymentFeeForBillItem.getFeeVatPlusValue());
            // A reversal mirrors its original, so a doctor-collected fee stays out of the sums (#25731).
            newCancellingBillFee.setCollectedByDoctorAtBilling(originalProfessionalPaymentFeeForBillItem.isCollectedByDoctorAtBilling());

            newCancellingBillFee.setCreatedAt(new Date());
            newCancellingBillFee.setCreater(getSessionController().getLoggedUser());

            getBillFeeFacade().create(newCancellingBillFee);
        }
    }

    public boolean isShowAllBills() {
        return showAllBills;
    }

    public void setShowAllBills(boolean showAllBills) {
        this.showAllBills = showAllBills;
    }

    public void allBills() {
        showAllBills = true;
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public Long getSelectedBillId() {
        return selectedBillId;
    }

    public void setSelectedBillId(Long selectedBillId) {
        this.selectedBillId = selectedBillId;
    }

    public String navigateToCancelOpdBill() {
        if (com.divudi.adapters.out.legacy.core.util.CancellationBillCheck.refuse(getBill())) {
            return "";
        }
        if (bill == null) {
            JsfUtil.addErrorMessage("Nothing to cancel");
            return "";
        }

        // Initialize payment method data
        paymentMethodData = new PaymentMethodData();

        // Load original bill payments from batch bill and set default payment method
        if (bill.getBackwardReferenceBill() != null) {
            Bill batchBill = bill.getBackwardReferenceBill();
            billPayments = billBean.fetchBillPayments(batchBill);

            // Default payment method to batch bill's payment method
            if (batchBill.getPaymentMethod() != null) {
                paymentMethod = batchBill.getPaymentMethod();
            } else if (configOptionApplicationController.getBooleanValueByKey("Set the Original Bill PaymentMethod to Cancelation Bill")) {
                boolean moreThanOneIndividualBillsForTheBatchBillOfThisIndividualBill = billService.hasMultipleIndividualBillsForBatchBillOfThisIndividualBill(bill);
                if (moreThanOneIndividualBillsForTheBatchBillOfThisIndividualBill) {
                    paymentMethod = bill.getPaymentMethod();
                } else {
                    paymentMethod = null;
                }
            } else {
                paymentMethod = PaymentMethod.Cash;
            }

            // Initialize payment method data from original payments
            if (billPayments != null && !billPayments.isEmpty()) {
                initializePaymentDataFromOriginalPayments(billPayments);
            }

            // Load and store original payment details for UI compatibility (card picker, etc.)
            loadOriginalPaymentDetails();
        } else {
            // Fallback if no batch bill
            paymentMethod = PaymentMethod.Cash;
        }

        createBillItemsAndBillFees();

        boolean flag = billController.checkBillValues(bill);
        bill.setTransError(flag);
        printPreview = false;
        return "/opd/bill_cancel?faces-redirect=true";
    }

    private void createBillItemsAndBillFees() {
        String sql = "";
        HashMap hm = new HashMap();
        sql = "SELECT b FROM BillItem b"
                + "  WHERE b.retired=false "
                + " and b.bill=:b";
        hm.put("b", getBillSearch());
        billItems = billItemFacede.findByJpql(sql, hm);

        for (BillItem bi : billItems) {
            sql = "SELECT bi FROM BillItem bi where bi.retired=false and bi.referanceBillItem.id=" + bi.getId();
            BillItem rbi = getBillItemFacade().findFirstByJpql(sql);

            if (rbi != null) {
                bi.setTransRefund(true);
            } else {
                bi.setTransRefund(false);
            }
        }
    }

    private void initializePaymentDataFromOriginalPayments(List<Payment> originalPayments) {
        System.out.println("=== initializePaymentDataFromOriginalPayments() CALLED ===");
        System.out.println("User selected paymentMethod: " + this.paymentMethod);
        System.out.println("Original payments count: " + (originalPayments != null ? originalPayments.size() : 0));

        if (originalPayments == null || originalPayments.isEmpty()) {
            System.out.println("initializePaymentDataFromOriginalPayments: No original payments to process");
            return;
        }

        // For single payment method
        if (originalPayments.size() == 1) {
            Payment originalPayment = originalPayments.get(0);
            paymentMethod = originalPayment.getPaymentMethod();

            // Initialize paymentMethodData based on payment method (using absolute values for UI display)
            switch (originalPayment.getPaymentMethod()) {
                case Cash:
                    getPaymentMethodData().getCash().setTotalValue(Math.abs(bill.getNetTotal()));
                    break;
                case Card:
                    getPaymentMethodData().getCreditCard().setInstitution(originalPayment.getBank());
                    getPaymentMethodData().getCreditCard().setNo(originalPayment.getCreditCardRefNo());
                    getPaymentMethodData().getCreditCard().setComment(originalPayment.getComments());
                    getPaymentMethodData().getCreditCard().setTotalValue(Math.abs(bill.getNetTotal()));
                    break;
                case Cheque:
                    getPaymentMethodData().getCheque().setInstitution(originalPayment.getBank());
                    getPaymentMethodData().getCheque().setDate(originalPayment.getChequeDate());
                    getPaymentMethodData().getCheque().setNo(originalPayment.getChequeRefNo());
                    getPaymentMethodData().getCheque().setComment(originalPayment.getComments());
                    getPaymentMethodData().getCheque().setTotalValue(Math.abs(bill.getNetTotal()));
                    break;
                case Slip:
                    getPaymentMethodData().getSlip().setInstitution(originalPayment.getBank());
                    getPaymentMethodData().getSlip().setDate(originalPayment.getPaymentDate());
                    getPaymentMethodData().getSlip().setReferenceNo(originalPayment.getReferenceNo());
                    getPaymentMethodData().getSlip().setComment(originalPayment.getComments());
                    getPaymentMethodData().getSlip().setTotalValue(Math.abs(bill.getNetTotal()));
                    break;
                case ewallet:
                    getPaymentMethodData().getEwallet().setInstitution(eWalletProvider(originalPayment));
                    getPaymentMethodData().getEwallet().setReferenceNo(originalPayment.getReferenceNo());
                    getPaymentMethodData().getEwallet().setNo(originalPayment.getReferenceNo());
                    getPaymentMethodData().getEwallet().setReferralNo(originalPayment.getPolicyNo());
                    getPaymentMethodData().getEwallet().setTotalValue(Math.abs(bill.getNetTotal()));
                    getPaymentMethodData().getEwallet().setComment(originalPayment.getComments());
                    break;
                case PatientDeposit:
                    getPaymentMethodData().getPatient_deposit().setTotalValue(Math.abs(bill.getNetTotal()));
                    getPaymentMethodData().getPatient_deposit().setPatient(bill.getPatient());
                    getPaymentMethodData().getPatient_deposit().setComment(originalPayment.getComments());
                    break;
                case Credit:
                    getPaymentMethodData().getCredit().setInstitution(originalPayment.getCreditCompany());
                    getPaymentMethodData().getCredit().setReferenceNo(originalPayment.getReferenceNo());
                    getPaymentMethodData().getCredit().setReferralNo(originalPayment.getPolicyNo());
                    getPaymentMethodData().getCredit().setComment(originalPayment.getComments());
                    getPaymentMethodData().getCredit().setTotalValue(Math.abs(bill.getNetTotal()));
                    break;
                case Staff:
                    com.divudi.core.entity.Staff staffForCredit = originalPayment.getToStaff();
                    if (staffForCredit == null && bill != null) {
                        staffForCredit = bill.getToStaff();
                    }
                    getPaymentMethodData().getStaffCredit().setToStaff(staffForCredit);
                    getPaymentMethodData().getStaffCredit().setComment(originalPayment.getComments());
                    getPaymentMethodData().getStaffCredit().setTotalValue(Math.abs(bill.getNetTotal()));
                    break;
                case Staff_Welfare:
                    com.divudi.core.entity.Staff staffForWelfare = originalPayment.getToStaff();
                    if (staffForWelfare == null && bill != null) {
                        staffForWelfare = bill.getToStaff();
                    }
                    getPaymentMethodData().getStaffWelfare().setToStaff(staffForWelfare);
                    getPaymentMethodData().getStaffWelfare().setComment(originalPayment.getComments());
                    getPaymentMethodData().getStaffWelfare().setTotalValue(Math.abs(bill.getNetTotal()));
                    break;
                case OnlineSettlement:
                    getPaymentMethodData().getOnlineSettlement().setInstitution(originalPayment.getBank() != null ? originalPayment.getBank() : originalPayment.getInstitution());
                    getPaymentMethodData().getOnlineSettlement().setReferenceNo(originalPayment.getReferenceNo());
                    getPaymentMethodData().getOnlineSettlement().setDate(originalPayment.getPaymentDate());
                    getPaymentMethodData().getOnlineSettlement().setComment(originalPayment.getComments());
                    getPaymentMethodData().getOnlineSettlement().setTotalValue(Math.abs(bill.getNetTotal()));
                    break;
                default:
                    // For any other payment method, just set the total value
                    break;
            }
        } else {
            // Multiple payments - check if user selected a specific payment method that exists
            System.out.println("initializePaymentDataFromOriginalPayments: Multiple payments detected");

            // Check if user selected a specific payment method (not MultiplePaymentMethods) that exists in original payments
            if (this.paymentMethod != null && this.paymentMethod != PaymentMethod.MultiplePaymentMethods) {
                Payment matchingPayment = null;

                // Find the payment that matches user's selected method
                for (Payment payment : originalPayments) {
                    PaymentMethod actualPaymentMethod = getActualPaymentMethod(payment);
                    if (this.paymentMethod == actualPaymentMethod) {
                        matchingPayment = payment;
                        System.out.println("initializePaymentDataFromOriginalPayments: Found matching payment for " + this.paymentMethod);
                        break;
                    }
                }

                if (matchingPayment != null) {
                    // User selected a specific payment method that exists - initialize only that payment method
                    System.out.println("initializePaymentDataFromOriginalPayments: Initializing " + this.paymentMethod + " payment data");
                    initializeSinglePaymentMethodData(matchingPayment);
                    return; // Don't override to MultiplePaymentMethods
                } else {
                    System.out.println("initializePaymentDataFromOriginalPayments: User's selected payment method " + this.paymentMethod + " not found in original payments");
                }
            }

            // User either selected MultiplePaymentMethods explicitly OR selected a method not in original payments
            // Fall back to MultiplePaymentMethods behavior
            System.out.println("initializePaymentDataFromOriginalPayments: Using MultiplePaymentMethods");
            paymentMethod = PaymentMethod.MultiplePaymentMethods;

            // Initialize multiple payment method structure with original payment details
            getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().clear();

            for (Payment originalPayment : originalPayments) {
                ComponentDetail cd = new ComponentDetail();
                cd.setPaymentMethod(originalPayment.getPaymentMethod());

                // Set payment details based on method - use absolute value for UI display
                double refundAmount = Math.abs(originalPayment.getPaidValue());

                switch (originalPayment.getPaymentMethod()) {
                    case Cash:
                        cd.getPaymentMethodData().getCash().setTotalValue(refundAmount);
                        break;
                    case Card:
                        cd.getPaymentMethodData().getCreditCard().setInstitution(originalPayment.getBank());
                        cd.getPaymentMethodData().getCreditCard().setNo(originalPayment.getCreditCardRefNo());
                        cd.getPaymentMethodData().getCreditCard().setComment(originalPayment.getComments());
                        cd.getPaymentMethodData().getCreditCard().setTotalValue(refundAmount);
                        break;
                    case Cheque:
                        cd.getPaymentMethodData().getCheque().setInstitution(originalPayment.getBank());
                        cd.getPaymentMethodData().getCheque().setDate(originalPayment.getChequeDate());
                        cd.getPaymentMethodData().getCheque().setNo(originalPayment.getChequeRefNo());
                        cd.getPaymentMethodData().getCheque().setComment(originalPayment.getComments());
                        cd.getPaymentMethodData().getCheque().setTotalValue(refundAmount);
                        break;
                    case Slip:
                        cd.getPaymentMethodData().getSlip().setInstitution(originalPayment.getBank());
                        cd.getPaymentMethodData().getSlip().setDate(originalPayment.getPaymentDate() != null ? originalPayment.getPaymentDate() : originalPayment.getRealizedAt());
                        cd.getPaymentMethodData().getSlip().setReferenceNo(originalPayment.getReferenceNo());
                        cd.getPaymentMethodData().getSlip().setComment(originalPayment.getComments());
                        cd.getPaymentMethodData().getSlip().setTotalValue(refundAmount);
                        break;
                    case ewallet:
                        cd.getPaymentMethodData().getEwallet().setInstitution(eWalletProvider(originalPayment));
                        cd.getPaymentMethodData().getEwallet().setReferenceNo(originalPayment.getReferenceNo());
                        cd.getPaymentMethodData().getEwallet().setNo(originalPayment.getReferenceNo());
                        cd.getPaymentMethodData().getEwallet().setReferralNo(originalPayment.getPolicyNo());
                        cd.getPaymentMethodData().getEwallet().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getEwallet().setComment(originalPayment.getComments());
                        break;
                    case PatientDeposit:
                        cd.getPaymentMethodData().getPatient_deposit().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getPatient_deposit().setPatient(bill.getPatient());
                        cd.getPaymentMethodData().getPatient_deposit().setComment(originalPayment.getComments());
                        break;
                    case Credit:
                        cd.getPaymentMethodData().getCredit().setInstitution(originalPayment.getCreditCompany());
                        cd.getPaymentMethodData().getCredit().setReferenceNo(originalPayment.getReferenceNo());
                        cd.getPaymentMethodData().getCredit().setReferralNo(originalPayment.getPolicyNo());
                        cd.getPaymentMethodData().getCredit().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getCredit().setComment(originalPayment.getComments());
                        break;
                    case Staff:
                        com.divudi.core.entity.Staff staffForCredit = originalPayment.getToStaff();
                        if (staffForCredit == null && bill != null) {
                            staffForCredit = bill.getToStaff();
                        }
                        cd.getPaymentMethodData().getStaffCredit().setToStaff(staffForCredit);
                        cd.getPaymentMethodData().getStaffCredit().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getStaffCredit().setComment(originalPayment.getComments());
                        break;
                    case Staff_Welfare:
                        com.divudi.core.entity.Staff staffForWelfare = originalPayment.getToStaff();
                        if (staffForWelfare == null && bill != null) {
                            staffForWelfare = bill.getToStaff();
                        }
                        cd.getPaymentMethodData().getStaffWelfare().setToStaff(staffForWelfare);
                        cd.getPaymentMethodData().getStaffWelfare().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getStaffWelfare().setComment(originalPayment.getComments());
                        break;
                    case OnlineSettlement:
                        cd.getPaymentMethodData().getOnlineSettlement().setInstitution(originalPayment.getBank() != null ? originalPayment.getBank() : originalPayment.getInstitution());
                        cd.getPaymentMethodData().getOnlineSettlement().setReferenceNo(originalPayment.getReferenceNo());
                        cd.getPaymentMethodData().getOnlineSettlement().setDate(originalPayment.getPaymentDate());
                        cd.getPaymentMethodData().getOnlineSettlement().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getOnlineSettlement().setComment(originalPayment.getComments());
                        break;
                    default:
                        // For any other payment method, just set the total value
                        break;
                }

                // Add this component detail to the multiple payment method structure
                getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().add(cd);
            }
        }
    }

    private void initializeSinglePaymentMethodData(Payment payment) {
        if (payment == null) {
            System.out.println("initializeSinglePaymentMethodData: Payment is null");
            return;
        }

        PaymentMethod actualPaymentMethod = getActualPaymentMethod(payment);
        System.out.println("initializeSinglePaymentMethodData: Initializing " + actualPaymentMethod + " with amount " + payment.getPaidValue());

        // Initialize paymentMethodData based on payment method (using absolute values for UI display)
        switch (actualPaymentMethod) {
            case Cash:
                getPaymentMethodData().getCash().setTotalValue(Math.abs(bill.getNetTotal()));
                break;
            case Card:
                getPaymentMethodData().getCreditCard().setInstitution(payment.getBank());
                getPaymentMethodData().getCreditCard().setNo(payment.getCreditCardRefNo());
                getPaymentMethodData().getCreditCard().setReferenceNo(payment.getReferenceNo());
                getPaymentMethodData().getCreditCard().setComment(payment.getComments());
                getPaymentMethodData().getCreditCard().setTotalValue(Math.abs(bill.getNetTotal()));
                System.out.println("initializeSinglePaymentMethodData: Card data - Bank: " + (payment.getBank() != null ? payment.getBank().getName() : "null")
                        + ", Ref: " + payment.getReferenceNo() + ", Amount: " + Math.abs(bill.getNetTotal()));
                break;
            case Cheque:
                getPaymentMethodData().getCheque().setInstitution(payment.getBank());
                getPaymentMethodData().getCheque().setDate(payment.getChequeDate());
                getPaymentMethodData().getCheque().setNo(payment.getChequeRefNo());
                getPaymentMethodData().getCheque().setComment(payment.getComments());
                getPaymentMethodData().getCheque().setTotalValue(Math.abs(bill.getNetTotal()));
                break;
            case Slip:
                getPaymentMethodData().getSlip().setInstitution(payment.getBank());
                getPaymentMethodData().getSlip().setDate(payment.getPaymentDate());
                getPaymentMethodData().getSlip().setReferenceNo(payment.getReferenceNo());
                getPaymentMethodData().getSlip().setComment(payment.getComments());
                getPaymentMethodData().getSlip().setTotalValue(Math.abs(bill.getNetTotal()));
                break;
            case ewallet:
                getPaymentMethodData().getEwallet().setInstitution(eWalletProvider(payment));
                getPaymentMethodData().getEwallet().setReferenceNo(payment.getReferenceNo());
                getPaymentMethodData().getEwallet().setNo(payment.getReferenceNo());
                getPaymentMethodData().getEwallet().setReferralNo(payment.getPolicyNo());
                getPaymentMethodData().getEwallet().setTotalValue(Math.abs(bill.getNetTotal()));
                getPaymentMethodData().getEwallet().setComment(payment.getComments());
                break;
            case PatientDeposit:
                getPaymentMethodData().getPatient_deposit().setTotalValue(Math.abs(bill.getNetTotal()));
                getPaymentMethodData().getPatient_deposit().setPatient(bill.getPatient());
                getPaymentMethodData().getPatient_deposit().setComment(payment.getComments());
                break;
            case Credit:
                getPaymentMethodData().getCredit().setInstitution(payment.getCreditCompany());
                getPaymentMethodData().getCredit().setReferenceNo(payment.getReferenceNo());
                getPaymentMethodData().getCredit().setReferralNo(payment.getPolicyNo());
                getPaymentMethodData().getCredit().setComment(payment.getComments());
                getPaymentMethodData().getCredit().setTotalValue(Math.abs(bill.getNetTotal()));
                break;
            case Staff:
                com.divudi.core.entity.Staff staffForCredit = payment.getToStaff();
                if (staffForCredit == null && bill != null) {
                    staffForCredit = bill.getToStaff();
                }
                getPaymentMethodData().getStaffCredit().setToStaff(staffForCredit);
                getPaymentMethodData().getStaffCredit().setComment(payment.getComments());
                getPaymentMethodData().getStaffCredit().setTotalValue(Math.abs(bill.getNetTotal()));
                break;
            case Staff_Welfare:
                com.divudi.core.entity.Staff staffForWelfare = payment.getToStaff();
                if (staffForWelfare == null && bill != null) {
                    staffForWelfare = bill.getToStaff();
                }
                getPaymentMethodData().getStaffWelfare().setToStaff(staffForWelfare);
                getPaymentMethodData().getStaffWelfare().setComment(payment.getComments());
                getPaymentMethodData().getStaffWelfare().setTotalValue(Math.abs(bill.getNetTotal()));
                break;
            case OnlineSettlement:
                getPaymentMethodData().getOnlineSettlement().setInstitution(payment.getBank() != null ? payment.getBank() : payment.getInstitution());
                getPaymentMethodData().getOnlineSettlement().setReferenceNo(payment.getReferenceNo());
                getPaymentMethodData().getOnlineSettlement().setDate(payment.getPaymentDate());
                getPaymentMethodData().getOnlineSettlement().setComment(payment.getComments());
                getPaymentMethodData().getOnlineSettlement().setTotalValue(Math.abs(bill.getNetTotal()));
                break;
            default:
                // For any other payment method, just set the total value
                System.out.println("initializeSinglePaymentMethodData: Unhandled payment method: " + actualPaymentMethod);
                break;
        }

        System.out.println("initializeSinglePaymentMethodData: Successfully initialized " + actualPaymentMethod + " payment data");
    }

    private void applyRefundSignToPaymentData() {
        if (paymentMethodData == null) {
            return;
        }

        // Handle multiple payment methods
        if (paymentMethod == PaymentMethod.MultiplePaymentMethods) {
            if (paymentMethodData.getPaymentMethodMultiple() != null
                    && paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() != null) {
                for (ComponentDetail cd : paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
                    if (cd.getPaymentMethodData() != null) {
                        applyRefundSignToSinglePaymentMethodData(cd.getPaymentMethodData());
                    }
                }
            }
        } else {
            // Handle single payment method
            applyRefundSignToSinglePaymentMethodData(paymentMethodData);
        }
    }

    private void applyRefundSignToSinglePaymentMethodData(PaymentMethodData pmd) {
        if (pmd == null) {
            return;
        }

        // Apply negative sign to each payment method's total value
        if (pmd.getCash() != null && pmd.getCash().getTotalValue() != 0) {
            pmd.getCash().setTotalValue(-Math.abs(pmd.getCash().getTotalValue()));
        }
        if (pmd.getCreditCard() != null && pmd.getCreditCard().getTotalValue() != 0) {
            pmd.getCreditCard().setTotalValue(-Math.abs(pmd.getCreditCard().getTotalValue()));
        }
        if (pmd.getCheque() != null && pmd.getCheque().getTotalValue() != 0) {
            pmd.getCheque().setTotalValue(-Math.abs(pmd.getCheque().getTotalValue()));
        }
        if (pmd.getSlip() != null && pmd.getSlip().getTotalValue() != 0) {
            pmd.getSlip().setTotalValue(-Math.abs(pmd.getSlip().getTotalValue()));
        }
        if (pmd.getEwallet() != null && pmd.getEwallet().getTotalValue() != 0) {
            pmd.getEwallet().setTotalValue(-Math.abs(pmd.getEwallet().getTotalValue()));
        }
        if (pmd.getPatient_deposit() != null && pmd.getPatient_deposit().getTotalValue() != 0) {
            pmd.getPatient_deposit().setTotalValue(-Math.abs(pmd.getPatient_deposit().getTotalValue()));
        }
        if (pmd.getCredit() != null && pmd.getCredit().getTotalValue() != 0) {
            pmd.getCredit().setTotalValue(-Math.abs(pmd.getCredit().getTotalValue()));
        }
        if (pmd.getStaffCredit() != null && pmd.getStaffCredit().getTotalValue() != 0) {
            pmd.getStaffCredit().setTotalValue(-Math.abs(pmd.getStaffCredit().getTotalValue()));
        }
        if (pmd.getStaffWelfare() != null && pmd.getStaffWelfare().getTotalValue() != 0) {
            pmd.getStaffWelfare().setTotalValue(-Math.abs(pmd.getStaffWelfare().getTotalValue()));
        }
        if (pmd.getOnlineSettlement() != null && pmd.getOnlineSettlement().getTotalValue() != 0) {
            pmd.getOnlineSettlement().setTotalValue(-Math.abs(pmd.getOnlineSettlement().getTotalValue()));
        }
    }

    public boolean chackRefundORCancelBill(Bill bill) {
        return CommonFunctions.dateAfter24Hours(bill.getCreatedAt()).after(new Date());
    }

    public String navigateToViewCancallationOpdBill() {
        if (viewingBill == null) {
            JsfUtil.addErrorMessage("Nothing to cancel");
            return "";
        }
        return "/opd/view/cancelled_opd_bill?faces-redirect=true";
    }

    public List<BillEntry> getBillEntrys() {
        return billEntrys;
    }

    public void setBillEntrys(List<BillEntry> billEntrys) {
        this.billEntrys = billEntrys;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public double getRefundAmount() {
        return refundAmount;
    }

    public void setRefundAmount(double refundAmount) {
        this.refundAmount = refundAmount;
    }

    public WebUserController getWebUserController() {
        return webUserController;
    }

    public void setWebUserController(WebUserController webUserController) {
        this.webUserController = webUserController;
    }

    public Bill getBillForCancel() {
        return billForCancel;
    }

    public void setBillForCancel(Bill billForCancel) {
        this.billForCancel = billForCancel;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public List<BillItem> getTempbillItems() {
        if (tempbillItems == null) {
            tempbillItems = new ArrayList<>();
        }
        return tempbillItems;
    }

    public void setTempbillItems(List<BillItem> tempbillItems) {
        this.tempbillItems = tempbillItems;
    }

    public void resetLists() {
        recreateModel();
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

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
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

    public ItemBatchFacade getItemBatchFacade() {
        return itemBatchFacade;
    }

    public void setItemBatchFacade(ItemBatchFacade itemBatchFacade) {
        this.itemBatchFacade = itemBatchFacade;
    }

    public List<Bill> getFilteredBill() {
        return filteredBill;
    }

    public void setFilteredBill(List<Bill> filteredBill) {
        this.filteredBill = filteredBill;
    }

    public PharmacyPreSettleController getPharmacyPreSettleController() {
        return pharmacyPreSettleController;
    }

    public void setPharmacyPreSettleController(PharmacyPreSettleController pharmacyPreSettleController) {
        this.pharmacyPreSettleController = pharmacyPreSettleController;
    }

    public BillType getBillType() {
        return billType;
    }

    public void setBillType(BillType billType) {
        this.billType = billType;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public Bill getBillSearch() {
        return bill;
    }

    public Institution getCreditCompany() {
        if (getBillSearch().getPatientEncounter() == null) {
            creditCompany = getBillSearch().getCreditCompany();
        } else {
            creditCompany = getBillSearch().getPatientEncounter().getCreditCompany();
        }
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public StaffService getStaffBean() {
        return staffBean;
    }

    public void setStaffBean(StaffService staffBean) {
        this.staffBean = staffBean;
    }

    public BillController getBillController() {
        return billController;
    }

    public void setBillController(BillController billController) {
        this.billController = billController;
    }

    public PatientInvestigationController getPatientInvestigationController() {
        return patientInvestigationController;
    }

    public void setPatientInvestigationController(PatientInvestigationController patientInvestigationController) {
        this.patientInvestigationController = patientInvestigationController;
    }

    public List<BillItem> getBillItemList() {
        return billItemList;
    }

    public void setBillItemList(List<BillItem> billItemList) {
        this.billItemList = billItemList;
    }

    public OpdPreSettleController getOpdPreSettleController() {
        return opdPreSettleController;
    }

    public void setOpdPreSettleController(OpdPreSettleController opdPreSettleController) {
        this.opdPreSettleController = opdPreSettleController;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Department getDepartment() {
        if (department == null) {
            sessionController.getLoggedUser().getDepartment();
        }
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public BillClassType getBillClassType() {
        return billClassType;
    }

    public void setBillClassType(BillClassType billClassType) {
        this.billClassType = billClassType;
    }

    public EmailFacade getEmailFacade() {
        return emailFacade;
    }

    public SecurityController getSecurityController() {
        return securityController;
    }

    public BillLight getBillLight() {
        return billLight;
    }

    public void setBillLight(BillLight billLight) {
        bill = billFacade.find(billLight.getId());
        this.billLight = billLight;
    }

    @Override
    public PaymentMethodData getPaymentMethodData() {
        if (paymentMethodData == null) {
            paymentMethodData = new PaymentMethodData();
        }
        return paymentMethodData;
    }

    @Override
    public void setPaymentMethodData(PaymentMethodData paymentMethodData) {
        this.paymentMethodData = paymentMethodData;
    }

    private void initializePaymentMethodData() {
        try {
            System.out.println("initializePaymentMethodData: Initializing for " + this.paymentMethod);

            // Convert stored ComponentDetail objects back to Payment entities for compatibility
            if (originalPaymentDetails != null && !originalPaymentDetails.isEmpty()) {
                List<Payment> paymentEntities = new ArrayList<>();

                for (ComponentDetail cd : originalPaymentDetails) {
                    Payment payment = new Payment();
                    payment.setPaymentMethod(cd.getPaymentMethod());
                    payment.setPaidValue(cd.getTotalValue());
                    payment.setComments(cd.getComment());
                    payment.setReferenceNo(cd.getReferenceNo());
                    payment.setPaymentDate(cd.getDate());
                    payment.setBank(cd.getInstitution());

                    paymentEntities.add(payment);
                }

                // Use existing method with converted payment entities
                initializePaymentDataFromOriginalPayments(paymentEntities);

                System.out.println("initializePaymentMethodData: Used stored payment details");
            } else {
                System.out.println("initializePaymentMethodData: No stored payment details available");
            }
        } catch (Exception e) {
            System.out.println("Error initializing payment method data: " + e.getMessage());
            e.printStackTrace();
        }
    }

    @Override
    public double calculatRemainForMultiplePaymentTotal() {
        if (bill == null) {
            return 0.0;
        }

        double total = Math.abs(bill.getNetTotal());
        double multiplePaymentMethodTotalValue = 0;

        if (paymentMethod == PaymentMethod.MultiplePaymentMethods && paymentMethodData != null) {
            if (paymentMethodData.getPaymentMethodMultiple() != null
                    && paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() != null) {
                for (com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail cd
                        : paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
                    multiplePaymentMethodTotalValue += Math.abs(cd.getTotalValue());
                }
            }
        }

        return total - multiplePaymentMethodTotalValue;
    }

    @Override
    public void recieveRemainAmountAutomatically() {
        double remainAmount = calculatRemainForMultiplePaymentTotal();

        if (paymentMethod == PaymentMethod.MultiplePaymentMethods && paymentMethodData != null) {
            if (paymentMethodData.getPaymentMethodMultiple() != null
                    && paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() != null) {
                int arrSize = paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().size();
                if (arrSize == 0) {
                    return;
                }

                com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail pm
                        = paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().get(arrSize - 1);

                if (pm.getPaymentMethod() == PaymentMethod.Cash) {
                    pm.getPaymentMethodData().getCash().setTotalValue(remainAmount);
                } else if (pm.getPaymentMethod() == PaymentMethod.Card) {
                    pm.getPaymentMethodData().getCreditCard().setTotalValue(remainAmount);
                } else if (pm.getPaymentMethod() == PaymentMethod.Cheque) {
                    pm.getPaymentMethodData().getCheque().setTotalValue(remainAmount);
                } else if (pm.getPaymentMethod() == PaymentMethod.Slip) {
                    pm.getPaymentMethodData().getSlip().setTotalValue(remainAmount);
                } else if (pm.getPaymentMethod() == PaymentMethod.ewallet) {
                    pm.getPaymentMethodData().getEwallet().setTotalValue(remainAmount);
                } else if (pm.getPaymentMethod() == PaymentMethod.Credit) {
                    pm.getPaymentMethodData().getCredit().setTotalValue(remainAmount);
                } else if (pm.getPaymentMethod() == PaymentMethod.Staff) {
                    pm.getPaymentMethodData().getStaffCredit().setTotalValue(remainAmount);
                } else if (pm.getPaymentMethod() == PaymentMethod.Staff_Welfare) {
                    pm.getPaymentMethodData().getStaffWelfare().setTotalValue(remainAmount);
                }
            }
        }
    }

    public List<PaymentMethod> getPaymentMethods() {
        return paymentMethods;
    }

    public void setPaymentMethods(List<PaymentMethod> paymentMethods) {
        this.paymentMethods = paymentMethods;
    }

    public List<Bill> getViewingReferanceBills() {
        return viewingReferanceBills;
    }

    public void setViewingReferanceBills(List<Bill> viewingReferanceBills) {
        this.viewingReferanceBills = viewingReferanceBills;
    }

    public List<PharmaceuticalBillItem> getViewingPharmaceuticalBillItems() {
        return viewingPharmaceuticalBillItems;
    }

    public void setViewingPharmaceuticalBillItems(List<PharmaceuticalBillItem> viewingPharmaceuticalBillItems) {
        this.viewingPharmaceuticalBillItems = viewingPharmaceuticalBillItems;
    }

    public List<PatientInvestigation> getViewingPatientInvestigations() {
        return viewingPatientInvestigations;
    }

    public void setViewingPatientInvestigations(List<PatientInvestigation> viewingPatientInvestigations) {
        this.viewingPatientInvestigations = viewingPatientInvestigations;
    }

    public boolean isDuplicate() {
        return duplicate;
    }

    public void setDuplicate(boolean duplicate) {
        this.duplicate = duplicate;
    }

    public int getBillItemSize() {
        return billItemSize;
    }

    public void setBillItemSize(int billItemSize) {
        this.billItemSize = billItemSize;
    }

    private void updateBatchBillFinancialFieldsForIndividualCancellation(Bill individualBill, Bill cancellationBill) {
        // Validate inputs
        if (individualBill == null) {
            throw new IllegalArgumentException("Individual bill cannot be null");
        }

        if (cancellationBill == null) {
            throw new IllegalArgumentException("Cancellation bill cannot be null");
        }

        Bill batchBill = individualBill.getBackwardReferenceBill();

        // Not all individual bills have batch bills (e.g., direct OPD bills)
        if (batchBill == null) {
            return;
        }

        // Only update balance for Credit payment method bills
        if (batchBill.getPaymentMethod() != PaymentMethod.Credit) {
            return;
        }

        // Validate numeric fields
        if (cancellationBill.getNetTotal() == 0.0) {
            throw new IllegalStateException("Cancellation bill net total is invalid");
        }

        // Refresh batch bill from database to ensure latest data and trigger optimistic locking
        batchBill = billFacade.find(batchBill.getId());

        if (batchBill == null) {
            throw new IllegalStateException("Batch bill not found in database");
        }

        // Calculate refund amount (always positive)
        double refundAmount = Math.abs(cancellationBill.getNetTotal());

        // Validate refund amount doesn't exceed original batch bill total
        if (refundAmount > batchBill.getNetTotal()) {
            throw new IllegalStateException(
                    String.format("CRITICAL: Refund amount (%.2f) exceeds batch bill total (%.2f). "
                            + "Batch Bill: %s, Individual Bill: %s",
                            refundAmount, batchBill.getNetTotal(),
                            batchBill.getInsId(), individualBill.getInsId())
            );
        }

        // Store old values for audit trail
        double oldBalance = batchBill.getBalance();
        double oldPaidAmount = batchBill.getPaidAmount();
        double oldRefundAmount = batchBill.getRefundAmount();

        // Update refundAmount - add the return amount
        batchBill.setRefundAmount(batchBill.getRefundAmount() + refundAmount);

        // paidAmount is left unchanged: it records settlements only. Due = netTotal - refundAmount - paidAmount,
        // the same definition the OPD Due Search uses, so the balance below agrees with it (#16982).

        // Update balance (due amount) - deduct the return amount (only if balance > 0)
        if (batchBill.getBalance() > 0) {
            batchBill.setBalance(Math.max(0d, batchBill.getBalance() - refundAmount));
        }

        try {
            // Save the updated bill
            billFacade.edit(batchBill);
            // Create audit log entry after successful update (commented out - needs auditEventApplicationController)
            // TODO: Add audit trail logging when auditEventApplicationController is available
            /*
            auditEventApplicationController.logAuditEvent(
            "Individual Bill Cancellation - Batch Bill Balance Adjustment",
            String.format(
            "Batch Bill: %s | Individual Bill: %s | Cancellation Bill: %s | " +
            "Old Balance: %.2f → New Balance: %.2f | Refund: +%.2f | " +
            "Old Paid: %.2f → New Paid: %.2f | Old Refund: %.2f → New Refund: %.2f | " +
            "Adjusted By: %s",
            batchBill.getInsId(),
            individualBill.getInsId(),
            cancellationBill.getInsId(),
            oldBalance, batchBill.getBalance(),
            refundAmount,
            oldPaidAmount, batchBill.getPaidAmount(),
            oldRefundAmount, batchBill.getRefundAmount(),
            sessionController.getLoggedUser().getName()
            ),
            batchBill
            );
             */
            // Create audit log entry after successful update (commented out - needs auditEventApplicationController)
            // TODO: Add audit trail logging when auditEventApplicationController is available
            /*
            auditEventApplicationController.logAuditEvent(
                "Individual Bill Cancellation - Batch Bill Balance Adjustment",
                String.format(
                    "Batch Bill: %s | Individual Bill: %s | Cancellation Bill: %s | " +
                    "Old Balance: %.2f → New Balance: %.2f | Refund: +%.2f | " +
                    "Old Paid: %.2f → New Paid: %.2f | Old Refund: %.2f → New Refund: %.2f | " +
                    "Adjusted By: %s",
                    batchBill.getInsId(),
                    individualBill.getInsId(),
                    cancellationBill.getInsId(),
                    oldBalance, batchBill.getBalance(),
                    refundAmount,
                    oldPaidAmount, batchBill.getPaidAmount(),
                    oldRefundAmount, batchBill.getRefundAmount(),
                    sessionController.getLoggedUser().getName()
                ),
                batchBill
            );
             */

        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error updating batch bill balance: " + e.getMessage());
            e.printStackTrace();
            // Don't re-throw to prevent cancellation from failing completely
            // The individual bill cancellation should still succeed
        }
    }

    public void copyPaymentMethodData(ComponentDetail originalPm) {
        System.out.println("=== copyPaymentMethodData() CALLED ===");
        System.out.println("originalPm: " + (originalPm != null ? originalPm.getPaymentMethod() + " - " + originalPm.getTotalValue() : "null"));

        if (originalPm == null) {
            System.out.println("ERROR: originalPm is null!");
            JsfUtil.addErrorMessage("No payment method data to copy");
            return;
        }

        try {
            // Initialize paymentMethodData if null
            if (this.paymentMethodData == null) {
                this.paymentMethodData = new PaymentMethodData();
            }

            // Copy the payment method data from original component based on payment method type
            PaymentMethod pmType = originalPm.getPaymentMethod();

            switch (pmType) {
                case Card:
                    copyCardPaymentData(originalPm);
                    break;
                case ewallet:
                    copyEwalletPaymentData(originalPm);
                    break;
                case Cheque:
                    copyChequePaymentData(originalPm);
                    break;
                case Slip:
                    copySlipPaymentData(originalPm);
                    break;
                default:
                    // For other payment methods, copy basic data
                    copyBasicPaymentData(originalPm);
                    break;
            }

            System.out.println("copyPaymentMethodData: Successfully copied " + pmType + " payment data");
            JsfUtil.addSuccessMessage("Payment details copied from original bill");

        } catch (Exception e) {
            System.out.println("copyPaymentMethodData: ERROR - " + e.getMessage());
            JsfUtil.addErrorMessage("Error copying payment method data: " + e.getMessage());
            e.printStackTrace();
        }
    }

    private void copyCardPaymentData(ComponentDetail originalPm) {
        ComponentDetail creditCardDetail = this.paymentMethodData.getCreditCard();
        creditCardDetail.setTotalValue(originalPm.getTotalValue());
        creditCardDetail.setComment(originalPm.getComment());
        creditCardDetail.setNo(originalPm.getNo());
        creditCardDetail.setReferenceNo(originalPm.getReferenceNo());
        creditCardDetail.setDate(originalPm.getDate());
        creditCardDetail.setInstitution(originalPm.getInstitution());
    }

    private void copyEwalletPaymentData(ComponentDetail originalPm) {
        ComponentDetail ewalletDetail = this.paymentMethodData.getEwallet();
        ewalletDetail.setTotalValue(originalPm.getTotalValue());
        ewalletDetail.setComment(originalPm.getComment());
        ewalletDetail.setNo(originalPm.getNo());
        ewalletDetail.setReferenceNo(originalPm.getReferenceNo());
        ewalletDetail.setDate(originalPm.getDate());
        ewalletDetail.setInstitution(originalPm.getInstitution());
    }

    private void copyChequePaymentData(ComponentDetail originalPm) {
        ComponentDetail chequeDetail = this.paymentMethodData.getCheque();
        chequeDetail.setTotalValue(originalPm.getTotalValue());
        chequeDetail.setComment(originalPm.getComment());
        chequeDetail.setNo(originalPm.getNo());
        chequeDetail.setReferenceNo(originalPm.getReferenceNo());
        chequeDetail.setDate(originalPm.getDate());
        chequeDetail.setInstitution(originalPm.getInstitution());
    }

    private void copySlipPaymentData(ComponentDetail originalPm) {
        ComponentDetail slipDetail = this.paymentMethodData.getSlip();
        slipDetail.setTotalValue(originalPm.getTotalValue());
        slipDetail.setComment(originalPm.getComment());
        slipDetail.setNo(originalPm.getNo());
        slipDetail.setReferenceNo(originalPm.getReferenceNo());
        slipDetail.setDate(originalPm.getDate());
        slipDetail.setInstitution(originalPm.getInstitution());
    }

    private void copyBasicPaymentData(ComponentDetail originalPm) {
    }

    public List<ComponentDetail> getOriginalCardPayments() {
        List<ComponentDetail> cardPayments = getOriginalPaymentsByMethod(PaymentMethod.Card);
        System.out.println("=== getOriginalCardPayments DEBUG ===");
        System.out.println("Individual bill.paymentMethod: " + (bill != null ? bill.getPaymentMethod() : "bill is null"));
        System.out.println("Batch bill.paymentMethod: " + (bill != null && bill.getBackwardReferenceBill() != null ? bill.getBackwardReferenceBill().getPaymentMethod() : "no batch bill"));
        System.out.println("originalPaymentDetails size: " + (originalPaymentDetails != null ? originalPaymentDetails.size() : "null"));
        System.out.println("Card payments found: " + cardPayments.size());
        for (int i = 0; i < cardPayments.size(); i++) {
            ComponentDetail cd = cardPayments.get(i);
            System.out.println("  Card[" + i + "] Method: " + cd.getPaymentMethod() + ", Amount: " + cd.getTotalValue() + ", Ref: " + cd.getReferenceNo());
        }
        System.out.println("=== END getOriginalCardPayments DEBUG ===");
        return cardPayments;
    }

    public List<ComponentDetail> getOriginalEWalletPayments() {
        return getOriginalPaymentsByMethod(PaymentMethod.ewallet);
    }

    public List<ComponentDetail> getOriginalChequePayments() {
        return getOriginalPaymentsByMethod(PaymentMethod.Cheque);
    }

    public List<ComponentDetail> getOriginalSlipPayments() {
        return getOriginalPaymentsByMethod(PaymentMethod.Slip);
    }

    public List<ComponentDetail> getOriginalPaymentComponentDetails() {
        if (originalPaymentDetails != null) {
            return new ArrayList<>(originalPaymentDetails);
        }
        return new ArrayList<>();
    }

    private List<ComponentDetail> getOriginalPaymentsByMethod(PaymentMethod paymentMethod) {
        List<ComponentDetail> filteredPayments = new ArrayList<>();

        try {
            // Use stored original payment details loaded during navigation
            if (originalPaymentDetails != null) {
                for (ComponentDetail pm : originalPaymentDetails) {
                    if (pm != null && pm.getPaymentMethod() == paymentMethod) {
                        filteredPayments.add(pm);
                    }
                }
            }

            System.out.println("getOriginalPaymentsByMethod(" + paymentMethod + "): Found " + filteredPayments.size() + " payments");
        } catch (Exception e) {
            System.out.println("Error getting original payments by method: " + e.getMessage());
            e.printStackTrace();
        }

        return filteredPayments;
    }

    private Institution eWalletProvider(Payment payment) {
        if (payment == null) {
            return null;
        }
        return payment.getBank() != null ? payment.getBank() : payment.getCreditCompany();
    }

    private PaymentMethod getActualPaymentMethod(Payment payment) {
        return payment.getPaymentMethod();
    }

    public void loadOriginalPaymentDetails() {
        System.out.println("=== loadOriginalPaymentDetails() CALLED ===");
        originalPaymentDetails = new ArrayList<>();

        try {
            if (this.bill != null) {
                List<Payment> payments;

                // Load payments from the batch bill (like navigateToCancelOpdBill does)
                Bill batchBill = this.bill.getBackwardReferenceBill();
                if (batchBill != null) {
                    payments = fetchBillPayments(batchBill);
                    System.out.println("loadOriginalPaymentDetails: Using batch bill ID " + batchBill.getId());
                    System.out.println("loadOriginalPaymentDetails: Found " + payments.size() + " payments");
                } else {
                    // Fallback to individual bill if no batch bill
                    payments = fetchBillPayments(this.bill);
                    System.out.println("loadOriginalPaymentDetails: Using individual bill ID " + this.bill.getId() + " (no batch bill)");
                    System.out.println("loadOriginalPaymentDetails: Found " + payments.size() + " payments");
                }

                // Convert Payment entities to ComponentDetail objects for UI compatibility
                for (Payment payment : payments) {
                    if (payment.getPaidValue() > 0) {
                        ComponentDetail cd = new ComponentDetail();

                        // Get the actual payment method (already correctly stored in payment.paymentMethod)
                        PaymentMethod actualPaymentMethod = getActualPaymentMethod(payment);
                        cd.setPaymentMethod(actualPaymentMethod);

                        cd.setTotalValue(payment.getPaidValue());
                        cd.setComment(payment.getComments());
                        cd.setNo(payment.getReferenceNo());
                        cd.setReferenceNo(payment.getReferenceNo());
                        cd.setDate(payment.getPaymentDate());

                        // Get bank/institution from payment
                        // For backward compatibility: try bank first, then creditCompany (used for ewallet in older records)
                        Institution bankOrInstitution = payment.getBank();
                        if (bankOrInstitution == null) {
                            bankOrInstitution = payment.getCreditCompany();
                        }
                        cd.setInstitution(bankOrInstitution);

                        originalPaymentDetails.add(cd);
                        System.out.println("  Stored: " + actualPaymentMethod
                                + " (was: " + payment.getPaymentMethod() + ")"
                                + ", Amount: " + payment.getPaidValue()
                                + ", Ref: " + payment.getReferenceNo()
                                + ", Bank/Institution: " + (bankOrInstitution != null ? bankOrInstitution.getName() : "null"));
                    }
                }

                // Create PaymentMethodData structure for compatibility with existing components
                createOriginalPaymentMethodData();

                System.out.println("loadOriginalPaymentDetails: Total stored payment details: " + originalPaymentDetails.size());
            }
        } catch (Exception e) {
            System.out.println("Error loading original payment details: " + e.getMessage());
            e.printStackTrace();
            JsfUtil.addErrorMessage("Error loading original payment details: " + e.getMessage());
        }
    }

    private void createOriginalPaymentMethodData() {
        if (originalPaymentDetails != null && !originalPaymentDetails.isEmpty()) {
            originalPaymentMethodData = new PaymentMethodData();
            ComponentDetail multipleComponent = originalPaymentMethodData.getPaymentMethodMultiple();
            multipleComponent.setMultiplePaymentMethodComponentDetails(new ArrayList<>(originalPaymentDetails));
        }
    }

    public boolean hasOriginalPaymentMethod(PaymentMethod paymentMethod) {
        return !getOriginalPaymentsByMethod(paymentMethod).isEmpty();
    }

    public List<ComponentDetail> getOriginalPaymentDetails() {
        return originalPaymentDetails;
    }

    public void setOriginalPaymentDetails(List<ComponentDetail> originalPaymentDetails) {
        this.originalPaymentDetails = originalPaymentDetails;
        // Recreate PaymentMethodData structure when details are set
        createOriginalPaymentMethodData();
    }

    public PaymentMethodData getOriginalPaymentMethodData() {
        return originalPaymentMethodData;
    }

    public void setOriginalPaymentMethodData(PaymentMethodData originalPaymentMethodData) {
        this.originalPaymentMethodData = originalPaymentMethodData;
    }

    public List<Payment> getBillPayments() {
        return billPayments;
    }

    public void setBillPayments(List<Payment> billPayments) {
        this.billPayments = billPayments;
    }
}
