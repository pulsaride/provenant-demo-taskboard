package com.divudi.adapters.out.legacy.bean.report;

import com.divudi.adapters.out.legacy.UiEffects;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.common.AuditEventApplicationController;
import com.divudi.bean.common.BillController;
import com.divudi.adapters.out.legacy.bean.common.ReportTimerController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.BillListWithTotals;
import com.divudi.adapters.out.legacy.core.data.dataStructure.DatedBills;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PharmacyDetail;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PharmacyPaymetMethodSummery;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PharmacySummery;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.domain.core.data.dto.CategoryMovementReportDTO;
import com.divudi.domain.core.data.dto.PharmacyGrnBillItemDTO;
import com.divudi.core.data.reports.PharmacyReports;
import com.divudi.adapters.out.legacy.core.data.table.String1Value3;
import com.divudi.domain.core.data.table.String1Value6;
import com.divudi.adapters.out.legacy.core.data.table.String2Value4;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.pharmacy.Amp;
import com.divudi.core.entity.pharmacy.ItemBatch;
import com.divudi.core.entity.pharmacy.ItemsDistributors;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.core.entity.pharmacy.Vmp;
import com.divudi.adapters.out.legacy.core.facade.AmpFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemsDistributorsFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.core.light.common.BillLight;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.BillService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import java.io.Serializable;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class PharmacySaleReportController implements Serializable {

    public PharmacySaleReportController() {
    }

    Category category;

    Item item;

    Vmp vmp;

    private Date fromDate;

    private Date toDate;

    private WebUser user;

    List<String1Value6> saleValuesCash;

    List<String1Value6> saleValuesCheque;

    List<String1Value6> saleValuesSlip;

    List<String1Value6> saleValuesCard;

    List<String1Value6> saleValuesCredit;

    List<String1Value6> wholeSaleValuesCash;

    List<String1Value6> wholeSaleValuesCheque;

    List<String1Value6> wholeSaleValuesSlip;

    List<String1Value6> wholeSaleValuesCard;

    List<String1Value6> wholeSaleValuesCredit;

    List<String1Value6> bhtIssues;

    List<String1Value6> unitIssues;

    List<BillItem> billItems;

    List<BillItem> wholeSaleBillItems;

    private List<Bill> bills;

    private Department department;

    Department toDepartment;

    private Institution institution;

    private double grantNetTotal;

    private double grantTotal;

    private double grantNetTotalWholeSale;

    private double grantProfessional;

    private double grantDiscount;

    private double grantCashTotal;

    private double grantCreditTotal;

    private double grantCardTotal;

    private double grantDiscountWholeSale;

    private double grantCashTotalWholeSale;

    private double grantCreditTotalWholeSale;

    private double grantCardTotalWholeSale;

    private PharmacySummery billedSummery;

    PharmacySummery billedWholeSaleSummery;

    private PharmacyDetail billedDetail;

    private PharmacyDetail cancelledDetail;

    private PharmacyDetail refundedDetail;

    private PharmacyDetail billedDetailWholeSale;

    private PharmacyDetail cancelledDetailWholeSale;

    private PharmacyDetail refundedDetailWholeSale;

    private PharmacyPaymetMethodSummery billedPaymentSummery;

    SearchKeyword searchKeyword;

    double totalPSCashBV = 0.0;

    double totalPSCashCC = 0.0;

    double totalPSCashRV = 0.0;

    double totalPSCashNV = 0.0;

    double totalPSCashBC = 0.0;

    double totalPSCashRC = 0.0;

    double totalPSCashNC = 0.0;

    double totalPSCreditBV = 0.0;

    double totalPSCreditCC = 0.0;

    double totalPSCreditRV = 0.0;

    double totalPSCreditNV = 0.0;

    double totalPSCreditBC = 0.0;

    double totalPSCreditRC = 0.0;

    double totalPSCreditNC = 0.0;

    double totalPSCardBV = 0.0;

    double totalPSCardCC = 0.0;

    double totalPSCardRV = 0.0;

    double totalPSCardNV = 0.0;

    double totalPSCardBC = 0.0;

    double totalPSCardRC = 0.0;

    double totalPSCardNC = 0.0;

    double totalPSSlipBV = 0.0;

    double totalPSSlipCC = 0.0;

    double totalPSSlipRV = 0.0;

    double totalPSSlipNV = 0.0;

    double totalPSSlipBC = 0.0;

    double totalPSSlipRC = 0.0;

    double totalPSSlipNC = 0.0;

    double totalPSChequeBV = 0.0;

    double totalPSChequeCC = 0.0;

    double totalPSChequeRV = 0.0;

    double totalPSChequeNV = 0.0;

    double totalPSChequeBC = 0.0;

    double totalPSChequeRC = 0.0;

    double totalPSChequeNC = 0.0;

    double totalPWSCashBV = 0.0;

    double totalPWSCashCC = 0.0;

    double totalPWSCashRV = 0.0;

    double totalPWSCashNV = 0.0;

    double totalPWSCashBC = 0.0;

    double totalPWSCashRC = 0.0;

    double totalPWSCashNC = 0.0;

    double totalPWSCreditBV = 0.0;

    double totalPWSCreditCC = 0.0;

    double totalPWSCreditRV = 0.0;

    double totalPWSCreditNV = 0.0;

    double totalPWSCreditBC = 0.0;

    double totalPWSCreditRC = 0.0;

    double totalPWSCreditNC = 0.0;

    double totalPWSCardBV = 0.0;

    double totalPWSCardCC = 0.0;

    double totalPWSCardRV = 0.0;

    double totalPWSCardNV = 0.0;

    double totalPWSCardBC = 0.0;

    double totalPWSCardRC = 0.0;

    double totalPWSCardNC = 0.0;

    double totalPWSSlipBV = 0.0;

    double totalPWSSlipCC = 0.0;

    double totalPWSSlipRV = 0.0;

    double totalPWSSlipNV = 0.0;

    double totalPWSSlipBC = 0.0;

    double totalPWSSlipRC = 0.0;

    double totalPWSSlipNC = 0.0;

    double totalPWSChequeBV = 0.0;

    double totalPWSChequeCC = 0.0;

    double totalPWSChequeRV = 0.0;

    double totalPWSChequeNV = 0.0;

    double totalPWSChequeBC = 0.0;

    double totalPWSChequeRC = 0.0;

    double totalPWSChequeNC = 0.0;

    double totalBHTIssueBV = 0.0;

    double totalBHTIssueCC = 0.0;

    double totalBHTIssueRV = 0.0;

    double totalBHTIssueNV = 0.0;

    double totalBHTIssueBC = 0.0;

    double totalBHTIssueRC = 0.0;

    double totalBHTIssueNC = 0.0;

    double totalUnitIssueBV = 0.0;

    double totalUnitIssueCC = 0.0;

    double totalUnitIssueRV = 0.0;

    double totalUnitIssueNV = 0.0;

    double totalUnitIssueBC = 0.0;

    double totalUnitIssueRC = 0.0;

    double totalUnitIssueNC = 0.0;

    List<Bill> labBhtIssueBilledBills;

    double labBhtIssueBilledBillTotals;

    private double totalFreeQuantity = 0.0;

    @Inject
    AuditEventApplicationController auditEventApplicationController;

    @Inject
    BillController billController;

    @Inject
    CommonReport commonReport;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    BillService billService;

    @Autowired
    @Lazy
    InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    ItemsDistributorsFacade itemsDistributorsFacade;

    @Inject
    private ReportTimerController reportTimerController;

    List<DistributerWithDestributorItem> distributerWithDestributorItems;

    List<ItemsWithDistributer> itemsWithDistributers;

    List<BillLight> billLights;

    PaymentScheme paymentScheme;

    PaymentMethod paymentMethod;

    List<Item> nonMovingItems;

    @Autowired
    @Lazy
    StockFacade stockFacade;

    @Autowired
    @Lazy
    ItemFacade itemFacade;

    @Autowired
    @Lazy
    AmpFacade ampFacade;

    List<Amp> amps;

    List<Item> items;

    Department departmentMoving;

    private List<PharmacyGrnBillItemDTO> pharmacyGrnBillItemDTOS;

    @Inject
    private SessionController sessionController;

    List<String1Value3> string1Value3s;

    List<CategoryMovementReportRow> categoryMovementReportRows;

    List<CategoryMovementReportDTO> categoryMovementReportDtos;

    double totalOpdSale;

    double totalWholesale;

    double totalDisposal;

    double totalDisposalQty;

    double totalTransferReceive;

    double totalInwardIssue;

    double totalDepartmentIssue;

    double totalTatalValue;

    double totalPurchaseValue;

    double totalMargineValue;

    double totalQty;

    private static final List<BillTypeAtomic> CATEGORY_MOVEMENT_OPD_SALE = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE,
            BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER
    ));

    private static final List<BillTypeAtomic> CATEGORY_MOVEMENT_OPD_SALE_REVERSAL = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED_PRE,
            BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY,
            BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS_PREBILL,
            BillTypeAtomic.PHARMACY_RETAIL_SALE_REFUND,
            // A cashier-settled pre bill that was never paid: SearchController.addToStock()
            // puts its stock back (PharmacyBean.reAddToStock -> addToStock with the pbi, so it
            // has StockHistory). It undoes a PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER sale.
            BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_ADD_TO_STOCK
    ));

    private static final List<BillTypeAtomic> CATEGORY_MOVEMENT_WHOLESALE = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.PHARMACY_WHOLESALE_PRE
    ));

    private static final List<BillTypeAtomic> CATEGORY_MOVEMENT_WHOLESALE_REVERSAL = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.PHARMACY_WHOLESALE_CANCELLED,
            // No code writes PHARMACY_WHOLESALE_REFUND today; listed so a future refund is counted
            BillTypeAtomic.PHARMACY_WHOLESALE_REFUND
    ));

    private static final List<BillTypeAtomic> CATEGORY_MOVEMENT_INWARD_ISSUE = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD,
            BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE
    ));

    private static final List<BillTypeAtomic> CATEGORY_MOVEMENT_INWARD_ISSUE_REVERSAL = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION,
            BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN,
            BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_CANCELLATION,
            BillTypeAtomic.DIRECT_ISSUE_THEATRE_MEDICINE_RETURN,
            BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_THEATRE_CANCELLATION,
            // Ward returns reach the pharmacy in two steps. RETURN_MEDICINE_INWARD is the
            // ward-side bill (department = ward, stock ward -> porter), so it is NOT counted:
            // it would show a reversal on the ward. The pharmacy's own reversal is
            // ACCEPT_RETURN_MEDICINE_INWARD (porter -> pharmacy stock, with StockHistory).
            // Theatre returns are written as DIRECT_ISSUE_INWARD_MEDICINE_RETURN by
            // BhtIssueReturnController; DIRECT_ISSUE_THEATRE_MEDICINE_RETURN and
            // RETURN_MEDICINE_THEATRE have no writer today and are listed for the future.
            BillTypeAtomic.ACCEPT_RETURN_MEDICINE_INWARD,
            BillTypeAtomic.RETURN_MEDICINE_THEATRE
    ));

    private static final List<BillTypeAtomic> CATEGORY_MOVEMENT_DEPARTMENT_ISSUE = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.PHARMACY_DIRECT_ISSUE,
            BillTypeAtomic.PHARMACY_ISSUE
    ));

    private static final List<BillTypeAtomic> CATEGORY_MOVEMENT_DEPARTMENT_ISSUE_REVERSAL = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.PHARMACY_DIRECT_ISSUE_CANCELLED,
            BillTypeAtomic.PHARMACY_ISSUE_CANCELLED,
            BillTypeAtomic.PHARMACY_ISSUE_RETURN
    ));

    private static final List<BillTypeAtomic> CATEGORY_MOVEMENT_DISPOSAL = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE
    ));

    private static final List<BillTypeAtomic> CATEGORY_MOVEMENT_DISPOSAL_REVERSAL = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_CANCELLED,
            BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_RETURN
    ));

    private static final List<BillTypeAtomic> CATEGORY_MOVEMENT_TRANSFER_RECEIVE = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.PHARMACY_RECEIVE
    ));

    private static final List<BillTypeAtomic> CATEGORY_MOVEMENT_TRANSFER_RECEIVE_REVERSAL = Collections.unmodifiableList(Arrays.asList(
            BillTypeAtomic.PHARMACY_RECEIVE_CANCELLED
    ));

    private static final String CATEGORY_MOVEMENT_ROW_MOVEMENT = "Movement";

    private static final String CATEGORY_MOVEMENT_ROW_REVERSAL = "Cancellation / Return";

    @Autowired
    @Lazy
    DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    ItemBatchFacade itemBatchFacade;

    List<ItemWithDepBHTIssue> itemWithDepBHTIssues;

    double totalBHTIssue;

    List<PaymentSchemeSummery> paymentSchemeSummerys;

    List<PaymentSchemeSummery> paymentSchemeSummeryWholeSale;

    double billTotal;

    double canTotal;

    double refTotal;

    double billTotalWholeSale;

    double canTotalWholeSale;

    double refTotalWholeSale;

    double discountTotal;

    @Inject
    PaymentSchemeController paymentSchemeController;

    public String navigateToReportPharmacyRetailSaleBillList() {
        return "/pharmacy/report_pharmacy_retail_sale_bill_list";
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public Category getCategory() {
        return category;
    }

    public List<Item> getNonMovingItems() {
        return nonMovingItems;
    }

    public void setNonMovingItems(List<Item> nonMovingItems) {
        this.nonMovingItems = nonMovingItems;
    }

    public void fillNonMoving() {
        HashMap m = new HashMap();
        m.put("dpt", getDepartmentMoving());
        String j;
        j = (((("select s.itemBatch.item " + " from Stock s ") + " where s.stock > 0 ") + " and s.department=:dpt ") + " group by s.itemBatch.item ") + " order by s.itemBatch.item.name";
        nonMovingItems = itemFacade.findByJpql(j, m);
    }

    public List<PharmacyGrnBillItemDTO> getPharmacyGrnBillItemDTOS() {
        if (pharmacyGrnBillItemDTOS == null) {
            pharmacyGrnBillItemDTOS = new ArrayList<>();
        }
        return pharmacyGrnBillItemDTOS;
    }

    public void setPharmacyGrnBillItemDTOS(List<PharmacyGrnBillItemDTO> pharmacyGrnBillItemDTOS) {
        this.pharmacyGrnBillItemDTOS = pharmacyGrnBillItemDTOS;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public String navigateToMakeNullAndReportItemsWithoutDistributor() {
        makeNull(); // Execute the logic initially in the actionListener
        return "/pharmacy/pharmacy_report_list_amps_with_out_distributor?faces-redirect=true";
    }

    public String navigateToMakeNullAndItemsWithDistributor() {
        makeNull(); // Execute the logic initially in the actionListener
        return "/pharmacy/pharmacy_report_list_distributor_with_distributor_items?faces-redirect=true";
    }

    public String navigateToMakeNullAndItemsWithMultipleDistributorsItemsOnly() {
        makeNull(); // Execute the logic initially in the actionListener
        return "/pharmacy/pharmacy_report_list_grater_than_one_distributor?faces-redirect=true";
    }

    public String navigateToMakeNullAndItemWithMultipleDistributors() {
        makeNull(); // Execute the logic initially in the actionListener
        return "/pharmacy/pharmacy_report_list_item_with_multiple_dealor?faces-redirect=true";
    }

    public void makeNull() {
        fromDate = null;
        category = null;
        toDate = null;
        department = null;
        grantNetTotal = 0;
        grantDiscount = 0;
        grantCardTotal = 0;
        grantCashTotal = 0;
        grantCreditTotal = 0;
        billedSummery = null;
        billedPaymentSummery = null;
        items = null;
        amps = null;
        bills = null;
    }

    public Department getToDepartment() {
        return toDepartment;
    }

    public void setToDepartment(Department toDepartment) {
        this.toDepartment = toDepartment;
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createGRNBillItemTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createGRNBillItemTable — see lower::lir's module docs");
    }

    public double getFreeQtyByPurchaseRateTotal(List<PharmacyGrnBillItemDTO> items) {
        double tot = 0;
        if (items.isEmpty()) {
            return 0;
        }
        for (PharmacyGrnBillItemDTO bi : items) {
            tot += (bi.getFreeQuantity() * bi.getPurchaseRate());
        }
        return tot;
    }

    public double getTotalFreeQty(List<PharmacyGrnBillItemDTO> items) {
        double tot = 0;
        if (items == null || items.isEmpty()) {
            return 0;
        }
        for (PharmacyGrnBillItemDTO bi : items) {
            if (bi != null && bi.getFreeQuantity() != null) {
                double freeQty = bi.getFreeQuantity();
                tot += freeQty;
            }
        }
        return tot;
    }

    private double getSaleValueByDepartmentByBill(Date date, Bill bill, PaymentMethod pm) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("cl", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = (((((" select sum(i.netTotal) " + " from Bill i ") + " where i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp ") + " and type(i)=:cl ") + " and i.createdAt between :fd and :td ";
        if (pm != null) {
            sql += " and i.paymentMethod=:pm ";
            m.put("pm", pm);
        }
        sql += "  order by i.deptId ";
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getSaleValueByDepartmentByBillItem(Date date, Bill bill) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("cl", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = (((((" select sum(i.netValue) " + " from BillItem i ") + " where i.bill.referenceBill.department=:d ") + " and i.bill.retired=false") + " and i.bill.billType=:btp ") + " and type(i.bill)=:cl ") + " and i.bill.createdAt between :fd and :td ";
        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }
        sql += "  order by i.bill.deptId ";
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private List<Object[]> fetchSaleValueByDepartment() {
        if (department == null) {
            JsfUtil.addErrorMessage("Please select department");
            return new ArrayList<>();
        }
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", BillType.PharmacySale);
        sql = "select FUNC('Date',i.createdAt),"
                + " i.bill.billClassType,"
                + " sum(i.netValue)"
                + " from BillItem i "
                + "where i.bill.referenceBill.department=:d "
                //                + " and i.retired=false "
                + " and i.bill.retired=false "
                + " and i.bill.billType=:btp "
                + "and type(i.bill)!=:cl "
                + "and i.bill.createdAt between :fd and :td ";

        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }

        if (user != null) {
            sql += " and i.creater=:wu ";
            m.put("wu", user);
        }

//        sql += " group by FUNC('Date',i.createdAt),i.bill.billClassType"
//                + " order by i.createdAt,i.bill.billClassType ";
        sql += " group by FUNC('Date',i.createdAt),i.bill.billClassType";
        return getBillFacade().findAggregates(sql, m, TemporalType.TIMESTAMP);
    }

    private List<Object[]> fetchSaleValueByDepartment(BillType billType) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", billType);
        sql = "select FUNC('Date',i.createdAt),"
                + " i.bill.billClassType,"
                + " sum(i.netValue)"
                + " from BillItem i "
                + "where i.bill.referenceBill.department=:d "
                //                + " and i.retired=false "
                + " and i.bill.retired=false "
                + " and i.bill.billType=:btp "
                + "and type(i.bill)!=:cl "
                + "and i.bill.createdAt between :fd and :td ";

        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }

        sql += " group by FUNC('Date',i.createdAt),i.bill.billClassType"
                + " order by i.createdAt,i.bill.billClassType ";
        return getBillFacade().findAggregates(sql, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: legacy_framework_local_type)
    public void createTableSaleBillItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableSaleBillItems — see lower::lir's module docs");
    }

    public double fetchSaleByBillTotal(List<BillItem> bis) {
        double db = 0.0;
        for (BillItem bi : bis) {
            //System.out.println("bi = " + db);
            db = db + bi.getNetValue();
            //System.out.println("bi2 = " + db);

        }
        return db;
    }

    public void createSaleBillItems() {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", BillType.PharmacySale);
        sql = "select i "
                + " from BillItem i "
                + "where i.bill.referenceBill.department=:d "
                //                + " and i.retired=false "
                + " and i.bill.retired=false "
                + " and i.bill.billType=:btp "
                + "and type(i.bill)!=:cl "
                + "and i.bill.createdAt between :fd and :td ";

        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }

        if (item != null) {
            sql += " and i.item=:itm";
            m.put("itm", item);
        }

        sql += "  order by i.item.name,i.createdAt,i.bill.billClassType ";
        billItems = billItemFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void listPharmactRetailBills() {
        bills = billController.listBills(BillType.PharmacySale, null, department, fromDate, toDate);
    }

    public List<BillItem> createSaleBillItems(BillType billType) {
        String sql;
        Map m = new HashMap();
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", billType);
        sql = "select i "
                + " from BillItem i "
                + " where i.bill.retired=false "
                + " and i.bill.billType=:btp "
                + " and type(i.bill)!=:cl "
                + " and i.bill.createdAt between :fd and :td ";

        if (department != null) {
            sql += " and i.bill.referenceBill.department=:d ";
            m.put("d", getDepartment());
        }

        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }

        if (item != null) {
            sql += " and i.item=:itm";
            m.put("itm", item);
        }

        if (vmp != null) {
            sql += " and i.item.vmp=:vmp";
            m.put("vmp", vmp);
        }

        sql += "  order by i.item.name,i.createdAt,i.bill.billClassType ";
        return billItemFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private List<Object[]> fetchSaleValueByPaymentmethod() {
        String sql;

        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", BillType.PharmacySale);
        sql = "select FUNC('Date',i.createdAt),"
                + " i.bill.paymentMethod,"
                + " sum(i.netValue)"
                + " from BillItem i "
                + "where i.bill.referenceBill.department=:d "
                //                + " and i.retired=false "
                + " and i.bill.retired=false "
                + " and i.bill.billType=:btp "
                + "and type(i.bill)!=:cl "
                + "and i.bill.createdAt between :fd and :td ";

        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }

        sql += " group by FUNC('Date',i.createdAt),i.bill.paymentMethod"
                + " order by i.createdAt,i.bill.paymentMethod ";
        return getBillFacade().findAggregates(sql, m, TemporalType.TIMESTAMP);
    }

    private List<Object[]> fetchSaleValueByPaymentmethodBillDate() {
        String sql;

        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", BillType.PharmacyPre);
        sql = "select FUNC('Date',i.createdAt),"
                + " i.bill.paymentMethod,"
                + " sum(i.netValue)"
                + " from BillItem i "
                + "where i.bill.department=:d "
                //                + " and i.retired=false "
                + " and i.bill.retired=false "
                + " and i.bill.billType=:btp "
                + "and type(i.bill)=:cl "
                + "and i.bill.createdAt between :fd and :td ";

        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }

        sql += " group by FUNC('Date',i.createdAt),i.bill.paymentMethod"
                + " order by i.createdAt,i.bill.paymentMethod ";
        return getBillFacade().findAggregates(sql, m, TemporalType.TIMESTAMP);
    }

    private List<Object[]> fetchSaleValueByPaymentmethod(BillType billType) {
        String sql;

        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", billType);
        sql = "select FUNC('Date',i.createdAt),"
                + " i.bill.paymentMethod,"
                + " sum(i.netValue)"
                + " from BillItem i "
                + "where i.bill.referenceBill.department=:d "
                //                + " and i.retired=false "
                + " and i.bill.retired=false "
                + " and i.bill.billType=:btp "
                + "and type(i.bill)!=:cl "
                + "and i.bill.createdAt between :fd and :td ";

        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }

        sql += " group by FUNC('Date',i.createdAt),i.bill.paymentMethod"
                + " order by i.createdAt,i.bill.paymentMethod ";
        return getBillFacade().findAggregates(sql, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportGrnDetail() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportGrnDetail — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToPharmacyGrnReturn() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToPharmacyGrnReturn — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportGrnDetailBySupplier() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportGrnDetailBySupplier — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportGrnBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportGrnBillItem — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportGrnRegistory() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportGrnRegistory — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportPurchaseBillByDepartment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportPurchaseBillByDepartment — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportPurchaseDetailBySupplier() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportPurchaseDetailBySupplier — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportPurchaseDetail() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportPurchaseDetail — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportGrnAndPurchaseDetail() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportGrnAndPurchaseDetail — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportGrnPaymentDetail() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportGrnPaymentDetail — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportGrnPaymentDetailBySupplier() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportGrnPaymentDetailBySupplier — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportUnitIssueBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportUnitIssueBill — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportUnitIssueDepartmentByDepartment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportUnitIssueDepartmentByDepartment — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportUnitReportByItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportUnitReportByItem — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportUnitReportByItem1() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportUnitReportByItem1 — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportBhtIssueBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportBhtIssueBill — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportBhtIssueBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportBhtIssueBillItem — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateReportBhtIssueByItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateReportBhtIssueByItem — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportStaffIssueBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportStaffIssueBill — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportBhtIssueItemWithMargin() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportBhtIssueItemWithMargin — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportIssueByDateSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportIssueByDateSummary — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportTransferRecieveItemCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportTransferRecieveItemCount — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportCategoryViceMovement() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportCategoryViceMovement — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportCategoryViceMovementItemBach() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportCategoryViceMovementItemBach — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportSummaryAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportSummaryAll — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigateToViewListOfPharmacyReturnWithoutTracingReceipt() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToViewListOfPharmacyReturnWithoutTracingReceipt — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyBillReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyBillReport — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyWholeBillReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyWholeBillReport — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatePharmacyReportCredit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatePharmacyReportCredit — see lower::lir's module docs");
    }

    private List<Object[]> fetchSaleValueByPaymentmethodByBill() {
        String sql;

        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", BillType.PharmacySale);
        sql = "select FUNC('Date',i.createdAt),"
                + " i.paymentMethod,"
                + " sum(i.netTotal)"
                + " from Bill i "
                + "where i.referenceBill.department=:d "
                //                + " and i.retired=false "
                + " and i.retired=false "
                + " and i.billType=:btp "
                + "and type(i)!=:cl "
                + "and i.createdAt between :fd and :td ";

        sql += " group by FUNC('Date',i.createdAt),i.paymentMethod"
                + " order by i.createdAt,i.paymentMethod ";
        return getBillFacade().findAggregates(sql, m, TemporalType.TIMESTAMP);
    }

    private double getSaleValueByDepartment(Date date) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("btp", BillType.PharmacySale);
        sql = (((("select sum(i.bill.netTotal) " + " from BillItem i ") + "where i.bill.referenceBill.department=:d ") + " and i.bill.retired=false ") + " and i.bill.billType=:btp ") + "and i.bill.createdAt between :fd and :td ";
        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private List<Object[]> getSaleValueByDepartmentCategoryWise() {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("btp", BillType.PharmacySale);
        sql = (((((("select i.item.category,sum(i.netValue) " + " from BillItem i ") + "where i.bill.referenceBill.department=:d ") + " and i.bill.retired=false ") + " and i.bill.billType=:btp ") + " and i.bill.createdAt between :fd and :td ") + " group by i.item.category.name") + " order by i.item.category.name ";
        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }
        List<Object[]> saleValue = getBillFacade().findAggregates(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getTransIssueValueByDate(Date date, Bill bill) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("cl", bill.getClass());
        m.put("btp", BillType.PharmacyTransferIssue);
        m.put("tde", getToDepartment());
        sql = ((((((("select sum(i.netTotal) " + "from Bill i ") + " where i.department=:d ") + " and i.retired=false ") + " and i.toDepartment=:tde") + " and i.billType=:btp") + "  and type(i)=:cl") + " and i.createdAt between :fd and :td ") + " order by i.deptId ";
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getSaleValueByDepartmentPaymentScheme(Date date, Bill bill) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("cl", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = ((((("select sum(i.netTotal)" + "  from Bill i") + "  where i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp") + "  and type(i)=:cl ") + " and i.createdAt between :fd and :td ";
        if (paymentMethod != null) {
            sql += " and i.paymentMethod=:pm ";
            m.put("pm", paymentMethod);
        }
        if (paymentScheme != null) {
            sql += " and i.paymentScheme=:ps ";
            m.put("ps", paymentScheme);
        }
        sql += " order by i.deptId ";
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getSaleValueByDepartmentPaymentSchemeP(Bill bill, PaymentScheme ps) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = ((((("select sum(i.netTotal) " + " from Bill i where ") + " i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp ") + " and type(i)=:cl ") + " and i.createdAt between :fd and :td ";
        if (paymentMethod != null) {
            sql += " and i.paymentMethod=:pm ";
            m.put("pm", paymentMethod);
        }
        if (ps != null) {
            sql += " and i.paymentScheme=:ps ";
            m.put("ps", ps);
        }
        sql += " order by i.deptId ";
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getSaleValueByDepartmentPaymentSchemeP(Bill bill, PaymentScheme ps, BillType billType) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", bill.getClass());
        m.put("btp", billType);
        sql = ((((("select sum(i.netTotal) " + " from Bill i where ") + " i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp ") + " and type(i)=:cl ") + " and i.createdAt between :fd and :td ";
        if (paymentMethod != null) {
            sql += " and i.paymentMethod=:pm ";
            m.put("pm", paymentMethod);
        }
        if (ps != null) {
            sql += " and i.paymentScheme=:ps ";
            m.put("ps", ps);
        } else {
            sql += " and i.paymentScheme is null ";
        }
        sql += " order by i.deptId ";
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getIssueValueByDepartment(Date date, Bill bill) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("cl", bill.getClass());
        m.put("btp", BillType.PharmacyBhtPre);
        sql = ((((("select sum(i.netTotal) " + " from Bill i ") + " where i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp") + " and type(i)=:cl ") + " and i.createdAt between :fd and :td order by i.deptId ";
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double calBillFee(Date date, FeeType fTy, BillType[] btyps) {
        String sql;
        Map m = new HashMap();
        sql = ((("select sum(f.feeGrossValue) " + " from BillFee f ") + " where f.bill.retired=false ") + " and f.bill.billType in :btyps ") + " and f.bill.createdAt between :fd and :td ";
        if (institution != null) {
            sql += " and f.bill.toInstitution=:ins ";
            m.put("ins", institution);
        }
        if (department != null) {
            sql += " and f.bill.toDepartment=:dep ";
            m.put("dep", department);
        }
        sql += " and f.fee.feeType=:ft";
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        m.put("fd", fd);
        m.put("td", td);
        List<BillType> lbs = Arrays.asList(btyps);
        m.put("btyps", lbs);
        m.put("ft", fTy);
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calBillFee(Date date, FeeType fTy, BillType btyp) {
        String sql;
        Map m = new HashMap();
        sql = ((("select sum(f.feeGrossValue) " + " from BillFee f ") + " where f.bill.retired=false ") + " and f.bill.billType =:btyp ") + " and f.bill.createdAt between :fd and :td ";
        if (institution != null) {
            sql += " and f.bill.toInstitution=:ins ";
            m.put("ins", institution);
        }
        if (department != null) {
            sql += " and f.bill.toDepartment=:dep ";
            m.put("dep", department);
        }
        sql += " and f.fee.feeType=:ft";
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        m.put("fd", fd);
        m.put("td", td);
        List<BillType> lbs = Arrays.asList(btyp);
        m.put("btyp", lbs);
        m.put("ft", fTy);
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calBillFee(Date date, FeeType fTy) {
        String sql;
        Map m = new HashMap();
        sql = ((((((("select sum(f.feeValue) " + " from BillFee f ") + " where f.bill.retired=false ") + " and f.bill.billType = :billType ") + " and (f.bill.paymentMethod = :pm1 ") + " or f.bill.paymentMethod = :pm2 ") + " or f.bill.paymentMethod = :pm3 ") + " or f.bill.paymentMethod = :pm4) ") + " and f.bill.createdAt between :fd and :td ";
        if (institution != null) {
            sql += " and f.bill.toInstitution=:ins ";
            m.put("ins", institution);
        }
        if (department != null) {
            sql += " and f.bill.toDepartment=:dep ";
            m.put("dep", department);
        }
        sql += " and f.fee.feeType=:ft";
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        m.put("fd", fd);
        m.put("td", td);
        m.put("pm1", PaymentMethod.Cash);
        m.put("pm2", PaymentMethod.Card);
        m.put("pm3", PaymentMethod.Cheque);
        m.put("pm4", PaymentMethod.Slip);
        m.put("billType", BillType.OpdBill);
        m.put("ft", fTy);
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getHandOverValue(Date date) {
        String sql;
        Map m = new HashMap();
        sql = (((((((("select sum(f.total - f.staffFee) " + " from Bill f ") + " where f.retired=false ") + " and f.billType = :billType ") + " and (f.paymentMethod = :pm1 ") + " or f.paymentMethod = :pm2 ") + " or f.paymentMethod = :pm3 ") + " or f.paymentMethod = :pm4) ") + " and f.createdAt between :fd and :td ") + " and f.toInstitution=:ins ";
        if (toDepartment != null) {
            sql += " and f.toDepartment=:dep";
            m.put("dep", toDepartment);
        }
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        m.put("fd", fd);
        m.put("td", td);
        m.put("pm1", PaymentMethod.Cash);
        m.put("pm2", PaymentMethod.Card);
        m.put("pm3", PaymentMethod.Cheque);
        m.put("pm4", PaymentMethod.Slip);
        m.put("billType", BillType.OpdBill);
        m.put("ins", institution);
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getHandOverDiscountValue(Date date) {
        String sql;
        Map m = new HashMap();
        sql = (((((((("select sum(f.discount)" + " from Bill f ") + " where f.retired=false ") + " and f.billType = :billType ") + " and f.createdAt between :fd and :td ") + " and( f.paymentMethod=:pm1") + " or f.paymentMethod=:pm2") + " or f.paymentMethod=:pm3") + " or f.paymentMethod=:pm4 )") + " and f.toInstitution=:ins ";
        if (toDepartment != null) {
            sql += " and f.toDepartment=:dep";
            m.put("dep", toDepartment);
        }
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        m.put("fd", fd);
        m.put("td", td);
        m.put("pm1", PaymentMethod.Cash);
        m.put("pm2", PaymentMethod.Card);
        m.put("pm3", PaymentMethod.Cheque);
        m.put("pm4", PaymentMethod.Slip);
        m.put("billType", BillType.OpdBill);
        m.put("ins", institution);
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getHandOverProfValue(Date date) {
        String sql;
        Map m = new HashMap();
        sql = (((((((("select sum(f.staffFee)" + " from Bill f ") + " where f.retired=false ") + " and f.billType = :billType ") + " and f.createdAt between :fd and :td ") + " and( f.paymentMethod=:pm1") + " or f.paymentMethod=:pm2") + " or f.paymentMethod=:pm3") + " or f.paymentMethod=:pm4 )") + " and f.toInstitution=:ins ";
        if (toDepartment != null) {
            sql += " and f.toDepartment=:dep";
            m.put("dep", toDepartment);
        }
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        m.put("fd", fd);
        m.put("td", td);
        m.put("pm1", PaymentMethod.Cash);
        m.put("pm2", PaymentMethod.Card);
        m.put("pm3", PaymentMethod.Cheque);
        m.put("pm4", PaymentMethod.Slip);
        m.put("billType", BillType.OpdBill);
        m.put("ins", institution);
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getSaleValueByDepartmentByBillItem(Date date, PaymentMethod paymentMethod, Bill bill) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("pm", paymentMethod);
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = ((((((("select sum(i.netValue)" + "  from BillItem i ") + " where i.bill.paymentMethod=:pm ") + " and i.bill.retired=false ") + " and  i.bill.referenceBill.department=:d ") + " and type(i.bill)=:class ") + " and i.bill.billType=:btp") + " and i.bill.createdAt between :fd and :td") + "  order by i.bill.deptId ";
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getSaleValueByDepartmentByBill(Date date, PaymentMethod paymentMethod, Bill bill) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("pm", paymentMethod);
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = ((((((("select sum(i.netTotal)" + "  from Bill i ") + " where i.paymentMethod=:pm ") + " and i.retired=false ") + " and  i.referenceBill.department=:d ") + " and type(i)=:class ") + " and i.billType=:btp") + " and i.createdAt between :fd and :td") + "  order by i.deptId ";
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getSaleValueByDepartmentByBill(Date date, PaymentMethod paymentMethod, Bill bill, BillType billType) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("pm", paymentMethod);
        m.put("class", bill.getClass());
        m.put("btp", billType);
        sql = ((((((("select sum(i.netTotal)" + "  from Bill i ") + " where i.paymentMethod=:pm ") + " and i.retired=false ") + " and  i.referenceBill.department=:d ") + " and type(i)=:class ") + " and i.billType=:btp") + " and i.createdAt between :fd and :td") + "  order by i.deptId ";
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getDiscountValueByDepartmentByBill(Date date, Bill bill, PaymentMethod pm) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("cl", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = ((((("select sum(i.discount)" + " from Bill i ") + " where i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp") + "  and type(i)=:cl ") + " and i.createdAt between :fd and :td ";
        if (pm != null) {
            sql += " and i.paymentMethod=:pm ";
            m.put("pm", pm);
        }
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getDiscountValueByDepartmentByBill(Date date, Bill bill, BillType billType) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("cl", bill.getClass());
        m.put("btp", billType);
        sql = ((((("select sum(i.discount)" + " from Bill i ") + " where i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp") + "  and type(i)=:cl ") + " and i.createdAt between :fd and :td ";
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getDiscountValueByDepartmentByBillItem(Date date, Bill bill) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("cl", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = ((((("select sum(i.discount)" + " from BillItem i ") + " where i.bill.referenceBill.department=:d ") + " and i.bill.retired=false ") + " and i.bill.billType=:btp") + "  and type(i.bill)=:cl ") + " and i.bill.createdAt between :fd and :td ";
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private double getDiscountValueByDepartmentPaymentScheme(Date date, Bill bill) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("cl", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = ((((("select sum(i.discount) " + " from Bill i ") + " where i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp ") + " and type(i)=:cl") + "  and i.createdAt between :fd and :td ";
        if (paymentMethod != null) {
            sql += " and i.paymentMethod=:pm ";
            m.put("pm", paymentMethod);
        }
        if (paymentScheme != null) {
            sql += " and i.paymentScheme=:ps ";
            m.put("ps", paymentScheme);
        }
        double saleValue = getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
        return saleValue;
    }

    private List<Bill> getSaleBillByDepartment(Date date, Bill bill) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = ((((("select i from Bill i " + " where i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp ") + " and type(i)=:class and ") + " i.createdAt between :fd and :td ") + " order by i.deptId ";
        return getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private List<Bill> getSaleBillByDepartment(Date date, Bill bill, PaymentMethod pm) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = (((("select i from Bill i " + " where i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp ") + " and type(i)=:class and ") + " i.createdAt between :fd and :td ";
        if (pm != null) {
            sql += " and i.paymentMethod=:pm ";
            m.put("pm", pm);
        }
        sql += " order by i.deptId ";
        return getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private List<Bill> getSaleBillByDepartment(Date date, Bill bill, BillType billType) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("class", bill.getClass());
        m.put("btp", billType);
        sql = ((((("select i from Bill i " + " where i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp ") + " and type(i)=:class and ") + " i.createdAt between :fd and :td ") + " order by i.deptId ";
        return getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private List<BillItem> getSaleBillItemByDepartment(Date date, Bill bill) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = ((((("select i from BillItem i " + " where i.bill.referenceBill.department=:d ") + " and i.bill.retired=false ") + " and i.bill.billType=:btp ") + " and type(i.bill)=:class ") + " and i.bill.createdAt between :fd and :td ") + " order by i.bill.deptId ";
        return getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private List<Bill> getSaleBillByDepartmentPaymentScheme(Date date, Bill bill) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = (((("select i from Bill i " + " where i.referenceBill.department=:d  ") + " and i.retired=false ") + " and i.billType=:btp") + "  and type(i)=:class ") + " and i.createdAt between :fd and :td ";
        if (paymentMethod != null) {
            sql += " and i.paymentMethod=:pm ";
            m.put("pm", paymentMethod);
        }
        if (paymentScheme != null) {
            sql += " and i.paymentScheme=:ps ";
            m.put("ps", paymentScheme);
        }
        sql += " order by i.deptId ";
        return getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private List<Bill> getIssueBillByDepartment(Date date, Bill bill) {
        Date fd = CommonFunctions.getStartOfDay(date);
        Date td = CommonFunctions.getEndOfDay(date);
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", fd);
        m.put("td", td);
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacyBhtPre);
        sql = ((((("select i from Bill i " + " where i.referenceBill.department=:d  ") + " and i.retired=false ") + " and i.billType=:btp") + "  and type(i)=:class") + "  and i.createdAt between :fd and :td ") + " order by i.deptId ";
        return getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantNetTotalByDepartment() {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", BillType.PharmacySale);

        sql = "select sum(i.netValue) from BillItem i "
                + " where i.bill.referenceBill.department=:d "
                + " and i.bill.retired=false"
                //                + " and i.retired=false  "
                + " and i.bill.billType=:btp "
                + " and type(i.bill)!=:cl ";

        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }
        if (user != null) {
            sql += " and i.creater=:wu ";
            m.put("wu", user);
        }

        sql += " and i.bill.createdAt between :fd and :td ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantNetTotalByDepartment(PaymentMethod pm) {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", BillType.PharmacySale);

        sql = "select sum(i.netValue) from BillItem i "
                + " where i.bill.referenceBill.department=:d "
                + " and i.bill.retired=false"
                //                + " and i.retired=false  "
                + " and i.bill.billType=:btp "
                + " and type(i.bill)!=:cl ";

        if (pm != null) {
            sql += " and i.bill.paymentMethod=:pm ";
            m.put("pm", pm);
        }

        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }

        sql += " and i.bill.createdAt between :fd and :td ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantNetTotalByDepartment(BillType billType) {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", BillType.PharmacySale);

        sql = "select sum(i.netValue) from BillItem i "
                + " where i.bill.referenceBill.department=:d "
                + " and i.bill.retired=false"
                //                + " and i.retired=false  "
                + " and i.bill.billType=:btp "
                + " and type(i.bill)!=:cl ";

        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }

        sql += " and i.bill.createdAt between :fd and :td ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantNetTotalIssue() {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("tde", getToDepartment());
        m.put("btp", BillType.PharmacyTransferIssue);

        sql = "select sum(i.netTotal)"
                + " from Bill i where i.department=:d "
                + " and i.retired=false "
                + " and i.toDepartment=:tde "
                + " and i.billType=:btp"
                + " and type(i)!=:cl "
                + " and i.createdAt between :fd and :td ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantNetTotalByDepartmentPaymentScheme() {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", BillType.PharmacySale);

        sql = "select sum(i.netTotal)"
                + "  from Bill i"
                + " where i.referenceBill.department=:d "
                + " and i.retired=false "
                + " and i.billType=:btp "
                + "and type(i)!=:cl"
                + " and i.createdAt between :fd and :td ";

        if (paymentMethod != null) {

            sql += " and i.paymentMethod=:pm ";
            m.put("pm", paymentMethod);

        }

        if (paymentScheme != null) {

            sql += " and i.paymentScheme=:ps ";
            m.put("ps", paymentScheme);

        }
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calIssueGrantNetTotalByDepartment() {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("cl", PreBill.class);
        m.put("btp", BillType.PharmacyPre);

        sql = "select sum(i.netTotal)"
                + " from Bill i "
                + "where i.referenceBill.department=:d "
                + " and i.retired=false "
                + " and i.billType=:btp"
                + " and type(i)!=:cl "
                + " and i.createdAt between :fd and :td ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantNetTotalIssue(Bill bill) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", bill.getClass());
        m.put("tde", getToDepartment());
        m.put("btp", BillType.PharmacyTransferIssue);
        sql = (((((("select sum(i.netTotal)" + " from Bill i ") + " where i.department=:d ") + " and i.retired=false ") + " and i.toDepartment=:tde ") + " and i.billType=:btp ") + " and type(i)=:class ") + " and i.createdAt between :fromDate and :toDate ";
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantNetTotalByDepartment(Bill bill) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = (((("select sum(i.netValue)" + " from BillItem i ") + " where i.bill.referenceBill.department=:d ") + " and i.bill.retired=false ") + " and i.bill.billType=:btp ") + " and type(i.bill)=:class ";
        if (category != null) {
            sql += " and i.item.category=:cat ";
            m.put("cat", category);
        }
        if (user != null) {
            sql += " and i.creater=:wu ";
            m.put("wu", user);
        }
        sql += " and i.bill.createdAt between :fromDate and :toDate ";
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantNetTotalByDepartment(Bill bill, PaymentMethod pm) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = (((("select sum(i.netValue)" + " from BillItem i ") + " where i.bill.referenceBill.department=:d ") + " and i.bill.retired=false ") + " and i.bill.billType=:btp ") + " and type(i.bill)=:class ";
        if (pm != null) {
            sql += " and i.bill.paymentMethod=:pm ";
            m.put("pm", pm);
        }
        if (category != null) {
            sql += " and i.item.category=:cat ";
            m.put("cat", category);
        }
        sql += " and i.bill.createdAt between :fromDate and :toDate ";
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantNetTotalByDepartment(Bill bill, BillType billType) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = (((("select sum(i.netValue)" + " from BillItem i ") + " where i.bill.referenceBill.department=:d ") + " and i.bill.retired=false ") + " and i.bill.billType=:btp ") + " and type(i.bill)=:class ";
        if (category != null) {
            sql += " and i.item.category=:cat ";
            m.put("cat", category);
        }
        sql += " and i.bill.createdAt between :fromDate and :toDate ";
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantNetTotalByDepartmentPaymentScheme(Bill bill) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = ((((("select sum(i.netTotal) " + " from Bill i ") + " where i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp ") + " and type(i)=:class ") + " and i.createdAt between :fromDate and :toDate ";
        if (paymentMethod != null) {
            sql += " and i.paymentMethod=:pm ";
            m.put("pm", paymentMethod);
        }
        if (paymentScheme != null) {
            sql += " and i.paymentScheme=:ps ";
            m.put("ps", paymentScheme);
        }
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calIssueGrantNetTotalByDepartment(Bill bill) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacyPre);
        sql = ((((("select sum(i.netTotal)" + "  from Bill i ") + " where i.referenceBill.department=:d ") + " and i.retired=false ") + " and i.billType=:btp") + "  and type(i)=:class ") + " and i.createdAt between :fromDate and :toDate ";
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantHandOverTotal() {
        String sql;
        Map m = new HashMap();
        m.put("ins", getInstitution());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("pm1", PaymentMethod.Cash);
        m.put("pm2", PaymentMethod.Card);
        m.put("pm3", PaymentMethod.Cheque);
        m.put("pm4", PaymentMethod.Slip);
        m.put("btp", BillType.OpdBill);
        m.put("billedIns", getSessionController().getInstitution());
        sql = (((((((("select sum(i.total)  " + " from Bill i where ") + " i.toInstitution=:ins ") + " and i.institution=:billedIns ") + " and i.billType=:btp ") + " and (i.paymentMethod=:pm1 ") + " or i.paymentMethod=:pm2 ") + " or i.paymentMethod=:pm3 ") + " or i.paymentMethod=:pm4 )") + " and i.createdAt between :fromDate and :toDate ";
        if (toDepartment != null) {
            sql += " and i.toDepartment=:dep";
            m.put("dep", toDepartment);
        }
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantHandOverProf() {
        String sql;
        Map m = new HashMap();
        m.put("ins", getInstitution());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("pm1", PaymentMethod.Cash);
        m.put("pm2", PaymentMethod.Card);
        m.put("pm3", PaymentMethod.Cheque);
        m.put("pm4", PaymentMethod.Slip);
        m.put("btp", BillType.OpdBill);
        m.put("billedIns", getSessionController().getInstitution());
        sql = (((((((("select sum(i.staffFee)  " + " from Bill i where ") + " i.toInstitution=:ins ") + " and i.institution=:billedIns ") + " and i.billType=:btp ") + " and (i.paymentMethod=:pm1 ") + " or i.paymentMethod=:pm2 ") + " or i.paymentMethod=:pm3 ") + " or i.paymentMethod=:pm4 )") + " and i.createdAt between :fromDate and :toDate ";
        if (toDepartment != null) {
            sql += " and i.toDepartment=:dep";
            m.put("dep", toDepartment);
        }
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantHandOverDiscount() {
        String sql;
        Map m = new HashMap();
        m.put("ins", getInstitution());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("pm1", PaymentMethod.Cash);
        m.put("pm2", PaymentMethod.Card);
        m.put("pm3", PaymentMethod.Cheque);
        m.put("pm4", PaymentMethod.Slip);
        m.put("btp", BillType.OpdBill);
        m.put("billedIns", getSessionController().getInstitution());
        sql = (((((((("select sum(i.discount)  " + " from Bill i where ") + " i.toInstitution=:ins ") + " and i.institution=:billedIns ") + " and i.billType=:btp ") + " and (i.paymentMethod=:pm1 ") + " or i.paymentMethod=:pm2 ") + " or i.paymentMethod=:pm3 ") + " or i.paymentMethod=:pm4 )") + " and i.createdAt between :fromDate and :toDate ";
        if (toDepartment != null) {
            sql += " and i.toDepartment=:dep";
            m.put("dep", toDepartment);
        }
        return getBillFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantTotalByPaymentMethodByBill(PaymentMethod paymentMethod, Bill bill) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("pm", paymentMethod);
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = (((((("select sum(i.netTotal)" + "  from Bill i") + "  where type(i)=:class") + " and i.retired=false ") + "  and i.paymentMethod=:pm ") + " and  i.referenceBill.department=:d") + " and i.billType=:btp ") + " and i.createdAt between :fromDate and :toDate ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantTotalByPaymentMethodByBill(PaymentMethod paymentMethod, Bill bill, BillType billType) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("pm", paymentMethod);
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", bill.getClass());
        m.put("btp", billType);
        sql = (((((("select sum(i.netTotal)" + "  from Bill i") + "  where type(i)=:class") + " and i.retired=false ") + "  and i.paymentMethod=:pm ") + " and  i.referenceBill.department=:d") + " and i.billType=:btp ") + " and i.createdAt between :fromDate and :toDate ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantTotalByPaymentMethodByBillItem(PaymentMethod paymentMethod, Bill bill) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("pm", paymentMethod);
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", bill.getClass());
        m.put("btp", BillType.PharmacySale);
        sql = (((((("select sum(i.netValue)" + "  from BillItem i") + "  where type(i.bill)=:class") + " and i.bill.retired=false ") + "  and i.bill.paymentMethod=:pm ") + " and  i.bill.referenceBill.department=:d") + " and i.bill.billType=:btp ") + " and i.bill.createdAt between :fromDate and :toDate ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantTotalByPaymentMethodByBillItem(PaymentMethod paymentMethod) {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("pm", paymentMethod);
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", PreBill.class);
        m.put("btp", BillType.PharmacySale);
        sql = "select sum(i.netValue) "
                + " from BillItem i "
                + " where type(i.bill)!=:class "
                //                + " and i.retired=false "
                + " and i.bill.retired=false "
                + " and i.bill.paymentMethod=:pm "
                + " and i.bill.referenceBill.department=:d "
                + " and i.bill.billType=:btp "
                + " and i.bill.createdAt between :fromDate and :toDate ";

        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }

        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantTotalByPaymentMethodByBillItemBillDate(PaymentMethod paymentMethod) {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("pm", paymentMethod);
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", PreBill.class);
        m.put("btp", BillType.PharmacyPre);
        sql = "select sum(i.netValue) "
                + " from BillItem i "
                + " where type(i.bill)=:class "
                //                + " and i.retired=false "
                + " and i.bill.retired=false "
                + " and i.bill.paymentMethod=:pm "
                + " and i.bill.department=:d "
                + " and i.bill.billType=:btp "
                + " and i.bill.createdAt between :fromDate and :toDate ";

        if (category != null) {
            sql += " and i.item.category=:cat";
            m.put("cat", category);
        }

        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantTotalByPaymentMethodByBill(PaymentMethod paymentMethod) {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("pm", paymentMethod);
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", PreBill.class);
        m.put("btp", BillType.PharmacySale);
        sql = "select sum(i.netTotal) "
                + " from Bill i "
                + " where type(i)!=:class "
                + " and i.retired=false "
                + " and i.paymentMethod=:pm "
                + " and i.referenceBill.department=:d "
                + " and i.billType=:btp "
                + " and i.createdAt between :fromDate and :toDate ";

        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantTotalByPaymentMethodByBill(PaymentMethod paymentMethod, BillType billType) {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("pm", paymentMethod);
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("class", PreBill.class);
        m.put("btp", billType);
        sql = "select sum(i.netTotal) "
                + " from Bill i "
                + " where type(i)!=:class "
                + " and i.retired=false "
                + " and i.paymentMethod=:pm "
                + " and i.referenceBill.department=:d "
                + " and i.billType=:btp "
                + " and i.createdAt between :fromDate and :toDate ";

        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantDiscountByDepartmentByBill(Bill bill) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("btp", BillType.PharmacySale);
        m.put("class", bill.getClass());
        sql = (((("select sum(i.discount) from Bill i " + " where type(i)=:class ") + " and i.retired=false  ") + " and i.referenceBill.department=:d ") + " and  i.billType=:btp") + " and i.createdAt between :fromDate and :toDate ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantDiscountByDepartmentByBill(Bill bill, PaymentMethod pm) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("btp", BillType.PharmacySale);
        m.put("class", bill.getClass());
        sql = (((("select sum(i.discount) from Bill i " + " where type(i)=:class ") + " and i.retired=false  ") + " and i.referenceBill.department=:d ") + " and i.billType=:btp ") + " and i.createdAt between :fromDate and :toDate ";
        if (pm != null) {
            sql += " and i.paymentMethod=:pm ";
            m.put("pm", pm);
        }
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantDiscountByDepartmentByBill(Bill bill, BillType billType) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("btp", billType);
        m.put("class", bill.getClass());
        sql = (((("select sum(i.discount) from Bill i " + " where type(i)=:class ") + " and i.retired=false  ") + " and i.referenceBill.department=:d ") + " and  i.billType=:btp") + " and i.createdAt between :fromDate and :toDate ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantDiscountByDepartmentByBillItem(Bill bill) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("btp", BillType.PharmacySale);
        m.put("class", bill.getClass());
        sql = ((((("select sum(i.discount) from BillItem i " + " where type(i.bill)=:class ") + " and i.retired=false  ") + " and i.bill.retired=false  ") + " and i.bill.referenceBill.department=:d ") + " and i.bill.billType=:btp") + " and i.bill.createdAt between :fromDate and :toDate ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantDiscountByDepartmentPaymentScheme(Bill bill) {
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("btp", BillType.PharmacySale);
        m.put("class", bill.getClass());
        sql = ((((("select sum(i.discount) " + " from Bill i ") + " where type(i)=:class ") + " and i.retired=false ") + " and i.referenceBill.department=:d ") + " and i.billType=:btp ") + " and i.createdAt between :fromDate and :toDate ";
        if (paymentMethod != null) {
            sql += " and i.paymentMethod=:pm ";
            m.put("pm", paymentMethod);
        }
        if (paymentScheme != null) {
            sql += " and i.paymentScheme=:ps ";
            m.put("ps", paymentScheme);
        }
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantDiscountByDepartmentByBill() {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("btp", BillType.PharmacySale);
        m.put("class", PreBill.class);
        sql = "select sum(i.discount) from Bill i "
                + " where type(i)!=:class "
                + " and i.referenceBill.department=:d "
                + " and i.retired=false  "
                + " and i.billType=:btp "
                + " and i.createdAt between :fromDate and :toDate ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantDiscountByDepartmentByBill(PaymentMethod pm) {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("btp", BillType.PharmacySale);
        m.put("class", PreBill.class);
        sql = "select sum(i.discount) from Bill i "
                + " where type(i)!=:class "
                + " and i.referenceBill.department=:d "
                + " and i.retired=false  "
                + " and i.billType=:btp "
                + " and i.createdAt between :fromDate and :toDate ";

        if (pm != null) {
            sql += " and i.paymentMethod=:pm ";
            m.put("pm", pm);
        }

        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantDiscountByDepartmentByBill(BillType billType) {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("btp", billType);
        m.put("class", PreBill.class);
        sql = "select sum(i.discount) from Bill i "
                + " where type(i)!=:class "
                + " and i.referenceBill.department=:d "
                + " and i.retired=false  "
                + " and i.billType=:btp "
                + " and i.createdAt between :fromDate and :toDate ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantDiscountByDepartmentByBillItem() {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("btp", BillType.PharmacySale);
        m.put("class", PreBill.class);
        sql = "select sum(i.discount)"
                + "  from BillItem i "
                + " where type(i.bill)!=:class "
                + " and i.bill.referenceBill.department=:d "
                //                + " and i.retired=false  "
                + " and i.bill.retired=false  "
                + " and i.bill.billType=:btp "
                + " and i.bill.createdAt between :fromDate and :toDate ";
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calGrantDiscountByDepartmentPaymentScheme() {
        //   List<Stock> billedSummery;
        String sql;
        Map m = new HashMap();
        m.put("d", getDepartment());
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("btp", BillType.PharmacySale);
        m.put("class", PreBill.class);
        sql = "select sum(i.discount) "
                + " from Bill i "
                + " where type(i)!=:class "
                + " and i.retired=false "
                + " and i.referenceBill.department=:d "
                + " and  i.billType=:btp "
                + " and i.createdAt between :fromDate and :toDate ";

        if (paymentMethod != null) {

            sql += " and i.paymentMethod=:pm ";
            m.put("pm", paymentMethod);

        }

        if (paymentScheme != null) {

            sql += " and i.paymentScheme=:ps ";
            m.put("ps", paymentScheme);

        }
        return getBillItemFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createSaleReportByDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createSaleReportByDate — see lower::lir's module docs");
    }

    public void createSaleWholeSaleReportByDate() {
        billedSummery = new PharmacySummery();
        List<String1Value3> listRowSale = setPharmacyBills(fetchSaleValueByDepartment(BillType.PharmacySale));
        billedSummery.setBills(listRowSale);
        billedSummery.setBilledTotal(calGrantNetTotalByDepartment(new BilledBill(), BillType.PharmacySale));
        billedSummery.setCancelledTotal(calGrantNetTotalByDepartment(new CancelledBill(), BillType.PharmacySale));
        billedSummery.setRefundedTotal(calGrantNetTotalByDepartment(new RefundBill(), BillType.PharmacySale));
        grantNetTotal = calGrantNetTotalByDepartment(BillType.PharmacySale);
        List<String1Value3> listRowWholeSale = setPharmacyBills(fetchSaleValueByDepartment(BillType.PharmacyWholeSale));
        billedWholeSaleSummery.setBills(listRowWholeSale);
        billedWholeSaleSummery.setBilledTotal(calGrantNetTotalByDepartment(new BilledBill(), BillType.PharmacyWholeSale));
        billedWholeSaleSummery.setCancelledTotal(calGrantNetTotalByDepartment(new CancelledBill(), BillType.PharmacyWholeSale));
        billedWholeSaleSummery.setRefundedTotal(calGrantNetTotalByDepartment(new RefundBill(), BillType.PharmacyWholeSale));
        grantNetTotalWholeSale = calGrantNetTotalByDepartment(BillType.PharmacyWholeSale);
    }

    public List<String1Value3> setPharmacyBills(List<Object[]> list) {
        TreeMap<Date, String1Value3> hm = new TreeMap<>();
        List<String1Value3> listRow = new ArrayList<>();

        for (Object[] obj : list) {
            Date date = (Date) obj[0];

            BillClassType billClassType = (BillClassType) obj[1];
            Double value = (Double) obj[2];
            //System.out.println("value = " + value);
            //System.out.println("billClassType = " + billClassType);

            DateFormat df = new SimpleDateFormat("dd MMMM yyyy");
            String formattedDate = df.format(date);

            String1Value3 newRow = (String1Value3) hm.get(date);
            if (newRow == null) {
                newRow = new String1Value3();
                newRow.setDate(date);
            } else {
                hm.remove(date);
            }
            String1Value3 sv3 = new String1Value3();
            sv3.setDate(date);

            switch (billClassType) {
                case BilledBill:
                    sv3.setValue1(value);
                    break;
                case CancelledBill:
                    sv3.setValue2(value);
                    break;
                case RefundBill:
                    sv3.setValue3(value);
                    break;
            }
            listRow.add(sv3);

            hm.put(date, sv3);

        }

        //Collections.s
        //List<String1Value3> listRow = new ArrayList<>();
        Iterator it = hm.entrySet().iterator();
        while (it.hasNext()) {
            Map.Entry pairs = (Map.Entry) it.next();
            listRow.add((String1Value3) pairs.getValue());
            //it.remove(); // avoids a ConcurrentModificationException
        }

        return listRow;
    }

    public void createSaleReportByDate2() {
        billedSummery = new PharmacySummery();

        billedSummery.setBills(new ArrayList<String1Value3>());

        Date nowDate = getFromDate();
        Calendar cal = Calendar.getInstance();
        cal.setTime(nowDate);

        while (nowDate.before(getToDate())) {

            DateFormat df = new SimpleDateFormat("dd MMMM yyyy");
            String formattedDate = df.format(nowDate);

            String1Value3 newRow = new String1Value3();
            newRow.setString(formattedDate);
            newRow.setValue1(getSaleValueByDepartment(nowDate));

            billedSummery.getBills().add(newRow);

            Calendar nc = Calendar.getInstance();
            nc.setTime(nowDate);
            nc.add(Calendar.DATE, 1);
            nowDate = nc.getTime();

        }
//
//        billedSummery.setBilledTotal(calGrantNetTotalByDepartment(new BilledBill()));
//        billedSummery.setCancelledTotal(calGrantNetTotalByDepartment(new CancelledBill()));
//        billedSummery.setRefundedTotal(calGrantNetTotalByDepartment(new RefundBill()));

        grantNetTotal = calGrantNetTotalByDepartment();
    }

    public List<String1Value3> getString1Value3s() {
        return string1Value3s;
    }

    public void createCategoryMovementReport() {
        Date startTime = new Date();

        String jpql;
        Map m = new HashMap();
        PharmaceuticalBillItem pbi = new PharmaceuticalBillItem();
//        pbi.getBillItem().getBill().getCreatedAt();
//        pbi.getBillItem().getBill().getBillType();
//        pbi.getBillItem().getItem();
//        pbi.getPurchaseRate();
//
//        pbi.getBillItem().getBill().getDepartment();
//        pbi.getBillItem().getNetValue();
//        pbi.getItemBatch().getPurcahseRate();
//        pbi.getQty();

        m.put("bc", PreBill.class);
        m.put("fd", fromDate);
        m.put("td", toDate);

        jpql = "select pbi.billItem.bill.billType, pbi.billItem.item, sum(pbi.billItem.netValue), sum(pbi.itemBatch.purcahseRate*pbi.qty) "
                + " from PharmaceuticalBillItem pbi "
                + " where type(pbi.billItem.bill)=:bc "
                + " and pbi.billItem.bill.createdAt between :fd and :td ";

        if (category != null) {
            jpql += " and pbi.billItem.item.category=:cat ";
            m.put("cat", category);
        }
        if (department != null) {
            jpql = jpql + " and pbi.billItem.bill.department=:dept ";
            m.put("dept", department);
        }
        jpql = jpql + " group by pbi.billItem.bill.billType, pbi.billItem.item ";
        jpql = jpql + " order by pbi.billItem.item.name ";
        List<Object[]> objs = getBillFacade().findAggregates(jpql, m, TemporalType.TIMESTAMP);
        categoryMovementReportRows = new ArrayList<>();
        Item pi = null;
        CategoryMovementReportRow r;
        r = new CategoryMovementReportRow();
        totalOpdSale = 0.0;
        totalInwardIssue = 0.0;
        totalDepartmentIssue = 0.0;
        totalPurchaseValue = 0.0;
        totalTatalValue = 0.0;
        totalMargineValue = 0.0;
        for (Object o[] : objs) {

            try {

                Item ti;
                BillType tbt;
                double sv;
                double cv;
                ti = (Item) o[1];

                tbt = (BillType) o[0];

                sv = (double) o[2];
                cv = (double) o[3];
                ////System.out.println("cv = " + cv);
                ////System.out.println("sv = " + sv);

                ////System.out.println("pi = " + pi);
                ////System.out.println("ti = " + ti);
                if (pi == null || !ti.equals(pi)) {
                    r = new CategoryMovementReportRow();
                    r.setItem(ti);
                    r.setDepartmentIssue(0.0);
                    r.setInwardIssue(0.0);
                    r.setMarginValue(0.0);
                    r.setOpdSale(0.0);
                    r.setPurchaseValue(0.0);
                    r.setTotal(0.0);
                    r.setTransfer(0.0);
                    r.setTransferIn(0.0);
                    r.setTransferOut(0.0);
                    pi = ti;
                    categoryMovementReportRows.add(r);
                }

                ////System.out.println("tbt = " + tbt);
                switch (tbt) {
                    case PharmacySale:
                    case PharmacyPre:
                        ////System.out.println("pharmacy sale");
                        ////System.out.println("r.getOpdSale() = " + r.getOpdSale());
                        r.setOpdSale(r.getOpdSale() + sv);
                        r.setPurchaseValue(r.getPurchaseValue() + cv);
                        break;
                    case PharmacyBhtPre:
                        ////System.out.println("bht sale ");
                        ////System.out.println("r.getInwardIssue() = " + r.getInwardIssue());
                        r.setInwardIssue(r.getInwardIssue() + sv);
                        r.setPurchaseValue(r.getPurchaseValue() + cv);
                        ////System.out.println("r.getInwardIssue() = " + r.getInwardIssue());
                        break;
                    case PharmacyIssue:
                        ////System.out.println("pharmacy issue ");
                        ////System.out.println("r.getDepartmentIssue() = " + r.getDepartmentIssue());
                        r.setDepartmentIssue(r.getDepartmentIssue() + sv);
                        r.setPurchaseValue(r.getPurchaseValue() + cv);
                        ////System.out.println("r.getDepartmentIssue() = " + r.getDepartmentIssue());
                        break;
                    case PharmacyTransferIssue:
                        ////System.out.println("tx issue ");
                        ////System.out.println("r.getTransferIn() = " + r.getTransferIn());
                        r.setTransferIn(r.getTransferIn() + sv);
                        ////System.out.println("r.getTransferIn() = " + r.getTransferIn());
                        break;
                    case PharmacyTransferReceive:
                        ////System.out.println("tx issue ");
                        ////System.out.println("r.getTransferOut() = " + r.getTransferOut());
                        r.setTransferOut(r.getTransferOut() + sv);
                        ////System.out.println("r.getTransferOut() = " + r.getTransferOut());
                        break;

                    default:
                    ////System.out.println("other bill type");
                }

            } catch (Exception e) {
                ////System.out.println("e = " + e);
            }

            r.setTotal(r.getOpdSale() + r.getInwardIssue() + r.getDepartmentIssue());
            ////System.out.println("r.getTotal() = " + r.getTotal());
            r.setMarginValue(r.getTotal() + r.getPurchaseValue());

            totalOpdSale += r.getOpdSale();
            totalInwardIssue += r.getInwardIssue();
            totalDepartmentIssue += r.getDepartmentIssue();
            totalPurchaseValue += r.getPurchaseValue();
            totalTatalValue += r.getTotal();
            totalMargineValue += r.getMarginValue();
        }
    }

    private boolean isCategoryMovementReversal(BillTypeAtomic a) {
        return ((((CATEGORY_MOVEMENT_OPD_SALE_REVERSAL.contains(a) || CATEGORY_MOVEMENT_WHOLESALE_REVERSAL.contains(a)) || CATEGORY_MOVEMENT_INWARD_ISSUE_REVERSAL.contains(a)) || CATEGORY_MOVEMENT_DEPARTMENT_ISSUE_REVERSAL.contains(a)) || CATEGORY_MOVEMENT_DISPOSAL_REVERSAL.contains(a)) || CATEGORY_MOVEMENT_TRANSFER_RECEIVE_REVERSAL.contains(a);
    }

    private boolean isCategoryMovementForward(BillTypeAtomic a) {
        if (a == null) {
            return false;
        }
        return ((((CATEGORY_MOVEMENT_OPD_SALE.contains(a) || CATEGORY_MOVEMENT_WHOLESALE.contains(a)) || CATEGORY_MOVEMENT_INWARD_ISSUE.contains(a)) || CATEGORY_MOVEMENT_DEPARTMENT_ISSUE.contains(a)) || CATEGORY_MOVEMENT_DISPOSAL.contains(a)) || CATEGORY_MOVEMENT_TRANSFER_RECEIVE.contains(a);
    }

    private List<BillTypeAtomic> categoryMovementAtomics() {
        List<BillTypeAtomic> all = new ArrayList<>();
        all.addAll(CATEGORY_MOVEMENT_OPD_SALE);
        all.addAll(CATEGORY_MOVEMENT_OPD_SALE_REVERSAL);
        all.addAll(CATEGORY_MOVEMENT_WHOLESALE);
        all.addAll(CATEGORY_MOVEMENT_WHOLESALE_REVERSAL);
        all.addAll(CATEGORY_MOVEMENT_INWARD_ISSUE);
        all.addAll(CATEGORY_MOVEMENT_INWARD_ISSUE_REVERSAL);
        all.addAll(CATEGORY_MOVEMENT_DEPARTMENT_ISSUE);
        all.addAll(CATEGORY_MOVEMENT_DEPARTMENT_ISSUE_REVERSAL);
        all.addAll(CATEGORY_MOVEMENT_DISPOSAL);
        all.addAll(CATEGORY_MOVEMENT_DISPOSAL_REVERSAL);
        all.addAll(CATEGORY_MOVEMENT_TRANSFER_RECEIVE);
        all.addAll(CATEGORY_MOVEMENT_TRANSFER_RECEIVE_REVERSAL);
        return all;
    }

    // TODO(external_context: request_url_is_target_address)
    public void createCategoryMovementReportNew() {
        HttpServletRequest request = (HttpServletRequest) UiEffects.current().request();

        String url = request.getRequestURL().toString();

        String ipAddress = request.getRemoteAddr();

        AuditEvent auditEvent = new AuditEvent();
        auditEvent.setEventStatus("Started");
        long duration;
        Date startTime = new Date();
        auditEvent.setEventDataTime(startTime);
        if (sessionController != null && sessionController.getDepartment() != null) {
            auditEvent.setDepartmentId(sessionController.getDepartment().getId());
        }

        if (sessionController != null && sessionController.getInstitution() != null) {
            auditEvent.setInstitutionId(sessionController.getInstitution().getId());
        }
        if (sessionController != null && sessionController.getLoggedUser() != null) {
            auditEvent.setWebUserId(sessionController.getLoggedUser().getId());
        }
        auditEvent.setUrl(url);
        auditEvent.setIpAddress(ipAddress);
        auditEvent.setEventTrigger("createCategoryMovementReportNew()");
        auditEventApplicationController.logAuditEvent(auditEvent);

        Map<String, Object> m = new HashMap<>();
        // bb / rb: the original bill a cancellation points to. A retail or wholesale
        // cancellation pre bill links it as billedBill (PharmacyBean
        // .createPreBillForRetailSaleCancellation); an issue or disposal cancellation
        // links it as referenceBill (PharmacyBillSearch.cancelBill). rbi: the ward
        // return line an ACCEPT_RETURN_MEDICINE_INWARD line was received from; the
        // receive line itself carries no value, so its sale value is netRate x qty
        // of that ward return line.
        String sql = "select b.billTypeAtomic, "
                + " bb.billTypeAtomic, "
                + " rb.billTypeAtomic, "
                + " i.id, "
                + " i.name, "
                + " i.code, "
                + " sum(abs(bi.netValue)), "
                + " sum(abs(ib.purcahseRate * pbi.qty)), "
                + " sum(abs(pbi.qty)), "
                + " sum(abs(rbi.netRate * pbi.qty)) "
                + " from PharmaceuticalBillItem pbi "
                + " join pbi.billItem bi "
                + " join bi.bill b "
                + " join bi.item i "
                + " join pbi.itemBatch ib "
                + " left join b.billedBill bb "
                + " left join b.referenceBill rb "
                + " left join bi.referanceBillItem rbi "
                + " where b.billTypeAtomic in :atomics "
                + " and b.retired = false "
                + " and bi.retired = false "
                + " and b.createdAt between :fd and :td "
                + " and exists (select sh.id from StockHistory sh where sh.pbItem = pbi) ";

        if (category != null) {
            sql += " and i.category.id = :catId ";
            m.put("catId", category.getId());
        }
        if (department != null) {
            sql += " and b.department.id = :deptId ";
            m.put("deptId", department.getId());
        }
        m.put("atomics", categoryMovementAtomics());
        m.put("fd", fromDate);
        m.put("td", toDate);

        sql += " group by b.billTypeAtomic, bb.billTypeAtomic, rb.billTypeAtomic, i.id, i.name, i.code ";
        List<Object[]> objs = getBillFacade().findAggregates(sql, m, TemporalType.TIMESTAMP);

        // One row per item and kind (movement, cancellation/return)
        Map<String, CategoryMovementReportDTO> rowsByKey = new LinkedHashMap<>();
        if (objs != null) {
            for (Object[] o : objs) {
                BillTypeAtomic atomic = (BillTypeAtomic) o[0];
                BillTypeAtomic billedAtomic = (BillTypeAtomic) o[1];
                BillTypeAtomic referenceAtomic = (BillTypeAtomic) o[2];
                Long itemId = (Long) o[3];
                if (atomic == null || itemId == null) {
                    continue;
                }
                double sv = o[6] == null ? 0.0 : ((Number) o[6]).doubleValue();
                double cv = o[7] == null ? 0.0 : ((Number) o[7]).doubleValue();
                double qty = o[8] == null ? 0.0 : ((Number) o[8]).doubleValue();
                if (atomic == BillTypeAtomic.ACCEPT_RETURN_MEDICINE_INWARD && sv == 0) {
                    sv = o[9] == null ? 0.0 : ((Number) o[9]).doubleValue();
                }
                if (sv == 0 && cv == 0 && qty == 0) {
                    continue;
                }
                boolean reversal = isCategoryMovementReversal(atomic);
                // The column follows the movement being reversed: a disposal cancellation
                // is written as PHARMACY_ISSUE_CANCELLED and a wholesale cancellation as
                // PHARMACY_RETAIL_SALE_CANCELLED_PRE, so their own atomic names the wrong column.
                BillTypeAtomic columnAtomic = atomic;
                if (reversal) {
                    if (isCategoryMovementForward(billedAtomic)) {
                        columnAtomic = billedAtomic;
                    } else if (isCategoryMovementForward(referenceAtomic)) {
                        columnAtomic = referenceAtomic;
                    }
                }
                double sign = reversal ? -1.0 : 1.0;
                sv = sign * sv;
                cv = sign * cv;
                qty = sign * qty;

                String key = itemId + (reversal ? "-R" : "-M");
                CategoryMovementReportDTO r = rowsByKey.get(key);
                if (r == null) {
                    r = new CategoryMovementReportDTO();
                    r.setItemId(itemId);
                    r.setItemName((String) o[4]);
                    r.setItemCode((String) o[5]);
                    r.setRowType(reversal ? CATEGORY_MOVEMENT_ROW_REVERSAL : CATEGORY_MOVEMENT_ROW_MOVEMENT);
                    rowsByKey.put(key, r);
                }

                if (CATEGORY_MOVEMENT_OPD_SALE.contains(columnAtomic) || CATEGORY_MOVEMENT_OPD_SALE_REVERSAL.contains(columnAtomic)) {
                    r.setOpdSale(r.getOpdSale() + sv);
                    r.setOpdSaleQty(r.getOpdSaleQty() + qty);
                    r.setPurchaseValue(r.getPurchaseValue() + cv);
                } else if (CATEGORY_MOVEMENT_WHOLESALE.contains(columnAtomic) || CATEGORY_MOVEMENT_WHOLESALE_REVERSAL.contains(columnAtomic)) {
                    r.setWholesale(r.getWholesale() + sv);
                    r.setWholesaleQty(r.getWholesaleQty() + qty);
                    r.setPurchaseValue(r.getPurchaseValue() + cv);
                } else if (CATEGORY_MOVEMENT_INWARD_ISSUE.contains(columnAtomic) || CATEGORY_MOVEMENT_INWARD_ISSUE_REVERSAL.contains(columnAtomic)) {
                    r.setInwardIssue(r.getInwardIssue() + sv);
                    r.setInwardIssueQty(r.getInwardIssueQty() + qty);
                    r.setPurchaseValue(r.getPurchaseValue() + cv);
                } else if (CATEGORY_MOVEMENT_DEPARTMENT_ISSUE.contains(columnAtomic) || CATEGORY_MOVEMENT_DEPARTMENT_ISSUE_REVERSAL.contains(columnAtomic)) {
                    r.setDepartmentIssue(r.getDepartmentIssue() + sv);
                    r.setDepartmentIssueQty(r.getDepartmentIssueQty() + qty);
                    r.setPurchaseValue(r.getPurchaseValue() + cv);
                } else if (CATEGORY_MOVEMENT_DISPOSAL.contains(columnAtomic) || CATEGORY_MOVEMENT_DISPOSAL_REVERSAL.contains(columnAtomic)) {
                    // A disposal has no sale value, so it is shown at purchase value
                    r.setDisposal(r.getDisposal() + cv);
                    r.setDisposalQty(r.getDisposalQty() + qty);
                } else if (CATEGORY_MOVEMENT_TRANSFER_RECEIVE.contains(columnAtomic) || CATEGORY_MOVEMENT_TRANSFER_RECEIVE_REVERSAL.contains(columnAtomic)) {
                    // Stock coming in: shown on its own, not part of the outgoing total.
                    // Signs follow the same rule as the outgoing columns: a receive
                    // (PHARMACY_RECEIVE) is plus, its cancellation (PHARMACY_RECEIVE_CANCELLED)
                    // is minus on the Cancellation / Return row, so the Net footer is the
                    // stock actually kept from transfers.
                    r.setTransferReceive(r.getTransferReceive() + cv);
                    r.setTransferReceiveQty(r.getTransferReceiveQty() + qty);
                }
            }
        }

        categoryMovementReportDtos = new ArrayList<>(rowsByKey.values());
        // Item name, then item id (two items can share a name), then the Movement row first
        categoryMovementReportDtos.sort(Comparator
                .comparing((CategoryMovementReportDTO d) -> d.getItemName() == null ? "" : d.getItemName(), String.CASE_INSENSITIVE_ORDER)
                .thenComparing(CategoryMovementReportDTO::getItemId, Comparator.nullsLast(Comparator.naturalOrder()))
                .thenComparing(d -> CATEGORY_MOVEMENT_ROW_MOVEMENT.equals(d.getRowType()) ? 0 : 1));
        totalOpdSale = 0.0;
        totalWholesale = 0.0;
        totalInwardIssue = 0.0;
        totalDepartmentIssue = 0.0;
        totalDisposal = 0.0;
        totalDisposalQty = 0.0;
        totalTransferReceive = 0.0;
        totalPurchaseValue = 0.0;
        totalTatalValue = 0.0;
        totalMargineValue = 0.0;
        totalQty = 0.0;
        for (CategoryMovementReportDTO row : categoryMovementReportDtos) {
            row.setTotalQty(row.getOpdSaleQty() + row.getWholesaleQty() + row.getInwardIssueQty() + row.getDepartmentIssueQty());
            row.setTotal(row.getOpdSale() + row.getWholesale() + row.getInwardIssue() + row.getDepartmentIssue());
            row.setMarginValue(row.getTotal() - row.getPurchaseValue());

            totalOpdSale += row.getOpdSale();
            totalWholesale += row.getWholesale();
            totalInwardIssue += row.getInwardIssue();
            totalDepartmentIssue += row.getDepartmentIssue();
            totalDisposal += row.getDisposal();
            totalDisposalQty += row.getDisposalQty();
            totalTransferReceive += row.getTransferReceive();
            totalPurchaseValue += row.getPurchaseValue();
            totalTatalValue += row.getTotal();
            totalMargineValue += row.getMarginValue();
            totalQty += row.getTotalQty();
        }

        Date endTime = new Date();
        duration = endTime.getTime() - startTime.getTime();
        auditEvent.setEventDuration(duration);
        auditEvent.setEventStatus("Completed");
        auditEventApplicationController.logAuditEvent(auditEvent);
    }

    public void createCategoryMovementReportByItemBatch() {
        String jpql;
        Map m = new HashMap();

        m.put("bc", PreBill.class);
        m.put("fd", fromDate);
        m.put("td", toDate);

        jpql = "select pbi.billItem.bill.billType, "
                + " pbi.itemBatch, "
                + " sum(pbi.billItem.netValue), "
                + " sum(pbi.qty),"
                + " stk"
                + " from PharmaceuticalBillItem pbi,Stock stk "
                + " where type(pbi.billItem.bill)=:bc "
                + " and stk.itemBatch=pbi.itemBatch "
                + " and pbi.billItem.bill.createdAt between :fd and :td ";

        if (category != null) {
            jpql = jpql + " and pbi.billItem.item.category=:cat";
            m.put("cat", category);
        }

        if (department != null) {
            jpql = jpql + " and pbi.billItem.bill.department=:dept ";
            m.put("dept", department);
        }
        jpql = jpql + " group by pbi.billItem.bill.billType, pbi.itemBatch ";
        jpql = jpql + " order by pbi.itemBatch.item.name ";
        List<Object[]> objs = getBillFacade().findAggregates(jpql, m, TemporalType.TIMESTAMP);
        categoryMovementReportRows = new ArrayList<>();
        ItemBatch pi = null;
        CategoryMovementReportRow r;
        r = new CategoryMovementReportRow();
        totalOpdSale = 0.0;
        totalInwardIssue = 0.0;
        totalDepartmentIssue = 0.0;
        totalPurchaseValue = 0.0;
        totalTatalValue = 0.0;
        totalMargineValue = 0.0;
        for (Object o[] : objs) {

            try {

                ItemBatch itemBatch;
                BillType billType;
                Stock stock;
                double netValue;
                double qty;

                billType = (BillType) o[0];
                itemBatch = (ItemBatch) o[1];
                netValue = (double) o[2];
                qty = (double) o[3];
                stock = (Stock) o[4];

                //System.out.println("***billType = " + billType);
                //System.out.println("itemBatch.getItem().getName() = " + itemBatch.getItem().getName());
                //System.out.println("qty = " + qty);
                if (pi == null || !itemBatch.equals(pi)) {
                    r = new CategoryMovementReportRow();
                    r.setItemBatch(itemBatch);
                    r.setStock(stock);
                    r.setDepartmentIssue(0.0);
                    r.setInwardIssue(0.0);
                    r.setMarginValue(0.0);
                    r.setOpdSale(0.0);
                    r.setPurchaseValue(0.0);
                    r.setTotal(0.0);
                    r.setTransfer(0.0);
                    r.setTransferIn(0.0);
                    r.setTransferOut(0.0);
                    pi = itemBatch;
                    categoryMovementReportRows.add(r);
                }

//                ////System.out.println("tbt = " + tbt);
                switch (billType) {
                    case PharmacySale:
                    case PharmacyPre:
//                        ////System.out.println("pharmacy sale");
//                        ////System.out.println("r.getOpdSale() = " + r.getOpdSale());
                        r.setOpdSale(r.getOpdSale() + netValue);
                        r.setOpdSaleQty(qty);
                        r.setPurchaseValue(r.getPurchaseValue() + (itemBatch.getPurcahseRate() * r.getOpdSaleQty()));
                        break;
                    case PharmacyBhtPre:
//                        ////System.out.println("bht sale ");
//                        ////System.out.println("r.getInwardIssue() = " + r.getInwardIssue());
                        r.setInwardIssue(r.getInwardIssue() + netValue);
                        r.setInwardIssueQty(qty);
                        r.setPurchaseValue(r.getPurchaseValue() + (itemBatch.getPurcahseRate() * r.getInwardIssueQty()));
//                        ////System.out.println("r.getInwardIssue() = " + r.getInwardIssue());
                        break;
                    case PharmacyIssue:
//                        ////System.out.println("pharmacy issue ");
//                        ////System.out.println("r.getDepartmentIssue() = " + r.getDepartmentIssue());
                        r.setDepartmentIssue(r.getDepartmentIssue() + netValue);
                        r.setDepartmentIssueQty(qty);
                        r.setPurchaseValue(r.getPurchaseValue() + (itemBatch.getPurcahseRate() * r.getDepartmentIssueQty()));
//                        ////System.out.println("r.getDepartmentIssue() = " + r.getDepartmentIssue());
                        break;
                    case PharmacyTransferIssue:
//                        ////System.out.println("tx issue ");
//                        ////System.out.println("r.getTransferIn() = " + r.getTransferIn());
                        r.setTransferIn(r.getTransferIn() + netValue);
//                        ////System.out.println("r.getTransferIn() = " + r.getTransferIn());
                        break;
                    case PharmacyTransferReceive:
//                        ////System.out.println("tx issue ");
//                        ////System.out.println("r.getTransferOut() = " + r.getTransferOut());
                        r.setTransferOut(r.getTransferOut() + netValue);
//                        ////System.out.println("r.getTransferOut() = " + r.getTransferOut());
                        break;

                    default:
                    ////System.out.println("other bill type");
                }

            } catch (Exception e) {
                ////System.out.println("e = " + e);
            }

            r.setTotal(r.getOpdSale() + r.getInwardIssue() + r.getDepartmentIssue());
            ////System.out.println("r.getTotal() = " + r.getTotal());
            r.setMarginValue(r.getTotal() + r.getPurchaseValue());

            totalOpdSale += r.getOpdSale();
            totalInwardIssue += r.getInwardIssue();
            totalDepartmentIssue += r.getDepartmentIssue();
            totalPurchaseValue += r.getStock().getStock() * r.getItemBatch().getPurcahseRate();
            totalTatalValue += r.getTotal();
            totalMargineValue += r.getMarginValue();
        }
    }

    public void createCategoryMovementReportByItemBatch2() {
        Date startTime = new Date();

        String jpql;
        Map m = new HashMap();

        m.put("bc", PreBill.class);
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bts", Arrays.asList(new BillType[]{BillType.PharmacyTransferIssue, BillType.PharmacyTransferReceive}));

        jpql = "select pbi.billItem.bill.billType, "
                + " pbi.itemBatch, "
                + " pbi.billItem, "
                + " stk "
                + " from PharmaceuticalBillItem pbi,Stock stk "
                + " where (type(pbi.billItem.bill)=:bc or (type(pbi.billItem.bill)!=:bc and pbi.billItem.bill.billType in :bts)) "
                + " and stk.itemBatch=pbi.itemBatch "
                + " and pbi.billItem.bill.createdAt between :fd and :td ";

        if (category != null) {
            jpql = jpql + " and pbi.billItem.item.category=:cat";
            m.put("cat", category);
        }

        if (department != null) {
            jpql = jpql + " and pbi.billItem.bill.department=:dept ";
            m.put("dept", department);
        }
        jpql = jpql + " group by pbi.billItem.bill.billType, pbi.itemBatch, pbi.billItem ";
        jpql = jpql + " order by pbi.itemBatch.item.name ";
        List<Object[]> objs = getBillFacade().findAggregates(jpql, m, TemporalType.TIMESTAMP);
        //System.out.println("objs = " + objs.size());
//        List<Object[]> obj = fetchTransferIssueReciveBills();
//        objs.addAll(obj);
//        //System.out.println("objs = " + objs.size());
        categoryMovementReportRows = new ArrayList<>();
        ItemBatch pi = null;
        BillItem bi = null;
        CategoryMovementReportRow r;
        r = new CategoryMovementReportRow();
        totalOpdSale = 0.0;
        totalInwardIssue = 0.0;
        totalDepartmentIssue = 0.0;
        totalPurchaseValue = 0.0;
        totalTatalValue = 0.0;
        totalMargineValue = 0.0;
        for (Object o[] : objs) {
            try {
                ItemBatch itemBatch;
                BillType billType;
                Stock stock;
                double netValue = 0;
                double qty = 0;

                billType = (BillType) o[0];
                itemBatch = (ItemBatch) o[1];
                BillItem billItem = (BillItem) o[2];
                stock = (Stock) o[3];
                if (billItem != null) {
                    netValue = billItem.getNetValue();
                    qty = billItem.getPharmaceuticalBillItem().getQty();
                }
                //System.out.println("****itemBatch.getItem().getName() = " + itemBatch.getItem().getName());
                //System.out.println("billItem.getBill().getInsId() = " + billItem.getBill().getInsId());
                //System.out.println("billType = " + billType);
                //System.out.println("itemBatch = " + itemBatch);
                //System.out.println("billItem.getDiscount() = " + billItem.getDiscount());
                //System.out.println("billItem.getDiscountRate() = " + billItem.getDiscountRate());
                //System.out.println("billItem.getMarginRate() = " + billItem.getMarginRate());
                //System.out.println("billItem.getMarginValue() = " + billItem.getMarginValue());
                //System.out.println("netValue = " + netValue);
                //System.out.println("***qty = " + qty);

                if (pi == null || !itemBatch.equals(pi)) {
                    r = new CategoryMovementReportRow();
                    r.setItemBatch(itemBatch);
                    r.setStock(stock);
                    r.setDepartmentIssue(0.0);
                    r.setInwardIssue(0.0);
                    r.setMarginValue(0.0);
                    r.setOpdSale(0.0);
                    r.setPurchaseValue(0.0);
                    r.setTotal(0.0);
                    r.setTransfer(0.0);
                    r.setTransferIn(0.0);
                    r.setTransferOut(0.0);
                    pi = itemBatch;
                    bi = billItem;
                    categoryMovementReportRows.add(r);
                }

//                ////System.out.println("tbt = " + tbt);
                switch (billType) {
                    case PharmacySale:
                    case PharmacyPre:
                        r.setOpdSale(r.getOpdSale() + netValue);
                        r.setOpdSaleQty(r.getOpdSaleQty() + qty);
                        r.setPurchaseValue(r.getPurchaseValue() + (itemBatch.getPurcahseRate() * qty));
                        r.setOpdDiscount(billItem.getDiscount());
                        totalOpdSale += netValue;
                        break;
                    case PharmacyBhtPre:
//                        ////System.out.println("bht sale ");
//                        ////System.out.println("r.getInwardIssue() = " + r.getInwardIssue());
                        r.setInwardIssue(r.getInwardIssue() + netValue);
                        r.setInwardIssueQty(r.getInwardIssueQty() + qty);
                        r.setPurchaseValue(r.getPurchaseValue() + (itemBatch.getPurcahseRate() * qty));
                        r.setInwardMargin(billItem.getMarginValue());
                        totalInwardIssue += netValue;
//                        ////System.out.println("r.getInwardIssue() = " + r.getInwardIssue());
                        break;
                    case PharmacyIssue:
//                        ////System.out.println("pharmacy issue ");
//                        ////System.out.println("r.getDepartmentIssue() = " + r.getDepartmentIssue());
                        r.setDepartmentIssue(r.getDepartmentIssue() + netValue);
                        r.setDepartmentIssueQty(r.getDepartmentIssueQty() + qty);
                        r.setPurchaseValue(r.getPurchaseValue() + (itemBatch.getPurcahseRate() * qty));
                        totalDepartmentIssue += netValue;
//                        ////System.out.println("r.getDepartmentIssue() = " + r.getDepartmentIssue());
                        break;
                    case PharmacyTransferIssue:
//                        ////System.out.println("tx issue ");
//                        ////System.out.println("r.getTransferIn() = " + r.getTransferIn());
                        //System.out.println("qty IN = " + qty);
                        r.setTransferInQty(r.getTransferInQty() + qty);
                        r.setTransferIn(r.getTransferIn() + (r.getTransferIn() * itemBatch.getPurcahseRate()));
//                        ////System.out.println("r.getTransferIn() = " + r.getTransferIn());
                        break;
                    case PharmacyTransferReceive:
//                        ////System.out.println("tx issue ");
//                        ////System.out.println("r.getTransferOut() = " + r.getTransferOut());
                        //System.out.println("qty OUT = " + qty);
                        r.setTransferOutQty(r.getTransferOutQty() + qty);
                        r.setTransferOut(r.getTransferOut() + (r.getTransferOutQty() * itemBatch.getPurcahseRate()));
//                        ////System.out.println("r.getTransferOut() = " + r.getTransferOut());
                        break;

                    default:
                    ////System.out.println("other bill type");
                }

            } catch (Exception e) {
//                //System.out.println("e = " + e);
            }

            r.setTotal(r.getOpdSale() + r.getInwardIssue() + r.getDepartmentIssue());
            ////System.out.println("r.getTotal() = " + r.getTotal());
            r.setMarginValue(r.getTotal() + r.getPurchaseValue());

            if (r.getItemBatch() != null && r.getStock() != null) {
                totalPurchaseValue += r.getStock().getStock() * r.getItemBatch().getPurcahseRate();
            }
            totalTatalValue += r.getTotal();
            totalMargineValue += r.getMarginValue();
        }
    }

    public List<Object[]> fetchTransferIssueReciveBills() {
        List<Object[]> objects = new ArrayList<>();
        String jpql;
        Map m = new HashMap();

//        m.put("bc", PreBill.class);
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bts", Arrays.asList(new BillType[]{BillType.PharmacyTransferIssue, BillType.PharmacyTransferReceive}));

        jpql = "select pbi.billItem.bill.billType, "
                + " pbi.itemBatch, "
                + " pbi.billItem, "
                + " stk "
                + " from PharmaceuticalBillItem pbi,Stock stk "
                + " where pbi.billItem.bill.billType in :bts"
                //                + " and type(pbi.billItem.bill)=:bc "
                + " and stk.itemBatch=pbi.itemBatch "
                + " and pbi.billItem.bill.createdAt between :fd and :td ";

        if (category != null) {
            jpql = jpql + " and pbi.billItem.item.category=:cat";
            m.put("cat", category);
        }

        if (department != null) {
            jpql = jpql + " and pbi.billItem.bill.department=:dept ";
            m.put("dept", department);
        }
        jpql = jpql + " group by pbi.billItem.bill.billType, pbi.itemBatch, pbi.billItem ";
        jpql = jpql + " order by pbi.itemBatch.item.name ";
        objects = getBillFacade().findAggregates(jpql, m, TemporalType.TIMESTAMP);
        //System.out.println("objects = " + objects.size());
        return objects;
    }

    public List<CategoryMovementReportRow> getCategoryMovementReportRows() {
        return categoryMovementReportRows;
    }

    public void setCategoryMovementReportRows(List<CategoryMovementReportRow> categoryMovementReportRows) {
        this.categoryMovementReportRows = categoryMovementReportRows;
    }

    public List<CategoryMovementReportDTO> getCategoryMovementReportDtos() {
        return categoryMovementReportDtos;
    }

    public void setCategoryMovementReportDtos(List<CategoryMovementReportDTO> categoryMovementReportDtos) {
        this.categoryMovementReportDtos = categoryMovementReportDtos;
    }

    public double getTotalQty() {
        return totalQty;
    }

    public void setTotalQty(double totalQty) {
        this.totalQty = totalQty;
    }

    public void createSaleReportByDate3() {
        List<Object[]> list = getSaleValueByDepartmentCategoryWise();
        string1Value3s = new ArrayList<>();

        for (Object[] obj : list) {
            String1Value3 string1Value3 = new String1Value3();
            string1Value3.setString(((Category) obj[0]).toString());
            string1Value3.setValue1((Double) obj[1]);
            string1Value3s.add(string1Value3);

        }
        grantNetTotal = calGrantNetTotalByDepartment();
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createIssueReportByDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createIssueReportByDate — see lower::lir's module docs");
    }

    public void createLabHadnOverReportByDate() {
        Date startTime = new Date();

        billedSummery = new PharmacySummery();

        billedSummery.setBills(new ArrayList<String1Value3>());

        Date nowDate = getFromDate();
        Calendar cal = Calendar.getInstance();
        cal.setTime(nowDate);

        while (nowDate.before(getToDate())) {

            DateFormat df = new SimpleDateFormat("dd MMMM yyyy");
            String formattedDate = df.format(nowDate);

            String1Value3 newRow = new String1Value3();
            newRow.setString(formattedDate);

            double handOverValue = getHandOverValue(nowDate);

            double discount = getHandOverDiscountValue(nowDate);

            double proTot = getHandOverProfValue(nowDate);

            newRow.setValue1(handOverValue + proTot);
            newRow.setValue2(discount);
            newRow.setValue3(proTot);

            billedSummery.getBills().add(newRow);

            Calendar nc = Calendar.getInstance();
            nc.setTime(nowDate);
            nc.add(Calendar.DATE, 1);
            nowDate = nc.getTime();

        }

        billedSummery.setBilledTotal(calGrantHandOverTotal());
        billedSummery.setCancelledTotal(calGrantHandOverDiscount());
        billedSummery.setRefundedTotal(calGrantHandOverProf());
    }

    public double calValueSale(BillType billType, PaymentMethod paymentMethod, Department department, Bill bill1, Bill bill2) {
        String sql = ((((((("Select sum(b.netTotal) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ") + " and b.paymentMethod=:pm ") + " and b.referenceBill.department=:dep") + " and (type(b)=:class1 ") + " or type(b)=:class2)") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("pm", paymentMethod);
        hm.put("dep", department);
        hm.put("class1", bill1.getClass());
        hm.put("class2", bill2.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double calValue(BillType billType, Department department, Bill bill1, Bill bill2) {
        String sql = (("Select sum(b.netTotal) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += ((" and (b.department=:dep or b.referenceBill.department=:dep) " + " and (type(b)=:class1 ") + " or type(b)=:class2)") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("dep", department);
        hm.put("class1", bill1.getClass());
        hm.put("class2", bill2.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double calValueSale(BillType billType, PaymentMethod paymentMethod, Department department, Bill bill) {
        String sql = (((((("Select sum(b.netTotal) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ") + " and b.paymentMethod=:pm ") + " and b.referenceBill.department=:dep ") + " and type(b)=:class1 ") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("pm", paymentMethod);
        hm.put("dep", department);
        hm.put("class1", bill.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public void createFeeSummeryWithCounts(BillType[] btps) {
        billedSummery = new PharmacySummery();
        billedSummery.setBills(new ArrayList<String1Value3>());
        Date nowDate = getFromDate();
        Calendar cal = Calendar.getInstance();
        cal.setTime(nowDate);
        double hospitalFeeTot = 0.0;
        double profeTotal = 0.0;
        double regentTot = 0.0;
        long countTotal = 0l;
        double hospitalFee;
        double proTot;
        double regentFee;
        long count;

        while (nowDate.before(getToDate())) {

            DateFormat df = new SimpleDateFormat("dd MMMM yyyy");
            String formattedDate = df.format(nowDate);

            String1Value3 newRow = new String1Value3();
            newRow.setString(formattedDate);

            hospitalFee = calBillFee(nowDate, FeeType.OwnInstitution, btps);
            proTot = calBillFee(nowDate, FeeType.Staff, btps);
            regentFee = calBillFee(nowDate, FeeType.Chemical, btps);

            count = billService.calulateRevenueBillItemCount(CommonFunctions.getStartOfDay(nowDate),
                    CommonFunctions.getEndOfDay(nowDate), null, institution, department, btps);
            countTotal += count;

            newRow.setValue1(hospitalFee);
            newRow.setValue2(regentFee);
            newRow.setValue3(proTot);
            newRow.setLongValue1(count);

            hospitalFeeTot += hospitalFee;
            profeTotal += proTot;
            regentTot += regentFee;

            billedSummery.getBills().add(newRow);

            Calendar nc = Calendar.getInstance();
            nc.setTime(nowDate);
            nc.add(Calendar.DATE, 1);
            nowDate = nc.getTime();

        }

        billedSummery.setBilledTotal(hospitalFeeTot);
        billedSummery.setCancelledTotal(profeTotal);
        billedSummery.setRefundedTotal(regentTot);
        billedSummery.setCount(countTotal);
    }

    public void createFeeSummeryWithoutCounts(BillType[] btps) {
        billedSummery = new PharmacySummery();
        billedSummery.setBills(new ArrayList<String1Value3>());
        Date nowDate = getFromDate();
        Calendar cal = Calendar.getInstance();
        cal.setTime(nowDate);
        double hospitalFeeTot = 0.0;
        double profeTotal = 0.0;
        double regentTot = 0.0;
        double hospitalFee;
        double proTot;
        double regentFee;

        while (nowDate.before(getToDate())) {

            DateFormat df = new SimpleDateFormat("dd MMMM yyyy");
            String formattedDate = df.format(nowDate);

            String1Value3 newRow = new String1Value3();
            newRow.setString(formattedDate);

            hospitalFee = calBillFee(nowDate, FeeType.OwnInstitution, btps);
            proTot = calBillFee(nowDate, FeeType.Staff, btps);
            regentFee = calBillFee(nowDate, FeeType.Chemical, btps);

            newRow.setValue1(hospitalFee);
            newRow.setValue2(regentFee);
            newRow.setValue3(proTot);

            hospitalFeeTot += hospitalFee;
            profeTotal += proTot;
            regentTot += regentFee;

            billedSummery.getBills().add(newRow);

            Calendar nc = Calendar.getInstance();
            nc.setTime(nowDate);
            nc.add(Calendar.DATE, 1);
            nowDate = nc.getTime();

        }

        billedSummery.setBilledTotal(hospitalFeeTot);
        billedSummery.setCancelledTotal(profeTotal);
        billedSummery.setRefundedTotal(regentTot);
    }

    public void createDailyOpdFeeSummeryWithCounts() {
        Date startTime = new Date();

        BillType[] btps = new BillType[]{BillType.OpdBill, BillType.LabBill, BillType.InwardBill};
        createFeeSummeryWithCounts(btps);
    }

    public void createDailyOpdFeeSummeryWithoutCounts() {
        Date startTime = new Date();

        BillType[] btps = new BillType[]{BillType.OpdBill, BillType.LabBill};
        createFeeSummeryWithoutCounts(btps);
    }

    public void createDailyInwardFeeSummeryWithCounts() {
        Date startTime = new Date();

        BillType[] btps = new BillType[]{BillType.InwardBill};
        createFeeSummeryWithCounts(btps);
    }

    public void createDailyInwardFeeSummeryWithoutCounts() {
        Date startTime = new Date();

        BillType[] btps = new BillType[]{BillType.InwardBill};
        createFeeSummeryWithoutCounts(btps);
    }

    public void createLabSummeryInward() {
        billedSummery = new PharmacySummery();

        billedSummery.setBills(new ArrayList<String1Value3>());

        Date nowDate = getFromDate();
        Calendar cal = Calendar.getInstance();
        cal.setTime(nowDate);

        double hospitalFeeTot = 0.0;
        double profeTotal = 0.0;
        double regentTot = 0.0;

        //double regentFee;
        while (nowDate.before(getToDate())) {

            DateFormat df = new SimpleDateFormat("dd MMMM yyyy");
            String formattedDate = df.format(nowDate);

            String1Value3 newRow = new String1Value3();
            newRow.setString(formattedDate);

            double hospitalFeeCash = calBillFee(nowDate, FeeType.OwnInstitution, BillType.InwardBill);

            double proTotCash = calBillFee(nowDate, FeeType.Staff, BillType.InwardBill);

            double regentFeeCash = calBillFee(nowDate, FeeType.Chemical, BillType.InwardBill);

//            //inward bills
//            double hospitaFeeInward = calBillFee(nowDate, FeeType.OwnInstitution, BillType.InwardBill);
//            //double
            newRow.setValue1(hospitalFeeCash);
            newRow.setValue2(regentFeeCash);
            newRow.setValue3(proTotCash);

            hospitalFeeTot += hospitalFeeCash;
            profeTotal += proTotCash;
            regentTot += regentFeeCash;

            billedSummery.getBills().add(newRow);

            Calendar nc = Calendar.getInstance();
            nc.setTime(nowDate);
            nc.add(Calendar.DATE, 1);
            nowDate = nc.getTime();

        }

        billedSummery.setBilledTotal(hospitalFeeTot);
        billedSummery.setCancelledTotal(profeTotal);
        billedSummery.setRefundedTotal(regentTot);
    }

    List<Bill> getLabBills(BillType billType, Bill bill) {
        Map hm = new HashMap();
        String sql;
        sql = ((((("SELECT b FROM Bill b " + " WHERE b.createdAt between :fromDate and :toDate ") + " and type(b)=:bill ") + " and b.retired=false ") + " and b.billType=:btp ") + " and b.institution=:ins ") + " and b.department=:dep ";
        hm.put("btp", billType);
        hm.put("bill", bill.getClass());
        hm.put("fromDate", getFromDate());
        hm.put("toDate", getToDate());
        hm.put("ins", getInstitution());
        hm.put("dep", getDepartment());
        return getBillFacade().findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double getLabBillTotal(BillType billType, Bill bill) {
        Map hm = new HashMap();
        String sql;
        sql = ((((("SELECT sum(b.netTotal) FROM Bill b " + " WHERE b.createdAt between :fromDate and :toDate ") + " and type(b)=:bill ") + " and b.retired=false ") + " and b.billType=:btp ") + " and b.institution=:ins ") + " and b.department=:dep ";
        hm.put("btp", billType);
        hm.put("bill", bill.getClass());
        hm.put("fromDate", getFromDate());
        hm.put("toDate", getToDate());
        hm.put("ins", getInstitution());
        hm.put("dep", getDepartment());
        return getBillFacade().findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public void createLabReportByDate() {
        Date startTime = new Date();

        billedSummery = new PharmacySummery();

        billedSummery.setBills(new ArrayList<String1Value3>());

        Date nowDate = getFromDate();
        Calendar cal = Calendar.getInstance();
        cal.setTime(nowDate);

        double hospitalFeeTot = 0.0;
        double profeTotal = 0.0;
        double regentTot = 0.0;

        while (nowDate.before(getToDate())) {

            DateFormat df = new SimpleDateFormat("dd MMMM yyyy");
            String formattedDate = df.format(nowDate);

            String1Value3 newRow = new String1Value3();
            newRow.setString(formattedDate);

            double hospitalFee = calBillFee(nowDate, FeeType.OwnInstitution);

            double proTot = calBillFee(nowDate, FeeType.Staff);

            double regentFee = calBillFee(nowDate, FeeType.Chemical);

            newRow.setValue1(hospitalFee);
            newRow.setValue2(regentFee);
            newRow.setValue3(proTot);

            hospitalFeeTot += hospitalFee;
            profeTotal += proTot;
            regentTot += regentFee;

            billedSummery.getBills().add(newRow);

            Calendar nc = Calendar.getInstance();
            nc.setTime(nowDate);
            nc.add(Calendar.DATE, 1);
            nowDate = nc.getTime();

        }

        billedSummery.setBilledTotal(hospitalFeeTot);
        billedSummery.setCancelledTotal(profeTotal);
        billedSummery.setRefundedTotal(regentTot);
    }

    public double calValue(BillType billType, Department department, Bill bill) {
        String sql = (("Select sum(b.netTotal) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += (" and (b.department=:dep or b.referenceBill.department=:dep) " + " and type(b)=:class1 ") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("dep", department);
        hm.put("class1", bill.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double calValue(BillType billType, PaymentMethod paymentMethod, Department department) {
        String sql = (("Select sum(b.netTotal) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += " and b.paymentMethod=:pm ";
        sql += " and (b.department=:dep or b.referenceBill.department=:dep) " + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("pm", paymentMethod);
        hm.put("dep", department);
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double calValue(BillType billType, Department department) {
        String sql = (("Select sum(b.netTotal) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += " and (b.department=:dep or b.referenceBill.department=:dep) " + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("dep", department);
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public long calCountSale(BillType billType, PaymentMethod paymentMethod, Department department, Bill bill1, Bill bill2) {
        String sql = ((((((("Select count(b) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp") + " and b.paymentMethod=:pm ") + " and b.referenceBill.department=:dep ") + " and (type(b)=:class1 ") + " or type(b)=:class2)") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("pm", paymentMethod);
        hm.put("dep", department);
        hm.put("class1", bill1.getClass());
        hm.put("class2", bill2.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findLongByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public long calCount(BillType billType, Department department, Bill bill1, Bill bill2) {
        String sql = (("Select count(b) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += ((" and (b.department=:dep or b.referenceBill.department=:dep) " + " and (type(b)=:class1 ") + " or type(b)=:class2)") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("dep", department);
        hm.put("class1", bill1.getClass());
        hm.put("class2", bill2.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findLongByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public long calCountSale(BillType billType, PaymentMethod paymentMethod, Department department, Bill bill) {
        String sql = (((((("Select count(b) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ") + " and b.paymentMethod=:pm ") + " and b.referenceBill.department=:dep ") + " and type(b)=:class1 ") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("pm", paymentMethod);
        hm.put("dep", department);
        hm.put("class1", bill.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findLongByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public long calCount(BillType billType, Department department, Bill bill) {
        String sql = (("Select count(b) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += (" and (b.department=:dep or b.referenceBill.department=:dep) " + " and type(b)=:class1 ") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("dep", department);
        hm.put("class1", bill.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findLongByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double calValue2(BillType billType, PaymentMethod paymentMethod, Department department, Bill bill1, Bill bill2) {
        String sql = (("Select sum(b.netTotal) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += " and b.paymentMethod=:pm ";
        sql += ((" and b.department=:dep " + " and (type(b)=:class1 ") + " or type(b)=:class2)") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("pm", paymentMethod);
        hm.put("dep", department);
        hm.put("class1", bill1.getClass());
        hm.put("class2", bill2.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double calValue2(BillType billType, Department department, Bill bill1, Bill bill2) {
        String sql = (("Select sum(b.netTotal) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += ((" and b.department=:dep " + " and (type(b)=:class1 ") + " or type(b)=:class2)") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("dep", department);
        hm.put("class1", bill1.getClass());
        hm.put("class2", bill2.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double calValue2(BillType billType, PaymentMethod paymentMethod, Department department, Bill bill) {
        String sql = (("Select sum(b.netTotal) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += " and b.paymentMethod=:pm ";
        sql += (" and b.department=:dep " + " and type(b)=:class1 ") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("pm", paymentMethod);
        hm.put("dep", department);
        hm.put("class1", bill.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double calValue2(BillType billType, Department department, Bill bill) {
        String sql = (("Select sum(b.netTotal) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += (" and b.department=:dep " + " and type(b)=:class1 ") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("dep", department);
        hm.put("class1", bill.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double calValue2(BillType billType, PaymentMethod paymentMethod, Department department) {
        String sql = (("Select sum(b.netTotal) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += " and b.paymentMethod=:pm ";
        sql += " and b.department=:dep " + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("pm", paymentMethod);
        hm.put("dep", department);
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public double calValue2(BillType billType, Department department) {
        String sql = (("Select sum(b.netTotal) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += " and b.department=:dep " + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("dep", department);
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findDoubleByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public long calCount2(BillType billType, PaymentMethod paymentMethod, Department department, Bill bill1, Bill bill2) {
        String sql = (("Select count(b) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += " and b.paymentMethod=:pm ";
        sql += ((" and b.department=:dep " + " and (type(b)=:class1 ") + " or type(b)=:class2)") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("pm", paymentMethod);
        hm.put("dep", department);
        hm.put("class1", bill1.getClass());
        hm.put("class2", bill2.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findLongByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public long calCount2(BillType billType, Department department, Bill bill1, Bill bill2) {
        String sql = (("Select count(b) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += ((" and b.department=:dep " + " and (type(b)=:class1 ") + " or type(b)=:class2)") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("dep", department);
        hm.put("class1", bill1.getClass());
        hm.put("class2", bill2.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findLongByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public long calCount2(BillType billType, PaymentMethod paymentMethod, Department department, Bill bill) {
        String sql = (("Select count(b) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += " and b.paymentMethod=:pm ";
        sql += (" and b.department=:dep " + " and type(b)=:class1 ") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("pm", paymentMethod);
        hm.put("dep", department);
        hm.put("class1", bill.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findLongByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public long calCount2(BillType billType, Department department, Bill bill) {
        String sql = (("Select count(b) " + " from Bill b ") + " where b.retired=false") + " and b.billType=:btp ";
        sql += (" and b.department=:dep " + " and type(b)=:class1 ") + " and b.createdAt between :fd and :td  ";
        HashMap hm = new HashMap();
        hm.put("btp", billType);
        hm.put("dep", department);
        hm.put("class1", bill.getClass());
        hm.put("fd", getFromDate());
        hm.put("td", getToDate());
        return departmentFacade.findLongByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    public List<Department> fetchDepartment(DepartmentType departmentType) {
        String sql = ("Select d from Department d" + " where d.retired=false ") + " and d.departmentType=:dtp ";
        HashMap hm = new HashMap();
        hm.put("dtp", departmentType);
        return departmentFacade.findByJpql(sql, hm);
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createPharmacyReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyReport — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createSalePaymentMethod() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createSalePaymentMethod — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createSalePaymentMethodBillDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createSalePaymentMethodBillDate — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createSalePaymentMethodByBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createSalePaymentMethodByBill — see lower::lir's module docs");
    }

    public List<ItemWithDepBHTIssue> getItemWithDepBHTIssues() {
        return itemWithDepBHTIssues;
    }

    public void setItemWithDepBHTIssues(List<ItemWithDepBHTIssue> itemWithDepBHTIssues) {
        this.itemWithDepBHTIssues = itemWithDepBHTIssues;
    }

    public double getTotalBHTIssue() {
        return totalBHTIssue;
    }

    public void setTotalBHTIssue(double totalBHTIssue) {
        this.totalBHTIssue = totalBHTIssue;
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createPharmacyIssueBHT() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyIssueBHT — see lower::lir's module docs");
    }

    public List<Department> fetchDepartments() {
        String sql;
        sql = " select d from Department d where d.retired=false ";
        return getDepartmentFacade().findByJpql(sql);
    }

    public List<ItemBatch> fetchPharmacyItemBatchs(Bill b) {
        String sql = "";
        Map m = new HashMap();
        sql = (((((" select DISTINCT(bi.pharmaceuticalBillItem.itemBatch) " + " from BillItem bi where ") + " bi.bill.retired=false ") + " and type(bi.bill)=:dt ") + " and bi.bill.createdAt between :fd and :td ") + " and bi.bill.billType=:bt ") + " order by bi.pharmaceuticalBillItem.itemBatch.item.name ";
        m.put("dt", b.getClass());
        m.put("bt", BillType.PharmacyBhtPre);
        m.put("fd", fromDate);
        m.put("td", toDate);
        return itemBatchFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public List<Object[]> fetchPharmacyItemTotals(Department d, ItemBatch i, Bill b) {
        String sql = "";
        Map m = new HashMap();
        sql = (((((((((" select SUM(bi.qty), " + " SUM(bi.netValue-bi.grossValue),") + " SUM(bi.netValue) ") + " from BillItem bi where ") + " bi.bill.retired=false ") + " and type(bi.bill)=:dt ") + " and bi.bill.createdAt between :fd and :td ") + " and bi.bill.billType=:bt ") + " and bi.item=:item ") + " and bi.bill.department=:dep ") + " and bi.netRate=:rate ";
        m.put("dt", b.getClass());
        m.put("dep", d);
        m.put("item", i.getItem());
        m.put("rate", i.getRetailsaleRate());
        m.put("bt", BillType.PharmacyBhtPre);
        m.put("fd", fromDate);
        m.put("td", toDate);
        return getBillItemFacade().findAggregates(sql, m, TemporalType.TIMESTAMP);
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public WebUser getUser() {
        return user;
    }

    public void setUser(WebUser user) {
        this.user = user;
    }

    public double getTotalFreeQuantity() {
        return totalFreeQuantity;
    }

    public void setTotalFreeQuantity(double totalFreeQuantity) {
        this.totalFreeQuantity = totalFreeQuantity;
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createSaleReportByDateDetail() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createSaleReportByDateDetail — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createSaleReportByDateDetailPaymentScheme() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createSaleReportByDateDetailPaymentScheme — see lower::lir's module docs");
    }

    public List<PaymentSchemeSummery> getPaymentSchemeSummerys() {
        return paymentSchemeSummerys;
    }

    public void setPaymentSchemeSummerys(List<PaymentSchemeSummery> paymentSchemeSummerys) {
        this.paymentSchemeSummerys = paymentSchemeSummerys;
    }

    public List<PaymentSchemeSummery> getPaymentSchemeSummeryWholeSale() {
        return paymentSchemeSummeryWholeSale;
    }

    public void setPaymentSchemeSummeryWholeSale(List<PaymentSchemeSummery> paymentSchemeSummeryWholeSale) {
        this.paymentSchemeSummeryWholeSale = paymentSchemeSummeryWholeSale;
    }

    public double getBillTotal() {
        return billTotal;
    }

    public void setBillTotal(double billTotal) {
        this.billTotal = billTotal;
    }

    public double getDiscountTotal() {
        return discountTotal;
    }

    public void setDiscountTotal(double discountTotal) {
        this.discountTotal = discountTotal;
    }

    public double getCanTotal() {
        return canTotal;
    }

    public void setCanTotal(double canTotal) {
        this.canTotal = canTotal;
    }

    public double getRefTotal() {
        return refTotal;
    }

    public void setRefTotal(double refTotal) {
        this.refTotal = refTotal;
    }

    public double getBillTotalWholeSale() {
        return billTotalWholeSale;
    }

    public void setBillTotalWholeSale(double billTotalWholeSale) {
        this.billTotalWholeSale = billTotalWholeSale;
    }

    public double getCanTotalWholeSale() {
        return canTotalWholeSale;
    }

    public void setCanTotalWholeSale(double canTotalWholeSale) {
        this.canTotalWholeSale = canTotalWholeSale;
    }

    public double getRefTotalWholeSale() {
        return refTotalWholeSale;
    }

    public void setRefTotalWholeSale(double refTotalWholeSale) {
        this.refTotalWholeSale = refTotalWholeSale;
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createSalereportByDateSummeryPaymentscheam() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createSalereportByDateSummeryPaymentscheam — see lower::lir's module docs");
    }

    public void addSaleValueByDepartmentPaymentSchemeP(List<PaymentSchemeSummery> schemeSummerys, PaymentScheme ps, BillType billType) {
        PaymentSchemeSummery pss = new PaymentSchemeSummery();
        if (ps == null) {
            pss.setPaymentScheme("Scheme Not Selected");
        } else {
            pss.setPaymentScheme(ps.getName());
        }
        pss.setBillTotal(getSaleValueByDepartmentPaymentSchemeP(new BilledBill(), ps, billType));
        pss.setCancelBillTotal(getSaleValueByDepartmentPaymentSchemeP(new CancelledBill(), ps, billType));
        pss.setRefundBillTotal(getSaleValueByDepartmentPaymentSchemeP(new RefundBill(), ps, billType));
        schemeSummerys.add(pss);
    }

    public BillListWithTotals addSaleTotal(List<PaymentSchemeSummery> schemeSummerys, double bilTotal, double cancellTotal, double refundTotal) {
        BillListWithTotals b = new BillListWithTotals();
        b.setNetTotal(0.0);
        b.setCancelledTotal(0.0);
        b.setRefundTotal(0.0);

        for (PaymentSchemeSummery pss : schemeSummerys) {
            b.setNetTotal(b.getNetTotal() + pss.getBillTotal());
            b.setCancelledTotal(b.getCancelledTotal() + pss.getCancelBillTotal());
            b.setRefundTotal(b.getRefundTotal() + pss.getRefundBillTotal());
        }
        return b;
    }

    public void createIssueReportByDateDetail() {
        billedDetail = new PharmacyDetail();
        cancelledDetail = new PharmacyDetail();
        refundedDetail = new PharmacyDetail();

        billedDetail.setDatedBills(new ArrayList<DatedBills>());
        cancelledDetail.setDatedBills(new ArrayList<DatedBills>());
        refundedDetail.setDatedBills(new ArrayList<DatedBills>());

        Date nowDate = getFromDate();
        Calendar cal = Calendar.getInstance();
        cal.setTime(nowDate);
        while (nowDate.before(getToDate())) {

            double sumNetToal = getIssueValueByDepartment(nowDate, new PreBill());
//            double sumDiscount = getDiscountValueByDepartment(nowDate, new BilledBill());
            DatedBills newRow = new DatedBills();
            newRow.setDate(nowDate);
            newRow.setSumNetTotal(sumNetToal);
//            newRow.setSumDiscount(sumDiscount);
            newRow.setBills(getIssueBillByDepartment(nowDate, new PreBill()));

            if (!newRow.getBills().isEmpty()) {
                billedDetail.getDatedBills().add(newRow);
            }

            sumNetToal = getIssueValueByDepartment(nowDate, new CancelledBill());
//            sumDiscount = getDiscountValueByDepartment(nowDate, new CancelledBill());
            newRow = new DatedBills();
            newRow.setDate(nowDate);
            newRow.setSumNetTotal(sumNetToal);
//            newRow.setSumDiscount(sumDiscount);
            newRow.setBills(getIssueBillByDepartment(nowDate, new CancelledBill()));

            if (!newRow.getBills().isEmpty()) {
                cancelledDetail.getDatedBills().add(newRow);
            }

            sumNetToal = getIssueValueByDepartment(nowDate, new RefundBill());
//            sumDiscount = getDiscountValueByDepartment(nowDate, new RefundBill());
            newRow = new DatedBills();
            newRow.setDate(nowDate);
            newRow.setSumNetTotal(sumNetToal);
//            newRow.setSumDiscount(sumDiscount);
            newRow.setBills(getIssueBillByDepartment(nowDate, new RefundBill()));

            if (!newRow.getBills().isEmpty()) {
                refundedDetail.getDatedBills().add(newRow);
            }

            Calendar nc = Calendar.getInstance();
            nc.setTime(nowDate);
            nc.add(Calendar.DATE, 1);
            nowDate = nc.getTime();

        }

        billedDetail.setNetTotal(calIssueGrantNetTotalByDepartment(new PreBill()));
//        billedDetail.setDiscount(calGrantDiscountByDepartment(new BilledBill()));

        cancelledDetail.setNetTotal(calIssueGrantNetTotalByDepartment(new CancelledBill()));
//        cancelledDetail.setDiscount(calGrantDiscountByDepartment(new CancelledBill()));

        refundedDetail.setNetTotal(calIssueGrantNetTotalByDepartment(new RefundBill()));
//        refundedDetail.setDiscount(calGrantDiscountByDepartment(new RefundBill()));

        grantNetTotal = calIssueGrantNetTotalByDepartment();
//        grantDiscount = calGrantDiscountByDepartment();
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createSalePaymentMethodDetailByBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createSalePaymentMethodDetailByBill — see lower::lir's module docs");
    }

    public void createSalePaymentMethodDetailBillItems() {
        billedDetail = new PharmacyDetail();
        cancelledDetail = new PharmacyDetail();
        refundedDetail = new PharmacyDetail();

        billedDetail.setDatedBills(new ArrayList<DatedBills>());
        cancelledDetail.setDatedBills(new ArrayList<DatedBills>());
        refundedDetail.setDatedBills(new ArrayList<DatedBills>());

        Date nowDate = getFromDate();
        Calendar cal = Calendar.getInstance();
        cal.setTime(nowDate);
        while (nowDate.before(getToDate())) {

            double sumCash = getSaleValueByDepartmentByBillItem(nowDate, PaymentMethod.Cash, new BilledBill());
            double sumCredit = getSaleValueByDepartmentByBillItem(nowDate, PaymentMethod.Credit, new BilledBill());
            double sumCard = getSaleValueByDepartmentByBillItem(nowDate, PaymentMethod.Card, new BilledBill());
            double sumDiscount = getDiscountValueByDepartmentByBillItem(nowDate, new BilledBill());
            DatedBills newRow = new DatedBills();
            newRow.setDate(nowDate);
            newRow.setSumCashTotal(sumCash);
            newRow.setSumCreditTotal(sumCredit);
            newRow.setSumCardTotal(sumCard);
            newRow.setSumDiscount(sumDiscount);
            newRow.setBillItems(getSaleBillItemByDepartment(nowDate, new BilledBill()));

            if (!newRow.getBillItems().isEmpty()) {
                billedDetail.getDatedBills().add(newRow);
            }

            ///
            sumCash = getSaleValueByDepartmentByBillItem(nowDate, PaymentMethod.Cash, new CancelledBill());
            sumCredit = getSaleValueByDepartmentByBillItem(nowDate, PaymentMethod.Credit, new CancelledBill());
            sumCard = getSaleValueByDepartmentByBillItem(nowDate, PaymentMethod.Card, new CancelledBill());
            sumDiscount = getDiscountValueByDepartmentByBillItem(nowDate, new CancelledBill());
            newRow = new DatedBills();
            newRow.setDate(nowDate);
            newRow.setSumCashTotal(sumCash);
            newRow.setSumCreditTotal(sumCredit);
            newRow.setSumCardTotal(sumCard);
            newRow.setSumDiscount(sumDiscount);
            newRow.setBillItems(getSaleBillItemByDepartment(nowDate, new CancelledBill()));

            if (!newRow.getBillItems().isEmpty()) {
                cancelledDetail.getDatedBills().add(newRow);
            }

            ///
            sumCash = getSaleValueByDepartmentByBillItem(nowDate, PaymentMethod.Cash, new RefundBill());
            sumCredit = getSaleValueByDepartmentByBillItem(nowDate, PaymentMethod.Credit, new RefundBill());
            sumCard = getSaleValueByDepartmentByBillItem(nowDate, PaymentMethod.Card, new RefundBill());
            sumDiscount = getDiscountValueByDepartmentByBillItem(nowDate, new RefundBill());
            newRow = new DatedBills();
            newRow.setDate(nowDate);
            newRow.setSumCashTotal(sumCash);
            newRow.setSumCreditTotal(sumCredit);
            newRow.setSumCardTotal(sumCard);
            newRow.setSumDiscount(sumDiscount);
            newRow.setBillItems(getSaleBillItemByDepartment(nowDate, new RefundBill()));

            if (!newRow.getBillItems().isEmpty()) {
                refundedDetail.getDatedBills().add(newRow);
            }

            Calendar nc = Calendar.getInstance();
            nc.setTime(nowDate);
            nc.add(Calendar.DATE, 1);
            nowDate = nc.getTime();

        }

        billedDetail.setDiscount(calGrantDiscountByDepartmentByBillItem(new BilledBill()));
        billedDetail.setCashTotal(calGrantTotalByPaymentMethodByBillItem(PaymentMethod.Cash, new BilledBill()));
        billedDetail.setCreditTotal(calGrantTotalByPaymentMethodByBillItem(PaymentMethod.Credit, new BilledBill()));
        billedDetail.setCardTotal(calGrantTotalByPaymentMethodByBillItem(PaymentMethod.Card, new BilledBill()));

        cancelledDetail.setDiscount(calGrantDiscountByDepartmentByBillItem(new CancelledBill()));
        cancelledDetail.setCashTotal(calGrantTotalByPaymentMethodByBillItem(PaymentMethod.Cash, new CancelledBill()));
        cancelledDetail.setCreditTotal(calGrantTotalByPaymentMethodByBillItem(PaymentMethod.Credit, new CancelledBill()));
        cancelledDetail.setCardTotal(calGrantTotalByPaymentMethodByBillItem(PaymentMethod.Card, new CancelledBill()));

        refundedDetail.setDiscount(calGrantDiscountByDepartmentByBillItem(new RefundBill()));
        refundedDetail.setCashTotal(calGrantTotalByPaymentMethodByBillItem(PaymentMethod.Cash, new RefundBill()));
        refundedDetail.setCreditTotal(calGrantTotalByPaymentMethodByBillItem(PaymentMethod.Credit, new RefundBill()));
        refundedDetail.setCardTotal(calGrantTotalByPaymentMethodByBillItem(PaymentMethod.Card, new RefundBill()));

        grantCardTotal = 0;
        grantCashTotal = 0;
        grantCreditTotal = 0;
        grantDiscount = 0;
        grantCardTotal = calGrantTotalByPaymentMethodByBillItem(PaymentMethod.Card);
        grantCashTotal = calGrantTotalByPaymentMethodByBillItem(PaymentMethod.Cash);
        grantCreditTotal = calGrantTotalByPaymentMethodByBillItem(PaymentMethod.Credit);
        grantDiscount = calGrantDiscountByDepartmentByBillItem();
    }

    public void createItemListWithOutItemDistributer() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;
        List<Amp> allAmps = getAllPharmacyItems();
        List<Amp> ampsWithDealor = getAllDealorItems();
        allAmps.removeAll(ampsWithDealor);
        amps = new ArrayList<>();
        amps.addAll(allAmps);
    }

    public void createItemsDistributersWithDistributer() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        distributerWithDestributorItems = new ArrayList<>();
        List<Institution> distributors = getAllDealors();
        //System.out.println("distributors.size() = " + distributors.size());
        for (Institution distributor : distributors) {
            DistributerWithDestributorItem dwdi = new DistributerWithDestributorItem();
            //System.out.println("distributor = " + distributor.getName());
            List<ItemsDistributors> list = getAllDealorItems(distributor);
            if (list.size() > 0) {
                dwdi.setDistributor(distributor);
                dwdi.setItemsDistributors(list);
                distributerWithDestributorItems.add(dwdi);
            }
        }
    }

    public void createItemListOneItemHasGreterThanOneDistributor() {
        List<Object[]> objs = getAllDealorItemsWithCount();
        ////System.out.println("objs = " + objs);
        ////System.out.println("objs = " + objs.size());
        amps = new ArrayList<>();
        for (Object[] obj : objs) {
            ////System.out.println("obj = " + obj);
            if (obj != null) {
                Amp item = (Amp) obj[0];
                ////System.out.println("item = " + item.getName());
                long count = (long) obj[1];
                ////System.out.println("count = " + count);
                if (count > 1) {
                    ////System.out.println("****Add****");
                    amps.add(item);
                }
            }
        }
        ////System.out.println("items = " + amps.size());
    }

    public void createItemListOneItemHasGreterThanOneDistributorOther() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        List<Amp> ampsWithDealor = getAllDealorItems();
        ////System.out.println("ampsWithDealor = " + ampsWithDealor.size());

        items = new ArrayList<>();
        for (Item i : ampsWithDealor) {
            ////System.out.println("item = " + i.getName());
            List<Amp> allAmps = getAmpItems(i);
            ////System.out.println("amps = " + allAmps.size());
            int count = 0;
            if (allAmps != null) {
                count = allAmps.size();
            }
            ////System.out.println("count = " + count);
            if (count > 1) {
                ////System.out.println("****Add****");
                items.add(i);
            }
        }
        ////System.out.println("items = " + items.size());
    }

    public void createItemWithMultipleDistributor() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        createItemListOneItemHasGreterThanOneDistributorOther();
        itemsWithDistributers = new ArrayList<>();
        for (Item i : items) {
            ItemsWithDistributer iwd = new ItemsWithDistributer();
            List<Institution> is = getItemDealors(i);
            //System.out.println("i.getName() = " + i.getName());
            if (is.size() > 0) {
                iwd.setItem(i);
                iwd.setInstitutions(is);
                itemsWithDistributers.add(iwd);
            }

        }
    }

    public List<Amp> getAllPharmacyItems() {
        String sql;
        Map m = new HashMap();
        m.put("dep", DepartmentType.Store);
        m.put("dep2", DepartmentType.Inventry);
        sql = (((("select c from Amp c " + " where c.retired=false ") + " and (c.departmentType is null ") + " or c.departmentType!=:dep ") + " or c.departmentType!=:dep2 )") + " order by c.name ";
        return ampFacade.findByJpql(sql, m);
    }

    public List<Amp> getAllDealorItems() {
        String sql;
        sql = ((("SELECT distinct(i.item) FROM ItemsDistributors i " + " where i.retired=false ") + " and i.institution.retired=false ") + " and i.item.retired=false ") + " order by i.item.name ";
        return ampFacade.findByJpql(sql);
    }

    public List<Object[]> getAllDealorItemsWithCount() {
        String sql;
        sql = (("SELECT distinct(i.item),count(i.item) FROM ItemsDistributors i " + " where i.retired=false ") + " and i.item.retired=false ") + " order by i.item.name ";
        return ampFacade.findAggregates(sql);
    }

    public List<Amp> getAmpItems(Item a) {
        String sql;
        Map m = new HashMap();
        sql = (("SELECT i.item FROM ItemsDistributors i " + " where i.retired=false ") + " and i.item.retired=false ") + " and i.item=:a ";
        m.put("a", a);
        return ampFacade.findByJpql(sql, m);
    }

    public List<Institution> getAllDealors() {
        String sql;
        sql = ("SELECT distinct(i.institution) FROM ItemsDistributors i " + " where i.retired=false ") + " order by i.institution.name ";
        return institutionFacade.findByJpql(sql);
    }

    public List<ItemsDistributors> getAllDealorItems(Institution ins) {
        String sql;
        Map m = new HashMap();
        sql = (("SELECT i FROM ItemsDistributors i " + " where i.retired=false ") + " and i.institution=:ins ") + " order by i.item.name ";
        m.put("ins", ins);
        return itemsDistributorsFacade.findByJpql(sql, m);
    }

    public List<Institution> getItemDealors(Item i) {
        String sql;
        Map m = new HashMap();
        sql = (("SELECT i.institution FROM ItemsDistributors i " + " where i.retired=false ") + " and i.item=:item ") + " order by i.institution.name ";
        m.put("item", i);
        return institutionFacade.findByJpql(sql, m);
    }

    public Date getFromDate() {
        if (fromDate == null) {

            fromDate = com.divudi.adapters.out.legacy.core.util.CommonFunctions.getStartOfMonth(new Date());
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = com.divudi.adapters.out.legacy.core.util.CommonFunctions.getEndOfMonth(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public double getGrantNetTotal() {
        return grantNetTotal;
    }

    public void setGrantNetTotal(double grantNetTotal) {
        this.grantNetTotal = grantNetTotal;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public double getGrantDiscount() {
        return grantDiscount;
    }

    public void setGrantDiscount(double grantDiscount) {
        this.grantDiscount = grantDiscount;
    }

    public PharmacySummery getBilledSummery() {
        return billedSummery;
    }

    public void setBilledSummery(PharmacySummery billedSummery) {
        this.billedSummery = billedSummery;
    }

    public double getGrantNetTotalWholeSale() {
        return grantNetTotalWholeSale;
    }

    public void setGrantNetTotalWholeSale(double grantNetTotalWholeSale) {
        this.grantNetTotalWholeSale = grantNetTotalWholeSale;
    }

    public PharmacySummery getBilledWholeSaleSummery() {
        if (billedWholeSaleSummery == null) {
            billedWholeSaleSummery = new PharmacySummery();
        }
        return billedWholeSaleSummery;
    }

    public void setBilledWholeSaleSummery(PharmacySummery billedWholeSaleSummery) {
        this.billedWholeSaleSummery = billedWholeSaleSummery;
    }

    public PharmacyPaymetMethodSummery getBilledPaymentSummery() {
        return billedPaymentSummery;
    }

    public void setBilledPaymentSummery(PharmacyPaymetMethodSummery billedPaymentSummery) {
        this.billedPaymentSummery = billedPaymentSummery;
    }

    public double getGrantCashTotal() {
        return grantCashTotal;
    }

    public void setGrantCashTotal(double grantCashTotal) {
        this.grantCashTotal = grantCashTotal;
    }

    public double getGrantCreditTotal() {
        return grantCreditTotal;
    }

    public void setGrantCreditTotal(double grantCreditTotal) {
        this.grantCreditTotal = grantCreditTotal;
    }

    public double getGrantCardTotal() {
        return grantCardTotal;
    }

    public void setGrantCardTotal(double grantCardTotal) {
        this.grantCardTotal = grantCardTotal;
    }

    public double getGrantDiscountWholeSale() {
        return grantDiscountWholeSale;
    }

    public void setGrantDiscountWholeSale(double grantDiscountWholeSale) {
        this.grantDiscountWholeSale = grantDiscountWholeSale;
    }

    public double getGrantCashTotalWholeSale() {
        return grantCashTotalWholeSale;
    }

    public void setGrantCashTotalWholeSale(double grantCashTotalWholeSale) {
        this.grantCashTotalWholeSale = grantCashTotalWholeSale;
    }

    public double getGrantCreditTotalWholeSale() {
        return grantCreditTotalWholeSale;
    }

    public void setGrantCreditTotalWholeSale(double grantCreditTotalWholeSale) {
        this.grantCreditTotalWholeSale = grantCreditTotalWholeSale;
    }

    public double getGrantCardTotalWholeSale() {
        return grantCardTotalWholeSale;
    }

    public void setGrantCardTotalWholeSale(double grantCardTotalWholeSale) {
        this.grantCardTotalWholeSale = grantCardTotalWholeSale;
    }

    public PharmacyDetail getBilledDetailWholeSale() {
        return billedDetailWholeSale;
    }

    public void setBilledDetailWholeSale(PharmacyDetail billedDetailWholeSale) {
        this.billedDetailWholeSale = billedDetailWholeSale;
    }

    public PharmacyDetail getCancelledDetailWholeSale() {
        return cancelledDetailWholeSale;
    }

    public void setCancelledDetailWholeSale(PharmacyDetail cancelledDetailWholeSale) {
        this.cancelledDetailWholeSale = cancelledDetailWholeSale;
    }

    public PharmacyDetail getRefundedDetailWholeSale() {
        return refundedDetailWholeSale;
    }

    public void setRefundedDetailWholeSale(PharmacyDetail refundedDetailWholeSale) {
        this.refundedDetailWholeSale = refundedDetailWholeSale;
    }

    public PharmacyDetail getBilledDetail() {
        return billedDetail;
    }

    public void setBilledDetail(PharmacyDetail billedDetail) {
        this.billedDetail = billedDetail;
    }

    public PharmacyDetail getCancelledDetail() {
        return cancelledDetail;
    }

    public void setCancelledDetail(PharmacyDetail cancelledDetail) {
        this.cancelledDetail = cancelledDetail;
    }

    public PharmacyDetail getRefundedDetail() {
        return refundedDetail;
    }

    public void setRefundedDetail(PharmacyDetail refundedDetail) {
        this.refundedDetail = refundedDetail;
    }

    public Institution getInstitution() {
        if (institution == null) {
            institution = sessionController.getInstitution();
        }
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public double getGrantTotal() {
        return grantTotal;
    }

    public void setGrantTotal(double grantTotal) {
        this.grantTotal = grantTotal;
    }

    public double getGrantProfessional() {
        return grantProfessional;
    }

    public void setGrantProfessional(double grantProfessional) {
        this.grantProfessional = grantProfessional;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public List<String1Value6> getSaleValuesCash() {
        return saleValuesCash;
    }

    public void setSaleValuesCash(List<String1Value6> saleValuesCash) {
        this.saleValuesCash = saleValuesCash;
    }

    public List<String1Value6> getSaleValuesCheque() {
        return saleValuesCheque;
    }

    public void setSaleValuesCheque(List<String1Value6> saleValuesCheque) {
        this.saleValuesCheque = saleValuesCheque;
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    public List<String1Value6> getSaleValuesSlip() {
        return saleValuesSlip;
    }

    public void setSaleValuesSlip(List<String1Value6> saleValuesSlip) {
        this.saleValuesSlip = saleValuesSlip;
    }

    public List<String1Value6> getSaleValuesCard() {
        return saleValuesCard;
    }

    public void setSaleValuesCard(List<String1Value6> saleValuesCard) {
        this.saleValuesCard = saleValuesCard;
    }

    public List<String1Value6> getSaleValuesCredit() {
        return saleValuesCredit;
    }

    public void setSaleValuesCredit(List<String1Value6> saleValuesCredit) {
        this.saleValuesCredit = saleValuesCredit;
    }

    public List<String1Value6> getBhtIssues() {
        return bhtIssues;
    }

    public void setBhtIssues(List<String1Value6> bhtIssues) {
        this.bhtIssues = bhtIssues;
    }

    public List<String1Value6> getUnitIssues() {
        return unitIssues;
    }

    public void setUnitIssues(List<String1Value6> unitIssues) {
        this.unitIssues = unitIssues;
    }

    public List<String1Value6> getWholeSaleValuesCash() {
        return wholeSaleValuesCash;
    }

    public void setWholeSaleValuesCash(List<String1Value6> wholeSaleValuesCash) {
        this.wholeSaleValuesCash = wholeSaleValuesCash;
    }

    public List<String1Value6> getWholeSaleValuesCheque() {
        return wholeSaleValuesCheque;
    }

    public void setWholeSaleValuesCheque(List<String1Value6> wholeSaleValuesCheque) {
        this.wholeSaleValuesCheque = wholeSaleValuesCheque;
    }

    public List<String1Value6> getWholeSaleValuesSlip() {
        return wholeSaleValuesSlip;
    }

    public void setWholeSaleValuesSlip(List<String1Value6> wholeSaleValuesSlip) {
        this.wholeSaleValuesSlip = wholeSaleValuesSlip;
    }

    public List<String1Value6> getWholeSaleValuesCard() {
        return wholeSaleValuesCard;
    }

    public void setWholeSaleValuesCard(List<String1Value6> wholeSaleValuesCard) {
        this.wholeSaleValuesCard = wholeSaleValuesCard;
    }

    public List<String1Value6> getWholeSaleValuesCredit() {
        return wholeSaleValuesCredit;
    }

    public void setWholeSaleValuesCredit(List<String1Value6> wholeSaleValuesCredit) {
        this.wholeSaleValuesCredit = wholeSaleValuesCredit;
    }

    public double getTotalPSCashBV() {
        return totalPSCashBV;
    }

    public void setTotalPSCashBV(double totalPSCashBV) {
        this.totalPSCashBV = totalPSCashBV;
    }

    public double getTotalPSCashRV() {
        return totalPSCashRV;
    }

    public void setTotalPSCashRV(double totalPSCashRV) {
        this.totalPSCashRV = totalPSCashRV;
    }

    public double getTotalPSCashNV() {
        return totalPSCashNV;
    }

    public void setTotalPSCashNV(double totalPSCashNV) {
        this.totalPSCashNV = totalPSCashNV;
    }

    public double getTotalPSCashBC() {
        return totalPSCashBC;
    }

    public void setTotalPSCashBC(double totalPSCashBC) {
        this.totalPSCashBC = totalPSCashBC;
    }

    public double getTotalPSCashRC() {
        return totalPSCashRC;
    }

    public void setTotalPSCashRC(double totalPSCashRC) {
        this.totalPSCashRC = totalPSCashRC;
    }

    public double getTotalPSCashNC() {
        return totalPSCashNC;
    }

    public void setTotalPSCashNC(double totalPSCashNC) {
        this.totalPSCashNC = totalPSCashNC;
    }

    public double getTotalPSCreditBV() {
        return totalPSCreditBV;
    }

    public void setTotalPSCreditBV(double totalPSCreditBV) {
        this.totalPSCreditBV = totalPSCreditBV;
    }

    public double getTotalPSCreditRV() {
        return totalPSCreditRV;
    }

    public void setTotalPSCreditRV(double totalPSCreditRV) {
        this.totalPSCreditRV = totalPSCreditRV;
    }

    public double getTotalPSCreditNV() {
        return totalPSCreditNV;
    }

    public void setTotalPSCreditNV(double totalPSCreditNV) {
        this.totalPSCreditNV = totalPSCreditNV;
    }

    public double getTotalPSCreditBC() {
        return totalPSCreditBC;
    }

    public void setTotalPSCreditBC(double totalPSCreditBC) {
        this.totalPSCreditBC = totalPSCreditBC;
    }

    public double getTotalPSCreditRC() {
        return totalPSCreditRC;
    }

    public void setTotalPSCreditRC(double totalPSCreditRC) {
        this.totalPSCreditRC = totalPSCreditRC;
    }

    public double getTotalPSCreditNC() {
        return totalPSCreditNC;
    }

    public void setTotalPSCreditNC(double totalPSCreditNC) {
        this.totalPSCreditNC = totalPSCreditNC;
    }

    public double getTotalPSCardBV() {
        return totalPSCardBV;
    }

    public void setTotalPSCardBV(double totalPSCardBV) {
        this.totalPSCardBV = totalPSCardBV;
    }

    public double getTotalPSCardRV() {
        return totalPSCardRV;
    }

    public void setTotalPSCardRV(double totalPSCardRV) {
        this.totalPSCardRV = totalPSCardRV;
    }

    public double getTotalPSCardNV() {
        return totalPSCardNV;
    }

    public void setTotalPSCardNV(double totalPSCardNV) {
        this.totalPSCardNV = totalPSCardNV;
    }

    public double getTotalPSCardBC() {
        return totalPSCardBC;
    }

    public void setTotalPSCardBC(double totalPSCardBC) {
        this.totalPSCardBC = totalPSCardBC;
    }

    public double getTotalPSCardRC() {
        return totalPSCardRC;
    }

    public void setTotalPSCardRC(double totalPSCardRC) {
        this.totalPSCardRC = totalPSCardRC;
    }

    public double getTotalPSCardNC() {
        return totalPSCardNC;
    }

    public void setTotalPSCardNC(double totalPSCardNC) {
        this.totalPSCardNC = totalPSCardNC;
    }

    public double getTotalPSSlipBV() {
        return totalPSSlipBV;
    }

    public void setTotalPSSlipBV(double totalPSSlipBV) {
        this.totalPSSlipBV = totalPSSlipBV;
    }

    public double getTotalPSSlipRV() {
        return totalPSSlipRV;
    }

    public void setTotalPSSlipRV(double totalPSSlipRV) {
        this.totalPSSlipRV = totalPSSlipRV;
    }

    public double getTotalPSSlipNV() {
        return totalPSSlipNV;
    }

    public void setTotalPSSlipNV(double totalPSSlipNV) {
        this.totalPSSlipNV = totalPSSlipNV;
    }

    public double getTotalPSSlipBC() {
        return totalPSSlipBC;
    }

    public void setTotalPSSlipBC(double totalPSSlipBC) {
        this.totalPSSlipBC = totalPSSlipBC;
    }

    public double getTotalPSSlipRC() {
        return totalPSSlipRC;
    }

    public void setTotalPSSlipRC(double totalPSSlipRC) {
        this.totalPSSlipRC = totalPSSlipRC;
    }

    public double getTotalPSSlipNC() {
        return totalPSSlipNC;
    }

    public void setTotalPSSlipNC(double totalPSSlipNC) {
        this.totalPSSlipNC = totalPSSlipNC;
    }

    public double getTotalPSChequeBV() {
        return totalPSChequeBV;
    }

    public void setTotalPSChequeBV(double totalPSChequeBV) {
        this.totalPSChequeBV = totalPSChequeBV;
    }

    public double getTotalPSChequeRV() {
        return totalPSChequeRV;
    }

    public void setTotalPSChequeRV(double totalPSChequeRV) {
        this.totalPSChequeRV = totalPSChequeRV;
    }

    public double getTotalPSChequeNV() {
        return totalPSChequeNV;
    }

    public void setTotalPSChequeNV(double totalPSChequeNV) {
        this.totalPSChequeNV = totalPSChequeNV;
    }

    public double getTotalPSChequeBC() {
        return totalPSChequeBC;
    }

    public void setTotalPSChequeBC(double totalPSChequeBC) {
        this.totalPSChequeBC = totalPSChequeBC;
    }

    public double getTotalPSChequeRC() {
        return totalPSChequeRC;
    }

    public void setTotalPSChequeRC(double totalPSChequeRC) {
        this.totalPSChequeRC = totalPSChequeRC;
    }

    public double getTotalPSChequeNC() {
        return totalPSChequeNC;
    }

    public void setTotalPSChequeNC(double totalPSChequeNC) {
        this.totalPSChequeNC = totalPSChequeNC;
    }

    public double getTotalPWSCashBV() {
        return totalPWSCashBV;
    }

    public void setTotalPWSCashBV(double totalPWSCashBV) {
        this.totalPWSCashBV = totalPWSCashBV;
    }

    public double getTotalPWSCashCC() {
        return totalPWSCashCC;
    }

    public void setTotalPWSCashCC(double totalPWSCashCC) {
        this.totalPWSCashCC = totalPWSCashCC;
    }

    public double getTotalPWSCashRV() {
        return totalPWSCashRV;
    }

    public void setTotalPWSCashRV(double totalPWSCashRV) {
        this.totalPWSCashRV = totalPWSCashRV;
    }

    public double getTotalPWSCashNV() {
        return totalPWSCashNV;
    }

    public void setTotalPWSCashNV(double totalPWSCashNV) {
        this.totalPWSCashNV = totalPWSCashNV;
    }

    public double getTotalPWSCashBC() {
        return totalPWSCashBC;
    }

    public void setTotalPWSCashBC(double totalPWSCashBC) {
        this.totalPWSCashBC = totalPWSCashBC;
    }

    public double getTotalPWSCashRC() {
        return totalPWSCashRC;
    }

    public void setTotalPWSCashRC(double totalPWSCashRC) {
        this.totalPWSCashRC = totalPWSCashRC;
    }

    public double getTotalPWSCashNC() {
        return totalPWSCashNC;
    }

    public void setTotalPWSCashNC(double totalPWSCashNC) {
        this.totalPWSCashNC = totalPWSCashNC;
    }

    public double getTotalPWSCreditBV() {
        return totalPWSCreditBV;
    }

    public void setTotalPWSCreditBV(double totalPWSCreditBV) {
        this.totalPWSCreditBV = totalPWSCreditBV;
    }

    public double getTotalPWSCreditCC() {
        return totalPWSCreditCC;
    }

    public void setTotalPWSCreditCC(double totalPWSCreditCC) {
        this.totalPWSCreditCC = totalPWSCreditCC;
    }

    public double getTotalPWSCreditRV() {
        return totalPWSCreditRV;
    }

    public void setTotalPWSCreditRV(double totalPWSCreditRV) {
        this.totalPWSCreditRV = totalPWSCreditRV;
    }

    public double getTotalPWSCreditNV() {
        return totalPWSCreditNV;
    }

    public void setTotalPWSCreditNV(double totalPWSCreditNV) {
        this.totalPWSCreditNV = totalPWSCreditNV;
    }

    public double getTotalPWSCreditBC() {
        return totalPWSCreditBC;
    }

    public void setTotalPWSCreditBC(double totalPWSCreditBC) {
        this.totalPWSCreditBC = totalPWSCreditBC;
    }

    public double getTotalPWSCreditRC() {
        return totalPWSCreditRC;
    }

    public void setTotalPWSCreditRC(double totalPWSCreditRC) {
        this.totalPWSCreditRC = totalPWSCreditRC;
    }

    public double getTotalPWSCreditNC() {
        return totalPWSCreditNC;
    }

    public void setTotalPWSCreditNC(double totalPWSCreditNC) {
        this.totalPWSCreditNC = totalPWSCreditNC;
    }

    public double getTotalPWSCardBV() {
        return totalPWSCardBV;
    }

    public void setTotalPWSCardBV(double totalPWSCardBV) {
        this.totalPWSCardBV = totalPWSCardBV;
    }

    public double getTotalPWSCardCC() {
        return totalPWSCardCC;
    }

    public void setTotalPWSCardCC(double totalPWSCardCC) {
        this.totalPWSCardCC = totalPWSCardCC;
    }

    public double getTotalPWSCardRV() {
        return totalPWSCardRV;
    }

    public void setTotalPWSCardRV(double totalPWSCardRV) {
        this.totalPWSCardRV = totalPWSCardRV;
    }

    public double getTotalPWSCardNV() {
        return totalPWSCardNV;
    }

    public void setTotalPWSCardNV(double totalPWSCardNV) {
        this.totalPWSCardNV = totalPWSCardNV;
    }

    public double getTotalPWSCardBC() {
        return totalPWSCardBC;
    }

    public void setTotalPWSCardBC(double totalPWSCardBC) {
        this.totalPWSCardBC = totalPWSCardBC;
    }

    public double getTotalPWSCardRC() {
        return totalPWSCardRC;
    }

    public void setTotalPWSCardRC(double totalPWSCardRC) {
        this.totalPWSCardRC = totalPWSCardRC;
    }

    public double getTotalPWSCardNC() {
        return totalPWSCardNC;
    }

    public void setTotalPWSCardNC(double totalPWSCardNC) {
        this.totalPWSCardNC = totalPWSCardNC;
    }

    public double getTotalPWSSlipBV() {
        return totalPWSSlipBV;
    }

    public void setTotalPWSSlipBV(double totalPWSSlipBV) {
        this.totalPWSSlipBV = totalPWSSlipBV;
    }

    public double getTotalPWSSlipCC() {
        return totalPWSSlipCC;
    }

    public void setTotalPWSSlipCC(double totalPWSSlipCC) {
        this.totalPWSSlipCC = totalPWSSlipCC;
    }

    public double getTotalPWSSlipRV() {
        return totalPWSSlipRV;
    }

    public void setTotalPWSSlipRV(double totalPWSSlipRV) {
        this.totalPWSSlipRV = totalPWSSlipRV;
    }

    public double getTotalPWSSlipNV() {
        return totalPWSSlipNV;
    }

    public void setTotalPWSSlipNV(double totalPWSSlipNV) {
        this.totalPWSSlipNV = totalPWSSlipNV;
    }

    public double getTotalPWSSlipBC() {
        return totalPWSSlipBC;
    }

    public void setTotalPWSSlipBC(double totalPWSSlipBC) {
        this.totalPWSSlipBC = totalPWSSlipBC;
    }

    public double getTotalPWSSlipRC() {
        return totalPWSSlipRC;
    }

    public void setTotalPWSSlipRC(double totalPWSSlipRC) {
        this.totalPWSSlipRC = totalPWSSlipRC;
    }

    public double getTotalPWSSlipNC() {
        return totalPWSSlipNC;
    }

    public void setTotalPWSSlipNC(double totalPWSSlipNC) {
        this.totalPWSSlipNC = totalPWSSlipNC;
    }

    public double getTotalPWSChequeBV() {
        return totalPWSChequeBV;
    }

    public void setTotalPWSChequeBV(double totalPWSChequeBV) {
        this.totalPWSChequeBV = totalPWSChequeBV;
    }

    public double getTotalPWSChequeCC() {
        return totalPWSChequeCC;
    }

    public void setTotalPWSChequeCC(double totalPWSChequeCC) {
        this.totalPWSChequeCC = totalPWSChequeCC;
    }

    public double getTotalPWSChequeRV() {
        return totalPWSChequeRV;
    }

    public void setTotalPWSChequeRV(double totalPWSChequeRV) {
        this.totalPWSChequeRV = totalPWSChequeRV;
    }

    public double getTotalPWSChequeNV() {
        return totalPWSChequeNV;
    }

    public void setTotalPWSChequeNV(double totalPWSChequeNV) {
        this.totalPWSChequeNV = totalPWSChequeNV;
    }

    public double getTotalPWSChequeBC() {
        return totalPWSChequeBC;
    }

    public void setTotalPWSChequeBC(double totalPWSChequeBC) {
        this.totalPWSChequeBC = totalPWSChequeBC;
    }

    public double getTotalPWSChequeRC() {
        return totalPWSChequeRC;
    }

    public void setTotalPWSChequeRC(double totalPWSChequeRC) {
        this.totalPWSChequeRC = totalPWSChequeRC;
    }

    public double getTotalPWSChequeNC() {
        return totalPWSChequeNC;
    }

    public void setTotalPWSChequeNC(double totalPWSChequeNC) {
        this.totalPWSChequeNC = totalPWSChequeNC;
    }

    public double getTotalBHTIssueBV() {
        return totalBHTIssueBV;
    }

    public void setTotalBHTIssueBV(double totalBHTIssueBV) {
        this.totalBHTIssueBV = totalBHTIssueBV;
    }

    public double getTotalBHTIssueRV() {
        return totalBHTIssueRV;
    }

    public void setTotalBHTIssueRV(double totalBHTIssueRV) {
        this.totalBHTIssueRV = totalBHTIssueRV;
    }

    public double getTotalBHTIssueNV() {
        return totalBHTIssueNV;
    }

    public void setTotalBHTIssueNV(double totalBHTIssueNV) {
        this.totalBHTIssueNV = totalBHTIssueNV;
    }

    public double getTotalBHTIssueBC() {
        return totalBHTIssueBC;
    }

    public void setTotalBHTIssueBC(double totalBHTIssueBC) {
        this.totalBHTIssueBC = totalBHTIssueBC;
    }

    public double getTotalBHTIssueRC() {
        return totalBHTIssueRC;
    }

    public void setTotalBHTIssueRC(double totalBHTIssueRC) {
        this.totalBHTIssueRC = totalBHTIssueRC;
    }

    public double getTotalBHTIssueNC() {
        return totalBHTIssueNC;
    }

    public void setTotalBHTIssueNC(double totalBHTIssueNC) {
        this.totalBHTIssueNC = totalBHTIssueNC;
    }

    public double getTotalUnitIssueBV() {
        return totalUnitIssueBV;
    }

    public void setTotalUnitIssueBV(double totalUnitIssueBV) {
        this.totalUnitIssueBV = totalUnitIssueBV;
    }

    public double getTotalUnitIssueRV() {
        return totalUnitIssueRV;
    }

    public void setTotalUnitIssueRV(double totalUnitIssueRV) {
        this.totalUnitIssueRV = totalUnitIssueRV;
    }

    public double getTotalUnitIssueNV() {
        return totalUnitIssueNV;
    }

    public void setTotalUnitIssueNV(double totalUnitIssueNV) {
        this.totalUnitIssueNV = totalUnitIssueNV;
    }

    public double getTotalUnitIssueBC() {
        return totalUnitIssueBC;
    }

    public void setTotalUnitIssueBC(double totalUnitIssueBC) {
        this.totalUnitIssueBC = totalUnitIssueBC;
    }

    public double getTotalUnitIssueRC() {
        return totalUnitIssueRC;
    }

    public void setTotalUnitIssueRC(double totalUnitIssueRC) {
        this.totalUnitIssueRC = totalUnitIssueRC;
    }

    public double getTotalUnitIssueNC() {
        return totalUnitIssueNC;
    }

    public void setTotalUnitIssueNC(double totalUnitIssueNC) {
        this.totalUnitIssueNC = totalUnitIssueNC;
    }

    public double getTotalWholesale() {
        return totalWholesale;
    }

    public double getTotalDisposal() {
        return totalDisposal;
    }

    public double getTotalDisposalQty() {
        return totalDisposalQty;
    }

    public double getTotalTransferReceive() {
        return totalTransferReceive;
    }

    public double getTotalOpdSale() {
        return totalOpdSale;
    }

    public void setTotalOpdSale(double totalOpdSale) {
        this.totalOpdSale = totalOpdSale;
    }

    public double getTotalInwardIssue() {
        return totalInwardIssue;
    }

    public void setTotalInwardIssue(double totalInwardIssue) {
        this.totalInwardIssue = totalInwardIssue;
    }

    public double getTotalDepartmentIssue() {
        return totalDepartmentIssue;
    }

    public void setTotalDepartmentIssue(double totalDepartmentIssue) {
        this.totalDepartmentIssue = totalDepartmentIssue;
    }

    public double getTotalTatalValue() {
        return totalTatalValue;
    }

    public void setTotalTatalValue(double totalTatalValue) {
        this.totalTatalValue = totalTatalValue;
    }

    public double getTotalPurchaseValue() {
        return totalPurchaseValue;
    }

    public void setTotalPurchaseValue(double totalPurchaseValue) {
        this.totalPurchaseValue = totalPurchaseValue;
    }

    public double getTotalMargineValue() {
        return totalMargineValue;
    }

    public void setTotalMargineValue(double totalMargineValue) {
        this.totalMargineValue = totalMargineValue;
    }

    public double getTotalPSCashCC() {
        return totalPSCashCC;
    }

    public void setTotalPSCashCC(double totalPSCashCC) {
        this.totalPSCashCC = totalPSCashCC;
    }

    public double getTotalPSCreditCC() {
        return totalPSCreditCC;
    }

    public void setTotalPSCreditCC(double totalPSCreditCC) {
        this.totalPSCreditCC = totalPSCreditCC;
    }

    public double getTotalPSCardCC() {
        return totalPSCardCC;
    }

    public void setTotalPSCardCC(double totalPSCardCC) {
        this.totalPSCardCC = totalPSCardCC;
    }

    public double getTotalPSSlipCC() {
        return totalPSSlipCC;
    }

    public void setTotalPSSlipCC(double totalPSSlipCC) {
        this.totalPSSlipCC = totalPSSlipCC;
    }

    public double getTotalPSChequeCC() {
        return totalPSChequeCC;
    }

    public void setTotalPSChequeCC(double totalPSChequeCC) {
        this.totalPSChequeCC = totalPSChequeCC;
    }

    public double getTotalBHTIssueCC() {
        return totalBHTIssueCC;
    }

    public void setTotalBHTIssueCC(double totalBHTIssueCC) {
        this.totalBHTIssueCC = totalBHTIssueCC;
    }

    public double getTotalUnitIssueCC() {
        return totalUnitIssueCC;
    }

    public void setTotalUnitIssueCC(double totalUnitIssueCC) {
        this.totalUnitIssueCC = totalUnitIssueCC;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public List<BillItem> getWholeSaleBillItems() {
        return wholeSaleBillItems;
    }

    public void setWholeSaleBillItems(List<BillItem> wholeSaleBillItems) {
        this.wholeSaleBillItems = wholeSaleBillItems;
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

    public List<Bill> getLabBhtIssueBilledBills() {
        return labBhtIssueBilledBills;
    }

    public void setLabBhtIssueBilledBills(List<Bill> labBhtIssueBilledBills) {
        this.labBhtIssueBilledBills = labBhtIssueBilledBills;
    }

    public double getLabBhtIssueBilledBillTotals() {
        return labBhtIssueBilledBillTotals;
    }

    public void setLabBhtIssueBilledBillTotals(double labBhtIssueBilledBillTotals) {
        this.labBhtIssueBilledBillTotals = labBhtIssueBilledBillTotals;
    }

    public Department getDepartmentMoving() {
        return departmentMoving;
    }

    public void setDepartmentMoving(Department departmentMoving) {
        this.departmentMoving = departmentMoving;
    }

    public List<Amp> getAmps() {
        if (amps == null) {
            amps = new ArrayList<>();
        }
        return amps;
    }

    public void setAmps(List<Amp> amps) {
        this.amps = amps;
    }

    public List<Item> getItems() {
        if (items == null) {
            items = new ArrayList<>();
        }
        return items;
    }

    public void setItems(List<Item> items) {
        this.items = items;
    }

    public List<DistributerWithDestributorItem> getDistributerWithDestributorItems() {
        return distributerWithDestributorItems;
    }

    public void setDistributerWithDestributorItems(List<DistributerWithDestributorItem> distributerWithDestributorItems) {
        this.distributerWithDestributorItems = distributerWithDestributorItems;
    }

    public List<ItemsWithDistributer> getItemsWithDistributers() {
        return itemsWithDistributers;
    }

    public void setItemsWithDistributers(List<ItemsWithDistributer> itemsWithDistributers) {
        this.itemsWithDistributers = itemsWithDistributers;
    }

    public Vmp getVmp() {
        return vmp;
    }

    public void setVmp(Vmp vmp) {
        this.vmp = vmp;
    }

    public List<BillLight> getBillLights() {
        return billLights;
    }

    public void setBillLights(List<BillLight> billLights) {
        this.billLights = billLights;
    }

    public class ItemWithDepBHTIssue {

        public ItemWithDepBHTIssue() {
        }
        String itemString;
        double itemRate;
        List<String1Value3> list;
        double itemTotal;

        public String getItemString() {
            return itemString;
        }

        public void setItemString(String itemString) {
            this.itemString = itemString;
        }

        public List<String1Value3> getList() {
            return list;
        }

        public void setList(List<String1Value3> list) {
            this.list = list;
        }

        public double getItemRate() {
            return itemRate;
        }

        public void setItemRate(double itemRate) {
            this.itemRate = itemRate;
        }

        public double getItemTotal() {
            return itemTotal;
        }

        public void setItemTotal(double itemTotal) {
            this.itemTotal = itemTotal;
        }
    }

    public class PaymentSchemeSummery {
        String paymentScheme;
        double billTotal;
        double cancelBillTotal;
        double refundBillTotal;
        double discountTotal;

        public String getPaymentScheme() {
            return paymentScheme;
        }

        public void setPaymentScheme(String paymentScheme) {
            this.paymentScheme = paymentScheme;
        }

        public double getBillTotal() {
            return billTotal;
        }

        public void setBillTotal(double billTotal) {
            this.billTotal = billTotal;
        }

        public double getDiscountTotal() {
            return discountTotal;
        }

        public void setDiscountTotal(double discountTotal) {
            this.discountTotal = discountTotal;
        }

        public double getCancelBillTotal() {
            return cancelBillTotal;
        }

        public void setCancelBillTotal(double cancelBillTotal) {
            this.cancelBillTotal = cancelBillTotal;
        }

        public double getRefundBillTotal() {
            return refundBillTotal;
        }

        public void setRefundBillTotal(double refundBillTotal) {
            this.refundBillTotal = refundBillTotal;
        }
    }

    public class CategoryMovementReportRow {
        Item item;
        ItemBatch itemBatch;
        Stock stock;
        double opdSale;
        double opdSaleQty;
        double opdDiscount;
        double inwardIssue;
        double inwardIssueQty;
        double inwardMargin;
        double departmentIssue;
        double departmentIssueQty;
        double total;
        double purchaseValue;
        double marginValue;
        double transfer;
        double transferIn;
        double transferInQty;
        double transferOut;
        double transferOutQty;

        public double getInwardMargin() {
            return inwardMargin;
        }

        public void setInwardMargin(double inwardMargin) {
            this.inwardMargin = inwardMargin;
        }

        public double getOpdDiscount() {
            return opdDiscount;
        }

        public void setOpdDiscount(double opdDiscount) {
            this.opdDiscount = opdDiscount;
        }

        public Stock getStock() {
            return stock;
        }

        public void setStock(Stock stock) {
            this.stock = stock;
        }

        public ItemBatch getItemBatch() {
            return itemBatch;
        }

        public void setItemBatch(ItemBatch itemBatch) {
            this.itemBatch = itemBatch;
        }

        public Item getItem() {
            return item;
        }

        public void setItem(Item item) {
            this.item = item;
        }

        public double getOpdSale() {
            return opdSale;
        }

        public void setOpdSale(double opdSale) {
            this.opdSale = opdSale;
        }

        public double getInwardIssue() {
            return inwardIssue;
        }

        public void setInwardIssue(double inwardIssue) {
            this.inwardIssue = inwardIssue;
        }

        public double getDepartmentIssue() {
            return departmentIssue;
        }

        public void setDepartmentIssue(double departmentIssue) {
            this.departmentIssue = departmentIssue;
        }

        public double getTotal() {
            return total;
        }

        public void setTotal(double total) {
            this.total = total;
        }

        public double getPurchaseValue() {
            return purchaseValue;
        }

        public void setPurchaseValue(double purchaseValue) {
            this.purchaseValue = purchaseValue;
        }

        public double getMarginValue() {
            return marginValue;
        }

        public void setMarginValue(double marginValue) {
            this.marginValue = marginValue;
        }

        public double getTransfer() {
            return transfer;
        }

        public void setTransfer(double transfer) {
            this.transfer = transfer;
        }

        public double getTransferIn() {
            return transferIn;
        }

        public void setTransferIn(double transferIn) {
            this.transferIn = transferIn;
        }

        public double getTransferOut() {
            return transferOut;
        }

        public void setTransferOut(double transferOut) {
            this.transferOut = transferOut;
        }

        public double getOpdSaleQty() {
            return opdSaleQty;
        }

        public void setOpdSaleQty(double opdSaleQty) {
            this.opdSaleQty = opdSaleQty;
        }

        public double getInwardIssueQty() {
            return inwardIssueQty;
        }

        public void setInwardIssueQty(double inwardIssueQty) {
            this.inwardIssueQty = inwardIssueQty;
        }

        public double getDepartmentIssueQty() {
            return departmentIssueQty;
        }

        public void setDepartmentIssueQty(double departmentIssueQty) {
            this.departmentIssueQty = departmentIssueQty;
        }

        public double getTransferInQty() {
            return transferInQty;
        }

        public void setTransferInQty(double transferInQty) {
            this.transferInQty = transferInQty;
        }

        public double getTransferOutQty() {
            return transferOutQty;
        }

        public void setTransferOutQty(double transferOutQty) {
            this.transferOutQty = transferOutQty;
        }
    }

    public class DistributerWithDestributorItem {
        Institution distributor;
        List<ItemsDistributors> itemsDistributors;

        public Institution getDistributor() {
            return distributor;
        }

        public void setDistributor(Institution distributor) {
            this.distributor = distributor;
        }

        public List<ItemsDistributors> getItemsDistributors() {
            return itemsDistributors;
        }

        public void setItemsDistributors(List<ItemsDistributors> itemsDistributors) {
            this.itemsDistributors = itemsDistributors;
        }
    }

    public class ItemsWithDistributer {
        Item item;
        List<Institution> institutions;

        public Item getItem() {
            return item;
        }

        public void setItem(Item item) {
            this.item = item;
        }

        public List<Institution> getInstitutions() {
            return institutions;
        }

        public void setInstitutions(List<Institution> institutions) {
            this.institutions = institutions;
        }
    }
}
