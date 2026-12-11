package com.divudi.adapters.out.legacy.bean.cashTransaction;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.adapters.out.legacy.core.data.AtomicBillTypeTotals; import com.divudi.domain.core.data.BillClassType; import com.divudi.domain.core.data.BillFinanceType; import com.divudi.domain.core.data.BillType; import com.divudi.core.data.BillTypeAtomic; import com.divudi.domain.core.data.CountedServiceType; import com.divudi.adapters.out.legacy.core.data.FinancialReport; import com.divudi.core.data.PaymentMethod; import com.divudi.core.data.PaymentMethodValue; import com.divudi.adapters.out.legacy.core.data.PaymentMethodValues; import com.divudi.domain.core.data.PaymentSelectionMode; import com.divudi.core.data.ReportTemplateRow; import com.divudi.core.data.ReportTemplateRowBundle; import com.divudi.domain.core.data.ServiceType;

import com.divudi.adapters.out.legacy.bean.channel.analytics.ReportTemplateController;
import com.divudi.bean.common.AuditEventController;
import com.divudi.bean.common.BillController;
import com.divudi.bean.common.BillSearch;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.NotificationController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.bean.common.SearchController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.domain.core.data.analytics.ReportTemplateType;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillComponent;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.PaymentHandoverItem;
import com.divudi.core.entity.Request;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.cashTransaction.CashBook;
import com.divudi.core.entity.cashTransaction.CashBookEntry;
import com.divudi.core.entity.cashTransaction.DenominationTransaction;
import com.divudi.core.entity.cashTransaction.DetailedFinancialBill;
import com.divudi.core.entity.cashTransaction.Drawer;
import com.divudi.core.entity.cashTransaction.DrawerEntry;
import com.divudi.adapters.out.legacy.core.facade.BillComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.DrawerEntryFacade;
import com.divudi.adapters.out.legacy.core.facade.DrawerFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentHandoverItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentMethodValueFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.PaymentSettlementService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class FinancialTransactionController implements Serializable {

    public FinancialTransactionController() {
    }

    @Autowired
    @Lazy
    private PaymentSettlementService paymentSettlementService;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    private BillComponentFacade billComponentFacade;

    @Autowired
    @Lazy
    private PaymentMethodValueFacade paymentMethodValueFacade;

    @Autowired
    @Lazy
    BillNumberGenerator billNumberGenerator;

    @Autowired
    @Lazy
    DrawerFacade drawerFacade;

    @Autowired
    @Lazy
    DrawerEntryFacade drawerEntryFacade;

    @Autowired
    @Lazy
    BillService billService;

    @Autowired
    @Lazy
    PaymentHandoverItemFacade paymentHandoverItemFacade;

    @Inject
    private SessionController sessionController;

    @Inject
    private CashBookEntryController cashBookEntryController;

    @Inject
    CashBookController cashBookController;

    @Inject
    private ReportTemplateController reportTemplateController;

    @Inject
    private BillController billController;

    @Inject
    private PaymentController paymentController;

    @Inject
    PaymentHandoverItemController paymentHandoverItemController;

    @Inject
    private SearchController searchController;

    @Inject
    private BillSearch billSearch;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    DetailedFinancialBillController detailedFinancialBillController;

    @Inject
    private DenominationTransactionController denominationTransactionController;

    @Inject
    private DrawerController drawerController;

    @Inject
    PageMetadataRegistry pageMetadataRegistry;

    @Inject
    AuditEventController auditEventController;

    @Inject
    private NotificationController notificationController;

    @Inject
    private WebUserController webUserController;

    private Bill currentBill;

    private DetailedFinancialBill currentDetailedFinancialBill;

    private List<BillComponent> currentBillComponents;

    private ReportTemplateType reportTemplateType;

    private ReportTemplateRowBundle reportTemplateRowBundle;

    private ReportTemplateRowBundle opdServiceBundle;

    private ReportTemplateRowBundle channellingBundle;

    private ReportTemplateRowBundle opdDocPayment;

    private ReportTemplateRowBundle channellingDocPayment;

    private boolean handoverValuesCreated = false;

    private boolean shortageSubmitting = false;

    private boolean settlementSubmitting = false;

    private boolean handoverSubmitting = false;

    private double shortageSettledSoFar;

    private double shortageOutstanding;

    private ReportTemplateRowBundle opdBilled;

    private ReportTemplateRowBundle opdReturns;

    private ReportTemplateRowBundle opdBundle;

    private ReportTemplateRowBundle channellingBilled;

    private ReportTemplateRowBundle channellingReturns;

    private ReportTemplateRowBundle pharmacyBilld;

    private ReportTemplateRowBundle pharmacyReturned;

    private ReportTemplateRowBundle channellingOnsite;

    private ReportTemplateRowBundle channellingAgent;

    private ReportTemplateRowBundle channellingOnline;

    private ReportTemplateRowBundle opdByDepartment;

    private List<ReportTemplateRowBundle> shiftEndBundles;

    private Payment currentPayment;

    private PaymentMethodData paymentMethodData;

    private Payment removingPayment;

    private List<Payment> currentBillPayments;

    private List<Bill> currentBills;

    private List<Bill> shiaftStartBills;

    private List<Bill> fundTransferBillsToReceive;

    private List<Bill> handovertBillsToReceive;

    private List<Bill> fundBillsForClosureBills;

    private Bill selectedBill;

    private Bill nonClosedShiftStartFundBill;

    private ReportTemplateRowBundle refundBundle;

    private ReportTemplateRowBundle cancelledBundle;

    private List<Payment> paymentsFromShiftSratToNow;

    private List<Payment> cardPaymentsFromShiftSratToNow;

    private List<Payment> chequeFromShiftSratToNow;

    private List<Payment> paymentsSelected;

    private List<Payment> recievedBIllPayments;

    private List<Bill> allBillsShiftStartToNow;

    private ReportTemplateRowBundle chequeTransactionPaymentBundle;

    private ReportTemplateRowBundle cardTransactionPaymentBundle;

    private ReportTemplateRowBundle bundle;

    private ReportTemplateRowBundle selectedBundle;

    private PaymentMethod selectedPaymentMethod;

    private double handoverAcceptSelectTotalValue;

    private double handoverAcceptSelectSelectedTotal;

    private Boolean patientDepositsAreConsideredInHandingover;

    @Deprecated
    private PaymentMethodValues paymentMethodValues;

    private AtomicBillTypeTotals atomicBillTypeTotalsByBills;

    private AtomicBillTypeTotals atomicBillTypeTotalsByPayments;

    private FinancialReport financialReportByBills;

    private FinancialReport financialReportByPayments;

    private double totalOpdBillValue;

    private double totalPharmecyBillValue;

    private double totalChannelBillValue;

    private double totalCcBillValue;

    private double totalProfessionalPaymentBillValue;

    private double totalOpdBillCanceledValue;

    private double totalPharmecyBillCanceledValue;

    private double totalChannelBillCancelledValue;

    private double totalCcBillCanceledValue;

    private double totalProfessionalPaymentBillCancelledValue;

    private double totalOpdBillRefundValue;

    private double totalPharmacyBillRefundValue;

    private double totalChannelBillRefundValue;

    private double totalCcBillRefundValue;

    private double totalBillRefundValue;

    private double totalBillCancelledValue;

    private double totalBilledBillValue;

    private double totalShiftStartValue;

    private double totalBalanceTransfer;

    private double totalTransferRecive;

    private double totalFunds;

    private double shiftEndTotalValue;

    private double shiftEndRefundBillValue;

    private double shiftEndCanceledBillValue;

    private double totalWithdrawals;

    private double totalDeposits;

    private double Deductions;

    private double additions;

    private int fundTransferBillsToReceiveCount;

    private int handoverBillsToReceiveCount;

    private Date fromDate;

    private Date toDate;

    private Date cashbookDate;

    private Department cashbookDepartment;

    private List<Date> cashbookDates;

    private List<BillItem> billItems;

    private BillItem removingBillItem;

    private List<Department> cashbookDepartments;

    private List<com.divudi.core.data.PaymentMethodValue> handingOverPaymentMethodValues;

    private ReportTemplateRowBundle paymentSummaryBundle;

    private Department department;

    private WebUser user;

    private WebUser toUser;

    private Staff fromStaff;

    private Staff toStaff;

    private Department forDepartment;

    private Department toDepartment;

    private Date forDate;

    private int tabIndex;

    private Drawer loggedUserDrawer;

    private List<DenominationTransaction> denominationTransactions;

    private DenominationTransaction dt;

    private double totalCashFund;

    private List<DenominationTransaction> fundTransferDenominationTransactions;

    private double fundTransferDenominationTotal;

    boolean floatTransferStarted = false;

    private List<Payment> fundTransferAvailablePayments;

    private List<Payment> depositableNonCashPayments;

    private CashBook depositCashBook;

    private CashBook withdrawalCashBook;

    private String shortageCancellationComment;

    private boolean shortageCancellationSubmitting = false;

    private List<Bill> myFundTransferBillsOut;

    private Bill fundTransferBillToCancel;

    private Bill fundTransferCancellationBill;

    private String fundTransferCancellationReason;

    private Bill fundTransferBillToDecline;

    private String fundTransferDeclineReason;

    private Date myFloatOutsFromDate;

    private Date myFloatOutsToDate;

    private List<Bill> myFundTransferBillsIn;

    private Date myFloatInsFromDate;

    private Date myFloatInsToDate;

    private List<Bill> myFundTransferRequestsOut;

    private List<Bill> fundTransferRequestsForMe;

    private int fundTransferRequestsForMeCount;

    private Bill selectedFundTransferRequest;

    private Date myFloatRequestsFromDate;

    private Date myFloatRequestsToDate;

    boolean floatRequestStarted = false;

    private Map<Long, Boolean> floatRequestAcceptedCache = new HashMap<>();

    private List<Bill> fundTransferReportBills;

    private List<Bill> fundTransferRequestReportBills;
    // TODO(methods_dropped_legacy_signature: updateCashDenominations)

    // TODO(body: retention_calls_stubbed_member:fillFundTransferRequestsForMe)
    public String navigateToFinancialTransactionIndex() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToFinancialTransactionIndex — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:addStartShiftFirstMessageForRedirect)
    public String navigateToPaymentManagement() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToPaymentManagement — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:isPostback)
    public void redirectIfShiftNotStarted() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for redirectIfShiftNotStarted — see lower::lir's module docs");
    }

    public String navigateToNewIncomeBill() {
        resetClassVariables();
        currentBill = new Bill();
        currentBill.setBillType(BillType.SUPPLEMENTARY_INCOME);
        currentBill.setBillTypeAtomic(BillTypeAtomic.SUPPLEMENTARY_INCOME);
        return "/cashier/income_bill?faces-redirect=true";
    }

    public String navigateToNewExpenseBill() {
        resetClassVariables();
        currentBill = new Bill();
        currentBill.setBillType(BillType.OPERATIONAL_EXPENSES);
        currentBill.setBillTypeAtomic(BillTypeAtomic.OPERATIONAL_EXPENSES);
        fillFundTransferBillsForMeToReceive();
        return "/cashier/expense_bill?faces-redirect=true";
    }

    public String navigateToTraceIncomeExpenseBills() {
        resetClassVariables();
        fillFundTransferBillsForMeToReceive();
        return "/cashier/trace_income_expenses?faces-redirect=true";
    }

    public String navigateToMyDrawer() {
        loggedUserDrawer = null;
        return "/cashier/my_drawer?faces-redirect=true";
    }

    public String navigateToCreateNewInitialFundBill() {
        resetClassVariables();
        prepareToAddNewInitialFundBill();
        return "/cashier/initial_fund_bill?faces-redirect=true";
    }

    public String calculateDuration(Date startDate, Date endDate) {
        if ((startDate == null) || (endDate == null)) {
            return "N/A";
        }
        LocalDateTime startDateTime = convertToLocalDateTime(startDate);
        LocalDateTime endDateTime = convertToLocalDateTime(endDate);
        Duration duration = Duration.between(startDateTime, endDateTime);
        long hours = duration.toHours();
        long minutes = duration.minusHours(hours).toMinutes();
        return String.format("%d hours, %d minutes", hours, minutes);
    }

    private LocalDateTime convertToLocalDateTime(Date date) {
        return date.toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime();
    }

    public ReportTemplateRowBundle addChannellingByCategories(ReportTemplateType type, List<BillTypeAtomic> btas, Date paramDate, Date paramFromDate, Date paramToDate, Institution paramInstitution, Department paramDepartment, Institution paramFromInstitution, Department paramFromDepartment, Institution paramToInstitution, Department paramToDepartment, WebUser paramUser, Institution paramCreditCompany, Long paramStartId, Long paramEndId) {
        ReportTemplateRowBundle bundle;
        List<BillTypeAtomic> inBts = BillTypeAtomic.findByServiceTypeAndFinanceType(ServiceType.CHANNELLING, BillFinanceType.CASH_IN);
        List<BillTypeAtomic> outBts = BillTypeAtomic.findByServiceTypeAndFinanceType(ServiceType.CHANNELLING, BillFinanceType.CASH_OUT);
        ReportTemplateRowBundle ins = reportTemplateController.generateReport(type, inBts, paramDate, paramFromDate, paramToDate, paramInstitution, paramDepartment, paramFromInstitution, paramFromDepartment, paramToInstitution, paramToDepartment, paramUser, paramCreditCompany, paramStartId, paramEndId);
        ReportTemplateRowBundle outs = reportTemplateController.generateReport(type, outBts, paramDate, paramFromDate, paramToDate, paramInstitution, paramDepartment, paramFromInstitution, paramFromDepartment, paramToInstitution, paramToDepartment, paramUser, paramCreditCompany, paramStartId, paramEndId);
        bundle = combineBundlesByCategory(ins, outs);
        return bundle;
    }

    public ReportTemplateRowBundle addProfessionalPayments(ReportTemplateType type, List<BillTypeAtomic> btas, Date paramDate, Date paramFromDate, Date paramToDate, Institution paramInstitution, Department paramDepartment, Institution paramFromInstitution, Department paramFromDepartment, Institution paramToInstitution, Department paramToDepartment, WebUser paramUser, Institution paramCreditCompany, Long paramStartId, Long paramEndId) {
        ReportTemplateRowBundle bundle;
        List<BillTypeAtomic> inBts = BillTypeAtomic.findByCountedServiceType(CountedServiceType.CHANNELLING_PROFESSIONAL_PAYMENT);
        inBts.addAll(BillTypeAtomic.findByCountedServiceType(CountedServiceType.OPD_PROFESSIONAL_PAYMENT));
        List<BillTypeAtomic> outBts = BillTypeAtomic.findByCountedServiceType(CountedServiceType.CHANNELLING_PROFESSIONAL_PAYMENT_RETURN);
        outBts.addAll(BillTypeAtomic.findByCountedServiceType(CountedServiceType.OPD_PROFESSIONAL_PAYMENT_RETURN));
        ReportTemplateRowBundle ins = reportTemplateController.generateReport(type, inBts, paramDate, paramFromDate, paramToDate, paramInstitution, paramDepartment, paramFromInstitution, paramFromDepartment, paramToInstitution, paramToDepartment, paramUser, paramCreditCompany, paramStartId, paramEndId);
        ReportTemplateRowBundle outs = reportTemplateController.generateReport(type, outBts, paramDate, paramFromDate, paramToDate, paramInstitution, paramDepartment, paramFromInstitution, paramFromDepartment, paramToInstitution, paramToDepartment, paramUser, paramCreditCompany, paramStartId, paramEndId);
        bundle = combineBundlesByBillTypeAtomic(ins, outs);
        return bundle;
    }

    public ReportTemplateRowBundle addOpdByDepartments(ReportTemplateType type, List<BillTypeAtomic> btas, Date paramDate, Date paramFromDate, Date paramToDate, Institution paramInstitution, Department paramDepartment, Institution paramFromInstitution, Department paramFromDepartment, Institution paramToInstitution, Department paramToDepartment, WebUser paramUser, Institution paramCreditCompany, Long paramStartId, Long paramEndId) {
        ReportTemplateRowBundle bundle;
        List<BillTypeAtomic> inBts = BillTypeAtomic.findByCountedServiceType(CountedServiceType.OPD_IN);
        List<BillTypeAtomic> outBts = BillTypeAtomic.findByCountedServiceType(CountedServiceType.OPD_OUT);
        ReportTemplateRowBundle ins = reportTemplateController.generateReport(type, inBts, paramDate, paramFromDate, paramToDate, paramInstitution, paramDepartment, paramFromInstitution, paramFromDepartment, paramToInstitution, paramToDepartment, paramUser, paramCreditCompany, paramStartId, paramEndId);
        ReportTemplateRowBundle outs = reportTemplateController.generateReport(type, outBts, paramDate, paramFromDate, paramToDate, paramInstitution, paramDepartment, paramFromInstitution, paramFromDepartment, paramToInstitution, paramToDepartment, paramUser, paramCreditCompany, paramStartId, paramEndId);
        bundle = combineBundlesByItemDepartment(ins, outs);
        return bundle;
    }

    public String navigateToMyServiceDepartmentRevenueReportByPeriod() {
        return "/cashier/my_service_department_revenue_report_by_period?faces-redirect=true";
    }

    // TODO(body: body_reaches_dropped_member:processShiftEndReport)
    public void processMyServiceDepartmentRevenueReportByPeriod() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processMyServiceDepartmentRevenueReportByPeriod — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void processShiftEndReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processShiftEndReport — see lower::lir's module docs");
    }

    public void processShiftEndReport(List<BillTypeAtomic> btas, Date paramDate, Date paramFromDate, Date paramToDate, Institution paramInstitution, Department paramDepartment, Institution paramFromInstitution, Department paramFromDepartment, Institution paramToInstitution, Department paramToDepartment, WebUser paramUser, Institution paramCreditCompany, Long paramStartId, Long paramEndId) {
        shiftEndBundles = new ArrayList<>();
        ReportTemplateType channelingType = ReportTemplateType.ITEM_CATEGORY_SUMMARY_BY_BILL;
        ReportTemplateType opdType = ReportTemplateType.ITEM_DEPARTMENT_SUMMARY_BY_BILL_ITEM;
        ReportTemplateType paymentsType = ReportTemplateType.BILL_TYPE_ATOMIC_SUMMARY_USING_BILLS;
        ReportTemplateRowBundle tmpChannellingBundle = addChannellingByCategories(channelingType, btas, paramDate, paramFromDate, paramToDate, paramInstitution, paramDepartment, paramFromInstitution, paramFromDepartment, paramToInstitution, paramToDepartment, paramUser, paramCreditCompany, paramStartId, paramEndId);
        ReportTemplateRowBundle tmpOpdBundle = addOpdByDepartments(opdType, btas, paramDate, paramFromDate, paramToDate, paramInstitution, paramDepartment, paramFromInstitution, paramFromDepartment, paramToInstitution, paramToDepartment, paramUser, paramCreditCompany, paramStartId, paramEndId);
        ReportTemplateRowBundle tmpPaymentBundle = addProfessionalPayments(paymentsType, btas, paramDate, paramFromDate, paramToDate, paramInstitution, paramDepartment, paramFromInstitution, paramFromDepartment, paramToInstitution, paramToDepartment, paramUser, paramCreditCompany, paramStartId, paramEndId);
        tmpChannellingBundle.setName("Channelling");
        tmpOpdBundle.setName("OPD");
        tmpPaymentBundle.setName("Payments");
        shiftEndBundles.add(tmpChannellingBundle);
        shiftEndBundles.add(tmpOpdBundle);
        shiftEndBundles.add(tmpPaymentBundle);
    }

    public String navigateToDayEndReport() {
        return "/cashier/day_end_report?faces-redirect=true";
    }

    // TODO(body: retention_unresolved_type_name)
    public void processDayEndReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processDayEndReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private ReportTemplateRowBundle combineBundlesByItem(ReportTemplateRowBundle inBundle, ReportTemplateRowBundle outBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for combineBundlesByItem — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private ReportTemplateRowBundle combineBundlesByCategory(ReportTemplateRowBundle inBundle, ReportTemplateRowBundle outBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for combineBundlesByCategory — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private ReportTemplateRowBundle combineBundlesByItemDepartment(ReportTemplateRowBundle inBundle, ReportTemplateRowBundle outBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for combineBundlesByItemDepartment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private ReportTemplateRowBundle combineBundlesByBillTypeAtomic(ReportTemplateRowBundle inBundle, ReportTemplateRowBundle outBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for combineBundlesByBillTypeAtomic — see lower::lir's module docs");
    }

    public void processShiftEndReportOpdCategory() {
        reportTemplateType = ReportTemplateType.ITEM_CATEGORY_SUMMARY_BY_BILL_ITEM;
        List<BillTypeAtomic> bts = new ArrayList<>();
        bts.addAll(BillTypeAtomic.findByServiceTypeAndFinanceType(ServiceType.OPD, BillFinanceType.CASH_IN));
        bts.addAll(BillTypeAtomic.findByCountedServiceType(CountedServiceType.OPD_IN));
        opdBilled = reportTemplateController.generateReport(ReportTemplateType.ITEM_CATEGORY_SUMMARY_BY_BILL_ITEM, BillTypeAtomic.findByCountedServiceType(CountedServiceType.OPD_IN), null, null, null, null, null, null, null, null, null, nonClosedShiftStartFundBill.getCreater(), null, nonClosedShiftStartFundBill.getId(), nonClosedShiftStartFundBill.getReferenceBill().getId());
        opdReturns = reportTemplateController.generateReport(ReportTemplateType.ITEM_CATEGORY_SUMMARY_BY_BILL_ITEM, BillTypeAtomic.findByCountedServiceType(CountedServiceType.OPD_OUT), null, null, null, null, null, null, null, null, null, nonClosedShiftStartFundBill.getCreater(), null, nonClosedShiftStartFundBill.getId(), nonClosedShiftStartFundBill.getReferenceBill().getId());
        opdBundle = combineBundlesByCategory(opdBilled, opdReturns);
    }

    public void processShiftEndReportOpdItem() {
        reportTemplateType = ReportTemplateType.ITEM_SUMMARY_BY_BILL;
        List<BillTypeAtomic> bts = new ArrayList<>();
        bts.addAll(BillTypeAtomic.findByServiceTypeAndFinanceType(ServiceType.OPD, BillFinanceType.CASH_IN));
        bts.addAll(BillTypeAtomic.findByCountedServiceType(CountedServiceType.OPD_IN));
        opdBilled = reportTemplateController.generateReport(ReportTemplateType.ITEM_SUMMARY_BY_BILL, BillTypeAtomic.findByCountedServiceType(CountedServiceType.OPD_IN), null, null, null, null, null, null, null, null, null, nonClosedShiftStartFundBill.getCreater(), null, nonClosedShiftStartFundBill.getId(), nonClosedShiftStartFundBill.getReferenceBill().getId());
        opdReturns = reportTemplateController.generateReport(ReportTemplateType.ITEM_SUMMARY_BY_BILL, BillTypeAtomic.findByCountedServiceType(CountedServiceType.OPD_OUT), null, null, null, null, null, null, null, null, null, nonClosedShiftStartFundBill.getCreater(), null, nonClosedShiftStartFundBill.getId(), nonClosedShiftStartFundBill.getReferenceBill().getId());
        opdBundle = combineBundlesByItem(opdBilled, opdReturns);
    }

    public String navigateToListShiftEndSummaries() {
        resetClassVariables();
        return "/cashier/initial_fund_bill_list?faces-redirect=true";
    }

    public void listShiftStartBills() {
        String jpql = ((("select b " + " from Bill b ") + " where b.retired=:ret") + " and b.billTypeAtomic=:bta ") + " and b.createdAt between :fd and :td ";
        Map params = new HashMap<>();
        params.put("ret", false);
        params.put("bta", BillTypeAtomic.FUND_SHIFT_START_BILL);
        params.put("fd", fromDate);
        params.put("td", toDate);
        if (getDepartment() != null) {
            jpql += " and b.department =:dept";
            params.put("dept", getDepartment());
        }
        jpql += " order by b.id ";
        shiaftStartBills = billFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    public String navigateToSelectPaymentsForHandoverCreate(ReportTemplateRowBundle inputBundle, PaymentMethod inputPaymentMethod) {
        if (inputBundle == null) {
            JsfUtil.addErrorMessage("No Bundle Selected");
            return null;
        }
        selectedBundle = inputBundle;
        selectedPaymentMethod = inputPaymentMethod;
        return "/cashier/handover_start_select?faces-redirect=true";
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToSelectPaymentsForHandoverCreate(ReportTemplateRowBundle inputBundle, String paymentMethodStr) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToSelectPaymentsForHandoverCreate — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:initHandoverAcceptSelectTotals)
    @Deprecated
    public String navigateToSelectPaymentsForHandoverAccept(ReportTemplateRowBundle inputBundle, PaymentMethod inputPaymentMethod) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToSelectPaymentsForHandoverAccept — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public String navigateToSelectPaymentsForHandoverAccept(ReportTemplateRowBundle inputBundle, String paymentMethodStr) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToSelectPaymentsForHandoverAccept — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void initHandoverAcceptSelectTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for initHandoverAcceptSelectTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void calculateHandoverAcceptSelectSelectedTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateHandoverAcceptSelectSelectedTotal — see lower::lir's module docs");
    }

    public int getHandoverAcceptSelectProgressPercent() {
        if (handoverAcceptSelectTotalValue == 0) {
            return 0;
        }
        return (int) (Math.round((handoverAcceptSelectSelectedTotal / handoverAcceptSelectTotalValue) * 100));
    }

    public String navigateBackToPaymentHandoverCreate() {
        selectedBundle.markSelectedAtHandover();
        bundle.calculateTotalsByChildBundlesForHandover();
        return "/cashier/handover_start_all?faces-redirect=true";
    }

    public void updateForPaymentHandoverSelectionAtCreate() {
        bundle.setPatientDepositsAreConsideredInHandingover(getPatientDepositsAreConsideredInHandingover());
        bundle.calculateTotalsByChildBundlesForHandover();
    }

    public void selectAllForPaymentHandoverSelectionAtCreate() {
        selectedBundle.markAllAtHandover(selectedPaymentMethod);
        selectedBundle.calculateTotalsOfSelectedRowsPlusAllCashForHandover(getPatientDepositsAreConsideredInHandingover());
        boolean selectAllCashToHandover = configOptionApplicationController.getBooleanValueByKey("Select All Cash During Handover", true);
        bundle.setSelectAllCashToHandover(selectAllCashToHandover);
        bundle.calculateTotalsByChildBundlesForHandover();
    }

    public void unselectAllForPaymentHandoverSelection() {
        selectedBundle.unmarkAllAtHandover();
        selectedBundle.calculateTotalsByPaymentsAndDenominations();
        bundle.calculateTotalsBySelectedChildBundles();
    }

    public String navigateBackToPaymentHandoverAccept() {
        return "/cashier/handover_accept?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:addStartShiftFirstMessageForRedirect)
    public String navigateToFundTransferBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToFundTransferBill — see lower::lir's module docs");
    }

    public String navigateToFundDepositBill() {
        resetClassVariables();
        prepareToAddNewFundDepositBill();
        loadDepositableNonCashPayments();
        depositCashBook = findLoggedDepartmentCashBook();
        return "/cashier/deposit_funds?faces-redirect=true";
    }

    public String navigateToRecordShiftShortage() {
        resetClassVariables();
        prepareToAddNewShiftShortageRecord();
        return "/cashier/record_shift_shortage?faces-redirect=true";
    }

    public String navigateToRecordShiftExcess() {
        resetClassVariables();
        prepareToAddNewShiftExcessRecord();
        return "/cashier/record_shift_excess?faces-redirect=true";
    }

    // TODO(body: body_reaches_dropped_member:populateFloatBundleRows)
    public String navigateToViewDetailsOfSelectedBundleDuringHandover() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToViewDetailsOfSelectedBundleDuringHandover — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void populateFloatBundleRows(ReportTemplateRowBundle floatBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateFloatBundleRows — see lower::lir's module docs");
    }

    public String navigateToCashierShiftBillSearch() {
        resetClassVariables();
        return "/cashier/cashier_shift_bill_search?faces-redirect=true";
    }

    public String navigateToTransferPaymentMethod() {
        resetClassVariables();
        prepareToTransferPaymentMethod();
        return "/cashier/transfer_payment_method?faces-redirect=true";
    }

    public String navigateToPaymentRecording() {
        resetClassVariables();
        prepareToRecordPayments();
        return "/cashier/payment_recording?faces-redirect=true";
    }

    private void prepareToAddNewShiftShortageRecord() {
        currentBill = new Bill();
        currentBill.setBillType(BillType.ShiftShortage);
        currentBill.setBillTypeAtomic(BillTypeAtomic.FUND_SHIFT_SHORTAGE_BILL);
        currentBill.setBillClassType(BillClassType.Bill);
    }

    private void prepareToAddNewShiftExcessRecord() {
        currentBill = new Bill();
        currentBill.setBillType(BillType.ShiftExcess);
        currentBill.setBillTypeAtomic(BillTypeAtomic.FUND_SHIFT_END_BILL);
        currentBill.setBillClassType(BillClassType.Bill);
    }

    private void prepareToTransferPaymentMethod() {
    }

    private void prepareToRecordPayments() {
    }

    public String navigateToCashierSummary() {
        return "/cashier/cashier_summary?faces-redirect=true";
    }

    public String navigateToMyCashierSummary() {
        return "/cashier/my_cashier_summary?faces-redirect=true";
    }

    public String navigateToMyCashierDetails() {
        return "/cashier/my_cashier_detailed?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:processShiftEndReport)
    public String navigateToCashierReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCashierReport — see lower::lir's module docs");
    }

    public String navigateToCashierReportOpd() {
        resetBundles();
        return "/cashier/shift_end_report_bill_of_selected_user_opd?faces-redirect=true";
    }

    public String navigateToCashierSummaryBreakdown() {
        return "/cashier/shift_end_summary_breakdown?faces-redirect=true";
    }

    public String navigateToCashierSummaryBreakdownFromShiftClosingForCash() {
        List<PaymentMethod> pms = new ArrayList<>();
        pms.add(PaymentMethod.Cash);
        return navigateToCashierSummaryBreakdownFromShiftClosing(pms);
    }

    public String navigateToCashierSummaryBreakdownFromShiftClosingForCashAdmin() {
        List<PaymentMethod> pms = new ArrayList<>();
        pms.add(PaymentMethod.Cash);
        return navigateToCashierSummaryBreakdownFromShiftClosing(pms, nonClosedShiftStartFundBill.getCreater(), nonClosedShiftStartFundBill.getId(), nonClosedShiftStartFundBill.getReferenceBill().getId());
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectCashierSummaryBreakdownFromShiftClosingForCashAdmin() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectCashierSummaryBreakdownFromShiftClosingForCashAdmin — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectRefundedCashDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectRefundedCashDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectNetCashTotalDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectNetCashTotalDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectCollectedCreditCardDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectCollectedCreditCardDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectRefundedCreditCardDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectRefundedCreditCardDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectNetCreditCardTotalDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectNetCreditCardTotalDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectCollectedVoucherDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectCollectedVoucherDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectRefundedVoucherDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectRefundedVoucherDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectNetVoucherTotalDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectNetVoucherTotalDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectCollectedOtherNonCreditDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectCollectedOtherNonCreditDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectRefundedOtherNonCreditDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectRefundedOtherNonCreditDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectNetOtherNonCreditTotalDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectNetOtherNonCreditTotalDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectShiftStartFundsDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectShiftStartFundsDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectFloatReceivedDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectFloatReceivedDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectFloatHandoverDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectFloatHandoverDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectNetFloatDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectNetFloatDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectBankWithdrawalsDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectBankWithdrawalsDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectBankDepositsDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectBankDepositsDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectNetBankTransactionDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectNetBankTransactionDetails — see lower::lir's module docs");
    }

    public void selectTotalDetails() {
        paymentsSelected = new ArrayList<>(paymentsFromShiftSratToNow);
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectShortExcessDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectShortExcessDetails — see lower::lir's module docs");
    }

    public String navigateToCashierSummaryBreakdownFromShiftClosingForCard() {
        List<PaymentMethod> pms = new ArrayList<>();
        pms.add(PaymentMethod.Card);
        return navigateToCashierSummaryBreakdownFromShiftClosing(pms);
    }

    public String navigateToCashierSummaryBreakdownFromShiftClosingForVoucher() {
        List<PaymentMethod> pms = new ArrayList<>();
        pms.add(PaymentMethod.Voucher);
        return navigateToCashierSummaryBreakdownFromShiftClosing(pms);
    }

    public String navigateToCashierSummaryBreakdownFromShiftClosingForAllExceptCashCardVaucher() {
        List<PaymentMethod> pms = PaymentMethod.asList();
        pms.remove(PaymentMethod.Voucher);
        pms.remove(PaymentMethod.Cash);
        pms.remove(PaymentMethod.Card);
        return navigateToCashierSummaryBreakdownFromShiftClosing(pms);
    }

    public String navigateToCashierSummaryBreakdownFromShiftClosing(List<PaymentMethod> pms) {
        navigateToCashierSummaryBreakdownFromShiftClosing(pms, sessionController.getLoggedUser(), nonClosedShiftStartFundBill.getId(), null);
        return "/cashier/shift_end_summary_breakdown?faces-redirect=true";
    }

    public String navigateToCashierSummaryBreakdownFromShiftClosing(List<PaymentMethod> pms, WebUser user, Long startId, Long endId) {
        searchController.setWebUser(user);
        searchController.setStartBillId(startId);
        searchController.setEndBillId(endId);
        searchController.setPaymentMethods(pms);
        searchController.processAllFinancialTransactionalSummarybySingleUserByIds();
        return "/analytics/shift_end_summary_breakdown?faces-redirect=true";
    }

    // TODO(body: body_reaches_dropped_member:prepareToAddNewFundTransferReceiveBill)
    @Deprecated
    public String navigateToReceiveNewFundTransferBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReceiveNewFundTransferBill — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:prepareToAddNewFundTransferReceiveBill)
    public String navigateToReceiveFloatTransferForMe(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReceiveFloatTransferForMe — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToReceiveNewHandoverBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReceiveNewHandoverBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToViewHandoverBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToViewHandoverBill — see lower::lir's module docs");
    }

    public String navigateToHandoverAcceptBillReprintFromReport() {
        if (selectedBill == null) {
            JsfUtil.addErrorMessage("No handover selected.");
            return null;
        }
        Bill acceptBill = selectedBill.getBackwardReferenceBill();
        if (acceptBill == null) {
            JsfUtil.addErrorMessage("This handover has not been accepted yet.");
            return null;
        }
        if (bundle == null) {
            bundle = new ReportTemplateRowBundle();
        }
        bundle.setHandoverBill(acceptBill);
        return "/cashier/handover_accept_bill_print?faces-redirect=true";
    }

    // TODO(body: retention_unresolved_type_name)
    public String rejectToReceiveHandoverBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for rejectToReceiveHandoverBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String recallMyHandoverBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for recallMyHandoverBill — see lower::lir's module docs");
    }

    private boolean claimPendingHandoverBill() {
        Map<String, Object> params = new HashMap<>();
        params.put("id", selectedBill.getId());
        int claimed = billFacade.updateByJpql("UPDATE Bill b SET b.completed = true " + "WHERE b.id = :id AND b.completed = false AND b.cancelled = false", params);
        Bill fresh = billFacade.findWithoutCache(selectedBill.getId());
        if ((claimed != 1) || (fresh == null)) {
            if (fresh == null) {
                JsfUtil.addErrorMessage("Handover bill not found.");
            } else {
                if (fresh.isCancelled()) {
                    JsfUtil.addErrorMessage("This handover has already been recalled or rejected.");
                } else {
                    JsfUtil.addErrorMessage("This handover has already been accepted.");
                }
            }
            return false;
        }
        selectedBill = fresh;
        return true;
    }

    // TODO(body: retention_calls_stubbed_member:updateDrawer)
    private void restoreSenderDrawerOfHandover(Bill handoverBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for restoreSenderDrawerOfHandover — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void resetFloatPaymentsOfHandover(Bill handoverBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetFloatPaymentsOfHandover — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:generatePaymentBundleForHandovers)
    @Deprecated
    public String navigateToReceiveNewHandoverBill(boolean old) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReceiveNewHandoverBill — see lower::lir's module docs");
    }

    public String navigateToRejectNewHandoverBill() {
        if (selectedBill == null) {
            JsfUtil.addErrorMessage("Please select a bill");
            return "";
        }
        if (selectedBill.getBillTypeAtomic() != BillTypeAtomic.FUND_SHIFT_HANDOVER_CREATE) {
            JsfUtil.addErrorMessage("Wrong Bill Type");
            return "";
        }
        return "/cashier/handover_bill_reject?faces-redirect=true";
    }

    public String navigateToReceiveFundTransferBillsForMe() {
        findNonClosedShiftStartFundBillIsAvailable();
        fillFundTransferBillsForMeToReceive();
        return "/cashier/fund_transfer_bills_for_me_to_receive?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:fillHandoverBillsForMeToReceive)
    public String navigateToReceiveHandoverBillsForMe() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReceiveHandoverBillsForMe — see lower::lir's module docs");
    }

    public String navigateToMyHandovers() {
        fillMyHandovers();
        return "/cashier/handover_bills_from_me?faces-redirect=true";
    }

    public String navigateToHandoverStatusReport() {
        user = null;
        toUser = null;
        fromDate = null;
        toDate = null;
        return "/reports/cashier_reports/handover_status_report?faces-redirect=true";
    }

    public void fillHandoverStatusReport() {
        currentBills = new ArrayList<>();
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpqlBuilder = new StringBuilder(("select s from Bill s " + "where (s.retired=false or s.retired is null) ") + "and s.billTypeAtomic=:btype ");
        params.put("btype", BillTypeAtomic.FUND_SHIFT_HANDOVER_CREATE);
        Date fd = getFromDate();
        Date td = getToDate();
        if ((fd != null) && (td != null)) {
            jpqlBuilder.append("and s.createdAt between :fd and :td ");
            params.put("fd", fd);
            params.put("td", td);
        } else {
            if (fd != null) {
                jpqlBuilder.append("and s.createdAt >= :fd ");
                params.put("fd", fd);
            } else {
                if (td != null) {
                    jpqlBuilder.append("and s.createdAt <= :td ");
                    params.put("td", td);
                }
            }
        }
        if (user != null) {
            jpqlBuilder.append("and s.fromWebUser=:fromUser ");
            params.put("fromUser", user);
        }
        if (toUser != null) {
            jpqlBuilder.append("and s.toWebUser=:toUser ");
            params.put("toUser", toUser);
        }
        jpqlBuilder.append("order by s.createdAt desc ");
        currentBills = billFacade.findByJpql(jpqlBuilder.toString(), params, TemporalType.TIMESTAMP);
    }

    public String navigateToActiveShiftsReport() {
        fillAllActiveShifts();
        return "/reports/cashier_reports/active_shifts?faces-redirect=true";
    }

    public void fillAllActiveShifts() {
        bundle = new ReportTemplateRowBundle();
        String jpql = (((("Select new com.divudi.core.data.ReportTemplateRow(b) " + " from Bill b ") + " where b.retired=:ret ") + " and b.billTypeAtomic=:bta ") + " and b.referenceBill is null ") + " order by b.createdAt ";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("bta", BillTypeAtomic.FUND_SHIFT_START_BILL);
        List<ReportTemplateRow> rows = (List<ReportTemplateRow>) (billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP));
        bundle.setReportTemplateRows(rows);
    }

    public String formatDuration(Date startDate) {
        if (startDate == null) {
            return "";
        }
        long totalMinutes = (new Date().getTime() - startDate.getTime()) / (1000 * 60);
        long hours = totalMinutes / 60;
        long minutes = totalMinutes % 60;
        return hours + " h " + minutes + " m";
    }

    private void prepareToAddNewInitialFundBill() {
        currentBill = new Bill();
        currentBill.setBillType(BillType.ShiftStartFundBill);
        currentBill.setBillTypeAtomic(BillTypeAtomic.FUND_SHIFT_START_BILL);
        currentBill.setBillClassType(BillClassType.Bill);
        currentBill.setStaff(sessionController.getLoggedUser().getStaff());
        if (configOptionApplicationController.getBooleanValueByKey("Allow to Denomination for shift Starting Process", false)) {
            denominationTransactions = new ArrayList<>();
            denominationTransactions = denominationTransactionController.createDefaultDenominationTransaction();
        }
    }

    public void calculateTotalCashDenomination() {
        totalCashFund = 0.0;
        if (denominationTransactions == null || denominationTransactions.isEmpty()) {
            return;
        }
        for (DenominationTransaction dt : denominationTransactions) {
            if (dt == null || dt.getDenomination() == null || dt.getDenomination().getDenominationValue() == null) {
                continue;
            }
            if (dt.getDenominationQty() == null) {
                dt.setDenominationQty(0l);
                dt.setDenominationValue(null);
            } else {
                Double dv = dt.getDenomination().getDenominationValue() * dt.getDenominationQty();
                dt.setDenominationValue(dv);
                totalCashFund += dv;
            }
        }
    }

    public void calculateFundTransferDenominationTotal() {
        fundTransferDenominationTotal = 0.0;
        if (fundTransferDenominationTransactions == null || fundTransferDenominationTransactions.isEmpty()) {
            return;
        }
        for (DenominationTransaction d : fundTransferDenominationTransactions) {
            if (d == null || d.getDenomination() == null || d.getDenomination().getDenominationValue() == null) {
                continue;
            }
            if (d.getDenominationQty() == null) {
                d.setDenominationQty(0L);
                d.setDenominationValue(null);
            } else {
                double dv = d.getDenomination().getDenominationValue() * d.getDenominationQty();
                d.setDenominationValue(dv);
                fundTransferDenominationTotal += dv;
            }
        }
    }

    private boolean hasFundTransferDenominationEntries() {
        if (fundTransferDenominationTransactions == null) {
            return false;
        }
        for (DenominationTransaction d : fundTransferDenominationTransactions) {
            if (d.getDenominationQty() != null && d.getDenominationQty() > 0) {
                return true;
            }
        }
        return false;
    }

    private void prepareToAddNewFundTransferBill() {
        currentBill = new Bill();
        currentBill.setBillType(BillType.FundTransferBill);
        currentBill.setBillTypeAtomic(BillTypeAtomic.FUND_TRANSFER_BILL);
        currentBill.setBillClassType(BillClassType.Bill);
        fundTransferDenominationTransactions = denominationTransactionController.createDefaultDenominationTransaction();
        fundTransferDenominationTotal = 0.0;
    }

    public void ensureFundTransferBillInitialized() {
        if ((currentBill == null) || (currentBill.getBillType() != BillType.FundTransferBill)) {
            prepareToAddNewFundTransferBill();
            floatTransferStarted = false;
            currentBillPayments = new ArrayList<>();
        }
    }

    private void prepareToAddNewFundTransferRequestBill() {
        currentBill = new Bill();
        currentBill.setBillType(BillType.FundTransferRequestBill);
        currentBill.setBillTypeAtomic(BillTypeAtomic.FUND_TRANSFER_REQUEST);
        currentBill.setBillClassType(BillClassType.Bill);
        fundTransferDenominationTransactions = denominationTransactionController.createDefaultDenominationTransaction();
        fundTransferDenominationTotal = 0.0;
    }

    public void ensureFundTransferRequestBillInitialized() {
        if ((currentBill == null) || (currentBill.getBillType() != BillType.FundTransferRequestBill)) {
            prepareToAddNewFundTransferRequestBill();
            floatRequestStarted = false;
        }
    }

    public String navigateToFundTransferRequestBill() {
        resetClassVariables();
        prepareToAddNewFundTransferRequestBill();
        floatRequestStarted = false;
        return "/cashier/fund_transfer_request_bill?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:fillFundTransferRequestsForMe)
    public String navigateToFundTransferRequestsForMe() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToFundTransferRequestsForMe — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillMyFundTransferRequests)
    public String navigateToMyFundTransferRequests() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToMyFundTransferRequests — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToFundTransferBillFromRequest(Bill requestBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToFundTransferBillFromRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleFloatTransferRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleFloatTransferRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String cancelFloatTransferRequest(Bill requestBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelFloatTransferRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillFundTransferRequestsForMe() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillFundTransferRequestsForMe — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillMyFundTransferRequests() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillMyFundTransferRequests — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double getFulfilledAmountForRequest(Bill request) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFulfilledAmountForRequest — see lower::lir's module docs");
    }

    public double getRemainingAmountForRequest(Bill request) {
        if (request == null) {
            return 0.0;
        }
        return Math.max(0.0, request.getNetTotal() - getFulfilledAmountForRequest(request));
    }

    public boolean isFloatRequestAccepted(Bill request) {
        if (((request == null) || (request.getId() == null)) || (request.getForwardReferenceBill() == null)) {
            return false;
        }
        String jpql = ((("select count(r) from Bill r " + "where r.referenceBill = :issuedBill ") + "and r.billTypeAtomic = :btype ") + "and (r.cancelled = false or r.cancelled is null) ") + "and r.retired = false";
        Map<String, Object> params = new HashMap<>();
        params.put("issuedBill", request.getForwardReferenceBill());
        params.put("btype", BillTypeAtomic.FUND_TRANSFER_RECEIVED_BILL);
        Long count = billFacade.findLongByJpql(jpql, params, TemporalType.TIMESTAMP);
        return (count != null) && (count > 0);
    }

    public boolean isFloatRequestAcceptedCached(Bill request) {
        if (request == null || request.getId() == null) {
            return false;
        }
        Boolean cached = floatRequestAcceptedCache.get(request.getId());
        return cached != null ? cached : isFloatRequestAccepted(request);
    }

    private void prepareToAddNewFundDepositBill() {
        currentBill = new Bill();
        currentBill.setBillType(BillType.DepositFundBill);
        currentBill.setBillTypeAtomic(BillTypeAtomic.FUND_DEPOSIT_BILL);
        currentBill.setBillClassType(BillClassType.Bill);
        currentPayment = new Payment();
        currentPayment.setPaymentMethod(PaymentMethod.Cash);
    }

    // TODO(body: retention_unresolved_type_name)
    private void prepareToAddNewFundTransferReceiveBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareToAddNewFundTransferReceiveBill — see lower::lir's module docs");
    }

    public void resetClassVariables() {
        paymentsSelected = null;
        currentBill = null;
        currentPayment = null;
        removingPayment = null;
        currentBillPayments = null;
        fundTransferBillsToReceive = null;
        fundBillsForClosureBills = null;
        selectedBill = null;
        nonClosedShiftStartFundBill = null;
        paymentsFromShiftSratToNow = null;
        fundTransferAvailablePayments = null;
        department = null;
        selectedFundTransferRequest = null;
        depositCashBook = null;
        searchController.setBills(null);
    }

    public void resetClassVariablesForAcceptHandoverBill() {
        currentPayment = null;
        removingPayment = null;
        currentBillPayments = null;
        fundTransferBillsToReceive = null;
        fundBillsForClosureBills = null;
        nonClosedShiftStartFundBill = null;
        paymentsFromShiftSratToNow = null;
        fundTransferAvailablePayments = null;
        department = null;
    }

    public void resetClassVariablesWithoutSelectedBill() {
        currentBill = null;
        currentPayment = null;
        removingPayment = null;
        fundTransferBillsToReceive = null;
        fundBillsForClosureBills = null;
        nonClosedShiftStartFundBill = null;
        paymentsFromShiftSratToNow = null;
        fundTransferAvailablePayments = null;
        selectedFundTransferRequest = null;
    }

    public void resetForLogout() {
        resetClassVariables();
        bundle = null;
        selectedBundle = null;
        selectedPaymentMethod = null;
        nonClosedShiftStartFundBill = null;
        handoverValuesCreated = false;
    }

    public List<Payment> findPaymentsForBill(Bill b) {
        String jpql = ((("select p " + " from Payment p ") + " where p.retired=:ret ") + " and p.bill=:b") + " order by p.id";
        Map m = new HashMap();
        m.put("b", b);
        m.put("ret", false);
        return paymentFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public void addPaymentToInitialFundBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPaymentToInitialFundBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void addPaymentToFundTransferBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPaymentToFundTransferBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void loadAvailablePaymentsForFundTransfer() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadAvailablePaymentsForFundTransfer — see lower::lir's module docs");
    }

    public void addSelectedPaymentsToFundTransferBill() {
        if (fundTransferAvailablePayments == null || fundTransferAvailablePayments.isEmpty()) {
            JsfUtil.addErrorMessage("No payments available");
            return;
        }
        Set<Long> existingReferenceIds = new HashSet<>();
        for (Payment existing : getCurrentBillPayments()) {
            if (existing.getReferancePayment() != null && existing.getReferancePayment().getId() != null) {
                existingReferenceIds.add(existing.getReferancePayment().getId());
            }
        }
        boolean anySelected = false;
        for (Payment p : fundTransferAvailablePayments) {
            if (p.isSelectedForHandover()) {
                if (p.getId() != null && existingReferenceIds.contains(p.getId())) {
                    continue;
                }
                Payment transferPayment = new Payment();
                transferPayment.setPaymentMethod(p.getPaymentMethod());
                transferPayment.setPaidValue(Math.abs(p.getPaidValue()));
                transferPayment.setBank(p.getBank());
                transferPayment.setCreditCardRefNo(p.getCreditCardRefNo());
                transferPayment.setChequeRefNo(p.getChequeRefNo());
                transferPayment.setChequeDate(p.getChequeDate());
                transferPayment.setReferenceNo(p.getReferenceNo());
                transferPayment.setComments(p.getComments());
                transferPayment.setRealizedAt(p.getRealizedAt());
                transferPayment.setReferancePayment(p);
                getCurrentBillPayments().add(transferPayment);
                anySelected = true;
            }
        }
        if (!anySelected) {
            JsfUtil.addErrorMessage("Select at least one payment to add");
            return;
        }
        calculateFundTransferBillTotal();
        currentPayment = null;
        fundTransferAvailablePayments = null;
    }

    // TODO(body: retention_unresolved_type_name)
    public boolean isFundTransferHasNonCashPayments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isFundTransferHasNonCashPayments — see lower::lir's module docs");
    }

    public boolean getFundTransferHasNonCashPayments() {
        return isFundTransferHasNonCashPayments();
    }

    public List<Payment> getFundTransferAvailablePayments() {
        return fundTransferAvailablePayments;
    }

    public void setFundTransferAvailablePayments(List<Payment> fundTransferAvailablePayments) {
        this.fundTransferAvailablePayments = fundTransferAvailablePayments;
    }

    public List<Payment> getDepositableNonCashPayments() {
        return depositableNonCashPayments;
    }

    public void setDepositableNonCashPayments(List<Payment> depositableNonCashPayments) {
        this.depositableNonCashPayments = depositableNonCashPayments;
    }

    public CashBook getDepositCashBook() {
        return depositCashBook;
    }

    public void setDepositCashBook(CashBook depositCashBook) {
        this.depositCashBook = depositCashBook;
    }

    public CashBook getWithdrawalCashBook() {
        return withdrawalCashBook;
    }

    public void setWithdrawalCashBook(CashBook withdrawalCashBook) {
        this.withdrawalCashBook = withdrawalCashBook;
    }

    // TODO(body: retention_unresolved_type_name)
    public void addPaymentToShiftEndFundBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPaymentToShiftEndFundBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void addPaymentToWithdrawalFundBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPaymentToWithdrawalFundBill — see lower::lir's module docs");
    }

    public void removePayment() {
        getCurrentBillPayments().remove(removingPayment);
        calculateInitialFundBillTotal();
        currentPayment = null;
    }

    private void calculateInitialFundBillTotal() {
        double total = 0.0;
        for (Payment p : getCurrentBillPayments()) {
            total += p.getPaidValue();
        }
        currentBill.setTotal(total);
        currentBill.setNetTotal(total);
    }

    private void calculateFundTransferBillTotal() {
        double total = 0.0;
        for (Payment p : getCurrentBillPayments()) {
            total += p.getPaidValue();
        }
        currentBill.setTotal(total);
        currentBill.setNetTotal(total);
    }

    private void calculateShiftEndFundBillTotal() {
        double total = 0.0;
        for (Payment p : getCurrentBillPayments()) {
            total += p.getPaidValue();
        }
        currentBill.setTotal(total);
        currentBill.setNetTotal(total);
    }

    private void calculateWithdrawalFundBillTotal() {
        double total = 0.0;
        for (Payment p : getCurrentBillPayments()) {
            total += p.getPaidValue();
        }
        currentBill.setTotal(total);
        currentBill.setNetTotal(total);
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleInitialFundBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleInitialFundBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleIncomeBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleIncomeBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleExpensesBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleExpensesBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleFundTransferBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleFundTransferBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleWithdrawalFundBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleWithdrawalFundBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillPaymentsFromShiftStartToNow)
    public void refreshCashNetTotalForMenu() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for refreshCashNetTotalForMenu — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:fillPaymentsFromShiftStartToNow)
    public String navigateToCreateShiftEndSummaryBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCreateShiftEndSummaryBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToCreateShiftEndSummaryBillForHandover() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCreateShiftEndSummaryBillForHandover — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:fillPaymentsFromViewHandoverAcceptBillOld)
    public String navigateToHandoverCreateBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToHandoverCreateBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToHandoverCreateBillForCurrentShift() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToHandoverCreateBillForCurrentShift — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToRecordShiftEndCash() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToRecordShiftEndCash — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:addStartShiftFirstMessageForRedirect)
    public String navigateToHandoverCreateBillForSelectedPeriod() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToHandoverCreateBillForSelectedPeriod — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:fetchPaymentsFromShiftStartToEndByDateAndDepartment)
    public void processToHandoverCreateBillForSelectedPeriod() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processToHandoverCreateBillForSelectedPeriod — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToHandoverCreateBillForSelectedShift(Bill startBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToHandoverCreateBillForSelectedShift — see lower::lir's module docs");
    }

    public String navigateToMyShifts() {
        bundle = new ReportTemplateRowBundle();
        fillMyUncompletedShifts(10);
        return "/cashier/my_shifts?faces-redirect=true";
    }

    public void fillMyShifts() {
        fillShifts(null, null, fromDate, toDate, sessionController.getLoggedUser());
    }

    public void fillShifts(Integer count, Boolean completed, Date fromDate, Date toDate, WebUser paramUser, BillTypeAtomic billTypeAtomic) {
        bundle = new ReportTemplateRowBundle();
        String jpql = (("Select new com.divudi.core.data.ReportTemplateRow(b) " + " from Bill b ") + " where b.retired=:ret ") + " and b.billTypeAtomic=:bta ";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("bta", billTypeAtomic);
        if (completed != null) {
            jpql += " and b.referenceBill.completed=:completed ";
            params.put("completed", completed);
        }
        if (paramUser != null) {
            jpql += " and b.creater=:user ";
            params.put("user", paramUser);
        }
        if ((fromDate != null) && (toDate != null)) {
            jpql += " and b.createdAt between :fd and :td ";
            params.put("fd", fromDate);
            params.put("td", toDate);
        }
        jpql += " order by b.id ";
        List<ReportTemplateRow> rows;
        if (count != null) {
            rows = (List<ReportTemplateRow>) (billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, count));
        } else {
            rows = (List<ReportTemplateRow>) (billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP));
        }
        bundle.setReportTemplateRows(rows);
    }

    public void fillShifts(Integer count, Boolean completed, Date fromDate, Date toDate, WebUser paramUser) {
        fillShifts(count, completed, fromDate, toDate, paramUser, BillTypeAtomic.FUND_SHIFT_START_BILL);
    }

    public void fillMyShifts(Integer count) {
        fillShifts(count, null, null, null, sessionController.getLoggedUser());
    }

    public void fillMyUncompletedShifts(Integer count) {
        fillShifts(count, false, null, null, sessionController.getLoggedUser());
    }

    public void fillMyCompletedShifts() {
        fillShifts(null, true, fromDate, toDate, sessionController.getLoggedUser());
    }

    public void fillMyUncompletedShifts() {
        fillShifts(null, false, fromDate, toDate, sessionController.getLoggedUser());
    }

    public void fillUserShifts() {
        fillShifts(null, null, null, null, user);
    }

    public void fillShiftEndCash() {
        fillShifts(null, null, null, null, user, BillTypeAtomic.FUND_SHIFT_END_CASH_RECORD);
    }

    public void fillUserCompletedShifts() {
        fillShifts(null, true, fromDate, toDate, user);
    }

    public void fillUserUncompletedShifts() {
        fillShifts(null, false, fromDate, toDate, user);
    }

    public String navigateToDayEndSummary() {
        return "/analytics/day_end_summery?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:createPaymentSummery)
    public void processDayEndSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processDayEndSummary — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void createPaymentSummery() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPaymentSummery — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillPaymentsFromShiftStartToNow)
    public String navigateToViewShiftSratToNow(Bill startBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToViewShiftSratToNow — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillPaymentsFromShiftStartToEnd)
    public String navigateToViewShiftSrartToEnd(Bill startBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToViewShiftSrartToEnd — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:fillBillsFromShiftStartToNow)
    @Deprecated
    public String navigateToCreateShiftEndSummaryBillByBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCreateShiftEndSummaryBillByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentsFromShiftStartToNow() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentsFromShiftStartToNow — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentsFromViewHandoverAcceptBillOld() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentsFromViewHandoverAcceptBillOld — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentsFromShiftStartToNowNotYetStartedToEntereToCashbook() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentsFromShiftStartToNowNotYetStartedToEntereToCashbook — see lower::lir's module docs");
    }

    public List<Payment> fillPaymentsFromViewHandoverAcceptBill() {
        List<Payment> paymts = new ArrayList<>();
        Map<String, Object> m = new HashMap<>();
        String jpql = (("SELECT p " + "FROM Payment p ") + "WHERE p.retired = :ret ") + "AND p.handoverCreatedBill = :hcb ";
        m.put("hcb", selectedBill);
        jpql += "ORDER BY p.id DESC";
        m.put("ret", false);
        paymts = paymentFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
        return paymts;
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentsFromShiftStartToNowNotYetStartedToEntereToCashbookFilteredByDateAndDepartment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentsFromShiftStartToNowNotYetStartedToEntereToCashbookFilteredByDateAndDepartment — see lower::lir's module docs");
    }

    public String navigateToViewIndividualShiftForHandover(ReportTemplateRowBundle childBundle) {
        selectedBundle = childBundle;
        if (selectedBundle.isFloatRow()
                && selectedBundle.getReportTemplateRows().isEmpty()
                && bundle != null
                && !bundle.getReportTemplateRows().isEmpty()) {
            selectedBundle.getReportTemplateRows().addAll(bundle.getReportTemplateRows());
        }
        return "/cashier/handover_accept_row_detail?faces-redirect=true";
    }

    public String navigateToAddExcessForShiftForHandover() {
        return null;
    }

    public Double shortageBillTotal(ReportTemplateRowBundle paramBundle, PaymentMethod pm) {
        String jpql = (((((((("Select sum(p.paidValue) " + " from Payment p ") + " where p.retired=:ret ") + " and p.bill.retired=:br") + " and p.bill.cancelled=:can") + " and p.bill.webUser=:u") + " and p.paymentDate=:pd ") + " and p.department=:dep ") + " and p.paymentMethod=:pm ") + " and p.bill.billTypeAtomic=:bta";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("br", false);
        m.put("can", false);
        m.put("u", paramBundle.getUser());
        m.put("pd", paramBundle.getDate());
        m.put("dep", paramBundle.getDepartment());
        m.put("pm", pm);
        m.put("bta", BillTypeAtomic.FUND_SHIFT_SHORTAGE_BILL);
        Double dbl = billFacade.findDoubleByJpql(jpql, m, TemporalType.DATE);
        return dbl;
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToMarkShortagesForShiftForHandover() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToMarkShortagesForShiftForHandover — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Payment> fetchPaymentsFromShiftStartToEndByDateAndDepartment(Bill startBill, Bill endBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchPaymentsFromShiftStartToEndByDateAndDepartment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Payment> fetchPaymentsFromShiftStartToEndByDateAndDepartment(Long startBillId, Long endBillId, WebUser wu) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchPaymentsFromShiftStartToEndByDateAndDepartment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Payment> fetchPaymentsFromShiftStartToEndByDateAndDepartment(Date fromDate, Date toDate, WebUser wu) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchPaymentsFromShiftStartToEndByDateAndDepartment — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Payment> fetchShiftFloatsFromShiftStartToEnd(Bill startBill, Bill endBill, WebUser wu) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchShiftFloatsFromShiftStartToEnd — see lower::lir's module docs");
    }

    public List<Payment> fetchFundTransferPaymentsForShift(Bill startBill, Bill endBill, WebUser wu) {
        if (((startBill == null) || (startBill.getId() == null)) || (startBill.getCreater() == null)) {
            return null;
        }
        WebUser paymentUser = startBill.getCreater();
        Map<String, Object> m = new HashMap<>();
        StringBuilder jpql = new StringBuilder("SELECT p FROM Payment p JOIN p.bill b ").append("WHERE p.retired=:pr AND b.retired=:br ").append("AND p.cancelled=:can ").append("AND p.handingOverStarted=:hos ").append("AND b.createdAt >= :startTime ").append("AND ((b.billTypeAtomic=:ftBill AND p.creater=:cu) ").append("  OR (b.billTypeAtomic=:ftRecv AND p.floatRecipient=:cu)) ");
        m.put("pr", false);
        m.put("br", false);
        m.put("ftBill", BillTypeAtomic.FUND_TRANSFER_BILL);
        m.put("ftRecv", BillTypeAtomic.FUND_TRANSFER_RECEIVED_BILL);
        m.put("cu", paymentUser);
        m.put("can", false);
        m.put("hos", false);
        m.put("startTime", startBill.getCreatedAt());
        if ((endBill != null) && (endBill.getCreatedAt() != null)) {
            jpql.append("AND b.createdAt <= :endTime ");
            m.put("endTime", endBill.getCreatedAt());
        }
        jpql.append("ORDER BY b.createdAt");
        return paymentFacade.findByJpql(jpql.toString(), m, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Payment> fetchBankPayments(Bill startBill, Bill endBill, WebUser wu) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchBankPayments — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Payment> fetchShiftFloatsFromShiftStartToEnd(Date fromDate, Date toDate, WebUser wu) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchShiftFloatsFromShiftStartToEnd — see lower::lir's module docs");
    }

    public List<Payment> fetchAllPaymentInMyHold(Bill shiftStartBill, WebUser wu) {
        WebUser paymentUser = wu;
        StringBuilder jpqlBuilder = new StringBuilder("SELECT p ")
                .append("FROM Payment p ")
                .append("JOIN p.bill b ")
                .append("WHERE p.retired=:pret ")
                .append("AND p.currentHolder=:cr ")
                .append("AND p.retired=:bret ")
                .append("AND p.cancelled=:can ")
                .append("AND p.handingOverStarted=:hs ")
                .append("ORDER BY p.createdAt, b.department, p.creater");
        Map<String, Object> params = new HashMap<>();
        params.put("cr", paymentUser);
        params.put("pret", false);
        params.put("bret", false);
        params.put("can", false);
        params.put("hs", false);
        String jpql = jpqlBuilder.toString();
        List<Payment> initialOtherPayments = paymentFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
        List<Payment> finalOtherPayments = new ArrayList<>();
        if (initialOtherPayments != null) {
            for (Payment p : initialOtherPayments) {
                if (p.getBill() == null) {
                    continue;
                }
                // FUND_TRANSFER_RECEIVED_BILL payments are included regardless of when they
                // arrived — they stay outstanding until deposited or handed over.
                // The DB query already ensures handingOverStarted=false and cancelled=false,
                // so no extra date/id boundary is needed here.
                finalOtherPayments.add(p);
            }
        }
        return finalOtherPayments;
    }

    public List<Payment> fetchAllPaymentInMyHold(Date paramFromDate, Date paramToDate, WebUser wu) {
        WebUser paymentUser = wu;
        StringBuilder jpqlBuilder = new StringBuilder("SELECT p ")
                .append("FROM Payment p ")
                .append("JOIN p.bill b ")
                .append("WHERE p.retired=:pret ")
                .append("AND p.currentHolder=:cr ")
                .append("AND p.retired=:bret ")
                .append("AND p.cancelled=:can ")
                .append("AND p.handingOverStarted=:hs ")
                .append("ORDER BY p.createdAt, b.department, p.creater");
        Map<String, Object> params = new HashMap<>();
        params.put("cr", paymentUser);
        params.put("pret", false);
        params.put("bret", false);
        params.put("can", false);
        params.put("hs", false);
        String jpql = jpqlBuilder.toString();
        List<Payment> initialOtherPayments = paymentFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
        List<Payment> finalOtherPayments = new ArrayList<>();
        if (initialOtherPayments != null) {
            for (Payment p : initialOtherPayments) {
                if (p.getBill() == null) {
                    continue;
                }
                // FUND_TRANSFER_RECEIVED_BILL payments are included regardless of date —
                // they remain outstanding until deposited or handed over.
                finalOtherPayments.add(p);
            }
        }
        return finalOtherPayments;
    }

    // TODO(body: retention_unresolved_type_name)
    public ReportTemplateRowBundle generatePaymentBundleForHandovers(Bill startBill, Bill endBill, List<Payment> shiftPayments, PaymentSelectionMode selectionMode) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePaymentBundleForHandovers — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public ReportTemplateRowBundle generatePaymentsFromShiftStartToEndToEnterToCashbookFilteredByDateAndDepartment(Bill startBill, Bill endBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePaymentsFromShiftStartToEndToEnterToCashbookFilteredByDateAndDepartment — see lower::lir's module docs");
    }

    public void fillPaymentsForDateRange() {
        paymentsFromShiftSratToNow = new ArrayList<>();
        String jpql = ((("SELECT p " + "FROM Payment p ") + "WHERE p.bill.retired <> :ret ") + "AND p.bill.createdAt between :fd and :td ") + "ORDER BY p.id DESC";
        Map<String, Object> m = new HashMap<>();
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("ret", true);
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentsFromShiftStartToNow(Bill startBill, WebUser user) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentsFromShiftStartToNow — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPayments(Date fromDateParam, Date toDateParam, WebUser user) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPayments — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentsFromShiftStartToEnd(Bill startBill, Bill endBill, WebUser user) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentsFromShiftStartToEnd — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillBillsFromShiftStartToNow() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillBillsFromShiftStartToNow — see lower::lir's module docs");
    }

    public void calculateBillValuesFromBillTypes(Bill p) {
        if (p == null) {
            return;
        }
        if (p.getBillType() == null) {
            return;
        }
        if (p.getBillTypeAtomic() == null) {
            return;
        }
        paymentMethodValues.addValue(p);
    }

    public void calculateTotalFundsFromShiftStartToNow() {
        additions = ((((financialReportByPayments.getBankWithdrawals() + financialReportByPayments.getCashTotal()) + financialReportByPayments.getNetCreditCardTotal()) + financialReportByPayments.getCollectedVoucher()) + financialReportByPayments.getNetOtherNonCreditTotal()) + financialReportByPayments.getFloatReceived();
        Deductions = financialReportByPayments.getFloatHandover() + financialReportByPayments.getBankDeposits();
        totalFunds = additions - Deductions;
        shiftEndTotalValue = totalFunds;
    }

    public void resetTotalFundsValues() {
        totalOpdBillValue = 0.0;
        totalPharmecyBillValue = 0.0;
        totalChannelBillValue = 0.0;
        totalCcBillValue = 0.0;
        totalProfessionalPaymentBillValue = 0.0;
        totalOpdBillCanceledValue = 0.0;
        totalPharmecyBillCanceledValue = 0.0;
        totalChannelBillCancelledValue = 0.0;
        totalCcBillCanceledValue = 0.0;
        totalProfessionalPaymentBillCancelledValue = 0.0;
        totalOpdBillRefundValue = 0.0;
        totalPharmacyBillRefundValue = 0.0;
        totalChannelBillRefundValue = 0.0;
        totalCcBillRefundValue = 0.0;
        totalBillRefundValue = 0.0;
        totalBillCancelledValue = 0.0;
        totalBilledBillValue = 0.0;
        totalShiftStartValue = 0.0;
        totalBalanceTransfer = 0.0;
        totalTransferRecive = 0.0;
        totalFunds = 0.0;
        shiftEndTotalValue = 0.0;
        shiftEndRefundBillValue = 0.0;
        shiftEndCanceledBillValue = 0.0;
        totalWithdrawals = 0.0;
        totalDeposits = 0.0;
        Deductions = 0.0;
        additions = 0.0;
        fundTransferBillsToReceiveCount = 0;
    }

    public void findNonClosedShiftStartFundBillIsAvailable() {
        nonClosedShiftStartFundBill = null;
        String jpql = (((("select b " + " from Bill b ") + " where b.staff=:staff ") + " and b.retired=:ret ") + " and b.billType=:ofb ") + " and b.referenceBill is null";
        Map m = new HashMap();
        m.put("staff", sessionController.getLoggedUser().getStaff());
        m.put("ret", false);
        m.put("ofb", BillType.ShiftStartFundBill);
        nonClosedShiftStartFundBill = billFacade.findFirstByJpql(jpql, m);
    }

    public Bill fetchNonClosedShiftStartFundBill() {
        nonClosedShiftStartFundBill = null;
        String jpql = (((("select b " + " from Bill b ") + " where b.staff=:staff ") + " and b.retired=:ret ") + " and b.billType=:ofb ") + " and b.referenceBill is null";
        Map m = new HashMap();
        m.put("staff", sessionController.getLoggedUser().getStaff());
        m.put("ret", false);
        m.put("ofb", BillType.ShiftStartFundBill);
        return billFacade.findFirstByJpql(jpql, m);
    }

    public Bill findNonClosedShiftStartFundBill(WebUser user) {
        String jpql = (((("select b " + " from Bill b ") + " where b.creater=:user ") + " and b.retired=:ret ") + " and b.billType=:ofb ") + " and b.referenceBill is null";
        Map m = new HashMap();
        m.put("user", user);
        m.put("ret", false);
        m.put("ofb", BillType.ShiftStartFundBill);
        nonClosedShiftStartFundBill = billFacade.findFirstByJpql(jpql, m);
        return nonClosedShiftStartFundBill;
    }

    public void listBillsFromInitialFundBillUpToNow() {
        List<Bill> shiftStartFundBill;
        String jpql = (((("select b " + " from Bill b ") + " where b.staff=:staff ") + " and b.retired=:ret ") + " and b.billType=:ofb ") + " and b.referenceBill is null";
        Map m = new HashMap();
        m.put("staff", sessionController.getLoggedUser().getStaff());
        m.put("ret", false);
        m.put("ofb", BillType.ShiftStartFundBill);
        shiftStartFundBill = billFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleShiftEnd() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleShiftEnd — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleShiftEndFundBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleShiftEndFundBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleHandoverStartBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleHandoverStartBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void createHandoverProofMissingBillIfNeeded(Bill handoverCreateBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createHandoverProofMissingBillIfNeeded — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToSettleHandoverProofMissingBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToSettleHandoverProofMissingBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleHandoverProofMissingBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleHandoverProofMissingBill — see lower::lir's module docs");
    }

    public String navigateToViewShiftEndCashInHandBill(Bill cashInHandBillToView) {
        if (cashInHandBillToView == null) {
            JsfUtil.addErrorMessage("No Bill");
            return null;
        }
        if (cashInHandBillToView.getBillTypeAtomic() == null) {
            JsfUtil.addErrorMessage("No Bill Type");
            return null;
        }
        if (cashInHandBillToView.getBillTypeAtomic() != BillTypeAtomic.FUND_SHIFT_END_CASH_RECORD) {
            JsfUtil.addErrorMessage("Wrong Bill Type");
            return null;
        }
        bundle = new ReportTemplateRowBundle();
        bundle.setHandoverBill(cashInHandBillToView);
        bundle.setFromUser(cashInHandBillToView.getCreater());
        bundle.setToUser(cashInHandBillToView.getCreater());
        bundle.setUser(cashInHandBillToView.getCreater());
        bundle.setStartBill(cashInHandBillToView.getReferenceBill());
        List<DenominationTransaction> denominationTransactionsInCashHandover = billService.fetchDenominationTransactionFromBill(cashInHandBillToView);
        bundle.setDenominationTransactions(denominationTransactionsInCashHandover);
        return "shift_end_cash_in_hand_print?faces-redirect=true";
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleRecordingShiftEndCashInHand() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleRecordingShiftEndCashInHand — see lower::lir's module docs");
    }

    public void fillFundTransferBillsForMeToReceive() {
        fundTransferBillsToReceive = fillFundTransferBillsToReceive(null, null, sessionController.getLoggedUser(), null);
        if (fundTransferBillsToReceive != null) {
            fundTransferBillsToReceiveCount = fundTransferBillsToReceive.size();
        } else {
            fundTransferBillsToReceiveCount = 0;
        }
    }

    public List<Bill> fillFundTransferBillsToReceive(WebUser fromUser, Staff fromStaff, WebUser toUser, Staff toStaff) {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder(((("select s from Bill s " + "where s.retired=:ret ") + "and (s.cancelled = false or s.cancelled is null) ") + "and s.billTypeAtomic=:btype ") + "and s.referenceBill is null ");
        params.put("ret", false);
        params.put("btype", BillTypeAtomic.FUND_TRANSFER_BILL);
        if (fromStaff != null) {
            jpql.append("and s.fromStaff=:fStaff ");
            params.put("fStaff", fromStaff);
        }
        if (fromUser != null) {
            jpql.append("and s.fromWebUser=:fUser ");
            params.put("fUser", fromUser);
        }
        if (toStaff != null) {
            jpql.append("and s.toStaff=:tStaff ");
            params.put("tStaff", toStaff);
        }
        if (toUser != null) {
            jpql.append("and s.toWebUser=:tUser ");
            params.put("tUser", toUser);
        }
        jpql.append("order by s.createdAt");
        return billFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    public void fillMyFundTransferBillsOut() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder(((("select s from Bill s " + "where s.retired=:ret ") + "and s.billTypeAtomic=:btype ") + "and s.fromWebUser=:fromUser ") + "and s.createdAt between :fd and :td ");
        params.put("ret", false);
        params.put("btype", BillTypeAtomic.FUND_TRANSFER_BILL);
        params.put("fromUser", sessionController.getLoggedUser());
        params.put("fd", getMyFloatOutsFromDate());
        params.put("td", getMyFloatOutsToDate());
        jpql.append("order by s.createdAt desc");
        myFundTransferBillsOut = billFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    public String navigateToMyFundTransferBillsOut() {
        myFloatOutsFromDate = CommonFunctions.getStartOfDay(CommonFunctions.getAddedDate(new Date(), -30));
        myFloatOutsToDate = CommonFunctions.getEndOfDay(new Date());
        fillMyFundTransferBillsOut();
        return "/cashier/fund_transfer_bills_my_float_outs?faces-redirect=true";
    }

    public void fillMyFundTransferBillsIn() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder(((("select s from Bill s " + "where s.retired=:ret ") + "and s.billTypeAtomic=:btype ") + "and s.toWebUser=:toUser ") + "and s.createdAt between :fd and :td ");
        params.put("ret", false);
        params.put("btype", BillTypeAtomic.FUND_TRANSFER_BILL);
        params.put("toUser", sessionController.getLoggedUser());
        params.put("fd", getMyFloatInsFromDate());
        params.put("td", getMyFloatInsToDate());
        jpql.append("order by s.createdAt desc");
        myFundTransferBillsIn = billFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    public String navigateToMyFundTransferBillsIn() {
        myFloatInsFromDate = CommonFunctions.getStartOfDay(CommonFunctions.getAddedDate(new Date(), -30));
        myFloatInsToDate = CommonFunctions.getEndOfDay(new Date());
        fillMyFundTransferBillsIn();
        return "/cashier/fund_transfer_bills_my_float_ins?faces-redirect=true";
    }

    public String navigateToFundTransferReport() {
        fromDate = CommonFunctions.getStartOfDay(CommonFunctions.getAddedDate(new Date(), -30));
        toDate = CommonFunctions.getEndOfDay(new Date());
        user = null;
        fillFundTransferReport();
        return "/reports/cashier_reports/float_transfer_report?faces-redirect=true";
    }

    public String navigateToMyFundTransferReport() {
        fromDate = CommonFunctions.getStartOfDay(CommonFunctions.getAddedDate(new Date(), -30));
        toDate = CommonFunctions.getEndOfDay(new Date());
        fillMyFundTransferReport();
        return "/cashier/my_float_transfer_report?faces-redirect=true";
    }

    public void fillMyFundTransferReport() {
        Map<String, Object> params = new HashMap<>();
        WebUser loggedUser = sessionController.getLoggedUser();
        params.put("ret", false);
        params.put("btype", BillTypeAtomic.FUND_TRANSFER_BILL);
        params.put("loggedUser", loggedUser);
        params.put("fd", fromDate);
        params.put("td", toDate);
        String outJpql = (((("select s from Bill s " + "where s.retired=:ret ") + "and s.billTypeAtomic=:btype ") + "and s.fromWebUser=:loggedUser ") + "and s.createdAt between :fd and :td ") + "order by s.createdAt desc";
        myFundTransferBillsOut = billFacade.findByJpql(outJpql, params, TemporalType.TIMESTAMP);
        String inJpql = (((("select s from Bill s " + "where s.retired=:ret ") + "and s.billTypeAtomic=:btype ") + "and s.toWebUser=:loggedUser ") + "and s.createdAt between :fd and :td ") + "order by s.createdAt desc";
        myFundTransferBillsIn = billFacade.findByJpql(inJpql, params, TemporalType.TIMESTAMP);
        params.put("btype", BillTypeAtomic.FUND_TRANSFER_REQUEST);
        String reqJpql = (((("select s from Bill s " + "where s.retired=:ret ") + "and s.billTypeAtomic=:btype ") + "and s.fromWebUser=:loggedUser ") + "and s.createdAt between :fd and :td ") + "order by s.createdAt desc";
        myFundTransferRequestsOut = billFacade.findByJpql(reqJpql, params, TemporalType.TIMESTAMP);
    }

    public void fillFundTransferReport() {
        fillFundTransferReportBills();
        fillFundTransferRequestReportBills();
    }

    public void fillFundTransferReportBills() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder((("select s from Bill s " + "where s.retired=:ret ") + "and s.billTypeAtomic=:btype ") + "and s.createdAt between :fd and :td ");
        params.put("ret", false);
        params.put("btype", BillTypeAtomic.FUND_TRANSFER_BILL);
        params.put("fd", fromDate);
        params.put("td", toDate);
        if (user != null) {
            jpql.append("and s.fromWebUser=:fromUser ");
            params.put("fromUser", user);
        }
        jpql.append("order by s.createdAt desc");
        fundTransferReportBills = billFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    public void fillFundTransferRequestReportBills() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder((("select s from Bill s " + "where s.retired=:ret ") + "and s.billTypeAtomic=:btype ") + "and s.createdAt between :fd and :td ");
        params.put("ret", false);
        params.put("btype", BillTypeAtomic.FUND_TRANSFER_REQUEST);
        params.put("fd", fromDate);
        params.put("td", toDate);
        if (user != null) {
            jpql.append("and s.fromWebUser=:fromUser ");
            params.put("fromUser", user);
        }
        jpql.append("order by s.createdAt desc");
        fundTransferRequestReportBills = billFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToFundTransferBillCancel(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToFundTransferBillCancel — see lower::lir's module docs");
    }

    public String navigateToViewFundTransferBill(Bill bill) {
        if (bill == null) {
            JsfUtil.addErrorMessage("No bill selected");
            return "";
        }
        currentBill = bill;
        if ((currentBill.getPayments() == null) || currentBill.getPayments().isEmpty()) {
            currentBill.setPayments(findPaymentsForBill(currentBill));
        }
        currentBillPayments = currentBill.getPayments();
        return "/cashier/fund_transfer_bill_print?faces-redirect=true";
    }

    // TODO(body: retention_unresolved_type_name)
    public String cancelFundTransferBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelFundTransferBill — see lower::lir's module docs");
    }

    public String navigateBackToMyFloatOuts() {
        fillMyFundTransferBillsOut();
        return "/cashier/fund_transfer_bills_my_float_outs?faces-redirect=true";
    }

    public String navigateBackToMyFloatIns() {
        fillFundTransferBillsForMeToReceive();
        return "/cashier/fund_transfer_bills_for_me_to_receive?faces-redirect=true";
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToFundTransferBillDecline(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToFundTransferBillDecline — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String declineFundTransferBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for declineFundTransferBill — see lower::lir's module docs");
    }

    public boolean hasAtLeastOneFundTransferBillToReceive(WebUser fromUser, Staff fromStaff, WebUser toUser, Staff toStaff) {
        return hasAtLeastOneToReceived(BillTypeAtomic.FUND_TRANSFER_BILL, fromUser, fromStaff, toUser, toStaff);
    }

    private boolean isFundTransferPayment(Payment payment) {
        if ((payment == null) || (payment.getBill() == null)) {
            return false;
        }
        BillTypeAtomic bta = payment.getBill().getBillTypeAtomic();
        return ((((bta == BillTypeAtomic.FUND_TRANSFER_BILL) || (bta == BillTypeAtomic.FUND_TRANSFER_RECEIVED_BILL)) || (bta == BillTypeAtomic.FUND_TRANSFER_BILL_CANCELLED)) || (bta == BillTypeAtomic.FUND_TRANSFER_BILL_DECLINED)) || (bta == BillTypeAtomic.FUND_TRANSFER_RECEIVED_BILL_CANCELLED);
    }

    private boolean isNetFloatFromHandoverAccept(Payment payment) {
        if ((payment == null) || (payment.getBill() == null)) {
            return false;
        }
        Bill bill = payment.getBill();
        return ((bill.getBillTypeAtomic() == BillTypeAtomic.FUND_TRANSFER_RECEIVED_BILL) && (bill.getReferenceBill() != null)) && (bill.getReferenceBill().getBillTypeAtomic() == BillTypeAtomic.FUND_SHIFT_HANDOVER_ACCEPT);
    }

    public boolean hasAtLeastOneHandoverBillToReceive(WebUser fromUser, Staff fromStaff, WebUser toUser, Staff toStaff) {
        return hasAtLeastOneToReceived(BillTypeAtomic.FUND_SHIFT_HANDOVER_CREATE, fromUser, fromStaff, toUser, toStaff);
    }

    // TODO(body: retained_name_unbound)
    public boolean hasAtLeastOneToReceived(BillTypeAtomic billTypeAtomic, WebUser fromUser, Staff fromStaff, WebUser toUser, Staff toStaff) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for hasAtLeastOneToReceived — see lower::lir's module docs");
    }

    public boolean hasAtLeastOneCompletedHandoverForShift(WebUser fromUser, Bill startBill) {
        if ((fromUser == null) || (startBill == null)) {
            return false;
        }
        Map<String, Object> params = new HashMap<>();
        String jpql = ((((("select s from Bill s " + "where s.retired = :ret ") + "and s.billTypeAtomic = :btype ") + "and s.fromWebUser = :fUser ") + "and s.referenceBill = :startBill ") + "and s.completed = true ") + "and (s.cancelled = false or s.cancelled is null) ";
        params.put("ret", false);
        params.put("btype", BillTypeAtomic.FUND_SHIFT_HANDOVER_CREATE);
        params.put("fUser", fromUser);
        params.put("startBill", startBill);
        Bill firstMatch = billFacade.findFirstByJpql(jpql, params, TemporalType.TIMESTAMP);
        return firstMatch != null;
    }

    public double getTotalCompletedHandoverAmountForShift(WebUser fromUser, Bill startBill) {
        if ((fromUser == null) || (startBill == null)) {
            return 0.0;
        }
        Map<String, Object> params = new HashMap<>();
        String jpql = ((((("select sum(s.total) from Bill s " + "where s.retired = :ret ") + "and s.billTypeAtomic = :btype ") + "and s.fromWebUser = :fUser ") + "and s.referenceBill = :startBill ") + "and s.completed = true ") + "and (s.cancelled = false or s.cancelled is null) ";
        params.put("ret", false);
        params.put("btype", BillTypeAtomic.FUND_SHIFT_HANDOVER_CREATE);
        params.put("fUser", fromUser);
        params.put("startBill", startBill);
        return billFacade.findDoubleByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    private boolean blockedByPendingNonCashSettlement(String actionText) {
        Request pending = paymentSettlementService.findPendingRequestOf(sessionController.getLoggedUser());
        if (pending == null) {
            return false;
        }
        JsfUtil.addErrorMessage(((("You have a non-cash settlement awaiting approval (request " + pending.getRequestNo()) + "). It must be approved or rejected before you can ") + actionText) + ".");
        return true;
    }

    public boolean isHandoverRequiredButNotComplete() {
        boolean requireHandoverBeforeShiftEnd = configOptionApplicationController
                .getBooleanValueByKey("Require Handover Before Shift End", false);
        if (!requireHandoverBeforeShiftEnd) {
            return false;
        }
        // 'Allow Shift End Without Handover Acceptance' overrides this check too, so the
        // 'End the Current Shift' button is not left disabled when the hospital has opted
        // out of strict handover enforcement (#22931).
        boolean allowShiftEndWithoutHandoverAcceptance = configOptionApplicationController
                .getBooleanValueByKey("Allow Shift End Without Handover Acceptance", false);
        if (allowShiftEndWithoutHandoverAcceptance) {
            return false;
        }
        if (nonClosedShiftStartFundBill == null) {
            return false;
        }
        if (bundle == null || bundle.getBundles() == null || bundle.getBundles().isEmpty()) {
            return false;
        }
        double totalCollections = bundle.getTotal();
        if (totalCollections <= 0.0) {
            return false;
        }
        double totalHandedOver = getTotalCompletedHandoverAmountForShift(
                sessionController.getLoggedUser(),
                nonClosedShiftStartFundBill);
        Double configuredTolerance = configOptionApplicationController
                .getDoubleValueByKey("Maximum Allowed Difference for Shift End Handover", 0.01);
        double tolerance = (configuredTolerance == null) ? 0.01 : Math.max(0.0, configuredTolerance);
        return (totalCollections - totalHandedOver) > tolerance;
    }

    public boolean isPendingFloatTransferBypassedForShiftEnd() {
        boolean allowShiftEndWithoutHandoverAcceptance = configOptionApplicationController
                .getBooleanValueByKey("Allow Shift End Without Handover Acceptance", false);
        if (!allowShiftEndWithoutHandoverAcceptance) {
            return false;
        }
        return hasAtLeastOneFundTransferBillToReceive(sessionController.getLoggedUser(), null, null, null)
                || hasAtLeastOneFundTransferBillToReceive(null, null, sessionController.getLoggedUser(), null);
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillHandoverBillsForMeToReceive() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillHandoverBillsForMeToReceive — see lower::lir's module docs");
    }

    public void fillMyHandovers() {
        String jpql;
        currentBills = new ArrayList<>();
        Map params = new HashMap();
        jpql = ((((("select s " + "from Bill s ") + "where (s.retired=false or s.retired is null) ") + "and s.billTypeAtomic=:btype ") + "and s.fromWebUser=:user ") + "and s.createdAt between :fd and :td ") + "order by s.createdAt ";
        params.put("btype", BillTypeAtomic.FUND_SHIFT_HANDOVER_CREATE);
        params.put("fd", getFromDate());
        params.put("td", getToDate());
        params.put("user", sessionController.getLoggedUser());
        currentBills = billFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    public void fillHandovers() {
        String jpql;
        currentBills = new ArrayList<>();
        Map params = new HashMap();
        jpql = ((("select s " + "from Bill s ") + "where (s.retired=false or s.retired is null) ") + "and s.billTypeAtomic=:btype ") + "and s.createdAt between :fd and :td ";
        params.put("btype", BillTypeAtomic.FUND_SHIFT_HANDOVER_CREATE);
        params.put("fd", getFromDate());
        params.put("td", getToDate());
        if (user != null) {
            jpql += "and s.fromWebUser=:user ";
            params.put("user", user);
        }
        jpql += "order by s.createdAt ";
        currentBills = billFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    public List<Bill> findHandoverCompletionBills(ReportTemplateRow row) {
        String jpql;
        List<Bill> bills;
        Map params = new HashMap();
        jpql = (((((("select s " + "from Bill s ") + "where s.retired=:ret ") + "and s.billType=:btype ") + "and s.toStaff=:logStaff ") + "and s.toStaff=:logStaff ") + "and s.referenceBill is null ") + "order by s.createdAt ";
        params.put("btype", BillType.CashHandoverAcceptBill);
        params.put("ret", false);
        params.put("logStaff", sessionController.getLoggedUser().getStaff());
        bills = billFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
        return bills;
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleFundTransferReceiveBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleFundTransferReceiveBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateDrawer)
    public void updateDraverForHandoverAccept(List<Payment> payments, WebUser reciver, WebUser sender) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateDraverForHandoverAccept — see lower::lir's module docs");
    }

    public String navigateToHandoverReprint() {
        return "/cashier/handover_reprint?faces-redirect=true";
    }

    public String navigateToHandoverCreationPrintSummary() {
        return "/cashier/handover_creation_print_summary?faces-redirect=true";
    }

    public String navigateToHandoverCreationPrintDetails() {
        return "/cashier/handover_creation_print_details?faces-redirect=true";
    }

    public String navigateToHandoverView() {
        return "/cashier/handover_view?faces-redirect=true";
    }

    public String navigateToHandoverViewPrintSummary() {
        return "/cashier/handover_view_print_summary?faces-redirect=true";
    }

    public String navigateToHandoverViewPrintDetails() {
        return "/cashier/handover_view_print_details?faces-redirect=true";
    }

    // TODO(body: retention_unresolved_type_name)
    public String acceptHandoverBillAndWriteToCashbook() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for acceptHandoverBillAndWriteToCashbook — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void addMissingBackwordReferancesForShiftStartBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addMissingBackwordReferancesForShiftStartBills — see lower::lir's module docs");
    }

    public void addMissingBillTimeData() {
        String jpql;
        Map m = new HashMap();
        List<Bill> billsWithoutBillDateAndBillTime;
        jpql = "Select b "
                + "from Bill b "
                + " where b.retired=:ret "
                + " and (b.billDate is null or b.billTime is null) "
                + " and b.createdAt is not null";
        m.put("ret", false);
        billsWithoutBillDateAndBillTime = billFacade.findByJpql(jpql, m);
        for (Bill billWIthoutBillDateAndBillTime : billsWithoutBillDateAndBillTime) {
            billWIthoutBillDateAndBillTime.getBillTime();// Fixed in the getter
            billWIthoutBillDateAndBillTime.getBillDate();// Fixed in the getter
            billFacade.edit(billWIthoutBillDateAndBillTime);
        }

        m = new HashMap();
        List<Bill> billsWithoutCreatedAt;
        jpql = "Select b "
                + "from Bill b "
                + " where b.retired=:ret "
                + " and b.billDate is not null "
                + " and b.createdAt is null";
        m.put("ret", false);
        billsWithoutCreatedAt = billFacade.findByJpql(jpql, m);

        for (Bill billWithoutCreaetedAt : billsWithoutCreatedAt) {
            billWithoutCreaetedAt.getCreatedAt(); // Fixed in the getter
            billFacade.edit(billWithoutCreaetedAt);
        }
    }

    private CashBookEntry findCashbookEntry(Payment p, List<CashBookEntry> cbEntries) {
        if (p == null) {
            return null;
        }
        if (p.getPaymentMethod() == null) {
            return null;
        }
        if (cbEntries == null) {
            return null;
        }
        for (CashBookEntry cbe : cbEntries) {
            if (cbe.getPaymentMethod() == null) {
                continue;
            }
            if (cbe.getPaymentMethod().equals(p)) {
                return cbe;
            }
        }
        return null;
    }

    public void loadDepositableNonCashPayments() {
        WebUser loggedUser = sessionController.getLoggedUser();
        if (loggedUser == null) {
            depositableNonCashPayments = new ArrayList<>();
            return;
        }
        String jpql = "SELECT p FROM Payment p JOIN p.bill b "
                + "WHERE p.retired = false "
                + "AND p.cancelled = false "
                + "AND p.deposited = false "
                + "AND p.handingOverStarted = false "
                + "AND p.currentHolder = :holder "
                + "AND p.paymentMethod <> :cash "
                + "AND p.paidValue > 0 "
                + "AND p.paymentSettlementBill IS NULL "
                + "ORDER BY p.createdAt DESC";
        Map<String, Object> params = new HashMap<>();
        params.put("holder", loggedUser);
        params.put("cash", com.divudi.core.data.PaymentMethod.Cash);
        depositableNonCashPayments = paymentFacade.findByJpql(jpql, params);
    }

    public void addNonCashPaymentToDepositBill(Payment original) {
        if (original == null) {
            return;
        }
        if (currentBillPayments == null) {
            currentBillPayments = new ArrayList<>();
        }
        for (Payment p : currentBillPayments) {
            if (original.equals(p.getReferancePayment())) {
                JsfUtil.addErrorMessage("This payment is already added to the deposit.");
                return;
            }
        }
        Payment depositPayment = original.clonePaymentForNewBill();
        depositPayment.setReferancePayment(original);
        currentBillPayments.add(depositPayment);
        if (depositableNonCashPayments != null) {
            depositableNonCashPayments.remove(original);
        }
        calculateFundDepositBillTotal();
    }

    public void removeNonCashPaymentFromDepositBill(Payment depositPayment) {
        if (currentBillPayments == null) {
            return;
        }
        currentBillPayments.remove(depositPayment);
        Payment original = depositPayment.getReferancePayment();
        if (original != null && depositableNonCashPayments != null) {
            depositableNonCashPayments.add(0, original);
        }
        calculateFundDepositBillTotal();
    }

    // TODO(body: retention_unresolved_type_name)
    public void addPaymentToFundDepositBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPaymentToFundDepositBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void addPaymentToIncomeBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPaymentToIncomeBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void addPaymentToExpenseBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPaymentToExpenseBill — see lower::lir's module docs");
    }

    public void removeShortageRecord(Payment payment) {
        if (payment == null || !currentBillPayments.remove(payment)) {
            JsfUtil.addErrorMessage("Failed to remove the record or record not found.");
        } else {
            JsfUtil.addSuccessMessage("Record removed successfully.");
        }
    }

    // TODO(body: retention_calls_stubbed_member:updateDrawer)
    public String settleShiftExcesses() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleShiftExcesses — see lower::lir's module docs");
    }

    public void addExcessRecord() {
        if (currentPayment == null || currentPayment.getPaidValue() <= 0) {
            JsfUtil.addErrorMessage("Please enter a valid excess amount.");
            return;
        }

        currentPayment.setCreatedAt(new Date());
        currentPayment.setPaidValue(Math.abs(currentPayment.getPaidValue()));
        currentBillPayments.add(currentPayment); // Add to current bill's payments list
        calculateExcessBillTotal();
        JsfUtil.addSuccessMessage("Excess record added successfully.");

        currentPayment = new Payment(); // Reset currentPayment for next entry
    }

    public void removeExcessRecord(Payment payment) {
        if (payment == null || !currentBillPayments.remove(payment)) {
            JsfUtil.addErrorMessage("Failed to remove the excess record or record not found.");
        } else {
            JsfUtil.addSuccessMessage("Excess record removed successfully.");
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleShiftShortages() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleShiftShortages — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String recordAndSettleShiftShortage() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for recordAndSettleShiftShortage — see lower::lir's module docs");
    }

    public String navigateToCashierShiftBillSearchWithTodayResults() {
        Date fromDate = Date.from(LocalDate.now().atStartOfDay().atZone(ZoneId.systemDefault()).toInstant());
        Date toDate = Date.from(LocalDate.now().atTime(LocalTime.MAX).atZone(ZoneId.systemDefault()).toInstant());
        searchController.setFromDate(fromDate);
        searchController.setToDate(toDate);
        resetClassVariables();
        searchController.createShiftShortageBillsTable();
        return "/cashier/cashier_shift_bill_search?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:computeShortageSettlementSummary)
    public void prepareToViewShortageBill(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareToViewShortageBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToSettleShiftShortageBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToSettleShiftShortageBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleShiftShortageBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleShiftShortageBill — see lower::lir's module docs");
    }

    private Bill findOriginalShortageBill(Bill bill) {
        if (bill == null) {
            return null;
        }
        Bill original = bill;
        if ((bill.getBillTypeAtomic() == BillTypeAtomic.FUND_SHIFT_SHORTAGE_SETTLEMENT_BILL) || (bill.getBillTypeAtomic() == BillTypeAtomic.FUND_SHIFT_SHORTAGE_SETTLEMENT_BILL_CANCELLED)) {
            Bill referenceBill = bill.getReferenceBill();
            if ((referenceBill == null) || (referenceBill.getId() == null)) {
                return null;
            }
            original = billFacade.find(referenceBill.getId());
        }
        if ((original == null) || (original.getBillTypeAtomic() != BillTypeAtomic.FUND_SHIFT_SHORTAGE_BILL)) {
            return null;
        }
        return original;
    }

    // TODO(body: retention_unresolved_type_name)
    private void computeShortageSettlementSummary(Bill shortage) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for computeShortageSettlementSummary — see lower::lir's module docs");
    }

    public double getShortageSettledSoFar() {
        return shortageSettledSoFar;
    }

    public double getShortageOutstanding() {
        return shortageOutstanding;
    }

    public boolean shortageInCurrentShift(Bill bill) {
        if (bill == null || bill.getCreatedAt() == null) {
            return false;
        }
        // Always fetch fresh from DB to avoid stale session-cached shift state.
        Bill activeShift = findNonClosedShiftStartFundBill(sessionController.getLoggedUser());
        if (activeShift == null || activeShift.getCreatedAt() == null) {
            return false;
        }
        if (bill.getFromWebUser() == null
                || !bill.getFromWebUser().getId().equals(sessionController.getLoggedUser().getId())) {
            return false;
        }
        return !bill.getCreatedAt().before(activeShift.getCreatedAt());
    }

    // TODO(body: retention_calls_stubbed_member:doCancelShiftShortageBill)
    public String cancelShiftShortageBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelShiftShortageBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private String doCancelShiftShortageBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for doCancelShiftShortageBill — see lower::lir's module docs");
    }

    public String getShortageCancellationComment() {
        return shortageCancellationComment;
    }

    public void setShortageCancellationComment(String shortageCancellationComment) {
        this.shortageCancellationComment = shortageCancellationComment;
    }

    private void calculateShortageBillTotal() {
        double total = 0.0;
        for (Payment p : getCurrentBillPayments()) {
            total += p.getPaidValue();
        }
        currentBill.setTotal(total);
        currentBill.setNetTotal(total);
    }

    private void calculateExcessBillTotal() {
        double total = 0.0;
        for (Payment p : getCurrentBillPayments()) {
            total += p.getPaidValue();
        }
        currentBill.setTotal(total);
        currentBill.setNetTotal(total);
    }

    private void calculateFundDepositBillTotal() {
        double total = 0.0;
        for (Payment p : getCurrentBillPayments()) {
            total += p.getPaidValue();
        }
        currentBill.setTotal(total);
        currentBill.setNetTotal(total);
    }

    private void calculateIncometBillTotal() {
        double total = 0.0;
        for (Payment p : getCurrentBillPayments()) {
            total += p.getPaidValue();
        }
        currentBill.setTotal(total);
        currentBill.setNetTotal(total);
    }

    private void calculateExpenseBillTotal() {
        double total = 0.0;
        for (Payment p : getCurrentBillPayments()) {
            double absolutePaymentValue = Math.abs(p.getPaidValue());
            double expenseValue = 0 - absolutePaymentValue;
            p.setPaidValue(expenseValue);
            total += p.getPaidValue();
        }
        currentBill.setTotal(total);
        currentBill.setNetTotal(total);
    }

    // TODO(body: retention_unresolved_type_name)
    public String settleFundDepositBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleFundDepositBill — see lower::lir's module docs");
    }

    public String navigateToCreateNewFundWithdrawalBill() {
        prepareToAddNewWithdrawalProcessingBill();
        return "/cashier/fund_withdrawal_bill?faces-redirect=true";
    }

    private void prepareToAddNewWithdrawalProcessingBill() {
        currentBillPayments = null;
        currentBill = new Bill();
        currentBill.setBillType(BillType.WithdrawalFundBill);
        currentBill.setBillTypeAtomic(BillTypeAtomic.FUND_WITHDRAWAL_BILL);
        currentBill.setBillClassType(BillClassType.Bill);
        withdrawalCashBook = findLoggedDepartmentCashBook();
    }

    private CashBook findLoggedDepartmentCashBook() {
        Department loggedDepartment = sessionController.getDepartment();
        if (loggedDepartment == null) {
            return null;
        }
        return cashBookController.findAndSaveCashBookBySite(loggedDepartment.getSite(), loggedDepartment.getInstitution(), loggedDepartment);
    }

    // TODO(body: retention_unresolved_type_name)
    public void calculateHandingOverValues() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateHandingOverValues — see lower::lir's module docs");
    }

    public void updateCashTaralFromDenomination() {
        double denominationTotal = reportTemplateRowBundle.getCashValue();
        currentPayment.setPaidValue(denominationTotal);
    }

    public Bill getCurrentBill() {
        return currentBill;
    }

    public void setCurrentBill(Bill currentBill) {
        this.currentBill = currentBill;
    }

    public Payment getCurrentPayment() {
        if (currentPayment == null) {
            currentPayment = new Payment();
        }
        if (currentPayment.getCurrencyDenominations() == null) {
        }
        return currentPayment;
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

    // updateCashDenominations() not reproduced: its real signature needs javax.faces.event.AjaxBehaviorEvent — no equivalent in the target stack.

    public void setCurrentPayment(Payment currentPayment) {
        this.currentPayment = currentPayment;
    }

    public List<Payment> getCurrentBillPayments() {
        if (currentBillPayments == null) {
            currentBillPayments = new ArrayList<>();
        }
        return currentBillPayments;
    }

    public void setCurrentBillPayments(List<Payment> currentBillPayments) {
        this.currentBillPayments = currentBillPayments;
    }

    public Payment getRemovingPayment() {
        return removingPayment;
    }

    public void setRemovingPayment(Payment removingPayment) {
        this.removingPayment = removingPayment;
    }

    public List<Bill> getFundTransferBillsToReceive() {
        return fundTransferBillsToReceive;
    }

    public void setFundTransferBillsToReceive(List<Bill> fundTransferBillsToReceive) {
        this.fundTransferBillsToReceive = fundTransferBillsToReceive;
    }

    public Bill getSelectedBill() {
        return selectedBill;
    }

    public void setSelectedBill(Bill selectedBill) {
        this.selectedBill = selectedBill;
    }

    public List<Bill> getMyFundTransferBillsOut() {
        return myFundTransferBillsOut;
    }

    public void setMyFundTransferBillsOut(List<Bill> myFundTransferBillsOut) {
        this.myFundTransferBillsOut = myFundTransferBillsOut;
    }

    public Bill getFundTransferBillToCancel() {
        return fundTransferBillToCancel;
    }

    public void setFundTransferBillToCancel(Bill fundTransferBillToCancel) {
        this.fundTransferBillToCancel = fundTransferBillToCancel;
    }

    public Bill getFundTransferCancellationBill() {
        return fundTransferCancellationBill;
    }

    public void setFundTransferCancellationBill(Bill fundTransferCancellationBill) {
        this.fundTransferCancellationBill = fundTransferCancellationBill;
    }

    public String getFundTransferCancellationReason() {
        return fundTransferCancellationReason;
    }

    public void setFundTransferCancellationReason(String fundTransferCancellationReason) {
        this.fundTransferCancellationReason = fundTransferCancellationReason;
    }

    public Bill getFundTransferBillToDecline() {
        return fundTransferBillToDecline;
    }

    public void setFundTransferBillToDecline(Bill fundTransferBillToDecline) {
        this.fundTransferBillToDecline = fundTransferBillToDecline;
    }

    public String getFundTransferDeclineReason() {
        return fundTransferDeclineReason;
    }

    public void setFundTransferDeclineReason(String fundTransferDeclineReason) {
        this.fundTransferDeclineReason = fundTransferDeclineReason;
    }

    public Date getMyFloatOutsFromDate() {
        if (myFloatOutsFromDate == null) {
            myFloatOutsFromDate = CommonFunctions.getStartOfDay(CommonFunctions.getStartOfMonth());
        }
        return myFloatOutsFromDate;
    }

    public void setMyFloatOutsFromDate(Date myFloatOutsFromDate) {
        this.myFloatOutsFromDate = myFloatOutsFromDate;
    }

    public Date getMyFloatOutsToDate() {
        if (myFloatOutsToDate == null) {
            myFloatOutsToDate = CommonFunctions.getEndOfDay(new Date());
        }
        return myFloatOutsToDate;
    }

    public void setMyFloatOutsToDate(Date myFloatOutsToDate) {
        this.myFloatOutsToDate = myFloatOutsToDate;
    }

    public List<Bill> getMyFundTransferBillsIn() {
        return myFundTransferBillsIn;
    }

    public void setMyFundTransferBillsIn(List<Bill> myFundTransferBillsIn) {
        this.myFundTransferBillsIn = myFundTransferBillsIn;
    }

    public Date getMyFloatInsFromDate() {
        if (myFloatInsFromDate == null) {
            myFloatInsFromDate = CommonFunctions.getStartOfDay(CommonFunctions.getStartOfMonth());
        }
        return myFloatInsFromDate;
    }

    public void setMyFloatInsFromDate(Date myFloatInsFromDate) {
        this.myFloatInsFromDate = myFloatInsFromDate;
    }

    public Date getMyFloatInsToDate() {
        if (myFloatInsToDate == null) {
            myFloatInsToDate = CommonFunctions.getEndOfDay(new Date());
        }
        return myFloatInsToDate;
    }

    public void setMyFloatInsToDate(Date myFloatInsToDate) {
        this.myFloatInsToDate = myFloatInsToDate;
    }

    public List<Bill> getMyFundTransferRequestsOut() {
        return myFundTransferRequestsOut;
    }

    public void setMyFundTransferRequestsOut(List<Bill> myFundTransferRequestsOut) {
        this.myFundTransferRequestsOut = myFundTransferRequestsOut;
    }

    public List<Bill> getFundTransferRequestsForMe() {
        return fundTransferRequestsForMe;
    }

    public void setFundTransferRequestsForMe(List<Bill> fundTransferRequestsForMe) {
        this.fundTransferRequestsForMe = fundTransferRequestsForMe;
    }

    public List<Bill> getFundTransferReportBills() {
        return fundTransferReportBills;
    }

    public void setFundTransferReportBills(List<Bill> fundTransferReportBills) {
        this.fundTransferReportBills = fundTransferReportBills;
    }

    public List<Bill> getFundTransferRequestReportBills() {
        return fundTransferRequestReportBills;
    }

    public void setFundTransferRequestReportBills(List<Bill> fundTransferRequestReportBills) {
        this.fundTransferRequestReportBills = fundTransferRequestReportBills;
    }

    public int getFundTransferRequestsForMeCount() {
        return fundTransferRequestsForMeCount;
    }

    public void setFundTransferRequestsForMeCount(int fundTransferRequestsForMeCount) {
        this.fundTransferRequestsForMeCount = fundTransferRequestsForMeCount;
    }

    public Bill getSelectedFundTransferRequest() {
        return selectedFundTransferRequest;
    }

    public void setSelectedFundTransferRequest(Bill selectedFundTransferRequest) {
        this.selectedFundTransferRequest = selectedFundTransferRequest;
    }

    public Date getMyFloatRequestsFromDate() {
        if (myFloatRequestsFromDate == null) {
            myFloatRequestsFromDate = CommonFunctions.getStartOfDay(CommonFunctions.getStartOfMonth());
        }
        return myFloatRequestsFromDate;
    }

    public void setMyFloatRequestsFromDate(Date myFloatRequestsFromDate) {
        this.myFloatRequestsFromDate = myFloatRequestsFromDate;
    }

    public Date getMyFloatRequestsToDate() {
        if (myFloatRequestsToDate == null) {
            myFloatRequestsToDate = CommonFunctions.getEndOfDay(new Date());
        }
        return myFloatRequestsToDate;
    }

    public void setMyFloatRequestsToDate(Date myFloatRequestsToDate) {
        this.myFloatRequestsToDate = myFloatRequestsToDate;
    }

    public List<Bill> getFundBillsForClosureBills() {
        return fundBillsForClosureBills;
    }

    public void setFundBillsForClosureBills(List<Bill> fundBillsForClosureBills) {
        this.fundBillsForClosureBills = fundBillsForClosureBills;
    }

    public Bill getNonClosedShiftStartFundBill() {
        return nonClosedShiftStartFundBill;
    }

    public void setNonClosedShiftStartFundBill(Bill nonClosedShiftStartFundBill) {
        this.nonClosedShiftStartFundBill = nonClosedShiftStartFundBill;
    }

    public List<Payment> getPaymentsFromShiftSratToNow() {
        if (paymentsFromShiftSratToNow == null) {
            paymentsFromShiftSratToNow = new ArrayList<>();
        }
        return paymentsFromShiftSratToNow;
    }

    public void setPaymentsFromShiftSratToNow(List<Payment> paymentsFromShiftSratToNow) {
        this.paymentsFromShiftSratToNow = paymentsFromShiftSratToNow;
    }

    public List<Bill> getAllBillsShiftStartToNow() {
        if (allBillsShiftStartToNow == null) {
            allBillsShiftStartToNow = new ArrayList<>();
        }
        return allBillsShiftStartToNow;
    }

    public void setAllBillsShiftStartToNow(List<Bill> allBillsShiftStartToNow) {
        this.allBillsShiftStartToNow = allBillsShiftStartToNow;
    }

    public double getTotalOpdBillValue() {
        return totalOpdBillValue;
    }

    public void setTotalOpdBillValue(double totalOpdBillValue) {
        this.totalOpdBillValue = totalOpdBillValue;
    }

    public double getTotalPharmecyBillValue() {
        return totalPharmecyBillValue;
    }

    public void setTotalPharmecyBillValue(double totalPharmecyBillValue) {
        this.totalPharmecyBillValue = totalPharmecyBillValue;
    }

    public double getTotalShiftStartValue() {
        return totalShiftStartValue;
    }

    public void setTotalShiftStartValue(double totalShiftStartValue) {
        this.totalShiftStartValue = totalShiftStartValue;
    }

    public double getTotalBalanceTransfer() {
        return totalBalanceTransfer;
    }

    public void setTotalBalanceTransfer(double totalBalanceTransfer) {
        this.totalBalanceTransfer = totalBalanceTransfer;
    }

    public double getTotalTransferRecive() {
        return totalTransferRecive;
    }

    public void setTotalTransferRecive(double totalTransferRecive) {
        this.totalTransferRecive = totalTransferRecive;
    }

    public double getTotalFunds() {
        return totalFunds;
    }

    public void setTotalFunds(double totalFunds) {
        this.totalFunds = totalFunds;
    }

    public double getShiftEndTotalValue() {
        return shiftEndTotalValue;
    }

    public void setShiftEndTotalValue(double shiftEndTotalValue) {
        this.shiftEndTotalValue = shiftEndTotalValue;
    }

    public double getShiftEndRefundBillValue() {
        return shiftEndRefundBillValue;
    }

    public void setShiftEndRefundBillValue(double shiftEndRefundBillValue) {
        this.shiftEndRefundBillValue = shiftEndRefundBillValue;
    }

    public double getShiftEndCanceledBillValue() {
        return shiftEndCanceledBillValue;
    }

    public void setShiftEndCanceledBillValue(double shiftEndCanceledBillValue) {
        this.shiftEndCanceledBillValue = shiftEndCanceledBillValue;
    }

    public double getTotalWithdrawals() {
        return totalWithdrawals;
    }

    public void setTotalWithdrawals(double totalWithdrawals) {
        this.totalWithdrawals = totalWithdrawals;
    }

    public double getTotalDeposits() {
        return totalDeposits;
    }

    public void setTotalDeposits(double totalDeposits) {
        this.totalDeposits = totalDeposits;
    }

    public double getTotalBillRefundValue() {
        return totalBillRefundValue;
    }

    public void setTotalBillRefundValue(double totalBillRefundValue) {
        this.totalBillRefundValue = totalBillRefundValue;
    }

    public double getTotalBillCancelledValue() {
        return totalBillCancelledValue;
    }

    public void setTotalBillCancelledValue(double totalBillCancelledValue) {
        this.totalBillCancelledValue = totalBillCancelledValue;
    }

    public double getTotalBilledBillValue() {
        return totalBilledBillValue;
    }

    public void setTotalBilledBillValue(double totalBilledBillValue) {
        this.totalBilledBillValue = totalBilledBillValue;
    }

    public double getDeductions() {
        return Deductions;
    }

    public void setDeductions(double Deductions) {
        this.Deductions = Deductions;
    }

    public double getAdditions() {
        return additions;
    }

    public void setAdditions(double additions) {
        this.additions = additions;
    }

    public double getTotalCcBillValue() {
        return totalCcBillValue;
    }

    public void setTotalCcBillValue(double totalCcBillValue) {
        this.totalCcBillValue = totalCcBillValue;
    }

    public double getTotalOpdBillCanceledValue() {
        return totalOpdBillCanceledValue;
    }

    public void setTotalOpdBillCanceledValue(double totalOpdBillCanceledValue) {
        this.totalOpdBillCanceledValue = totalOpdBillCanceledValue;
    }

    public double getTotalPharmecyBillCanceledValue() {
        return totalPharmecyBillCanceledValue;
    }

    public void setTotalPharmecyBillCanceledValue(double totalPharmecyBillCanceledValue) {
        this.totalPharmecyBillCanceledValue = totalPharmecyBillCanceledValue;
    }

    public double getTotalCcBillCanceledValue() {
        return totalCcBillCanceledValue;
    }

    public void setTotalCcBillCanceledValue(double totalCcBillCanceledValue) {
        this.totalCcBillCanceledValue = totalCcBillCanceledValue;
    }

    public int getFundTransferBillsToReceiveCount() {
        return fundTransferBillsToReceiveCount;
    }

    public void setFundTransferBillsToReceiveCount(int fundTransferBillsToReceiveCount) {
        this.fundTransferBillsToReceiveCount = fundTransferBillsToReceiveCount;
    }

    public List<Payment> getRecievedBIllPayments() {
        return recievedBIllPayments;
    }

    public void setRecievedBIllPayments(List<Payment> recievedBIllPayments) {
        this.recievedBIllPayments = recievedBIllPayments;
    }

    public double getTotalChannelBillValue() {
        return totalChannelBillValue;
    }

    public void setTotalChannelBillValue(double totalChannelBillValue) {
        this.totalChannelBillValue = totalChannelBillValue;
    }

    public double getTotalChannelBillCancelledValue() {
        return totalChannelBillCancelledValue;
    }

    public void setTotalChannelBillCancelledValue(double totalChannelBillCancelledValue) {
        this.totalChannelBillCancelledValue = totalChannelBillCancelledValue;
    }

    public double getTotalOpdBillRefundValue() {
        return totalOpdBillRefundValue;
    }

    public void setTotalOpdBillRefundValue(double totalOpdBillRefundValue) {
        this.totalOpdBillRefundValue = totalOpdBillRefundValue;
    }

    public double getTotalPharmacyBillRefundValue() {
        return totalPharmacyBillRefundValue;
    }

    public void setTotalPharmacyBillRefundValue(double totalPharmacyBillRefundValue) {
        this.totalPharmacyBillRefundValue = totalPharmacyBillRefundValue;
    }

    public double getTotalChannelBillRefundValue() {
        return totalChannelBillRefundValue;
    }

    public void setTotalChannelBillRefundValue(double totalChannelBillRefundValue) {
        this.totalChannelBillRefundValue = totalChannelBillRefundValue;
    }

    public double getTotalCcBillRefundValue() {
        return totalCcBillRefundValue;
    }

    public void setTotalCcBillRefundValue(double totalCcBillRefundValue) {
        this.totalCcBillRefundValue = totalCcBillRefundValue;
    }

    public double getTotalProfessionalPaymentBillValue() {
        return totalProfessionalPaymentBillValue;
    }

    public void setTotalProfessionalPaymentBillValue(double totalProfessionalPaymentBillValue) {
        this.totalProfessionalPaymentBillValue = totalProfessionalPaymentBillValue;
    }

    public double getTotalProfessionalPaymentBillCancelledValue() {
        return totalProfessionalPaymentBillCancelledValue;
    }

    public void setTotalProfessionalPaymentBillCancelledValue(double totalProfessionalPaymentBillCancelledValue) {
        this.totalProfessionalPaymentBillCancelledValue = totalProfessionalPaymentBillCancelledValue;
    }

    public PaymentMethodValues getPaymentMethodValues() {
        return paymentMethodValues;
    }

    public AtomicBillTypeTotals getAtomicBillTypeTotalsByBills() {
        return atomicBillTypeTotalsByBills;
    }

    public void setAtomicBillTypeTotalsByBills(AtomicBillTypeTotals atomicBillTypeTotalsByBills) {
        this.atomicBillTypeTotalsByBills = atomicBillTypeTotalsByBills;
    }

    public FinancialReport getFinancialReportByBills() {
        return financialReportByBills;
    }

    public void setFinancialReportByBills(FinancialReport financialReportByBills) {
        this.financialReportByBills = financialReportByBills;
    }

    public List<Bill> getCurrentBills() {
        return currentBills;
    }

    public void setCurrentBills(List<Bill> currentBills) {
        this.currentBills = currentBills;
    }

    public AtomicBillTypeTotals getAtomicBillTypeTotalsByPayments() {
        return atomicBillTypeTotalsByPayments;
    }

    public void setAtomicBillTypeTotalsByPayments(AtomicBillTypeTotals atomicBillTypeTotalsByPayments) {
        this.atomicBillTypeTotalsByPayments = atomicBillTypeTotalsByPayments;
    }

    public FinancialReport getFinancialReportByPayments() {
        return financialReportByPayments;
    }

    public void setFinancialReportByPayments(FinancialReport financialReportByPayments) {
        this.financialReportByPayments = financialReportByPayments;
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

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(toDate);
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public ReportTemplateRowBundle getPaymentSummaryBundle() {
        if (paymentSummaryBundle == null) {
            paymentSummaryBundle = new ReportTemplateRowBundle();
        }
        return paymentSummaryBundle;
    }

    public void setPaymentSummaryBundle(ReportTemplateRowBundle paymentSummaryBundle) {
        this.paymentSummaryBundle = paymentSummaryBundle;
    }

    public List<Bill> getShiaftStartBills() {
        return shiaftStartBills;
    }

    public void setShiaftStartBills(List<Bill> shiaftStartBills) {
        this.shiaftStartBills = shiaftStartBills;
    }

    public List<Payment> getPaymentsSelected() {
        return paymentsSelected;
    }

    public void setPaymentsSelected(List<Payment> paymentsSelected) {
        this.paymentsSelected = paymentsSelected;
    }

    public ReportTemplateRowBundle getReportTemplateRowBundle() {
        return reportTemplateRowBundle;
    }

    public void setReportTemplateRowBundle(ReportTemplateRowBundle reportTemplateRowBundle) {
        this.reportTemplateRowBundle = reportTemplateRowBundle;
    }

    public ReportTemplateRowBundle getOpdServiceBundle() {
        return opdServiceBundle;
    }

    public void setOpdServiceBundle(ReportTemplateRowBundle opdServiceBundle) {
        this.opdServiceBundle = opdServiceBundle;
    }

    public ReportTemplateRowBundle getChannellingBundle() {
        return channellingBundle;
    }

    public void setChannellingBundle(ReportTemplateRowBundle channellingBundle) {
        this.channellingBundle = channellingBundle;
    }

    public ReportTemplateRowBundle getOpdDocPayment() {
        return opdDocPayment;
    }

    public void setOpdDocPayment(ReportTemplateRowBundle opdDocPayment) {
        this.opdDocPayment = opdDocPayment;
    }

    public ReportTemplateRowBundle getChannellingDocPayment() {
        return channellingDocPayment;
    }

    public void setChannellingDocPayment(ReportTemplateRowBundle channellingDocPayment) {
        this.channellingDocPayment = channellingDocPayment;
    }

    public ReportTemplateRowBundle getOpdBilled() {
        return opdBilled;
    }

    public void setOpdBilled(ReportTemplateRowBundle opdBilled) {
        this.opdBilled = opdBilled;
    }

    public ReportTemplateRowBundle getOpdReturns() {
        return opdReturns;
    }

    public void setOpdReturns(ReportTemplateRowBundle opdReturns) {
        this.opdReturns = opdReturns;
    }

    public ReportTemplateRowBundle getChannellingBilled() {
        return channellingBilled;
    }

    public void setChannellingBilled(ReportTemplateRowBundle channellingBilled) {
        this.channellingBilled = channellingBilled;
    }

    public ReportTemplateRowBundle getChannellingReturns() {
        return channellingReturns;
    }

    public void setChannellingReturns(ReportTemplateRowBundle channellingReturns) {
        this.channellingReturns = channellingReturns;
    }

    public ReportTemplateRowBundle getPharmacyBilld() {
        return pharmacyBilld;
    }

    public void setPharmacyBilld(ReportTemplateRowBundle pharmacyBilld) {
        this.pharmacyBilld = pharmacyBilld;
    }

    public ReportTemplateRowBundle getPharmacyReturned() {
        return pharmacyReturned;
    }

    public void setPharmacyReturned(ReportTemplateRowBundle pharmacyReturned) {
        this.pharmacyReturned = pharmacyReturned;
    }

    public ReportTemplateRowBundle getOpdBundle() {
        return opdBundle;
    }

    public void setOpdBundle(ReportTemplateRowBundle opdBundle) {
        this.opdBundle = opdBundle;
    }

    private void resetBundles() {
        reportTemplateRowBundle = new ReportTemplateRowBundle();
        opdServiceBundle = new ReportTemplateRowBundle();
        channellingBundle = new ReportTemplateRowBundle();
        opdDocPayment = new ReportTemplateRowBundle();
        channellingDocPayment = new ReportTemplateRowBundle();
        opdBilled = new ReportTemplateRowBundle();
        opdReturns = new ReportTemplateRowBundle();
        opdBundle = new ReportTemplateRowBundle();
        channellingBilled = new ReportTemplateRowBundle();
        channellingReturns = new ReportTemplateRowBundle();
        pharmacyBilld = new ReportTemplateRowBundle();
        pharmacyReturned = new ReportTemplateRowBundle();
    }

    public ReportTemplateType getReportTemplateType() {
        return reportTemplateType;
    }

    public void setReportTemplateType(ReportTemplateType reportTemplateType) {
        this.reportTemplateType = reportTemplateType;
    }

    public ReportTemplateRowBundle getChannellingOnsite() {
        return channellingOnsite;
    }

    public void setChannellingOnsite(ReportTemplateRowBundle channellingOnsite) {
        this.channellingOnsite = channellingOnsite;
    }

    public ReportTemplateRowBundle getChannellingAgent() {
        return channellingAgent;
    }

    public void setChannellingAgent(ReportTemplateRowBundle channellingAgent) {
        this.channellingAgent = channellingAgent;
    }

    public ReportTemplateRowBundle getChannellingOnline() {
        return channellingOnline;
    }

    public void setChannellingOnline(ReportTemplateRowBundle channellingOnline) {
        this.channellingOnline = channellingOnline;
    }

    public ReportTemplateRowBundle getOpdByDepartment() {
        return opdByDepartment;
    }

    public void setOpdByDepartment(ReportTemplateRowBundle opdByDepartment) {
        this.opdByDepartment = opdByDepartment;
    }

    public List<ReportTemplateRowBundle> getShiftEndBundles() {
        return shiftEndBundles;
    }

    public void setShiftEndBundles(List<ReportTemplateRowBundle> shiftEndBundles) {
        this.shiftEndBundles = shiftEndBundles;
    }

    public List<BillComponent> getCurrentBillComponents() {
        return currentBillComponents;
    }

    public void setCurrentBillComponents(List<BillComponent> currentBillComponents) {
        this.currentBillComponents = currentBillComponents;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Date getCashbookDate() {
        return cashbookDate;
    }

    public void setCashbookDate(Date cashbookDate) {
        this.cashbookDate = cashbookDate;
    }

    public Department getCashbookDepartment() {
        return cashbookDepartment;
    }

    public void setCashbookDepartment(Department cashbookDepartment) {
        this.cashbookDepartment = cashbookDepartment;
    }

    public List<Date> getCashbookDates() {
        return cashbookDates;
    }

    public void setCashbookDates(List<Date> cashbookDates) {
        this.cashbookDates = cashbookDates;
    }

    public List<Department> getCashbookDepartments() {
        return cashbookDepartments;
    }

    public void setCashbookDepartments(List<Department> cashbookDepartments) {
        this.cashbookDepartments = cashbookDepartments;
    }

    public List<com.divudi.core.data.PaymentMethodValue> getHandingOverPaymentMethodValues() {
        return handingOverPaymentMethodValues;
    }

    public void setHandingOverPaymentMethodValues(List<com.divudi.core.data.PaymentMethodValue> handingOverPaymentMethodValues) {
        this.handingOverPaymentMethodValues = handingOverPaymentMethodValues;
    }

    public List<Bill> getHandovertBillsToReceive() {
        return handovertBillsToReceive;
    }

    public void setHandovertBillsToReceive(List<Bill> handovertBillsToReceive) {
        this.handovertBillsToReceive = handovertBillsToReceive;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public PaymentFacade getPaymentFacade() {
        return paymentFacade;
    }

    public void setPaymentFacade(PaymentFacade paymentFacade) {
        this.paymentFacade = paymentFacade;
    }

    public BillComponentFacade getBillComponentFacade() {
        return billComponentFacade;
    }

    public void setBillComponentFacade(BillComponentFacade billComponentFacade) {
        this.billComponentFacade = billComponentFacade;
    }

    public PaymentMethodValueFacade getPaymentMethodValueFacade() {
        return paymentMethodValueFacade;
    }

    public void setPaymentMethodValueFacade(PaymentMethodValueFacade paymentMethodValueFacade) {
        this.paymentMethodValueFacade = paymentMethodValueFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public CashBookEntryController getCashBookEntryController() {
        return cashBookEntryController;
    }

    public void setCashBookEntryController(CashBookEntryController cashBookEntryController) {
        this.cashBookEntryController = cashBookEntryController;
    }

    public ReportTemplateController getReportTemplateController() {
        return reportTemplateController;
    }

    public void setReportTemplateController(ReportTemplateController reportTemplateController) {
        this.reportTemplateController = reportTemplateController;
    }

    public BillController getBillController() {
        return billController;
    }

    public void setBillController(BillController billController) {
        this.billController = billController;
    }

    public PaymentController getPaymentController() {
        return paymentController;
    }

    public void setPaymentController(PaymentController paymentController) {
        this.paymentController = paymentController;
    }

    public SearchController getSearchController() {
        return searchController;
    }

    public void setSearchController(SearchController searchController) {
        this.searchController = searchController;
    }

    public BillSearch getBillSearch() {
        return billSearch;
    }

    public void setBillSearch(BillSearch billSearch) {
        this.billSearch = billSearch;
    }

    public ConfigOptionApplicationController getConfigOptionApplicationController() {
        return configOptionApplicationController;
    }

    public void setConfigOptionApplicationController(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    public boolean isHandoverValuesCreated() {
        return handoverValuesCreated;
    }

    public void setHandoverValuesCreated(boolean handoverValuesCreated) {
        this.handoverValuesCreated = handoverValuesCreated;
    }

    public WebUser getUser() {
        return user;
    }

    public void setUser(WebUser user) {
        this.user = user;
    }

    public WebUser getToUser() {
        return toUser;
    }

    public void setToUser(WebUser toUser) {
        this.toUser = toUser;
    }

    public Staff getFromStaff() {
        return fromStaff;
    }

    public void setFromStaff(Staff fromStaff) {
        this.fromStaff = fromStaff;
    }

    public Staff getToStaff() {
        return toStaff;
    }

    public void setToStaff(Staff toStaff) {
        this.toStaff = toStaff;
    }

    public Department getForDepartment() {
        return forDepartment;
    }

    public void setForDepartment(Department forDepartment) {
        this.forDepartment = forDepartment;
    }

    public Department getToDepartment() {
        return toDepartment;
    }

    public void setToDepartment(Department toDepartment) {
        this.toDepartment = toDepartment;
    }

    public Date getForDate() {
        return forDate;
    }

    public void setForDate(Date forDate) {
        this.forDate = forDate;
    }

    public int getHandoverBillsToReceiveCount() {
        return handoverBillsToReceiveCount;
    }

    public void setHandoverBillsToReceiveCount(int handoverBillsToReceiveCount) {
        this.handoverBillsToReceiveCount = handoverBillsToReceiveCount;
    }

    public List<Payment> getCardPaymentsFromShiftSratToNow() {
        return cardPaymentsFromShiftSratToNow;
    }

    public void setCardPaymentsFromShiftSratToNow(List<Payment> cardPaymentsFromShiftSratToNow) {
        this.cardPaymentsFromShiftSratToNow = cardPaymentsFromShiftSratToNow;
    }

    public List<Payment> getChequeFromShiftSratToNow() {
        return chequeFromShiftSratToNow;
    }

    public void setChequeFromShiftSratToNow(List<Payment> chequeFromShiftSratToNow) {
        this.chequeFromShiftSratToNow = chequeFromShiftSratToNow;
    }

    public ReportTemplateRowBundle getChequeTransactionPaymentBundle() {
        return chequeTransactionPaymentBundle;
    }

    public void setChequeTransactionPaymentBundle(ReportTemplateRowBundle chequeTransactionPaymentBundle) {
        this.chequeTransactionPaymentBundle = chequeTransactionPaymentBundle;
    }

    public ReportTemplateRowBundle getCardTransactionPaymentBundle() {
        return cardTransactionPaymentBundle;
    }

    public void setCardTransactionPaymentBundle(ReportTemplateRowBundle cardTransactionPaymentBundle) {
        this.cardTransactionPaymentBundle = cardTransactionPaymentBundle;
    }

    public ReportTemplateRowBundle getRefundBundle() {
        return refundBundle;
    }

    public void setRefundBundle(ReportTemplateRowBundle refundBundle) {
        this.refundBundle = refundBundle;
    }

    public ReportTemplateRowBundle getCancelledBundle() {
        return cancelledBundle;
    }

    public void setCancelledBundle(ReportTemplateRowBundle cancelledBundle) {
        this.cancelledBundle = cancelledBundle;
    }

    public int getTabIndex() {
        return tabIndex;
    }

    public void setTabIndex(int tabIndex) {
        this.tabIndex = tabIndex;
    }

    public ReportTemplateRowBundle getBundle() {
        return bundle;
    }

    public void setBundle(ReportTemplateRowBundle bundle) {
        this.bundle = bundle;
    }

    public ReportTemplateRowBundle getSelectedBundle() {
        return selectedBundle;
    }

    public void setSelectedBundle(ReportTemplateRowBundle selectedBundle) {
        this.selectedBundle = selectedBundle;
    }

    public PaymentMethod getSelectedPaymentMethod() {
        return selectedPaymentMethod;
    }

    public void setSelectedPaymentMethod(PaymentMethod selectedPaymentMethod) {
        this.selectedPaymentMethod = selectedPaymentMethod;
    }

    public double getHandoverAcceptSelectTotalValue() {
        return handoverAcceptSelectTotalValue;
    }

    public double getHandoverAcceptSelectSelectedTotal() {
        return handoverAcceptSelectSelectedTotal;
    }

    public DetailedFinancialBill getCurrentDetailedFinancialBill() {
        return currentDetailedFinancialBill;
    }

    public void setCurrentDetailedFinancialBill(DetailedFinancialBill currentDetailedFinancialBill) {
        this.currentDetailedFinancialBill = currentDetailedFinancialBill;
    }

    private List<Payment> fetchPaymentsForSummaryHandoverCreation(Bill b) {
        if (b == null) {
            return Collections.emptyList();
        }

        List<Payment> payments = new ArrayList<>();
        String jpql = "SELECT p FROM PaymentHandoverItem p WHERE p.retired = :ret AND p.handoverShiftComponantBill = :b";

        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("b", b);

        List<PaymentHandoverItem> phis = paymentHandoverItemFacade != null
                ? paymentHandoverItemFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP) : Collections.emptyList();

        if (phis != null) {
            for (PaymentHandoverItem phi : phis) {
                if (phi != null && phi.getPayment() != null) {
                    payments.add(phi.getPayment());
                }
            }
        }

        return payments;
    }

    public Drawer getLoggedUserDrawer() {
        if (loggedUserDrawer == null) {
            if (sessionController.getLoggedUserDrawer() != null) {
                loggedUserDrawer = drawerFacade.find(sessionController.getLoggedUserDrawer().getId());
            } else {
                loggedUserDrawer = null;
            }
        }
        return loggedUserDrawer;
    }

    public void setLoggedUserDrawer(Drawer loggedUserDrawer) {
        this.loggedUserDrawer = loggedUserDrawer;
    }

    public List<DenominationTransaction> getDenominationTransactions() {
        return denominationTransactions;
    }

    public void setDenominationTransactions(List<DenominationTransaction> denominationTransactions) {
        this.denominationTransactions = denominationTransactions;
    }

    public List<DenominationTransaction> getFundTransferDenominationTransactions() {
        return fundTransferDenominationTransactions;
    }

    public void setFundTransferDenominationTransactions(List<DenominationTransaction> fundTransferDenominationTransactions) {
        this.fundTransferDenominationTransactions = fundTransferDenominationTransactions;
    }

    public double getFundTransferDenominationTotal() {
        return fundTransferDenominationTotal;
    }

    public void setFundTransferDenominationTotal(double fundTransferDenominationTotal) {
        this.fundTransferDenominationTotal = fundTransferDenominationTotal;
    }

    public DenominationTransaction getDt() {
        return dt;
    }

    public void setDt(DenominationTransaction dt) {
        this.dt = dt;
    }

    public double getTotalCashFund() {
        return totalCashFund;
    }

    public void setTotalCashFund(double totalCashFund) {
        this.totalCashFund = totalCashFund;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public BillItem getRemovingBillItem() {
        return removingBillItem;
    }

    public void setRemovingBillItem(BillItem removingBillItem) {
        this.removingBillItem = removingBillItem;
    }

    public Boolean getPatientDepositsAreConsideredInHandingover() {
        if (patientDepositsAreConsideredInHandingover == null) {
            patientDepositsAreConsideredInHandingover = configOptionApplicationController.getBooleanValueByKey("Patient Deposits are considered in handingover", false);
        }
        return patientDepositsAreConsideredInHandingover;
    }

    @PostConstruct
    public void init() {
        registerPageMetadata();
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata();
        metadata.setPagePath("cashier/handover_start_all");
        metadata.setPageName("Shift Handover");
        metadata.setDescription("Shift handover page for cashiers to hand over collected payments at the end of their shift");
        metadata.setControllerClass("FinancialTransactionController");
        metadata.addConfigOption(new ConfigOptionInfo("Patient Deposits are considered in handingover", "When enabled, patient deposit transactions are included in the shift handover process. When disabled, patient deposits are handled separately.", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Select All Cash During Handover", "When enabled, all cash payments are automatically selected for handover. Default: true", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Allow to Denomination for shift Starting Process", "When enabled, cashiers can enter denomination details when starting their shift. Default: false", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Select All Payments for Handovers", "When enabled, all payments are automatically selected for handover. Used when handover values have already been created.", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Select all payments by default for Handing over of the shift.", "When enabled, all payments are selected by default during shift handover. Default: false", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Must Receive All Fund Transfers Before Closing Shift", "When enabled, users must receive all pending fund transfers before they can close their shift. Default: false", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Must Wait Until Other User Accepts All Fund Transfers Before Closing Shift", "When enabled, users must wait for recipients to accept all fund transfers before closing their shift. Default: false", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Must Receive All Handovers Before Closing Shift", "When enabled, users must receive all pending handovers before they can close their shift. Default: false", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Must Wait Until Other User Accepts All Handovers Before Closing Shift", "When enabled, users must wait for recipients to accept all handovers before closing their shift. Default: false", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Allow Handover with Unmatched Balance", "When enabled (default: true), handover proceeds regardless of balance differences or partial payment selection. When disabled, all collections must be selected and total handed over must match total collected within 0.01.", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Enable Drawer Manegment", "When enabled, drawer management features are active for cash handling and shift management. Default: true", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access required to view the Config button and manage page configurations", "Header facet: Config button visibility"));
        pageMetadataRegistry.registerPage(metadata);
        PageMetadata fundTransferMetadata = new PageMetadata();
        fundTransferMetadata.setPagePath("cashier/fund_transfer_bill");
        fundTransferMetadata.setPageName("Fund Transfer Bill");
        fundTransferMetadata.setDescription("Float transfer page for cashiers to transfer funds between users");
        fundTransferMetadata.setControllerClass("FinancialTransactionController");
        fundTransferMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for FUND_TRANSFER_BILL", "Custom suffix to append to fund transfer bill numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly)", OptionScope.APPLICATION));
        fundTransferMetadata.addConfigOption(new ConfigOptionInfo("Restrict Float Transfer Until Shift Start", "When enabled, users cannot create fund transfers until they have started their shift. Requires an active shift start fund bill.", OptionScope.APPLICATION));
        fundTransferMetadata.addConfigOption(new ConfigOptionInfo("Enable Drawer Manegment", "When enabled, drawer management features are active for cash handling during fund transfers. Controls cash availability validation.", OptionScope.APPLICATION));
        fundTransferMetadata.addConfigOption(new ConfigOptionInfo("Must Receive All Fund Transfers Before Closing Shift", "When enabled, users must receive all pending fund transfers before they can close their shift.", OptionScope.APPLICATION));
        fundTransferMetadata.addConfigOption(new ConfigOptionInfo("Must Wait Until Other User Accepts All Fund Transfers Before Closing Shift", "When enabled, users must wait for recipients to accept all fund transfers before closing their shift.", OptionScope.APPLICATION));
        fundTransferMetadata.addConfigOption(new ConfigOptionInfo("Legacy Handover is enabled", "When enabled, shows legacy handover options in cashier navigation menu. Affects fund transfer workflow options.", OptionScope.APPLICATION));
        fundTransferMetadata.addConfigOption(new ConfigOptionInfo("Current Shift Handover is enabled", "When enabled, shows current shift handover option in cashier navigation menu.", OptionScope.APPLICATION));
        fundTransferMetadata.addConfigOption(new ConfigOptionInfo("Period Handover is enabled", "When enabled, shows period-based handover option in cashier navigation menu.", OptionScope.APPLICATION));
        fundTransferMetadata.addConfigOption(new ConfigOptionInfo("Completed Shift Handover is enabled", "When enabled, shows completed shift handover options in cashier navigation menu.", OptionScope.APPLICATION));
        fundTransferMetadata.addConfigOption(new ConfigOptionInfo("Recording Shift End Cash is Required Before Viewing Shift Reports", "When enabled, requires recording shift end cash before viewing shift reports.", OptionScope.APPLICATION));
        fundTransferMetadata.addConfigOption(new ConfigOptionInfo("Shift Excess Bills are enabled", "When enabled, allows recording and tracking of shift excess bills in cashier operations.", OptionScope.APPLICATION));
        fundTransferMetadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access required to view the Config button and manage fund transfer bill configurations", "Header facet: Config button visibility"));
        pageMetadataRegistry.registerPage(fundTransferMetadata);
        PageMetadata receiveTransferMetadata = new PageMetadata();
        receiveTransferMetadata.setPagePath("cashier/fund_transfer_bills_for_me_to_receive");
        receiveTransferMetadata.setPageName("Fund Transfer Bills to Receive");
        receiveTransferMetadata.setDescription("Page displaying fund transfer bills that the current user needs to receive and accept");
        receiveTransferMetadata.setControllerClass("FinancialTransactionController");
        receiveTransferMetadata.addConfigOption(new ConfigOptionInfo("Must Receive All Fund Transfers Before Closing Shift", "When enabled, users must receive all pending fund transfers before they can close their shift. This page shows the transfers that need to be received.", OptionScope.APPLICATION));
        receiveTransferMetadata.addConfigOption(new ConfigOptionInfo("Must Wait Until Other User Accepts All Fund Transfers Before Closing Shift", "When enabled, users must wait for recipients to accept all fund transfers before closing their shift. Affects the validation when other users view this page.", OptionScope.APPLICATION));
        receiveTransferMetadata.addConfigOption(new ConfigOptionInfo("Restrict Float Transfer Until Shift Start", "When enabled, users must have an active shift to receive fund transfers. This page checks for nonClosedShiftStartFundBill and shows a warning if none exists.", OptionScope.APPLICATION));
        receiveTransferMetadata.addConfigOption(new ConfigOptionInfo("Legacy Handover is enabled", "When enabled, affects the cashier navigation menu options and fund transfer workflow integration.", OptionScope.APPLICATION));
        receiveTransferMetadata.addConfigOption(new ConfigOptionInfo("Current Shift Handover is enabled", "When enabled, shows current shift handover option in cashier navigation menu, affecting fund transfer receiving workflow.", OptionScope.APPLICATION));
        receiveTransferMetadata.addConfigOption(new ConfigOptionInfo("Period Handover is enabled", "When enabled, shows period-based handover option in cashier navigation menu, affecting fund transfer workflow.", OptionScope.APPLICATION));
        receiveTransferMetadata.addConfigOption(new ConfigOptionInfo("Completed Shift Handover is enabled", "When enabled, shows completed shift handover options in cashier navigation menu.", OptionScope.APPLICATION));
        receiveTransferMetadata.addConfigOption(new ConfigOptionInfo("Shift Excess Bills are enabled", "When enabled, allows recording and tracking of shift excess bills, affecting overall cashier workflow including fund transfer receiving.", OptionScope.APPLICATION));
        receiveTransferMetadata.addConfigOption(new ConfigOptionInfo("Recording Shift End Cash is Required Before Viewing Shift Reports", "When enabled, requires recording shift end cash before viewing shift reports, affecting the overall shift management workflow.", OptionScope.APPLICATION));
        receiveTransferMetadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access required to view the Config button and manage fund transfer receiving configurations", "Header facet: Config button visibility"));
        pageMetadataRegistry.registerPage(receiveTransferMetadata);
        PageMetadata cashierIndexMetadata = new PageMetadata();
        cashierIndexMetadata.setPagePath("cashier/index");
        cashierIndexMetadata.setPageName("Cashier Dashboard");
        cashierIndexMetadata.setDescription("Main cashier dashboard with navigation tabs for shift management, float management, income/expense, handover management, cash book, and reports");
        cashierIndexMetadata.setControllerClass("FinancialTransactionController");
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Legacy Handover is enabled", "When enabled, shows legacy handover options in the Shift Management tab including 'Handover (OLD)' and 'Handover Shift (OLD)' buttons.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Recording Shift End Cash is Required Before Viewing Shift Reports", "When enabled, shows 'Record Shift End Cash in Hand' button in the Shift Management tab for cash recording before report access.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Current Shift Handover is enabled", "When enabled, shows 'Handover Current Shift' button in the Shift Management tab for current shift handover functionality.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Period Handover is enabled", "When enabled, shows 'Handover By Period' button in the Shift Management tab for period-based handover functionality.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Completed Shift Handover is enabled", "When enabled, shows 'My Shifts' button in the Shift Management tab to view completed shift handovers.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Shift Excess Bills are enabled", "When enabled, shows 'Record Shift Excess' button in the Shift Management tab for tracking cash overages.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Lab Daily Summary Report - Legacy Method", "When enabled, shows the daily lab summary by department report button in the Reports tab using legacy reporting method.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Daily Lab Summmary By Department Report Menu Name", "Customizes the display text for the daily lab summary report button in the Reports tab. Default: 'Daily Lab Summmary By Department'", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Allow to Denomination for shift Starting Process", "When enabled, allows denomination entry during shift start process, affecting workflow from Shift Management tab.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Restrict Float Transfer Until Shift Start", "When enabled, restricts fund transfer operations until shift is started, affecting Float Management tab functionality.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Restrict Handover Until Shift Start", "When enabled, restricts handover operations until shift is started, affecting Handover Management tab functionality.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Enable Drawer Manegment", "When enabled, activates drawer management features affecting cash handling across all tabs (Float, Income/Expense, Handover Management).", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Select All Cash During Handover", "When enabled, automatically selects all cash payments during handover process accessible from Handover Management tab.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Select All Payments for Handovers", "When enabled, automatically selects all payments for handover when handover values have already been created, affecting Handover Management tab workflow.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Select all payments by default for Handing over of the shift.", "When enabled, selects all payments by default during shift handover process, affecting Handover Management tab operations.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Allow Handover with Unmatched Balance", "When enabled (default: true), handover proceeds regardless of balance differences or partial payment selection. When disabled, all collections must be selected and total handed over must match total collected within 0.01.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Patient Deposits are considered in handingover", "When enabled, includes patient deposit transactions in the handover process accessible from Handover Management tab.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Must Receive All Fund Transfers Before Closing Shift", "When enabled, prevents shift closure until all pending fund transfers are received, affecting all shift management operations.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Must Wait Until Other User Accepts All Fund Transfers Before Closing Shift", "When enabled, prevents shift closure until recipients accept all outgoing fund transfers, affecting shift management workflow.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Must Receive All Handovers Before Closing Shift", "When enabled, prevents shift closure until all pending handovers are received, affecting shift management operations.", OptionScope.APPLICATION));
        cashierIndexMetadata.addConfigOption(new ConfigOptionInfo("Must Wait Until Other User Accepts All Handovers Before Closing Shift", "When enabled, prevents shift closure until recipients accept all outgoing handovers, affecting shift management workflow.", OptionScope.APPLICATION));
        cashierIndexMetadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access required to view the Config button and manage cashier dashboard configurations", "Top of navigation panel: Config button visibility"));
        pageMetadataRegistry.registerPage(cashierIndexMetadata);
        PageMetadata shiftEndMetadata = new PageMetadata();
        shiftEndMetadata.setPagePath("cashier/shift_end_for_handover");
        shiftEndMetadata.setPageName("End Shift for Handover");
        shiftEndMetadata.setDescription("Shift end summary page displaying collected payments, transaction breakdown, and end shift functionality with handover preparation");
        shiftEndMetadata.setControllerClass("FinancialTransactionController");
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Allow Comment for Shift End", "When enabled, shows a comment input field in the shift end header allowing users to add notes to the shift end bill. Default: true", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Allow to Denomination for shift Ending Process", "When enabled, displays the denomination counting table and update functionality for cash reconciliation during shift ending.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Enable Drawer Manegment", "When enabled, drawer management features are active affecting cash handling and transaction tracking during shift ending.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Must Receive All Fund Transfers Before Closing Shift", "When enabled, users must receive all pending fund transfers before completing shift end. Affects the shift ending workflow validation.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Must Wait Until Other User Accepts All Fund Transfers Before Closing Shift", "When enabled, users must wait for recipients to accept all outgoing fund transfers before ending shift. Affects shift closure timing.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Must Receive All Handovers Before Closing Shift", "When enabled, users must receive all pending handovers before completing shift end. Validates handover completion before shift closure.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Must Wait Until Other User Accepts All Handovers Before Closing Shift", "When enabled, users must wait for recipients to accept all outgoing handovers before ending shift. Affects shift end authorization.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Require Handover Before Shift End", "When enabled, shift end is blocked until the total of all accepted handovers for the current shift matches the collection total within the configured tolerance (see 'Maximum Allowed Difference for Shift End Handover'). Shifts with no collections are unaffected. Default: false.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Allow Shift End Without Handover Acceptance", "Master override for hospitals that do not practice handover/float-transfer acceptance systematically. When enabled, a shift can be ended even when: a handover or float transfer has been created but not yet accepted by the recipient; a float transfer sent to this user has not yet been collected; the 'Must Receive/Wait ... Before Closing Shift' options would otherwise block; or the handed-over amount does not yet match collections ('Require Handover Before Shift End'). Informational warning messages are shown so the bypass is auditable. Default: false (strict mode — all of the above guards are enforced).", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Maximum Allowed Difference for Shift End Handover", "The maximum allowable difference (in currency units) between total collections and total handed-over amount before shift end is blocked. Default: 0.01.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Patient Deposits are considered in handingover", "When enabled, patient deposit transactions are included in the shift end payment summary and transaction breakdown tables.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for FUND_SHIFT_END_SUMMARY_BILL_FOR_HANDOVER", "Custom suffix to append to shift end summary bill numbers used by BillNumberGenerator during shift ending process.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Allow Handover with Unmatched Balance", "When enabled (default: true), handover proceeds regardless of balance differences or partial payment selection. When disabled, all collections must be selected and total handed over must match total collected within 0.01.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Recording Shift End Cash is Required Before Viewing Shift Reports", "When enabled, affects the overall shift ending workflow requiring cash recording steps before accessing reports from this page.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Shift Excess Bills are enabled", "When enabled, allows tracking of cash excess transactions that may be identified during the shift ending process.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Select All Cash During Handover", "When enabled, automatically selects all cash payments when transitioning from shift end to handover process.", OptionScope.APPLICATION));
        shiftEndMetadata.addConfigOption(new ConfigOptionInfo("Select All Payments for Handovers", "When enabled, automatically selects all payments when creating handover from shift end summary.", OptionScope.APPLICATION));
        shiftEndMetadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access required to view the Config button and manage shift end configurations", "Header facet: Config button visibility"));
        pageMetadataRegistry.registerPage(shiftEndMetadata);
        PageMetadata shiftEndPrintMetadata = new PageMetadata();
        shiftEndPrintMetadata.setPagePath("cashier/shift_end_print");
        shiftEndPrintMetadata.setPageName("Shift End Print");
        shiftEndPrintMetadata.setDescription("Print page for shift end summary showing cashier information, shift times, total values, and payment collection details");
        shiftEndPrintMetadata.setControllerClass("FinancialTransactionController");
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Select All Cash During Handover", "When enabled, all cash payments are automatically selected for handover. This affects how cash values are calculated and displayed in the shift end summary.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Enable Drawer Manegment", "When enabled, drawer management features are active for cash handling and shift management. Affects cash calculation logic shown in shift summaries.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Allow Handover with Unmatched Balance", "When enabled (default: true), handover proceeds regardless of balance differences or partial payment selection. When disabled, all collections must be selected and total handed over must match total collected within 0.01.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Patient Deposits are considered in handingover", "When enabled, patient deposit transactions are included in the shift handover process and reflected in payment collection summaries.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Select All Payments for Handovers", "When enabled, all payments are automatically selected for handover. Affects which payment values are included in shift end calculations.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Select all payments by default for Handing over of the shift.", "When enabled, all payments are selected by default during shift handover. Affects the comprehensive payment collection display.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Restrict Float Transfer Until Shift Start", "When enabled, users cannot create fund transfers until they have started their shift. Affects the validation logic for shift operations displayed.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Restrict Handover Until Shift Start", "When enabled, users cannot perform handovers until they have started their shift. Affects shift completion validation shown in summaries.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Allow to Denomination for shift Starting Process", "When enabled, cashiers can enter denomination details when starting their shift. Affects the detail level available for shift summaries.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Must Receive All Fund Transfers Before Closing Shift", "When enabled, users must receive all pending fund transfers before they can close their shift. Affects shift completion status validation.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Must Wait Until Other User Accepts All Fund Transfers Before Closing Shift", "When enabled, users must wait for recipients to accept all fund transfers before closing their shift. Affects final shift closure validation.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Must Receive All Handovers Before Closing Shift", "When enabled, users must receive all pending handovers before they can close their shift. Affects shift completion validation and summary status.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Must Wait Until Other User Accepts All Handovers Before Closing Shift", "When enabled, users must wait for recipients to accept all handovers before closing their shift. Affects final closure validation shown in summaries.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Restrict Fund Transfer When Incoming Fund Transfers Exist", "When enabled, users cannot create new fund transfers when they have pending incoming transfers. Affects operational status displayed in shift summaries.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Restrict Fund Transfer When Incoming Handovers Exist", "When enabled, users cannot create fund transfers when they have pending incoming handovers. Affects workflow validation shown in summaries.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Restrict Fund Transfer When Outgoing Fund Transfers Exist", "When enabled, users cannot create additional fund transfers when they have pending outgoing transfers. Affects operational restrictions displayed.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Restrict Fund Transfer When Outgoing Handovers Exist", "When enabled, users cannot create fund transfers when they have pending outgoing handovers. Affects validation logic shown in shift summaries.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Restrict Handover When Incoming Fund Transfers Exist", "When enabled, users cannot perform handovers when they have pending incoming fund transfers. Affects handover completion status displayed.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Restrict Handover When Incoming Handovers Exist", "When enabled, users cannot perform handovers when they have pending incoming handovers. Affects handover validation shown in summaries.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Restrict Handover When Outgoing Fund Transfers Exist", "When enabled, users cannot perform handovers when they have pending outgoing fund transfers. Affects operational status validation displayed.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Restrict Handover When Outgoing Handovers Exist", "When enabled, users cannot perform handovers when they have pending outgoing handovers. Affects final handover completion status shown.", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for FUND_SHIFT_START_BILL", "Custom suffix to append to fund shift start bill numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly)", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for FUND_SHIFT_END_BILL", "Custom suffix to append to fund shift end bill numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly)", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for FUND_SHIFT_HANDOVER_CREATE", "Custom suffix to append to fund shift handover creation bill numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly)", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for FUND_SHIFT_HANDOVER_ACCEPT", "Custom suffix to append to fund shift handover acceptance bill numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly)", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for FUND_SHIFT_END_CASH_RECORD", "Custom suffix to append to fund shift end cash record bill numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly)", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for FUND_TRANSFER_BILL", "Custom suffix to append to fund transfer bill numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly)", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for FUND_TRANSFER_RECEIVED_BILL", "Custom suffix to append to fund transfer received bill numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly)", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for FUND_DEPOSIT_BILL", "Custom suffix to append to fund deposit bill numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly)", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for SUPPLEMENTARY_INCOME", "Custom suffix to append to supplementary income bill numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly)", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for OPERATIONAL_EXPENSES", "Custom suffix to append to operational expense bill numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly)", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for FUND_SHIFT_COMPONANT_HANDOVER_CREATE", "Custom suffix to append to fund shift component handover creation bill numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly)", OptionScope.APPLICATION));
        shiftEndPrintMetadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access required to view the Config button and manage page configurations", "Header facet: Config button visibility for shift end print page"));
        pageMetadataRegistry.registerPage(shiftEndPrintMetadata);
    }

    public boolean isSelectedBillACancellationBill() {
        return com.divudi.adapters.out.legacy.core.util.CancellationBillCheck.isCancellationBill(selectedBill);
    }

    public boolean isFundTransferBillToCancelACancellationBill() {
        return com.divudi.adapters.out.legacy.core.util.CancellationBillCheck.isCancellationBill(fundTransferBillToCancel);
    }
}
