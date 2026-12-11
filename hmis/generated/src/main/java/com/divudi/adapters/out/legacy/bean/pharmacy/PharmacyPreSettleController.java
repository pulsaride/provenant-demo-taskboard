package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.FinancialTransactionController;
import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithMultiplePayments;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.bean.common.PatientDepositController;
import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController;
import com.divudi.bean.common.SearchController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.common.TokenController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.BooleanMessage;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.domain.core.data.TokenType;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.domain.core.data.dataStructure.YearMonthDay;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillFinanceDetails;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillItemFinanceDetails;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientDeposit;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.PriceMatrix;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.Token;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.core.facade.TokenFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.CashTransactionBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.DiscountSchemeValidationService;
import com.divudi.adapters.out.legacy.service.PaymentService;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class PharmacyPreSettleController implements Serializable, ControllerWithMultiplePayments {

    public PharmacyPreSettleController() {
    }

    @Inject
    SessionController sessionController;

    @Inject
    SearchController searchController;

    @Inject
    PatientDepositController patientDepositController;

    @Inject
    TokenController tokenController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    FinancialTransactionController financialTransactionController;

    @Inject
    DrawerController drawerController;

    @Inject
    PageMetadataRegistry pageMetadataRegistry;

    @Autowired
    @Lazy
    DiscountSchemeValidationService discountSchemeValidationService;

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
    StockFacade stockFacade;

    @Autowired
    @Lazy
    PharmacyBean pharmacyBean;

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
    PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    PaymentService paymentService;

    @Autowired
    @Lazy
    BillService billService;

    Item selectedAlternative;

    Bill saleReturnBill;

    private Bill preBill;

    private Bill saleBill;

    Bill bill;

    BillItem billItem;

    BillItem removingBillItem;

    BillItem editingBillItem;

    Double qty;

    Stock stock;

    private Institution toInstitution;

    private Patient newPatient;

    private Patient searchedPatient;

    private YearMonthDay yearMonthDay;

    private String patientTabId = "tabNewPt";

    private String strTenderedValue = "";

    boolean billPreview = false;

    private final AtomicBoolean billSettlingStarted = new AtomicBoolean(false);

    List<Stock> replaceableStocks;

    List<BillItem> billItems;

    List<Item> itemsWithoutStocks;

    private List<Token> settledToken;

    private PaymentMethodData paymentMethodData;

    private String refundComment;

    double cashPaid;

    double netTotal;

    double balance;

    double total;

    Double editingQty;

    private Token token;

    @Inject
    private PriceMatrixController priceMatrixController;

    @Inject
    private PaymentSchemeController paymentSchemeController;

    @Inject
    private BillBeanController billBean;

    @Autowired
    @Lazy
    private TokenFacade tokenFacade;

    @Autowired
    @Lazy
    CashTransactionBean cashTransactionBean;
    // TODO(methods_dropped_legacy_signature: onTabChange)

    @PostConstruct
    public void init() {
        registerPageMetadata();
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata();
        metadata.setPagePath("pharmacy/pharmacy_bill_pre_settle");
        metadata.setPageName("Pharmacy Bill Accept Payment (Pre-Settle)");
        metadata.setDescription("Accept payment for pharmacy retail bills created in sale for cashier mode");
        metadata.setControllerClass("PharmacyPreSettleController");
        metadata.addConfigOption(new ConfigOptionInfo("Enable token system in sale for cashier", "Enables token number display and token system functionality for pharmacy retail sales", "Lines 240, 246, 353, 354 (XHTML): Token panel visibility and navigation", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy accept payment for sale for cashier bill with Items is PosPaper", "Uses POS paper format with items for pharmacy retail sale bills", "Line 365 (XHTML): Bill preview format selection", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy accept payment for sale for cashier Bill is FiveFiveCustom3", "Uses FiveFiveCustom3 format for pharmacy retail sale bills", "Line 371 (XHTML): Bill preview format selection", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy accept payment for sale for cashier Bill is PosHeaderPaper", "Uses POS header paper format for pharmacy retail sale bills", "Line 377 (XHTML): Bill preview format selection", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy billing can be done after shift start", "Allows pharmacy billing operations to be performed after the shift has started", "Lines 1507, 1596, 1987 (Controller): Shift timing validation", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Generate Separate Bill Numbers for Cashier Settlement - Pharmacy", "Master switch to enable separate bill number generation for cashier settlements. When enabled, cashier settlement bills get new bill numbers instead of copying from the original pharmacy bill", "Line 720 (Controller): Primary control for bill number generation strategy", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Cashier Settlement Bill Number Strategy - Prefix + Department Code + Institution Code + Year + Yearly Number", "Department-specific numbering format: CSB/DEPT/INS/YY/NNNNNN. Each department maintains its own bill number sequence", "BillNumberGenerator: cashierSettlementBillNumberGeneratorWithPrefixDeptInsYear()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Cashier Settlement Bill Number Strategy - Prefix + Institution Code + Department Code + Year + Yearly Number", "Institution-first numbering format: CSB/INS/DEPT/YY/NNNNNN. Same sequence as strategy 1 but different format", "BillNumberGenerator: cashierSettlementBillNumberGeneratorWithPrefixInsDeptYear()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Cashier Settlement Bill Number Strategy - Prefix + Institution Code + Year + Yearly Number", "Institution-wide numbering format: CSB/INS/YY/NNNNNN. Single sequence across all departments within the institution", "BillNumberGenerator: cashierSettlementBillNumberGeneratorWithPrefixInsYear()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Cashier Settlement Bill Number Custom Prefix", "Custom prefix for cashier settlement bill numbers. Default is 'CS'. This prefix is used when no specific bill suffix is configured", "BillNumberGenerator: Custom prefix configuration for all cashier settlement methods", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER", "Bill type suffix specifically for cashier settlement bills. Default is 'CSB' (Cashier Settlement Bill)", "BillNumberGenerator: Bill suffix configuration for atomic bill type", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to system configuration and page settings", "Lines 22-32 (XHTML): Config button visibility"));
        pageMetadataRegistry.registerPage(metadata);
    }

    @Override
    public double calculatRemainForMultiplePaymentTotal() {
        total = getPreBill().getNetTotal();
        return total - calculateMultiplePaymentMethodTotal();
    }

    @Override
    public void recieveRemainAmountAutomatically() {
        double remainAmount = calculatRemainForMultiplePaymentTotal();
        if (getPreBill().getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {
            int arrSize = getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().size();
            if (arrSize == 0) {
                return; // No payment methods added yet
            }
            ComponentDetail pm = getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().get(arrSize - 1);
            if (pm.getPaymentMethodData() == null) {
                return; // Payment method data not initialized
            }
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
            } else if (pm.getPaymentMethod() == PaymentMethod.PatientDeposit) {
                if (getPreBill().getPatient() == null || getPreBill().getPatient().getId() == null) {
                    pm.getPaymentMethodData().getPatient_deposit().setTotalValue(0.0);
                    return; // Patient not selected yet, ignore
                }
                // Initialize patient deposit data for UI component
                pm.getPaymentMethodData().getPatient_deposit().setPatient(getPreBill().getPatient());
                PatientDeposit pd = patientDepositController.getDepositOfThePatient(getPreBill().getPatient(), sessionController.getDepartment());
                if (pd != null && pd.getId() != null) {
                    pm.getPaymentMethodData().getPatient_deposit().getPatient().setHasAnAccount(true);
                    pm.getPaymentMethodData().getPatient_deposit().setPatientDepost(pd);
                    // Set total value to remain amount only if there's sufficient balance, otherwise set to available balance
                    double availableBalance = pd.getBalance();
                    if (availableBalance >= remainAmount) {
                        pm.getPaymentMethodData().getPatient_deposit().setTotalValue(remainAmount);
                    } else {
                        pm.getPaymentMethodData().getPatient_deposit().setTotalValue(availableBalance);
                    }
                } else {
                    pm.getPaymentMethodData().getPatient_deposit().getPatient().setHasAnAccount(false);
                    pm.getPaymentMethodData().getPatient_deposit().setTotalValue(0.0);
                }
            } else if (pm.getPaymentMethod() == PaymentMethod.Credit) {
                pm.getPaymentMethodData().getCredit().setTotalValue(remainAmount);
            } else if (pm.getPaymentMethod() == PaymentMethod.Staff_Welfare) {
                pm.getPaymentMethodData().getStaffWelfare().setTotalValue(remainAmount);
            }

        }
    }

    private void cleanupInvalidPaymentDetails() {
        if (paymentMethodData == null
                || paymentMethodData.getPaymentMethodMultiple() == null
                || paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() == null) {
            return;
        }

        // Remove ComponentDetails with null paymentMethodData or null paymentMethod
        paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()
                .removeIf(cd -> cd.getPaymentMethodData() == null || cd.getPaymentMethod() == null);
    }

    @Override
    public boolean isLastPaymentEntry(ComponentDetail cd) {
        if (cd == null
                || paymentMethodData == null
                || paymentMethodData.getPaymentMethodMultiple() == null
                || paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() == null
                || paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().isEmpty()) {
            return false;
        }

        List<ComponentDetail> details = paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails();
        int lastIndex = details.size() - 1;
        int currentIndex = details.indexOf(cd);
        return currentIndex != -1 && currentIndex == lastIndex;
    }

    public void updateTotals() {
        calculateAllRates();
    }

    public void calculateAllRates() {
        for (BillItem tbi : getPreBill().getBillItems()) {
            calculateRates(tbi);
        }
        calculateTotals();
    }

    public void calculateTotals() {
        getPreBill().setTotal(0);
        double netTotal = 0.0, grossTotal = 0.0, discountTotal = 0.0;
        int index = 0;

        for (BillItem b : getPreBill().getBillItems()) {
            if (!b.isRetired()) {
                b.setSearialNo(index++);
                netTotal += b.getNetValue();
                grossTotal += b.getGrossValue();
                discountTotal += b.getDiscount();
            }
        }

        getPreBill().setNetTotal(netTotal);
        getPreBill().setTotal(grossTotal);
        getPreBill().setGrantTotal(grossTotal);
        getPreBill().setDiscount(discountTotal);
        setNetTotal(getPreBill().getNetTotal());
    }

    public void calculateRates(BillItem bi) {
        PharmaceuticalBillItem pharmBillItem = bi.getPharmaceuticalBillItem();
        if ((pharmBillItem != null) && (pharmBillItem.getStock() != null)) {
            ItemBatch itemBatch = pharmBillItem.getStock().getItemBatch();
            if (itemBatch != null) {
                bi.setRate(itemBatch.getRetailsaleRate());
            }
            bi.setDiscountRate(calculateBillItemDiscountRate(bi));
            bi.setNetRate(bi.getRate() - bi.getDiscountRate());
            bi.setGrossValue(bi.getRate() * bi.getQty());
            bi.setDiscount(bi.getDiscountRate() * bi.getQty());
            bi.setNetValue(bi.getGrossValue() - bi.getDiscount());
        }
    }

    public double calculateBillItemDiscountRate(BillItem bi) {
        if (bi == null) {
            return 0.0;
        }
        if (bi.getPharmaceuticalBillItem() == null) {
            return 0.0;
        }
        if (bi.getPharmaceuticalBillItem().getStock() == null) {
            return 0.0;
        }
        if (bi.getPharmaceuticalBillItem().getStock().getItemBatch() == null) {
            return 0.0;
        }
        bi.setItem(bi.getPharmaceuticalBillItem().getStock().getItemBatch().getItem());
        double retailRate = bi.getPharmaceuticalBillItem().getStock().getItemBatch().getRetailsaleRate();
        double discountRate = 0;
        boolean discountAllowed = bi.getItem().isDiscountAllowed();
        if ((getPreBill().getPaymentScheme() != null) && discountAllowed) {
            PriceMatrix priceMatrix = getPriceMatrixController().getPaymentSchemeDiscount(getPreBill().getPaymentMethod(), getPreBill().getPaymentScheme(), getSessionController().getDepartment(), bi.getItem());
            if (priceMatrix != null) {
                bi.setPriceMatrix(priceMatrix);
                discountRate = priceMatrix.getDiscountPercent();
            }
            double dr;
            dr = (retailRate * discountRate) / 100;
            return dr;
        }
        if ((getPreBill().getPaymentMethod() != null) && discountAllowed) {
            PriceMatrix priceMatrix = getPriceMatrixController().getPaymentSchemeDiscount(getPreBill().getPaymentMethod(), getSessionController().getDepartment(), bi.getItem());
            if (priceMatrix != null) {
                bi.setPriceMatrix(priceMatrix);
                discountRate = priceMatrix.getDiscountPercent();
            }
            double dr;
            dr = (retailRate * discountRate) / 100;
            return dr;
        }
        if ((getPreBill().getPaymentMethod() == PaymentMethod.Credit) && (toInstitution != null)) {
            discountRate = toInstitution.getPharmacyDiscount();
            double dr;
            dr = (retailRate * discountRate) / 100;
            return dr;
        }
        return 0;
    }

    private boolean alreadyPaid(Bill itemReturnBill) {
        String jpql = (((("Select b " + " from Bill b") + " where b.referenceBill=:bil") + " and b.retired=false ") + " and b.billTypeAtomic=:bta ") + " and b.cancelled=false ";
        HashMap hm = new HashMap();
        hm.put("bil", itemReturnBill);
        hm.put("bta", BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS);
        Bill b = getBillFacade().findFirstByJpql(jpql, hm);
        if (b == null) {
            return false;
        }
        return true;
    }

    public String toSettleReturn(Bill itemReturnBill) {
        System.out.println("toSettleReturn");
        System.out.println("args = " + itemReturnBill);

        if (itemReturnBill == null) {
            JsfUtil.addErrorMessage("No Bill. Programmatic Error. Inform system administrator.");
            return null;
        }
        if (itemReturnBill.getBillTypeAtomic() == null) {
            JsfUtil.addErrorMessage("No Bill. Programmatic Error. Inform system administrator.");
            return null;
        }
        if (alreadyPaid(itemReturnBill)) {
            JsfUtil.addErrorMessage("This bill is already paid");
            return null;
        }

        // Store the original sale bill before setPreBill clears everything
        Bill originalSaleBill = itemReturnBill.getReferenceBill();
        System.out.println("originalSaleBill = " + originalSaleBill);

        // setPreBill calls makeNull() which clears paymentMethodData
        setPreBill(itemReturnBill);

        // NOW initialize payment method data AFTER setPreBill has completed
        // This must happen after setPreBill because setPreBill clears all data
        if (originalSaleBill != null && originalSaleBill.getPayments() != null && !originalSaleBill.getPayments().isEmpty()) {
            System.out.println("=== TOSETTLE RETURN: About to initialize refund payments ===");
            // Initialize payment method data based on original payments
            initializeRefundPaymentFromOriginalPayments(originalSaleBill.getPayments());
            System.out.println("=== TOSETTLE RETURN: Completed initialization ===");
            return "/pharmacy/pharmacy_bill_return_pre_cash?faces-redirect=true";
        } else {
            System.out.println("no original bill");
            return null;
        }
    }

    public void makeNull() {
        selectedAlternative = null;
        preBill = null;
        saleBill = null;
        saleReturnBill = null;
        bill = null;
        billItem = null;
        removingBillItem = null;
        editingBillItem = null;
        qty = 0.0;
        stock = null;
        newPatient = null;
        searchedPatient = null;
        yearMonthDay = null;
        patientTabId = "tabNewPt";
        strTenderedValue = "";
        billPreview = false;
        replaceableStocks = null;
        billItems = null;
        itemsWithoutStocks = null;
        paymentMethodData = null;
        cashPaid = 0;
        netTotal = 0;
        balance = 0;
        editingQty = null;
    }

    public Double getEditingQty() {
        return editingQty;
    }

    public void setEditingQty(Double editingQty) {
        this.editingQty = editingQty;
    }

    // onTabChange() not reproduced: its real signature needs org.primefaces.event.TabChangeEvent — no equivalent in the target stack.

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
        this.qty = qty;
    }

    public Stock getStock() {
        return stock;
    }

    public void setStock(Stock stock) {
        this.stock = stock;
    }

    public void setReplaceableStocks(List<Stock> replaceableStocks) {
        this.replaceableStocks = replaceableStocks;
    }

    public Item getSelectedAlternative() {
        return selectedAlternative;
    }

    public void setSelectedAlternative(Item selectedAlternative) {
        this.selectedAlternative = selectedAlternative;
    }

    public List<Item> getItemsWithoutStocks() {
        return itemsWithoutStocks;
    }

    public void setItemsWithoutStocks(List<Item> itemsWithoutStocks) {
        this.itemsWithoutStocks = itemsWithoutStocks;
    }

    public BillItem getBillItem() {
        if (billItem == null) {
            billItem = new BillItem();
        }
        if (billItem.getPharmaceuticalBillItem() == null) {
            PharmaceuticalBillItem pbi = new PharmaceuticalBillItem();
            pbi.setBillItem(billItem);
        }
        return billItem;
    }

    public void setBillItem(BillItem billItem) {
        this.billItem = billItem;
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

    private boolean errorCheckForSaleBill() {
        if (getPreBill().getPaymentMethod() == null) {
            return true;
        }

        if (getPreBill().getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {
            if (getPaymentMethodData() == null) {
                JsfUtil.addErrorMessage("No Details on multiple payment methods given");
                return true;
            }
            if (getPaymentMethodData().getPaymentMethodMultiple() == null) {
                JsfUtil.addErrorMessage("No Details on multiple payment methods given");
                return true;
            }
            if (getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() == null) {
                JsfUtil.addErrorMessage("No Details on multiple payment methods given");
                return true;
            }

            // Clean up invalid ComponentDetails before validation
            cleanupInvalidPaymentDetails();

            double remain = Math.abs(calculatRemainForMultiplePaymentTotal());
            System.out.println(">>> VALIDATION CHECK 1 (errorCheckForSaleBill):");
            System.out.println("    Bill Net Total: " + getPreBill().getNetTotal());
            System.out.println("    Payment Total: " + calculateMultiplePaymentMethodTotal());
            System.out.println("    Remain (difference): " + remain);
            if (remain > 1.0) {
                System.out.println("    >>> FAILED AT CHECK 1: Remain > 1.0");
                JsfUtil.addErrorMessage("Mismatch in differences of multiple payment method total and bill total [Check 1]");
                return true;
            }
            System.out.println("    PASSED");
        }

        // Skip PaymentService validation for MultiplePaymentMethods - handled by controller's errorCheckOnPaymentMethod()
        // For other payment methods, use PaymentService validation
        if (getPreBill().getPaymentMethod() != PaymentMethod.MultiplePaymentMethods) {
            if (paymentService.checkPaymentMethodError(getPreBill().getPaymentMethod(), getPaymentMethodData(), getPreBill().getNetTotal(), cashPaid, getPreBill().getPatient(), getPreBill().getToStaff())) {
                return true;
            }
        }

        if (getPreBill().getPaymentMethod() == PaymentMethod.Cash && (getCashPaid() - getPreBill().getNetTotal()) < 0.0) {
            JsfUtil.addErrorMessage("Please select tendered amount correctly");
            return true;
        }
        return false;
    }

    private boolean errorCheckForSaleBillAraedyAddToStock() {
        Bill b = getBillFacade().find(getPreBill().getId());
        if (b.isCancelled()) {
            return true;
        }
        return false;
    }

    private void saveSaleBill() {
        getSaleBill().copy(getPreBill());
        getSaleBill().copyValue(getPreBill());

        getSaleBill().setBillType(BillType.PharmacySale);
        getSaleBill().setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER);

        getSaleBill().setDepartment(getSessionController().getLoggedUser().getDepartment());
        getSaleBill().setInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());

        getBillBean().setPaymentMethodData(getSaleBill(), getSaleBill().getPaymentMethod(), paymentMethodData);
        if (getSaleBill().getPaymentMethod() == PaymentMethod.Credit && paymentMethodData != null && paymentMethodData.getCredit() != null) {
            getSaleBill().setCreditCompany(paymentMethodData.getCredit().getInstitution());
            getSaleBill().setToInstitution(paymentMethodData.getCredit().getInstitution());
        }

        getSaleBill().setBillDate(new Date());
        getSaleBill().setBillTime(new Date());
        getSaleBill().setCreatedAt(Calendar.getInstance().getTime());
        getSaleBill().setCreater(getSessionController().getLoggedUser());

        getSaleBill().setReferenceBill(getPreBill());

        // Check configuration for separate bill number generation
        boolean generateSeparateBillNumbers = configOptionApplicationController.getBooleanValueByKey(
            "Generate Separate Bill Numbers for Cashier Settlement - Pharmacy", false);

        if (generateSeparateBillNumbers) {
            try {
                // Handle Department ID generation (following PharmacySaleForCashierController pattern)
                String deptId;
                BillTypeAtomic billTypeAtomic = BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER;

                if (configOptionApplicationController.getBooleanValueByKey("Cashier Settlement Bill Number Strategy - Prefix + Department Code + Institution Code + Year + Yearly Number", false)) {
                    deptId = billNumberBean.cashierSettlementBillNumberGeneratorYearlyWithPrefixDeptInsYearCount(
                            getSaleBill().getDepartment(), billTypeAtomic);
                } else if (configOptionApplicationController.getBooleanValueByKey("Cashier Settlement Bill Number Strategy - Prefix + Institution Code + Department Code + Year + Yearly Number", false)) {
                    deptId = billNumberBean.cashierSettlementBillNumberGeneratorYearlyWithPrefixInsDeptYearCount(
                            getSaleBill().getDepartment(), billTypeAtomic);
                } else if (configOptionApplicationController.getBooleanValueByKey("Cashier Settlement Bill Number Strategy - Prefix + Institution Code + Year + Yearly Number", false)) {
                    deptId = billNumberBean.cashierSettlementBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(
                            getSaleBill().getDepartment(), billTypeAtomic);
                } else {
                    // Fallback: copy from PreBill
                    deptId = getPreBill().getDeptId();
                }

                // Handle Institution ID generation (following PharmacySaleForCashierController pattern)
                String insId;
                if (configOptionApplicationController.getBooleanValueByKey("Cashier Settlement Bill Number Strategy - Prefix + Institution Code + Year + Yearly Number", false)) {
                    insId = billNumberBean.cashierSettlementInsIdGeneratorYearlyWithPrefixInsYearCountInstitutionWide(
                            getSaleBill().getDepartment(), billTypeAtomic);
                } else {
                    // Check if department strategy is enabled
                    if (configOptionApplicationController.getBooleanValueByKey("Cashier Settlement Bill Number Strategy - Prefix + Department Code + Institution Code + Year + Yearly Number", false) ||
                        configOptionApplicationController.getBooleanValueByKey("Cashier Settlement Bill Number Strategy - Prefix + Institution Code + Department Code + Year + Yearly Number", false)) {
                        insId = deptId; // Use same number as department to avoid consuming counter twice
                    } else {
                        // Fallback: copy from PreBill
                        insId = getPreBill().getInsId();
                    }
                }

                // Validate generated bill numbers
                if (deptId == null || deptId.trim().isEmpty()) {
                    System.err.println("WARNING: Failed to generate DeptId for cashier settlement. Using original bill number: " + getPreBill().getDeptId());
                    deptId = getPreBill().getDeptId();
                }
                if (insId == null || insId.trim().isEmpty()) {
                    System.err.println("WARNING: Failed to generate InsId for cashier settlement. Using original bill number: " + getPreBill().getInsId());
                    insId = getPreBill().getInsId();
                }

                getSaleBill().setDeptId(deptId);
                getSaleBill().setInsId(insId);

                // Comprehensive audit logging
                System.out.println("CASHIER_SETTLEMENT_BILL_NUMBER_GENERATION: " +
                    "User=" + (getSessionController().getLoggedUser() != null ? getSessionController().getLoggedUser().getWebUserPerson() : "Unknown") +
                    ", Department=" + (getSaleBill().getDepartment() != null ? getSaleBill().getDepartment().getName() : "Unknown") +
                    ", Institution=" + (getSaleBill().getInstitution() != null ? getSaleBill().getInstitution().getName() : "Unknown") +
                    ", OriginalBillNumber=" + getPreBill().getDeptId() +
                    ", NewDeptId=" + deptId +
                    ", NewInsId=" + insId +
                    ", PaymentMethod=" + getSaleBill().getPaymentMethod() +
                    ", NetTotal=" + getSaleBill().getNetTotal() +
                    ", Timestamp=" + new Date());
            } catch (Exception e) {
                // Error handling: fallback to original behavior
                System.err.println("ERROR: Exception occurred during cashier settlement bill number generation. " +
                    "Falling back to original bill numbers. Error: " + e.getMessage());
                e.printStackTrace();

                getSaleBill().setInsId(getPreBill().getInsId());
                getSaleBill().setDeptId(getPreBill().getDeptId());

                JsfUtil.addErrorMessage("Warning: Bill number generation failed. Using original bill numbers.");
            }
        } else {
            // Current behavior: copy from PreBill
            getSaleBill().setInsId(getPreBill().getInsId());
            getSaleBill().setDeptId(getPreBill().getDeptId());

            // Log for audit trail
            System.out.println("CASHIER_SETTLEMENT_BILL_NUMBER_COPY: " +
                "OriginalBillNumber=" + getPreBill().getDeptId() +
                ", CopiedDeptId=" + getSaleBill().getDeptId() +
                ", CopiedInsId=" + getSaleBill().getInsId() +
                ", Timestamp=" + new Date());
        }

        updateBalanceInBill(preBill, getSaleBill(), preBill.getPaymentMethod(), paymentMethodData);

//        getSaleBill().setCashPaid(cashPaid);
//        getSaleBill().setBalance(cashPaid - getPreBill().getNetTotal());
        if (getSaleBill().getId() == null) {
            getBillFacade().create(getSaleBill());
        }

        updatePreBill();
    }

    public void updateBalanceInBill(Bill preBill, Bill saleBill, PaymentMethod salePaymentMethod, PaymentMethodData paymentMethodDataForSaleBill) {
        if ((salePaymentMethod == PaymentMethod.Credit) || (salePaymentMethod == PaymentMethod.Staff)) {
            saleBill.setPaidAmount(0);
            saleBill.setBalance(preBill.getNetTotal());
        } else {
            if (salePaymentMethod == PaymentMethod.Cash) {
                saleBill.setCashPaid(cashPaid);
                saleBill.setPaidAmount(cashPaid);
                saleBill.setBalance(cashPaid - preBill.getNetTotal());
            } else {
                if (salePaymentMethod == PaymentMethod.Card) {
                    saleBill.setPaidAmount(preBill.getNetTotal());
                    saleBill.setBalance(0);
                } else {
                    if (salePaymentMethod == PaymentMethod.Cheque) {
                        saleBill.setPaidAmount(preBill.getNetTotal());
                        saleBill.setBalance(0);
                    } else {
                        if (salePaymentMethod == PaymentMethod.MultiplePaymentMethods) {
                            saleBill.setPaidAmount(preBill.getNetTotal());
                            saleBill.setBalance(0);
                        } else {
                            if (salePaymentMethod == PaymentMethod.Slip) {
                                saleBill.setPaidAmount(preBill.getNetTotal());
                                saleBill.setBalance(0);
                            } else {
                                if (salePaymentMethod == PaymentMethod.ewallet) {
                                    saleBill.setPaidAmount(preBill.getNetTotal());
                                    saleBill.setBalance(0);
                                } else {
                                    saleBill.setPaidAmount(preBill.getNetTotal());
                                    saleBill.setBalance(0);
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    private void saveSaleReturnBill() {
        getSaleReturnBill().copy(getPreBill());
        getSaleReturnBill().copyValue(getPreBill());

        // For refunds, all values should be negative
        getSaleReturnBill().setNetTotal(0 - Math.abs(getSaleReturnBill().getNetTotal()));
        getSaleReturnBill().setTotal(0 - Math.abs(getSaleReturnBill().getTotal()));
        getSaleReturnBill().setDiscount(0 - Math.abs(getSaleReturnBill().getDiscount()));
        getSaleReturnBill().setHospitalFee(0 - Math.abs(getSaleReturnBill().getHospitalFee()));
        getSaleReturnBill().setProfessionalFee(0 - Math.abs(getSaleReturnBill().getProfessionalFee()));

        getSaleReturnBill().setBillType(BillType.PharmacySale);
        getSaleReturnBill().setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS);
        getSaleReturnBill().setReferenceBill(getPreBill());
        getSaleReturnBill().setDepartment(getSessionController().getLoggedUser().getDepartment());
        getSaleReturnBill().setInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());

        getBillBean().setPaymentMethodData(getSaleReturnBill(), getSaleReturnBill().getPaymentMethod(), paymentMethodData);

        getSaleReturnBill().setBillDate(new Date());
        getSaleReturnBill().setBillTime(new Date());
        getSaleReturnBill().setCreatedAt(Calendar.getInstance().getTime());
        getSaleReturnBill().setCreater(getSessionController().getLoggedUser());

        getSaleReturnBill().setInsId(getPreBill().getInsId());
        getSaleReturnBill().setDeptId(getPreBill().getDeptId());

        if (getSaleReturnBill().getId() == null) {
            getBillFacade().create(getSaleReturnBill());
        }

        updateSaleReturnPreBill();
    }

    private void updateSaleReturnPreBill() {
        getPreBill().setReferenceBill(getSaleReturnBill());
        getBillFacade().editAndCommit(getPreBill());
    }

    private void updatePreBill() {
        getPreBill().setReferenceBill(getSaleBill());
        getBillFacade().editAndCommit(getPreBill());
    }

    protected boolean billItemCountMatches() {
        int originalCount = 0;
        Bill fetchedBill = billService.fetchBillById(getPreBill().getId());
        billService.reloadBill(fetchedBill);
        if ((fetchedBill != null) && (fetchedBill.getBillItems() != null)) {
            originalCount = fetchedBill.getBillItems().size();
        }
        int currentCount = 0;
        if ((getPreBill() != null) && (getPreBill().getBillItems() != null)) {
            currentCount = getPreBill().getBillItems().size();
        }
        return originalCount == currentCount;
    }

    private void saveSaleBillItems() {
        for (BillItem tbi : getPreBill().getBillItems()) {
            BillItem newBil = new BillItem();
            newBil.copy(tbi);
            newBil.setBill(getSaleBill());
            newBil.setInwardChargeType(InwardChargeType.Medicine);
            //      newBil.setBill(getSaleBill());
            newBil.setCreatedAt(Calendar.getInstance().getTime());
            newBil.setCreater(getSessionController().getLoggedUser());

            if (newBil.getId() == null) {
                getBillItemFacade().create(newBil);
            }

            PharmaceuticalBillItem newPhar = new PharmaceuticalBillItem();
            newPhar.copy(tbi.getPharmaceuticalBillItem());
            newPhar.setBillItem(newBil);

            if (newPhar.getId() == null) {
                getPharmaceuticalBillItemFacade().create(newPhar);
            }

            newBil.setPharmaceuticalBillItem(newPhar);
            getBillItemFacade().edit(newBil);

            //   getPharmacyBean().deductFromStock(tbi.getItem(), tbi.getQty(), tbi.getBill().getDepartment());
            getSaleBill().getBillItems().add(newBil);
        }
    }

    private void saveSaleBillItems(Payment p) {
        for (BillItem tbi : getPreBill().getBillItems()) {
            BillItem newBil = new BillItem();
            newBil.copy(tbi);
            newBil.setBill(getSaleBill());
            newBil.setInwardChargeType(InwardChargeType.Medicine);
            //      newBil.setBill(getSaleBill());
            newBil.setCreatedAt(Calendar.getInstance().getTime());
            newBil.setCreater(getSessionController().getLoggedUser());

            if (newBil.getId() == null) {
                getBillItemFacade().create(newBil);
            }

            PharmaceuticalBillItem newPhar = new PharmaceuticalBillItem();
            newPhar.copy(tbi.getPharmaceuticalBillItem());
            newPhar.setBillItem(newBil);

            if (newPhar.getId() == null) {
                getPharmaceuticalBillItemFacade().create(newPhar);
            }

            newBil.setPharmaceuticalBillItem(newPhar);
            getBillItemFacade().edit(newBil);

            //   getPharmacyBean().deductFromStock(tbi.getItem(), tbi.getQty(), tbi.getBill().getDepartment());
            //create billFee
            saveBillFee(newBil, p);

            getSaleBill().getBillItems().add(newBil);
        }
        getBillFacade().editAndCommit(getSaleBill());
    }

    private void saveSaleReturnBillItems() {
        for (BillItem tbi : getPreBill().getBillItems()) {

            BillItem sbi = new BillItem();

            sbi.copy(tbi);
            // sbi.invertAndAssignValuesFromOtherBill(tbi);

            sbi.setBill(getSaleReturnBill());
            sbi.setReferanceBillItem(tbi);
            sbi.setCreatedAt(Calendar.getInstance().getTime());
            sbi.setCreater(getSessionController().getLoggedUser());

            if (sbi.getId() == null) {
                getBillItemFacade().create(sbi);
            }

            PharmaceuticalBillItem ph = new PharmaceuticalBillItem();
            ph.copy(tbi.getPharmaceuticalBillItem());

            ph.setBillItem(sbi);

            if (ph.getId() == null) {
                getPharmaceuticalBillItemFacade().create(ph);
            }

            //        getPharmacyBean().deductFromStock(tbi.getItem(), tbi.getQty(), tbi.getBill().getDepartment());
            getSaleReturnBill().getBillItems().add(sbi);
        }
        getBillFacade().edit(getSaleReturnBill());
    }

    public List<Payment> createPaymentsForBill(Bill b) {
        return createMultiplePayments(b, b.getPaymentMethod());
    }

    public List<Payment> createMultiplePayments(Bill bill, PaymentMethod pm) {
        List<Payment> ps = new ArrayList<>();
        if (pm == PaymentMethod.MultiplePaymentMethods) {
            for (ComponentDetail cd : paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
                if (cd.getPaymentMethodData() == null || cd.getPaymentMethod() == null) {
                    continue;
                }
                Payment p = new Payment();
                p.setBill(bill);
                p.setInstitution(getSessionController().getInstitution());
                p.setDepartment(getSessionController().getDepartment());
                p.setCreatedAt(new Date());
                p.setCreater(getSessionController().getLoggedUser());
                p.setPaymentMethod(cd.getPaymentMethod());

                switch (cd.getPaymentMethod()) {
                    case Card:
                        p.setBank(cd.getPaymentMethodData().getCreditCard().getInstitution());
                        p.setCreditCardRefNo(cd.getPaymentMethodData().getCreditCard().getNo());
                        p.setPaidValue(cd.getPaymentMethodData().getCreditCard().getTotalValue());
                        p.setComments(cd.getPaymentMethodData().getCreditCard().getComment());
                        break;
                    case Cheque:
                        p.setChequeDate(cd.getPaymentMethodData().getCheque().getDate());
                        p.setChequeRefNo(cd.getPaymentMethodData().getCheque().getNo());
                        p.setBank(cd.getPaymentMethodData().getCheque().getInstitution());
                        p.setPaidValue(cd.getPaymentMethodData().getCheque().getTotalValue());
                        p.setComments(cd.getPaymentMethodData().getCheque().getComment());
                        break;
                    case Cash:
                        p.setPaidValue(cd.getPaymentMethodData().getCash().getTotalValue());
                        break;
                    case ewallet:
                        p.setPaidValue(cd.getPaymentMethodData().getEwallet().getTotalValue());
                        p.setPolicyNo(cd.getPaymentMethodData().getEwallet().getReferralNo());
                        p.setComments(cd.getPaymentMethodData().getEwallet().getComment());
                        p.setReferenceNo(cd.getPaymentMethodData().getEwallet().getReferenceNo());
                        p.setBank(cd.getPaymentMethodData().getEwallet().getInstitution());
                        break;
                    case Agent:
                    case PatientDeposit:
                        p.setPaidValue(cd.getPaymentMethodData().getPatient_deposit().getTotalValue());
                        break;
                    case Credit:
                        p.setPolicyNo(cd.getPaymentMethodData().getCredit().getReferralNo());
                        p.setReferenceNo(cd.getPaymentMethodData().getCredit().getReferenceNo());
                        p.setCreditCompany(cd.getPaymentMethodData().getCredit().getInstitution());
                        p.setPaidValue(cd.getPaymentMethodData().getCredit().getTotalValue());
                        p.setComments(cd.getPaymentMethodData().getCredit().getComment());
                        break;
                    case Slip:
                        p.setPaidValue(cd.getPaymentMethodData().getSlip().getTotalValue());
                        p.setBank(cd.getPaymentMethodData().getSlip().getInstitution());
                        p.setRealizedAt(cd.getPaymentMethodData().getSlip().getDate());
                        p.setPaymentDate(cd.getPaymentMethodData().getSlip().getDate());
                        p.setComments(cd.getPaymentMethodData().getSlip().getComment());
                        p.setReferenceNo(cd.getPaymentMethodData().getSlip().getReferenceNo());
                        break;
                    case OnCall:
                        break;
                    case OnlineSettlement:
                        p.setPaidValue(cd.getPaymentMethodData().getOnlineSettlement().getTotalValue());
                        p.setBank(cd.getPaymentMethodData().getOnlineSettlement().getInstitution());
                        p.setRealizedAt(cd.getPaymentMethodData().getOnlineSettlement().getDate());
                        p.setPaymentDate(cd.getPaymentMethodData().getOnlineSettlement().getDate());
                        p.setReferenceNo(cd.getPaymentMethodData().getOnlineSettlement().getReferenceNo());
                        p.setComments(cd.getPaymentMethodData().getOnlineSettlement().getComment());
                        break;
                    case Staff:
                        p.setPaidValue(cd.getPaymentMethodData().getStaffCredit().getTotalValue());
                        if (cd.getPaymentMethodData().getStaffCredit().getToStaff() != null) {
                            p.setToStaff(cd.getPaymentMethodData().getStaffCredit().getToStaff());
                            // Set bill.toStaff from the first Staff payment component
                            if (bill.getToStaff() == null) {
                                bill.setToStaff(cd.getPaymentMethodData().getStaffCredit().getToStaff());
                            }
                        }
                        break;
                    case Staff_Welfare:
                        p.setPaidValue(cd.getPaymentMethodData().getStaffWelfare().getTotalValue());
                        if (cd.getPaymentMethodData().getStaffWelfare().getToStaff() != null) {
                            p.setToStaff(cd.getPaymentMethodData().getStaffWelfare().getToStaff());
                            // Set bill.toStaff from the first Staff_Welfare payment component
                            if (bill.getToStaff() == null) {
                                bill.setToStaff(cd.getPaymentMethodData().getStaffWelfare().getToStaff());
                            }
                        }
                        break;
                    case YouOweMe:
                    case MultiplePaymentMethods:
                        break;
                }

                paymentFacade.create(p);
                ps.add(p);
            }
        } else {
            Payment p = new Payment();
            p.setBill(bill);
            p.setInstitution(getSessionController().getInstitution());
            p.setDepartment(getSessionController().getDepartment());
            p.setCreatedAt(new Date());
            p.setCreater(getSessionController().getLoggedUser());
            p.setPaymentMethod(pm);

            switch (pm) {
                case Card:
                    p.setBank(paymentMethodData.getCreditCard().getInstitution());
                    p.setCreditCardRefNo(paymentMethodData.getCreditCard().getNo());
                    p.setPaidValue(paymentMethodData.getCreditCard().getTotalValue());
                    p.setComments(paymentMethodData.getCreditCard().getComment());
                    break;
                case Cheque:
                    p.setChequeDate(paymentMethodData.getCheque().getDate());
                    p.setChequeRefNo(paymentMethodData.getCheque().getNo());
                    p.setBank(paymentMethodData.getCheque().getInstitution());
                    p.setPaidValue(paymentMethodData.getCheque().getTotalValue());
                    p.setComments(paymentMethodData.getCheque().getComment());
                    break;
                case Cash:
                    p.setPaidValue(paymentMethodData.getCash().getTotalValue());
                    break;
                case ewallet:
                    p.setPaidValue(paymentMethodData.getEwallet().getTotalValue());
                    p.setPolicyNo(paymentMethodData.getEwallet().getReferralNo());
                    p.setComments(paymentMethodData.getEwallet().getComment());
                    p.setReferenceNo(paymentMethodData.getEwallet().getReferenceNo());
                    p.setBank(paymentMethodData.getEwallet().getInstitution());
                    break;
                case Credit:
                    p.setPolicyNo(paymentMethodData.getCredit().getReferralNo());
                    p.setReferenceNo(paymentMethodData.getCredit().getReferenceNo());
                    p.setCreditCompany(paymentMethodData.getCredit().getInstitution());
                    p.setPaidValue(paymentMethodData.getCredit().getTotalValue());
                    p.setComments(paymentMethodData.getCredit().getComment());
                    bill.setToInstitution(paymentMethodData.getCredit().getInstitution());
                    bill.setCreditCompany(paymentMethodData.getCredit().getInstitution());
                    break;
                case Agent:
                case PatientDeposit:
                    p.setPaidValue(paymentMethodData.getPatient_deposit().getTotalValue());
                    break;
                case Slip:
                    p.setPaidValue(paymentMethodData.getSlip().getTotalValue());
                    p.setBank(paymentMethodData.getSlip().getInstitution());
                    p.setRealizedAt(paymentMethodData.getSlip().getDate());
                    p.setPaymentDate(paymentMethodData.getSlip().getDate());
                    p.setComments(paymentMethodData.getSlip().getComment());
                    p.setReferenceNo(paymentMethodData.getSlip().getReferenceNo());
                    break;
                case OnCall:
                    break;
                case OnlineSettlement:
                    p.setPaidValue(paymentMethodData.getOnlineSettlement().getTotalValue());
                    p.setBank(paymentMethodData.getOnlineSettlement().getInstitution());
                    p.setRealizedAt(paymentMethodData.getOnlineSettlement().getDate());
                    p.setPaymentDate(paymentMethodData.getOnlineSettlement().getDate());
                    p.setReferenceNo(paymentMethodData.getOnlineSettlement().getReferenceNo());
                    p.setComments(paymentMethodData.getOnlineSettlement().getComment());
                    break;
                case Staff:
                    p.setToStaff(paymentMethodData.getStaffCredit().getToStaff());
                    p.setPaidValue(paymentMethodData.getStaffCredit().getTotalValue());
                    if (paymentMethodData.getStaffCredit().getToStaff() != null) {
                        bill.setToStaff(paymentMethodData.getStaffCredit().getToStaff());
                    }
                    break;
                case Staff_Welfare:
                    p.setToStaff(paymentMethodData.getStaffWelfare().getToStaff());
                    p.setPaidValue(paymentMethodData.getStaffWelfare().getTotalValue());
                    if (paymentMethodData.getStaffWelfare().getToStaff() != null) {
                        bill.setToStaff(paymentMethodData.getStaffWelfare().getToStaff());
                    }
                    break;
                case YouOweMe:
                case MultiplePaymentMethods:
            }

            p.setPaidValue(p.getBill().getNetTotal());
            billFacade.edit(bill);
            paymentFacade.create(p);

            ps.add(p);
        }
        return ps;
    }

    private void saveSaleReturnBillItems(List<Payment> refundPayments) {
        for (BillItem tbi : getPreBill().getBillItems()) {

            BillItem sbi = new BillItem();

            sbi.copy(tbi);
            // sbi.invertAndAssignValuesFromOtherBill(tbi);

            sbi.setBill(getSaleReturnBill());
            sbi.setReferanceBillItem(tbi);
            sbi.setCreatedAt(Calendar.getInstance().getTime());
            sbi.setCreater(getSessionController().getLoggedUser());

            if (sbi.getId() == null) {
                getBillItemFacade().create(sbi);
            }

            PharmaceuticalBillItem ph = new PharmaceuticalBillItem();
            ph.copy(tbi.getPharmaceuticalBillItem());

            ph.setBillItem(sbi);

            if (ph.getId() == null) {
                getPharmaceuticalBillItemFacade().create(ph);
            }

            //        getPharmacyBean().deductFromStock(tbi.getItem(), tbi.getQty(), tbi.getBill().getDepartment());
            getSaleReturnBill().getBillItems().add(sbi);
        }
    }

    // TODO(body: retention_calls_stubbed_member:checkAndUpdateBalance)
    public boolean errorCheckOnPaymentMethod() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for errorCheckOnPaymentMethod — see lower::lir's module docs");
    }

    public double calculateMultiplePaymentMethodTotal() {
        System.out.println(">>> CALCULATE MULTIPLE PAYMENT START");
        double multiplePaymentMethodTotalValue = 0;
        if (preBill.getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {

            for (ComponentDetail cd : getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
                if (cd == null) {
                    continue;
                }
                if (cd.getPaymentMethodData() != null && cd.getPaymentMethod() != null) {
                    double valueAdded = 0;
                    // Only add the value from the selected payment method for this ComponentDetail
                    switch (cd.getPaymentMethod()) {
                        case Cash:
                            if (cd.getPaymentMethodData().getCash() != null) {
                                valueAdded = cd.getPaymentMethodData().getCash().getTotalValue();
                                multiplePaymentMethodTotalValue += valueAdded;
                            }
                            break;
                        case Card:
                            if (cd.getPaymentMethodData().getCreditCard() != null) {
                                valueAdded = cd.getPaymentMethodData().getCreditCard().getTotalValue();
                                multiplePaymentMethodTotalValue += valueAdded;
                            }
                            break;
                        case Cheque:
                            if (cd.getPaymentMethodData().getCheque() != null) {
                                valueAdded = cd.getPaymentMethodData().getCheque().getTotalValue();
                                multiplePaymentMethodTotalValue += valueAdded;
                            }
                            break;
                        case ewallet:
                            if (cd.getPaymentMethodData().getEwallet() != null) {
                                valueAdded = cd.getPaymentMethodData().getEwallet().getTotalValue();
                                multiplePaymentMethodTotalValue += valueAdded;
                            }
                            break;
                        case PatientDeposit:
                            if (cd.getPaymentMethodData().getPatient_deposit() != null) {
                                // Only include the value if patient is selected
                                // When patient is null, the payment method value SHOULD NOT be considered
                                if (cd.getPaymentMethodData().getPatient_deposit().getPatient() != null) {
                                    valueAdded = cd.getPaymentMethodData().getPatient_deposit().getTotalValue();
                                    multiplePaymentMethodTotalValue += valueAdded;
                                } else {
                                    System.out.println("  - PatientDeposit: SKIPPED (patient not selected)");
                                }
                            }
                            break;
                        case Slip:
                            if (cd.getPaymentMethodData().getSlip() != null) {
                                valueAdded = cd.getPaymentMethodData().getSlip().getTotalValue();
                                multiplePaymentMethodTotalValue += valueAdded;
                            }
                            break;
                        case Staff:
                            // IMPORTANT: Staff uses getStaffCredit() - do NOT confuse with Staff_Welfare
                            // PaymentMethod.Staff -> PaymentMethodData.getStaffCredit()
                            if (cd.getPaymentMethodData().getStaffCredit() != null) {
                                // Only include the value if staff is selected
                                // Even when staff is null, the payment method should still consider
                                valueAdded = cd.getPaymentMethodData().getStaffCredit().getTotalValue();
                                multiplePaymentMethodTotalValue += valueAdded;
                            }
                            break;
                        case Staff_Welfare:
                            // IMPORTANT: Staff_Welfare uses getStaffWelfare() - do NOT confuse with Staff
                            // PaymentMethod.Staff_Welfare -> PaymentMethodData.getStaffWelfare()
                            if (cd.getPaymentMethodData().getStaffWelfare() != null) {
                                // Only include the value if staff is selected and value is entered
                                // Even when staff is null, the payment method total should still needs to be considered
                                valueAdded = cd.getPaymentMethodData().getStaffWelfare().getTotalValue();
                                multiplePaymentMethodTotalValue += valueAdded;
                            }
                            break;
                        case Credit:
                            if (cd.getPaymentMethodData().getCredit() != null) {
                                // Only include the value if credit company is selected
                                valueAdded = cd.getPaymentMethodData().getCredit().getTotalValue();
                                multiplePaymentMethodTotalValue += valueAdded;
                            }
                            break;
                        case OnlineSettlement:
                            if (cd.getPaymentMethodData().getOnlineSettlement() != null) {
                                valueAdded = cd.getPaymentMethodData().getOnlineSettlement().getTotalValue();
                                multiplePaymentMethodTotalValue += valueAdded;
                            }
                            break;
                        default:
                            break;
                    }
                    if (valueAdded > 0) {
                        System.out.println("  + " + cd.getPaymentMethod() + ": " + valueAdded);
                    }
                }
            }
        }
        System.out.println(">>> TOTAL: " + multiplePaymentMethodTotalValue);
        return multiplePaymentMethodTotalValue;
    }

    // TODO(body: retained_name_unbound)
    public double checkAndUpdateBalance() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkAndUpdateBalance — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:checkAndUpdateBalance)
    public String settlePaymentAndNavigateToPrint() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settlePaymentAndNavigateToPrint — see lower::lir's module docs");
    }

    public String navigateToPrintPharmacyRetailBillSettlePrint() {
        return "/pharmacy/printing/settle_retail_sale_for_cashier?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:checkAndUpdateBalance)
    @Deprecated
    public void settleBillWithPay2() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleBillWithPay2 — see lower::lir's module docs");
    }

    public Token findTokenFromBill(Bill bill) {
        return tokenController.findPharmacyTokenSaleForCashier(bill, TokenType.PHARMACY_TOKEN_SALE_FOR_CASHIER);
    }

    public String findTokenNumberFromBill(Bill bill) {
        Token currentToken = tokenController.findPharmacyTokenSaleForCashier(bill, TokenType.PHARMACY_TOKEN_SALE_FOR_CASHIER);
        if (currentToken == null) {
            return null;
        }
        return currentToken.getTokenNumber();
    }

    public void markInProgress(Bill bill) {
        Token t = findTokenFromBill(bill);
        if (t == null) {
            return;
        }
        t.setCalled(false);
        t.setCalledAt(null);
        t.setInProgress(true);
        t.setCompleted(false);
        tokenController.save(t);
    }

    public void markComplete(Bill bill) {
        Token t = findTokenFromBill(bill);
        if (t == null) {
            return;
        }
        t.setInProgress(false);
        t.setCompleted(true);
        t.setCompletedAt(new Date());
        tokenController.save(t);
    }

    public void paymentOngoingToken(Bill bill) {
        // The cashier may have left the previous bill's Accept Payment page by the
        // menu or the browser Back button, which skips Back To Search. Release that
        // bill's token before marking this one, so it does not stay "in progress".
        if (preBill != null && preBill.getId() != null
                && (bill == null || !preBill.getId().equals(bill.getId()))) {
            releaseOngoingPaymentToken(preBill);
        }
        Token t = findTokenFromBill(bill);
        if (t == null) {
            return;
        }
        t.setCalled(true);
        t.setCalledAt(null);
        t.setInProgress(true);
        t.setCompleted(false);
        tokenController.save(t);
        tokenFacade.flush();
    }

    public void tokenDisplayToggle(Bill bill) {
        Token t = findTokenFromBill(bill);
        if (t == null) {
            return;
        }

        if (t.getDisplayToken() == null) {
            t.setDisplayToken(true);
        } else {
            t.setDisplayToken(!t.getDisplayToken());
        }
        tokenFacade.edit(t);
    }

    public void unmarkToken(Bill bill) {
        Token t = findTokenFromBill(bill);
        if (t == null) {
            return;
        }
        t.setCalled(false);
        t.setCalledAt(null);
        t.setInProgress(true);
        t.setCompleted(false);
        tokenController.save(t);
        tokenFacade.flush();
    }

    public String backToSearchWithoutSettling() {
        Bill b = getPreBill();
        if (b != null && b.getId() != null) {
            releaseOngoingPaymentToken(b);
        }
        return "pharmacy_search_pre_bill";
    }

    private void releaseOngoingPaymentToken(Bill bill) {
        Token t = findTokenFromBill(bill);
        if (t != null && t.isCalled() && t.isInProgress() && !t.isCompleted()) {
            markToken(bill);
        }
    }

    @PreDestroy
    public void releaseOngoingPaymentTokenOnSessionEnd() {
        try {
            if (preBill != null && preBill.getId() != null) {
                releaseOngoingPaymentToken(preBill);
            }
        } catch (RuntimeException e) {
            // The container may be shutting down; a token left in progress is
            // cosmetic and must not block session destruction.
            Logger.getLogger(PharmacyPreSettleController.class.getName())
                    .log(Level.WARNING, "Could not release the payment token at session end", e);
        }
    }

    public void markToken(Bill bill) {
        Token t = findTokenFromBill(bill);
        if (t == null) {
            return;
        }
        t.setCalled(true);
        t.setCalledAt(new Date());
        t.setInProgress(false);
        t.setCompleted(false);
        tokenController.save(t);
        tokenFacade.flush();
    }

    public void saveBillFee(BillItem bi, Payment p) {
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
    }

    public Payment createPayment(Bill bill, PaymentMethod pm) {
        Payment p = new Payment();
        p.setBill(bill);
        setPaymentMethodData(p, pm);
        return p;
    }

    public void setPaymentMethodData(Payment p, PaymentMethod pm) {
        if (p == null) {
            return;
        }

        p.setInstitution(getSessionController().getInstitution());
        p.setDepartment(getSessionController().getDepartment());
        p.setCreatedAt(new Date());
        p.setCreater(getSessionController().getLoggedUser());
        p.setPaymentMethod(pm);

        if (p.getBill() != null) {
            p.setPaidValue(p.getBill().getNetTotal());
        } else {
            p.setPaidValue(0.0);
        }

        if (p.getId() == null) {
            try {
                getPaymentFacade().create(p);
            } catch (Exception e) {
                e.printStackTrace();
                throw e;
            }
        }
    }

    public CashTransactionBean getCashTransactionBean() {
        return cashTransactionBean;
    }

    public void setCashTransactionBean(CashTransactionBean cashTransactionBean) {
        this.cashTransactionBean = cashTransactionBean;
    }

    // TODO(body: retention_calls_stubbed_member:createPayment)
    public void settleReturnBillWithPay() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleReturnBillWithPay — see lower::lir's module docs");
    }

    private void clearBill() {
        preBill = null;
        saleBill = null;
        newPatient = null;
        searchedPatient = null;
        billItems = null;
        patientTabId = "tabNewPt";
        refundComment = null;
        cashPaid = 0;
        netTotal = 0;
        balance = 0;
    }

    private void clearBillItem() {
        billItem = null;
        removingBillItem = null;
        editingBillItem = null;
        qty = null;
        stock = null;
        editingQty = null;
//        paymentMethod = PaymentMethod.Cash;
        paymentMethodData = null;
        setCashPaid(0.0);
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

    public BillItem getRemovingBillItem() {
        return removingBillItem;
    }

    public void setRemovingBillItem(BillItem removingBillItem) {
        this.removingBillItem = removingBillItem;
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

    public Patient getNewPatient() {
        if (newPatient == null) {
            newPatient = new Patient();
            Person p = new Person();
            newPatient.setPerson(p);
        }
        return newPatient;
    }

    public void setNewPatient(Patient newPatient) {
        this.newPatient = newPatient;
    }

    public Patient getSearchedPatient() {
        return searchedPatient;
    }

    public void setSearchedPatient(Patient searchedPatient) {
        this.searchedPatient = searchedPatient;
    }

    public YearMonthDay getYearMonthDay() {
        if (yearMonthDay == null) {
            yearMonthDay = new YearMonthDay();
        }
        return yearMonthDay;
    }

    public void setYearMonthDay(YearMonthDay yearMonthDay) {
        this.yearMonthDay = yearMonthDay;
    }

    // TODO(body: retention_calls_stubbed_member:checkAndUpdateBalance)
    public String toSettle(Bill billToSettle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toSettle — see lower::lir's module docs");
    }

    public Bill getPreBill() {
        if (preBill == null) {
            preBill = new PreBill();
            preBill.setBillType(BillType.PharmacyPre);
            preBill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE);
        }
        return preBill;
    }

    public void setPreBill(Bill preBill) {
        makeNull();
        this.preBill = preBill;
        //System.err.println("Setting Bill " + preBill);
        billPreview = false;
        if (preBill != null) {
            Institution creditCompany = preBill.getCreditCompany() != null
                    ? preBill.getCreditCompany()
                    : (preBill.getPaymentMethod() == PaymentMethod.Credit ? preBill.getToInstitution() : null);
            if (creditCompany != null) {
                getPaymentMethodData().getCredit().setInstitution(creditCompany);
            }
        }
    }

    public Bill getSaleBill() {
        if (saleBill == null) {
            saleBill = new BilledBill();
        }
        return saleBill;
    }

    public Bill getSaleReturnBill() {
        if (saleReturnBill == null) {
            saleReturnBill = new RefundBill();
            saleReturnBill.setBillType(BillType.PharmacySale);
            saleReturnBill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_SALE_REFUND);
        }
        return saleReturnBill;
    }

    public void setSaleBill(Bill saleBill) {
        this.saleBill = saleBill;
    }

    public String getPatientTabId() {
        return patientTabId;
    }

    public void setPatientTabId(String patientTabId) {
        this.patientTabId = patientTabId;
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

    public String getStrTenderedValue() {
        return strTenderedValue;
    }

    public void setStrTenderedValue(String strTenderedValue) {
        this.strTenderedValue = strTenderedValue;
    }

    public PharmaceuticalBillItemFacade getPharmaceuticalBillItemFacade() {
        return pharmaceuticalBillItemFacade;
    }

    public void setPharmaceuticalBillItemFacade(PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade) {
        this.pharmaceuticalBillItemFacade = pharmaceuticalBillItemFacade;
    }

    public double getCashPaid() {
        return cashPaid;
    }

    public void setCashPaid(double cashPaid) {
        balance = cashPaid - netTotal;
        this.cashPaid = cashPaid;
    }

    public double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(double netTotal) {
        this.netTotal = netTotal;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    public double getBalance() {
        return balance;
    }

    public void setBalance(double balance) {
        this.balance = balance;
    }

    public boolean isBillPreview() {
        return billPreview;
    }

    public void setBillPreview(boolean billPreview) {
        this.billPreview = billPreview;
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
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

    public String getRefundComment() {
        return refundComment;
    }

    public void setRefundComment(String refundComment) {
        this.refundComment = refundComment;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public PaymentSchemeController getPaymentSchemeController() {
        return paymentSchemeController;
    }

    public void setPaymentSchemeController(PaymentSchemeController paymentSchemeController) {
        this.paymentSchemeController = paymentSchemeController;
    }

    public PaymentFacade getPaymentFacade() {
        return paymentFacade;
    }

    public void setPaymentFacade(PaymentFacade paymentFacade) {
        this.paymentFacade = paymentFacade;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public Token getToken() {
        return token;
    }

    public void setToken(Token token) {
        this.token = token;
    }

    public List<Token> getSettledToken() {
        return settledToken;
    }

    public void setSettledToken(List<Token> settledToken) {
        this.settledToken = settledToken;
    }

    public PriceMatrixController getPriceMatrixController() {
        return priceMatrixController;
    }

    public void setPriceMatrixController(PriceMatrixController priceMatrixController) {
        this.priceMatrixController = priceMatrixController;
    }

    public Institution getToInstitution() {
        return toInstitution;
    }

    public void setToInstitution(Institution toInstitution) {
        this.toInstitution = toInstitution;
    }

    public boolean isBillSettlingStarted() {
        return billSettlingStarted.get();
    }

    public void setBillSettlingStarted(boolean billSettlingStarted) {
        this.billSettlingStarted.set(billSettlingStarted);
    }

    public void listenerForPaymentMethodChange() {
        if (getPreBill().getPaymentMethod() == PaymentMethod.PatientDeposit) {
            getPaymentMethodData().getPatient_deposit().setPatient(getPreBill().getPatient());
            getPaymentMethodData().getPatient_deposit().setTotalValue(getPreBill().getNetTotal());
            PatientDeposit pd = patientDepositController.getDepositOfThePatient(getPreBill().getPatient(), sessionController.getDepartment());
            if (pd != null && pd.getId() != null) {
                getPaymentMethodData().getPatient_deposit().getPatient().setHasAnAccount(true);
                getPaymentMethodData().getPatient_deposit().setPatientDepost(pd);
            }
        } else if (getPreBill().getPaymentMethod() == PaymentMethod.Card) {
            getPaymentMethodData().getCreditCard().setTotalValue(getPreBill().getNetTotal());
        } else if (getPreBill().getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {
            getPaymentMethodData().getPatient_deposit().setPatient(getPreBill().getPatient());
            getPaymentMethodData().getPatient_deposit().setTotalValue(calculatRemainForMultiplePaymentTotal());
            PatientDeposit pd = patientDepositController.getDepositOfThePatient(getPreBill().getPatient(), sessionController.getDepartment());

            if (pd != null && pd.getId() != null) {
                boolean hasPatientDeposit = false;
                for (ComponentDetail cd : getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
                    if (cd.getPaymentMethod() == PaymentMethod.PatientDeposit && cd.getPaymentMethodData() != null) {
                        hasPatientDeposit = true;
                        cd.getPaymentMethodData().getPatient_deposit().setPatient(getPreBill().getPatient());
                        cd.getPaymentMethodData().getPatient_deposit().getPatient().setHasAnAccount(true);
                        cd.getPaymentMethodData().getPatient_deposit().setPatientDepost(pd);
                    }
                }
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:checkAndUpdateBalance)
    public void calTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calTotals — see lower::lir's module docs");
    }

    public List<Payment> getOriginalBillPayments() {
        if (getPreBill() != null
                && getPreBill().getBillClassType() == BillClassType.RefundBill
                && getPreBill().getReferenceBill() != null) {
            Bill originalSaleBill = getPreBill().getReferenceBill();
            if (originalSaleBill.getPayments() != null && !originalSaleBill.getPayments().isEmpty()) {
                return originalSaleBill.getPayments();
            }
        }
        return new ArrayList<>();
    }

    private void initializeRefundPaymentFromOriginalPayments(List<Payment> originalPayments) {
        if (originalPayments == null || originalPayments.isEmpty()) {
            System.out.println("=== INIT REFUND PAYMENT DEBUG: No original payments ===");
            return;
        }

        System.out.println("=== INIT REFUND PAYMENT DEBUG ===");
        System.out.println("Original payments count: " + originalPayments.size());

        // If single payment method
        if (originalPayments.size() == 1) {
            Payment originalPayment = originalPayments.get(0);
            getPreBill().setPaymentMethod(originalPayment.getPaymentMethod());

            System.out.println("Payment Method: " + originalPayment.getPaymentMethod());

            // Initialize paymentMethodData based on payment method
            switch (originalPayment.getPaymentMethod()) {
                case Cash:
                    getPaymentMethodData().getCash().setTotalValue(Math.abs(getPreBill().getNetTotal()));
                    break;
                case Card:
                    getPaymentMethodData().getCreditCard().setInstitution(originalPayment.getBank());
                    getPaymentMethodData().getCreditCard().setNo(originalPayment.getCreditCardRefNo());
                    getPaymentMethodData().getCreditCard().setTotalValue(Math.abs(getPreBill().getNetTotal()));
                    break;
                case Cheque:
                    getPaymentMethodData().getCheque().setDate(originalPayment.getChequeDate());
                    getPaymentMethodData().getCheque().setNo(originalPayment.getChequeRefNo());
                    getPaymentMethodData().getCheque().setTotalValue(Math.abs(getPreBill().getNetTotal()));
                    break;
                case Slip:
                    getPaymentMethodData().getSlip().setTotalValue(Math.abs(getPreBill().getNetTotal()));
                    break;
                case ewallet:
                    getPaymentMethodData().getEwallet().setTotalValue(Math.abs(getPreBill().getNetTotal()));
                    getPaymentMethodData().getEwallet().setComment(originalPayment.getComments());
                    break;
                case PatientDeposit:
                    getPaymentMethodData().getPatient_deposit().setTotalValue(Math.abs(getPreBill().getNetTotal()));
                    getPaymentMethodData().getPatient_deposit().setPatient(getPreBill().getPatient());
                    break;
                case Credit:
                    System.out.println("Credit Company: " + (originalPayment.getCreditCompany() != null ? originalPayment.getCreditCompany().getName() : "NULL"));
                    System.out.println("Policy No: " + originalPayment.getPolicyNo());
                    System.out.println("Reference No: " + originalPayment.getReferenceNo());
                    System.out.println("Comments: " + originalPayment.getComments());

                    getPaymentMethodData().getCredit().setInstitution(originalPayment.getCreditCompany());
                    getPaymentMethodData().getCredit().setReferenceNo(originalPayment.getReferenceNo());
                    getPaymentMethodData().getCredit().setReferralNo(originalPayment.getPolicyNo());
                    getPaymentMethodData().getCredit().setTotalValue(Math.abs(getPreBill().getNetTotal()));
                    getPaymentMethodData().getCredit().setComment(originalPayment.getComments());

                    System.out.println("After setting - Institution: " + (getPaymentMethodData().getCredit().getInstitution() != null ? getPaymentMethodData().getCredit().getInstitution().getName() : "NULL"));
                    System.out.println("After setting - Referral No: " + getPaymentMethodData().getCredit().getReferralNo());
                    System.out.println("After setting - Reference No: " + getPaymentMethodData().getCredit().getReferenceNo());
                    System.out.println("After setting - Comment: " + getPaymentMethodData().getCredit().getComment());
                    break;
                default:
                    // For other payment methods, just set the total value
                    break;
            }
        } // If multiple payment methods
        else {
            getPreBill().setPaymentMethod(PaymentMethod.MultiplePaymentMethods);

            // Clear any existing multiple payment details
            getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().clear();

            for (Payment originalPayment : originalPayments) {
                ComponentDetail cd = new ComponentDetail();
                cd.setPaymentMethodData(new PaymentMethodData());
                cd.setPaymentMethod(originalPayment.getPaymentMethod());

                // Set payment details based on method - use absolute value for refunds
                double refundAmount = Math.abs(originalPayment.getPaidValue());

                switch (originalPayment.getPaymentMethod()) {
                    case Cash:
                        cd.getPaymentMethodData().getCash().setTotalValue(refundAmount);
                        break;
                    case Card:
                        cd.getPaymentMethodData().getCreditCard().setInstitution(originalPayment.getBank());
                        cd.getPaymentMethodData().getCreditCard().setNo(originalPayment.getCreditCardRefNo());
                        cd.getPaymentMethodData().getCreditCard().setTotalValue(refundAmount);
                        break;
                    case Cheque:
                        cd.getPaymentMethodData().getCheque().setDate(originalPayment.getChequeDate());
                        cd.getPaymentMethodData().getCheque().setNo(originalPayment.getChequeRefNo());
                        cd.getPaymentMethodData().getCheque().setTotalValue(refundAmount);
                        break;
                    case Slip:
                        cd.getPaymentMethodData().getSlip().setTotalValue(refundAmount);
                        break;
                    case ewallet:
                        cd.getPaymentMethodData().getEwallet().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getEwallet().setComment(originalPayment.getComments());
                        break;
                    case PatientDeposit:
                        cd.getPaymentMethodData().getPatient_deposit().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getPatient_deposit().setPatient(getPreBill().getPatient());
                        break;
                    case Credit:
                        cd.getPaymentMethodData().getCredit().setInstitution(originalPayment.getCreditCompany());
                        cd.getPaymentMethodData().getCredit().setReferenceNo(originalPayment.getReferenceNo());
                        cd.getPaymentMethodData().getCredit().setReferralNo(originalPayment.getPolicyNo());
                        cd.getPaymentMethodData().getCredit().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getCredit().setComment(originalPayment.getComments());
                        break;
                    default:
                        // For other payment methods
                        break;
                }

                getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().add(cd);
            }
        }
    }

    private void calculateAndRecordCostingValues(Bill bill) {
        if (bill == null || bill.getBillItems() == null || bill.getBillItems().isEmpty()) {
            return;
        }

        // Initialize bill finance details if not present
        if (bill.getBillFinanceDetails() == null) {
            BillFinanceDetails billFinanceDetails = new BillFinanceDetails();
            billFinanceDetails.setBill(bill);
            bill.setBillFinanceDetails(billFinanceDetails);
        }

        // Initialize aggregated values
        java.math.BigDecimal totalCostValue = java.math.BigDecimal.ZERO;
        java.math.BigDecimal totalPurchaseValue = java.math.BigDecimal.ZERO;
        java.math.BigDecimal totalRetailSaleValue = java.math.BigDecimal.ZERO;
        java.math.BigDecimal totalWholesaleValue = java.math.BigDecimal.ZERO;

        // Iterate through bill items and calculate stock valuations
        for (BillItem billItem : bill.getBillItems()) {
            if (billItem == null || !billItem.isConsideredForCosting()) {
                continue;
            }

            // Get or initialize bill item finance details
            BillItemFinanceDetails itemFinanceDetails = billItem.getBillItemFinanceDetails();
            if (itemFinanceDetails == null) {
                itemFinanceDetails = new BillItemFinanceDetails();
                itemFinanceDetails.setBillItem(billItem);
                billItem.setBillItemFinanceDetails(itemFinanceDetails);
            }

            // Get quantity - default to 0 if null
            java.math.BigDecimal quantity = billItem.getQty() != null
                    ? java.math.BigDecimal.valueOf(billItem.getQty()) : java.math.BigDecimal.ZERO;

            // Calculate stock valuations for this item based on pharmaceutical bill item rates
            PharmaceuticalBillItem pharmaItem = billItem.getPharmaceuticalBillItem();
            if (pharmaItem != null) {
                // Calculate value at cost rate - use actual cost rate from ItemBatch
                Double costRateValue = null;
                if (pharmaItem.getItemBatch() != null) {
                    costRateValue = pharmaItem.getItemBatch().getCostRate();
                }
                if (costRateValue == null || costRateValue <= 0) {
                    costRateValue = pharmaItem.getPurchaseRate(); // fallback
                }
                if (costRateValue > 0) {
                    java.math.BigDecimal costRate = java.math.BigDecimal.valueOf(costRateValue);
                    java.math.BigDecimal valueAtCostRate = quantity.multiply(costRate).negate();
                    itemFinanceDetails.setValueAtCostRate(valueAtCostRate);
                    totalCostValue = totalCostValue.add(valueAtCostRate);
                }

                // Calculate value at purchase rate (same as cost rate for now)
                if (pharmaItem.getPurchaseRate() > 0) {
                    java.math.BigDecimal purchaseRate = java.math.BigDecimal.valueOf(pharmaItem.getPurchaseRate());
                    java.math.BigDecimal valueAtPurchaseRate = quantity.multiply(purchaseRate).negate();
                    itemFinanceDetails.setValueAtPurchaseRate(valueAtPurchaseRate);
                    totalPurchaseValue = totalPurchaseValue.add(valueAtPurchaseRate);
                }

                // Calculate value at retail rate (based on retail rate)
                if (pharmaItem.getRetailRate() > 0) {
                    java.math.BigDecimal retailRate = java.math.BigDecimal.valueOf(pharmaItem.getRetailRate());
                    java.math.BigDecimal valueAtRetailRate = quantity.multiply(retailRate).negate();
                    itemFinanceDetails.setValueAtRetailRate(valueAtRetailRate);
                    totalRetailSaleValue = totalRetailSaleValue.add(valueAtRetailRate);
                }

                // Calculate value at wholesale rate (use retail rate if wholesale rate not available)
                double wholesaleRate = pharmaItem.getWholesaleRate() > 0
                        ? pharmaItem.getWholesaleRate()
                        : (pharmaItem.getRetailRate() > 0 ? pharmaItem.getRetailRate() : 0.0);

                if (wholesaleRate > 0) {
                    java.math.BigDecimal wholsaleRateBd = java.math.BigDecimal.valueOf(wholesaleRate);
                    java.math.BigDecimal valueAtWholesaleRate = quantity.multiply(wholsaleRateBd).negate();
                    itemFinanceDetails.setValueAtWholesaleRate(valueAtWholesaleRate);
                    totalWholesaleValue = totalWholesaleValue.add(valueAtWholesaleRate);
                }

                // Set rates in the finance details
                if (pharmaItem.getPurchaseRate() > 0) {
                    itemFinanceDetails.setCostRate(java.math.BigDecimal.valueOf(pharmaItem.getPurchaseRate()));
                    itemFinanceDetails.setPurchaseRate(java.math.BigDecimal.valueOf(pharmaItem.getPurchaseRate()));
                }
                if (pharmaItem.getRetailRate() > 0) {
                    itemFinanceDetails.setRetailSaleRate(java.math.BigDecimal.valueOf(pharmaItem.getRetailRate()));
                }
                if (wholesaleRate > 0) {
                    itemFinanceDetails.setWholesaleRate(java.math.BigDecimal.valueOf(wholesaleRate));
                }
            }

            // Set quantity in finance details
            itemFinanceDetails.setQuantity(quantity);
            itemFinanceDetails.setTotalQuantity(quantity);

            // Save or update the bill item (which will cascade to finance details)
            billItemFacade.edit(billItem);
        }

        // Update bill level aggregated values
        BillFinanceDetails billFinanceDetails = bill.getBillFinanceDetails();
        billFinanceDetails.setTotalCostValue(totalCostValue);
        billFinanceDetails.setTotalPurchaseValue(totalPurchaseValue);
        billFinanceDetails.setTotalRetailSaleValue(totalRetailSaleValue);
        billFinanceDetails.setTotalWholesaleValue(totalWholesaleValue);

        // Save or update the bill (which will cascade to finance details)
        billFacade.edit(bill);
    }
}
