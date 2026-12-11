package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.FinancialTransactionController;
import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithMultiplePayments;
import com.divudi.bean.common.PatientDepositController;
import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController;
import com.divudi.bean.common.SearchController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.common.TokenController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.domain.core.data.TokenType;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.domain.core.data.dataStructure.YearMonthDay;
import com.divudi.adapters.out.legacy.core.data.dto.PharmacyRefundBillDTO;
import com.divudi.core.data.dto.PharmacyReturnCashBillDTO;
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
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.Token;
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
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.CashTransactionBean;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.DiscountSchemeValidationService;
import com.divudi.adapters.out.legacy.service.PaymentService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicBoolean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class PharmacyRefundForItemReturnsController implements Serializable, ControllerWithMultiplePayments {

    public PharmacyRefundForItemReturnsController() {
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

    private Bill refundBill;

    private Bill saleBill;

    private Bill itemReturnBill;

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

    boolean printPreview = false;

    private final AtomicBoolean billSettlingStarted = new AtomicBoolean(false);

    private List<Bill> bills;

    private List<PharmacyRefundBillDTO> billDTOs;

    private Map<Long, List<PharmacyReturnCashBillDTO>> returnCashBillsMap;

    private SearchKeyword searchKeyword;

    private Date fromDate;

    private Date toDate;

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

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void fillAllItemReturnBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAllItemReturnBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void fillAllItemReturnBillsDTO() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAllItemReturnBillsDTO — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void fillBillsToRefundDTO() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillBillsToRefundDTO — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void fillRefundedBillsDTO() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillRefundedBillsDTO — see lower::lir's module docs");
    }

    public List<PharmacyReturnCashBillDTO> getReturnCashBillsForParent(Long parentBillId) {
        if (returnCashBillsMap.containsKey(parentBillId)) {
            return returnCashBillsMap.get(parentBillId);
        }
        String jpql = (((((((((((((((((((("select new com.divudi.core.data.dto.PharmacyReturnCashBillDTO(" + "rb.id, ") + "bb.id, ") + "rb.deptId, ") + "rb.createdAt, ") + "rb.cancelled, ") + "cb.createdAt, ") + "COALESCE(cwp.name, ''), ") + "COALESCE(ccwp.name, ''), ") + "rb.netTotal, ") + "rfb.id) ") + "from Bill rb ") + "left join rb.billedBill bb ") + "left join rb.cancelledBill cb ") + "left join rb.creater c ") + "left join c.webUserPerson cwp ") + "left join cb.creater cc ") + "left join cc.webUserPerson ccwp ") + "left join rb.refundedBill rfb ") + "where bb.id = :parentBillId ") + "and rb.retired = false ") + "order by rb.createdAt desc";
        Map params = new HashMap();
        params.put("parentBillId", parentBillId);
        List<PharmacyReturnCashBillDTO> returnBills = getBillFacade().findByJpqlWithoutCache(jpql, params, TemporalType.TIMESTAMP);
        returnCashBillsMap.put(parentBillId, returnBills);
        return returnBills;
    }

    @Override
    public double calculatRemainForMultiplePaymentTotal() {
        double billTotal = Math.abs(getRefundBill().getNetTotal());
        double paidTotal = Math.abs(calculateMultiplePaymentMethodTotal());
        total = billTotal;
        return billTotal - paidTotal;
    }

    @Override
    public void recieveRemainAmountAutomatically() {
        double remainAmount = calculatRemainForMultiplePaymentTotal();
        if (getRefundBill().getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {
            int arrSize = getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().size();
            if (arrSize == 0) {
                return;
            }
            ComponentDetail pm = getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().get(arrSize - 1);
            if (pm.getPaymentMethodData() == null) {
                return;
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
                if (getRefundBill().getPatient() == null || getRefundBill().getPatient().getId() == null) {
                    pm.getPaymentMethodData().getPatient_deposit().setTotalValue(0.0);
                    return; // Patient not selected yet, ignore
                }
                // Initialize patient deposit data for UI component
                pm.getPaymentMethodData().getPatient_deposit().setPatient(getRefundBill().getPatient());
                PatientDeposit pd = patientDepositController.getDepositOfThePatient(getRefundBill().getPatient(), sessionController.getDepartment());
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
            }

        }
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
        for (BillItem tbi : getRefundBill().getBillItems()) {
            calculateRates(tbi);
        }
        calculateTotals();
    }

    public void calculateTotals() {
        getRefundBill().setTotal(0);
        double netTotal = 0.0, grossTotal = 0.0, discountTotal = 0.0;
        int index = 0;

        for (BillItem b : getRefundBill().getBillItems()) {
            if (!b.isRetired()) {
                b.setSearialNo(index++);
                netTotal += b.getNetValue();
                grossTotal += b.getGrossValue();
                discountTotal += b.getDiscount();
            }
        }

        getRefundBill().setNetTotal(netTotal);
        getRefundBill().setTotal(grossTotal);
        getRefundBill().setGrantTotal(grossTotal);
        getRefundBill().setDiscount(discountTotal);
        setNetTotal(getRefundBill().getNetTotal());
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
        if ((getRefundBill().getPaymentScheme() != null) && discountAllowed) {
            PriceMatrix priceMatrix = getPriceMatrixController().getPaymentSchemeDiscount(getRefundBill().getPaymentMethod(), getRefundBill().getPaymentScheme(), getSessionController().getDepartment(), bi.getItem());
            if (priceMatrix != null) {
                bi.setPriceMatrix(priceMatrix);
                discountRate = priceMatrix.getDiscountPercent();
            }
            double dr;
            dr = (retailRate * discountRate) / 100;
            return dr;
        }
        if ((getRefundBill().getPaymentMethod() != null) && discountAllowed) {
            PriceMatrix priceMatrix = getPriceMatrixController().getPaymentSchemeDiscount(getRefundBill().getPaymentMethod(), getSessionController().getDepartment(), bi.getItem());
            if (priceMatrix != null) {
                bi.setPriceMatrix(priceMatrix);
                discountRate = priceMatrix.getDiscountPercent();
            }
            double dr;
            dr = (retailRate * discountRate) / 100;
            return dr;
        }
        if ((getRefundBill().getPaymentMethod() == PaymentMethod.Credit) && (toInstitution != null)) {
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

    public String toSettleReturnById(Long billId) {
        if (billId == null) {
            JsfUtil.addErrorMessage("No Bill ID provided.");
            return null;
        }
        Bill bill = getBillFacade().find(billId);
        return toSettleReturn(bill);
    }

    public String toSettleReturn(Bill selecttedItemReturnBill) {
        System.out.println("toSettleReturn");
        System.out.println("args = " + selecttedItemReturnBill);

        if (selecttedItemReturnBill == null) {
            JsfUtil.addErrorMessage("No Bill. Programmatic Error. Inform system administrator.");
            return null;
        }
        if (selecttedItemReturnBill.getBillTypeAtomic() == null) {
            JsfUtil.addErrorMessage("No Bill. Programmatic Error. Inform system administrator.");
            return null;
        }
        if (selecttedItemReturnBill.getBillTypeAtomic() != BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY) {
            JsfUtil.addErrorMessage("Wrong Bill Type. Programmatic Error. Inform system administrator.");
            return null;
        }
        if (alreadyPaid(selecttedItemReturnBill)) {
            JsfUtil.addErrorMessage("This bill is already paid");
            return null;
        }
        this.itemReturnBill = billService.reloadBill(selecttedItemReturnBill);

        if (this.itemReturnBill == null) {
            JsfUtil.addErrorMessage("No Bill. Programmatic Error. Inform system administrator.");
            return null;
        }

        Bill originalSaleBill = this.itemReturnBill.getReferenceBill();
        // Day-limit/approval gate is enforced at the item-return step (SaleReturnController/PreReturnController), not here — intentional, see issue #22055.

        if (originalSaleBill == null) {
            JsfUtil.addErrorMessage("No Bill. Programmatic Error. Inform system administrator.");
            return null;
        }

        Bill originalSalePreBill = originalSaleBill.getReferenceBill();

        Bill reloadedReturnBill = this.itemReturnBill;

        prepareForNewRefundForPharmacyReturnItems();

        this.itemReturnBill = reloadedReturnBill;

        refundBill = new Bill();
        refundBill.copy(this.itemReturnBill);
        refundBill.copyValue(this.itemReturnBill);
        refundBill.setBillType(BillType.PharmacySale);
        refundBill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS);
        refundBill.setReferenceBill(this.itemReturnBill);

        List<Payment> originalPayments = billService.fetchBillPayments(originalSaleBill);

        if (originalPayments == null || originalPayments.isEmpty()) {
            originalPayments = billService.fetchBillPayments(originalSalePreBill);
        }

        if (originalPayments == null) {
            JsfUtil.addErrorMessage("Payments for the Original Bill is null. Programmatic Error. Inform system administrator.");
            return null;
        }
        if (originalPayments.isEmpty()) {
            JsfUtil.addErrorMessage("No Payment for the Original Bill. Programmatic Error. Inform system administrator.");
            return null;
        }

        System.out.println("=== TOSETTLE RETURN: About to initialize refund payments ===");
        // Initialize payment method data based on original payments
        initializeRefundPaymentFromOriginalPayments(originalPayments);
        System.out.println("=== TOSETTLE RETURN: Completed initialization ===");
        return "/pharmacy/pharmacy_bill_return_pre_cash?faces-redirect=true";
    }

    public void prepareForNewRefundForPharmacyReturnItems() {
        printPreview = false;
        selectedAlternative = null;
        refundBill = null;
        saleBill = null;
        itemReturnBill = null;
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
        replaceableStocks = null;
        billItems = null;
        itemsWithoutStocks = null;
        paymentMethodData = null;
        cashPaid = 0;
        netTotal = 0;
        balance = 0;
        editingQty = null;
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

    public SearchKeyword getSearchKeyword() {
        if (searchKeyword == null) {
            searchKeyword = new SearchKeyword();
        }
        return searchKeyword;
    }

    public void setSearchKeyword(SearchKeyword searchKeyword) {
        this.searchKeyword = searchKeyword;
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public List<PharmacyRefundBillDTO> getBillDTOs() {
        return billDTOs;
    }

    public void setBillDTOs(List<PharmacyRefundBillDTO> billDTOs) {
        this.billDTOs = billDTOs;
    }

    public Map<Long, List<PharmacyReturnCashBillDTO>> getReturnCashBillsMap() {
        return returnCashBillsMap;
    }

    public void setReturnCashBillsMap(Map<Long, List<PharmacyReturnCashBillDTO>> returnCashBillsMap) {
        this.returnCashBillsMap = returnCashBillsMap;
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
        if (getRefundBill().getPaymentMethod() == null) {
            return true;
        }
        if (getRefundBill().getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {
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
            double remain = Math.abs(calculatRemainForMultiplePaymentTotal());
            if (remain > 1.0) {
                JsfUtil.addErrorMessage("Mismatch in differences of multiple payment method total and bill total");
                return true;
            }
        }
        if (paymentService.checkPaymentMethodError(getRefundBill().getPaymentMethod(), getPaymentMethodData(), getRefundBill().getNetTotal(), cashPaid, getRefundBill().getPatient(), getRefundBill().getToStaff())) {
            return true;
        }
        if ((getRefundBill().getPaymentMethod() == PaymentMethod.Cash) && ((getCashPaid() - getRefundBill().getNetTotal()) < 0.0)) {
            JsfUtil.addErrorMessage("Please select tendered amount correctly");
            return true;
        }
        return false;
    }

    private boolean errorCheckForSaleBillAraedyAddToStock() {
        Bill b = getBillFacade().find(getRefundBill().getId());
        if (b.isCancelled()) {
            return true;
        }
        return false;
    }

    private void saveSaleBill() {
        getSaleBill().copy(getRefundBill());
        getSaleBill().copyValue(getRefundBill());

        getSaleBill().setBillType(BillType.PharmacySale);
        getSaleBill().setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER);

        getSaleBill().setDepartment(getSessionController().getLoggedUser().getDepartment());
        getSaleBill().setInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());

        getBillBean().setPaymentMethodData(getSaleBill(), getSaleBill().getPaymentMethod(), paymentMethodData);

        getSaleBill().setBillDate(new Date());
        getSaleBill().setBillTime(new Date());
        getSaleBill().setCreatedAt(Calendar.getInstance().getTime());
        getSaleBill().setCreater(getSessionController().getLoggedUser());

        getSaleBill().setReferenceBill(getRefundBill());

        getSaleBill().setInsId(getRefundBill().getInsId());
        getSaleBill().setDeptId(getRefundBill().getDeptId());

        updateBalanceInBill(refundBill, getSaleBill(), refundBill.getPaymentMethod(), paymentMethodData);

//        getSaleBill().setCashPaid(cashPaid);
//        getSaleBill().setBalance(cashPaid - getPreBill().getNetTotal());
        if (getSaleBill().getId() == null) {
            getBillFacade().create(getSaleBill());
        }

        updatePreBill();
    }

    public void updateBalanceInBill(Bill preBill, Bill saleBill, PaymentMethod salePaymentMethod, PaymentMethodData paymentMethodDataForSaleBill) {
        if (salePaymentMethod == PaymentMethod.Cash) {
            saleBill.setCashPaid(cashPaid);
            saleBill.setBalance(cashPaid - preBill.getNetTotal());
        } else if (salePaymentMethod == PaymentMethod.Card) {
            saleBill.setBalance(paymentMethodDataForSaleBill.getCreditCard().getTotalValue() - preBill.getNetTotal());
        } else if (salePaymentMethod == PaymentMethod.Cheque) {
            saleBill.setBalance(paymentMethodData.getCheque().getTotalValue() - preBill.getNetTotal());
        } else if (salePaymentMethod == PaymentMethod.MultiplePaymentMethods) {
            saleBill.setBalance(calculatRemainForMultiplePaymentTotal());
        } else if (salePaymentMethod == PaymentMethod.Slip) {
            saleBill.setBalance(paymentMethodData.getSlip().getTotalValue() - preBill.getNetTotal());
        } else if (salePaymentMethod == PaymentMethod.ewallet) {
            saleBill.setBalance(paymentMethodData.getEwallet().getTotalValue() - preBill.getNetTotal());
        } else {
            saleBill.setBalance(-preBill.getNetTotal());
        }
    }

    private void saveBill() {
        getRefundBill().setNetTotal(0 - Math.abs(getRefundBill().getNetTotal()));
        getRefundBill().setTotal(0 - Math.abs(getRefundBill().getTotal()));
        getRefundBill().setDiscount(0 - Math.abs(getRefundBill().getDiscount()));
        getRefundBill().setHospitalFee(0 - Math.abs(getRefundBill().getHospitalFee()));
        getRefundBill().setProfessionalFee(0 - Math.abs(getRefundBill().getProfessionalFee()));

        getRefundBill().setBillType(BillType.PharmacySale);
        getRefundBill().setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS);
        getRefundBill().setReferenceBill(getItemReturnBill());
        getRefundBill().setDepartment(getSessionController().getLoggedUser().getDepartment());
        getRefundBill().setInstitution(getSessionController().getLoggedUser().getDepartment().getInstitution());
        getRefundBill().setComments(refundComment);
        getRefundBill().setCreater(getSessionController().getLoggedUser());

        getBillBean().setPaymentMethodData(getRefundBill(), getRefundBill().getPaymentMethod(), paymentMethodData);

        getRefundBill().setBillDate(new Date());
        getRefundBill().setBillTime(new Date());

        // Generate Department ID based on configured strategy
        String deptId;
        if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Retail Sale Return Item Payments - Prefix + Department Code + Institution Code + Year + Yearly Number", false)) {
            deptId = getBillNumberBean().departmentBillNumberGeneratorYearlyWithPrefixDeptInsYearCount(
                    getSessionController().getDepartment(), BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS);
        } else if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Retail Sale Return Item Payments - Prefix + Institution Code + Department Code + Year + Yearly Number", false)) {
            deptId = getBillNumberBean().departmentBillNumberGeneratorYearlyWithPrefixInsDeptYearCount(
                    getSessionController().getDepartment(), BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS);
        } else if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Retail Sale Return Item Payments - Prefix + Institution Code + Year + Yearly Number", false)) {
            deptId = getBillNumberBean().departmentBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(
                    getSessionController().getDepartment(), BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS);
        } else {
            deptId = getBillNumberBean().departmentBillNumberGeneratorYearly(
                    getSessionController().getDepartment(), BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS);
        }

        // Generate Institution ID independently according to configuration
        String insId;
        if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Retail Sale Return Item Payments - Prefix + Institution Code + Year + Yearly Number", false)) {
            insId = deptId; // Same number as deptId: do not consume the yearly counter twice
        } else if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Retail Sale Return Item Payments - Prefix + Institution Code + Department Code + Year + Yearly Number", false)
                || configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Retail Sale Return Item Payments - Prefix + Department Code + Institution Code + Year + Yearly Number", false)) {
            insId = deptId;
        } else {
            insId = getBillNumberBean().departmentBillNumberGeneratorYearly(
                    getSessionController().getDepartment(), BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS);
        }

        getRefundBill().setDeptId(deptId);
        getRefundBill().setInsId(insId);

        if (getRefundBill().getId() == null) {
            getBillFacade().create(getRefundBill());
            getRefundBill().setCreatedAt(Calendar.getInstance().getTime());
            getRefundBill().setCreater(getSessionController().getLoggedUser());
        } else {
            getBillFacade().edit(getRefundBill());
        }

        // Taken to the mathod settleRefundForReturnItems
        // updateOriginalBillForRefund();
    }

    private void updateItemReturnBill() {
        if (itemReturnBill == null) {
            JsfUtil.addErrorMessage("Programming Error. No Item Return bill");
            return;
        }
        if (itemReturnBill.getBillTypeAtomic() == null) {
            JsfUtil.addErrorMessage("Programming Error. No BTA for Return bill");
            return;
        }
        if (itemReturnBill.getBillTypeAtomic() != BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY) {
            JsfUtil.addErrorMessage("Programming Error. Wrong BTA for Return bill");
            return;
        }
        itemReturnBill.setCompleted(true);
        itemReturnBill.setCompletedAt(new Date());
        itemReturnBill.setCompletedBy(sessionController.getLoggedUser());
        itemReturnBill.setPaid(true);
        itemReturnBill.setPaidAt(new Date());
        itemReturnBill.setPaidBill(refundBill);
        billFacade.edit(itemReturnBill);
    }

    private void updateOriginalBillForRefund() {
        if (getItemReturnBill() == null) {
            throw new RuntimeException("Item return bill is null. Cannot update financial tracking fields.");
        }
        if (getItemReturnBill().getBillTypeAtomic() == null) {
            throw new RuntimeException("Item return bill has no Bill Type Atomic. Cannot update financial tracking fields.");
        }
        if (getItemReturnBill().getBillTypeAtomic() != BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY) {
            throw new RuntimeException("Item return bill is not a BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY. Cannot update financial tracking fields.");
        }
        Bill originalBill = null;
        Bill saleBill = null;
        Bill salePreBill = null;
        if (getItemReturnBill().getReferenceBill() == null) {
            throw new RuntimeException("Item return bill has no referance bill. Cannot update financial tracking fields.");
        } else {
            originalBill = getItemReturnBill().getReferenceBill();
        }

        if (originalBill.getBillTypeAtomic() == null) {
            throw new RuntimeException("Retail Sale bill has no Bill Type Atomic. Cannot update financial tracking fields.");
        }

        if (null == originalBill.getBillTypeAtomic()) {
            throw new RuntimeException("Retail Sale found has a wrong Bill Type Atomic. Cannot update financial tracking fields.");
        } else {
            switch (originalBill.getBillTypeAtomic()) {
                case PHARMACY_RETAIL_SALE:
                    saleBill = originalBill;
                    salePreBill = originalBill.getReferenceBill();
                    break;
                case PHARMACY_RETAIL_SALE_PRE:
                    salePreBill = originalBill;
                    saleBill = originalBill.getReferenceBill();
                    break;
                case PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER:
                    saleBill = originalBill;
                    salePreBill = originalBill.getReferenceBill();
                    break;
                case PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER:
                    salePreBill = originalBill;
                    saleBill = originalBill.getReferenceBill();
                    break;
                default:
                    throw new RuntimeException("Retail Sale found has a wrong Bill Type Atomic. Cannot update financial tracking fields.");
            }
        }

        if (salePreBill == null) {
            throw new RuntimeException("Data integrity issue.");
        }
        if (saleBill == null) {
            throw new RuntimeException("Data integrity issue.");
        }
        double refundAmount = Math.abs(getRefundBill().getNetTotal());
        updateBillFinancialFields(salePreBill, refundAmount);
        updateBillFinancialFields(saleBill, refundAmount);
    }

    private void updateBillFinancialFields(Bill billToUpdate, double refundAmount) {
        // Update refundAmount - add the refund amount
        double currentRefundAmount = billToUpdate.getRefundAmount();
        billToUpdate.setRefundAmount(currentRefundAmount + refundAmount);

        // Update paidAmount - deduct the refund amount only when paid amount exists.
        // A credit bill's paidAmount records credit settlements only, so a refund leaves
        // it unchanged; its due is netTotal - refundAmount - paidAmount (#25465, as #25463 for OPD).
        double currentPaidAmount = billToUpdate.getPaidAmount();
        if (currentPaidAmount > 0 && billToUpdate.getPaymentMethod() != PaymentMethod.Credit) {
            double updatedPaidAmount = currentPaidAmount - refundAmount;
            billToUpdate.setPaidAmount(Math.max(0d, updatedPaidAmount));
        }

        // Update balance for credit bills (only if balance > 0)
        double currentBalance = billToUpdate.getBalance();
        if (currentBalance > 0) {
            billToUpdate.setBalance(Math.max(0d, currentBalance - refundAmount));
        }

        // Save the updated bill
        getBillFacade().edit(billToUpdate);
    }

    private void updatePreBill() {
        getRefundBill().setReferenceBill(getSaleBill());
        getBillFacade().editAndCommit(getRefundBill());
    }

    protected boolean billItemCountMatches() {
        int originalCount = 0;
        Bill fetchedBill = billService.fetchBillById(getRefundBill().getId());
        billService.reloadBill(fetchedBill);
        if ((fetchedBill != null) && (fetchedBill.getBillItems() != null)) {
            originalCount = fetchedBill.getBillItems().size();
        }
        int currentCount = 0;
        if ((getRefundBill() != null) && (getRefundBill().getBillItems() != null)) {
            currentCount = getRefundBill().getBillItems().size();
        }
        return originalCount == currentCount;
    }

    private void saveSaleBillItems() {
        for (BillItem tbi : getRefundBill().getBillItems()) {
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
        getBillFacade().editAndCommit(getSaleBill());
    }

    private void saveSaleBillItems(Payment p) {
        for (BillItem tbi : getRefundBill().getBillItems()) {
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
        for (BillItem tbi : getRefundBill().getBillItems()) {

            BillItem sbi = new BillItem();

            sbi.copy(tbi);
            // sbi.invertAndAssignValuesFromOtherBill(tbi);

            sbi.setBill(getRefundBill());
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
            getRefundBill().getBillItems().add(sbi);
        }
        getBillFacade().edit(getRefundBill());
    }

    public List<Payment> createPaymentsForBill(Bill b) {
        return createMultiplePayments(b, b.getPaymentMethod());
    }

    public List<Payment> createMultiplePayments(Bill bill, PaymentMethod pm) {
        List<Payment> ps = new ArrayList<>();
        if (pm == PaymentMethod.MultiplePaymentMethods) {
            for (ComponentDetail cd : paymentMethodData.getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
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
                        break;
                    case Cheque:
                        p.setChequeDate(cd.getPaymentMethodData().getCheque().getDate());
                        p.setChequeRefNo(cd.getPaymentMethodData().getCheque().getNo());
                        p.setPaidValue(cd.getPaymentMethodData().getCheque().getTotalValue());
                        break;
                    case Cash:
                        p.setPaidValue(cd.getPaymentMethodData().getCash().getTotalValue());
                        break;
                    case ewallet:
                        p.setPaidValue(cd.getPaymentMethodData().getEwallet().getTotalValue());
                        p.setComments(cd.getPaymentMethodData().getEwallet().getComment());
                        break;
                    case PatientDeposit:
                        p.setPaidValue(cd.getPaymentMethodData().getPatient_deposit().getTotalValue());
                        break;
                    case Agent:
                    case Credit:
                    case Slip:
                    case OnCall:
                    case OnlineSettlement:
                    case Staff:
                    case YouOweMe:
                    case MultiplePaymentMethods:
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
                    break;
                case Cheque:
                    p.setChequeDate(paymentMethodData.getCheque().getDate());
                    p.setChequeRefNo(paymentMethodData.getCheque().getNo());
                    p.setPaidValue(paymentMethodData.getCheque().getTotalValue());
                    break;
                case Cash:
                    p.setPaidValue(paymentMethodData.getCash().getTotalValue());
                    break;
                case ewallet:
                    p.setPaidValue(paymentMethodData.getEwallet().getTotalValue());
                    p.setComments(paymentMethodData.getEwallet().getComment());
                    break;
                case Credit:
                    p.setPolicyNo(paymentMethodData.getCredit().getReferralNo());
                    p.setReferenceNo(paymentMethodData.getCredit().getReferenceNo());
                    p.setCreditCompany(paymentMethodData.getCredit().getInstitution());
                    p.setPaidValue(paymentMethodData.getCredit().getTotalValue());
                    p.setComments(paymentMethodData.getCredit().getComment());
                    bill.setToInstitution(paymentMethodData.getCredit().getInstitution());
                    break;
                case PatientDeposit:
                    p.setPaidValue(paymentMethodData.getPatient_deposit().getTotalValue());
                    break;
                case Agent:
                case Slip:
                case OnCall:
                case OnlineSettlement:
                case Staff:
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
        for (BillItem tbi : itemReturnBill.getBillItems()) {

            BillItem sbi = new BillItem();

            sbi.copy(tbi);
            // sbi.invertAndAssignValuesFromOtherBill(tbi);

            sbi.setBill(getRefundBill());
            sbi.setReferanceBillItem(tbi);

            PharmaceuticalBillItem ph = new PharmaceuticalBillItem();
            ph.copy(tbi.getPharmaceuticalBillItem());

            ph.setBillItem(sbi);
            sbi.setPharmaceuticalBillItem(ph);

            if (ph.getId() == null) {
                sbi.setCreatedAt(Calendar.getInstance().getTime());
                sbi.setCreater(getSessionController().getLoggedUser());
                getBillItemFacade().create(sbi);
            } else {
                getBillItemFacade().edit(sbi);
            }

            //        getPharmacyBean().deductFromStock(tbi.getItem(), tbi.getQty(), tbi.getBill().getDepartment());
//            getRefundBill().getBillItems().add(sbi);
        }
    }

    // TODO(body: retention_calls_stubbed_member:checkAndUpdateBalance)
    public boolean errorCheckOnPaymentMethod() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for errorCheckOnPaymentMethod — see lower::lir's module docs");
    }

    public double calculateMultiplePaymentMethodTotal() {
        double multiplePaymentMethodTotalValue = 0;
        if (refundBill.getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {

            for (ComponentDetail cd : getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
                multiplePaymentMethodTotalValue += Math.abs(cd.getPaymentMethodData().getCash().getTotalValue());
                multiplePaymentMethodTotalValue += Math.abs(cd.getPaymentMethodData().getCreditCard().getTotalValue());
                multiplePaymentMethodTotalValue += Math.abs(cd.getPaymentMethodData().getCheque().getTotalValue());
                multiplePaymentMethodTotalValue += Math.abs(cd.getPaymentMethodData().getEwallet().getTotalValue());
                multiplePaymentMethodTotalValue += Math.abs(cd.getPaymentMethodData().getPatient_deposit().getTotalValue());
                multiplePaymentMethodTotalValue += Math.abs(cd.getPaymentMethodData().getSlip().getTotalValue());
                multiplePaymentMethodTotalValue += Math.abs(cd.getPaymentMethodData().getStaffWelfare().getTotalValue());
                multiplePaymentMethodTotalValue += Math.abs(cd.getPaymentMethodData().getStaffCredit().getTotalValue());
            }
        }
        return multiplePaymentMethodTotalValue;
    }

    // TODO(body: retained_name_unbound)
    public double checkAndUpdateBalance() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkAndUpdateBalance — see lower::lir's module docs");
    }

    public String navigateToPrintPharmacyRetailBillSettlePrint() {
        return "/pharmacy/printing/settle_retail_sale_for_cashier?faces-redirect=true";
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
        createPaymentMethodData(p, pm);
        return p;
    }

    public void createPaymentMethodData(Payment p, PaymentMethod pm) {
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

    private boolean validatePaymentRefundMatch() {
        if (getRefundBill() == null) {
            JsfUtil.addErrorMessage("Refund bill is not initialized");
            return true;
        }
        double totalPayments = 0.0;
        if (getRefundBill().getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {
            if (((getPaymentMethodData() != null) && (getPaymentMethodData().getPaymentMethodMultiple() != null)) && (getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() != null)) {
                totalPayments = calculateMultiplePaymentMethodTotal();
            }
        } else {
            totalPayments = getRefundBill().getNetTotal();
        }
        double absRefundTotal = Math.abs(getRefundBill().getNetTotal());
        double absPaymentTotal = Math.abs(totalPayments);
        double difference = Math.abs(absRefundTotal - absPaymentTotal);
        if (difference > 1.0) {
            JsfUtil.addErrorMessage((((("Payment total does not match refund total. " + "Refund Amount: ") + String.format("%.2f", absRefundTotal)) + ", Payment Total: ") + String.format("%.2f", absPaymentTotal)) + ". Please edit payment methods to match the refund amount.");
            return true;
        }
        return false;
    }

    private boolean isCreditSettled() {
        if (getItemReturnBill() == null) {
            return false;
        }
        Bill originalSaleBill = getItemReturnBill().getReferenceBill();
        if (originalSaleBill == null) {
            return false;
        }
        if (originalSaleBill.getPaymentMethod() != PaymentMethod.Credit) {
            return false;
        }
        boolean hasSettlement = ((originalSaleBill.getPaidAmount() > 0.01) || (originalSaleBill.getSettledAmountByPatient() > 0.01)) || (originalSaleBill.getSettledAmountBySponsor() > 0.01);
        return hasSettlement;
    }

    private boolean validateCreditReturnPaymentMethod() {
        if ((getRefundBill() == null) || (getRefundBill().getPaymentMethod() == null)) {
            return false;
        }
        Bill originalSaleBill = getOriginalSaleBill();
        if (originalSaleBill == null) {
            return false;
        }
        if (originalSaleBill.getPaymentMethod() == PaymentMethod.Credit) {
            if (getRefundBill().getPaymentMethod() != PaymentMethod.Credit) {
                JsfUtil.addErrorMessage("This sale was paid using Credit payment method. Refunds must also use Credit payment method only.");
                return true;
            }
        }
        return false;
    }

    private Bill getOriginalSaleBill() {
        if (getItemReturnBill() == null) {
            return null;
        }
        return getItemReturnBill().getReferenceBill();
    }

    public boolean isOriginalBillCredit() {
        Bill originalSaleBill = getOriginalSaleBill();
        if (originalSaleBill == null) {
            return false;
        }
        return originalSaleBill.getPaymentMethod() == PaymentMethod.Credit;
    }

    private boolean claimItemReturnForRefundOrReportError() {
        if ((itemReturnBill == null) || (itemReturnBill.getId() == null)) {
            JsfUtil.addErrorMessage("No Item Return bill to refund");
            return false;
        }
        Map<String, Object> params = new HashMap<>();
        params.put("id", itemReturnBill.getId());
        int updated = getBillFacade().updateByJpql("UPDATE Bill b SET b.paid = true WHERE b.id = :id AND b.paid = false", params);
        if (updated != 1) {
            JsfUtil.addErrorMessage("This return has already been refunded");
            return false;
        }
        itemReturnBill.setPaid(true);
        return true;
    }

    // TODO(body: retention_calls_stubbed_member:createPayment)
    public void settleRefundForReturnItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleRefundForReturnItems — see lower::lir's module docs");
    }

    private void applyRefundSignToPaymentData() {
        PaymentMethodData data = getPaymentMethodData();
        if (data == null) {
            return;
        }

        if (getRefundBill() != null && getRefundBill().getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {
            ComponentDetail multiple = data.getPaymentMethodMultiple();
            if (multiple != null && multiple.getMultiplePaymentMethodComponentDetails() != null) {
                for (ComponentDetail component : multiple.getMultiplePaymentMethodComponentDetails()) {
                    if (component == null) {
                        continue;
                    }
                    negateComponentTotal(component);
                    negatePaymentMethodData(component.getPaymentMethodData());
                }
            }
        } else {
            negatePaymentMethodData(data);
        }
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

    private void clearBill() {
        refundBill = null;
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

    // TODO(body: retention_calls_stubbed_member:addStartShiftFirstMessageForRedirect)
    public String toSettle(Bill billToSettle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toSettle — see lower::lir's module docs");
    }

    public Bill getRefundBill() {
        if (refundBill == null) {
            refundBill = new PreBill();
            refundBill.setBillType(BillType.PharmacyPre);
            refundBill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS);
        }
        return refundBill;
    }

    public void setRefundBill(Bill refundBill) {
        prepareForNewRefundForPharmacyReturnItems();
        this.refundBill = refundBill;
        //System.err.println("Setting Bill " + refundBill);
        printPreview = false;
    }

    public Bill getSaleBill() {
        if (saleBill == null) {
            saleBill = new BilledBill();
        }
        return saleBill;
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

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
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
        if (getRefundBill().getPaymentMethod() == PaymentMethod.PatientDeposit) {
            getPaymentMethodData().getPatient_deposit().setPatient(getRefundBill().getPatient());
            getPaymentMethodData().getPatient_deposit().setTotalValue(getRefundBill().getNetTotal());
            PatientDeposit pd = patientDepositController.getDepositOfThePatient(getRefundBill().getPatient(), sessionController.getDepartment());
            if (pd != null && pd.getId() != null) {
                getPaymentMethodData().getPatient_deposit().getPatient().setHasAnAccount(true);
                getPaymentMethodData().getPatient_deposit().setPatientDepost(pd);
            }
        } else if (getRefundBill().getPaymentMethod() == PaymentMethod.Card) {
            getPaymentMethodData().getCreditCard().setTotalValue(getRefundBill().getNetTotal());
        } else if (getRefundBill().getPaymentMethod() == PaymentMethod.MultiplePaymentMethods) {
            getPaymentMethodData().getPatient_deposit().setPatient(getRefundBill().getPatient());
            getPaymentMethodData().getPatient_deposit().setTotalValue(calculatRemainForMultiplePaymentTotal());
            PatientDeposit pd = patientDepositController.getDepositOfThePatient(getRefundBill().getPatient(), sessionController.getDepartment());

            if (pd != null && pd.getId() != null) {
                boolean hasPatientDeposit = false;
                for (ComponentDetail cd : getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
                    if (cd.getPaymentMethod() == PaymentMethod.PatientDeposit) {
                        hasPatientDeposit = true;
                        cd.getPaymentMethodData().getPatient_deposit().setPatient(getRefundBill().getPatient());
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
        if (getRefundBill() != null
                && getRefundBill().getBillClassType() == BillClassType.RefundBill
                && getRefundBill().getReferenceBill() != null) {
            Bill originalSaleBill = getRefundBill().getReferenceBill();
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

        // Fetch the original sale bill for Staff/Staff_Welfare payment methods
        Bill irb = getItemReturnBill();
        Bill originalSaleBill = null;
        if (irb != null && irb.getReferenceBill() instanceof Bill) {
            originalSaleBill = (Bill) irb.getReferenceBill();
        }

        // If single payment method
        if (originalPayments.size() == 1) {
            Payment originalPayment = originalPayments.get(0);
            getRefundBill().setPaymentMethod(originalPayment.getPaymentMethod());

            System.out.println("Payment Method: " + originalPayment.getPaymentMethod());

            // Initialize paymentMethodData based on payment method
            switch (originalPayment.getPaymentMethod()) {
                case Cash:
                    getPaymentMethodData().getCash().setTotalValue(Math.abs(getRefundBill().getNetTotal()));
                    break;
                case Card:
                    getPaymentMethodData().getCreditCard().setInstitution(originalPayment.getBank());
                    getPaymentMethodData().getCreditCard().setNo(originalPayment.getCreditCardRefNo());
                    getPaymentMethodData().getCreditCard().setComment(originalPayment.getComments());
                    getPaymentMethodData().getCreditCard().setTotalValue(Math.abs(getRefundBill().getNetTotal()));
                    break;
                case Cheque:
                    getPaymentMethodData().getCheque().setInstitution(originalPayment.getBank());
                    getPaymentMethodData().getCheque().setDate(originalPayment.getChequeDate());
                    getPaymentMethodData().getCheque().setNo(originalPayment.getChequeRefNo());
                    getPaymentMethodData().getCheque().setComment(originalPayment.getComments());
                    getPaymentMethodData().getCheque().setTotalValue(Math.abs(getRefundBill().getNetTotal()));
                    break;
                case Slip:
                    getPaymentMethodData().getSlip().setInstitution(originalPayment.getBank());
                    getPaymentMethodData().getSlip().setDate(originalPayment.getPaymentDate());
                    getPaymentMethodData().getSlip().setReferenceNo(originalPayment.getReferenceNo());
                    getPaymentMethodData().getSlip().setComment(originalPayment.getComments());
                    getPaymentMethodData().getSlip().setTotalValue(Math.abs(getRefundBill().getNetTotal()));
                    break;
                case ewallet:
                    getPaymentMethodData().getEwallet().setInstitution(originalPayment.getBank());
                    getPaymentMethodData().getEwallet().setReferenceNo(originalPayment.getReferenceNo());
                    getPaymentMethodData().getEwallet().setNo(originalPayment.getReferenceNo());
                    getPaymentMethodData().getEwallet().setTotalValue(Math.abs(getRefundBill().getNetTotal()));
                    getPaymentMethodData().getEwallet().setComment(originalPayment.getComments());
                    break;
                case PatientDeposit:
                    getPaymentMethodData().getPatient_deposit().setTotalValue(Math.abs(getRefundBill().getNetTotal()));
                    getPaymentMethodData().getPatient_deposit().setPatient(getRefundBill().getPatient());
                    getPaymentMethodData().getPatient_deposit().setComment(originalPayment.getComments());
                    // Load and set the PatientDeposit object for displaying balance
                    if (getRefundBill().getPatient() != null) {
                        PatientDeposit pd = patientDepositController.getDepositOfThePatient(
                                getRefundBill().getPatient(),
                                sessionController.getDepartment()
                        );
                        if (pd != null && pd.getId() != null) {
                            getPaymentMethodData().getPatient_deposit().getPatient().setHasAnAccount(true);
                            getPaymentMethodData().getPatient_deposit().setPatientDepost(pd);
                        }
                    }
                    break;
                case Credit:
                    System.out.println("Credit Company: " + (originalPayment.getCreditCompany() != null ? originalPayment.getCreditCompany().getName() : "NULL"));
                    System.out.println("Policy No: " + originalPayment.getPolicyNo());
                    System.out.println("Reference No: " + originalPayment.getReferenceNo());
                    System.out.println("Comments: " + originalPayment.getComments());

                    getPaymentMethodData().getCredit().setInstitution(originalPayment.getCreditCompany());
                    getPaymentMethodData().getCredit().setReferenceNo(originalPayment.getReferenceNo());
                    getPaymentMethodData().getCredit().setReferralNo(originalPayment.getPolicyNo());
                    getPaymentMethodData().getCredit().setTotalValue(Math.abs(getRefundBill().getNetTotal()));
                    getPaymentMethodData().getCredit().setComment(originalPayment.getComments());

                    System.out.println("After setting - Institution: " + (getPaymentMethodData().getCredit().getInstitution() != null ? getPaymentMethodData().getCredit().getInstitution().getName() : "NULL"));
                    System.out.println("After setting - Referral No: " + getPaymentMethodData().getCredit().getReferralNo());
                    System.out.println("After setting - Reference No: " + getPaymentMethodData().getCredit().getReferenceNo());
                    System.out.println("After setting - Comment: " + getPaymentMethodData().getCredit().getComment());
                    break;
                case Staff:
                    Staff staffForCredit = originalPayment.getToStaff();
                    if (staffForCredit == null && originalSaleBill != null) {
                        staffForCredit = originalSaleBill.getToStaff();
                    }
                    getPaymentMethodData().getStaffCredit().setToStaff(staffForCredit);
                    getPaymentMethodData().getStaffCredit().setTotalValue(Math.abs(getRefundBill().getNetTotal()));
                    getPaymentMethodData().getStaffCredit().setComment(originalPayment.getComments());
                    break;
                case Staff_Welfare:
                    Staff staffForWelfare = originalPayment.getToStaff();
                    if (staffForWelfare == null && originalSaleBill != null) {
                        staffForWelfare = originalSaleBill.getToStaff();
                    }
                    getPaymentMethodData().getStaffWelfare().setToStaff(staffForWelfare);
                    getPaymentMethodData().getStaffWelfare().setTotalValue(Math.abs(getRefundBill().getNetTotal()));
                    getPaymentMethodData().getStaffWelfare().setComment(originalPayment.getComments());
                    break;
                default:
                    // For other payment methods, just set the total value
                    break;
            }
        } // If multiple payment methods
        else {
            getRefundBill().setPaymentMethod(PaymentMethod.MultiplePaymentMethods);

            // Clear any existing multiple payment details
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
                        cd.getPaymentMethodData().getEwallet().setInstitution(originalPayment.getBank());
                        cd.getPaymentMethodData().getEwallet().setReferenceNo(originalPayment.getReferenceNo());
                        cd.getPaymentMethodData().getEwallet().setNo(originalPayment.getReferenceNo());
                        cd.getPaymentMethodData().getEwallet().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getEwallet().setComment(originalPayment.getComments());
                        break;
                    case PatientDeposit:
                        cd.getPaymentMethodData().getPatient_deposit().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getPatient_deposit().setPatient(getRefundBill().getPatient());
                        cd.getPaymentMethodData().getPatient_deposit().setComment(originalPayment.getComments());
                        // Load and set the PatientDeposit object for displaying balance
                        if (getRefundBill().getPatient() != null) {
                            PatientDeposit pd = patientDepositController.getDepositOfThePatient(
                                    getRefundBill().getPatient(),
                                    sessionController.getDepartment()
                            );
                            if (pd != null && pd.getId() != null) {
                                cd.getPaymentMethodData().getPatient_deposit().getPatient().setHasAnAccount(true);
                                cd.getPaymentMethodData().getPatient_deposit().setPatientDepost(pd);
                            }
                        }
                        break;
                    case Credit:
                        cd.getPaymentMethodData().getCredit().setInstitution(originalPayment.getCreditCompany());
                        cd.getPaymentMethodData().getCredit().setReferenceNo(originalPayment.getReferenceNo());
                        cd.getPaymentMethodData().getCredit().setReferralNo(originalPayment.getPolicyNo());
                        cd.getPaymentMethodData().getCredit().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getCredit().setComment(originalPayment.getComments());
                        break;
                    case Staff:
                        Staff staffForCredit = originalPayment.getToStaff();
                        if (staffForCredit == null && originalSaleBill != null) {
                            staffForCredit = originalSaleBill.getToStaff();
                        }
                        cd.getPaymentMethodData().getStaffCredit().setToStaff(staffForCredit);
                        cd.getPaymentMethodData().getStaffCredit().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getStaffCredit().setComment(originalPayment.getComments());
                        break;
                    case Staff_Welfare:
                        Staff staffForWelfare = originalPayment.getToStaff();
                        if (staffForWelfare == null && originalSaleBill != null) {
                            staffForWelfare = originalSaleBill.getToStaff();
                        }
                        cd.getPaymentMethodData().getStaffWelfare().setToStaff(staffForWelfare);
                        cd.getPaymentMethodData().getStaffWelfare().setTotalValue(refundAmount);
                        cd.getPaymentMethodData().getStaffWelfare().setComment(originalPayment.getComments());
                        break;
                    default:
                        // For other payment methods
                        break;
                }

                getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().add(cd);
            }
        }
    }

    public Bill getItemReturnBill() {
        return itemReturnBill;
    }

    public void setItemReturnBill(Bill itemReturnBill) {
        this.itemReturnBill = itemReturnBill;
    }

    private void calculateAndRecordCostingValues(Bill bill) {
        System.out.println("=== calculateAndRecordCostingValues START (Cashier Refund) ===");
        System.out.println("Bill ID: " + (bill != null ? bill.getId() : "null"));
        System.out.println("Bill Type: " + (bill != null ? bill.getBillTypeAtomic() : "null"));

        if (bill == null || bill.getBillItems() == null || bill.getBillItems().isEmpty()) {
            System.out.println("Early return - no bill or bill items");
            return;
        }

        System.out.println("Number of bill items: " + bill.getBillItems().size());

        // Initialize bill finance details if not present
        if (bill.getBillFinanceDetails() == null) {
            BillFinanceDetails billFinanceDetails = new BillFinanceDetails();
            billFinanceDetails.setBill(bill);
            bill.setBillFinanceDetails(billFinanceDetails);
            System.out.println("Created new BillFinanceDetails for bill");
        } else {
            System.out.println("BillFinanceDetails already exists for bill");
        }

        // Initialize bill-level totals
        BigDecimal totalCostValue = BigDecimal.ZERO;
        BigDecimal totalPurchaseValue = BigDecimal.ZERO;
        BigDecimal totalRetailSaleValue = BigDecimal.ZERO;
        BigDecimal totalWholesaleValue = BigDecimal.ZERO;
        BigDecimal totalQuantity = BigDecimal.ZERO;
        BigDecimal totalFreeQuantity = BigDecimal.ZERO;

        // Process each bill item
        int itemIndex = 0;
        for (BillItem billItem : bill.getBillItems()) {
            itemIndex++;
            System.out.println("--- Processing Bill Item " + itemIndex + " ---");
            System.out.println("BillItem ID: " + (billItem != null ? billItem.getId() : "null"));
            System.out.println("BillItem retired: " + (billItem != null ? billItem.isRetired() : "null"));
            System.out.println("BillItem qty: " + (billItem != null ? billItem.getQty() : "null"));

            if (billItem == null || billItem.isRetired()) {
                System.out.println("Skipping retired or null bill item");
                continue;
            }

            // Initialize bill item finance details if not present
            if (billItem.getBillItemFinanceDetails() == null) {
                BillItemFinanceDetails itemFinanceDetails = new BillItemFinanceDetails();
                itemFinanceDetails.setBillItem(billItem);
                billItem.setBillItemFinanceDetails(itemFinanceDetails);
                System.out.println("Created new BillItemFinanceDetails for item");
            } else {
                System.out.println("BillItemFinanceDetails already exists for item");
            }

            // Get pharmaceutical bill item for rate information
            PharmaceuticalBillItem pharmaItem = billItem.getPharmaceuticalBillItem();
            System.out.println("PharmaceuticalBillItem: " + (pharmaItem != null ? "exists" : "null"));
            if (pharmaItem == null) {
                System.out.println("Skipping - no pharmaceutical bill item");
                continue;
            }

            // Get quantities - for returns these will be negative
            BigDecimal qty = BigDecimal.valueOf(billItem.getQty());
            BigDecimal freeQty = BigDecimal.valueOf(pharmaItem.getFreeQty());
            BigDecimal totalQty = qty.add(freeQty);
            System.out.println("Quantities - qty: " + qty + ", freeQty: " + freeQty + ", totalQty: " + totalQty);

            // Get rates from pharmaceutical bill item
            BigDecimal retailRate = BigDecimal.valueOf(pharmaItem.getRetailRate());
            BigDecimal purchaseRate = BigDecimal.valueOf(pharmaItem.getPurchaseRate());
            BigDecimal wholesaleRate = BigDecimal.valueOf(pharmaItem.getWholesaleRate());

            System.out.println("Pharma rates - retail: " + retailRate + ", purchase: " + purchaseRate + ", wholesale: " + wholesaleRate);

            // Get cost rate from item batch (which is the actual cost for returns)
            BigDecimal costRate = purchaseRate; // default fallback
            if (pharmaItem.getItemBatch() != null) {
                Double batchCostRate = pharmaItem.getItemBatch().getCostRate();
                if (batchCostRate != null && batchCostRate > 0) {
                    costRate = BigDecimal.valueOf(batchCostRate);
                    System.out.println("Got costRate from itemBatch.getCostRate(): " + costRate);

                    // Also update the pharmaceutical bill item with this cost rate
                    pharmaItem.setCostRate(costRate.doubleValue());
                    pharmaItem.setPurchaseRate(costRate.doubleValue());
                    System.out.println("Updated PharmaceuticalBillItem costRate to: " + costRate);
                } else {
                    System.out.println("ItemBatch purcahseRate is zero, using purchaseRate as fallback");
                }
            } else {
                System.out.println("No itemBatch available, using purchaseRate as costRate fallback");
            }

            // Calculate values based on total quantity (including free quantities)
            BigDecimal itemRetailValue = retailRate.multiply(totalQty);
            BigDecimal itemPurchaseValue = purchaseRate.multiply(totalQty);
            BigDecimal itemCostValue = costRate.multiply(totalQty);
            BigDecimal itemWholesaleValue = wholesaleRate.multiply(totalQty);

            System.out.println("Calculated values - retail: " + itemRetailValue + ", purchase: " + itemPurchaseValue +
                             ", cost: " + itemCostValue + ", wholesale: " + itemWholesaleValue);

            // Set item-level finance details - enhanced with more comprehensive data
            BillItemFinanceDetails bifd = billItem.getBillItemFinanceDetails();
            System.out.println("Setting values in BillItemFinanceDetails...");

            // RATES (no signs - always positive rates)
            bifd.setLineNetRate(BigDecimal.valueOf(Math.abs(billItem.getNetRate())));
            bifd.setLineGrossRate(BigDecimal.valueOf(Math.abs(billItem.getRate())));
            bifd.setGrossRate(BigDecimal.valueOf(Math.abs(billItem.getRate())));
            bifd.setLineCostRate(costRate.abs()); // costRate from itemBatch (no sign)
            bifd.setCostRate(costRate.abs());
            bifd.setPurchaseRate(purchaseRate.abs());
            bifd.setRetailSaleRate(retailRate.abs());

            // BILL-LEVEL RATES (always 0 for now)
            bifd.setBillCostRate(BigDecimal.ZERO);

            // TOTAL RATES (lineCostRate + billCostRate)
            bifd.setTotalCostRate(bifd.getLineCostRate()); // since billCostRate = 0

            // TOTALS
            bifd.setGrossTotal(BigDecimal.valueOf(billItem.getGrossValue()));
            bifd.setLineGrossTotal(bifd.getGrossTotal()); // no bill-level discounts
            bifd.setLineNetTotal(BigDecimal.valueOf(billItem.getNetValue()));

            // COSTS (with signs - negative for returns as cost goes out)
            BigDecimal lineCost = costRate.multiply(qty.abs()).negate(); // Always negative for returns
            bifd.setLineCost(lineCost);
            bifd.setBillCost(BigDecimal.ZERO);
            bifd.setTotalCost(lineCost); // totalCost = lineCost + billCost

            // QUANTITIES
            bifd.setQuantity(qty);
            bifd.setFreeQuantity(freeQty);
            bifd.setTotalQuantity(totalQty);
            bifd.setQuantityByUnits(qty.abs()); // no packs, same as quantity but positive

            // VALUES AT RATES (positive - valuation of quantity)
            BigDecimal absQty = qty.abs(); // absolute quantity for valuation
            bifd.setValueAtCostRate(costRate.multiply(absQty));
            bifd.setValueAtPurchaseRate(purchaseRate.multiply(absQty));
            bifd.setValueAtRetailRate(retailRate.multiply(absQty));
            bifd.setValueAtWholesaleRate(wholesaleRate.multiply(absQty));

            System.out.println("Set all BillItemFinanceDetails fields successfully");
            System.out.println("Rates - lineNet: " + bifd.getLineNetRate() + ", lineGross: " + bifd.getLineGrossRate() +
                             ", lineCost: " + bifd.getLineCostRate());
            System.out.println("Costs - line: " + lineCost + ", bill: " + bifd.getBillCost() + ", total: " + bifd.getTotalCost());
            System.out.println("Values - cost: " + bifd.getValueAtCostRate() + ", purchase: " + bifd.getValueAtPurchaseRate() +
                             ", retail: " + bifd.getValueAtRetailRate());

            // Set PharmaceuticalBillItem values (positive valuations)
            System.out.println("Setting PharmaceuticalBillItem values...");
            BigDecimal absQtyForPBI = qty.abs(); // absolute quantity for PBI valuations
            pharmaItem.setCostValue(costRate.multiply(absQtyForPBI).doubleValue());
            pharmaItem.setPurchaseValue(purchaseRate.multiply(absQtyForPBI).doubleValue());
            pharmaItem.setRetailValue(retailRate.multiply(absQtyForPBI).doubleValue());

            System.out.println("PBI values - cost: " + pharmaItem.getCostValue() +
                             ", purchase: " + pharmaItem.getPurchaseValue() +
                             ", retail: " + pharmaItem.getRetailValue());

            // Save PharmaceuticalBillItem to ensure values are persisted
            if (pharmaItem.getId() == null) {
                System.out.println("PharmaceuticalBillItem is new - will be saved via cascade");
            } else {
                System.out.println("PharmaceuticalBillItem exists, saving explicitly");
                pharmaceuticalBillItemFacade.edit(pharmaItem);
            }

            // Aggregate values for bill level
            totalCostValue = totalCostValue.add(itemCostValue);
            totalPurchaseValue = totalPurchaseValue.add(itemPurchaseValue);
            totalRetailSaleValue = totalRetailSaleValue.add(itemRetailValue);
            totalWholesaleValue = totalWholesaleValue.add(itemWholesaleValue);
            totalQuantity = totalQuantity.add(qty);
            totalFreeQuantity = totalFreeQuantity.add(freeQty);

            System.out.println("Aggregated totals - cost: " + totalCostValue + ", purchase: " + totalPurchaseValue +
                             ", retail: " + totalRetailSaleValue + ", quantity: " + totalQuantity);

            // Save bill item finance details using JPA cascade persistence
            if (billItem.getBillItemFinanceDetails().getId() == null) {
                System.out.println("BillItemFinanceDetails is new (id == null) - will be saved via cascade");
            } else {
                System.out.println("BillItemFinanceDetails exists, calling billItemFacade.edit()");
                billItemFacade.edit(billItem);
            }
        }

        System.out.println("=== Finished processing all bill items ===");

        // Set bill-level finance details - enhanced with missing fields
        System.out.println("Setting BillFinanceDetails totals...");
        BillFinanceDetails bfd = bill.getBillFinanceDetails();
        bfd.setTotalCostValue(totalCostValue);
        bfd.setTotalPurchaseValue(totalPurchaseValue);
        bfd.setTotalRetailSaleValue(totalRetailSaleValue);
        bfd.setTotalWholesaleValue(totalWholesaleValue);

        // Set missing quantity totals needed for pharmacy income reports
        bfd.setTotalQuantity(totalQuantity);
        bfd.setTotalFreeQuantity(totalFreeQuantity);

        // Set basic totals from bill for reporting consistency
        bfd.setNetTotal(BigDecimal.valueOf(bill.getNetTotal()));
        bfd.setGrossTotal(BigDecimal.valueOf(bill.getTotal()));

        System.out.println("Final BillFinanceDetails totals - cost: " + totalCostValue +
                         ", purchase: " + totalPurchaseValue + ", retail: " + totalRetailSaleValue +
                         ", quantity: " + totalQuantity + ", netTotal: " + bill.getNetTotal());

        // Save bill finance details
        if (bill.getBillFinanceDetails().getId() == null) {
            System.out.println("BillFinanceDetails is new (id == null) - will be saved via cascade");
        } else {
            System.out.println("BillFinanceDetails exists, calling billFacade.edit()");
            billFacade.edit(bill);
        }

        System.out.println("=== calculateAndRecordCostingValues COMPLETE (Cashier Refund) ===");
    }
}
