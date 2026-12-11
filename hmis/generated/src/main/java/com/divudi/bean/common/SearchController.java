package com.divudi.bean.common;

import org.springframework.web.context.annotation.SessionScope;
import com.itextpdf.text.*;

import com.divudi.adapters.out.legacy.bean.cashTransaction.CashBookEntryController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerEntryController;
import com.divudi.bean.channel.ChannelReportController;
import com.divudi.bean.channel.ChannelSearchController;
import com.divudi.adapters.out.legacy.bean.channel.analytics.ReportTemplateController;
import com.divudi.adapters.out.legacy.bean.hr.StaffController;
import com.divudi.adapters.out.legacy.bean.opd.OpdBillController;
import com.divudi.adapters.out.legacy.bean.pharmacy.GrnReturnWorkflowController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyBillSearch;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyPreSettleController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyReturnwithouttresing;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleBhtController;
import com.divudi.domain.core.data.BillCategory;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillFinanceType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.InstitutionType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.PaymentStatus;
import com.divudi.domain.core.data.PaymentType;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.domain.core.data.ServiceType;
import com.divudi.domain.core.data.TokenType;
import com.divudi.domain.core.data.analytics.ReportTemplateType;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.core.data.dto.BillListReportDTO;
import com.divudi.core.data.dto.OpdBillItemDTO;
import com.divudi.core.data.dto.OpdSaleSummaryDTO;
import com.divudi.core.data.dto.PharmacyAdjustmentBillItemDTO;
import com.divudi.adapters.out.legacy.core.data.dto.PharmacyBhtIssueRequestDTO;
import com.divudi.adapters.out.legacy.core.data.dto.PharmacyBhtIssuedBillDTO;
import com.divudi.core.data.dto.PharmacyCashierPreBillSearchDTO;
import com.divudi.domain.core.data.dto.PharmacyGrnSummaryDTO;
import com.divudi.core.data.dto.PharmacyItemPurchaseDTO;
import com.divudi.core.data.dto.PharmacyPreBillSearchDTO;
import com.divudi.core.data.dto.PharmacyPurchaseOrderDTO;
import com.divudi.core.data.dto.PharmacyTransferIssuedListDTO;
import com.divudi.core.data.dto.PharmacyTransferReceivedListDTO;
import com.divudi.core.data.dto.PharmacyTransferRequestIssueDTO;
import com.divudi.core.data.dto.PharmacyTransferRequestListDTO;
import com.divudi.core.data.dto.channel.ChannelIncomeDTO;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.data.reports.CashierReports;
import com.divudi.core.data.reports.FinancialReport;
import com.divudi.core.data.reports.ProfessionalPaymentReport;
import com.divudi.core.data.reports.Report.ChannelBillSearch;
import com.divudi.core.data.reports.Report.ChannelIncomeReport;
import com.divudi.core.data.reports.Report.OpdBillSearch;
import com.divudi.core.entity.AgentHistory;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BillSession;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.ServiceSession;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.Token;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.cashTransaction.CashBookEntry;
import com.divudi.core.entity.cashTransaction.Drawer;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.adapters.out.legacy.core.facade.AgentHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.BillSessionFacade;
import com.divudi.adapters.out.legacy.core.facade.CategoryFacade;
import com.divudi.adapters.out.legacy.core.facade.DrawerFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientReportFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmaceuticalBillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.core.facade.TokenFacade;
import com.divudi.core.light.common.BillLight;
import com.divudi.core.light.common.BillSummaryRow;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.ChannelService;
import com.divudi.adapters.out.legacy.service.PatientInvestigationService;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.Serializable;
import java.lang.reflect.Field;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.stream.Collectors;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.adapters.out.legacy.bean.common.AuditEventApplicationController;
import com.divudi.adapters.out.legacy.bean.common.OpdPreSettleController;
import com.divudi.adapters.out.legacy.bean.common.PdfController;
import com.divudi.adapters.out.legacy.bean.common.ReportTimerController;
import com.divudi.adapters.out.legacy.bean.common.TokenController;
import com.divudi.adapters.out.legacy.bean.common.TransferController;

// TODO(field: ui_component_library_type_not_emitted: downloadingExcel: StreamedContent)
// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(field: ui_component_library_type_not_emitted: fileForDownload: StreamedContent)
// TODO(field: ui_component_library_type_not_emitted: fileBillsAndBillItemsForDownload: StreamedContent)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class SearchController implements Serializable {

    public SearchController() {
    }

    private static final Logger logger = LoggerFactory.getLogger(SearchController.class);

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private AgentHistoryFacade agentHistoryFacade;

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private BillSessionFacade billSessionFacade;

    @Autowired
    @Lazy
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private PatientReportFacade patientReportFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private TokenFacade tokenFacade;

    @Autowired
    @Lazy
    private DrawerFacade drawerFacade;

    @Autowired
    @Lazy
    private BillService billService;

    @Autowired
    @Lazy
    private PatientInvestigationService patientInvestigationService;

    @Autowired
    @Lazy
    private ReportTimerController reportTimerController;

    @Autowired
    @Lazy
    private PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade;

    @Autowired
    @Lazy
    private CategoryFacade categoryFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Inject
    private BillBeanController billBean;

    @Inject
    private BillController billController;

    @Inject
    private SessionController sessionController;

    @Inject
    private TransferController transferController;

    @Inject
    private PharmacySaleBhtController pharmacySaleBhtController;

    @Inject
    private AuditEventApplicationController auditEventApplicationController;

    @Inject
    private OpdPreSettleController opdPreSettleController;

    @Inject
    private PharmacyPreSettleController pharmacyPreSettleController;

    @Inject
    private DepartmentController departmentController;

    @Inject
    private BillSearch billSearch;

    @Inject
    private PharmacyBillSearch pharmacyBillSearch;

    @Inject
    private OpdBillController opdBillController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private ChannelSearchController channelSearchController;

    @Inject
    private ReportTemplateController reportTemplateController;

    @Inject
    private CashBookEntryController cashBookEntryController;

    @Inject
    private ExcelController excelController;

    @Inject
    private PdfController pdfController;

    @Inject
    private DrawerEntryController drawerEntryController;

    @Inject
    private DrawerController drawerController;

    @Inject
    private EnumController enumController;

    @Inject
    private StaffController staffController;

    @Inject
    private PharmacyController pharmacyController;

    @Inject
    private GrnReturnWorkflowController grnReturnWorkflowController;

    @Inject
    private PharmacyReturnwithouttresing pharmacyReturnwithouttresing;

    private String visitType;

    private String methodType;

    private boolean printPreview = false;

    private Category category;

    private ReportTemplateType reportTemplateType;

    private SearchKeyword searchKeyword;

    private Date fromDate;

    private Date toDate;

    private Long startBillId;

    private Long endBillId;

    private WebUser webUser;

    private String backLink;

    private int maxResult = 50;

    private BillType billType;

    private BillTypeAtomic billTypeAtomic;

    private List<BillTypeAtomic> selectedPharmacyAdjustmentTypes = new ArrayList<>();

    private PaymentMethod paymentMethod;

    private List<PaymentMethod> paymentMethods;

    private double allCashierSummaryGrandTotal;

    private double allCashierSummaryCollectionTotal;

    private double allCashierSummaryExcludedTotal;

    private List<PaymentMethod> allCashierCollectionIncludedMethods = new ArrayList<>();

    private List<PaymentMethod> allCashierCollectionExcludedMethods = new ArrayList<>();

    private List<PaymentMethod> nonCreditPaymentMethods;

    private List<PaymentMethod> creditPaymentMethods;

    private List<Bill> bills;

    private List<Bill> filteredBills;

    private List<BillListReportDTO> billListReportDtos;

    private List<PharmacyPreBillSearchDTO> preBillSearchDtos;

    private List<PharmacyBhtIssueRequestDTO> bhtIssueRequestRows;

    private List<PharmacyCashierPreBillSearchDTO> cashierPreBillSearchDtos;

    private Map<Long, List<PharmacyPreBillSearchDTO>> returnBillsByParentBillId;

    private List<PharmacyTransferRequestListDTO> transferRequestDtos;

    private List<PharmacyTransferRequestListDTO> transferRequestApprovalSearchDtos;

    private List<PharmacyTransferRequestListDTO> transferRequestsToApproveDtos;

    private List<PharmacyTransferIssuedListDTO> transferIssuedListDtos = new ArrayList<>();

    private List<PharmacyItemPurchaseDTO> disposalIssueBillDtos;

    private List<PharmacyItemPurchaseDTO> disposalIssueBillItemDtos;

    private List<PharmacyAdjustmentBillItemDTO> pharmacyAdjustmentBillItemDtos;

    private List<PharmacyPurchaseOrderDTO> pharmacyPurchaseOrderDtos;

    private List<Payment> payments;

    private List<BillLight> billLights;

    private List<BillSummaryRow> billSummaryRows;

    private List<Bill> selectedBills;

    private List<Bill> aceptPaymentBills;

    private List<BillFee> billFees;

    private List<BillFee> billFeesDone;

    private List<BillItem> billItems;

    private List<PatientInvestigation> patientInvestigations;

    private List<PharmaceuticalBillItem> pharmaceuticalBillItems;

    private List<PatientReport> patientReports;

    private List<PatientInvestigation> patientInvestigationsSigle;

    private BillClassType billClassType;

    private String selectedOpdPackageBillSelector;

    private List<String> OpdPackageBillSelector;

    private ReportTemplateRow selectedChannelBookingBillRow;

    private Long selectedRequestId;

    private Bill selectedRequest;

    String settledBillType;

    private int activeIndexForDisbursement;

    private Date appointmentFromDate;

    private Date appointmentToDate;

    private Bill cancellingIssueBill;

    private Bill bill;

    private Speciality speciality;

    private PatientEncounter patientEncounter;

    private Staff staff;

    private Item item;

    private Item billSearchItem;

    private String billSearchItemName;

    private String billSearchItemCode;

    private double dueTotal;

    private double doneTotal;

    private double netTotal;

    private double totalBillCount;

    private double grossTotal;

    private double discount;

    private ServiceSession selectedServiceSession;

    private Staff currentStaff;

    private String mrnNo;

    private List<BillItem> billItem;

    private List<PatientInvestigation> userPatientInvestigations;

    private String menuBarSearchText;

    private String smsText;

    private String uniqueSmsText;

    private boolean channelingPanelVisible;

    private boolean pharmacyPanelVisible;

    private boolean opdPanelVisible;

    private boolean inwardPanelVisible;

    private boolean labPanelVisile;

    private boolean patientPanelVisible;

    private ReportKeyWord reportKeyWord;

    private List<Bill> channellingBills;

    private List<BillSession> billSessions;

    private List<Bill> opdBills;

    private List<Bill> pharmacyBills;

    private List<Admission> admissions;

    private List<PatientInvestigation> pis;

    private List<Patient> patients;

    private List<String> telephoneNumbers;

    private List<String> selectedTelephoneNumbers;

    private List<PharmacyAdjustmentRow> pharmacyAdjustmentRows;

    private BillSession selectedBillSession;

    private Institution creditCompany;

    private Institution otherInstitution;

    private Institution institution;

    private Department department;

    private List<Bill> prescreptionBills;

    private Department fromDepartment;

    private Department toDepartment;

    private Institution fromInstitution;

    private Institution toInstitution;

    private int manageListIndex;

    private Patient patient;

    private Institution dealer;

    private List<Bill> grnBills;

    private Bill currentBill;

    private Long currentBillId;

    private Long barcodeIdLong;

    private Date maxDate;

    private double cashTotal;

    private double cardTotal;

    private double chequeTotal;

    private double slipTotal;

    private double totalOfOtherPayments;

    private double billCount;

    private Token token;

    private int managePaymentIndex = -1;

    private int manageOpdPaymentIndex = -1;

    private int manageCreditCompanyPaymentIndex = -1;

    private double hosTotal;

    private double staffTotal;

    private double discountTotal;

    private double amountTotal;

    private boolean duplicateBillView;

    private ReportTemplateRowBundle bundle;

    private ReportTemplateRowBundle bundleBillItems;

    private List<OpdSaleSummaryDTO> opdSaleSummaryDtos;

    private List<OpdBillItemDTO> opdBillItemDtos;

    private List<OpdBillItemDTO> labBillItemSearchDtos;

    private List<CashBookEntry> cashBookEntries;

    private Institution site;

    private Institution toSite;

    private String dateBasis = "createdAt";

    private List<Drawer> drawerList;

    private Drawer selectedDrawer;

    private int opdAnalyticsIndex;

    private String searchType;

    private String reportType;

    private boolean withProfessionalFee;

    private boolean showLoggedDepartmentOnly;

    private Drawer drawer;

    private Department serviceDepartment;

    private Department billedDepartment;

    private List<Staff> staffListBySpeciality;

    List<billsWithbill> withbills;

    double netTotalValue;

    double totalPaying;

    double total;

    double totalOnHold;

    @Inject
    private TokenController tokenController;

    private Map<String, Object> opdBillsSearchCriteria;

    private Map<String, Object> channelBillsSearchCriteria;

    private boolean filterChannelBillsByAppointmentDate;

    private boolean filterChannelBillsByBilledDate;

    private List<Department> departments;

    private boolean cancelled = false;

    private boolean refunded = false;

    @Autowired
    @Lazy
    private ChannelService channelService;

    private static final int INWARD_BILL_SEARCH_MAX_RESULTS = 1000;

    private boolean inwardBillSearchTruncated;

    private List<ChannelIncomeDTO> agentBookings;

    private String bookingType;

    private Map<String, Object> channelIncomeReportSC;

    boolean paginator = true;

    int rows = 20;
    // TODO(methods_dropped_legacy_signature: getFile, setFile, getPharmacyAdjustmentTypeSelectItems, getDownloadingExcel, setDownloadingExcel, getFileForDownload, getFileBillsAndBillItemsForDownload, getFileForBillsAndBillItemsForDownload, getBundleAsPdf, getDailyReturnBundleAsPdf, getWhtReportAsPdf, getOpdProfessionalFeePaymentsAsPdf, getOpdProfessionalPaymentsAsPdf, getShiftEndSummaryReportAsPdf, getWhtReportAsExcel, getOpdProfessionalFeePaymentsAsExcel, getOpdProfessionalPaymentsAsExcel, getDailyReturnBundleAsExcel, getBundleAsExcel, getShiftEndSummaryReportAsExcel, getChannelBillsAsExcel, getChannelIncomeReportAsPdf, getChannelIncomeReportAsExcel, getOpdBillsAsExcel)

    public String getSettledBillType() {
        return settledBillType;
    }

    public void setSettledBillType(String settledBillType) {
        this.settledBillType = settledBillType;
    }

    public ReportTemplateRow getSelectedChannelBookingBillRow() {
        return selectedChannelBookingBillRow;
    }

    public void setSelectedChannelBookingBillRow(ReportTemplateRow selectedChannelBookingBillRow) {
        this.selectedChannelBookingBillRow = selectedChannelBookingBillRow;
    }

    public void handleChannelBillRowClick() {
        if (selectedChannelBookingBillRow == null || selectedChannelBookingBillRow.getBill() == null) {
            return;
        }

        if (selectedChannelBookingBillRow.getBill() instanceof CancelledBill) {
            for (ReportTemplateRow r : bundle.getReportTemplateRows()) {
                if (r.getBill() != null
                        && r.getBill().getCancelledBill() != null
                        && r.getBill().getCancelledBill().equals(selectedChannelBookingBillRow.getBill())) {
                    this.selectedChannelBookingBillRow = r;
                    break;
                }
            }
        } else if (selectedChannelBookingBillRow.getBill() instanceof RefundBill) {
            for (ReportTemplateRow r : bundle.getReportTemplateRows()) {
                if (r.getBill() != null && r.getBill().getRefundedBill() != null && r.getBill().getRefundedBill().equals(selectedChannelBookingBillRow.getBill())) {
                    this.selectedChannelBookingBillRow = r;
                    break;
                }
            }
        }
    }

    public String navigateToBillCountList() {
        fromDate = CommonFunctions.getStartOfMonth(new Date());
        toDate = CommonFunctions.getEndOfMonth(new Date());
        return "/analytics/bill_count_list?faces-redirect=true";
    }

    public String navigateToReturnReceivedGoods() {
        grnReturnWorkflowController.setActiveIndex(2);
        searchKeyword = new SearchKeyword();
        bills = new ArrayList<>();
        return "/pharmacy/pharmacy_grn_list_for_return?faces-redirect=true";
    }

    public String navigateToPharmacyReturnWithoutReceipt() {
        pharmacyReturnwithouttresing.resetAll();
        return "/pharmacy/pharmacy_return_withouttresing?faces-redirect=true";
    }

    public String navigateToMyDepartmentAllCashierSummary() {
        department = sessionController.getDepartment();
        institution = sessionController.getInstitution();
        site = sessionController.getDepartment().getSite();
        webUser = null;
        return "/cashier/my_department_all_cashier_summary?faces-redirect=true";
    }

    public String navigateToUserDrawerDashboard() {
        Drawer d = drawerController.getUsersDrawer(drawer.getDrawerUser());
        drawerController.setCurrent(d);
        return "/admin/users/drawer?faces-redirect=true";
    }

    public String navigateToDrawerHistory() {
        drawerEntryController.findAllUsersDrawerDetails();
        return "/reports/financialReports/all_users_drawer_history?faces-redirect=true";
    }

    public String navigateToPettyCashBillApprove() {
        createPettyCashToApproveTable();
        return "/petty_cash_bill_to_approve?faces-redirect=true";
    }

    public String navigateToPettyCashCancelBillApprove() {
        createPettyApproveTable();
        return "/petty_cash_cancel_bill_to_approve?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:setBill)
    public String navigateTobill(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateTobill — see lower::lir's module docs");
    }

    public String navigateToAllFinancialTransactionSummary() {
        billSummaryRows = null;
        return "/analytics/all_financial_transaction_summary?faces-redirect=true";
    }

    public String navigateToUserFinancialTransactionSummaryByBill() {
        billSummaryRows = null;
        return "/analytics/user_financial_transaction_summary_by_bill?faces-redirect=true";
    }

    public String navigateToAllFinancialTransactionSummaryCashier() {
        billSummaryRows = null;
        return "/analytics/all_financial_transaction_summary_by_user?faces-redirect=true";
    }

    public String navigateToFinancialTransactionSummaryPaymentMethod() {
        institution = sessionController.getInstitution();
        department = null;
        billSummaryRows = null;
        return "/analytics/financial_transaction_summary_PaymentMethod?faces-redirect=true";
    }

    public String navigateToAddToStockBillList() {
        printPreview = false;
        bills = null;
        return "/pharmacy/pharmacy_add_to_stock_search_bill?faces-redirect=true";
    }

    public String navigateToFinancialTransactionSummaryByUsers() {
        institution = sessionController.getInstitution();
        department = null;
        billSummaryRows = null;
        return "/analytics/financial_transaction_summary_Users?faces-redirect=true";
    }

    public String navigateToFinancialTransactionSummaryByUserPayment() {
        departments = departmentController.getInstitutionDepatrments(sessionController.getInstitution());
        billSummaryRows = null;
        return "/analytics/financial_transaction_summary_Users_PaymentMethod?faces-redirect=true";
    }

    public String navigateToWhtReport() {
        reportType = "individualReceipts";
        return "/reports/financialReports/wht?faces-redirect=true";
    }

    public String navigateToFinancialTransactionSummaryByDepartment() {
        department = sessionController.getDepartment();
        billSummaryRows = null;
        departments = departmentController.getInstitutionDepatrments(sessionController.getInstitution());
        return "/analytics/financial_transaction_summary_Department?faces-redirect=true";
    }

    public void clearBillList() {
        if (bills == null) {
            return;
        } else {
            bills = new ArrayList<>();
        }
    }

    public void findBillcount() {
        if (configOptionApplicationController.getBooleanValueByKey("Calculating bill count using the item in bills", true)) {
            findBillcountUsingBillItem();
        } else {
            findBillcountUsingBills();
        }
    }

    public void findBillcountUsingBills() {
        String sql;
        List<BillTypeAtomic> billTypeAtomic = new ArrayList<>();
        //OPD Types
        billTypeAtomic.add(BillTypeAtomic.OPD_BILL_WITH_PAYMENT);
//        billTypeAtomic.add(BillTypeAtomic.OPD_BILL_CANCELLATION);
//        billTypeAtomic.add(BillTypeAtomic.OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        billTypeAtomic.add(BillTypeAtomic.OPD_BILL_REFUND);
        //Package Types
        billTypeAtomic.add(BillTypeAtomic.PACKAGE_OPD_BILL_WITH_PAYMENT);
//        billTypeAtomic.add(BillTypeAtomic.PACKAGE_OPD_BILL_CANCELLATION);
//        billTypeAtomic.add(BillTypeAtomic.PACKAGE_OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        billTypeAtomic.add(BillTypeAtomic.PACKAGE_OPD_BILL_REFUND);
        //CC Types
        billTypeAtomic.add(BillTypeAtomic.CC_BILL);
//        billTypeAtomic.add(BillTypeAtomic.CC_BILL_CANCELLATION);
        billTypeAtomic.add(BillTypeAtomic.CC_BILL_REFUND);
        //Pharmacy Types
        billTypeAtomic.add(BillTypeAtomic.PHARMACY_RETAIL_SALE);
        billTypeAtomic.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER);
//        billTypeAtomic.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED);
        billTypeAtomic.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS);
        billTypeAtomic.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_REFUND);

        billTypeAtomic.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE);
//        billTypeAtomic.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION);
        billTypeAtomic.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN);
        billTypeAtomic.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE);
//        billTypeAtomic.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION);
        billTypeAtomic.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN);

        //Pharmacy Types
        billTypeAtomic.add(BillTypeAtomic.INWARD_FINAL_BILL);
        billTypeAtomic.add(BillTypeAtomic.INWARD_SERVICE_BILL);
//        billTypeAtomic.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION);
//        billTypeAtomic.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        billTypeAtomic.add(BillTypeAtomic.INWARD_SERVICE_BILL_REFUND);

        billTypeAtomic.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD);
        billTypeAtomic.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN);

        bundle = new ReportTemplateRowBundle();

        Long mainRowCount = 1L;

        for (BillTypeAtomic atomic : billTypeAtomic) {
            Map temMap = new HashMap();
            sql = "select new com.divudi.core.light.common.BillLight( b.billTypeAtomic, count(b) )"
                    + " from Bill b where "
                    + " b.createdAt between :fromDate and :toDate "
                    + " and b.cancelled=false "
                    + " and b.billTypeAtomic =:billTypes ";

            if (institution != null) {
                sql += " and b.institution =:ins";
                temMap.put("ins", getInstitution());
            }
            if (site != null) {
                sql += " and b.department.site =:site";
                temMap.put("site", getSite());
            }
            if (department != null) {
                sql += " and b.department =:dept";
                temMap.put("dept", getDepartment());
            }
            if (toInstitution != null) {
                sql += " and b.toInstitution =:toIns";
                temMap.put("toIns", getToInstitution());
            }
            if (toSite != null) {
                sql += " and b.toDepartment.site =:toSite";
                temMap.put("toSite", getToSite());
            }
            if (toDepartment != null) {
                sql += " and b.toDepartment =:toDept";
                temMap.put("toDept", getToDepartment());
            }

            sql += " group by b.billTypeAtomic";
            temMap.put("toDate", getToDate());
            temMap.put("fromDate", getFromDate());
            temMap.put("billTypes", atomic);
            List<BillLight> mainBills = getBillFacade().findLightsByJpql(sql, temMap, TemporalType.TIMESTAMP);

            if (mainBills == null) {
                continue;
            }

            for (BillLight mainBill : mainBills) {
                ReportTemplateRow mainBillRow = new ReportTemplateRow();
                mainBillRow.setRowType("MainRow");
                mainBillRow.setCounter(mainRowCount);
                mainBillRow.setBillTypeAtomic(mainBill.getBillTypeAtomic());
                mainBillRow.setCategoryCount(mainBill.getCount());
                bundle.getReportTemplateRows().add(mainBillRow);
                mainRowCount++;
            }

            Map params = new HashMap();

            String jpql = "select new com.divudi.core.light.common.BillLight( b.toDepartment, count(b) )"
                    + " from Bill b where "
                    + " b.createdAt between :fromDate and :toDate "
                    + " and b.billTypeAtomic =:billTypes "
                    + " and b.cancelled=false "
                    + " and b.toDepartment is not null";
            if (institution != null) {
                jpql += " and b.institution =:ins";
                params.put("ins", getInstitution());
            }
            if (site != null) {
                jpql += " and b.department.site =:site";
                params.put("site", getSite());
            }
            if (department != null) {
                jpql += " and b.department =:dept";
                params.put("dept", getDepartment());
            }
            if (toInstitution != null) {
                jpql += " and b.toInstitution =:toIns";
                params.put("toIns", getToInstitution());
            }
            if (toSite != null) {
                jpql += " and b.toDepartment.site =:toSite";
                params.put("toSite", getToSite());
            }
            if (toDepartment != null) {
                jpql += " and b.toDepartment =:toDept";
                params.put("toDept", getToDepartment());
            }

            jpql += " group by b.toDepartment";
            params.put("toDate", getToDate());
            params.put("fromDate", getFromDate());
            params.put("billTypes", atomic);
            List<BillLight> subBills = getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);

            if (subBills == null) {
                continue;
            }

            Long subRowCount = 1L;
            for (BillLight subBill : subBills) {
                ReportTemplateRow subBillsrow = new ReportTemplateRow();
                subBillsrow.setRowType("SubRow");
                subBillsrow.setCounter(subRowCount);
                subBillsrow.setToDepartment(subBill.getToDpartment());
                subBillsrow.setCategoryCount(subBill.getCount());
                bundle.getReportTemplateRows().add(subBillsrow);
                subRowCount++;
            }

        }
    }

    public void findBillcountUsingBillItem() {
        String sql;
        List<BillTypeAtomic> billTypeAtomic = new ArrayList<>();
        //OPD Types
        billTypeAtomic.add(BillTypeAtomic.OPD_BILL_WITH_PAYMENT);
//        billTypeAtomic.add(BillTypeAtomic.OPD_BILL_CANCELLATION);
//        billTypeAtomic.add(BillTypeAtomic.OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        billTypeAtomic.add(BillTypeAtomic.OPD_BILL_REFUND);
        //Package Types
        billTypeAtomic.add(BillTypeAtomic.PACKAGE_OPD_BILL_WITH_PAYMENT);
//        billTypeAtomic.add(BillTypeAtomic.PACKAGE_OPD_BILL_CANCELLATION);
//        billTypeAtomic.add(BillTypeAtomic.PACKAGE_OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        billTypeAtomic.add(BillTypeAtomic.PACKAGE_OPD_BILL_REFUND);
        //CC Types
        billTypeAtomic.add(BillTypeAtomic.CC_BILL);
//        billTypeAtomic.add(BillTypeAtomic.CC_BILL_CANCELLATION);
        billTypeAtomic.add(BillTypeAtomic.CC_BILL_REFUND);
        //Pharmacy Types
        billTypeAtomic.add(BillTypeAtomic.PHARMACY_RETAIL_SALE);
        billTypeAtomic.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER);
//        billTypeAtomic.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED);
        billTypeAtomic.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS);
        billTypeAtomic.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_REFUND);

        billTypeAtomic.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE);
//        billTypeAtomic.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION);
        billTypeAtomic.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN);
        billTypeAtomic.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE);
//        billTypeAtomic.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION);
        billTypeAtomic.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN);

        //Pharmacy Types
        billTypeAtomic.add(BillTypeAtomic.INWARD_FINAL_BILL);
        billTypeAtomic.add(BillTypeAtomic.INWARD_SERVICE_BILL);
//        billTypeAtomic.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION);
//        billTypeAtomic.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        billTypeAtomic.add(BillTypeAtomic.INWARD_SERVICE_BILL_REFUND);

        billTypeAtomic.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD);
        billTypeAtomic.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN);

        bundle = new ReportTemplateRowBundle();

        Long mainRowCount = 1L;

        for (BillTypeAtomic atomic : billTypeAtomic) {
            Map temMap = new HashMap();
            sql = "select new com.divudi.core.data.ReportTemplateRow(bi.item.department, b.billTypeAtomic, count(b) )"
                    + " from BillItem bi "
                    + " Join bi.bill b"
                    + " where "
                    + " b.createdAt between :fromDate and :toDate "
                    + " and b.cancelled=false "
                    + " and b.billTypeAtomic =:billTypes ";

            if (institution != null) {
                sql += " and b.institution =:ins";
                temMap.put("ins", institution);
            }
            if (site != null) {
                sql += " and b.department.site =:site";
                temMap.put("site", site);
            }
            if (department != null) {
                sql += " and b.department =:dept";
                temMap.put("dept", department);
            }
            if (toInstitution != null) {
                sql += " and b.toInstitution =:toIns";
                temMap.put("toIns", toInstitution);
            }
            if (toSite != null) {
                sql += " and b.toDepartment.site =:toSite";
                temMap.put("toSite", toSite);
            }
            if (toDepartment != null) {
                sql += " and b.toDepartment =:toDept";
                temMap.put("toDept", toDepartment);
            }

            sql += " group by bi.item.department, b.billTypeAtomic";
            temMap.put("toDate", getToDate());
            temMap.put("fromDate", getFromDate());
            temMap.put("billTypes", atomic);
            List<ReportTemplateRow> mainBills = (List<ReportTemplateRow>) getBillFacade().findLightsByJpql(sql, temMap, TemporalType.TIMESTAMP);

            if (mainBills == null) {
                continue;
            }

            bundle.getReportTemplateRows().addAll(mainBills);
        }
    }

    public Bill searchBillFromTokenId(Long currentTokenId) {
        if (currentTokenId == null) {
            JsfUtil.addErrorMessage("Enter Correct Bill Number !");
            return null;
        }
        String sql = ("SELECT t.bill FROM Token t " + "WHERE t.retired = false ") + "AND t.id = :tid";
        HashMap<String, Object> hm = new HashMap<>();
        hm.put("tid", currentTokenId);
        return getBillFacade().findFirstByJpql(sql, hm);
    }

    public Token searchTokenFromTokenId(Long currentTokenId) {
        if (currentTokenId == null) {
            JsfUtil.addErrorMessage("Enter Correct Bill Number !");
            return null;
        }
        String sql = ("SELECT t FROM Token t " + "WHERE t.retired = false ") + "AND t.id = :tid";
        HashMap<String, Object> hm = new HashMap<>();
        hm.put("tid", currentTokenId);
        return tokenFacade.findFirstByJpql(sql, hm);
    }

    public Bill searchBillFromBillId(Long currentTokenId) {
        if (currentTokenId == null) {
            JsfUtil.addErrorMessage("Enter Correct Bill Number !");
            return null;
        }
        String sql = ((" SELECT b " + " FROM Bill b ") + " WHERE b.retired = false ") + "AND b.id = :bid";
        HashMap<String, Object> hm = new HashMap<>();
        hm.put("bid", currentTokenId);
        return getBillFacade().findFirstByJpql(sql, hm);
    }

    public String settleBillByBarcode() {
        currentBill = searchBillFromBillId(barcodeIdLong);
        if (currentBill == null) {
            currentBill = searchBillFromTokenId(barcodeIdLong);
            opdPreSettleController.setToken(searchTokenFromTokenId(barcodeIdLong));
        }
        String action;
        if (currentBill == null) {
            JsfUtil.addErrorMessage("No Bill Found");
            return "";
        }
        if (currentBill.isPaid()) {
            JsfUtil.addErrorMessage("Error : Bill is Already Paid");
            return " ";
        }
        action = toSettle(currentBill);
        return action;
    }

    public String toSettle(Bill preBill) {
        if (preBill == null) {
            JsfUtil.addErrorMessage("No Such Prebill");
            return "";
        }
        String sql = "Select b from "
                + " BilledBill b"
                + " where b.referenceBill=:bil"
                + " and b.retired=false "
                + " and b.cancelled=false ";
        HashMap hm = new HashMap();
        hm.put("bil", preBill);
        Bill b = getBillFacade().findFirstByJpql(sql, hm);

        if (b != null) {
            JsfUtil.addErrorMessage("Allready Paid");
            return "";
        }

        if (preBill.getBillTypeAtomic() != null) {
            BillTypeAtomic bta = preBill.getBillTypeAtomic();
            switch (bta) {
                case OPD_BATCH_BILL_TO_COLLECT_PAYMENT_AT_CASHIER:
                    return opdPreSettleController.toSettle(preBill);
                case PHARMACY_RETAIL_SALE_PRE:
                case PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER:
                    setPreBillForPharmecy(preBill);
                    return "/pharmacy/pharmacy_bill_pre_settle?faces-redirect=true";
                default:
                    JsfUtil.addErrorMessage("Other Bill Type Error");
                    return null;
            }
        }
//        if (preBill.getBillType() != null) {
//            BillType btype = preBill.getBillType();
//            switch (btype) {
//                case OpdPreBill:
//                    setPreBillForOpd(preBill);
//
//                case PharmacyPre:
//                    setPreBillForPharmecy(preBill);
//                    return "/pharmacy/pharmacy_bill_pre_settle?faces-redirect=true";
//
////                case OpdBathcBillPre:
////                    opdPreBatchBillSettleController.setPreBill(preBill);
////                    return "/opd/opd_bill_pre_settle?faces-redirect=true";
//                default:
//                    throw new AssertionError();
//            }
//
//        }
        JsfUtil.addErrorMessage("No bill error");
        return null;
    }

    public void setPreBillForOpd(Bill preBill) {
        makeNull();
        opdPreSettleController.setPreBill(preBill);

        opdPreSettleController.toSettle(preBill);

        opdPreSettleController.setBillPreview(false);
    }

    public void setPreBillForPharmecy(Bill preBill) {
        makeNull();
        pharmacyPreSettleController.setPreBill(preBill);

        pharmacyPreSettleController.setBillPreview(false);
    }

    public void createGrnWithDealerTable() {
        Map params = new HashMap();
        String jpql = ((("select b " + " from Bill b ") + " where b.retired=false ") + " and b.billType = :billType ") + " and b.createdAt between :fromDate and :toDate ";
        if (getDealer() != null) {
            jpql += " and b.fromInstitution = :del ";
            params.put("del", getDealer());
        }
        params.put("billType", BillType.PharmacyGrnBill);
        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        grnBills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    public void fillSavedTranserRequestBills() {
        String jpql = ((((((((((((((((("SELECT new com.divudi.core.data.dto.PharmacyTransferRequestListDTO(" + "b.id, b.deptId, b.createdAt, b.department.name, ") + "COALESCE(creatorPerson.name, ''), b.cancelled, ") + "canBill.createdAt, COALESCE(canCreatorPerson.name, ''), ") + "CASE WHEN b.checkedBy IS NOT NULL THEN true ELSE false END, ") + "CASE WHEN b.approveUser IS NOT NULL THEN true ELSE false END) ") + "FROM Bill b ") + "LEFT JOIN b.creater creator ") + "LEFT JOIN creator.webUserPerson creatorPerson ") + "LEFT JOIN b.cancelledBill canBill ") + "LEFT JOIN canBill.creater canCreator ") + "LEFT JOIN canCreator.webUserPerson canCreatorPerson ") + "WHERE b.retired = false ") + "AND b.billType = :billType ") + "AND b.billTypeAtomic <> :excludedBillTypeAtomic ") + "AND b.institution = :institution ") + "AND b.fromDepartment = :fromDepartment ") + "AND b.createdAt BETWEEN :fromDate AND :toDate ") + "ORDER BY b.createdAt DESC";
        Map<String, Object> params = new HashMap<>();
        params.put("billType", BillType.PharmacyTransferRequest);
        params.put("excludedBillTypeAtomic", BillTypeAtomic.PHARMACY_TRANSFER_REQUEST_CANCELLED);
        params.put("institution", sessionController.getInstitution());
        params.put("fromDepartment", sessionController.getDepartment());
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        transferRequestApprovalSearchDtos = (List<PharmacyTransferRequestListDTO>) (getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP));
    }

    public String navigateToApproveRequests() {
        setBills(null);
        fillPharmacyTransferRequestsToApprove();
        return "/pharmacy/pharmacy_transfer_request_list_to_approve?faces-redirect=true";
    }

    public String navigateToPatientLabReports() {
        fillPatientLabReports(patient);
        return "/lab/patient_lab_reports?faces-redirect=true";
    }

    public String navigateToPatientAcceptPayment() {
        fillPatientPreBills(null, patient, null, true);
        return "/opd/patient_accept_payment?faces-redirect=true";
    }

    public String menuBarSearch() {
        JsfUtil.addSuccessMessage(("Sarched From Menubar" + "\n") + menuBarSearchText);
        return "/index";
    }

    public String navigateToSmsList() {
        return "/analytics/sms_list?faces-redirect=true";
    }

    public String navigateToBillList() {
        resetAllFiltersExceptDateRange();
        return "/analytics/bills?faces-redirect=true";
    }

    public String navigateToCancellationBillList() {
        resetAllFiltersExceptDateRange();
        return "/analytics/cancellation_bills?faces-redirect=true";
    }

    public String navigateToReturnBillList() {
        resetAllFiltersExceptDateRange();
        return "/analytics/return_bills?faces-redirect=true";
    }

    public String navigateToPharmaceuticalBillItemList() {
        resetAllFiltersExceptDateRange();
        return "/analytics/pharmaceutical_bill_items?faces-redirect=true";
    }

    public String navigateToPatientInvestigationList() {
        resetAllFiltersExceptDateRange();
        return "/analytics/patient_investigations?faces-redirect=true";
    }

    public String navigateToBillListFromBill(Bill bill) {
        resetAllFilters();
        fromDate = CommonFunctions.getStartOfBeforeDay(bill.getCreatedAt());
        toDate = CommonFunctions.getEndOfDay(bill.getCreatedAt());
        webUser = bill.getCreater();
        institution = bill.getInstitution();
        department = bill.getDepartment();
        if (bill.getDepartment() != null) {
            site = bill.getDepartment().getSite();
        }
        billTypeAtomic = bill.getBillTypeAtomic();
        billType = bill.getBillType();
        listBills();
        return "/analytics/bills?faces-redirect=true";
    }

    public String navigateToBillTypeList() {
        resetAllFiltersExceptDateRange();
        return "/analytics/bill_types?faces-redirect=true";
    }

    public String navigateToUserBillTypeList(WebUser wu) {
        resetAllFiltersExceptDateRange();
        webUser = wu;
        listBillTypes();
        return "/analytics/bill_types?faces-redirect=true";
    }

    public String navigateToUserBillPaymentList(WebUser wu) {
        billSummaryRows = null;
        resetAllFiltersExceptDateRange();
        resetTotals();
        webUser = wu;
        listPayments();
        return "/analytics/payments?faces-redirect=true";
    }

    public String navigateToUserBillList(WebUser wu) {
        resetAllFiltersExceptDateRange();
        webUser = wu;
        listBills();
        return "/analytics/bills?faces-redirect=true";
    }

    public String navigateToBillItemList() {
        resetAllFiltersExceptDateRange();
        return "/analytics/bill_items?faces-redirect=true";
    }

    public String navigateToBillFeeList() {
        resetAllFiltersExceptDateRange();
        return "/analytics/bill_fees?faces-redirect=true";
    }

    public String navigateToBillPaymentList() {
        billSummaryRows = null;
        resetAllFiltersExceptDateRange();
        resetTotals();
        return "/analytics/payments?faces-redirect=true";
    }

    public String navigateToStaffCreditBillList() {
        bills = null;
        return "/analytics/staff_credit_bill_list?faces-redirect=true";
    }

    public String navigateToGeneralCreditBillList() {
        bills = null;
        return "/analytics/general_credit_bill_list?faces-redirect=true";
    }

    public String navigateToFailedSmsList() {
        return "/analytics/sms_faild?faces-redirect=true";
    }

    public String navigateToOpdSaleReport() {
        return "/opd/analytics/sale_report?faces-redirect=true";
    }

    public String navigateToSendSms() {
        return "/analytics/sms_send?faces-redirect=true";
    }

    public String navigateToListOtherInstitutionBills() {
        bills = null;
        return "/analytics/other_institution_bills?faces-redirect=true";
    }

    public String navigateToAnalytics() {
        bills = null;
        return "/analytics/index?faces-redirect=true";
    }

    public String navigateToProfessionalFees() {
        bundle = new ReportTemplateRowBundle();
        recreateProPayementModel();
        return "/reports/professional_payment_reports/professional_fees_opd?faces-redirect=true";
    }

    public String navigateToProfessionalFeePayments() {
        bundle = new ReportTemplateRowBundle();
        recreateProPayementModel();
        return "/reports/professional_payment_reports/professional_fee_payments_opd?faces-redirect=true";
    }

    public String navigateToProfessionalPayments() {
        resetAllFilters();
        bundle = new ReportTemplateRowBundle();
        return "/reports/professional_payment_reports/professional_payments_opd?faces-redirect=true";
    }

    public String navigateToMyProfessionalPayments() {
        bundle = new ReportTemplateRowBundle();
        webUser = sessionController.getLoggedUser();
        return "/cashier/my_professional_payments?faces-redirect=true";
    }

    public String navigateToOpdBillList() {
        return "/analytics/opd_bill_list?faces-redirect=true";
    }

    public String navigateToOpdBatchBillList() {
        return "/opd/analytics/opd_batch_bill_search?faces-redirect=true";
    }

    public String navigateToOpdBillItemList() {
        return "/opd/analytics/opd_bill_item_list?faces-redirect=true";
    }

    public String navigateToOpdBillItemList(ReportTemplateRow row) {
        institution = row.getInstitution();
        department = row.getDepartment();
        site = row.getSite();
        category = row.getCategory();
        item = row.getItem();
        backLink = "/reports/financialReports/daily_return?faces-redirect=true";
        generateOpdServicesByBillItem();
        return navigateToOpdBillItemList();
    }

    public String navigateToOpdBillItemListFromDto(OpdSaleSummaryDTO dto) {
        // Load full entities only when navigating (on-demand loading)
        if (dto.getCategoryId() != null) {
            this.category = categoryFacade.find(dto.getCategoryId());
        } else {
            this.category = null;
        }
        if (dto.getItemId() != null) {
            this.item = itemFacade.find(dto.getItemId());
        } else {
            this.item = null;
        }
        // Preserve other filter context from search
        // institution, department, site, fromDate, toDate already set
        backLink = "/opd/analytics/itemized_sale_summary_dto?faces-redirect=true";
        generateOpdServicesByBillItem();
        return navigateToOpdBillItemList();
    }

    public String navigateToOpdSummaryByItem() {
        bills = null;
        fromDate = null;
        toDate = null;
        institution = null;
        department = null;
        fromInstitution = null;
        fromDepartment = null;
        toInstitution = null;
        toDepartment = null;
        webUser = null;
        creditCompany = null;
        startBillId = null;
        endBillId = null;
        return "/analytics/opd_summary_by_item?faces-redirect=true";
    }

    public String navigateToChannellingPaymentBillList() {
        bills = null;
        return "/analytics/channelling_payment_list?faces-redirect=true";
    }

    public String navigateToChannellingPaymentBillFeeList() {
        billFees = null;
        return "/analytics/channelling_payment_fee_list?faces-redirect=true";
    }

    public String navigateToOpdPaymentBillFeeList() {
        billFees = null;
        return "/analytics/opd_payment_fee_list?faces-redirect=true";
    }

    public String navigateToOpdPaymentBillList() {
        bills = null;
        return "/analytics/opd_payment_list?faces-redirect=true";
    }

    public String navigateToProfessionalPaymentBillList() {
        bills = null;
        return "/analytics/professional_payment_list?faces-redirect=true";
    }

    public String toSearchBills() {
        bills = null;
        return "/dataAdmin/search_bill?faces-redirect=true";
    }

    public String toListAllBills() {
        bills = null;
        return "/dataAdmin/list_bills?faces-redirect=true";
    }

    public String toListAllPayments() {
        bills = null;
        return "/dataAdmin/list_payments?faces-redirect=true";
    }

    private void recreateProPayementModel() {
        institution = null;
        site = null;
        department = null;
        category = null;
        item = null;
        mrnNo = null;
        speciality = null;
        staff = null;
        staffListBySpeciality = null;
    }

    public void listAllBills() {
        String sql;
        Map temMap = new HashMap();
        sql = ("select b from Bill b where " + " b.createdAt between :fromDate and :toDate ") + "order by b.createdAt desc ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void retireAlllistedBills() {
        for (Bill b : bills) {
            b.setRetired(true);
            b.setRetiredAt(new Date());
            b.setRetirer(sessionController.getLoggedUser());
            getBillFacade().edit(b);
        }
    }

    public void listAllPayments() {
        String sql;
        Map temMap = new HashMap();
        sql = (("select p from Payment" + " p where ") + " p.createdAt between :fromDate and :toDate ") + " order by p.createdAt desc ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        payments = paymentFacade.findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public String toViewBillSummery() {
        if (bill == null) {
            return "";
        }
        return "/bill_summery?faces-redirect=true";
    }

    public void fillBillSessions() {
        selectedBillSession = null;
        BillType[] billTypes = {BillType.ChannelAgent, BillType.ChannelCash, BillType.ChannelOnCall, BillType.ChannelStaff};
        List<BillType> bts = Arrays.asList(billTypes);
        if (false) {
            BillSession bs = new BillSession();
            bs.getBill().getInsId();
            bs.getBill().getDeptId();
            bs.getBill().getReferenceNumber();
            bs.getReferenceBillSession().getBill().getInsId();
            bs.getReferenceBillSession().getBill().getDeptId();
            bs.getReferenceBillSession().getBill().getReferenceNumber();
            bs.getBill().getReferenceBill().getInsId();
            bs.getBill().getReferenceBill().getDeptId();
            bs.getBill().getReferenceBill().getReferenceNumber();
        }
        String sql = "Select bs From BillSession bs "
                + " where bs.retired=false"
                + " and bs.bill.billType in :bt"
                + " and type(bs.bill)=:class "
                + " and ("
                + "    (bs.bill.insId) like :txt "
                + " or (bs.bill.deptId) like :txt "
                + " or (bs.bill.referenceNumber) like :txt "
                + " or (bs.referenceBillSession.bill.insId) like :txt "
                + " or (bs.referenceBillSession.bill.deptId) like :txt "
                + " or (bs.referenceBillSession.bill.referenceNumber) like :txt "
                + " or (bs.bill.referenceBill.insId) like :txt "
                + " or (bs.bill.referenceBill.deptId) like :txt "
                + " or (bs.bill.referenceBill.referenceNumber) like :txt "
                + " )"
                + " order by bs.sessionDate, bs.serialNo ";
        HashMap hh = new HashMap();
        hh.put("bt", bts);
        hh.put("class", BilledBill.class);
        hh.put("txt", "%" + menuBarSearchText.toLowerCase().trim() + "%");
        billSessions = billSessionFacade.findByJpql(sql, hh, TemporalType.DATE);
    }

    public String navigateToInpatientDirectIssuesByBill() {
        makeListNull();
        return "/inward/pharmacy_search_sale_bill_bht?faces-redirect=true";
    }

    public void makeListNull() {
        maxResult = configOptionApplicationController.getIntegerValueByKey("Maximum Number of records for default search", 50);
        bills = null;
        pharmacyPurchaseOrderDtos = null;
        aceptPaymentBills = null;
        selectedBills = null;
        billFees = null;
        billItems = null;
        patientInvestigations = null;
        searchKeyword = null;
        printPreview = false;
        showLoggedDepartmentOnly = true;
        filterChannelBillsByAppointmentDate = false;
        filterChannelBillsByBilledDate = true;
        settledBillType = null;
        total = 0.0;
        pharmacyBillSearch.setSaleBillDtos(null);
        transferIssuedListDtos = new ArrayList<>();
        transferRequestDtos = null;
    }

    public String navigateToSearchOpdBillsOfLoggedDepartment() {
        maxResult = 50;
        bills = null;
        aceptPaymentBills = null;
        selectedBills = null;
        billFees = null;
        billItems = null;
        patientInvestigations = null;
        searchKeyword = null;
        return "/opd/search_opd_billd_of_logged_department?faces-redirect=true";
    }

    public String navigateToChannelIncomeReport() {
        filterChannelBillsByAppointmentDate = false;
        filterChannelBillsByBilledDate = true;
        return "/channel/channel_income?faces-redirect=true";
    }

    public void makeListNull2() {
        billFeesDone = null;
        searchKeyword = null;
        speciality = null;
        staff = null;
        item = null;
        makeListNull();
    }

    public void createPatientInvestigationsTableAllTest() {
        Date startTime = new Date();

        String sql = "select pi from PatientInvestigation pi join pi.investigation  "
                + " i join pi.billItem.bill b join b.patient.person p";

        Map temMap = new HashMap();

        patientInvestigations = getPatientInvestigationFacade().findByJpql(sql, 10);
        checkRefundBillItems(patientInvestigations);
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatToopdSearchProfessionalPaymentDue1() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatToopdSearchProfessionalPaymentDue1 — see lower::lir's module docs");
    }

    public String navigatToTotalCashierSummary() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/cashier_reports/total_cashier_summary?faces-redirect=true";
    }

    public void resetAllFiltersExceptDateRange() {
        institution = null;
        department = null;
        webUser = null;
        site = null;
        department = null;
        departments = null;
        paymentMethod = null;
        searchKeyword = null;
        category = null;
        item = null;
        speciality = null;
        staff = null;
        billType = null;
        billTypeAtomic = null;
        creditCompany = null;
        withProfessionalFee = false;
    }

    public void resetAllFiltersExceptDateRangeInstitueDepartmentSite() {
        webUser = null;
        departments = null;
        paymentMethod = null;
        searchKeyword = null;
    }

    public void resetAllFilters() {
        institution = null;
        department = null;
        webUser = null;
        site = null;
        fromDate = null;
        toDate = null;
        paymentMethod = null;
        searchKeyword = null;
        institution = null;
        department = null;
        site = null;
        category = null;
        item = null;
        speciality = null;
        staff = null;
        webUser = null;
        staffListBySpeciality = null;
    }

    public String navigatToAllCashierSummary() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/cashier_reports/all_cashier_summary?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:generateAllCashierSummary)
    public String navigatBackToAllCashierSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatBackToAllCashierSummary — see lower::lir's module docs");
    }

    public String navigatToBillListByBillType(BillType billType) {
        this.billType = billType;
        listBills();
        return "/analytics/bills?faces-redirect=true";
    }

    public String navigatToBillListByBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        this.billTypeAtomic = billTypeAtomic;
        listBills();
        return "/analytics/bills?faces-redirect=true";
    }

    public String navigatToDepartmentRevenueReport() {
        bundle = new ReportTemplateRowBundle();
        return "/reports/financialReports/department_revenue_report?faces-redirect=true";
    }

    public String navigatToShiftStartAndEnds() {
        bundle = new ReportTemplateRowBundle();
        return "/reports/cashier_reports/shift_start_and_ends?faces-redirect=true";
    }

    public String navigatToCashierSummary() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/cashier_reports/cashier_summary?faces-redirect=true";
    }

    public String navigatToStaffWelfareBills() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/financialReports/staff_welfare?faces-redirect=true";
    }

    public String navigateToPackageReport() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/financialReports/package_report?faces-redirect=true";
    }

    public String navigateToCreditInvoiceDispatch() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/financialReports/credit_invoice_dispatch_report?faces-redirect=true";
    }

    public String navigateToPaymentSettlement() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/financialReports/payment_settlement_report?faces-redirect=true";
    }

    public String navigateToDueSearch() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/financialReports/inward_due_search?faces-redirect=true";
    }

    public String navigateToDueSearchCreditCompany() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/financialReports/inward_due_search_credit_company?faces-redirect=true";
    }

    public String navigateToDueAge() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/financialReports/inward_due_age?faces-redirect=true";
    }

    public String navigateToDueAgeCreditCompany() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/financialReports/inward_due_age_credit_company?faces-redirect=true";
    }

    public String navigateToDueAgeDetail() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/financialReports/inward_due_age_credit_company_detail?faces-redirect=true";
    }

    public String navigatToShiftEndSummary() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/cashier_reports/shift_end_summary?faces-redirect=true";
    }

    public String navigatToCashierDetails() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/cashier_reports/cashier_detailed?faces-redirect=true";
    }

    public String navigateToDailyReturn() {
        resetAllFiltersExceptDateRange();
        bundle = new ReportTemplateRowBundle();
        return "/reports/financialReports/daily_return?faces-redirect=true";
    }

    public String navigateToListAllDrawers() {
        return "/reports/cashier_reports/all_drawers?faces-redirect=true";
    }

    public String navigateToAllCashierHandovers() {
        return "/reports/cashier_reports/all_cashier_shifts?faces-redirect=true";
    }

    public String navigateToShiftEndCash() {
        return "/reports/cashier_reports/shift_end_cash_list?faces-redirect=true";
    }

    public String navigateToShiftStartAndEnd() {
        return "/reports/cashier_reports/shift_start_and_ends?faces-redirect=true";
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatToReportDoctorPaymentOpd() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatToReportDoctorPaymentOpd — see lower::lir's module docs");
    }

    // TODO(body: legacy_framework_local_type)
    public String navigatToReportDoctorPaymentOpdByBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigatToReportDoctorPaymentOpdByBill — see lower::lir's module docs");
    }

    public void fillToMyDepartmentPatientInvestigations() {
        Date startTime = new Date();

        String jpql = "select pi "
                + " from PatientInvestigation pi "
                + " join pi.investigation i "
                + " join pi.billItem.bill b "
                + " join b.patient.person p "
                + " where "
                + " b.createdAt between :fromDate and :toDate  "
                + " and b.toDepartment=:dep ";

        Map temMap = new HashMap();
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("dep", getSessionController().getLoggedUser().getDepartment());

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            jpql += " and  ((p.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            jpql += " and  ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            jpql += " and  ((p.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            jpql += " and  ((i.name) like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (patientEncounter != null) {
            jpql += "and pi.encounter=:en";
            temMap.put("en", patientEncounter);
        }

        jpql += " order by pi.id desc  ";
//

        patientInvestigations = getPatientInvestigationFacade().findByJpql(jpql, temMap, TemporalType.TIMESTAMP, 50);
        checkRefundBillItems(patientInvestigations);
    }

    public void fillToDepartmentPatientInvestigations() {
        Date startTime = new Date();

        String jpql = "select pi "
                + " from PatientInvestigation pi "
                + " join pi.investigation i "
                + " join pi.billItem.bill b "
                + " join b.patient.person p "
                + " where "
                + " b.createdAt between :fromDate and :toDate  "
                + " and b.toDepartment=:dep ";

        Map temMap = new HashMap();
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("dep", getReportKeyWord().getDepartment());

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            jpql += " and  ((p.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            jpql += " and  ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            jpql += " and  ((p.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            jpql += " and  ((i.name) like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (patientEncounter != null) {
            jpql += "and pi.encounter=:en";
            temMap.put("en", patientEncounter);
        }

        jpql += " order by pi.id desc  ";
//

        patientInvestigations = getPatientInvestigationFacade().findByJpql(jpql, temMap, TemporalType.TIMESTAMP, 50);
        checkRefundBillItems(patientInvestigations);
    }

    // TODO(body: retention_calls_stubbed_member:fetchPatientInvestigations)
    public void fillToSelectedDepartmentPatientInvestigations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillToSelectedDepartmentPatientInvestigations — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchPatientInvestigations)
    public void fillPatientInvestigationsForIxAdminPastData(Investigation ix) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPatientInvestigationsForIxAdminPastData — see lower::lir's module docs");
    }

    public void fillCollectingCentreCourierPatientInvestigations() {
        String jpql = "select pi "
                + " from PatientInvestigation pi "
                + " join pi.investigation i "
                + " join pi.billItem.bill b "
                + " join b.patient.person p "
                + " where "
                + " b.createdAt between :fromDate and :toDate  ";

        Map temMap = new HashMap();
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("dep", getReportKeyWord().getDepartment());

        if (institution == null) {
            jpql += " and b.collectingCentre in :ccs ";
            temMap.put("ccs", sessionController.getLoggableCollectingCentres());
        } else {
            jpql += " and b.collectingCentre=:cc ";
            temMap.put("cc", institution);
        }

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            jpql += " and  ((p.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            jpql += " and  ((b.deptId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            jpql += " and  ((p.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            jpql += " and  ((i.name) like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        jpql += " order by pi.id desc  ";
//

        patientInvestigations = getPatientInvestigationFacade().findByJpql(jpql, temMap, TemporalType.TIMESTAMP, 50);
        checkRefundBillItems(patientInvestigations);
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createPreRefundOpdTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPreRefundOpdTable — see lower::lir's module docs");
    }

    public void reportSettledOPDBills() {
        Date startTime = new Date();
        settledBills(billType.OpdBill);
    }

    public void reportSettledPharmacyBills() {
        Date startTime = new Date();
        settledBills(billType.PharmacyWholeSale);
    }

    public void settledBills(BillType bt) {
        bills = null;
        String sql;
        Map temMap = new HashMap();
        sql = ((((("select b from Bill b where " + " b.billType = :billType ") + " and b.institution=:ins ") + " and b.referenceBill.billType=:bt ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + "order by b.createdAt desc ";
        temMap.put("billType", BillType.CashRecieveBill);
        temMap.put("bt", bt);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ins", getSessionController().getInstitution());
        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public List<billsWithbill> getWithbills() {
        return withbills;
    }

    public void setWithbills(List<billsWithbill> withbills) {
        this.withbills = withbills;
    }

    public void createCreditBillsWithOPDBill() {
        Date startTime = new Date();
        createCreditBillsWithBill(billType.OpdBill);
    }

    public void createCreditBillsWithPharmacyBill() {
        Date startTime = new Date();

        createCreditBillsWithBill(billType.PharmacyWholeSale);
    }

    public void createCreditBillsWithBill(BillType refBillType) {
        bills = fetchBills(BillType.CashRecieveBill, refBillType);
        withbills = new ArrayList<>();

        for (Bill b : bills) {
            billsWithbill bWithbill = new billsWithbill();
            bWithbill.setB(b);
            bWithbill.setCaBills(fetchCreditBills(BillType.CashRecieveBill, b));
            withbills.add(bWithbill);
        }
    }

    public List<Bill> fetchBills(BillType bt, BillType rbt) {
        String sql;
        Map temMap = new HashMap();
        sql = (((("select DISTINCT(b.referenceBill) from Bill b where " + " b.billType =:billType ") + " and b.referenceBill.billType =:billTypeRef ") + " and b.institution=:ins ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ";
        temMap.put("billType", bt);
        temMap.put("billTypeRef", rbt);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ins", getSessionController().getInstitution());
        return getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public List<Bill> fetchCreditBills(BillType bt, Bill b) {
        String sql;
        Map temMap = new HashMap();
        sql = (((("select b from Bill b where " + " b.billType = :billType ") + " and b.institution=:ins ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.referenceBill=:bid ";
        temMap.put("billType", bt);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("bid", b);
        temMap.put("ins", getSessionController().getInstitution());
        return getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    @Deprecated
    private void checkLabReportsApproved(List<Bill> bills) {
        if (!bills.isEmpty()) {
            for (Bill b : bills) {
                String sql;
                Map m = new HashMap();
                sql = " select pr from PatientReport pr where "
                        + " pr.retired=false "
                        + " and pr.patientInvestigation.billItem.bill=:b "
                        + " and pr.approved=true ";

                m.put("b", b);
                List<PatientReport> list = getPatientReportFacade().findByJpql(sql, m);
                if (!list.isEmpty()) {
                    b.setApprovedAnyTest(true);
                }
            }
        }
    }

    private void checkLabReportsApprovedBillItem(List<BillItem> billItems) {
        for (BillItem bi : billItems) {
            String sql;
            Map m = new HashMap();
            sql = " select pr from PatientReport pr where "
                    + " pr.retired=false "
                    + " and pr.patientInvestigation.billItem=:bi "
                    + " and pr.approved=true ";

            m.put("bi", bi);
            List<PatientReport> list = getPatientReportFacade().findByJpql(sql, m);
            if (!list.isEmpty()) {
                bi.getBill().setApprovedAnyTest(true);
            }
        }
    }

    public PatientReportFacade getPatientReportFacade() {
        return patientReportFacade;
    }

    public void setPatientReportFacade(PatientReportFacade patientReportFacade) {
        this.patientReportFacade = patientReportFacade;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public Department getFromDepartment() {
        return fromDepartment;
    }

    public void setFromDepartment(Department fromDepartment) {
        this.fromDepartment = fromDepartment;
    }

    public Department getToDepartment() {
        return toDepartment;
    }

    public void setToDepartment(Department toDepartment) {
        this.toDepartment = toDepartment;
    }

    public PatientFacade getPatientFacade() {
        return patientFacade;
    }

    public List<PatientReport> getPatientReports() {
        return patientReports;
    }

    public void setPatientReports(List<PatientReport> patientReports) {
        this.patientReports = patientReports;
    }

    public Institution getOtherInstitution() {
        return otherInstitution;
    }

    public void setOtherInstitution(Institution otherInstitution) {
        this.otherInstitution = otherInstitution;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public int getManageListIndex() {
        return manageListIndex;
    }

    public void setManageListIndex(int manageListIndex) {
        this.manageListIndex = manageListIndex;
    }

    public List<BillLight> getBillLights() {
        return billLights;
    }

    public void setBillLights(List<BillLight> billLights) {
        this.billLights = billLights;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public Institution getFromInstitution() {
        return fromInstitution;
    }

    public void setFromInstitution(Institution fromInstitution) {
        this.fromInstitution = fromInstitution;
    }

    public Institution getToInstitution() {
        return toInstitution;
    }

    public void setToInstitution(Institution toInstitution) {
        this.toInstitution = toInstitution;
    }

    public Institution getDealer() {
        return dealer;
    }

    public void setDealer(Institution dealer) {
        this.dealer = dealer;
    }

    public List<Bill> getGrnBills() {
        return grnBills;
    }

    public void setGrnBills(List<Bill> grnBills) {
        this.grnBills = grnBills;
    }

    public Long getCurrentBillId() {
        return currentBillId;
    }

    public void setCurrentBillId(Long currentBillId) {
        this.currentBillId = currentBillId;
    }

    public Long getBarcodeIdLong() {
        return barcodeIdLong;
    }

    public void setBarcodeIdLong(Long barcodeIdLong) {
        this.barcodeIdLong = barcodeIdLong;
    }

    public List<Payment> getPayments() {
        return payments;
    }

    public void setPayments(List<Payment> payments) {
        this.payments = payments;
    }

    public List<BillSummaryRow> getBillSummaryRows() {
        return billSummaryRows;
    }

    public void setBillSummaryRows(List<BillSummaryRow> billSummaryRows) {
        this.billSummaryRows = billSummaryRows;
    }

    public double getGrossTotal() {
        return grossTotal;
    }

    public void setGrossTotal(double grossTotal) {
        this.grossTotal = grossTotal;
    }

    public double getDiscount() {
        return discount;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public DepartmentController getDepartmentController() {
        return departmentController;
    }

    public void setDepartmentController(DepartmentController departmentController) {
        this.departmentController = departmentController;
    }

    public List<Department> getDepartments() {
        return departments;
    }

    public void setDepartments(List<Department> departments) {
        this.departments = departments;
    }

    public double getTotalBillCount() {
        return totalBillCount;
    }

    public void setTotalBillCount(double totalBillCount) {
        this.totalBillCount = totalBillCount;
    }

    public Long getStartBillId() {
        return startBillId;
    }

    public void setStartBillId(Long startBillId) {
        this.startBillId = startBillId;
    }

    public Long getEndBillId() {
        return endBillId;
    }

    public void setEndBillId(Long endBillId) {
        this.endBillId = endBillId;
    }

    public List<PaymentMethod> getPaymentMethods() {
        return paymentMethods;
    }

    public void setPaymentMethods(List<PaymentMethod> paymentMethods) {
        this.paymentMethods = paymentMethods;
    }

    public List<PaymentMethod> getNonCreditPaymentMethods() {
        if (nonCreditPaymentMethods == null) {
            nonCreditPaymentMethods = PaymentMethod.getNonCreditPaymentMethods();
        }
        return nonCreditPaymentMethods;
    }

    public List<PaymentMethod> getCreditPaymentMethods() {
        if (creditPaymentMethods == null) {
            creditPaymentMethods = PaymentMethod.getCreditPaymentMethods();
        }
        return creditPaymentMethods;
    }

    public List<PaymentMethod> getAllCashierCollectionIncludedMethods() {
        ensureCollectionMethodLists();
        return Collections.unmodifiableList(allCashierCollectionIncludedMethods);
    }

    public List<PaymentMethod> getAllCashierCollectionExcludedMethods() {
        ensureCollectionMethodLists();
        return Collections.unmodifiableList(allCashierCollectionExcludedMethods);
    }

    public String getAllCashierCollectionIncludedLabels() {
        ensureCollectionMethodLists();
        if (allCashierCollectionIncludedMethods.isEmpty()) {
            return "None";
        }
        return allCashierCollectionIncludedMethods.stream()
                .map(PaymentMethod::getLabel)
                .collect(Collectors.joining(", "));
    }

    public String getAllCashierCollectionExcludedLabels() {
        ensureCollectionMethodLists();
        if (allCashierCollectionExcludedMethods.isEmpty()) {
            return "None";
        }
        return allCashierCollectionExcludedMethods.stream()
                .map(PaymentMethod::getLabel)
                .collect(Collectors.joining(", "));
    }

    public String formatPaymentMethodLabels(List<PaymentMethod> methods) {
        if (methods == null || methods.isEmpty()) {
            return "None";
        }
        return methods.stream()
                .map(PaymentMethod::getLabel)
                .collect(Collectors.joining(", "));
    }

    public List<PaymentMethod> collectionIncludedMethodsWithValues(ReportTemplateRowBundle targetBundle) {
        return filterCollectionMethodsByValue(resolveCollectionMethods(targetBundle, true), targetBundle);
    }

    public List<PaymentMethod> collectionExcludedMethodsWithValues(ReportTemplateRowBundle targetBundle) {
        return filterCollectionMethodsByValue(resolveCollectionMethods(targetBundle, false), targetBundle);
    }

    public WebUser getWebUser() {
        return webUser;
    }

    public void setWebUser(WebUser webUser) {
        this.webUser = webUser;
    }

    public BillTypeAtomic getBillTypeAtomic() {
        return billTypeAtomic;
    }

    public void setBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        this.billTypeAtomic = billTypeAtomic;
    }

    public List<BillTypeAtomic> getSelectedPharmacyAdjustmentTypes() {
        return selectedPharmacyAdjustmentTypes;
    }

    public void setSelectedPharmacyAdjustmentTypes(List<BillTypeAtomic> selectedPharmacyAdjustmentTypes) {
        this.selectedPharmacyAdjustmentTypes = selectedPharmacyAdjustmentTypes;
    }

    // getPharmacyAdjustmentTypeSelectItems() not reproduced: its real signature needs javax.faces.model.SelectItem — no equivalent in the target stack.

    private List<BillTypeAtomic> pharmacyAdjustmentAllTypes() {
        return Arrays.asList(BillTypeAtomic.PHARMACY_ADJUSTMENT, BillTypeAtomic.PHARMACY_ADJUSTMENT_CANCELLED, BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT, BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT_BILL, BillTypeAtomic.PHARMACY_STAFF_STOCK_ADJUSTMENT, BillTypeAtomic.PHARMACY_PURCHASE_RATE_ADJUSTMENT, BillTypeAtomic.PHARMACY_RETAIL_RATE_ADJUSTMENT, BillTypeAtomic.PHARMACY_WHOLESALE_RATE_ADJUSTMENT, BillTypeAtomic.PHARMACY_COST_RATE_ADJUSTMENT, BillTypeAtomic.PHARMACY_STOCK_EXPIRY_DATE_AJUSTMENT);
    }

    public void selectAllPharmacyAdjustmentTypes() {
        selectedPharmacyAdjustmentTypes = new ArrayList<>(pharmacyAdjustmentAllTypes());
    }

    public void clearPharmacyAdjustmentTypes() {
        selectedPharmacyAdjustmentTypes = new ArrayList<>();
    }

    public String navigateToPharmacyAdjustmentBillItemSearch() {
        institution = getSessionController().getInstitution();
        site = getSessionController().getLoggedSite();
        department = getSessionController().getDepartment();
        pharmacyAdjustmentBillItemDtos = null;
        selectedPharmacyAdjustmentTypes = new ArrayList<>();
        return "/pharmacy/adjustments/pharmacy_search_adjustment_bill_item?faces-redirect=true";
    }

    public Date getMaxDate() {
        maxDate = CommonFunctions.getEndOfDay(new Date());
        return maxDate;
    }

    public void setMaxDate(Date maxDate) {
        this.maxDate = maxDate;
    }

    public double getCashTotal() {
        return cashTotal;
    }

    public void setCashTotal(double cashTotal) {
        this.cashTotal = cashTotal;
    }

    public double getCardTotal() {
        return cardTotal;
    }

    public void setCardTotal(double cardTotal) {
        this.cardTotal = cardTotal;
    }

    public double getChequeTotal() {
        return chequeTotal;
    }

    public void setChequeTotal(double chequeTotal) {
        this.chequeTotal = chequeTotal;
    }

    public double getSlipTotal() {
        return slipTotal;
    }

    public void setSlipTotal(double slipTotal) {
        this.slipTotal = slipTotal;
    }

    public double getTotalOfOtherPayments() {
        return totalOfOtherPayments;
    }

    public void setTotalOfOtherPayments(double totalOfOtherPayments) {
        this.totalOfOtherPayments = totalOfOtherPayments;
    }

    public double getBillCount() {
        return billCount;
    }

    public void setBillCount(double billCount) {
        this.billCount = billCount;
    }

    public Token getToken() {
        return token;
    }

    public void setToken(Token token) {
        this.token = token;
    }

    public BillController getBillController() {
        return billController;
    }

    public void setBillController(BillController billController) {
        this.billController = billController;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public PharmaceuticalBillItemFacade getPharmaceuticalBillItemFacade() {
        return pharmaceuticalBillItemFacade;
    }

    public void setPharmaceuticalBillItemFacade(PharmaceuticalBillItemFacade pharmaceuticalBillItemFacade) {
        this.pharmaceuticalBillItemFacade = pharmaceuticalBillItemFacade;
    }

    public boolean isDuplicateBillView() {
        return duplicateBillView;
    }

    public void setDuplicateBillView(boolean duplicateBillView) {
        this.duplicateBillView = duplicateBillView;
    }

    public int getManagePaymentIndex() {
        return managePaymentIndex;
    }

    public void setManagePaymentIndex(int managePaymentIndex) {
        this.managePaymentIndex = managePaymentIndex;
    }

    public int getManageOpdPaymentIndex() {
        return manageOpdPaymentIndex;
    }

    public void setManageOpdPaymentIndex(int manageOpdPaymentIndex) {
        this.manageOpdPaymentIndex = manageOpdPaymentIndex;
    }

    public ReportTemplateType getReportTemplateType() {
        return reportTemplateType;
    }

    public void setReportTemplateType(ReportTemplateType reportTemplateType) {
        this.reportTemplateType = reportTemplateType;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public List<CashBookEntry> getCashBookEntries() {
        return cashBookEntries;
    }

    public void setCashBookEntries(List<CashBookEntry> cashBookEntries) {
        this.cashBookEntries = cashBookEntries;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public ReportTemplateRowBundle getBundle() {
        return bundle;
    }

    public void setBundle(ReportTemplateRowBundle bundle) {
        this.bundle = bundle;
    }

    public String getBackLink() {
        return backLink;
    }

    public void setBackLink(String backLink) {
        this.backLink = backLink;
    }

    public ReportTemplateRowBundle getBundleBillItems() {
        return bundleBillItems;
    }

    public void setBundleBillItems(ReportTemplateRowBundle bundleBillItems) {
        this.bundleBillItems = bundleBillItems;
    }

    public List<OpdBillItemDTO> getOpdBillItemDtos() {
        return opdBillItemDtos;
    }

    public void setOpdBillItemDtos(List<OpdBillItemDTO> opdBillItemDtos) {
        this.opdBillItemDtos = opdBillItemDtos;
    }

    public List<OpdBillItemDTO> getLabBillItemSearchDtos() {
        return labBillItemSearchDtos;
    }

    public void setLabBillItemSearchDtos(List<OpdBillItemDTO> labBillItemSearchDtos) {
        this.labBillItemSearchDtos = labBillItemSearchDtos;
    }

    public List<OpdSaleSummaryDTO> getOpdSaleSummaryDtos() {
        return opdSaleSummaryDtos;
    }

    public void setOpdSaleSummaryDtos(List<OpdSaleSummaryDTO> opdSaleSummaryDtos) {
        this.opdSaleSummaryDtos = opdSaleSummaryDtos;
    }

    public double getOpdSaleSummaryTotal() {
        if (opdSaleSummaryDtos == null || opdSaleSummaryDtos.isEmpty()) {
            return 0.0;
        }
        return opdSaleSummaryDtos.stream()
                .filter(dto -> dto.getNetTotal() != null)
                .mapToDouble(OpdSaleSummaryDTO::getNetTotal)
                .sum();
    }

    public double getOpdSaleSummaryHospitalFeeTotal() {
        if (opdSaleSummaryDtos == null || opdSaleSummaryDtos.isEmpty()) {
            return 0.0;
        }
        return opdSaleSummaryDtos.stream()
                .filter(dto -> dto.getHospitalFee() != null)
                .mapToDouble(OpdSaleSummaryDTO::getHospitalFee)
                .sum();
    }

    public double getOpdSaleSummaryProfessionalFeeTotal() {
        if (opdSaleSummaryDtos == null || opdSaleSummaryDtos.isEmpty()) {
            return 0.0;
        }
        return opdSaleSummaryDtos.stream()
                .filter(dto -> dto.getProfessionalFee() != null)
                .mapToDouble(OpdSaleSummaryDTO::getProfessionalFee)
                .sum();
    }

    public double getOpdSaleSummaryGrossAmountTotal() {
        if (opdSaleSummaryDtos == null || opdSaleSummaryDtos.isEmpty()) {
            return 0.0;
        }
        return opdSaleSummaryDtos.stream()
                .filter(dto -> dto.getGrossAmount() != null)
                .mapToDouble(OpdSaleSummaryDTO::getGrossAmount)
                .sum();
    }

    public double getOpdSaleSummaryDiscountTotal() {
        if (opdSaleSummaryDtos == null || opdSaleSummaryDtos.isEmpty()) {
            return 0.0;
        }
        return opdSaleSummaryDtos.stream()
                .filter(dto -> dto.getDiscountAmount() != null)
                .mapToDouble(OpdSaleSummaryDTO::getDiscountAmount)
                .sum();
    }

    public double getOpdSaleSummaryServiceChargeTotal() {
        if (opdSaleSummaryDtos == null || opdSaleSummaryDtos.isEmpty()) {
            return 0.0;
        }
        return opdSaleSummaryDtos.stream()
                .filter(dto -> dto.getServiceCharge() != null)
                .mapToDouble(OpdSaleSummaryDTO::getServiceCharge)
                .sum();
    }

    public int getOpdAnalyticsIndex() {
        return opdAnalyticsIndex;
    }

    public void setOpdAnalyticsIndex(int opdAnalyticsIndex) {
        this.opdAnalyticsIndex = opdAnalyticsIndex;
    }

    public List<Drawer> getDrawerList() {
        return drawerList;
    }

    public void setDrawerList(List<Drawer> drawerList) {
        this.drawerList = drawerList;
    }

    public DrawerFacade getDrawerFacade() {
        return drawerFacade;
    }

    public void setDrawerFacade(DrawerFacade drawerFacade) {
        this.drawerFacade = drawerFacade;
    }

    public Drawer getSelectedDrawer() {
        return selectedDrawer;
    }

    public void setSelectedDrawer(Drawer selectedDrawer) {
        this.selectedDrawer = selectedDrawer;
    }

    public BillClassType getBillClassType() {
        return billClassType;
    }

    public void setBillClassType(BillClassType billClassType) {
        this.billClassType = billClassType;
    }

    // getDownloadingExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // setDownloadingExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public double getHosTotal() {
        return hosTotal;
    }

    public void setHosTotal(double hosTotal) {
        this.hosTotal = hosTotal;
    }

    public double getStaffTotal() {
        return staffTotal;
    }

    public void setStaffTotal(double staffTotal) {
        this.staffTotal = staffTotal;
    }

    public double getDiscountTotal() {
        return discountTotal;
    }

    public void setDiscountTotal(double discountTotal) {
        this.discountTotal = discountTotal;
    }

    public double getAmountTotal() {
        return amountTotal;
    }

    public void setAmountTotal(double amountTotal) {
        this.amountTotal = amountTotal;
    }

    public Institution getToSite() {
        return toSite;
    }

    public void setToSite(Institution toSite) {
        this.toSite = toSite;
    }

    public String getSearchType() {
        return searchType;
    }

    public void setSearchType(String searchType) {
        this.searchType = searchType;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public String getMrnNo() {
        return mrnNo;
    }

    public void setMrnNo(String mrnNo) {
        this.mrnNo = mrnNo;
    }

    public boolean isWithProfessionalFee() {
        return withProfessionalFee;
    }

    public void setWithProfessionalFee(boolean withProfessionalFee) {
        this.withProfessionalFee = withProfessionalFee;
    }

    public String getVisitType() {
        return visitType;
    }

    public void setVisitType(String visitType) {
        this.visitType = visitType;
    }

    public String getMethodType() {
        return methodType;
    }

    public void setMethodType(String methodType) {
        this.methodType = methodType;
    }

    public Drawer getDrawer() {
        return drawer;
    }

    public void setDrawer(Drawer drawer) {
        this.drawer = drawer;
    }

    public Department getServiceDepartment() {
        return serviceDepartment;
    }

    public void setServiceDepartment(Department serviceDepartment) {
        this.serviceDepartment = serviceDepartment;
    }

    public Department getBilledDepartment() {
        return billedDepartment;
    }

    public void setBilledDepartment(Department billedDepartment) {
        this.billedDepartment = billedDepartment;
    }

    public String getSelectedOpdPackageBillSelector() {
        return selectedOpdPackageBillSelector;
    }

    public void setSelectedOpdPackageBillSelector(String selectedOpdPackageBillSelector) {
        this.selectedOpdPackageBillSelector = selectedOpdPackageBillSelector;
    }

    public List<String> getOpdPackageBillSelector() {
        if (OpdPackageBillSelector == null) {
            OpdPackageBillSelector = new ArrayList<>();
            OpdPackageBillSelector.add("Single Package Bills");
            OpdPackageBillSelector.add("Paackage Batch Bills");
        }
        return OpdPackageBillSelector;
    }

    public void setOpdPackageBillSelector(List<String> OpdPackageBillSelector) {
        this.OpdPackageBillSelector = OpdPackageBillSelector;
    }

    public String getBookingType() {
        return bookingType;
    }

    public void setBookingType(String bookingType) {
        this.bookingType = bookingType;
    }

    public boolean isShowLoggedDepartmentOnly() {
        return showLoggedDepartmentOnly;
    }

    public void setShowLoggedDepartmentOnly(boolean showLoggedDepartmentOnly) {
        this.showLoggedDepartmentOnly = showLoggedDepartmentOnly;
    }

    public boolean isFilterChannelBillsByAppointmentDate() {
        return filterChannelBillsByAppointmentDate;
    }

    public void setFilterChannelBillsByAppointmentDate(boolean filterChannelBillsByAppointmentDate) {
        this.filterChannelBillsByAppointmentDate = filterChannelBillsByAppointmentDate;
    }

    public boolean isFilterChannelBillsByBilledDate() {
        return filterChannelBillsByBilledDate;
    }

    public void setFilterChannelBillsByBilledDate(boolean filterChannelBillsByBilledDate) {
        this.filterChannelBillsByBilledDate = filterChannelBillsByBilledDate;
    }

    public List<PharmaceuticalBillItem> getPharmaceuticalBillItems() {
        return pharmaceuticalBillItems;
    }

    public void setPharmaceuticalBillItems(List<PharmaceuticalBillItem> pharmaceuticalBillItems) {
        this.pharmaceuticalBillItems = pharmaceuticalBillItems;
    }

    public boolean isCancelled() {
        return cancelled;
    }

    public void setCancelled(boolean cancelled) {
        this.cancelled = cancelled;
    }

    public boolean isRefunded() {
        return refunded;
    }

    public void setRefunded(boolean refunded) {
        this.refunded = refunded;
    }

    public int getManageCreditCompanyPaymentIndex() {
        return manageCreditCompanyPaymentIndex;
    }

    public void setManageCreditCompanyPaymentIndex(int manageCreditCompanyPaymentIndex) {
        this.manageCreditCompanyPaymentIndex = manageCreditCompanyPaymentIndex;
    }

    public int getActiveIndexForDisbursement() {
        return activeIndexForDisbursement;
    }

    public void setActiveIndexForDisbursement(int activeIndexForDisbursement) {
        this.activeIndexForDisbursement = activeIndexForDisbursement;
    }

    public void createReturnSaleBills() {
        Date startTime = new Date();

        createReturnSaleBills(BillType.PharmacyPre, true);
    }

    public void createReturnSaleAllBills() {
        Date startTime = new Date();

        createReturnSaleBills(BillType.PharmacyPre, false);
    }

    public void createReturnWholeSaleBills() {
        createReturnSaleBills(BillType.PharmacyWholesalePre, true);
    }

    public void createReturnWholeSaleAllBills() {
        createReturnSaleBills(BillType.PharmacyWholesalePre, false);
    }

    public void createReturnSaleBills(BillType billType, boolean maxNum) {
        Map m = new HashMap();
        m.put("bt", billType);
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("ins", getSessionController().getInstitution());

        List<BillTypeAtomic> bta = new ArrayList<>();
        bta.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS_PREBILL);
        bta.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_ONLY);

        m.put("bta", bta);

        String sql;

        sql = "Select b from RefundBill b where  b.retired=false "
                + " and b.institution=:ins and "
                + " b.billTypeAtomic in :bta "
                + " and b.createdAt between :fd and :td"
                + " and b.billType=:bt ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.deptId) like :billNo )";
            m.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getRefBillNo() != null && !getSearchKeyword().getRefBillNo().trim().equals("")) {
            sql += " and  ((b.billedBill.deptId) like :rNo )";
            m.put("rNo", "%" + getSearchKeyword().getRefBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            // Bound to a String param it never matched; return bills store negative totals and users type the positive amount (issue #24483).
            try {
                Double netTotalValue = Double.parseDouble(getSearchKeyword().getNetTotal().trim().replace(",", ""));
                sql += " and abs(abs(b.netTotal) - :netTotal) < 0.01 ";
                m.put("netTotal", Math.abs(netTotalValue));
            } catch (NumberFormatException e) {
                JsfUtil.addErrorMessage("Invalid number format for Net Total");
                bills = new ArrayList<>(); // don't run the search without the filter the user typed
                return;
            }
        }

        sql += " order by b.createdAt desc  ";
        if (maxNum == true) {
            bills = getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP, 25);
        } else {
            bills = getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
        }
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createTableByKeywordToPayBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableByKeywordToPayBills — see lower::lir's module docs");
    }

    public void createTablePharmacyCreditToPayBills() {
        Date startTime = new Date();

        bills = null;
        String sql;
        Map temMap = new HashMap();

        sql = "select b from BilledBill b where "
                + " b.billType in :billTypes "
                + " and b.institution=:ins "
                + " and b.department=:dep "
                + " and b.createdAt between :fromDate and :toDate "
                + " and b.retired=false "
                + " and (b.netTotal-b.paidAmount)>0 "
                + " and b.paymentMethod=:pm ";

        if (getSearchKeyword().getInstitution() != null && !getSearchKeyword().getInstitution().trim().equals("")) {
            sql += " and  ((b.toInstitution.name) like :comp )";
            temMap.put("comp", "%" + getSearchKeyword().getInstitution().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.toStaff.person.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  (((b.deptId) like :billNo )or((b.insId) like :billNo ))";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";
//
        temMap.put("billTypes", Arrays.asList(new BillType[]{BillType.PharmacyWholeSale, BillType.PharmacySale}));
        temMap.put("pm", PaymentMethod.Credit);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ins", getSessionController().getInstitution());
        temMap.put("dep", getSessionController().getDepartment());

        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:createReturnBhtBills)
    public void createReturnBhtBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createReturnBhtBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createReturnBhtBills)
    public void createReturnBhtBillsStore() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createReturnBhtBillsStore — see lower::lir's module docs");
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    private void createReturnBhtBills(BillType billType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createReturnBhtBills — see lower::lir's module docs");
    }

    public void createVariantReportSearch() {
        Date startTime = new Date();

        String sql = "";
        HashMap tmp = new HashMap();

        sql = "Select b From PreBill b where b.cancelledBill is null  "
                + " and b.createdAt between :fromDate and :toDate "
                + " and b.retired=false and b.billType= :bTp ";

        if (getSearchKeyword().getDepartment() != null && !getSearchKeyword().getDepartment().trim().equals("")) {
            sql += " and  ((b.department.name) like :dep )";
            tmp.put("dep", "%" + getSearchKeyword().getDepartment().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.deptId) like :billNo )";
            tmp.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCategory() != null && !getSearchKeyword().getCategory().trim().equals("")) {
            sql += " and  ((b.category.name) like :cat )";
            tmp.put("cat", "%" + getSearchKeyword().getCategory().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("bTp", BillType.PharmacyMajorAdjustment);
        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP);
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public void clearDepartmentSelection() {
        department = null;
    }

    public List<Bill> getPrescreptionBills() {
        return prescreptionBills;
    }

    public void setPrescreptionBills(List<Bill> prescreptionBills) {
        this.prescreptionBills = prescreptionBills;
    }

    public void createPharmacyPrescriptionBillTable() {
        Date startTime = new Date();

        Map m = new HashMap();
        m.put("bt", BillType.PharmacyPre);
        m.put("rBt", BillType.PharmacySale);
        m.put("class", PreBill.class);
        m.put("rClass", BilledBill.class);
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("ins", getSessionController().getInstitution());
        String sql;
        sql = "Select b from Bill b "
                + " where b.retired=false and b.createdAt between :fd and :td and b.billType=:bt "
                + " and b.referredBy is not null "
                + " and b.institution=:ins "
                + " and b.referenceBill.billType=:rBt "
                + " and type(b)=:class "
                + " and type(b.referenceBill)=:rClass ";

        if (department != null) {
            sql += " and b.department=:dept ";
            m.put("dept", department);
        }

        sql += " order by b.createdAt ";

        prescreptionBills = getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createPharmacyRetailBills() {
        pharmacyBillSearch.fetchSaleSearchDtosFromNativeBills(true);
    }

    public void createPharmacySaleBillItems() {
        pharmacyBillSearch.fetchSaleBillItemSearchDtos(getMaxResult());
    }

    public void createPharmacyAddToStockBills() {
        Date startTime = new Date();
        createPharmacyAddToBills(BillType.PharmacyAddtoStock, true);
    }

    public void createPharmacyAddToStockAllBills() {
        Date startTime = new Date();
        createPharmacyAddToBills(BillType.PharmacyAddtoStock, false);
    }

    public void createPharmacyAddToBills(BillType billtype, boolean maxNum) {
        String sql;
        Map m = new HashMap();

        sql = "Select b from Bill b where "
                + " b.createdAt between :fd and :td "
                + " and b.billType=:bt"
                + " and b.institution=:ins "
                + " and b.department=:ldep";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.deptId) like :billNo )";
            m.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getDepartment() != null && !getSearchKeyword().getDepartment().trim().equals("")) {
            sql += " and  ((b.department.name) like :dep )";
            m.put("dep", "%" + getSearchKeyword().getDepartment().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            try {
                Double netTotalValue = Double.parseDouble(getSearchKeyword().getNetTotal().trim());
                sql += " and (b.netTotal = :netTotal)";
                m.put("netTotal", netTotalValue);
            } catch (NumberFormatException e) {
                JsfUtil.addErrorMessage("Invalid Net Total value. Please enter a valid number.");
                return;
            }
        }

        sql += " order by b.createdAt desc  ";

        m.put("bt", billtype);
        m.put("fd", getFromDate());
        m.put("td", getToDate());
        m.put("ins", getSessionController().getInstitution());
        m.put("ldep", getSessionController().getLoggedUser().getDepartment());
//
        //

        if (maxNum == true) {
            bills = billFacade.findByJpql(sql, m, TemporalType.TIMESTAMP, 25);
        } else {
            bills = billFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
        }
        netTotal = 0.0;
        for (Bill b : bills) {
            netTotal += b.getNetTotal();
        }
    }

    // TODO(body: retention_calls_stubbed_member:createPharmacyRetailBills)
    public void createPharmacyWholesaleBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyWholesaleBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createPharmacyWholeTableRe() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyWholeTableRe — see lower::lir's module docs");
    }

    public void createPharmacyRetailAllBills() {
        pharmacyBillSearch.fetchSaleSearchDtosFromNativeBills(false);
    }

    // TODO(body: retention_calls_stubbed_member:createPharmacyRetailBills)
    public void createPharmacyWholesaleAllBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyWholesaleAllBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createPharmacyRetailBills)
    public void createPharmacyRetailBills(BillType billtype, boolean maxNum) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyRetailBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createPharmacyRetailBills(List<BillType> billtypes, boolean maxNum) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyRetailBills — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createPharmacyStaffBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyStaffBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createPharmacyTableRe() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyTableRe — see lower::lir's module docs");
    }

    public void createPharmacyTableReDto() {
        cashierPreBillSearchDtos = null;
        Map<String, Object> params = new HashMap<>();
        String jpql = (((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((("SELECT new com.divudi.core.data.dto.PharmacyCashierPreBillSearchDTO(" + "b.id, ") + "b.deptId, ") + "b.department.name, ") + "b.createdAt, ") + "COALESCE(creatorPerson.name, ''), ") + "b.refunded, ") + "refBill.createdAt, ") + "COALESCE(refCreatorPerson.name, ''), ") + "COALESCE(refBill.comments, ''), ") + "b.retired, ") + "b.retiredAt, ") + "b.cancelled, ") + "canBill.createdAt, ") + "COALESCE(canCreatorPerson.name, ''), ") + "COALESCE(canBill.comments, ''), ") + "b.total, ") + "b.discount, ") + "b.netTotal, ") + "b.paymentMethod, ") + "COALESCE(scheme.name, ''), ") + "COALESCE(patientPerson.name, ''), ") + "COALESCE(toStaffPerson.name, ''), ") + "COALESCE(toDept.name, ''), ") + "COALESCE(toInst.name, ''), ") + "paymentBill.id, ") + "COALESCE(paymentBill.deptId, ''), ") + "paymentBill.createdAt, ") + "COALESCE(refBillCreatorPerson.name, ''), ") + "paymentBill.cancelled, ") + "refBillCanBill.createdAt, ") + "COALESCE(refBillCanCreatorPerson.name, ''), ") + "paymentBill.refunded, ") + "refBillRefBill.createdAt, ") + "COALESCE(refBillRefCreatorPerson.name, '')) ") + "FROM PreBill b ") + "LEFT JOIN b.patient p ") + "LEFT JOIN p.person patientPerson ") + "LEFT JOIN b.creater creator ") + "LEFT JOIN creator.webUserPerson creatorPerson ") + "LEFT JOIN b.refundedBill refBill ") + "LEFT JOIN refBill.creater refCreator ") + "LEFT JOIN refCreator.webUserPerson refCreatorPerson ") + "LEFT JOIN b.cancelledBill canBill ") + "LEFT JOIN canBill.creater canCreator ") + "LEFT JOIN canCreator.webUserPerson canCreatorPerson ") + "LEFT JOIN b.paymentScheme scheme ") + "LEFT JOIN b.toStaff toStaff ") + "LEFT JOIN toStaff.person toStaffPerson ") + "LEFT JOIN b.toDepartment toDept ") + "LEFT JOIN b.toInstitution toInst ") + "LEFT JOIN b.referenceBill paymentBill ") + "LEFT JOIN paymentBill.creater refBillCreator ") + "LEFT JOIN refBillCreator.webUserPerson refBillCreatorPerson ") + "LEFT JOIN paymentBill.cancelledBill refBillCanBill ") + "LEFT JOIN refBillCanBill.creater refBillCanCreator ") + "LEFT JOIN refBillCanCreator.webUserPerson refBillCanCreatorPerson ") + "LEFT JOIN paymentBill.refundedBill refBillRefBill ") + "LEFT JOIN refBillRefBill.creater refBillRefCreator ") + "LEFT JOIN refBillRefCreator.webUserPerson refBillRefCreatorPerson ") + "WHERE b.billTypeAtomic = :billTypeAtomic ") + "AND b.institution = :ins ") + "AND b.createdAt BETWEEN :fromDate AND :toDate ") + "AND (b.retired = false OR b.retired IS NULL) ";
        jpql = checkSearchKeywordForSearch(jpql, params);
        if (paymentMethod != null) {
            jpql += " AND b.paymentMethod = :paymentMethod ";
            params.put("paymentMethod", paymentMethod);
        }
        jpql += " ORDER BY b.createdAt DESC";
        params.put("billTypeAtomic", BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER);
        params.put("ins", getSessionController().getInstitution());
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        cashierPreBillSearchDtos = (List<PharmacyCashierPreBillSearchDTO>) (getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP));
    }

    public void clearSearchKeywords() {
        searchKeyword = null;
    }

    private String checkSearchKeywordForSearch(String jpql4, Map<String, Object> params) {
        if (searchKeyword == null) {
            if (getSessionController().getDepartment() != null) {
                jpql4 += " AND b.department.name = :deptName ";
                params.put("deptName", getSessionController().getDepartment().getName());
            }
            return jpql4;
        }

        if (searchKeyword.getBillNo() != null && !searchKeyword.getBillNo().isEmpty()) {
            jpql4 += " AND (b.deptId like :billNo or paymentBill.deptId like :billNo) ";
            params.put("billNo", "%" + searchKeyword.getBillNo() + "%");
        }

        if (searchKeyword.getPatientName() != null && !searchKeyword.getPatientName().isEmpty()) {
            jpql4 += " AND LOWER(patientPerson.name) like :name ";
            params.put("name", "%" + searchKeyword.getPatientName().toLowerCase() + "%");
        }

        if (searchKeyword.getPatientPhone() != null && !searchKeyword.getPatientPhone().isEmpty()) {

            try {
                String phoneNo = searchKeyword.getPatientPhone();

                Long phoneNoLong = Long.valueOf(phoneNo);

                jpql4 += " AND (p.patientPhoneNumber = :mobile or p.patientMobileNumber = :mobile) ";
                params.put("mobile", phoneNoLong);

            } catch (NumberFormatException e) {
                JsfUtil.addErrorMessage("Phone number search key word is not valid");
            }

        }

        if (searchKeyword.getDepartment() != null && !searchKeyword.getDepartment().isEmpty()) {
            jpql4 += " AND LOWER(b.department.name) like :deptName ";
            params.put("deptName", "%" + searchKeyword.getDepartment().toLowerCase() + "%");
        } else if (getSessionController().getDepartment() != null) {
            jpql4 += " AND b.department.name = :deptName ";
            params.put("deptName", getSessionController().getDepartment().getName());
        }

        if (searchKeyword.getTotal() != null && !searchKeyword.getTotal().isEmpty()) {

            String total = searchKeyword.getTotal();

            try {
                double totalAsDouble = Double.valueOf(total);

                jpql4 += " AND b.total = :total ";
                params.put("total", totalAsDouble);

            } catch (NumberFormatException e) {
                JsfUtil.addErrorMessage("Total Search Keyword is invalid");
            }

        }

        if (searchKeyword.getNetTotal() != null && !searchKeyword.getNetTotal().isEmpty()) {

            String netTotal = searchKeyword.getNetTotal();

            try {
                double netTotalAsDouble = Double.valueOf(netTotal);

                jpql4 += " AND b.netTotal = :netTotal ";
                params.put("netTotal", netTotalAsDouble);

            } catch (NumberFormatException e) {
                JsfUtil.addErrorMessage("Net Total Search Keyword is invalid");
            }

        }

        return jpql4;
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void listPharmacyIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPharmacyIssue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listPharmacyPreBills)
    public void listStoreIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listStoreIssue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listPharmacyCancelledBills)
    public void listPharmacyCancelled() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPharmacyCancelled — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listPharmacyStoreReturnedBills)
    public void listPharmacyReturns() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPharmacyReturns — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listPharmacyStoreReturnedBills)
    public void listStoreReturns() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listStoreReturns — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listPharmacyBills)
    public void listPharmacyBilledBills(BillType bt) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPharmacyBilledBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listPharmacyBills)
    public void listPharmacyPreBills(BillType bt) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPharmacyPreBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listPharmacyBills)
    public void listPharmacyCancelledBills(BillType bt) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPharmacyCancelledBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listReturnBills)
    public void listPharmacyStoreReturnedBills(BillType bt) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPharmacyStoreReturnedBills — see lower::lir's module docs");
    }

    public ServiceSession getSelectedServiceSession() {
        return selectedServiceSession;
    }

    public void setSelectedServiceSession(ServiceSession selectedServiceSession) {
        this.selectedServiceSession = selectedServiceSession;
    }

    public Staff getCurrentStaff() {
        return currentStaff;
    }

    public void setCurrentStaff(Staff currentStaff) {
        this.currentStaff = currentStaff;
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void listPharmacyBills(BillType bt, Class bc) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listPharmacyBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void listReturnBills(BillType bt, Class bc) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listReturnBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableBht)
    public void createPharmacyTableBht() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyTableBht — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableBht)
    public void createStoreTableIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStoreTableIssue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableBht)
    public void createStoreTableBht() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStoreTableBht — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createTableBht(BillType btp) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableBht — see lower::lir's module docs");
    }

    public void listTransferIssuesToReceiveForLoggedDepartment() {
        fetchTransferIssuedListDtos(null);
    }

    public void listFullyReceivedTransferIssues() {
        fetchTransferIssuedListDtos(Boolean.TRUE);
    }

    public void listYetToReceiveTransferIssues() {
        fetchTransferIssuedListDtos(Boolean.FALSE);
    }

    public long getPendingTransferReceiveCountForLoggedDepartment() {
        if (getSessionController().getDepartment() == null) {
            return 0;
        }
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.PHARMACY_ISSUE);
        Map<String, Object> params = new HashMap<>();
        params.put("toDep", getSessionController().getDepartment());
        params.put("bTp", btas);
        params.put("fromDate", CommonFunctions.getStartOfDay(CommonFunctions.addDaysToDate(new Date(), -3L)));
        String jpql = "SELECT COUNT(b) FROM Bill b "
                + "WHERE b.retired = false "
                + "AND b.toDepartment = :toDep "
                + "AND b.billTypeAtomic IN :bTp "
                + "AND b.cancelled = false "
                + "AND b.fullyIssued = false "
                + "AND b.createdAt >= :fromDate ";
        return getBillFacade().findLongByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    private void fetchTransferIssuedListDtos(Boolean fullyIssuedFilter) {
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.PHARMACY_ISSUE);
        btas.add(BillTypeAtomic.PHARMACY_DIRECT_ISSUE);
        Map<String, Object> params = new HashMap<>();
        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        params.put("toDep", getSessionController().getDepartment());
        params.put("bTp", btas);

        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT NEW com.divudi.core.data.dto.PharmacyTransferIssuedListDTO(");
        jpql.append("b.id, b.deptId, d.name, b.departmentType, wup.name, stfp.name, ");
        jpql.append("b.createdAt, b.cancelled, b.fullyIssued, cbwup.name, cb.createdAt, b.billTypeAtomic) ");
        jpql.append("FROM Bill b ");
        jpql.append("LEFT JOIN b.department d ");
        jpql.append("LEFT JOIN b.creater wu ");
        jpql.append("LEFT JOIN wu.webUserPerson wup ");
        jpql.append("LEFT JOIN b.toStaff stf ");
        jpql.append("LEFT JOIN stf.person stfp ");
        jpql.append("LEFT JOIN b.cancelledBill cb ");
        jpql.append("LEFT JOIN cb.creater cbwu ");
        jpql.append("LEFT JOIN cbwu.webUserPerson cbwup ");
        jpql.append("WHERE b.retired = false ");
        jpql.append("AND b.toDepartment = :toDep ");
        jpql.append("AND b.billTypeAtomic IN :bTp ");
        jpql.append("AND b.createdAt BETWEEN :fromDate AND :toDate ");

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().isEmpty()) {
            jpql.append("AND UPPER(b.deptId) LIKE :billNo ");
            params.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }
        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().isEmpty()) {
            jpql.append("AND UPPER(stfp.name) LIKE :stf ");
            params.put("stf", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }
        if (getSearchKeyword().getFromDepartment() != null && !getSearchKeyword().getFromDepartment().trim().isEmpty()) {
            jpql.append("AND UPPER(d.name) LIKE :fDep ");
            params.put("fDep", "%" + getSearchKeyword().getFromDepartment().trim().toUpperCase() + "%");
        }

        if (fullyIssuedFilter != null) {
            if (Boolean.TRUE.equals(fullyIssuedFilter)) {
                jpql.append("AND b.fullyIssued = true ");
            } else {
                jpql.append("AND b.fullyIssued = false AND b.cancelled = false ");
            }
        }

        jpql.append("ORDER BY b.createdAt DESC ");

        transferIssuedListDtos = (List<PharmacyTransferIssuedListDTO>) getBillFacade()
                .findDTOsByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
        if (transferIssuedListDtos == null) {
            transferIssuedListDtos = new ArrayList<>();
        }

        if (!transferIssuedListDtos.isEmpty()) {
            List<Long> issuedBillIds = transferIssuedListDtos.stream()
                    .map(PharmacyTransferIssuedListDTO::getBillId)
                    .collect(Collectors.toList());
            List<PharmacyTransferReceivedListDTO> allReceived = fetchReceivedBillsForIssuedIds(issuedBillIds);
            Map<Long, List<PharmacyTransferReceivedListDTO>> byIssued = allReceived.stream()
                    .collect(Collectors.groupingBy(PharmacyTransferReceivedListDTO::getIssuedBillId));
            for (PharmacyTransferIssuedListDTO dto : transferIssuedListDtos) {
                dto.setReceivedBills(byIssued.getOrDefault(dto.getBillId(), new ArrayList<>()));
            }
        }
        populatePendingReceivePre(transferIssuedListDtos);
    }

    private void populatePendingReceivePre(List<PharmacyTransferIssuedListDTO> dtos) {
        if (dtos == null || dtos.isEmpty()) {
            return;
        }
        List<Long> issuedBillIds = dtos.stream()
                .map(PharmacyTransferIssuedListDTO::getBillId)
                .collect(Collectors.toList());
        String jpql = "SELECT b FROM Bill b "
                + "WHERE b.retired = false "
                + "AND b.cancelled = false "
                + "AND b.billTypeAtomic = :btp "
                + "AND b.backwardReferenceBill.id IN :issuedIds";
        Map<String, Object> params = new HashMap<>();
        params.put("btp", BillTypeAtomic.PHARMACY_RECEIVE_PRE);
        params.put("issuedIds", issuedBillIds);
        List<Bill> preBills = getBillFacade().findByJpql(jpql, params);
        if (preBills == null || preBills.isEmpty()) {
            return;
        }
        Map<Long, Long[]> preByIssued = new HashMap<>();
        for (Bill preBill : preBills) {
            if (preBill.getBackwardReferenceBill() == null) {
                continue;
            }
            Long issuedId = preBill.getBackwardReferenceBill().getId();
            boolean isFinalized = preBill.getCheckedBy() != null;
            preByIssued.put(issuedId, new Long[]{preBill.getId(), isFinalized ? 1L : 0L});
        }
        for (PharmacyTransferIssuedListDTO dto : dtos) {
            Long[] preInfo = preByIssued.get(dto.getBillId());
            if (preInfo != null) {
                dto.setPendingReceiveBillId(preInfo[0]);
                dto.setPendingReceiveIsFinalized(preInfo[1] == 1L);
            }
        }
    }

    private List<PharmacyTransferReceivedListDTO> fetchReceivedBillsForIssuedIds(List<Long> issuedBillIds) {
        Map<String, Object> params = new HashMap<>();
        params.put("btp", BillTypeAtomic.PHARMACY_RECEIVE);
        params.put("issuedBillIds", issuedBillIds);
        // Receive bills link back to the issued bill via backwardReferenceBill -
        // both the deprecated TransferReceiveController and the current
        // TransferReceiveNativeSqlController set it on every receive. referenceBill
        // is only set by one legacy code path, so filtering on it here silently
        // dropped every native-path receive from the issued list's "Received"
        // column (issue #20717).
        String jpql = "SELECT NEW com.divudi.core.data.dto.PharmacyTransferReceivedListDTO("
                + "b.id, b.backwardReferenceBill.id, b.deptId, b.cancelled) "
                + "FROM Bill b "
                + "WHERE b.retired = false "
                + "AND b.billTypeAtomic = :btp "
                + "AND b.backwardReferenceBill.id IN :issuedBillIds";
        List<PharmacyTransferReceivedListDTO> result = (List<PharmacyTransferReceivedListDTO>)
                getBillFacade().findDTOsByJpql(jpql, params);
        return result != null ? result : new ArrayList<>();
    }

    public void createIssueReport1() {
        String sql;
        HashMap tmp = new HashMap();
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        //tmp.put("dep", getSessionController().getDepartment());
        tmp.put("bTp", BillType.PharmacyTransferIssue);
        sql = "Select b From BilledBill b "
                + " where b.retired=false "
                //+ " and b.toDepartment=:dep "
                + " and b.billType= :bTp "
                + " and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.toStaff.person.name) like :stf )";
            tmp.put("stf", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getFrmDepartment() != null) {
            sql += " and b.department=:frmdep";
            tmp.put("frmdep", getSearchKeyword().getFrmDepartment());
        }

        if (getSearchKeyword().getToDepartment() != null) {
            sql += " and b.toDepartment=:tdep";
            tmp.put("tdep", getSearchKeyword().getToDepartment());
        }

        sql += " order by b.createdAt desc  ";

        List<Bill> list = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP);
        bills = new ArrayList<>();
        netTotalValue = 0.0;
        for (Bill b : list) {

            Bill refBill = getActiveRefBill(b);
            if (refBill == null) {
                netTotalValue += b.getNetTotal();
                bills.add(b);
            }
        }
    }

    public void createIssuePharmacyReport() {
        Date startTime = new Date();
//        fetchPharmacyBills(BillType.PharmacyTransferIssue, BillType.PharmacyTransferReceive);
        fetchPharmacyBillsNew(BillType.PharmacyTransferIssue, BillType.PharmacyTransferReceive);
    }

    public void createIssueStoreReport() {
        fetchPharmacyBills(BillType.StoreTransferIssue, BillType.StoreTransferReceive);
    }

    public void createPoNotPharmacyApproveReport() {
        Date startTime = new Date();

        fetchPharmacyBills(BillType.PharmacyOrder, BillType.PharmacyAdjustment);
    }

    public void createPoNotStoreApproveReport() {
        fetchPharmacyBills(BillType.StoreOrder, BillType.StoreOrderApprove);
    }

    public void fetchPharmacyBills(BillType billType, BillType billType2) {
        String sql;
        HashMap tmp = new HashMap();
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        //tmp.put("dep", getSessionController().getDepartment());
        tmp.put("bTp", billType);
        sql = "Select b From BilledBill b "
                + " where b.retired=false "
                //+ " and b.toDepartment=:dep "
                + " and b.billType= :bTp "
                + " and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.toStaff.person.name) like :stf )";
            tmp.put("stf", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getFrmDepartment() != null) {
            sql += " and b.department=:frmdep";
            tmp.put("frmdep", getSearchKeyword().getFrmDepartment());
        }

        if (getSearchKeyword().getToDepartment() != null) {
            sql += " and b.toDepartment=:tdep";
            tmp.put("tdep", getSearchKeyword().getToDepartment());
        }

        if (getSearchKeyword().getDepartment() != null && !getSearchKeyword().getDepartment().trim().equals("")) {
            sql += " and UPPER(b.toDepartment.name) LIKE :dep";
            tmp.put("dep", "%" + getSearchKeyword().getDepartment().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        List<Bill> list = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP);
        bills = new ArrayList<>();
        netTotalValue = 0.0;
        for (Bill b : list) {

            Bill refBill = getActiveRefBillnotApprove(b, billType2);
            if (refBill == null) {
                netTotalValue += b.getNetTotal();
                bills.add(b);
            }
        }
    }

    public void fetchPharmacyBillsNew(BillType billType, BillType billType2) {
        String sql;
        HashMap tmp = new HashMap();
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        //tmp.put("dep", getSessionController().getDepartment());
        tmp.put("bTp", billType);
        sql = "Select b From BilledBill b "
                + " where b.retired=false "
                + " and b.cancelled=false "
                + " and b.billType= :bTp "
                + " and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.toStaff.person.name) like :stf )";
            tmp.put("stf", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getFrmDepartment() != null) {
            sql += " and b.department=:frmdep";
            tmp.put("frmdep", getSearchKeyword().getFrmDepartment());
        }

        if (getSearchKeyword().getToDepartment() != null) {
            sql += " and b.toDepartment=:tdep";
            tmp.put("tdep", getSearchKeyword().getToDepartment());
        }

        sql += " order by b.createdAt desc  ";

        List<Bill> list = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP);
        bills = new ArrayList<>();
        netTotalValue = 0.0;
        for (Bill b : list) {

            Bill refBill = getActiveRefBillnotApprove(b, billType2);
            if (refBill == null) {
                netTotalValue += b.getNetTotal();
                bills.add(b);
            }
        }
    }

    public void createIssueTableStore() {
        Date startTime = new Date();

        String sql;
        HashMap tmp = new HashMap();
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("dep", getSessionController().getDepartment());
        tmp.put("bTp", BillType.StoreTransferIssue);
        sql = "Select b From BilledBill b where b.retired=false and "
                + " b.toDepartment=:dep and b.billType= :bTp "
                + " and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.deptId) like :billNo )";
            tmp.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.toStaff.person.name) like :stf )";
            tmp.put("stf", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getDepartment() != null && !getSearchKeyword().getDepartment().trim().equals("")) {
            sql += " and  ((b.department.name) like :dept )";
            tmp.put("dept", "%" + getSearchKeyword().getDepartment().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, 50);

        for (Bill b : bills) {
            b.setTmpRefBill(getRefBill(b));

        }
    }

    private Bill getRefBill(Bill b) {
        String sql = ("Select b From Bill b where b.retired=false " + " and b.cancelled=false and b.billType=:btp and ") + " b.referenceBill=:ref";
        HashMap hm = new HashMap();
        hm.put("ref", b);
        hm.put("btp", BillType.PharmacyTransferReceive);
        return getBillFacade().findFirstByJpql(sql, hm);
    }

    private Bill getPharmacyTransferReceivedBills(Bill pharmacyTransferIsseBill) {
        String sql = (((("Select b " + " From Bill b ") + " where b.retired=false ") + " and b.cancelled=false ") + " and b.billTypeAtomic=:btp and ") + " b.referenceBill=:ref";
        HashMap hm = new HashMap();
        hm.put("ref", pharmacyTransferIsseBill);
        hm.put("btp", BillTypeAtomic.PHARMACY_RECEIVE);
        return getBillFacade().findFirstByJpql(sql, hm);
    }

    private Bill getActiveRefBill(Bill b) {
        String sql = ((("Select b From BilledBill b " + " where b.retired=false ") + " and b.cancelled=false") + "  and b.billType=:btp") + " and b.backwardReferenceBill=:ref";
        HashMap hm = new HashMap();
        hm.put("ref", b);
        hm.put("btp", BillType.PharmacyTransferReceive);
        return getBillFacade().findFirstByJpql(sql, hm);
    }

    private Bill getActiveRefBillnotApprove(Bill b, BillType billType) {
        String sql = ((("Select b From BilledBill b " + " where b.retired=false ") + " and b.cancelled=false") + "  and b.billType=:btp") + " and b.backwardReferenceBill=:ref";
        HashMap hm = new HashMap();
        hm.put("ref", b);
        hm.put("btp", billType);
        return getBillFacade().findFirstByJpql(sql, hm);
    }

    public void makeNull() {
        fromDate = null;
        toDate = null;
        department = null;
        departments = null;
        institution = null;
        paymentMethod = null;
        searchKeyword = null;
        bills = null;
        pharmacyPurchaseOrderDtos = null;
        billSummaryRows = null;
        opdSaleSummaryDtos = null;
        netTotal = 0.0;
        discount = 0.0;
        grossTotal = 0.0;
        cashTotal = 0.0;
        cardTotal = 0.0;
        chequeTotal = 0.0;
        slipTotal = 0.0;
        totalOfOtherPayments = 0.0;
        billCount = 0.0;
        totalPaying = 0.0;
        serviceDepartment = null;
        billedDepartment = null;
        visitType = null;
        methodType = null;
        transferRequestsToApproveDtos = null;
    }

    public void resetTotals() {
        bills = null;
        billSummaryRows = null;
        netTotal = 0.0;
        discount = 0.0;
        grossTotal = 0.0;
        cashTotal = 0.0;
        cardTotal = 0.0;
        chequeTotal = 0.0;
        slipTotal = 0.0;
        totalOfOtherPayments = 0.0;
        billCount = 0.0;
        totalPaying = 0.0;
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void processPharmacyBillSearch() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPharmacyBillSearch — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createTableByBillType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableByBillType — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getContext)
    public void createGRNRegistory() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createGRNRegistory — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createTableByBillTypeAllDepartment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableByBillTypeAllDepartment — see lower::lir's module docs");
    }

    @Deprecated
    public void createRequestTable() {
        Date startTime = new Date();
        BillClassType[] billClassTypes = {BillClassType.CancelledBill, BillClassType.RefundBill};
        List<BillClassType> bct = Arrays.asList(billClassTypes);

        String sql;

        HashMap tmp = new HashMap();
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("toDep", getSessionController().getDepartment());
        tmp.put("bct", bct);
        tmp.put("bTp", BillType.PharmacyTransferRequest);
        tmp.put("billTypeAtomic", billTypeAtomic.PHARMACY_TRANSFER_REQUEST);

        sql = "Select b From Bill b where "
                + " b.retired=false and  b.toDepartment=:toDep"
                + " and b.billClassType not in :bct "
                + " and b.billTypeAtomic = :billTypeAtomic"
                + " and b.billType= :bTp and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.deptId) like :billNo )";
            tmp.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getDepartment() != null && !getSearchKeyword().getDepartment().trim().equals("")) {
            sql += " and  ((b.department.name) like :dep )";
            tmp.put("dep", "%" + getSearchKeyword().getDepartment().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, 50);

        for (Bill b : bills) {
            b.setListOfBill(getIssudBills(b));
        }
    }

    public void createRequestTableDto() {
        String jpql = "select new com.divudi.core.data.dto.PharmacyTransferRequestListDTO("
                + " b.id, "
                + " b.deptId, "
                + " b.createdAt, "
                + " b.department.name, "
                + " b.creater.webUserPerson.name, "
                + " b.completed, "
                + " b.fullyIssued, "
                + " b.cancelled, "
                + " cb.createdAt, "
                + " cbp.name)"
                + " from Bill b"
                + " left join b.cancelledBill cb"
                + " left join cb.creater cbu"
                + " left join cbu.webUserPerson cbp"
                + " where b.retired=false "
                + " and  b.toDepartment=:toDep"
                + " and b.billTypeAtomic = :billTypeAtomic"
                + " and b.createdAt between :fromDate and :toDate";
        HashMap<String, Object> params = new HashMap<>();
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        params.put("toDep", getSessionController().getDepartment());
        params.put("billTypeAtomic", BillTypeAtomic.PHARMACY_TRANSFER_REQUEST);

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            jpql += " and ((b.deptId) like :billNo)";
            params.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        // Open requests first, so cancelled ones never push them out of the 50-row limit.
        // CASE keeps the order null-safe for databases where the cancelled column holds NULL.
        jpql += " order by case when b.cancelled = true then 1 else 0 end, b.createdAt desc";

        transferRequestDtos = (List<PharmacyTransferRequestListDTO>) billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, 50, true);

        if (transferRequestDtos != null) {
            for (PharmacyTransferRequestListDTO dto : transferRequestDtos) {
                dto.setIssuedBills(fetchIssuedBillDtos(dto.getBillId()));
                // fullyIssued field is now fetched directly from database in the JPQL query above
            }
        }
    }

    public List<PharmacyTransferRequestIssueDTO> fetchIssuedBillDtos(Long requestId) {
        String jpql = ((((("select new com.divudi.core.data.dto.PharmacyTransferRequestIssueDTO(b.id, b.deptId, b.cancelled)" + " from Bill b") + " left join b.referenceBill ref") + " left join b.backwardReferenceBill bref") + " where b.retired = false") + " and b.billTypeAtomic = :bta") + " and (ref.id = :rid or bref.id = :rid)";
        HashMap<String, Object> params = new HashMap<>();
        params.put("bta", BillTypeAtomic.PHARMACY_ISSUE);
        params.put("rid", requestId);
        List<PharmacyTransferRequestIssueDTO> result = (List<PharmacyTransferRequestIssueDTO>) (billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP));
        return result;
    }

    public void createInwardBHTRequestTable() {
        Date startTime = new Date();
        BillClassType[] billClassTypes = {BillClassType.CancelledBill, BillClassType.RefundBill};
        List<BillClassType> bct = Arrays.asList(billClassTypes);

        String sql;

        HashMap tmp = new HashMap();
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("dep", getSessionController().getDepartment());
        tmp.put("bct", bct);
        tmp.put("bTp", BillType.InwardPharmacyRequest);
        tmp.put("bta", BillTypeAtomic.REQUEST_MEDICINE_INWARD);

        sql = "Select b From Bill b where "
                + " b.retired=false and  b.toDepartment=:dep "
                + " and b.billClassType not in :bct"
                + " and b.billType= :bTp and b.billTypeAtomic = :bta and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and (((b.insId) like :billNo ) or ((b.deptId) like :billNo )) ";
            tmp.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNumber() != null && !getSearchKeyword().getNumber().trim().equals("")) {
            sql += " and  (((b.patientEncounter.patient.code) =:number ) or ((b.patientEncounter.patient.phn) =:number )) ";
            tmp.put("number", getSearchKeyword().getNumber().trim().toUpperCase());
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.patientEncounter.bhtNo) like :bht )";
            tmp.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, 50);

        for (Bill b : bills) {
            b.setListOfBill(getBHTIssudBills(b));
        }
    }

    public void createBhtRequestDraftsTable() {
        Date startTime = new Date();
        BillClassType[] billClassTypes = {BillClassType.CancelledBill, BillClassType.RefundBill};
        List<BillClassType> bct = Arrays.asList(billClassTypes);

        String sql;

        HashMap tmp = new HashMap();
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("dep", getSessionController().getDepartment());
        tmp.put("bct", bct);
        tmp.put("bta", BillTypeAtomic.REQUEST_MEDICINE_INWARD_PRE);

        sql = "Select b From Bill b where "
                + " b.retired=false and  b.toDepartment=:dep "
                + " and b.billClassType not in :bct"
                + " and b.billTypeAtomic = :bta and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and (((b.insId) like :billNo ) or ((b.deptId) like :billNo )) ";
            tmp.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNumber() != null && !getSearchKeyword().getNumber().trim().equals("")) {
            sql += " and  (((b.patientEncounter.patient.code) =:number ) or ((b.patientEncounter.patient.phn) =:number )) ";
            tmp.put("number", getSearchKeyword().getNumber().trim().toUpperCase());
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.patientEncounter.bhtNo) like :bht )";
            tmp.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, 50);

        for (Bill b : bills) {
            b.setListOfBill(getBHTIssudBills(b));
        }
    }

    public void createInwardBHTForIssueTableAll() {
        createInwardBHTForIssueTable(null);
    }

    public void createInwardBHTForNotIssueTable() {
        createInwardBHTForIssueTable(true);
    }

    public String navigateToIssueForBhtRequests() {
        bills = createInwardPharmacyRequests();
        return "/ward/issue_for_bht_request_list";
    }

    public List<Bill> createInwardPharmacyRequests() {
        String sql;
        HashMap tmp = new HashMap();
        tmp.put("toDep", getSessionController().getDepartment());
        tmp.put("bTp", BillType.InwardPharmacyRequest);
        tmp.put("bta", BillTypeAtomic.REQUEST_MEDICINE_INWARD);
        sql = "Select b "
                + " From Bill b "
                + " where b.retired=false "
                + " and  b.toDepartment=:toDep"
                + " and b.billType=:bTp "
                + " and b.billTypeAtomic = :bta ";
        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.patientEncounter.bhtNo) like :bht )";
            tmp.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }
        sql += " order by b.createdAt desc  ";
        return getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, 100);
    }

    public void createInwardBHTForIssueOnlyTable() {
        createInwardBHTForIssueTable(false);
    }

    public void createInwardBHTForIssueTable(Boolean bool) {
        Date startTime = new Date();
        BillClassType[] billClassTypes = {BillClassType.CancelledBill, BillClassType.RefundBill};
        List<BillClassType> bct = Arrays.asList(billClassTypes);

        String sql;

        HashMap tmp = new HashMap();
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("toDep", getSessionController().getDepartment());
        tmp.put("bTp", BillType.InwardPharmacyRequest);
        tmp.put("bct", bct);
        tmp.put("bta", BillTypeAtomic.REQUEST_MEDICINE_INWARD);

        sql = "Select b From Bill b where "
                + " b.retired=false and  b.toDepartment=:toDep"
                + " and b.billClassType not in :bct"
                + " and b.billType= :bTp and b.billTypeAtomic = :bta and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and (((b.insId) like :billNo ) or ((b.deptId) like :billNo )) ";
            tmp.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNumber() != null && !getSearchKeyword().getNumber().trim().equals("")) {
            sql += "  and  (((b.patientEncounter.patient.code) =:number ) or ((b.patientEncounter.patient.phn) =:number )) ";
            tmp.put("number", getSearchKeyword().getNumber().trim().toUpperCase());
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.patientEncounter.bhtNo) like :bht )";
            tmp.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, 100);

        for (Bill b : bills) {
            b.setListOfBill(getBHTIssudBills(b));
        }

        if (bool != null) {
            // Batched form of the per-bill checkBillComponent loop — fixes the
            // N+1 pattern where each row re-ran 3 aggregate queries per line
            // item. Preserves exact semantics: same "issuable" predicate per
            // bill, same bs/removeAll behavior and bill ordering. See #22153.
            Map<Long, Boolean> issuableByBillId = pharmacySaleBhtController.checkBillComponentBatch(bills);
            List<Bill> bs = new ArrayList<>();
            for (Bill b : bills) {
                if (issuableByBillId.getOrDefault(b.getId(), false)) {
                    bs.add(b);
                }
            }
            if (bool) {
                bills = bs;
            } else {
                bills.removeAll(bs);
            }
        }

        // View-layer DTO mapping for issue #22517 — built in plain Java from
        // the already-filtered entity list above (not a JPQL projection),
        // since `bills` must stay List<Bill> for checkBillComponentBatch and
        // the downstream action listeners. See PharmacyBhtIssueRequestDTO.
        bhtIssueRequestRows = new ArrayList<>();
        for (Bill b : bills) {
            PharmacyBhtIssueRequestDTO dto = new PharmacyBhtIssueRequestDTO(b);
            List<PharmacyBhtIssuedBillDTO> issuedDtos = new ArrayList<>();
            for (Bill issued : b.getListOfBill()) {
                issuedDtos.add(new PharmacyBhtIssuedBillDTO(issued));
            }
            dto.setListOfBill(issuedDtos);
            bhtIssueRequestRows.add(dto);
        }
    }

    public long createInwardBHTForIssueBillCount() {
        String sql;

        HashMap tmp = new HashMap();
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("toDep", getSessionController().getDepartment());
        tmp.put("bTp", BillType.InwardPharmacyRequest);
        tmp.put("bta", BillTypeAtomic.REQUEST_MEDICINE_INWARD);

        sql = "Select COUNT(b) From Bill b "
                + " where b.retired=false "
                + " and b.toDepartment=:toDep "
                + " and b.cancelled=false "
                + " and b.billType= :bTp "
                + " and b.billTypeAtomic = :bta "
                + " and b.createdAt between :fromDate and :toDate ";

        long count = 0l;
        count = getBillFacade().countByJpql(sql, tmp, TemporalType.TIMESTAMP);

        return count;
    }

    public void createRequestTableStore() {
        Date startTime = new Date();

        String sql;

        HashMap tmp = new HashMap();
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("toDep", getSessionController().getDepartment());
        tmp.put("bTp", BillType.StoreTransferRequest);

        sql = "Select b From Bill b where "
                + " b.retired=false and  b.toDepartment=:toDep"
                + " and b.billType= :bTp and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.deptId) like :billNo )";
            tmp.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getDepartment() != null && !getSearchKeyword().getDepartment().trim().equals("")) {
            sql += " and  ((b.department.name) like :dep )";
            tmp.put("dep", "%" + getSearchKeyword().getDepartment().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP);

        for (Bill b : bills) {
            b.setListOfBill(getIssudBills(b));
        }
    }

    public void createListToCashRecieve() {
        String sql;

        HashMap tmp = new HashMap();
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("toWeb", getSessionController().getLoggedUser());
        tmp.put("bTp", BillType.CashOut);

        sql = "Select b From Bill b where "
                + " b.retired=false "
                + " and  b.toWebUser=:toWeb"
                + " and b.billType= :bTp"
                + " and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.insId) like :billNo )";
            tmp.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            sql += " and  ((b.netTotal) like :net )";
            tmp.put("net", "%" + getSearchKeyword().getNetTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPersonName() != null && !getSearchKeyword().getPersonName().trim().equals("")) {
            sql += " and  ((b.fromWebUser.webUserPerson.name) like :dep )";
            tmp.put("dep", "%" + getSearchKeyword().getPersonName().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, 50);
    }

    public void createPharmacyBillItemTable() {
        Date startTime = new Date();

        createPharmacyBillItemTable(BillType.PharmacyPre, BillType.PharmacySale);
    }

    public void createPharmacyWholeBillItemTable() {
        createPharmacyBillItemTable(BillType.PharmacyWholesalePre, BillType.PharmacyWholeSale);
    }

    public void createPharmacyBillItemTable(BillType billType, BillType refBillType) {
        //  searchBillItems = null;
        String sql;
        Map m = new HashMap();
        m.put("toDate", toDate);
        m.put("fromDate", fromDate);
        m.put("bType", billType);
        m.put("rBType", refBillType);
        m.put("ins", getSessionController().getInstitution());
        m.put("class", PreBill.class);
        m.put("rClass", BilledBill.class);

        sql = "select bi from BillItem bi"
                + " where  type(bi.bill)=:class and type(bi.bill.referenceBill)=:rClass"
                + " and bi.bill.institution=:ins"
                + " and bi.bill.billType=:bType and "
                + " bi.bill.referenceBill.billType=:rBType "
                + " and bi.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((bi.bill.patient.person.name) like :patientName )";
            m.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((bi.bill.deptId) like :billNo )";
            m.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((bi.netValue) like :total )";
            m.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((bi.item.name) like :itm )";
            m.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCode() != null && !getSearchKeyword().getCode().trim().equals("")) {
            sql += " and  ((bi.item.code) like :cde )";
            m.put("cde", "%" + getSearchKeyword().getCode().trim().toUpperCase() + "%");
        }

        sql += " order by bi.id desc  ";

        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP, 50);
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createPharmacyIssueBillItemTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyIssueBillItemTable — see lower::lir's module docs");
    }

    public void createStoreIssueBillItemTable() {
        Date startTime = new Date();
        //  searchBillItems = null;
        String sql;
        Map m = new HashMap();
        m.put("toDate", toDate);
        m.put("fromDate", fromDate);
        m.put("bType", BillType.StoreIssue);
        m.put("ins", getSessionController().getInstitution());
        m.put("class", PreBill.class);

        sql = "select bi from BillItem bi"
                + " where  type(bi.bill)=:class "
                + " and bi.bill.institution=:ins"
                + " and bi.bill.billType=:bType "
                + " and bi.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getToDepartment() != null && !getSearchKeyword().getToDepartment().trim().equals("")) {
            sql += " and  ((bi.bill.toDepartment.name) like :todept )";
            m.put("todept", "%" + getSearchKeyword().getToDepartment().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getFromDepartment() != null && !getSearchKeyword().getFromDepartment().trim().equals("")) {
            sql += " and  ((bi.bill.fromDepartment.name) like :fromdept )";
            m.put("fromdept", "%" + getSearchKeyword().getFromDepartment().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((bi.bill.deptId) like :billNo )";
            m.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((bi.netValue) like :total )";
            m.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((bi.item.name) like :itm )";
            m.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCode() != null && !getSearchKeyword().getCode().trim().equals("")) {
            sql += " and  ((bi.item.code) like :cde )";
            m.put("cde", "%" + getSearchKeyword().getCode().trim().toUpperCase() + "%");
        }

        sql += " order by bi.id desc  ";

        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP, 50);
    }

    public void createErronousStoreIssueBillItemTable() {
        Date startTime = new Date();
        //  searchBillItems = null;
        String sql;
        Map m = new HashMap();
        m.put("toDate", toDate);
        m.put("fromDate", fromDate);
        m.put("bType", BillType.StoreIssue);
        m.put("ins", getSessionController().getInstitution());
        m.put("class", PreBill.class);

        sql = "select bi from BillItem bi"
                + " where  type(bi.bill)=:class "
                + " and bi.bill.institution=:ins "
                + " and bi.bill.billType=:bType "
                + " and bi.item.retired=true "
                + " and bi.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((bi.bill.toDepartment.name) like :deptName )";
            m.put("deptName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((bi.bill.deptId) like :billNo )";
            m.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((bi.netValue) like :total )";
            m.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((bi.item.name) like :itm )";
            m.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCode() != null && !getSearchKeyword().getCode().trim().equals("")) {
            sql += " and  ((bi.item.code) like :cde )";
            m.put("cde", "%" + getSearchKeyword().getCode().trim().toUpperCase() + "%");
        }

        sql += " order by bi.id desc  ";

        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP, 50);
    }

    public void createPharmacyAdjustmentBillItemTable() {
        Map<String, Object> m = new HashMap<>();

        m.put("toDate", toDate);
        m.put("fromDate", fromDate);

        // Fall back to logged institution if none selected
        Institution effectiveInstitution = (institution != null) ? institution : getSessionController().getInstitution();
        m.put("ins", effectiveInstitution);

        // Use selected adjustment types when provided, otherwise include all adjustment types
        List<BillTypeAtomic> billTypeAtomics;
        if (selectedPharmacyAdjustmentTypes != null && !selectedPharmacyAdjustmentTypes.isEmpty()) {
            billTypeAtomics = selectedPharmacyAdjustmentTypes;
        } else {
            billTypeAtomics = Arrays.asList(
                    BillTypeAtomic.PHARMACY_ADJUSTMENT,
                    BillTypeAtomic.PHARMACY_ADJUSTMENT_CANCELLED,
                    BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT,
                    BillTypeAtomic.PHARMACY_STOCK_ADJUSTMENT_BILL,
                    BillTypeAtomic.PHARMACY_STAFF_STOCK_ADJUSTMENT,
                    BillTypeAtomic.PHARMACY_PURCHASE_RATE_ADJUSTMENT,
                    BillTypeAtomic.PHARMACY_RETAIL_RATE_ADJUSTMENT,
                    BillTypeAtomic.PHARMACY_WHOLESALE_RATE_ADJUSTMENT,
                    BillTypeAtomic.PHARMACY_COST_RATE_ADJUSTMENT,
                    BillTypeAtomic.PHARMACY_STOCK_EXPIRY_DATE_AJUSTMENT
            );
        }
        m.put("billTypeAtomics", billTypeAtomics);

        String jpql = "select new com.divudi.core.data.dto.PharmacyAdjustmentBillItemDTO("
                + "b.id, b.deptId, b.createdAt, b.billTypeAtomic,"
                + "bi.item.code, bi.item.name,"
                + "rb.cancelled, cb.createdAt,"
                + "rb.refunded, rbib.createdAt"
                + ") from BillItem bi"
                + " join bi.bill b"
                + " left join b.referenceBill rb"
                + " left join rb.cancelledBill cb"
                + " left join bi.referanceBillItem rbi"
                + " left join rbi.bill rbib"
                + " where (b.retired is null or b.retired=false)"
                + " and b.institution = :ins"
                + " and b.billTypeAtomic in :billTypeAtomics"
                + " and b.createdAt between :fromDate and :toDate";

        if (site != null) {
            jpql += " and b.department.site = :site";
            m.put("site", site);
        }

        if (department != null) {
            jpql += " and b.department = :dept";
            m.put("dept", department);
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().isEmpty()) {
            jpql += " and b.deptId like :billNo";
            m.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().isEmpty()) {
            jpql += " and bi.item.name like :itm";
            m.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCode() != null && !getSearchKeyword().getCode().trim().isEmpty()) {
            jpql += " and bi.item.code like :cde";
            m.put("cde", "%" + getSearchKeyword().getCode().trim().toUpperCase() + "%");
        }

        jpql += " order by b.id desc";

        pharmacyAdjustmentBillItemDtos = (List<PharmacyAdjustmentBillItemDTO>) getBillItemFacade().findLightsByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    public void createPharmacyAdjustmentBillItemTableForStockTaking() {
        fetchAdjustmentBillItemTableForStockTaking(BillType.PharmacyAdjustment);
    }

    public void createStoreAdjustmentBillItemTableForStockTaking() {
        fetchAdjustmentBillItemTableForStockTaking(BillType.StoreAdjustment);
    }

    private void fetchAdjustmentBillItemTableForStockTaking(BillType billType) {
        pharmacyAdjustmentRows = new ArrayList<>();

        if (getReportKeyWord().getDepartment() == null) {
            JsfUtil.addErrorMessage("Please Select Department");
            return;
        }
        String sql;
        Map m = new HashMap();

        sql = "select bi from BillItem bi"
                + " where  type(bi.bill)=:class "
                + " and bi.bill.institution=:ins "
                + " and bi.bill.department=:dep "
                + " and bi.bill.billType=:bType  "
                + " and bi.createdAt between :fromDate and :toDate ";

        if (getReportKeyWord().getCategory() != null) {
            sql += " and bi.item.category=:cat ";
            m.put("cat", getReportKeyWord().getCategory());
        }

        sql += " order by bi.item.name, bi.pharmaceuticalBillItem.stock.itemBatch.id ";

        m.put("toDate", toDate);
        m.put("fromDate", fromDate);
        m.put("bType", billType);
        m.put("ins", getSessionController().getInstitution());
        m.put("dep", getReportKeyWord().getDepartment());
        m.put("class", PreBill.class);

        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        dueTotal = 0.0;
        doneTotal = 0.0;
        netTotal = 0.0;

        if (getReportKeyWord().isAdditionalDetails()) {
            createAdjustmentRow(null, null, billItems);
        } else {
            m = new HashMap();
            sql = "select s from Stock s "
                    + " where s.department=:d "
                    + " and s.stock>=0 "
                    + " and s.itemBatch.item.departmentType!=:depty ";

            if (getReportKeyWord().getCategory() != null) {
                sql += " and s.itemBatch.item.category=:cat ";
                m.put("cat", getReportKeyWord().getCategory());
            }

            sql += " order by s.itemBatch.item.name,s.itemBatch.id ";
            m.put("d", getReportKeyWord().getDepartment());
            m.put("depty", DepartmentType.Inventry);
            List<Stock> stocks = getStockFacade().findByJpql(sql, m);
            for (Stock s : stocks) {
                boolean flag = true;
                int i = 1;
                for (BillItem bi : billItems) {
                    if (s.equals(bi.getPharmaceuticalBillItem().getStock())) {
                        createAdjustmentRow(null, bi, null);
                        flag = false;
                        i++;
                        break;
                    }
                    i++;
                }
                if (flag) {
                    if (s.getStock() > 0) {
                        createAdjustmentRow(s, null, null);
                    } else {
                    }
                }
            }

        }
    }

    public void createAdjustmentRow(Stock s, BillItem bi, List<BillItem> billItems) {
        PharmacyAdjustmentRow row;
        if (s != null) {
            row = new PharmacyAdjustmentRow(s.getItemBatch().getItem(),
                    s.getItemBatch().getPurcahseRate(),
                    s.getItemBatch().getRetailsaleRate(),
                    s.getStock(),
                    s.getStock(),
                    0,
                    s.getItemBatch().getBatchNo(),
                    s.getItemBatch().getDateOfExpire());
            dueTotal += row.getBefoerVal();
            doneTotal += row.getAfterVal();
            netTotal += row.getAdjusetedVal();
            pharmacyAdjustmentRows.add(row);
        }
        if (bi != null) {
            row = new PharmacyAdjustmentRow(bi.getItem(),
                    bi.getPharmaceuticalBillItem().getStock().getItemBatch().getPurcahseRate(),
                    bi.getPharmaceuticalBillItem().getStock().getItemBatch().getRetailsaleRate(),
                    bi.getPharmaceuticalBillItem().getStockHistory().getStockQty(),
                    bi.getQty(),
                    bi.getQty() - bi.getPharmaceuticalBillItem().getStockHistory().getStockQty(),
                    bi.getPharmaceuticalBillItem().getStock().getItemBatch().getBatchNo(),
                    bi.getPharmaceuticalBillItem().getStock().getItemBatch().getDateOfExpire());
            dueTotal += row.getBefoerVal();
            doneTotal += row.getAfterVal();
            netTotal += row.getAdjusetedVal();
            pharmacyAdjustmentRows.add(row);
        }
        if (billItems != null) {
            for (BillItem bii : billItems) {
                try {
                    row = new PharmacyAdjustmentRow(bii.getItem(),
                            bii.getPharmaceuticalBillItem().getStock().getItemBatch().getPurcahseRate(),
                            bii.getPharmaceuticalBillItem().getStock().getItemBatch().getRetailsaleRate(),
                            bii.getPharmaceuticalBillItem().getStockHistory().getStockQty(),
                            bii.getQty(),
                            bii.getQty() - bii.getPharmaceuticalBillItem().getStockHistory().getStockQty(),
                            bii.getPharmaceuticalBillItem().getStock().getItemBatch().getBatchNo(),
                            bii.getPharmaceuticalBillItem().getStock().getItemBatch().getDateOfExpire());
                    dueTotal += row.getBefoerVal();
                    doneTotal += row.getAfterVal();
                    netTotal += row.getAdjusetedVal();
                    pharmacyAdjustmentRows.add(row);
                } catch (Exception e) {
                }
            }
        }
    }

    public void createStoreAdjustmentBillItemTable() {
        Date startTime = new Date();
        //  searchBillItems = null;
        String sql;
        Map m = new HashMap();
        m.put("toDate", toDate);
        m.put("fromDate", fromDate);
        m.put("bType", BillType.StoreAdjustment);
        m.put("ins", getSessionController().getInstitution());
        m.put("class", PreBill.class);

        sql = "select bi from BillItem bi"
                + " where  type(bi.bill)=:class "
                + " and bi.bill.institution=:ins"
                + " and bi.bill.billType=:bType  "
                + " and bi.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((bi.bill.deptId) like :billNo )";
            m.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((bi.item.name) like :itm )";
            m.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCode() != null && !getSearchKeyword().getCode().trim().equals("")) {
            sql += " and  ((bi.item.code) like :cde )";
            m.put("cde", "%" + getSearchKeyword().getCode().trim().toUpperCase() + "%");
        }

        sql += " order by bi.id desc  ";

        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createPaymentHistoryTable() {
        bills = new ArrayList<>();
        List<BillTypeAtomic> bta = new ArrayList<>();
        bta.add(BillTypeAtomic.SUPPLEMENTARY_INCOME);
        bta.add(BillTypeAtomic.SUPPLEMENTARY_INCOME_CANCELLED);
        bta.add(BillTypeAtomic.OPERATIONAL_EXPENSES);
        bta.add(BillTypeAtomic.OPERATIONAL_EXPENSES_CANCELLED);
        String sql = ((("select bi " + " from Bill bi ") + " where bi.retired=:ret ") + " and bi.billTypeAtomic IN :bTypeList") + " and bi.createdAt BETWEEN :fd and :td ";
        Map<String, Object> m = new HashMap<>();
        m.put("bTypeList", bta);
        m.put("ret", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        bills = getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createDrawerAdjustmentTable() {
        //  searchBillItems = null;
        String sql;
        Map m = new HashMap();
        m.put("toDate", toDate);
        m.put("fromDate", fromDate);
        m.put("bType", BillType.DrawerAdjustment);
        m.put("ins", getSessionController().getInstitution());
        m.put("class", BilledBill.class);

        sql = "select bi from Bill bi"
                + " where  type(bi)=:class "
                + " and bi.institution=:ins"
                + " and bi.billType=:bType  "
                + " and bi.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((bi.insId) like :billNo )";
            m.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        sql += " order by bi.id desc  ";

        bills = getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP, 50);
    }

    public void createPharmacyBillItemTableIssue() {
        createBillItemTableBht(BillType.StoreIssue);
    }

    public void createPharmacyBillItemTableBht() {
        Date startTime = new Date();

        createBillItemTableBht(BillType.PharmacyBhtPre);
    }

    public void createStoreBillItemTableBht() {
        createBillItemTableBht(BillType.StoreBhtPre);
    }

    public List<BillItem> getBillItem() {
        return billItem;
    }

    public void setBillItem(List<BillItem> billItem) {
        this.billItem = billItem;
    }

    public void createBillItemTableBht(BillType btp) {
        //  searchBillItems = null;
        String sql;
        Map m = new HashMap();
        m.put("toDate", toDate);
        m.put("fromDate", fromDate);
        m.put("bType", btp);
        m.put("ins", getSessionController().getInstitution());
        m.put("class", PreBill.class);

        sql = "select bi from BillItem bi"
                + " where  type(bi.bill)=:class "
                + " and bi.bill.institution=:ins"
                + " and bi.bill.billType=:bType and "
                + " bi.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getFrmDepartment() != null) {
            sql += " and bi.bill.department=:dep";
            m.put("dep", getSearchKeyword().getFrmDepartment());
        }

        if (getSearchKeyword().getFrmDepartment() != null) {
            sql += " and bi.bill.department=:dep";
            m.put("dep", getSearchKeyword().getFrmDepartment());
        }

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((bi.bill.patient.person.name) like :patientName )";
            m.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNumber() != null && !getSearchKeyword().getNumber().trim().equals("")) {
            sql += " and  (((bi.bill.patientEncounter.patient.code) =:number ) or ((bi.bill.patientEncounter.patient.phn) =:number )) ";
            m.put("number", getSearchKeyword().getNumber().trim().toUpperCase());
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((bi.bill.deptId) like :billNo )";
            m.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((bi.netValue) like :total )";
            m.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((bi.item.name) like :itm )";
            m.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCode() != null && !getSearchKeyword().getCode().trim().equals("")) {
            sql += " and  ((bi.item.code) like :cde )";
            m.put("cde", "%" + getSearchKeyword().getCode().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((bi.bill.patientEncounter.bhtNo) like :bht )";
            m.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getAdmissionType() != null) {
            sql += " and bi.bill.patientEncounter.admissionType=:admissionType ";
            m.put("admissionType", getSearchKeyword().getAdmissionType());
        }

        sql += " order by bi.id desc  ";

        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP, 50);
    }

    public void createPoRequestedAndApprovedPharmacy() {
        createPoRequestedAndApproved(InstitutionType.Dealer, BillType.PharmacyOrder);
    }

    public void createPoRequestedAndApprovedStore() {
        Date startTime = new Date();
        createPoRequestedAndApproved(InstitutionType.StoreDealor, BillType.StoreOrder);
    }

    public void createPoRequestedAndApproved(InstitutionType institutionType, BillType bt) {
        bills = null;
        String sql = "";
        HashMap tmp = new HashMap();
        sql = ((("Select b From BilledBill b where " + " b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.toInstitution.institutionType=:insTp ") + " and b.billType= :bTp  ";
        sql += createKeySql(tmp);
        sql += " order by b.createdAt desc  ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("insTp", institutionType);
        tmp.put("bTp", bt);
        bills = getBillFacade().findByJpqlWithoutCache(sql, tmp, TemporalType.TIMESTAMP, maxResult);
    }

    public void createShiftShortageBillsTable() {
        bills = null;
        bills = new ArrayList<>();
        String sql;
        Map m = new HashMap();
        sql = (((("Select b From Bill b where " + " b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.billTypeAtomic=:bTA ") + " and b.billType=:bT ") + " and b.creater=:user ";
        m.put("fromDate", fromDate);
        m.put("toDate", toDate);
        m.put("bTA", BillTypeAtomic.FUND_SHIFT_SHORTAGE_BILL);
        m.put("bT", BillType.ShiftShortage);
        m.put("user", sessionController.getLoggedUser());
        bills = getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createAllShiftShortageBillsTable() {
        bills = null;
        bills = new ArrayList<>();
        String sql;
        Map m = new HashMap();
        sql = ((("Select b From Bill b where " + " b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.billTypeAtomic=:bTA ") + " and b.billType=:bT ";
        m.put("fromDate", fromDate);
        m.put("toDate", toDate);
        m.put("bTA", BillTypeAtomic.FUND_SHIFT_SHORTAGE_BILL);
        m.put("bT", BillType.ShiftShortage);
        bills = getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createApprovedPharmacy() {
        Date startTime = new Date();

        createApproved(InstitutionType.Dealer, BillType.PharmacyOrder);
    }

    public void createApprovedStore() {
        Date startTime = new Date();
        createApproved(InstitutionType.StoreDealor, BillType.StoreOrder);
    }

    public void createApproved(InstitutionType institutionType, BillType bt) {
        bills = null;
        String sql = "";
        HashMap tmp = new HashMap();
        sql = ((((("Select b From BilledBill b where" + " b.referenceBill.creater is not null ") + " and b.referenceBill.cancelled=false ") + " and b.toInstitution.institutionType=:insTp ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.billType= :bTp  ";
        sql += createKeySql(tmp);
        sql += " order by b.createdAt desc  ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("insTp", institutionType);
        tmp.put("bTp", bt);
        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult);
    }

    public void createNotApprovedPharmacy() {
        Date startTime = new Date();
        createNotApproved(InstitutionType.Dealer, BillType.PharmacyOrder);
    }

    public String navigateToPharmacyGrnFinalize() {
        bills = null;
        return "/pharmacy/pharmacy_grn_list_to_finalize?faces-redirect=true";
    }

    public String navigateToPharmacyGrnApprove() {
        bills = null;
        return "/pharmacy/pharmacy_grn_list_to_approve?faces-redirect=true";
    }

    public String navigateToPharmacyGrnListForReturn() {
        bills = null;
        return "/pharmacy/pharmacy_grn_list_for_return?faces-redirect=true";
    }

    public String navigateToPharmacyGrnReturnRequest() {
        bills = null;
        return "/pharmacy/pharmacy_grn_return_request?faces-redirect=true";
    }

    public String navigateToPharmacyPurchaseOrderReceive() {
        bills = null;
        return "/pharmacy/pharmacy_purchase_order_list_for_recieve?faces-redirect=true";
    }

    public void fillOnlySavedPharmacyPo() {
        pharmacyPurchaseOrderDtos = null;
        HashMap tmp = new HashMap();
        String sql;
        sql = ((((((((((((((((("SELECT new com.divudi.core.data.dto.PharmacyPurchaseOrderDTO(" + "b.id, ") + "b.deptId, ") + "b.createdAt, ") + "b.netTotal, ") + "b.paymentMethod, ") + "b.cancelled, ") + "b.consignment, ") + "b.creater.webUserPerson.name, ") + "b.toInstitution.name, ") + "b.department.name") + ") FROM BilledBill b where ") + " b.referenceBill is null ") + " and b.toInstitution.institutionType=:insTp ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.billType= :bTp  ") + " and b.checkedBy is null") + " and b.department=:dept";
        sql += createKeySqlSearchForPoCancelDto(tmp);
        sql += " order by b.createdAt desc  ";
        if ((getToDate() == null) || (getFromDate() == null)) {
            pharmacyPurchaseOrderDtos = new ArrayList<>();
            return;
        }
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("insTp", InstitutionType.Dealer);
        tmp.put("bTp", BillType.PharmacyOrder);
        if ((sessionController != null) && (sessionController.getDepartment() != null)) {
            tmp.put("dept", sessionController.getDepartment());
        } else {
            pharmacyPurchaseOrderDtos = new ArrayList<>();
            return;
        }
        pharmacyPurchaseOrderDtos = (List<PharmacyPurchaseOrderDTO>) (getBillFacade().findLightsByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult));
    }

    public void fillOnlyFinalizedPharmacyPo() {
        bills = null;
        HashMap tmp = new HashMap();
        String sql;
        sql = (((((("Select b From BilledBill b where " + " b.referenceBill is null ") + " and b.toInstitution.institutionType=:insTp ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.billType= :bTp  ") + " and b.checkedBy is not null") + " and b.department=:dept";
        sql += createKeySqlSearchForPoCancel(tmp);
        sql += " order by b.createdAt desc  ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("insTp", InstitutionType.Dealer);
        tmp.put("bTp", BillType.PharmacyOrder);
        tmp.put("dept", sessionController.getDepartment());
        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult);
    }

    public void createPoRequestedAndApprovedPharmacyDto() {
        createPoRequestedAndApprovedDto(InstitutionType.Dealer, BillType.PharmacyOrder);
    }

    public void createApprovedPharmacyDto() {
        createApprovedDto(InstitutionType.Dealer, BillType.PharmacyOrder);
    }

    public void fillOnlyFinalizedPharmacyPoDto() {
        pharmacyPurchaseOrderDtos = null;
        HashMap tmp = new HashMap();
        String sql;
        sql = (((((((((((((((((((((((("SELECT new com.divudi.core.data.dto.PharmacyPurchaseOrderDTO(" + "b.id, ") + "b.deptId, ") + "b.checkeAt, ") + "b.netTotal, ") + "b.paymentMethod, ") + "b.cancelled, ") + "b.consignment, ") + "createrPerson.name, ") + "b.toInstitution.name, ") + "b.department.name, ") + "checkedByUser.id, ") + "checkedByPerson.name) ") + "FROM BilledBill b ") + "LEFT JOIN b.creater creater ") + "LEFT JOIN creater.webUserPerson createrPerson ") + "LEFT JOIN b.checkedBy checkedByUser ") + "LEFT JOIN checkedByUser.webUserPerson checkedByPerson ") + "WHERE ") + "b.referenceBill is null ") + "and b.toInstitution.institutionType=:insTp ") + "and b.checkeAt between :fromDate and :toDate ") + "and b.retired=false ") + "and b.billType=:bTp ") + "and b.checkedBy is not null ") + "and b.department=:dept";
        sql += createKeySqlSearchForPoCancelDto(tmp);
        sql += " order by b.checkeAt desc ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("insTp", InstitutionType.Dealer);
        tmp.put("bTp", BillType.PharmacyOrder);
        tmp.put("dept", sessionController.getDepartment());
        pharmacyPurchaseOrderDtos = (List<PharmacyPurchaseOrderDTO>) (getBillFacade().findLightsByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult));
    }

    public void createPoRequestedAndApprovedDto(InstitutionType institutionType, BillType bt) {
        pharmacyPurchaseOrderDtos = null;
        String sql = "";
        HashMap tmp = new HashMap();
        sql = (((((((((((((((((((((((((((((((("SELECT new com.divudi.core.data.dto.PharmacyPurchaseOrderDTO(" + "b.id, ") + "b.deptId, ") + "b.createdAt, ") + "b.netTotal, ") + "b.paymentMethod, ") + "b.cancelled, ") + "b.consignment, ") + "createrPerson.name, ") + "b.toInstitution.name, ") + "b.department.name, ") + "refBill.id, ") + "refBill.deptId, ") + "refBill.createdAt, ") + "refBill.netTotal, ") + "refBill.paymentMethod, ") + "refCreaterPerson.name, ") + "refBill.cancelled, ") + "checkedByUser.id, ") + "checkedByPerson.name) ") + "FROM BilledBill b ") + "LEFT JOIN b.creater creater ") + "LEFT JOIN creater.webUserPerson createrPerson ") + "LEFT JOIN b.referenceBill refBill ") + "LEFT JOIN refBill.creater refCreater ") + "LEFT JOIN refCreater.webUserPerson refCreaterPerson ") + "LEFT JOIN b.checkedBy checkedByUser ") + "LEFT JOIN checkedByUser.webUserPerson checkedByPerson ") + "WHERE ") + "b.createdAt between :fromDate and :toDate ") + "and b.retired=false ") + "and b.toInstitution.institutionType=:insTp ") + "and b.billType=:bTp ") + "and b.checkedBy is not null ";
        sql += createKeySqlDto(tmp);
        sql += " order by b.createdAt desc ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("insTp", institutionType);
        tmp.put("bTp", bt);
        pharmacyPurchaseOrderDtos = (List<PharmacyPurchaseOrderDTO>) (getBillFacade().findLightsByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult));
    }

    public void createApprovedDto(InstitutionType institutionType, BillType bt) {
        pharmacyPurchaseOrderDtos = null;
        String sql = "";
        HashMap tmp = new HashMap();
        sql = ((((((((((((((((((((((((((((((((("SELECT new com.divudi.core.data.dto.PharmacyPurchaseOrderDTO(" + "b.id, ") + "b.deptId, ") + "b.checkeAt, ") + "b.netTotal, ") + "b.paymentMethod, ") + "b.cancelled, ") + "b.consignment, ") + "createrPerson.name, ") + "b.toInstitution.name, ") + "b.department.name, ") + "refBill.id, ") + "refBill.deptId, ") + "refBill.createdAt, ") + "refBill.netTotal, ") + "refBill.paymentMethod, ") + "refCreaterPerson.name, ") + "refBill.cancelled, ") + "checkedByUser.id, ") + "checkedByPerson.name) ") + "FROM BilledBill b ") + "LEFT JOIN b.creater creater ") + "LEFT JOIN creater.webUserPerson createrPerson ") + "LEFT JOIN b.referenceBill refBill ") + "LEFT JOIN refBill.creater refCreater ") + "LEFT JOIN refCreater.webUserPerson refCreaterPerson ") + "LEFT JOIN b.checkedBy checkedByUser ") + "LEFT JOIN checkedByUser.webUserPerson checkedByPerson ") + "WHERE ") + "refCreater is not null ") + "and refBill.cancelled=false ") + "and b.toInstitution.institutionType=:insTp ") + "and b.checkeAt between :fromDate and :toDate ") + "and b.retired=false ") + "and b.billType=:bTp ";
        sql += createKeySqlDto(tmp);
        sql += " order by b.checkeAt desc ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("insTp", institutionType);
        tmp.put("bTp", bt);
        pharmacyPurchaseOrderDtos = (List<PharmacyPurchaseOrderDTO>) (getBillFacade().findLightsByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult));
    }

    private String createKeySqlDto(HashMap tmp) {
        String sql = "";

        if (getSearchKeyword().getRequestNo() != null && !getSearchKeyword().getRequestNo().trim().equals("")) {
            sql += " and ((b.qutationNumber) like :qutNo )";
            tmp.put("qutNo", "%" + getSearchKeyword().getRequestNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getToInstitution() != null && !getSearchKeyword().getToInstitution().trim().equals("")) {
            sql += " and ((b.toInstitution.name) like :toIns )";
            tmp.put("toIns", "%" + getSearchKeyword().getToInstitution().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getDepartment() != null && !getSearchKeyword().getDepartment().trim().equals("")) {
            sql += " and ((b.department.name) like :dep )";
            tmp.put("dep", "%" + getSearchKeyword().getDepartment().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getRefBillNo() != null && !getSearchKeyword().getRefBillNo().trim().equals("")) {
            sql += " and ((b.referenceBill.deptId) like :refNo )";
            tmp.put("refNo", "%" + getSearchKeyword().getRefBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCreator() != null && !getSearchKeyword().getCreator().trim().equals("")) {
            sql += " and ((b.creater.webUserPerson.name) like :crt )";
            tmp.put("crt", "%" + getSearchKeyword().getCreator().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and (abs(b.netTotal) like :reqTotal )";
            tmp.put("reqTotal", "%" + getSearchKeyword().getTotal().trim() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            sql += " and (abs(b.referenceBill.netTotal) like :appTotal )";
            tmp.put("appTotal", "%" + getSearchKeyword().getNetTotal().trim() + "%");
        }

        return sql;
    }

    private String createKeySqlSearchForPoCancelDto(HashMap tmp) {
        String sql = "";

        if (getSearchKeyword().getToInstitution() != null && !getSearchKeyword().getToInstitution().trim().equals("")) {
            sql += " and ((b.toInstitution.name) like :toIns )";
            tmp.put("toIns", "%" + getSearchKeyword().getToInstitution().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCreator() != null && !getSearchKeyword().getCreator().trim().equals("")) {
            sql += " and ((b.creater.webUserPerson.name) like :crt )";
            tmp.put("crt", "%" + getSearchKeyword().getCreator().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getDepartment() != null && !getSearchKeyword().getDepartment().trim().equals("")) {
            sql += " and ((b.department.name) like :dep )";
            tmp.put("dep", "%" + getSearchKeyword().getDepartment().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and (abs(b.netTotal) like :total )";
            tmp.put("total", "%" + getSearchKeyword().getTotal().trim() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and ((b.deptId) like :billNo )";
            tmp.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        return sql;
    }

    public void fillOnlySavedGrnReturns() {
        bills = null;
        HashMap tmp = new HashMap();
        String sql;
        sql = ((((("Select b From RefundBill b where " + " b.referenceBill is not null ") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.billType= :bTp  ") + " and b.checkedBy is null";
        sql += createKeySqlSearchForGrnReturn(tmp);
        sql += " order by b.createdAt desc  ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("bTp", BillType.PharmacyGrnReturn);
        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult);
    }

    public void fillOnlyFinalizedGrnReturns() {
        bills = null;
        HashMap tmp = new HashMap();
        String sql;
        sql = ((((("Select b From RefundBill b where " + " b.referenceBill is not null ") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.billType= :bTp  ") + " and b.checkedBy is not null";
        sql += createKeySqlSearchForGrnReturn(tmp);
        sql += " order by b.createdAt desc  ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("bTp", BillType.PharmacyGrnReturn);
        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult);
    }

    public void fillOnlyFinalizedDirectPurchaseReturns() {
        bills = null;
        HashMap tmp = new HashMap();
        String sql;
        sql = (((((((("Select b From RefundBill b where " + " b.referenceBill is not null ") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.billType= :bTp  ") + " and b.checkedBy is not null") + " and b.department = :dept") + " and b.institution = :ins") + " and b.billTypeAtomic = :billTypeAtomic";
        sql += createKeySqlSearchForGrnReturn(tmp);
        sql += " order by b.createdAt desc  ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("bTp", BillType.PurchaseReturn);
        tmp.put("dept", sessionController.getDepartment());
        tmp.put("ins", sessionController.getInstitution());
        tmp.put("billTypeAtomic", BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_REFUND);
        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult);
    }

    public void createGrnReturnRequestedAndApproved() {
        Date startTime = new Date();
        createGrnReturnRequestedAndApproved(InstitutionType.Dealer, BillType.PharmacyGrnReturn);
    }

    public void createApprovedGrnReturns() {
        Date startTime = new Date();
        createApprovedGrnReturns(InstitutionType.Dealer, BillType.PharmacyGrnReturn);
    }

    private void createGrnReturnRequestedAndApproved(InstitutionType institutionType, BillType billType) {
        HashMap tmp = new HashMap();
        String sql;
        sql = ((("SELECT b FROM RefundBill b WHERE " + "b.retired = false ") + "and b.billType = :bTp ") + "and b.createdAt between :fromDate and :toDate ") + "and b.toInstitution.institutionType = :insTp ";
        sql += createKeySqlSearchForGrnReturn(tmp);
        sql += " ORDER BY b.createdAt DESC ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("bTp", billType);
        tmp.put("insTp", institutionType);
        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult);
    }

    private void createApprovedGrnReturns(InstitutionType institutionType, BillType billType) {
        HashMap tmp = new HashMap();
        String sql;
        sql = (((((("SELECT b FROM RefundBill b WHERE " + "b.retired = false ") + "and b.cancelled = false ") + "and b.billType = :bTp ") + "and b.createdAt between :fromDate and :toDate ") + "and b.toInstitution.institutionType = :insTp ") + "and b.billedBill is not null ") + "and b.referenceBill is not null ";
        sql += createKeySqlSearchForGrnReturn(tmp);
        sql += " ORDER BY b.createdAt DESC ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("bTp", billType);
        tmp.put("insTp", institutionType);
        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult);
    }

    private String createKeySqlSearchForGrnReturn(HashMap tmp) {
        String sql = "";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.deptId) like :billNo )";
            tmp.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            sql += " and  (abs(b.netTotal) like :netTotal )";
            tmp.put("netTotal", "%" + getSearchKeyword().getNetTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  (abs(b.total) like :total )";
            tmp.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getToInstitution() != null && !getSearchKeyword().getToInstitution().trim().equals("")) {
            sql += " and  ((b.toInstitution.name) like :toIns )";
            tmp.put("toIns", "%" + getSearchKeyword().getToInstitution().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCreator() != null && !getSearchKeyword().getCreator().trim().equals("")) {
            sql += " and  ((b.creater.webUserPerson.name) like :cr )";
            tmp.put("cr", "%" + getSearchKeyword().getCreator().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getDepartment() != null && !getSearchKeyword().getDepartment().trim().equals("")) {
            sql += " and  ((b.department.name) like :dep )";
            tmp.put("dep", "%" + getSearchKeyword().getDepartment().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getRefBillNo() != null && !getSearchKeyword().getRefBillNo().trim().equals("")) {
            sql += " and  ((b.referenceBill.deptId) like :refBillNo )";
            tmp.put("refBillNo", "%" + getSearchKeyword().getRefBillNo().trim().toUpperCase() + "%");
        }

        return sql;
    }

    public void fillOnlySavedPharmacyTransferRequest() {
        bills = null;
        HashMap tmp = new HashMap();
        String sql;
        sql = ((((("Select b From Bill b where " + " b.checkedBy is null ") + " and b.institution = :ins ") + " and b.fromDepartment = :fromDep ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.billTypeAtomic= :bTp";
        sql += " order by b.createdAt desc  ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("ins", sessionController.getInstitution());
        tmp.put("fromDep", sessionController.getDepartment());
        tmp.put("bTp", BillTypeAtomic.PHARMACY_TRANSFER_REQUEST_PRE);
        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult);
    }

    public void fillPharmacyTransferRequestsToApprove() {
        String jpql = (((((((((((((((((("SELECT new com.divudi.core.data.dto.PharmacyTransferRequestListDTO(" + "b.id, b.deptId, b.createdAt, COALESCE(toDept.name, ''), ") + "COALESCE(creatorPerson.name, ''), b.cancelled, ") + "canBill.createdAt, COALESCE(canCreatorPerson.name, ''), b.netTotal, ") + "COALESCE(canBill.comments, '')) ") + "FROM Bill b ") + "LEFT JOIN b.toDepartment toDept ") + "LEFT JOIN b.creater creator ") + "LEFT JOIN creator.webUserPerson creatorPerson ") + "LEFT JOIN b.cancelledBill canBill ") + "LEFT JOIN canBill.creater canCreator ") + "LEFT JOIN canCreator.webUserPerson canCreatorPerson ") + "WHERE b.checkedBy IS NOT NULL ") + "AND (b.completed = false OR b.completed IS NULL) ") + "AND b.institution = :ins ") + "AND b.fromDepartment = :fromDep ") + "AND b.createdAt BETWEEN :fromDate AND :toDate ") + "AND b.retired = false ") + "AND b.billTypeAtomic = :bTp ") + "ORDER BY b.createdAt DESC";
        Map<String, Object> params = new HashMap<>();
        params.put("ins", sessionController.getInstitution());
        params.put("fromDep", sessionController.getDepartment());
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        params.put("bTp", BillTypeAtomic.PHARMACY_TRANSFER_REQUEST_PRE);
        transferRequestsToApproveDtos = (List<PharmacyTransferRequestListDTO>) (getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, maxResult));
    }

    public void fillApprovedPharmacyTransferRequests() {
        bills = null;
        HashMap tmp = new HashMap();
        String sql;
        sql = ((((("Select b From Bill b where " + " b.completed = true ") + " and b.institution = :ins ") + " and b.fromDepartment = :fromDep ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.billTypeAtomic= :bTp";
        sql += " order by b.createdAt desc  ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("ins", sessionController.getInstitution());
        tmp.put("fromDep", sessionController.getDepartment());
        tmp.put("bTp", BillTypeAtomic.PHARMACY_TRANSFER_REQUEST_PRE);
        bills = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult);
    }

    public void createNotApprovedStore() {
        Date startTime = new Date();

        createNotApproved(InstitutionType.StoreDealor, BillType.StoreOrder);
    }

    public void createNotApproved(InstitutionType institutionType, BillType bt) {
        bills = null;
        String sql = "";
        HashMap tmp = new HashMap();
        sql = (((("Select b From BilledBill b where" + "  b.referenceBill is null  ") + " and b.toInstitution.institutionType=:insTp ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false") + " and b.billType= :bTp ";
        sql += createKeySql(tmp);
        sql += " order by b.createdAt desc  ";
        tmp.put("toDate", getToDate());
        tmp.put("fromDate", getFromDate());
        tmp.put("insTp", institutionType);
        tmp.put("bTp", bt);
        List<Bill> lst1 = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult);
        sql = (((("Select b From BilledBill b where " + " b.referenceBill.creater is null ") + " and b.toInstitution.institutionType=:insTp ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ") + " and b.billType= :bTp  ";
        sql += createKeySql(tmp);
        sql += " order by b.createdAt desc  ";
        List<Bill> lst2 = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult);
        sql = ((((("Select b From BilledBill b where " + " b.referenceBill.creater is not null ") + " and b.toInstitution.institutionType=:insTp ") + " and b.referenceBill.cancelled=true ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false") + " and b.billType= :bTp ";
        sql += createKeySql(tmp);
        sql += " order by b.createdAt desc  ";
        List<Bill> lst3 = getBillFacade().findByJpql(sql, tmp, TemporalType.TIMESTAMP, maxResult);
        lst1.addAll(lst2);
        lst1.addAll(lst3);
        bills = lst1;
    }

    private String createKeySqlSearchForPoCancel(HashMap tmp) {
        String sql = "";
        if (getSearchKeyword().getToInstitution() != null && !getSearchKeyword().getToInstitution().trim().equals("")) {
            sql += " and  ((b.toInstitution.name) like :toIns )";
            tmp.put("toIns", "%" + getSearchKeyword().getToInstitution().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCreator() != null && !getSearchKeyword().getCreator().trim().equals("")) {
            sql += " and  ((b.creater.webUserPerson.name) like :crt )";
            tmp.put("crt", "%" + getSearchKeyword().getCreator().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getDepartment() != null && !getSearchKeyword().getDepartment().trim().equals("")) {
            sql += " and  ((b.department.name) like :crt )";
            tmp.put("crt", "%" + getSearchKeyword().getDepartment().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getRefBillNo() != null && !getSearchKeyword().getRefBillNo().trim().equals("")) {
            sql += " and  ((b.deptId) like :billNo )";
            tmp.put("billNo", "%" + getSearchKeyword().getRefBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.netTotal) like :reqTotal )";
            tmp.put("reqTotal", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            sql += " and  ((b.referenceBill.netTotal) like :appTotal )";
            tmp.put("appTotal", "%" + getSearchKeyword().getNetTotal().trim().toUpperCase() + "%");
        }

        return sql;
    }

    private String createKeySql(HashMap tmp) {
        String sql = "";

        if (getSearchKeyword().getRequestNo() != null && !getSearchKeyword().getRequestNo().trim().equals("")) {
            sql += " and  ((b.qutationNumber) like :qutNo )";
            tmp.put("qutNo", "%" + getSearchKeyword().getRequestNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getToInstitution() != null && !getSearchKeyword().getToInstitution().trim().equals("")) {
            sql += " and  ((b.toInstitution.name) like :toIns )";
            tmp.put("toIns", "%" + getSearchKeyword().getToInstitution().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getCreator() != null && !getSearchKeyword().getCreator().trim().equals("")) {
            sql += " and  ((b.creater.webUserPerson.name) like :crt )";
            tmp.put("crt", "%" + getSearchKeyword().getCreator().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getDepartment() != null && !getSearchKeyword().getDepartment().trim().equals("")) {
            sql += " and  ((b.department.name) like :crt )";
            tmp.put("crt", "%" + getSearchKeyword().getDepartment().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getRefBillNo() != null && !getSearchKeyword().getRefBillNo().trim().equals("")) {
            sql += " and  ((b.referenceBill.deptId) like :billNo )";
            tmp.put("billNo", "%" + getSearchKeyword().getRefBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.netTotal) like :reqTotal )";
            tmp.put("reqTotal", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            sql += " and  ((b.referenceBill.netTotal) like :appTotal )";
            tmp.put("appTotal", "%" + getSearchKeyword().getNetTotal().trim().toUpperCase() + "%");
        }

        return sql;
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    private String keysForGrnReturnByBillItem(HashMap tmp) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for keysForGrnReturnByBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    private String keysForGrnReturn(HashMap tmp) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for keysForGrnReturn — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:keysForGrnReturn)
    public void createGrnTableStore() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createGrnTableStore — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:keysForGrnReturn)
    @Deprecated
    public void createGrnTableAllIns() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createGrnTableAllIns — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:keysForGrnReturn)
    public void createGrnTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createGrnTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:keysForGrnReturn)
    public void createDirectPurchaseTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDirectPurchaseTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:keysForGrnReturn)
    public void createGrnTableAllInsStore() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createGrnTableAllInsStore — see lower::lir's module docs");
    }

    public void createGrnTableToFinalize() {
        bills = null;
        String jpql = ((((("Select b From Bill b " + " where b.retired=false ") + " and b.billTypeAtomic = :bTp ") + " and b.completed = :completed ") + " and b.department = :dept ") + " and b.createdAt between :fromDate and :toDate ") + " order by b.createdAt desc";
        HashMap params = new HashMap();
        params.put("bTp", BillTypeAtomic.PHARMACY_GRN_PRE);
        params.put("completed", false);
        params.put("dept", sessionController.getDepartment());
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
    }

    public void createGrnTableToApprove() {
        bills = null;
        String jpql;
        HashMap params = new HashMap();
        SearchKeyword sk = getSearchKeyword();
        if ((sk == null) || (sk.getItem() == null)) {
            jpql = ((((("Select b From Bill b " + " where  b.retired=false ") + " and b.billTypeAtomic = :bTp ") + " and b.institution=:ins ") + " and b.department = :dept ") + " and b.completed = :completed ") + " and b.createdAt between :fromDate and :toDate ";
            jpql += keysForGrnReturn(params);
            jpql += " order by b.createdAt desc  ";
            params.put("toDate", getToDate());
            params.put("fromDate", getFromDate());
            params.put("ins", getSessionController().getInstitution());
            params.put("dept", sessionController.getDepartment());
            params.put("bTp", BillTypeAtomic.PHARMACY_GRN_PRE);
            params.put("completed", true);
            bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
        } else {
            jpql = ((("Select DISTINCT(bi.bill) From BillItem bi" + " where bi.retired=false and bi.bill.billTypeAtomic = :bTp ") + " and bi.bill.institution=:ins and bi.bill.department = :dept and bi.bill.completed = :completed ") + " and bi.bill.createdAt between :fromDate and :toDate ") + " and bi.item=:item ";
            jpql += " order by bi.bill.createdAt desc  ";
            params.put("toDate", getToDate());
            params.put("fromDate", getFromDate());
            params.put("ins", getSessionController().getInstitution());
            params.put("dept", sessionController.getDepartment());
            params.put("bTp", BillTypeAtomic.PHARMACY_GRN_PRE);
            params.put("completed", true);
            params.put("item", sk.getItem());
            bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
        }
    }

    public void createDirectPurchaseTableToFinalize() {
        bills = null;
        String jpql = ((((("Select b From Bill b " + " where b.retired=false ") + " and b.billTypeAtomic = :bTp ") + " and b.completed = :completed ") + " and b.department = :dept ") + " and b.createdAt between :fromDate and :toDate ") + " order by b.createdAt desc";
        HashMap params = new HashMap();
        params.put("bTp", BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_PRE);
        params.put("completed", false);
        params.put("dept", sessionController.getDepartment());
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
    }

    public void createDirectPurchaseTableToApprove() {
        bills = null;
        String jpql = ((((((("Select b From Bill b " + " where b.retired=false ") + " and b.billTypeAtomic = :bTp ") + " and b.institution = :ins ") + " and b.department = :dept ") + " and b.completed = :completed ") + " and b.checked = :checked ") + " and b.createdAt between :fromDate and :toDate ") + " order by b.createdAt desc";
        HashMap params = new HashMap();
        params.put("bTp", BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_PRE);
        params.put("ins", getSessionController().getInstitution());
        params.put("dept", sessionController.getDepartment());
        params.put("completed", true);
        params.put("checked", false);
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
    }

    public void createIssueForRequestTableToFinalize() {
        bills = null;
        String jpql = (((((("Select b From Bill b " + " where b.retired=false ") + " and b.billTypeAtomic = :bTp ") + " and b.institution = :ins ") + " and b.department = :dept ") + " and b.completed = :completed ") + " and b.createdAt between :fromDate and :toDate ") + " order by b.createdAt desc";
        HashMap params = new HashMap();
        params.put("bTp", BillTypeAtomic.PHARMACY_ISSUE_PRE);
        params.put("ins", getSessionController().getInstitution());
        params.put("dept", sessionController.getDepartment());
        params.put("completed", false);
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
    }

    public void createIssueForRequestTableToApprove() {
        bills = null;
        String jpql = ((((((("Select b From Bill b " + " where b.retired=false ") + " and b.billTypeAtomic = :bTp ") + " and b.institution = :ins ") + " and b.department = :dept ") + " and b.completed = :completed ") + " and b.checked = :checked ") + " and b.createdAt between :fromDate and :toDate ") + " order by b.createdAt desc";
        HashMap params = new HashMap();
        params.put("bTp", BillTypeAtomic.PHARMACY_ISSUE_PRE);
        params.put("ins", getSessionController().getInstitution());
        params.put("dept", sessionController.getDepartment());
        params.put("completed", true);
        params.put("checked", false);
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
    }

    private List<Bill> getReturnBill(Bill b, BillType bt) {
        String sql = ("Select b From Bill b where b.retired=false and b.creater is not null" + " and  b.billType=:btp and ") + " b.referenceBill=:ref";
        HashMap hm = new HashMap();
        hm.put("ref", b);
        hm.put("btp", bt);
        return getBillFacade().findByJpql(sql, hm);
    }

    private List<Bill> getReturnBill(Bill b, BillTypeAtomic bt) {
        String jpql = (((("Select b " + " From Bill b ") + " where b.retired=false ") + " and b.creater is not null") + " and  b.billTypeAtomic=:btp ") + " and b.referenceBill=:ref";
        HashMap params = new HashMap();
        params.put("ref", b);
        params.put("btp", bt);
        return getBillFacade().findByJpql(jpql, params);
    }

    public List<Bill> getReturnBill(Bill b, List<BillTypeAtomic> billTypes) {
        return getReturnBill(b, billTypes, null);
    }

    public List<Bill> getReturnBill(Bill b, List<BillTypeAtomic> billTypes, Boolean completedOnesOnly) {
        if ((billTypes == null) || billTypes.isEmpty()) {
            return new ArrayList<>();
        }
        String jpql = (((("Select b " + " From Bill b ") + " where b.retired=false ") + " and b.creater is not null") + " and b.billTypeAtomic in :btps ") + " and b.referenceBill=:ref";
        HashMap<String, Object> params = new HashMap<>();
        params.put("ref", b);
        params.put("btps", billTypes);
        if (completedOnesOnly != null) {
            if (completedOnesOnly) {
                jpql += " and b.completed=true ";
            }
        }
        return getBillFacade().findByJpql(jpql, params);
    }

    // TODO(body: retention_calls_stubbed_member:createPoTable)
    public void createPoTablePharmacy() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPoTablePharmacy — see lower::lir's module docs");
    }

    private boolean isCrossDepartmentPoReceivingAllowed() {
        return configOptionApplicationController.getBooleanValueByKey("Pharmacy - Allow Cross-Department PO Receiving", false);
    }

    private boolean isPoItemSearchLimitedToPendingItems() {
        return configOptionApplicationController.getBooleanValueByKey("Pharmacy - PO Item Search for GRN Shows Only POs with the Item Not Fully Received", false);
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createPoTablePharmacyDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPoTablePharmacyDto — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createPoTable)
    public void createPoTableStore() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPoTableStore — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    @Deprecated
    public void createPoTable(InstitutionType institutionType, BillType bt, BillType referenceBillType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPoTable — see lower::lir's module docs");
    }

    public void createPoTable(List<BillTypeAtomic> billTypeAtomicToList, List<BillTypeAtomic> referenceBillTypes) {
        bills = null;
        String jpql;
        Map<String, Object> params = new HashMap<>();

        boolean allowCrossDepartmentPoReceiving = isCrossDepartmentPoReceivingAllowed();

        jpql = "Select b From Bill b "
                + " where b.retired = false"
                + " and b.billTypeAtomic in :btas"
                + " and b.referenceBill.institution = :ins "
                + (allowCrossDepartmentPoReceiving ? "" : " and b.department = :dept ")
                + " and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword() != null) {

            if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().isEmpty()) {
                jpql += " and upper(b.deptId) like :billNo ";
                params.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
            }

            if (getSearchKeyword().getToInstitution() != null && !getSearchKeyword().getToInstitution().trim().isEmpty()) {
                jpql += " and upper(b.toInstitution.name) like :toIns ";
                params.put("toIns", "%" + getSearchKeyword().getToInstitution().trim().toUpperCase() + "%");
            }

            if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().isEmpty()) {
                try {
                    BigDecimal netTotalValue = new BigDecimal(getSearchKeyword().getNetTotal().trim());
                    jpql += " and b.netTotal = :netTotal ";
                    params.put("netTotal", netTotalValue);
                } catch (NumberFormatException e) {
                }
            }
            if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
                jpql += " and b.id in (select bItem.bill.id  "
                        + " from BillItem bItem where bItem.retired=false and  "
                        + " ((bItem.item.name) like :itm ))";
                params.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
            }
        }

        jpql += " order by b.createdAt desc ";

        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        params.put("ins", getSessionController().getInstitution());
        if (!allowCrossDepartmentPoReceiving) {
            params.put("dept", sessionController.getDepartment());
        }
        params.put("btas", billTypeAtomicToList);

        if (getReportKeyWord() != null && getReportKeyWord().isAdditionalDetails()) {
            bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP);
        } else {
            bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
        }

        if (bills != null && !bills.isEmpty()) {
            fillGrnsByBulkQuery(bills, referenceBillTypes);
        }
    }

    private void fillGrnsByBulkQuery(List<Bill> poList, List<BillTypeAtomic> grnBillTypesAtomicsToList) {
        Map<Long, List<Bill>> grnsByPoId = new HashMap<>();
        List<Long> poIds = new ArrayList<>();
        for (Bill po : poList) {
            grnsByPoId.put(po.getId(), new ArrayList<>());
            poIds.add(po.getId());
        }

        // Path 1: GRN.referenceBill is the PO
        String jpql1 = "SELECT g.referenceBill.id, g FROM Bill g "
                + "WHERE g.retired = false "
                + "AND g.billTypeAtomic IN :btas "
                + "AND g.referenceBill IN :pos";
        Map<String, Object> params1 = new HashMap<>();
        params1.put("btas", grnBillTypesAtomicsToList);
        params1.put("pos", poList);
        List<Object> rows1 = getBillFacade().findObjects(jpql1, params1);
        if (rows1 != null) {
            for (Object row : rows1) {
                Object[] cols = (Object[]) row;
                Long poId = ((Number) cols[0]).longValue();
                Bill grn = (Bill) cols[1];
                grnsByPoId.computeIfAbsent(poId, k -> new ArrayList<>()).add(grn);
            }
        }

        // Path 2: GRN.billedBill.referenceBill is the PO
        String jpql2 = "SELECT g.billedBill.referenceBill.id, g FROM Bill g "
                + "WHERE g.retired = false "
                + "AND g.billTypeAtomic IN :btas "
                + "AND g.billedBill IS NOT NULL "
                + "AND g.billedBill.referenceBill IN :pos";
        Map<String, Object> params2 = new HashMap<>();
        params2.put("btas", grnBillTypesAtomicsToList);
        params2.put("pos", poList);
        List<Object> rows2 = getBillFacade().findObjects(jpql2, params2);
        if (rows2 != null) {
            for (Object row : rows2) {
                Object[] cols = (Object[]) row;
                Long poId = ((Number) cols[0]).longValue();
                Bill grn = (Bill) cols[1];
                List<Bill> grnList = grnsByPoId.computeIfAbsent(poId, k -> new ArrayList<>());
                if (!grnList.contains(grn)) {
                    grnList.add(grn);
                }
            }
        }

        // Path 3: GRN.referenceBill is the PO's own originating PHARMACY_ORDER bill
        // instead of its PHARMACY_ORDER_APPROVAL bill (issue #22624/#22630). Some GRNs
        // end up linked one hop further up the approval chain than expected, so resolve
        // each approval bill's own referenceBill (the original PO) and match on that
        // too, mirroring Path 1/2's tolerance for an alternate linking path.
        // NOTE: must filter on b.id IN :poIds here, not "b IN :pos" against a
        // List<Bill> - comparing the root identification variable directly to an
        // entity-valued list parameter silently matches zero rows under EclipseLink,
        // unlike a navigated path expression (e.g. Path 1/2's "g.referenceBill IN
        // :pos"). This previously left the legacy page's GRN list empty even after
        // porting Path 3 from the DTO method (which correctly uses "b.id IN :poIds").
        Map<Long, List<Long>> approvalIdsByOriginalPoId = new HashMap<>();
        String originalPoJpql = "SELECT b.id, b.referenceBill.id FROM Bill b "
                + "WHERE b.id IN :poIds AND b.referenceBill IS NOT NULL";
        Map<String, Object> originalPoParams = new HashMap<>();
        originalPoParams.put("poIds", poIds);
        List<Object> originalPoRows = getBillFacade().findObjects(originalPoJpql, originalPoParams);
        if (originalPoRows != null) {
            for (Object row : originalPoRows) {
                Object[] cols = (Object[]) row;
                Long approvalId = ((Number) cols[0]).longValue();
                Long originalPoId = ((Number) cols[1]).longValue();
                approvalIdsByOriginalPoId.computeIfAbsent(originalPoId, k -> new ArrayList<>()).add(approvalId);
            }
        }

        if (!approvalIdsByOriginalPoId.isEmpty()) {
            String jpql3 = "SELECT g.referenceBill.id, g FROM Bill g "
                    + "WHERE g.retired = false "
                    + "AND g.billTypeAtomic IN :btas "
                    + "AND g.referenceBill.id IN :originalPoIds";
            Map<String, Object> params3 = new HashMap<>();
            params3.put("btas", grnBillTypesAtomicsToList);
            params3.put("originalPoIds", approvalIdsByOriginalPoId.keySet());
            List<Object> rows3 = getBillFacade().findObjects(jpql3, params3);
            if (rows3 != null) {
                for (Object row : rows3) {
                    Object[] cols = (Object[]) row;
                    Long originalPoId = ((Number) cols[0]).longValue();
                    Bill grn = (Bill) cols[1];
                    for (Long approvalId : approvalIdsByOriginalPoId.getOrDefault(originalPoId, new ArrayList<>())) {
                        List<Bill> grnList = grnsByPoId.computeIfAbsent(approvalId, k -> new ArrayList<>());
                        if (!grnList.contains(grn)) {
                            grnList.add(grn);
                        }
                    }
                }
            }
        }

        for (Bill po : poList) {
            po.setListOfBill(grnsByPoId.getOrDefault(po.getId(), new ArrayList<>()));
        }
    }

    private void fillGrnDtosByBulkQuery(List<PharmacyPurchaseOrderDTO> poDtos, List<BillTypeAtomic> grnBillTypesAtomicsToList) {
        Map<Long, List<PharmacyGrnSummaryDTO>> grnsByPoId = new HashMap<>();
        List<Long> poIds = new ArrayList<>();
        for (PharmacyPurchaseOrderDTO po : poDtos) {
            poIds.add(po.getBillId());
            grnsByPoId.put(po.getBillId(), new ArrayList<>());
        }

        // Path 1: GRN.referenceBill is the PO
        String jpql1 = "SELECT g.referenceBill.id, g.id, g.deptId, g.createdAt, g.netTotal, g.billTypeAtomic, g.cancelled, g.refunded "
                + "FROM Bill g "
                + "WHERE g.retired = false "
                + "AND g.billTypeAtomic IN :btas "
                + "AND g.referenceBill.id IN :poIds";
        Map<String, Object> params1 = new HashMap<>();
        params1.put("btas", grnBillTypesAtomicsToList);
        params1.put("poIds", poIds);
        List<Object> rows1 = getBillFacade().findObjects(jpql1, params1);
        if (rows1 != null) {
            for (Object row : rows1) {
                Object[] cols = (Object[]) row;
                Long poId = ((Number) cols[0]).longValue();
                PharmacyGrnSummaryDTO grnDto = new PharmacyGrnSummaryDTO(
                        (Long) cols[1], (String) cols[2], (Date) cols[3], (Double) cols[4], cols[5], cols[6], cols[7]);
                grnsByPoId.computeIfAbsent(poId, k -> new ArrayList<>()).add(grnDto);
            }
        }

        // Path 2: GRN.billedBill.referenceBill is the PO
        String jpql2 = "SELECT g.billedBill.referenceBill.id, g.id, g.deptId, g.createdAt, g.netTotal, g.billTypeAtomic, g.cancelled, g.refunded "
                + "FROM Bill g "
                + "WHERE g.retired = false "
                + "AND g.billTypeAtomic IN :btas "
                + "AND g.billedBill IS NOT NULL "
                + "AND g.billedBill.referenceBill.id IN :poIds";
        Map<String, Object> params2 = new HashMap<>();
        params2.put("btas", grnBillTypesAtomicsToList);
        params2.put("poIds", poIds);
        List<Object> rows2 = getBillFacade().findObjects(jpql2, params2);
        if (rows2 != null) {
            for (Object row : rows2) {
                Object[] cols = (Object[]) row;
                Long poId = ((Number) cols[0]).longValue();
                Long grnBillId = (Long) cols[1];
                List<PharmacyGrnSummaryDTO> grnList = grnsByPoId.computeIfAbsent(poId, k -> new ArrayList<>());
                boolean alreadyPresent = false;
                for (PharmacyGrnSummaryDTO existing : grnList) {
                    if (existing.getBillId().equals(grnBillId)) {
                        alreadyPresent = true;
                        break;
                    }
                }
                if (!alreadyPresent) {
                    PharmacyGrnSummaryDTO grnDto = new PharmacyGrnSummaryDTO(
                            grnBillId, (String) cols[2], (Date) cols[3], (Double) cols[4], cols[5], cols[6], cols[7]);
                    grnList.add(grnDto);
                }
            }
        }

        // Path 3: GRN.referenceBill is the PO's own originating PHARMACY_ORDER bill
        // instead of its PHARMACY_ORDER_APPROVAL bill (issue #22624). Some GRNs end
        // up linked one hop further up the approval chain than expected, so resolve
        // each approval bill's own referenceBill (the original PO) and match on that
        // too, mirroring Path 1/2's tolerance for an alternate linking path.
        Map<Long, List<Long>> approvalIdsByOriginalPoId = new HashMap<>();
        String originalPoJpql = "SELECT b.id, b.referenceBill.id FROM Bill b "
                + "WHERE b.id IN :poIds AND b.referenceBill IS NOT NULL";
        Map<String, Object> originalPoParams = new HashMap<>();
        originalPoParams.put("poIds", poIds);
        List<Object> originalPoRows = getBillFacade().findObjects(originalPoJpql, originalPoParams);
        if (originalPoRows != null) {
            for (Object row : originalPoRows) {
                Object[] cols = (Object[]) row;
                Long approvalId = ((Number) cols[0]).longValue();
                Long originalPoId = ((Number) cols[1]).longValue();
                approvalIdsByOriginalPoId.computeIfAbsent(originalPoId, k -> new ArrayList<>()).add(approvalId);
            }
        }

        if (!approvalIdsByOriginalPoId.isEmpty()) {
            String jpql3 = "SELECT g.referenceBill.id, g.id, g.deptId, g.createdAt, g.netTotal, g.billTypeAtomic, g.cancelled, g.refunded "
                    + "FROM Bill g "
                    + "WHERE g.retired = false "
                    + "AND g.billTypeAtomic IN :btas "
                    + "AND g.referenceBill.id IN :originalPoIds";
            Map<String, Object> params3 = new HashMap<>();
            params3.put("btas", grnBillTypesAtomicsToList);
            params3.put("originalPoIds", approvalIdsByOriginalPoId.keySet());
            List<Object> rows3 = getBillFacade().findObjects(jpql3, params3);
            if (rows3 != null) {
                for (Object row : rows3) {
                    Object[] cols = (Object[]) row;
                    Long originalPoId = ((Number) cols[0]).longValue();
                    Long grnBillId = (Long) cols[1];
                    for (Long approvalId : approvalIdsByOriginalPoId.getOrDefault(originalPoId, new ArrayList<>())) {
                        List<PharmacyGrnSummaryDTO> grnList = grnsByPoId.computeIfAbsent(approvalId, k -> new ArrayList<>());
                        boolean alreadyPresent = false;
                        for (PharmacyGrnSummaryDTO existing : grnList) {
                            if (existing.getBillId().equals(grnBillId)) {
                                alreadyPresent = true;
                                break;
                            }
                        }
                        if (!alreadyPresent) {
                            PharmacyGrnSummaryDTO grnDto = new PharmacyGrnSummaryDTO(
                                    grnBillId, (String) cols[2], (Date) cols[3], (Double) cols[4], cols[5], cols[6], cols[7]);
                            grnList.add(grnDto);
                        }
                    }
                }
            }
        }

        for (PharmacyPurchaseOrderDTO po : poDtos) {
            po.setListOfGrnDtos(grnsByPoId.getOrDefault(po.getBillId(), new ArrayList<>()));
        }
    }

    @Deprecated
    private List<Bill> getGrns(Bill b, BillType billType) {
        String sql = ((("Select b From BilledBill b " + " where b.retired=false ") + " and b.creater is not null") + " and b.billType=:btp") + " and b.referenceBill=:ref";
        HashMap hm = new HashMap();
        hm.put("ref", b);
        hm.put("btp", billType);
        return getBillFacade().findByJpql(sql, hm);
    }

    private List<Bill> getGrns(Bill purchaseOrderBill, List<BillTypeAtomic> grnBillTypesAtomicsToList) {
        List<Bill> result = new ArrayList<>();

        // First: b.referenceBill = :ref
        String jpql1 = "SELECT b FROM Bill b "
                + "WHERE b.retired = false "
                + "AND b.billTypeAtomic IN :btas "
                + "AND b.referenceBill = :ref";

        Map<String, Object> params1 = new HashMap<>();
        params1.put("ref", purchaseOrderBill);
        params1.put("btas", grnBillTypesAtomicsToList);

        List<Bill> list1 = getBillFacade().findByJpql(jpql1, params1);

        if (list1 != null) {
            result.addAll(list1);
        }

        // Second: b.billedBill.referenceBill = :ref (with null check)
        String jpql2 = "SELECT b FROM Bill b "
                + "WHERE b.retired = false "
                + "AND b.billTypeAtomic IN :btas "
                + "AND b.billedBill IS NOT NULL "
                + "AND b.billedBill.referenceBill = :ref";

        Map<String, Object> params2 = new HashMap<>();
        params2.put("ref", purchaseOrderBill);
        params2.put("btas", grnBillTypesAtomicsToList);

        List<Bill> list2 = getBillFacade().findByJpql(jpql2, params2);

        if (list2 != null) {
            for (Bill b : list2) {
                if (!result.contains(b)) {
                    result.add(b);
                }
            }
        }

        return result;
    }

    private List<Bill> getIssudBills(Bill b) {
        String sql = ("Select b From Bill b where b.retired=false and b.creater is not null" + " and b.billType=:btp and ") + " b.referenceBill=:ref or b.backwardReferenceBill=:ref";
        HashMap hm = new HashMap();
        hm.put("ref", b);
        hm.put("btp", BillType.PharmacyTransferIssue);
        return getBillFacade().findByJpql(sql, hm);
    }

    private List<Bill> getBHTIssudBills(Bill b) {
        String sql = ((("Select b From Bill b where b.retired=false " + " and b.billType=:btp ") + " and b.referenceBill=:ref ") + " and b.cancelled=false ") + " and b.refunded=false ";
        HashMap hm = new HashMap();
        hm.put("ref", b);
        hm.put("btp", BillType.PharmacyBhtPre);
        return getBillFacade().findByJpql(sql, hm);
    }

    private List<Bill> getIssuedBills(Bill b) {
        String sql = ("Select b From Bill b where b.retired=false and b.creater is not null" + " and b.billType=:btp and ") + " b.referenceBill=:ref and b.backwardReferenceBill=:ref";
        HashMap hm = new HashMap();
        hm.put("ref", b);
        hm.put("btp", BillType.PharmacyTransferIssue);
        return getBillFacade().findByJpql(sql, hm);
    }

    public void createDueFeeTable() {
        Date startTime = new Date();

        String sql;
        Map temMap = new HashMap();

        sql = "select b from BillFee b where b.retired=false and "
                + " (b.bill.billType=:btp or b.bill.billType=:btpc) "
                + " and b.bill.cancelled=false "
                + " and (b.feeValue - b.paidValue) > 0 and (b.collectedByDoctorAtBilling = false or b.collectedByDoctorAtBilling is null) and"
                + "  b.bill.createdAt between :fromDate"
                + " and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.bill.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.bill.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.feeValue) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  ((b.staff.speciality.name) like :special )";
            temMap.put("special", "%" + getSearchKeyword().getSpeciality().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.staff.person.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.billItem.item.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            // Split-mode OPD bills keep the BHT only on their batch bill (backwardReferenceBill).
            sql += " and (b.bill.id in (select eb.id from Bill eb where eb.patientEncounter.bhtNo like :bht)"
                    + " or b.bill.id in (select ib.id from Bill ib where ib.backwardReferenceBill.patientEncounter.bhtNo like :bht)) ";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        sql += "  order by b.staff.id    ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("btp", BillType.OpdBill);
        temMap.put("btpc", BillType.CollectingCentreBill);

        billFees = getBillFeeFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
        List<BillFee> removeingBillFees = new ArrayList<>();
        if (configOptionApplicationController.getBooleanValueByKey("Remove Refunded Bill From OPD Staff Payment")) {
            for (BillFee bf : billFees) {
                sql = "SELECT bi FROM BillItem bi where bi.retired=false and bi.referanceBillItem.id=" + bf.getBillItem().getId();
                BillItem rbi = getBillItemFacade().findFirstByJpql(sql);

                if (rbi != null) {
                    removeingBillFees.add(bf);
                }

            }
            billFees.removeAll(removeingBillFees);
        }
        calTotal();
    }

    public void createDueFeeTableAll() {
        Date sartTime = new Date();

        String sql;
        Map temMap = new HashMap();

        sql = "select b from BillFee b where b.retired=false and "
                + " (b.bill.billType=:btp or b.bill.billType=:btpc) "
                + " and b.bill.cancelled=false "
                + " and (b.feeValue - b.paidValue) > 0 and (b.collectedByDoctorAtBilling = false or b.collectedByDoctorAtBilling is null) and"
                + "  b.bill.createdAt between :fromDate"
                + " and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.bill.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPhn() != null && !getSearchKeyword().getPhn().trim().equals("")) {
            sql += " and  ((b.bill.patient.phn) like :phn )";
            temMap.put("phn", "%" + getSearchKeyword().getPhn().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.bill.deptId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.feeValue) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  ((b.staff.speciality.name) like :special )";
            temMap.put("special", "%" + getSearchKeyword().getSpeciality().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.staff.person.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.billItem.item.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            // Split-mode OPD bills keep the BHT only on their batch bill (backwardReferenceBill).
            sql += " and (b.bill.id in (select eb.id from Bill eb where eb.patientEncounter.bhtNo like :bht)"
                    + " or b.bill.id in (select ib.id from Bill ib where ib.backwardReferenceBill.patientEncounter.bhtNo like :bht)) ";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }
        sql += "  order by b.staff.id    ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("btp", BillType.OpdBill);
        temMap.put("btpc", BillType.CollectingCentreBill);
        billFees = getBillFeeFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
//        List<BillFee> removeingBillFees = new ArrayList<>();
//        for (BillFee bf : billFees) {
//            sql = "SELECT bi FROM BillItem bi where bi.retired=false and bi.referanceBillItem.id=" + bf.getBillItem().getId();
//            BillItem rbi = getBillItemFacade().findFirstByJpql(sql);
//
//            if (rbi != null) {
//                removeingBillFees.add(bf);
//            }
//
//        }
//        billFees.removeAll(removeingBillFees);
        calTotal();
    }

    public void createDueFeeTableAndPaidFeeTable() {
        Date startTime = new Date();

        dueTotal = 0.0;
        doneTotal = 0.0;
        String sql;
        Map temMap = new HashMap();

        sql = "select b from BillFee b where b.retired=false and "
                + " b.bill.billType=:btp "
                + " and b.bill.cancelled=false "
                + " and (b.feeValue - b.paidValue) > 0 and (b.collectedByDoctorAtBilling = false or b.collectedByDoctorAtBilling is null) and"
                + " b.bill.createdAt between :fromDate"
                + " and :toDate ";

        if (speciality != null) {
            sql += " and b.staff.speciality=:special ";
            temMap.put("special", speciality);
        }

        if (staff != null) {
            sql += " and b.staff=:staff ";
            temMap.put("staff", staff);
        }

        if (item != null) {
            sql += " and b.billItem.item=:item ";
            temMap.put("item", item);
        }

        sql += "  order by b.staff.id    ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("btp", BillType.OpdBill);

        billFees = getBillFeeFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);

        for (BillFee bf : billFees) {
            dueTotal += bf.getFeeValue();
        }

        temMap.clear();
        sql = "select b.paidForBillFee from BillItem b where b.retired=false and "
                + " b.bill.billType=:btp "
                + " and b.referenceBill.billType=:refType "
                + " and b.paidForBillFee.bill.cancelled=false "
                //                + " and b.feeValue > 0 "
                + " and b.createdAt between :fromDate"
                + " and :toDate ";

        if (speciality != null) {
            sql += " and b.paidForBillFee.staff.speciality=:special ";
            temMap.put("special", speciality);
        }

        if (staff != null) {
            sql += " and b.paidForBillFee.staff=:staff ";
            temMap.put("staff", staff);
        }

        if (item != null) {
            sql += " and b.paidForBillFee.billItem.item=:item ";
            temMap.put("item", item);
        }

        sql += "  order by b.paidForBillFee.staff.id    ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("btp", BillType.PaymentBill);
        temMap.put("refType", BillType.OpdBill);

        billFeesDone = getBillFeeFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);

        for (BillFee bf2 : billFeesDone) {
            doneTotal += bf2.getFeeValue();
        }
    }

    public void fillDocPayingBillFee() {
        Date startTime = new Date();

        String sql;
        Map m = new HashMap();

        sql = "select b from BillItem b where b.retired=false "
                + " and b.bill.billType=:btp "
                + " and b.referenceBill.billType=:refType "
                //                + " and b.paidForBillFee.bill.cancelled=false "
                + " and b.createdAt between :fromDate and :toDate ";

        if (speciality != null) {
            sql += " and b.paidForBillFee.staff.speciality=:s ";
            m.put("s", speciality);
        }

        if (currentStaff != null) {
            sql += " and b.paidForBillFee.staff=:cs";
            m.put("cs", currentStaff);
        }

        sql += " order by b.bill.deptId ";

        m.put("toDate", getToDate());
        m.put("fromDate", getFromDate());
        m.put("btp", BillType.PaymentBill);
        m.put("refType", BillType.OpdBill);

        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        totalPaying = 0.0;
        if (billItems == null) {
            return;
        }
        for (BillItem dFee : billItems) {
            totalPaying += dFee.getPaidForBillFee().getFeeValue();
        }
    }

    public void fillDocPayingBill() {
        String sql;
        Map m = new HashMap();

        sql = "select distinct(b.bill) from BillItem b where b.retired=false "
                + " and b.bill.billType=:btp "
                + " and b.referenceBill.billType=:refType "
                //                + " and b.paidForBillFee.bill.cancelled=false "
                + " and b.createdAt between :fromDate and :toDate ";

        if (speciality != null) {
            sql += " and b.paidForBillFee.staff.speciality=:s ";
            m.put("s", speciality);
        }

        if (currentStaff != null) {
            sql += " and b.paidForBillFee.staff=:cs";
            m.put("cs", currentStaff);
        }

        sql += " order by b.bill.deptId ";

        m.put("toDate", getToDate());
        m.put("fromDate", getFromDate());
        m.put("btp", BillType.PaymentBill);
        m.put("refType", BillType.OpdBill);

//        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
        bills = getBillFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        totalPaying = 0.0;
        if (bills == null) {
            return;
        }
        for (Bill b : bills) {
            totalPaying += b.getNetTotal();
        }
    }

    public void createDueFeeTableInward() {
        Date startTime = new Date();

        String sql;
        Map temMap = new HashMap();

        sql = "select b from BillFee b where "
                + " b.retired=false "
                + " and (b.bill.billType=:btp or b.bill.billType=:btp2 )"
                + " and b.bill.cancelled=false "
                //Starting of newly added code
                //                + " and b.bill.refunded=false "
                //Ending of newly added code
                + " and b.fee.feeType=:feeType"
                + " and (b.feeValue - b.paidValue) > 0"
                + " and (b.collectedByDoctorAtBilling = false or b.collectedByDoctorAtBilling is null) "
                //                + " and  b.bill.billTime between :fromDate and :toDate ";
                + " and  b.bill.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.bill.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNumber() != null && !getSearchKeyword().getNumber().trim().equals("")) {
            sql += " and  (((b.bill.patientEncounter.patient.code) =:number ) or ((b.bill.patientEncounter.patient.phn) =:number )) ";
            temMap.put("number", getSearchKeyword().getNumber().trim().toUpperCase());
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.bill.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.bill.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.feeValue) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  b.staff.speciality.name = :special ";
            temMap.put("special", getSearchKeyword().getSpeciality().trim());
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  b.staff.person.name = :staffName ";
            temMap.put("staffName", getSearchKeyword().getStaffName().trim());
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.billItem.item.name) like :itemName )";
            temMap.put("itemName", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        sql += "  order by b.createdAt desc   ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("btp", BillType.InwardBill);
        temMap.put("btp2", BillType.InwardProfessional);
        temMap.put("feeType", FeeType.Staff);

        billFees = getBillFeeFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
        List<BillFee> removeingBillFees = new ArrayList<>();
        for (BillFee bf : billFees) {
            temMap = new HashMap();
            temMap.put("btp", BillType.InwardBill);
            sql = "SELECT bi FROM BillItem bi where bi.retired=false "
                    + " and bi.bill.cancelled=false "
                    + " and bi.bill.billType=:btp "
                    //                    + " and bi.bill.toStaff=:stf "
                    + " and bi.referanceBillItem.id=" + bf.getBillItem().getId();
            BillItem rbi = getBillItemFacade().findFirstByJpql(sql, temMap);

            if (rbi != null) {
                removeingBillFees.add(bf);
            }
        }
        billFees.removeAll(removeingBillFees);
        calTotalSplittingHeldProfessionalFees();
    }

    public void createDueFeeTableInwardAll() {
        Date startTime = new Date();

        String sql;
        Map temMap = new HashMap();
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billClass", BilledBill.class);
        temMap.put("btp", BillType.InwardBill);
        temMap.put("btp2", BillType.InwardProfessional);
        temMap.put("feeType", FeeType.Staff);

        sql = "select b from BillFee b where "
                + " b.retired=false "
                + " and (b.bill.billType=:btp or b.bill.billType=:btp2 )"
                + " and b.bill.cancelled=false "
                + " and type(b.bill)=:billClass "
                //Starting of newly added code
                //                + " and b.bill.refunded=false "
                //Ending of newly added code
                + " and b.fee.feeType=:feeType"
                + " and (b.feeValue - b.paidValue) > 0"
                + " and (b.collectedByDoctorAtBilling = false or b.collectedByDoctorAtBilling is null) "
                //                + " and  b.bill.billTime between :fromDate and :toDate ";
                + " and  b.bill.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.bill.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNumber() != null && !getSearchKeyword().getNumber().trim().equals("")) {
            sql += " and  (((b.bill.patientEncounter.patient.code) =:number ) or ((b.bill.patientEncounter.patient.phn) =:number )) ";
            temMap.put("number", getSearchKeyword().getNumber().trim().toUpperCase());
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.bill.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.bill.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.feeValue) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  b.staff.speciality.name = :special ";
            temMap.put("special", getSearchKeyword().getSpeciality().trim());
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  b.staff.person.name = :staffName ";
            temMap.put("staffName", getSearchKeyword().getStaffName().trim());
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.billItem.item.name) like :itemName )";
            temMap.put("itemName", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        sql += "  order by b.staff.id    ";

        billFees = getBillFeeFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        List<BillFee> removeingBillFees = new ArrayList<>();
        for (BillFee bf : billFees) {
            temMap = new HashMap();
            temMap.put("btp", BillType.InwardBill);
            sql = "SELECT bi FROM BillItem bi where bi.retired=false "
                    + " and bi.bill.cancelled=false "
                    + " and bi.bill.billType=:btp "
                    //                    + " and bi.bill.toStaff=:stf "
                    + " and bi.referanceBillItem.id=" + bf.getBillItem().getId();
            BillItem rbi = getBillItemFacade().findFirstByJpql(sql, temMap);

            if (rbi != null) {
                removeingBillFees.add(bf);
            }
        }
        billFees.removeAll(removeingBillFees);
        calTotalSplittingHeldProfessionalFees();
    }

    public void createDueFeeTableInwardAllWithCancelled() {
        String sql;
        Map temMap = new HashMap();

        sql = "select b from BillFee b where "
                + " b.retired=false "
                + " and (b.bill.billType=:btp or b.bill.billType=:btp2 )"
                + " and b.fee.feeType=:feeType"
                + " and (b.feeValue - b.paidValue) > 0"
                + " and (b.collectedByDoctorAtBilling = false or b.collectedByDoctorAtBilling is null) "
                + " and  b.bill.billDate between :fromDate and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.bill.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.bill.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.bill.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.feeValue) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  ((b.staff.speciality.name) like :special )";
            temMap.put("special", "%" + getSearchKeyword().getSpeciality().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.staff.person.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.billItem.item.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        sql += "  order by b.staff.id    ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("btp", BillType.InwardBill);
        temMap.put("btp2", BillType.InwardProfessional);
        temMap.put("feeType", FeeType.Staff);

        billFees = getBillFeeFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        calTotalSplittingHeldProfessionalFees();
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    private void calTotal() {
        total = 0;
        if (billFees == null) {
            return;
        }

        for (BillFee billFee : billFees) {
            total += billFee.getFeeValue();
        }
    }

    public double getTotalOnHold() {
        return totalOnHold;
    }

    public void setTotalOnHold(double totalOnHold) {
        this.totalOnHold = totalOnHold;
    }

    private void calTotalSplittingHeldProfessionalFees() {
        total = 0;
        totalOnHold = 0;
        if (billFees == null) {
            return;
        }
        for (BillFee billFee : billFees) {
            if (billFee.isProfessionalPaymentHeld()) {
                totalOnHold += billFee.getFeeValue();
            } else {
                total += billFee.getFeeValue();
            }
        }
    }

    private void calTotalBillItem() {
        total = 0;
        if (billItems == null) {
            return;
        }

        for (BillItem billFee : billItems) {
            total += billFee.getNetValue();
        }
    }

    public void createDueFeeReportInward() {
        Date startTime = new Date();

        String sql;
        Map temMap = new HashMap();

        sql = "select b from BillFee b where "
                + " b.retired=false "
                + " and (b.bill.billType=:btp or b.bill.billType=:btp2 )"
                + " and b.bill.cancelled=false "
                + " and (b.feeValue - b.paidValue) > 0"
                + " and (b.collectedByDoctorAtBilling = false or b.collectedByDoctorAtBilling is null) "
                + " and  b.bill.billDate between :fromDate and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.bill.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.bill.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.bill.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.feeValue) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  ((b.staff.speciality.name) like :special )";
            temMap.put("special", "%" + getSearchKeyword().getSpeciality().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.staff.person.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.billItem.item.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientEncounter() != null) {
            sql += " and  b.bill.patientEncounter =:pe";
            temMap.put("pe", getSearchKeyword().getPatientEncounter());
        }

        if (getSearchKeyword().getAdmissionType() != null) {
            sql += " and  b.bill.patientEncounter.admissionType =:adty";
            temMap.put("adty", getSearchKeyword().getAdmissionType());
        }

        if (getSearchKeyword().getPaymentMethod() != null) {
            sql += " and  b.bill.patientEncounter.paymentMethod =:payme";
            temMap.put("payme", getSearchKeyword().getPaymentMethod());
        }

        if (getSearchKeyword().getIns() != null) {
            sql += " and  b.bill.patientEncounter.creditCompany=:is";
            temMap.put("is", getSearchKeyword().getIns());
        }

        sql += "  order by b.staff.id    ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("btp", BillType.InwardBill);
        temMap.put("btp2", BillType.InwardProfessional);

        billFees = getBillFeeFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        calTotalSplittingHeldProfessionalFees();
    }

    public void createPaymentTable() {
        Date startTime = new Date();

        billItems = null;
        HashMap temMap = new HashMap();
        String sql = "Select b FROM BillItem b "
                + " where b.retired=false "
                + " and b.bill.billType=:bType "
                + " and b.referenceBill.billType=:refType "
                + " and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPhn() != null && !getSearchKeyword().getPhn().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.patient.phn) like :phn )";
            temMap.put("phn", "%" + getSearchKeyword().getPhn().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.deptId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPaymentMethod() != null) {
            sql += " and  b.paidForBillFee.bill.paymentMethod=:pm ";
            temMap.put("pm", getSearchKeyword().getPaymentMethod());
        }

        if (getSearchKeyword().getInsId() != null && !getSearchKeyword().getInsId().trim().equals("")) {
            sql += " and  ((b.bill.insId) like :insId )";
            temMap.put("insId", "%" + getSearchKeyword().getInsId().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.staff.speciality.name) like :special )";
            temMap.put("special", "%" + getSearchKeyword().getSpeciality().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.staff.person.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.billItem.item.name) like :item )";
            temMap.put("item", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.feeValue) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and  b.paidForBillFee.bill.creditCompany=:cc ";
            temMap.put("cc", getReportKeyWord().getInstitution());
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("bType", BillType.PaymentBill);
        temMap.put("refType", BillType.OpdBill);

        billItems = getBillItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
    }

    public void createPaymentTableAll() {
        billItems = null;
        HashMap temMap = new HashMap();
        String sql = "Select b FROM BillItem b "
                + " where b.retired=false "
                + " and b.bill.billType=:bType "
                + " and b.referenceBill.billType=:refType "
                + " and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPhn() != null && !getSearchKeyword().getPhn().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.patient.phn) like :phn )";
            temMap.put("phn", "%" + getSearchKeyword().getPhn().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.deptId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPaymentMethod() != null) {
            sql += " and  b.paidForBillFee.bill.paymentMethod=:pm ";
            temMap.put("pm", getSearchKeyword().getPaymentMethod());
        }

        if (getSearchKeyword().getInsId() != null && !getSearchKeyword().getInsId().trim().equals("")) {
            sql += " and  ((b.bill.insId) like :insId )";
            temMap.put("insId", "%" + getSearchKeyword().getInsId().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.staff.speciality.name) like :special )";
            temMap.put("special", "%" + getSearchKeyword().getSpeciality().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.staff.person.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.billItem.item.name) like :item )";
            temMap.put("item", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.feeValue) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql += " and  b.paidForBillFee.bill.creditCompany=:cc ";
            temMap.put("cc", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getWebUser() != null) {
            sql += " and  b.creater=:creater ";
            temMap.put("creater", getReportKeyWord().getWebUser());
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("bType", BillType.PaymentBill);
        temMap.put("refType", BillType.OpdBill);

        billItems = getBillItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void createProfessionalPaymentTableInward() {
        Date startTime = new Date();

        billItems = null;
        HashMap temMap = new HashMap();
        temMap.put("bclass", BilledBill.class);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("bType", BillType.PaymentBill);
        temMap.put("refType", BillType.InwardBill);
        temMap.put("refType2", BillType.InwardProfessional);
        String sql = "Select b FROM BillItem b "
                + " where b.retired=false "
                //                + " and b.bill.cancelled=false "
                + " and type(b.bill)=:bclass"
                + " and b.bill.billType=:bType "
                + " and (b.referenceBill.billType=:refType "
                + " or b.referenceBill.billType=:refType2) "
                + " and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNumber() != null && !getSearchKeyword().getNumber().trim().equals("")) {
            sql += " and  (((b.paidForBillFee.bill.patientEncounter.patient.code) =:number ) or ((b.paidForBillFee.bill.patientEncounter.patient.phn) =:number )) ";
            temMap.put("number", getSearchKeyword().getNumber().trim().toUpperCase());
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }
        if (getSearchKeyword().getInsId() != null && !getSearchKeyword().getInsId().trim().equals("")) {
            sql += " and  ((b.bill.insId) like :insId )";
            temMap.put("insId", "%" + getSearchKeyword().getInsId().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.staff.speciality.name) like :special )";
            temMap.put("special", "%" + getSearchKeyword().getSpeciality().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.staff.person.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.billItem.item.name) like :item )";
            temMap.put("item", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.feeValue) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("bType", BillType.PaymentBill);
        temMap.put("refType", BillType.InwardBill);
        temMap.put("refType2", BillType.InwardProfessional);

        billItems = getBillItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
    }

    public void createProfessionalPaymentTableInwardAll() {
        billItems = null;
        HashMap temMap = new HashMap();
//        temMap.put("bclass", BilledBill.class);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("bType", BillType.PaymentBill);
        temMap.put("refType", BillType.InwardBill);
        temMap.put("refType2", BillType.InwardProfessional);
        String sql = "Select b FROM BillItem b "
                + " where b.retired=false "
                + " and b.bill.billType=:bType "
                //                + " and b.bill.cancelled=false "
                //                + " and type(b.bill)=:bclass"
                + " and (b.referenceBill.billType=:refType "
                + " or b.referenceBill.billType=:refType2) "
                + " and b.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNumber() != null && !getSearchKeyword().getNumber().trim().equals("")) {
            sql += " and  (((b.paidForBillFee.bill.patientEncounter.patient.code) =:number ) or ((b.paidForBillFee.bill.patientEncounter.patient.phn) =:number )) ";
            temMap.put("number", getSearchKeyword().getNumber().trim().toUpperCase());
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.bill.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }
        if (getSearchKeyword().getInsId() != null && !getSearchKeyword().getInsId().trim().equals("")) {
            sql += " and  ((b.bill.insId) like :insId )";
            temMap.put("insId", "%" + getSearchKeyword().getInsId().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.staff.speciality.name) like :special )";
            temMap.put("special", "%" + getSearchKeyword().getSpeciality().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.staff.person.name) like :staff )";
            temMap.put("staff", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.billItem.item.name) like :item )";
            temMap.put("item", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.paidForBillFee.feeValue) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        billItems = getBillItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        calTotalBillItem();
    }

    public void listBillsAndItemsWithFees() {
        Map<String, Object> parameters = new HashMap<>();
        String jpql = "SELECT new com.divudi.core.data.ReportTemplateRow(bill) "
                + " FROM Bill bill "
                + "WHERE 1=1 "
                + "AND bill.billTypeAtomic in :bts ";

        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.OPD_BILL_WITH_PAYMENT);
        parameters.put("bts", btas);

        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }
        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            parameters.put("site", site);
        }
        if (webUser != null) {
            jpql += "AND bill.creater = :wu ";
            parameters.put("wu", webUser);
        }
        if (paymentMethod != null) {
            jpql += "AND bill.paymentMethod = :pm ";
            parameters.put("pm", paymentMethod);
        }

        jpql += "AND bill.createdAt BETWEEN :fd AND :td ";
        parameters.put("fd", fromDate);
        parameters.put("td", toDate);

        jpql += "GROUP BY bill";

        List<ReportTemplateRow> rs = (List<ReportTemplateRow>) billFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP);

        for (ReportTemplateRow r : rs) {
            if (r.getBill() != null) {
                r.setItemCount(billService.fetchBillItemCount(r.getBill()));
            }
        }

        bundle = new ReportTemplateRowBundle();
        bundle.setReportTemplateRows(rs);
    }

    public void listMissingBillNumberinBills() {
        Map<String, Object> parameters = new HashMap<>();
        String jpql = ("SELECT bill " + " FROM Bill bill ") + " WHERE bill.deptId =:dep or bill.deptId =:dept ";
        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }
        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            parameters.put("site", site);
        }
        jpql += "AND bill.createdAt BETWEEN :fd AND :td ";
        parameters.put("fd", fromDate);
        parameters.put("td", toDate);
        parameters.put("dept", "");
        parameters.put("dep", null);
        bills = billFacade.findByJpql(jpql, parameters, TemporalType.TIMESTAMP);
    }

    // getFileForDownload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_legacy_framework_type)
    public void createBillsBillItemsAndBillFeesTable(Set<Bill> bills, List<BillItem> billItems, Map<BillItem, List<BillFee>> billItemToBillFees) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createBillsBillItemsAndBillFeesTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createBillsBillItemsAndBillFeesTable)
    public void prepareDataForExcelExport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareDataForExcelExport — see lower::lir's module docs");
    }

    public void createBillItemTableByKeyword() {
        List<BillTypeAtomic> billTypesAtomics = new ArrayList<>();
        billTypesAtomics.add(BillTypeAtomic.OPD_BILL_WITH_PAYMENT);
        billTypesAtomics.add(BillTypeAtomic.OPD_BILL_PAYMENT_COLLECTION_AT_CASHIER);

        Date startTime = new Date();
        String sql;
        Map m = new HashMap();
        m.put("toDate", toDate);
        m.put("fromDate", fromDate);

        sql = "select bi "
                + " from BillItem bi "
                + " where  bi.bill.billTypeAtomic in :billTypesAtomics  "
                + " and bi.createdAt between :fromDate and :toDate ";

        m.put("billTypesAtomics", billTypesAtomics);

        if (showLoggedDepartmentOnly) {
            Department dept = sessionController.getDepartment();
            if (dept != null) {
                sql += " and bi.bill.department=:dept ";
                m.put("dept", dept);
            }
        }

        if (searchKeyword.getPatientName() != null && !searchKeyword.getPatientName().trim().equals("")) {
            sql += " and  ((bi.bill.patient.person.name) like :patientName )";
            m.put("patientName", "%" + searchKeyword.getPatientName().trim().toUpperCase() + "%");
        }

        if (searchKeyword.getPatientPhone() != null && !searchKeyword.getPatientPhone().trim().equals("")) {
            sql += " and  ((bi.bill.patient.person.phone) like :patientPhone )";
            m.put("patientPhone", "%" + searchKeyword.getPatientPhone().trim().toUpperCase() + "%");
        }

        if (searchKeyword.getBillNo() != null && !searchKeyword.getBillNo().trim().equals("")) {
            sql += " and  ((bi.bill.insId) like :billNo )";
            m.put("billNo", "%" + searchKeyword.getBillNo().trim().toUpperCase() + "%");
        }

        if (searchKeyword.getItemName() != null && !searchKeyword.getItemName().trim().equals("")) {
            sql += " and  ((bi.item.name) like :itemName )";
            m.put("itemName", "%" + searchKeyword.getItemName().trim().toUpperCase() + "%");
        }

        if (searchKeyword.getToInstitution() != null && !searchKeyword.getToInstitution().trim().equals("")) {
            sql += " and  ((bi.bill.toInstitution.name) like :toIns )";
            m.put("toIns", "%" + searchKeyword.getToInstitution().trim().toUpperCase() + "%");
        }

        sql += " order by bi.id desc  ";

        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP, 50);

        checkLabReportsApprovedBillItem(billItems);

        //   searchBillItems = new LazyBillItem(tmp);
    }

    public void createLabBillItemSearchDtosByKeyword() {
        List<BillTypeAtomic> billTypesAtomics = new ArrayList<>();
        billTypesAtomics.add(BillTypeAtomic.OPD_BILL_WITH_PAYMENT);
        billTypesAtomics.add(BillTypeAtomic.OPD_BILL_PAYMENT_COLLECTION_AT_CASHIER);

        Map<String, Object> m = new HashMap<>();
        m.put("fromDate", fromDate);
        m.put("toDate", toDate);
        m.put("billTypesAtomics", billTypesAtomics);

        String jpql = "SELECT new com.divudi.core.data.dto.OpdBillItemDTO("
                + "bi.id, "
                + "bill.id, "
                + "bill.deptId, "
                + "bill.billTypeAtomic, "
                + "bill.billClassType, "
                + "bill.createdAt, "
                + "bill.cancelled, "
                + "bill.refunded, "
                + "bill.paymentMethod, "
                + "COALESCE(ps.name, ''), "
                + "COALESCE(toIns.name, ''), "
                + "COALESCE(cc.name, ''), "
                + "COALESCE(pat.name, ''), "
                + "pat.title, "
                + "pat.dob, "
                + "pat.sex, "
                + "COALESCE(pat.phone, ''), "
                + "COALESCE(cat.name, ''), "
                + "COALESCE(itm.name, ''), "
                + "COALESCE(creater.name, ''), "
                + "cb.createdAt, "
                + "COALESCE(cbCreater.name, ''), "
                + "rb.createdAt, "
                + "COALESCE(rbCreater.name, ''), "
                + "bi.grossValue, "
                + "bi.discount, "
                + "bi.netValue, "
                + "COALESCE(doc.name, ''), "
                + "doc.title, "
                + "bref.id, "
                + "patient.id"
                + ") "
                + "FROM BillItem bi "
                + "JOIN bi.bill bill "
                + "LEFT JOIN bill.toInstitution toIns "
                + "LEFT JOIN bill.creditCompany cc "
                + "LEFT JOIN bill.patient patient "
                + "LEFT JOIN patient.person pat "
                + "LEFT JOIN bi.item itm "
                + "LEFT JOIN itm.category cat "
                + "LEFT JOIN bill.creater createrUser "
                + "LEFT JOIN createrUser.webUserPerson creater "
                + "LEFT JOIN bill.paymentScheme ps "
                + "LEFT JOIN bill.cancelledBill cb "
                + "LEFT JOIN cb.creater cbCreaterUser "
                + "LEFT JOIN cbCreaterUser.webUserPerson cbCreater "
                + "LEFT JOIN bill.refundedBill rb "
                + "LEFT JOIN rb.creater rbCreaterUser "
                + "LEFT JOIN rbCreaterUser.webUserPerson rbCreater "
                + "LEFT JOIN bill.fromStaff fromStaff "
                + "LEFT JOIN fromStaff.person doc "
                + "LEFT JOIN bill.backwardReferenceBill bref "
                + "WHERE bi.createdAt BETWEEN :fromDate AND :toDate "
                + "AND bill.billTypeAtomic IN :billTypesAtomics ";

        if (showLoggedDepartmentOnly) {
            Department dept = sessionController.getDepartment();
            if (dept != null) {
                jpql += " AND bill.department = :dept ";
                m.put("dept", dept);
            }
        }

        if (searchKeyword.getPatientName() != null && !searchKeyword.getPatientName().trim().equals("")) {
            jpql += " AND pat.name LIKE :patientName ";
            m.put("patientName", "%" + searchKeyword.getPatientName().trim().toUpperCase() + "%");
        }

        if (searchKeyword.getPatientPhone() != null && !searchKeyword.getPatientPhone().trim().equals("")) {
            jpql += " AND pat.phone LIKE :patientPhone ";
            m.put("patientPhone", "%" + searchKeyword.getPatientPhone().trim().toUpperCase() + "%");
        }

        if (searchKeyword.getBillNo() != null && !searchKeyword.getBillNo().trim().equals("")) {
            jpql += " AND bill.insId LIKE :billNo ";
            m.put("billNo", "%" + searchKeyword.getBillNo().trim().toUpperCase() + "%");
        }

        if (searchKeyword.getItemName() != null && !searchKeyword.getItemName().trim().equals("")) {
            jpql += " AND itm.name LIKE :itemName ";
            m.put("itemName", "%" + searchKeyword.getItemName().trim().toUpperCase() + "%");
        }

        if (searchKeyword.getToInstitution() != null && !searchKeyword.getToInstitution().trim().equals("")) {
            jpql += " AND toIns.name LIKE :toIns ";
            m.put("toIns", "%" + searchKeyword.getToInstitution().trim().toUpperCase() + "%");
        }

        jpql += " ORDER BY bi.id DESC ";

        labBillItemSearchDtos = (List<OpdBillItemDTO>) getBillItemFacade().findLightsByJpql(jpql, m, TemporalType.TIMESTAMP, 50);

        markApprovedLabTests(labBillItemSearchDtos);
    }

    private void markApprovedLabTests(List<OpdBillItemDTO> dtos) {
        if (dtos == null || dtos.isEmpty()) {
            return;
        }
        Set<Long> billIds = new HashSet<>();
        for (OpdBillItemDTO dto : dtos) {
            billIds.add(dto.getBillId());
        }
        String jpql = "SELECT DISTINCT pr.patientInvestigation.billItem.bill.id FROM PatientReport pr "
                + "WHERE pr.retired = false AND pr.approved = true "
                + "AND pr.patientInvestigation.billItem.bill.id IN :billIds";
        Map<String, Object> m = new HashMap<>();
        m.put("billIds", billIds);
        List<Long> approvedBillIds = getPatientReportFacade().findLongValuesByJpql(jpql, m);
        Set<Long> approvedBillIdSet = new HashSet<>(approvedBillIds);
        for (OpdBillItemDTO dto : dtos) {
            dto.setApprovedAnyTest(approvedBillIdSet.contains(dto.getBillId()));
        }
    }

    public Bill findBillById(Long billId) {
        if (billId == null) {
            return null;
        }
        return getBillFacade().find(billId);
    }

    public Patient findPatientById(Long patientId) {
        if (patientId == null) {
            return null;
        }
        return getPatientFacade().find(patientId);
    }

    @Deprecated
    public String toCreateBillItemListForCreditCompany() {
        billItems = new ArrayList<>();
        return "/reportLab/credit_company_bill_item_list";
    }

    @Deprecated
    public void createBillItemListForCreditCompany() {
        String sql;
        Map m = new HashMap();
        m.put("toDate", toDate);
        m.put("fromDate", fromDate);
        m.put("bType", BillType.OpdBill);
        m.put("ins", getCreditCompany());
        sql = ("select bi from BillItem bi where bi.bill.creditCompany=:ins " + " and bi.bill.billType=:bType ") + " and bi.createdAt between :fromDate and :toDate ";
        sql += " order by bi.id ";
        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createBillItemTableByKeywordAll() {
        Date startTime = new Date();

        String sql;
        Map m = new HashMap();
        m.put("toDate", toDate);
        m.put("fromDate", fromDate);
        m.put("bType", BillType.OpdBill);
        m.put("ins", getSessionController().getInstitution());

        sql = "select bi from BillItem bi where bi.bill.institution=:ins "
                + " and bi.bill.billType=:bType "
                + " and bi.createdAt between :fromDate and :toDate ";

        if (searchKeyword.getPatientName() != null && !searchKeyword.getPatientName().trim().equals("")) {
            sql += " and  ((bi.bill.patient.person.name) like :patientName )";
            m.put("patientName", "%" + searchKeyword.getPatientName().trim().toUpperCase() + "%");
        }

        if (searchKeyword.getPatientPhone() != null && !searchKeyword.getPatientPhone().trim().equals("")) {
            sql += " and  ((bi.bill.patient.person.phone) like :patientPhone )";
            m.put("patientPhone", "%" + searchKeyword.getPatientPhone().trim().toUpperCase() + "%");
        }

        if (searchKeyword.getBillNo() != null && !searchKeyword.getBillNo().trim().equals("")) {
            sql += " and  ((bi.bill.insId) like :billNo )";
            m.put("billNo", "%" + searchKeyword.getBillNo().trim().toUpperCase() + "%");
        }

        if (searchKeyword.getItemName() != null && !searchKeyword.getItemName().trim().equals("")) {
            sql += " and  ((bi.item.name) like :itemName )";
            m.put("itemName", "%" + searchKeyword.getItemName().trim().toUpperCase() + "%");
        }

        if (searchKeyword.getToInstitution() != null && !searchKeyword.getToInstitution().trim().equals("")) {
            sql += " and  ((bi.bill.toInstitution.name) like :toIns )";
            m.put("toIns", "%" + searchKeyword.getToInstitution().trim().toUpperCase() + "%");
        }

        sql += " order by bi.id desc  ";

        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        checkLabReportsApprovedBillItem(billItems);

        //   searchBillItems = new LazyBillItem(tmp);
    }

    public void createPatientInvestigationsTable() {
        Date startTime = new Date();

        String sql = "select pi "
                + " from PatientInvestigation pi "
                + " join pi.investigation  i "
                + " join pi.billItem.bill b "
                + " join b.patient.person p "
                + " where "
                + " b.createdAt between :fromDate and :toDate  ";

        Map temMap = new HashMap();

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  (p.name like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  (b.insId like :billNo or b.deptId like :billNo)";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and  (p.phone like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  (i.name like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (patientEncounter != null) {
            sql += "and pi.encounter=:en";
            temMap.put("en", patientEncounter);
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and b.toDepartment=:dep ";
            temMap.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getDepartmentFrom() != null) {
            sql += " and b.fromDepartment=:depFrom ";
            temMap.put("depFrom", getReportKeyWord().getDepartmentFrom());
        }

        sql += " order by pi.id desc  ";
//

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());

        patientInvestigations = getPatientInvestigationFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
        checkRefundBillItems(patientInvestigations);
    }

    public void getPatientInvestigationsReportsTable() {
        Date startTime = new Date();

        String sql = "select pi "
                + " from PatientInvestigation pi "
                + " join pi.investigation  i "
                + " join pi.billItem.bill b "
                + " join b.patient.person p "
                + " where "
                + " b.createdAt between :fromDate and :toDate  ";

        Map temMap = new HashMap();

        if (institution == null) {
            sql += " and b.collectingCentre in :ccs ";
            temMap.put("ccs", sessionController.getLoggableCollectingCentres());
        } else {
            sql += " and b.collectingCentre=:cc ";
            temMap.put("cc", institution);
        }

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  (p.name like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  (b.insId like :billNo or b.deptId like :billNo)";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and  (p.phone like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  (i.name like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and b.toDepartment=:dep ";
            temMap.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getDepartmentFrom() != null) {
            sql += " and b.fromDepartment=:depFrom ";
            temMap.put("depFrom", getReportKeyWord().getDepartmentFrom());
        }

        sql += " order by pi.id desc  ";
//

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());

        patientInvestigations = getPatientInvestigationFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
        checkRefundBillItems(patientInvestigations);
    }

    public void createPatientInvestigationsTableByLoggedInstitution() {
        String sql = "select pi from PatientInvestigation pi join pi.investigation  "
                + " i join pi.billItem.bill b join b.patient.person p where "
                + " b.createdAt between :fromDate and :toDate  "
                + " and b.institution =:ins ";

        Map temMap = new HashMap();
        temMap.put("ins", getSessionController().getInstitution());

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((p.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and  ((p.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((i.name) like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        sql += " order by pi.id desc  ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());

        patientInvestigations = getPatientInvestigationFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
    }

    public void createPatientInvestigationsTableByLoggedDepartment() {
        String sql = "select pi from PatientInvestigation pi join pi.investigation  "
                + " i join pi.billItem.bill b join b.patient.person p where "
                + " b.createdAt between :fromDate and :toDate  "
                + " and b.department =:dep ";

        Map temMap = new HashMap();
        temMap.put("dep", getSessionController().getDepartment());

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((p.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and  ((p.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((i.name) like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        sql += " order by pi.id desc  ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());

        patientInvestigations = getPatientInvestigationFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
    }

    public void searchPatientInvestigations() {
        String sql = ("select pi from PatientInvestigation pi join pi.investigation  " + " i join pi.billItem.bill b join b.patient.person p where ") + " b.createdAt between :fromDate and :toDate  ";
        Map temMap = new HashMap();
        sql += " order by pi.id ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        patientInvestigations = getPatientInvestigationFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public String fillUserPatientReportMobile() {
        return fillUserPatientReport(false);
    }

    public String fillUserPatientReportWeb() {
        return fillUserPatientReport(true);
    }

    public String toSearchReportsByBillNumber() {
        return "/report_search_by_bill_number";
    }

    private String fillUserPatientReport(boolean web) {
        String jpql;
        Map m = new HashMap();
        m.put("pn", getSessionController().getPhoneNo());
        m.put("bn", getSessionController().getBillNo());
        if (getSessionController().getPhoneNo() == null || getSessionController().getPhoneNo().equals("")) {
            getReportKeyWord().setString("Please Enter Phone Number");
            JsfUtil.addErrorMessage("Please Enter Phone Number");
            return "";
        }
        if (getSessionController().getBillNo() == null || getSessionController().getBillNo().equals("")) {
            getReportKeyWord().setString("Please Enter Bill Number");
            JsfUtil.addErrorMessage("Please Enter Bill Number");
            return "";
        }

        jpql = " select pr from PatientInvestigation pr where pr.retired=false and "
                + " (pr.billItem.bill.patient.person.phone)=:pn and "
                + " ((pr.billItem.bill.insId)=:bn or (pr.billItem.bill.deptId)=:bn) "
                + " order by pr.id desc ";
        if (web) {
            m.put("pn", getSessionController().getPhoneNo());
        } else {
            m.put("pn", getSessionController().getPhoneNo().substring(0, 3) + "-" + getSessionController().getPhoneNo().substring(3));
        }
        m.put("bn", getSessionController().getBillNo());

        userPatientInvestigations = patientInvestigationFacade.findByJpql(jpql, m, 20);

        if (!userPatientInvestigations.isEmpty()) {
            if (web) {
                return "/reports_list_new";
            } else {
                getReportKeyWord().setString("0");
                getSessionController().setPhoneNo("");
                getSessionController().setBillNo("");
                return "/reports_list_new_1";
            }
        } else {
            getReportKeyWord().setString("Please Enter Correct Phone Number and Bill Number");
            JsfUtil.addErrorMessage("Please Enter Correct Phone Number and Bill Number");
            return "";
        }
    }

    public void createPatientInvestigationsTableSingle() {
        String sql = ("select pi from PatientInvestigation pi join pi.investigation  " + " i join pi.billItem.bill b join b.patient p where ") + " p=:pt ";
        Map temMap = new HashMap();
        sql += " order by pi.id desc  ";
        temMap.put("pt", getTransferController().getPatient());
        patientInvestigationsSigle = getPatientInvestigationFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
    }

    public void createPatientInvestigationsTableAll() {
        Date startTime = new Date();

        String sql = "select pi from PatientInvestigation pi join pi.investigation  "
                + " i join pi.billItem.bill b join b.patient.person p where "
                + " b.createdAt between :fromDate and :toDate  ";

        Map temMap = new HashMap();
        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((p.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  (b.insId like :billNo or b.deptId like :billNo)";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and  ((p.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((i.name) like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (patientEncounter != null) {
            sql += "and pi.encounter=:en";
            temMap.put("en", patientEncounter);
        }

        if (getReportKeyWord().getDepartment() != null) {
            sql += " and b.toDepartment=:dep ";
            temMap.put("dep", getReportKeyWord().getDepartment());
        }

        if (getReportKeyWord().getDepartmentFrom() != null) {
            sql += " and b.fromDepartment=:depFrom ";
            temMap.put("depFrom", getReportKeyWord().getDepartmentFrom());
        }

        sql += " order by pi.id desc  ";

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        patientInvestigations = getPatientInvestigationFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        checkRefundBillItems(patientInvestigations);
    }

    public void searchApprovedReportsWithCancelledOrReturnedBills() {
        String sql = ((((("select pr " + " from PatientReport pr") + " join pr.patientInvestigation pi ") + " join pi.billItem.bill b ") + " where ") + " b.createdAt between :fromDate and :toDate ") + " order by b.id";
        Map temMap = new HashMap();
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("c", true);
        temMap.put("a", true);
        patientReports = getPatientReportFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void checkRefundBillItems(List<PatientInvestigation> pis) {
        for (PatientInvestigation pi : pis) {
            for (PatientReport pr : pi.getPatientReports()) {
                if (pr.getApproved()) {
                    pi.getBillItem().getBill().setApprovedAnyTest(true);
                    break;
                }
            }
            markRefundBillItem(pi);
        }
    }

    public void markRefundBillItem(PatientInvestigation pi) {
        if (pi == null) {
            return;
        }
        if (pi.getBillItem() == null) {
            return;
        }
        if (pi.getBillItem().getId() == null) {
            return;
        }
        String sql;
        Map m = new HashMap();
        sql = "select bi from BillItem bi "
                + " where bi.referanceBillItem.id=:bi ";
        m.put("bi", pi.getBillItem().getId());
        List<BillItem> bis = getBillItemFacade().findByJpql(sql, m);
        if (bis.isEmpty()) {
            pi.getBillItem().setTransRefund(false);
        } else {
            pi.getBillItem().setTransRefund(true);
        }
    }

    public void fillPatientLabReports(Patient pt) {
        String sql = ((("select pi " + "from PatientInvestigation pi ") + "join pi.billItem.bill b ") + "where b.patient=:cp ") + "and b.createdAt between :fromDate and :toDate ";
        Map temMap = new HashMap();
        temMap.put("cp", pt);
        sql += " order by pi.approveAt desc  ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        patientInvestigations = getPatientInvestigationFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void fillPatientLabreportTable() {
        fillPatientLabReports(patient);
    }

    public void createPatientInvestigationsTableAllByLoggedInstitution() {
        String sql = "select pi from PatientInvestigation pi join pi.investigation  "
                + " i join pi.billItem.bill b join b.patient.person p where "
                + " b.createdAt between :fromDate and :toDate  "
                + " and b.institution =:ins ";

        Map temMap = new HashMap();
        temMap.put("ins", getSessionController().getInstitution());

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((p.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and  ((p.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((i.name) like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        sql += " order by pi.approveAt desc  ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        patientInvestigations = getPatientInvestigationFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void listBillsToReturnItemsAndPayments() {
        List<BillTypeAtomic> billTypesForReturnItemsAndPayments = new ArrayList<>();
        billTypesForReturnItemsAndPayments.add(BillTypeAtomic.PHARMACY_RETAIL_SALE);
        billTypesForReturnItemsAndPayments.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER);
        preBillSearchDtos = createPreBillSearchDTOs(billTypesForReturnItemsAndPayments);

        // Load all return bills for the search results in a single query to avoid N+1 problem
        if (preBillSearchDtos != null && !preBillSearchDtos.isEmpty()) {
            List<Long> parentBillIds = preBillSearchDtos.stream()
                    .map(PharmacyPreBillSearchDTO::getId)
                    .collect(Collectors.toList());
            returnBillsByParentBillId = loadReturnPreBillsForMultipleParentBills(parentBillIds);
        } else {
            returnBillsByParentBillId = new HashMap<>();
        }
    }

    public Bill loadBillById(Long billId) {
        if (billId == null) {
            return null;
        }
        return getBillFacade().find(billId);
    }

    public List<PharmacyPreBillSearchDTO> loadReturnPreBillsByBillId(Long billId) {
        if (billId == null) {
            return new ArrayList<>();
        }
        String jpql = (((((((((((((((((((((("select new com.divudi.core.data.dto.PharmacyPreBillSearchDTO(" + "b.id, ") + "b.referenceBill.id, ") + "b.deptId, ") + "b.createdAt, ") + "b.cancelled, ") + "cb.createdAt, ") + "COALESCE(cwp.name, ''), ") + "COALESCE(ccwp.name, ''), ") + "COALESCE(pp.name, ''), ") + "b.billTypeAtomic, ") + "b.paymentMethod, ") + "b.netTotal) ") + "from RefundBill b ") + "left join b.cancelledBill cb ") + "left join b.creater c ") + "left join c.webUserPerson cwp ") + "left join cb.creater cc ") + "left join cc.webUserPerson ccwp ") + "left join b.patient.person pp ") + "where b.billedBill.id = :billId ") + "and b.billType = :billType ") + "and b.retired = false ") + "order by b.createdAt desc";
        Map<String, Object> params = new HashMap<>();
        params.put("billId", billId);
        params.put("billType", BillType.PharmacyPre);
        return (List<PharmacyPreBillSearchDTO>) (getBillFacade().findLightsByJpql(jpql, params));
    }

    private Map<Long, List<PharmacyPreBillSearchDTO>> loadReturnPreBillsForMultipleParentBills(List<Long> parentBillIds) {
        Map<Long, List<PharmacyPreBillSearchDTO>> returnBillsMap = new HashMap<>();

        if (parentBillIds == null || parentBillIds.isEmpty()) {
            return returnBillsMap;
        }

        // Select all fields as Object[] to include parent bill ID for grouping
        String jpql = "select "
                + "b.id, "
                + "b.referenceBill.id, "
                + "b.deptId, "
                + "b.createdAt, "
                + "b.cancelled, "
                + "cb.createdAt, "
                + "COALESCE(cwp.name, ''), "
                + "COALESCE(ccwp.name, ''), "
                + "COALESCE(pp.name, ''), "
                + "b.billTypeAtomic, "
                + "b.paymentMethod, "
                + "b.netTotal, "
                + "b.billedBill.id " // Parent bill ID for grouping
                + "from RefundBill b "
                + "left join b.cancelledBill cb "
                + "left join b.creater c "
                + "left join c.webUserPerson cwp "
                + "left join cb.creater cc "
                + "left join cc.webUserPerson ccwp "
                + "left join b.patient.person pp "
                + "where b.billedBill.id in :billIds "
                + "and b.billType = :billType "
                + "and b.retired = false "
                + "order by b.billedBill.id, b.createdAt desc";

        Map<String, Object> params = new HashMap<>();
        params.put("billIds", parentBillIds);
        params.put("billType", BillType.PharmacyPre);

        List<Object[]> results = getBillFacade().findAggregates(jpql, params);

        // Group results by parent bill ID
        for (Object[] row : results) {
            Long parentBillId = (Long) row[12];  // Last item is parent bill ID

            // Create DTO from the first 12 values
            PharmacyPreBillSearchDTO dto = new PharmacyPreBillSearchDTO(
                    (Long) row[0], // id
                    (Long) row[1], // referenceBillId
                    (String) row[2], // deptId
                    (Date) row[3], // createdAt
                    (Boolean) row[4], // cancelled
                    (Date) row[5], // cancelledBillCreatedAt
                    (String) row[6], // creatorName
                    (String) row[7], // cancelledBillCreatorName
                    (String) row[8], // patientName
                    (BillTypeAtomic) row[9], // billTypeAtomic
                    (PaymentMethod) row[10], // paymentMethod
                    (Double) row[11] // netTotal
            );

            returnBillsMap.computeIfAbsent(parentBillId, k -> new ArrayList<>()).add(dto);
        }

        return returnBillsMap;
    }

    public List<PharmacyPreBillSearchDTO> createPreBillSearchDTOs(List<BillTypeAtomic> billTypeAtomics) {
        String jpql;
        Map<String, Object> params = new HashMap<>();

        jpql = "select new com.divudi.core.data.dto.PharmacyPreBillSearchDTO("
                + "b.id, "
                + "b.referenceBill.id, "
                + "b.deptId, "
                + "b.createdAt, "
                + "b.cancelled, "
                + "cb.createdAt, "
                + "COALESCE(cwp.name, ''), "
                + "COALESCE(ccwp.name, ''), "
                + "COALESCE(pp.name, ''), "
                + "b.billTypeAtomic, "
                + "b.paymentMethod, "
                + "b.netTotal) "
                + "from Bill b "
                + "left join b.cancelledBill cb "
                + "left join b.creater c "
                + "left join c.webUserPerson cwp "
                + "left join cb.creater cc "
                + "left join cc.webUserPerson ccwp "
                + "left join b.patient.person pp "
                + "where b.billTypeAtomic in :btas "
                + "and b.institution = :ins "
                + "and b.department = :dept "
                + "and b.createdAt between :fromDate and :toDate "
                + "and b.retired = false "
                + "and b.referenceBill.retired = false "
                + "and b.cancelled = false "
                + "and b.referenceBill.cancelled = false ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            jpql += "and b.deptId like :billNo ";
            params.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            // Tolerance compare: stored totals carry float noise (e.g. 1940.0000000000002); strip thousands separators (issue #24427).
            String netTotalString = getSearchKeyword().getNetTotal().trim().replace(",", "");
            try {
                Double netTotalValue = Double.parseDouble(netTotalString);
                jpql += "and abs(b.netTotal - :netTotal) < 0.01 ";
                params.put("netTotal", netTotalValue);
            } catch (NumberFormatException e) {
                JsfUtil.addErrorMessage("Invalid number format for Net Total");
                return new ArrayList<>(); // don't run the search without the filter the user typed
            }
        }

        // The page binds an Item autocomplete to searchKeyword.item (issue #24427).
        if (getSearchKeyword().getItem() != null) {
            jpql += "and exists (select bi from BillItem bi where bi.bill = b and bi.retired = false and bi.item = :item) ";
            params.put("item", getSearchKeyword().getItem());
        }

        jpql += "order by b.createdAt desc ";

        params.put("btas", billTypeAtomics);
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);
        params.put("ins", getSessionController().getInstitution());
        params.put("dept", getSessionController().getLoggedUser().getDepartment());

        System.out.println("DTO jpql = " + jpql);

        return (List<PharmacyPreBillSearchDTO>) getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
    }

    public void createWholePreBillsForReturn() {
        createPreBillsForReturn(BillType.PharmacyWholesalePre, BillType.PharmacyWholeSale);
    }

    public List<Bill> createBillsToReturnItemsAndPayments(List<BillTypeAtomic> billTypeAtomics) {
        List<Bill> outBills = null;
        String jpql;
        Map<String, Object> params = new HashMap<>();
        jpql = "select b "
                + "from Bill b "
                + "where b.billTypeAtomic in :btas "
                + "and b.institution = :ins "
                + "and b.department = :dept "
                + "and b.createdAt between :fromDate and :toDate "
                + "and b.retired = false "
                + "and b.referenceBill.retired = false  "
                + "and b.cancelled = false "
                + "and b.referenceBill.cancelled = false ";
        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            jpql += "and b.deptId like :billNo ";
            params.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            // Tolerance compare: stored totals carry float noise (e.g. 1940.0000000000002); strip thousands separators (issue #24427).
            String netTotalString = getSearchKeyword().getNetTotal().trim().replace(",", "");
            try {
                Double netTotalValue = Double.parseDouble(netTotalString);
                jpql += "and abs(b.netTotal - :netTotal) < 0.01 ";
                params.put("netTotal", netTotalValue);
            } catch (NumberFormatException e) {
                JsfUtil.addErrorMessage("Invalid number format for Net Total");
                return new ArrayList<>(); // don't run the search without the filter the user typed
            }
        }

        // The page binds an Item autocomplete to searchKeyword.item (issue #24427).
        if (getSearchKeyword().getItem() != null) {
            jpql += "and exists (select bi from BillItem bi where bi.bill = b and bi.retired = false and bi.item = :item) ";
            params.put("item", getSearchKeyword().getItem());
        }

        jpql += "order by b.createdAt desc ";

        params.put("btas", billTypeAtomics);
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);
        params.put("ins", getSessionController().getInstitution());
        params.put("dept", getSessionController().getLoggedUser().getDepartment());
        System.out.println("jpql = " + jpql);
        outBills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
        return outBills;
    }

    @Deprecated
    public void createPreBillsForReturn(BillType billType, BillType refBillType) {
        bills = null;
        String jpql;
        Map<String, Object> params = new HashMap<>();
        if (getSearchKeyword().getItem() == null) {
            System.out.println("item is null");
            jpql = "select b from PreBill b where b.billType = :billType and "
                    + "b.institution = :ins and b.billedBill is null and "
                    + "b.department = :dept and b.referenceBill.billType = :refBillType and "
                    + "b.createdAt between :fromDate and :toDate and b.retired = false and "
                    + "b.referenceBill.cancelled = false ";

            if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
                jpql += "and b.deptId like :billNo ";
                params.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
            }

            if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
                String netTotalString = getSearchKeyword().getNetTotal().trim();
                try {
                    Double netTotalValue = Double.parseDouble(netTotalString);
                    jpql += "and b.netTotal = :netTotal ";
                    params.put("netTotal", netTotalValue);
                } catch (NumberFormatException e) {
                    JsfUtil.addErrorMessage("Invalid number format for Net Total");
                }
            }

            jpql += "order by b.createdAt desc ";

            params.put("billType", billType);
            params.put("refBillType", refBillType);
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
            params.put("ins", getSessionController().getInstitution());
            params.put("dept", getSessionController().getLoggedUser().getDepartment());
            System.out.println("jpql = " + jpql);
            bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);

        } else {
            System.out.println("Items not null");
            jpql = "select DISTINCT(bi.bill) from BillItem bi where bi.bill.billType = :billType and "
                    + " bi.bill.institution=:ins and (bi.bill.billedBill is null) and "
                    + " bi.item=:item and "
                    + " bi.bill.department=:dept and "
                    + " bi.bill.referenceBill.billType=:refBillType "
                    + " and bi.createdAt between :fromDate and :toDate and bi.bill.retired=false "
                    // for remove cancel bills
                    + " and bi.bill.referenceBill.cancelled=false ";

            if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
                jpql += " and  ((bi.bill.deptId) like :billNo )";
                params.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
            }

            if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
                String netTotalString = getSearchKeyword().getNetTotal().trim();
                try {
                    Double netTotalValue = Double.parseDouble(netTotalString);
                    jpql += " and  ((bi.bill.netTotal) = :netTotal )";
                    params.put("netTotal", netTotalValue);
                } catch (NumberFormatException e) {
                    JsfUtil.addErrorMessage("Invalid number format for Net Total");
                }
            }

            jpql += " order by bi.createdAt desc  ";

            params.put("billType", billType);
            params.put("refBillType", refBillType);
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
            params.put("item", getSearchKeyword().getItem());
            params.put("ins", getSessionController().getInstitution());
            params.put("dept", getSessionController().getLoggedUser().getDepartment());
            System.out.println("jpql = " + jpql);
            bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);

        }
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public void createPreBillsNotPaid() {
        bills = getBillBean().billsForTheDayNotPaid(BillType.PharmacyPre, getSessionController().getDepartment(), fromDate, toDate);
    }

    public void createWholePreBillsNotPaid() {
        bills = getBillBean().billsForTheDayNotPaid(BillType.PharmacyWholesalePre, getSessionController().getDepartment());
    }

    public String navigateToAddToStockBillPrint() {
        printPreview = true;
        duplicateBillView = true;
        return "/pharmacy/pharmacy_search_pre_bill_not_paid?faces-redirect=true";
    }

    public String navigateToPharmacyBillSearch() {
        printPreview = true;
        duplicateBillView = true;
        billSearchItemName = null;
        billSearchItemCode = null;
        searchKeyword = null;
        return "/pharmacy/pharmacy_search_by_bill_type_atomic?faces-redirect=true";
    }

    public String navigateToPharmacyBillSearchByItem() {
        printPreview = true;
        duplicateBillView = true;
        billSearchItem = null;
        pharmacyBillSearch.setResultView(null);
        return "/pharmacy/pharmacy_bill_search_by_item?faces-redirect=true";
    }

    public void searchPharmacyBillsByBillType() {
        if (billType == null) {
            JsfUtil.addErrorMessage("Please Select Bill Type");
            return;
        }
        pharmacyBillSearch.searchPharmacyBills(billType, null, null, maxResult);
    }

    public void searchPharmacyBillsByBillTypeAtomic() {
        if (billTypeAtomic == null) {
            JsfUtil.addErrorMessage("Please Select Bill Type");
            return;
        }
        pharmacyBillSearch.searchPharmacyBills(null, billTypeAtomic, null, billSearchItemName, billSearchItemCode, maxResult);
    }

    public void searchPharmacyBillsByItem() {
        if (billTypeAtomic == null) {
            JsfUtil.addErrorMessage("Please Select Bill Type");
            return;
        }
        if (billSearchItem == null) {
            JsfUtil.addErrorMessage("Please Select an Item");
            return;
        }
        pharmacyBillSearch.searchPharmacyBills(null, billTypeAtomic, billSearchItem, maxResult);
    }

    public Item getBillSearchItem() {
        return billSearchItem;
    }

    public void setBillSearchItem(Item billSearchItem) {
        this.billSearchItem = billSearchItem;
    }

    public String getBillSearchItemName() {
        return billSearchItemName;
    }

    public void setBillSearchItemName(String billSearchItemName) {
        this.billSearchItemName = billSearchItemName;
    }

    public String getBillSearchItemCode() {
        return billSearchItemCode;
    }

    public void setBillSearchItemCode(String billSearchItemCode) {
        this.billSearchItemCode = billSearchItemCode;
    }

    public String navigateToItemizedSaleSummary() {
        return "/opd/analytics/itemized_sale_summary?faces-redirect=true";
    }

    public String navigateToItemizedSaleReport() {
        return "/opd/analytics/itemized_sale_report?faces-redirect=true";
    }

    public String navigateToItemizedSaleSummaryOpd() {
        return "/opd/analytics/itemized_sale_summary?faces-redirect=true";
    }

    public String navigateToOptimizedItemizedSaleSummary() {
        return "/opd/analytics/itemized_sale_summary_dto.xhtml?faces-redirect=true";
    }

    public String navigateToLegacyItemizedSaleSummary() {
        return "/opd/analytics/itemized_sale_summary.xhtml?faces-redirect=true";
    }

    public String navigateToItemizedSaleReportOpd() {
        return "/opd/analytics/itemized_sale_report?faces-redirect=true";
    }

    public String navigateToIncomeBreakdownByCategoryOpd() {
        return "/opd/analytics/income_breakdown_by_category?faces-redirect=true";
    }

    public String navigateToCombinedItemizedServiceSummary() {
        return "/inward/inward_itemized_service_summary_dto.xhtml?faces-redirect=true";
    }

    public boolean isOptimizedItemizedSaleSummaryEnabled() {
        return configOptionApplicationController.getBooleanValueByKey("OPD Itemized Sale Summary - Optimized Method", false);
    }

    public boolean isLegacyItemizedSaleSummaryEnabled() {
        return configOptionApplicationController.getBooleanValueByKey("OPD Itemized Sale Summary - Legacy Method", true);
    }

    public List<Payment> getPaymentDetals(Bill bill) {
        List<Payment> billPayments = new ArrayList<>();
        String jpql;
        Map temMap = new HashMap();
        jpql = ("select p from Payment p " + " where p.bill =:bill ") + " and p.retired =:ret ";
        temMap.put("bill", bill);
        temMap.put("ret", false);
        billPayments = paymentFacade.findByJpql(jpql, temMap);
        return billPayments;
    }

    public void addToStock() {
        if (getSelectedBills().isEmpty()) {
            JsfUtil.addErrorMessage("Please select a bill from the list to proceed.");
            return;
        }
        bill = new Bill();
        bill.setBillDate(new Date());
        bill.setBillTime(new Date());
        bill.setCreatedAt(new Date());

        bill.setDeptId(billController.getBillNumberGenerator().departmentBillNumberGenerator(getSessionController().getDepartment(), getSessionController().getDepartment(), BillType.PharmacyAddtoStock, BillClassType.BilledBill));
        bill.setInsId(billController.getBillNumberGenerator().institutionBillNumberGenerator(getSessionController().getInstitution(), getSessionController().getDepartment(), BillType.PharmacyAddtoStock, BillClassType.BilledBill, BillNumberSuffix.NONE));

        bill.setBillClassType(BillClassType.Bill);
        bill.setBillType(BillType.PharmacyAddtoStock);
        bill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_ADD_TO_STOCK_BATCH_BILL);

        bill.setCreater(getSessionController().getLoggedUser());
        bill.setDepartment(getSessionController().getDepartment());
        bill.setInstitution(sessionController.getInstitution());

        getBillFacade().create(bill);

        List<BillItem> billItems = new ArrayList<>();

        double totalValue = 0.0;

        for (Bill b : getSelectedBills()) {
            b = getBillFacade().find(b.getId());
            if (b.getReferenceBill() != null) {
                JsfUtil.addErrorMessage("This Bill " + b.getDeptId() + " alrady Paid can't add to stock.");
                continue;
            }
            if (b.checkActiveCashPreBill()) {
                continue;
            }

            totalValue += b.getNetTotal();

            for (BillItem bi : b.getBillItems()) {
                BillItem nbi = new BillItem();
                nbi.copy(bi);
                nbi.invertValue();
                nbi.setBill(bill);

                billItemFacade.create(nbi);

                PharmaceuticalBillItem npi = new PharmaceuticalBillItem();
                npi.copy(bi.getPharmaceuticalBillItem());
                npi.invertValue(npi);
                npi.setBillItem(nbi);

                pharmaceuticalBillItemFacade.create(npi);

                nbi.setPharmaceuticalBillItem(npi);

                billItemFacade.edit(nbi);
                billItems.add(nbi);
            }

            Bill prebill = getPharmacyBean().reAddToStock(b, getSessionController().getLoggedUser(),
                    getSessionController().getDepartment(), BillNumberSuffix.PRECAN);
            prebill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_ADD_TO_STOCK);
            getBillFacade().edit(prebill);

            if (prebill != null) {
                b.setCancelled(true);
                b.setCancelledBill(prebill);
                getBillFacade().edit(b);
            }
        }
        bill.setNetTotal(totalValue);
        bill.setBillItems(billItems);
        getBillFacade().edit(bill);

        createPreBillsNotPaid();
        printPreview = true;
        duplicateBillView = false;
    }

    public void cancelIssueToUnitBills() {
        if (cancellingIssueBill == null) {
            JsfUtil.addErrorMessage("Select a bill to cancel");
            return;
        }
        Bill b = cancellingIssueBill;

        if (b.isCancelled() || b.isRefunded()) {
            JsfUtil.addErrorMessage("Can not cancel already cancelled or returned bills");
            return;
        }
        if (b instanceof PreBill) {
            Bill prebill = getPharmacyBean().readdStockForIssueBills((PreBill) b, getSessionController().getLoggedUser(),
                    getSessionController().getDepartment(), BillNumberSuffix.DIC);
            b.setCancelled(true);
            b.setCancelledBill(prebill);
            getBillFacade().edit(b);
            JsfUtil.addSuccessMessage("Cancelled");
        } else {
            JsfUtil.addErrorMessage("Not an Issue Bill. Can not cancell");
        }
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    private String createPharmacyPayKeyword(Map temMap) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyPayKeyword — see lower::lir's module docs");
    }

    public void createOpdBathcBillPreTable() {
        Date startTime = new Date();
        aceptPaymentBills = null;
        String sql;
        Map temMap = new HashMap();
        sql = ((("select b from PreBill b " + " where b.billType = :billType ") + " and b.institution=:ins") + " and b.createdAt between :fromDate and :toDate") + " and b.retired=false ";
        sql += createPharmacyPayKeyword(temMap);
        sql += " order by b.createdAt desc  ";
        temMap.put("billType", BillType.OpdBathcBillPre);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ins", getSessionController().getInstitution());
        aceptPaymentBills = getBillFacade().findByJpqlWithoutCache(sql, temMap, TemporalType.TIMESTAMP, 25);
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeyword)
    public void createOpdBillSearch() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createOpdBillSearch — see lower::lir's module docs");
    }

    public void createOpdBathcBillPreTablePaidOnly() {
        Date startTime = new Date();
        aceptPaymentBills = null;
        String sql;
        Map temMap = new HashMap();
        sql = (((("select b from PreBill b " + " where b.billType = :billType ") + " and b.institution=:ins") + " and b.referenceBill.balance=0 ") + " and b.createdAt between :fromDate and :toDate") + " and b.retired=false ";
        sql += createPharmacyPayKeyword(temMap);
        sql += " order by b.createdAt desc  ";
        temMap.put("billType", BillType.OpdBathcBillPre);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ins", getSessionController().getInstitution());
        aceptPaymentBills = getBillFacade().findByJpqlWithoutCache(sql, temMap, TemporalType.TIMESTAMP, 25);
    }

    public void createOpdBathcBillPreTableNotPaidOly() {
        Date startTime = new Date();
        aceptPaymentBills = new ArrayList<>();
        String sql;
        Map temMap = new HashMap();
        List<Bill> abs = new ArrayList<>();
        sql = ((("select b from PreBill b " + " where b.billType = :billType ") + " and b.institution=:ins") + " and b.createdAt between :fromDate and :toDate") + " and b.retired=false ";
        sql += createPharmacyPayKeyword(temMap);
        sql += " order by b.createdAt desc  ";
        temMap.put("billType", BillType.OpdBathcBillPre);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ins", getSessionController().getInstitution());
        abs = getBillFacade().findByJpqlWithoutCache(sql, temMap, TemporalType.TIMESTAMP, 50);
        List<Bill> pbs = new ArrayList<>();
        Map temMap2 = new HashMap();
        sql = (((("select b from PreBill b " + " where b.billType = :billType ") + " and b.institution=:ins") + " and b.referenceBill.balance=0 ") + " and b.createdAt between :fromDate and :toDate") + " and b.retired=false ";
        sql += createPharmacyPayKeyword(temMap2);
        sql += " order by b.createdAt desc  ";
        temMap2.put("billType", BillType.OpdBathcBillPre);
        temMap2.put("toDate", getToDate());
        temMap2.put("fromDate", getFromDate());
        temMap2.put("ins", getSessionController().getInstitution());
        pbs = getBillFacade().findByJpqlWithoutCache(sql, temMap2, TemporalType.TIMESTAMP, 50);
        abs.removeAll(pbs);
        aceptPaymentBills.addAll(abs);
    }

    public String searchOpdBatchBillsSettledAtCashier() {
        bills = null;
        String jpql;
        Map m = new HashMap();
        jpql = ((((((("select b " + " from Bill b ") + " where b.retired=false ") + " and b.institution=:ins") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate") + " and b.deptId is not null ") + " and b.cancelled=false") + " and b.referenceBill is not null ";
        jpql += " and b.billTypeAtomic = :billType ";
        m.put("billType", BillTypeAtomic.OPD_BATCH_BILL_TO_COLLECT_PAYMENT_AT_CASHIER);
        jpql += " order by b.createdAt desc  ";
        m.put("toDate", getToDate());
        m.put("fromDate", getFromDate());
        m.put("ins", getSessionController().getInstitution());
        bills = getBillFacade().findByJpqlWithoutCache(jpql, m, TemporalType.TIMESTAMP, 25);
        return "/opd/opd_search_pre_bill?faces-redirect=true";
    }

    public String searchOpdBatchBillsToSettleAtCashier() {
        bills = null;
        String jpql;
        Map m = new HashMap();
        jpql = ((((((("select b " + " from Bill b ") + " where b.retired=false ") + " and b.institution=:ins") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate") + " and b.deptId is not null ") + " and b.cancelled=false") + " and b.referenceBill is null ";
        jpql += " and b.billTypeAtomic = :billType ";
        m.put("billType", BillTypeAtomic.OPD_BATCH_BILL_TO_COLLECT_PAYMENT_AT_CASHIER);
        jpql += " order by b.createdAt desc  ";
        m.put("toDate", getToDate());
        m.put("fromDate", getFromDate());
        m.put("ins", getSessionController().getInstitution());
        bills = getBillFacade().findByJpqlWithoutCache(jpql, m, TemporalType.TIMESTAMP, 25);
        return "/opd/opd_search_pre_bill?faces-redirect=true";
    }

    public String searchOpdBatchBillsSettledOrNotSettled() {
        bills = null;
        String jpql;
        Map m = new HashMap();
        jpql = ((((("select b " + " from Bill b ") + " where b.retired=false ") + " and b.institution=:ins") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate") + " and b.deptId is not null ";
        jpql += " and b.billTypeAtomic = :billType ";
        m.put("billType", BillTypeAtomic.OPD_BATCH_BILL_TO_COLLECT_PAYMENT_AT_CASHIER);
        jpql += " order by b.createdAt desc  ";
        m.put("toDate", getToDate());
        m.put("fromDate", getFromDate());
        m.put("ins", getSessionController().getInstitution());
        bills = getBillFacade().findByJpqlWithoutCache(jpql, m, TemporalType.TIMESTAMP, 25);
        return "/opd/opd_search_pre_bill?faces-redirect=true";
    }

    public String createOpdPreTable() {
        createPreTable(BillType.OpdPreBill);
        return "/opd/opd_search_pre_bill?faces-redirect=true";
    }

    public void fillPatientBillsToPay() {
        if (patient == null) {
            JsfUtil.addErrorMessage("Please select a Patient");
            return;
        }
        fillPatientPreBills(BillType.OpdPreBill, patient, true, null);
    }

    public void fillPatientBillsPaid() {
        if (patient == null) {
            JsfUtil.addErrorMessage("Please select a Patient");
            return;
        }
        fillPatientPreBills(BillType.OpdPreBill, patient, null, false);
    }

    public void fillPatientBillsPaidAndToPay() {
        if (patient == null) {
            JsfUtil.addErrorMessage("Please select a Patient");
            return;
        }
        fillPatientPreBills(BillType.OpdPreBill, patient, null, null);
    }

    public String createOpdPreTableNotPaid() {
        createPreTableNotPaid(BillType.OpdPreBill);
        return "/opd/opd_search_pre_bill?faces-redirect=true";
    }

    public String createOpdPreTablePaid() {
        createPreTablePaid(BillType.OpdPreBill);
        return "/opd/opd_search_pre_bill?faces-redirect=true";
    }

    public void fillPharmacyPreBillsToAcceptAtCashierGetPaid() {
        bills = null;
        String sql;
        Map temMap = new HashMap();
        sql = ((((((("select b from PreBill b " + " where b.billTypeAtomic = :billTypeAtomic ") + " and b.institution=:ins ") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate") + " and b.retired=false ") + " and b.deptId is not null ") + " and b.cancelled=false") + " and b.referenceBill is not null ";
        sql += createPharmacyPayKeyword(temMap);
        sql += " order by b.createdAt desc  ";
        temMap.put("billTypeAtomic", BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ins", getSessionController().getInstitution());
        bills = getBillFacade().findByJpqlWithoutCache(sql, temMap, TemporalType.TIMESTAMP, 25);
    }

    public void fillPharmacyPreBillsToAcceptAtCashierNotPaid() {
        bills = null;
        String sql;
        Map temMap = new HashMap();
        sql = (((((((("select b from PreBill b " + " where b.billTypeAtomic = :billTypeAtomic ") + " and b.institution=:ins ") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate") + " and b.retired=false ") + " and b.billTypeAtomic is not null ") + " and b.deptId is not null ") + " and b.cancelled=false") + " and b.referenceBill is null ";
        sql += createPharmacyPayKeyword(temMap);
        sql += " order by b.createdAt desc  ";
        temMap.put("billTypeAtomic", BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ins", getSessionController().getInstitution());
        bills = getBillFacade().findByJpqlWithoutCache(sql, temMap, TemporalType.TIMESTAMP, 25);
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void fillPharmacyPaidPreBillsToAcceptAtCashierInTokenSystem(boolean paidOnly) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPharmacyPaidPreBillsToAcceptAtCashierInTokenSystem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void fillPharmacyPreBillsToAcceptAtCashierInTokenSystem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPharmacyPreBillsToAcceptAtCashierInTokenSystem — see lower::lir's module docs");
    }

    public List<Bill> getRefreshCashBills(Bill bill) {
        Bill fetchBill = getBillFacade().findWithoutCache(bill.getId());
        if (fetchBill == null) {
            return Collections.emptyList();
        }
        return fetchBill.getCashBillsPre();
    }

    public Token findBillFromToken(Bill bill) {
        return tokenController.findPharmacyTokens(bill);
    }

    public List<Bill> filterNomarlBillsOnly(List<Bill> billList) {
        List<Bill> normalBills = new ArrayList<>();
        for (Bill bill : billList) {
            if (findBillFromToken(bill) == null) {
                normalBills.add(bill);
            }
        }
        return normalBills;
    }

    public void fillPharmacyPreBillsToAcceptAtCashier() {
        bills = null;
        String jpql;
        Map params = new HashMap();
        jpql = (((((("select b from PreBill b " + " where b.billTypeAtomic = :billTypeAtomic ") + " and b.institution=:ins ") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate") + " and b.retired=false ") + " and b.deptId is not null ") + " and b.cancelled=false";
        jpql += createPharmacyPayKeyword(params);
        jpql += " order by b.createdAt desc  ";
        params.put("billTypeAtomic", BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE_TO_SETTLE_AT_CASHIER);
        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        params.put("ins", getSessionController().getInstitution());
        List<Bill> allBills = getBillFacade().findByJpqlWithoutCache(jpql, params, TemporalType.TIMESTAMP, 25);
        bills = filterNomarlBillsOnly(allBills);
    }

    public void createPharmacyPreTable() {
        Date startTime = new Date();
        createPreTable(BillType.PharmacyPre);
    }

    public void createPharmacyPreTableNotPaid() {
        Date startTime = new Date();
        createPreTableNotPaid(BillType.PharmacyPre);
    }

    public void createPharmacyPreTablePaid() {
        Date startTime = new Date();
        createPreTablePaid(BillType.PharmacyPre);
    }

    public void createPreTable(BillType bt) {
        createPreTable(bt, null);
    }

    public void createPreTable(BillType bt, Patient pt) {
        bills = null;
        String jpql;
        Map m = new HashMap();
        jpql = ((((("select b " + " from PreBill b ") + " where b.retired=false ") + " and b.institution=:ins") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate") + " and b.deptId is not null ";
        if (bt != null) {
            jpql += " and b.billType = :billType ";
            m.put("billType", bt);
        }
        if (pt != null) {
            jpql += " and b.patient=:pt ";
            m.put("pt", pt);
        }
        jpql += createPharmacyPayKeyword(m);
        jpql += " order by b.createdAt desc  ";
        m.put("toDate", getToDate());
        m.put("fromDate", getFromDate());
        m.put("ins", getSessionController().getInstitution());
        bills = getBillFacade().findByJpqlWithoutCache(jpql, m, TemporalType.TIMESTAMP, 25);
    }

    public void fillPatientPreBills(BillType bt, Patient pt, Boolean paidOnly, Boolean toPayOnly) {
        bills = null;
        String jpql;
        Map m = new HashMap();
        jpql = ((((("select b " + " from PreBill b ") + " where b.retired=false ") + " and b.institution=:ins") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate") + " and b.deptId is not null ";
        if (bt != null) {
            jpql += " and b.billType = :billType ";
            m.put("billType", bt);
        }
        if (pt != null) {
            jpql += " and b.patient=:pt ";
            m.put("pt", pt);
        }
        if (paidOnly != null) {
            jpql += " and b.referenceBill is not null ";
        }
        if (toPayOnly != null) {
            jpql += " and b.referenceBill is null ";
        }
        jpql += " order by b.createdAt desc  ";
        m.put("toDate", getToDate());
        m.put("fromDate", getFromDate());
        m.put("ins", getSessionController().getInstitution());
        bills = getBillFacade().findByJpql(jpql, m, TemporalType.TIMESTAMP, 25);
    }

    public void createPreTableNotPaid(BillType bt) {
        bills = null;
        String sql;
        Map temMap = new HashMap();
        sql = ((((((("select b from PreBill b " + " where b.billType = :billType ") + " and b.institution=:ins ") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate") + " and b.retired=false ") + " and b.deptId is not null ") + " and b.cancelled=false") + " and b.referenceBill is null ";
        sql += createPharmacyPayKeyword(temMap);
        sql += " order by b.createdAt desc  ";
        temMap.put("billType", bt);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ins", getSessionController().getInstitution());
        bills = getBillFacade().findByJpqlWithoutCache(sql, temMap, TemporalType.TIMESTAMP, 25);
    }

    public void createPreTablePaid(BillType bt) {
        bills = null;
        String sql;
        Map temMap = new HashMap();
        sql = ((((((("select b from PreBill b " + " where b.billType = :billType ") + " and b.institution=:ins ") + " and b.billedBill is null ") + " and b.createdAt between :fromDate and :toDate") + " and b.retired=false ") + " and b.deptId is not null ") + " and b.cancelled=false") + " and b.referenceBill is not null ";
        sql += createPharmacyPayKeyword(temMap);
        sql += " order by b.createdAt desc  ";
        temMap.put("billType", bt);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ins", getSessionController().getInstitution());
        bills = getBillFacade().findByJpqlWithoutCache(sql, temMap, TemporalType.TIMESTAMP, 25);
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createGrnPaymentTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createGrnPaymentTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createGrnPaymentTableStore() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createGrnPaymentTableStore — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createGrnPaymentTable)
    public void createPharmacyPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createGrnPaymentTable)
    public void createStorePayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStorePayment — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createGrnPaymentTable)
    public void createStorePaharmacyPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStorePaharmacyPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createGrnPaymentTable)
    @Deprecated
    public void createPharmacyPaymentPre() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPharmacyPaymentPre — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createGrnPaymentTable)
    @Deprecated
    public void createStorePaymentPre() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStorePaymentPre — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createGrnPaymentTable)
    @Deprecated
    public void createStorePaharmacyPaymentPre() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStorePaharmacyPaymentPre — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    private void createGrnPaymentTable(List<InstitutionType> institutionTypes, BillType billType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createGrnPaymentTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createGrnPaymentTableAllStore() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createGrnPaymentTableAllStore — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeyword)
    @Deprecated
    public void searchDepartmentOpdBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchDepartmentOpdBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillBills)
    public void searchDepartmentOpdBillLights() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchDepartmentOpdBillLights — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeyword)
    public void searchOpdBatchBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchOpdBatchBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeyword)
    public void searchOpdBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchOpdBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeyword)
    public void searchOpdPackageBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchOpdPackageBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeyword)
    public void searchOpdCancellationBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchOpdCancellationBills — see lower::lir's module docs");
    }

    @Deprecated
    public void listPaymentsExtra() {
        String jpql = (("select p " + " from Payment p ") + " where p.retired=:ret ") + " p.createdAt between :fd and :td ";
        Map params = new HashMap<>();
        params.put("ret", false);
        params.put("fd", fromDate);
        params.put("td", toDate);
        if (institution != null) {
            jpql = " and p.institution=:ins ";
            params.put("ins", institution);
        }
        if (department != null) {
            jpql = " and p.department=:dep ";
            params.put("dep", department);
        }
        payments = paymentFacade.findByJpql(jpql, params);
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeywordForChannelBills)
    public void searchChannelBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchChannelBills — see lower::lir's module docs");
    }

    public void fillOpdSummaryByItem() {
        Date startTime = new Date();
        List<BillTypeAtomic> billTypesAtomics = new ArrayList<>();
        ReportTemplateType type = ReportTemplateType.ITEM_SUMMARY_BY_BILL;
        billTypesAtomics.add(BillTypeAtomic.OPD_BILL_WITH_PAYMENT);
        billTypesAtomics.add(BillTypeAtomic.PACKAGE_OPD_BILL_WITH_PAYMENT);
        billTypesAtomics.add(BillTypeAtomic.OPD_BILL_PAYMENT_COLLECTION_AT_CASHIER);
        bundle = reportTemplateController.generateReport(type, billTypesAtomics, null, fromDate, toDate, institution, department, fromInstitution, fromDepartment, toInstitution, toDepartment, webUser, creditCompany, startBillId, endBillId);
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeyword)
    public void searchChannelProfessionalPaymentBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchChannelProfessionalPaymentBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void searchOpdProfessionalPaymentBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchOpdProfessionalPaymentBills — see lower::lir's module docs");
    }

    public void searchMyProfessionalPaymentBills() {
        List<BillTypeAtomic> billTypesAtomics = new ArrayList<>();
        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES);
        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES_RETURN);
        billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL);
        billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL_RETURN);
        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES);
        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES_RETURN);
        billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL);
        billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL_RETURN);
        System.out.println(billTypesAtomics.get(1));
        bundle = billService.createBundleByKeywordForBills(billTypesAtomics, institution, department, null, null, null, null, sessionController.getLoggedUser(), fromDate, toDate, searchKeyword);
        bundle.calculateTotalByBills();
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void processWhtReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processWhtReport — see lower::lir's module docs");
    }

    public void processWhtReceipts() {
        List<BillTypeAtomic> billTypesAtomics = new ArrayList<>();
        if ((searchType == null) || searchType.isEmpty()) {
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES_RETURN);
            billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL);
            billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL_RETURN);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE_RETURN);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_FOR_AGENCIES);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_RETURN);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_SESSION);
        } else {
            if (searchType.equalsIgnoreCase("op")) {
                billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES);
                billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES_RETURN);
                billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL);
                billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL_RETURN);
            } else {
                if (searchType.equalsIgnoreCase("ip")) {
                    billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE);
                    billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE_RETURN);
                } else {
                    if (searchType.equalsIgnoreCase("ch")) {
                        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE);
                        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_FOR_AGENCIES);
                        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_RETURN);
                        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_SESSION);
                    }
                }
            }
        }
        bundle = createBundleForBills(billTypesAtomics, institution, department, site, null, null, null, null, speciality, staff);
        bundle.setName("Individual Receipts Wise WHT Report");
        bundle.setBundleType("whtIndividualReceipts");
        bundle.calculateTotalNetTotalTaxByBills();
    }

    public void processWhtMonthlySymmary() {
        List<BillTypeAtomic> billTypesAtomics = new ArrayList<>();
        if ((searchType == null) || searchType.isEmpty()) {
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES_RETURN);
            billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL);
            billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL_RETURN);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE_RETURN);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_FOR_AGENCIES);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_RETURN);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_SESSION);
        } else {
            if (searchType.equalsIgnoreCase("op")) {
                billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES);
                billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES_RETURN);
                billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL);
                billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL_RETURN);
            } else {
                if (searchType.equalsIgnoreCase("ip")) {
                    billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE);
                    billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE_RETURN);
                } else {
                    if (searchType.equalsIgnoreCase("ch")) {
                        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE);
                        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_FOR_AGENCIES);
                        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_RETURN);
                        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_SESSION);
                    }
                }
            }
        }
        bundle = createBundleForBills(billTypesAtomics, institution, department, site, null, null, null, null, speciality, staff);
        bundle = bundle.createBundleByAggregatingMonthlyTotalsFromBills();
        bundle.setName("Monthly Wise Summary - WHT Report");
        bundle.setBundleType("whtMonthlySummary");
        bundle.calculateTotalByRowTotals();
    }

    public void processWhtConsultantSymmary() {
        List<BillTypeAtomic> billTypesAtomics = new ArrayList<>();
        if ((searchType == null) || searchType.isEmpty()) {
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES_RETURN);
            billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL);
            billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL_RETURN);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE_RETURN);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_FOR_AGENCIES);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_RETURN);
            billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_SESSION);
        } else {
            if (searchType.equalsIgnoreCase("op")) {
                billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES);
                billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES_RETURN);
                billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL);
                billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL_RETURN);
            } else {
                if (searchType.equalsIgnoreCase("ip")) {
                    billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE);
                    billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE_RETURN);
                } else {
                    if (searchType.equalsIgnoreCase("ch")) {
                        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE);
                        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_FOR_AGENCIES);
                        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_RETURN);
                        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_SESSION);
                    }
                }
            }
        }
        bundle = createBundleForBills(billTypesAtomics, institution, department, site, null, null, null, null, speciality, staff);
        bundle = bundle.createBundleByAggregatingConsultantTotalsFromBills();
        bundle.setName("Consultant Wise Summary - WHT Report");
        bundle.setBundleType("whtConsultantSummary");
        bundle.calculateTotalByRowTotals();
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeywordForBillsWithoutToStaff)
    public void updateToStaffForChannelProfessionalPaymentBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateToStaffForChannelProfessionalPaymentBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeyword)
    public void searchProfessionalPaymentBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchProfessionalPaymentBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeywordForBillFees)
    public void searchChannelProfessionalPaymentBillFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchChannelProfessionalPaymentBillFees — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void searchOpdProfessionalPaymentBillFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchOpdProfessionalPaymentBillFees — see lower::lir's module docs");
    }

    public String searchOpdProfessionalPayments() {
        List<BillTypeAtomic> billTypesAtomics = new ArrayList<>();
        billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL);
        billTypesAtomics.add(BillTypeAtomic.OPD_PROFESSIONAL_PAYMENT_BILL_RETURN);
        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES);
        billTypesAtomics.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES_RETURN);
        createTableByKeywordForBillFee(billTypesAtomics, institution, department, null, null, null, null, staff);
        createTableByKeywords(billTypesAtomics, institution, department, null, null, null, null, staff);
        return "/opd/opd_doctor_payments_done";
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeyword)
    public void listOpdBatcuBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listOpdBatcuBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeyword)
    public void listOpdBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listOpdBills — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createCCBillTableByKeyword)
    @Deprecated
    public void createCollectingCentreBillSearch() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCollectingCentreBillSearch — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createCcBillList)
    public void collectingCentreBillSearch() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for collectingCentreBillSearch — see lower::lir's module docs");
    }

    public void createStaffCreditBillList() {
        String jpql;
        Map m = new HashMap();
        List<BillTypeAtomic> btas = new ArrayList<>();
        jpql = (((("select b from Bill b " + "where b.toStaff is not null ") + "and b.createdAt between :fromDate and :toDate ") + "and b.retired = false ") + "and b.cancelled = false ") + "and b.refunded = false ";
        jpql += " and b.billTypeAtomic in :btas ";
        if (staff != null) {
            jpql += " and b.toStaff=:staff ";
            m.put("staff", staff);
        }
        btas.addAll(BillTypeAtomic.findByServiceType(ServiceType.OPD));
        btas.addAll(BillTypeAtomic.findByServiceType(ServiceType.CHANNELLING));
        btas.removeAll(BillTypeAtomic.findByCategory(BillCategory.PAYMENTS));
        jpql += " order by b.createdAt desc";
        m.put("fromDate", fromDate);
        m.put("toDate", toDate);
        m.put("btas", btas);
        bills = getBillFacade().findByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    public void createGeneralCreditBillList() {
        String jpql;
        Map m = new HashMap();
        List<BillTypeAtomic> btas = new ArrayList<>();
        jpql = (("select b from Bill b " + "where b.creditCompany is not null ") + "and b.createdAt between :fromDate and :toDate ") + "and b.retired = false ";
        jpql += " and b.billTypeAtomic in :btas ";
        if (creditCompany != null) {
            jpql += " and b.creditCompany=:cc ";
            m.put("cc", creditCompany);
        }
        btas.addAll(BillTypeAtomic.findByServiceType(ServiceType.OPD));
        btas.addAll(BillTypeAtomic.findByServiceType(ServiceType.CHANNELLING));
        btas.removeAll(BillTypeAtomic.findByCategory(BillCategory.PAYMENTS));
        btas.removeAll(BillTypeAtomic.findByCategory(BillCategory.CANCELLATION));
        btas.removeAll(BillTypeAtomic.findByCategory(BillCategory.REFUND));
        jpql += " order by b.createdAt desc";
        m.put("fromDate", fromDate);
        m.put("toDate", toDate);
        m.put("btas", btas);
        bills = getBillFacade().findByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createCCBillTableByKeyword(BillType billType, Institution ins, Department dep) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCCBillTableByKeyword — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createCcBillList(BillType billType, Institution ins, Department dep) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCcBillList — see lower::lir's module docs");
    }

    public void listOpdBilledBills() {
        listBills(BillType.OpdBill, BilledBill.class, false, false, null, null, null, null, null, null);
    }

    public void listBills(BillType billType, Class billClass, Boolean onlyCancelledBills, Boolean onlyReturnedBills, Institution fromInstitution, Department fromDepartment, Institution toInstitution, Department toDepartment, Doctor referredDoctor, Institution referredInstitution) {
        bills = null;
        String sql;
        Map temMap = new HashMap();
        sql = "select b from Bill b where b.billType = :billType " + " and b.createdAt between :fromDate and :toDate and b.retired=false ";
        if (billClass != null) {
            sql += " and type(b.bill)=:class ";
            temMap.put("class", billClass);
        }
        if (onlyCancelledBills == true) {
            sql += " and b.cancelled=:cancelled ";
            temMap.put("cancelled", true);
        }
        if (onlyReturnedBills == true) {
            sql += " and b.refunded=:refunded ";
            temMap.put("refunded", true);
        }
        if (fromInstitution != null) {
            sql += " and b.fromInstitution=:fromIns ";
            temMap.put("fromIns", fromInstitution);
        }
        if (fromDepartment != null) {
            sql += " and b.fromDepartment=:fromDepartment ";
            temMap.put("fromDepartment", fromDepartment);
        }
        if (toInstitution != null) {
            sql += " and b.toInstitution=:toIns ";
            temMap.put("toIns", toInstitution);
        }
        if (toDepartment != null) {
            sql += " and b.toDepartment=:toDepartment ";
            temMap.put("toDepartment", toDepartment);
        }
        if (referredDoctor != null) {
            sql += " and b.referredBy=:referredDoctor ";
            temMap.put("fromIns", referredDoctor);
        }
        if (referredInstitution != null) {
            sql += " and b.referredByInstitution=:referredInstitution ";
            temMap.put("fromDepartment", referredInstitution);
        }
        sql += " order by b.createdAt desc  ";
        temMap.put("billType", billType);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void fillOpdClients() {
        fillClients(BillType.OpdBill);
    }

    public void fillClients(BillType billType) {
        patients = null;
        String sql;
        Map temMap = new HashMap();
        sql = "select distinct(b.patient) from BilledBill b where b.billType = :billType " + " and b.createdAt between :fromDate and :toDate and b.retired=false ";
        if (fromDepartment != null) {
            sql += " and b.fromDepartment=:fdep ";
            temMap.put("fdep", fromDepartment);
        }
        if (toDepartment != null) {
            sql += " and b.toDepartment=:tdep ";
            temMap.put("tdep", toDepartment);
        }
        sql += " order by b.createdAt desc  ";
        temMap.put("billType", billType);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        patients = getPatientFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:fillBills)
    public void createTableByKeyword(BillType billType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableByKeyword — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void fillBills(BillType billType, Institution ins, Department dep) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillBills — see lower::lir's module docs");
    }

    public List<Bill> fillBills(BillType billType, Institution ins, Department dep, Patient patient) {
        return fillBills(billType, ins, dep, patient, 10);
    }

    public List<Bill> fillBills(BillType billType, Institution ins, Department dep, Patient patient, Integer maxCount) {
        List<Bill> bs;
        String jpql;
        Map m = new HashMap();
        jpql = ("select bill" + " from BilledBill bill ") + " where bill.retired=:ret ";
        m.put("ret", false);
        if (billType != null) {
            jpql += " and bill.billType=:billType ";
            m.put("billType", billType);
        }
        if (ins != null) {
            jpql += " and bill.institution=:ins ";
            m.put("ins", ins);
        }
        if (dep != null) {
            jpql += " and bill.department=:dep ";
            m.put("dep", dep);
        }
        if (patient != null) {
            jpql += " and  bill.patient=:pt";
            m.put("pt", patient);
        }
        jpql += " order by bill.id desc  ";
        bs = getBillFacade().findByJpql(jpql, m, TemporalType.TIMESTAMP, maxCount);
        return bs;
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public List<BillLight> listBillsLights(BillType billType, Institution ins, Department dep, SearchKeyword searchKw, Date fd, Date td) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listBillsLights — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeyword)
    @Deprecated
    public void createTableByKeyword(BillType billType, Institution ins, Department dep) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableByKeyword — see lower::lir's module docs");
    }

    private ReportTemplateRowBundle createBundleForOpdProfessionalPayments(List<BillTypeAtomic> billTypesAtomics) {
        ReportTemplateRowBundle outputBundle = new ReportTemplateRowBundle();
        Map<String, Object> params = new HashMap<>();
        String jpql = ((("select new com.divudi.core.data.ReportTemplateRow(b) " + " from Bill b ") + " where b.billTypeAtomic in :billTypesAtomics ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ";
        params.put("billTypesAtomics", billTypesAtomics);
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);
        if (institution != null) {
            jpql += " and b.institution=:ins ";
            params.put("ins", institution);
        }
        if (site != null) {
            jpql += " and b.department.site=:site ";
            params.put("site", site);
        }
        if (department != null) {
            jpql += " and b.department=:dep ";
            params.put("dep", department);
        }
        if (speciality != null) {
            jpql += " and b.toStaff.speciality=:speciality ";
            params.put("speciality", speciality);
        }
        if (staff != null) {
            jpql += " and b.toStaff=:staff ";
            params.put("staff", staff);
        }
        if (category != null) {
            jpql += " and exists (select 1 from BillItem bi where bi.bill=b and bi.referanceBillItem.item.category=:cat) ";
            params.put("cat", category);
        }
        if (item != null) {
            jpql += " and exists (select 1 from BillItem bi where bi.bill=b and bi.referanceBillItem.item=:item) ";
            params.put("item", item);
        }
        jpql += " order by b.createdAt desc ";
        List<ReportTemplateRow> outputRows = (List<ReportTemplateRow>) (getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP));
        outputBundle.setReportTemplateRows(outputRows);
        return outputBundle;
    }

    public ReportTemplateRowBundle createBundleByKeywordForBills(List<BillTypeAtomic> billTypesAtomics, Institution ins, Department dep, Institution fromIns, Department fromDep, Institution toIns, Department toDep) {
        return billService.createBundleByKeywordForBills(billTypesAtomics, ins, dep, fromIns, fromDep, toIns, toDep, null, fromDate, toDate, searchKeyword);
    }

    public ReportTemplateRowBundle createBundleForBills(List<BillTypeAtomic> billTypesAtomics, Institution ins, Department dep, Institution fromIns, Department fromDep, Institution toIns, Department toDep) {
        return createBundleForBills(billTypesAtomics, ins, dep, null, fromIns, fromDep, toIns, toDep, null, null);
    }

    public ReportTemplateRowBundle createBundleForBills(List<BillTypeAtomic> billTypesAtomics, Institution ins, Department dep, Institution site, Institution fromIns, Department fromDep, Institution toIns, Department toDep, Speciality paramSpeciality, Staff paramStaff) {
        ReportTemplateRowBundle outputBundle = new ReportTemplateRowBundle();
        List<ReportTemplateRow> outputRows;
        bills = null;
        String jpql;
        Map params = new HashMap();
        jpql = ((("select new com.divudi.core.data.ReportTemplateRow(b) " + " from Bill b ") + " where b.billTypeAtomic in :billTypesAtomics ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ";
        if (ins != null) {
            jpql += " and b.institution=:ins ";
            params.put("ins", ins);
        }
        if (dep != null) {
            jpql += " and b.department=:dep ";
            params.put("dep", dep);
        }
        if (site != null) {
            jpql += " and b.department.site=:site ";
            params.put("site", site);
        }
        if (toDep != null) {
            jpql += " and b.toDepartment=:todep ";
            params.put("todep", toDep);
        }
        if (fromDep != null) {
            jpql += " and b.fromDepartment=:fromdep ";
            params.put("fromdep", fromDep);
        }
        if (fromIns != null) {
            jpql += " and b.fromInstitution=:fromins ";
            params.put("fromins", fromIns);
        }
        if (toIns != null) {
            jpql += " and b.toInstitution=:toins ";
            params.put("toins", toIns);
        }
        if (paramStaff != null) {
            jpql += " and b.staff=:staff ";
            params.put("staff", paramStaff);
        }
        if (paramSpeciality != null) {
            jpql += " and b.staff.speciality=:speciality ";
            params.put("speciality", paramSpeciality);
        }
        jpql += " order by b.createdAt desc  ";
        params.put("billTypesAtomics", billTypesAtomics);
        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        outputRows = (List<ReportTemplateRow>) (getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP));
        outputBundle.setReportTemplateRows(outputRows);
        return outputBundle;
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createTableByKeyword(List<BillTypeAtomic> billTypesAtomics, Institution ins, Department dep, Institution fromIns, Department fromDep, Institution toIns, Department toDep) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableByKeyword — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createTableByKeywordForChannelBills(List<BillTypeAtomic> billTypesAtomics, Institution ins, Department dep, Institution fromIns, Department fromDep, Institution toIns, Department toDep, Staff consultant, Speciality speciality) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableByKeywordForChannelBills — see lower::lir's module docs");
    }

    public void createTableByKeywords(List<BillTypeAtomic> billTypesAtomics, Institution ins, Department dep, Institution fromIns, Department fromDep, Institution toIns, Department toDep, Staff stf) {
        bills = null;
        String sql;
        Map temMap = new HashMap();
        sql = ((("select b " + " from Bill b ") + " where b.billTypeAtomic in :billTypesAtomics ") + " and b.createdAt between :fromDate and :toDate ") + " and b.retired=false ";
        if (ins != null) {
            sql += " and b.institution=:ins ";
            temMap.put("ins", ins);
        }
        if (dep != null) {
            sql += " and b.department=:dep ";
            temMap.put("dep", dep);
        }
        if (toDep != null) {
            sql += " and b.toDepartment=:todep ";
            temMap.put("todep", toDep);
        }
        if (fromDep != null) {
            sql += " and b.fromDepartment=:fromdep ";
            temMap.put("fromdep", fromDep);
        }
        if (fromIns != null) {
            sql += " and b.fromInstitution=:fromins ";
            temMap.put("fromins", fromIns);
        }
        if (toIns != null) {
            sql += " and b.toInstitution=:toins ";
            temMap.put("toins", toIns);
        }
        if (stf != null) {
            sql += " and b.toStaff=:staff ";
            temMap.put("staff", stf);
        }
        sql += " order by b.createdAt desc  ";
        temMap.put("billTypesAtomics", billTypesAtomics);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeywordForBillFees)
    public void createTableByKeywordForBillFees(List<BillTypeAtomic> billTypesAtomics, Institution ins, Department dep, Institution fromIns, Department fromDep, Institution toIns, Department toDep) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableByKeywordForBillFees — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public ReportTemplateRowBundle createBundleByKeywordForBillFees(List<BillTypeAtomic> billTypesAtomics, Institution ins, Department dep, Institution fromIns, Department fromDep, Institution toIns, Department toDep, Category cat) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createBundleByKeywordForBillFees — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createTableByKeywordForBillFees(List<BillTypeAtomic> billTypesAtomics, Institution ins, Department dep, Institution fromIns, Department fromDep, Institution toIns, Department toDep, Category cat) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableByKeywordForBillFees — see lower::lir's module docs");
    }

    public void createTableByKeywordForBillFee(List<BillTypeAtomic> billTypesAtomics, Institution ins, Department dep, Institution fromIns, Department fromDep, Institution toIns, Department toDep, Staff stf) {
        createTableByKeywordBillFee(billTypesAtomics, ins, dep, fromIns, fromDep, toIns, toDep, stf);
    }

    public void createTableByKeywordBillFee(List<BillTypeAtomic> billTypesAtomics, Institution ins, Department dep, Institution fromIns, Department fromDep, Institution toIns, Department toDep, Staff stf) {
        String sql;
        Map temMap = new HashMap();
        sql = ((("select bf " + " from BillFee bf ") + " where bf.bill.billTypeAtomic in :billTypesAtomics ") + " and bf.bill.createdAt between :fromDate and :toDate ") + " and bf.bill.retired=false ";
        if (ins != null) {
            sql += " and bf.bill.institution=:ins ";
            temMap.put("ins", ins);
        }
        if (dep != null) {
            sql += " and bf.bill.department=:dep ";
            temMap.put("dep", dep);
        }
        if (toDep != null) {
            sql += " and bf.bill.toDepartment=:todep ";
            temMap.put("todep", toDep);
        }
        if (fromDep != null) {
            sql += " and bf.bill.fromDepartment=:fromdep ";
            temMap.put("fromdep", fromDep);
        }
        if (fromIns != null) {
            sql += " and bf.bill.fromInstitution=:fromins ";
            temMap.put("fromins", fromIns);
        }
        if (toIns != null) {
            sql += " and bf.bill.toInstitution=:toins ";
            temMap.put("toins", toIns);
        }
        if (stf != null) {
            sql += " and bf.bill.toStaff=:staff ";
            temMap.put("staff", stf);
        }
        sql += " order by bf.bill.createdAt desc  ";
        temMap.put("billTypesAtomics", billTypesAtomics);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        billFees = getBillFeeFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createTableByKeywordForBillsWithoutToStaff(List<BillTypeAtomic> billTypesAtomics, Institution ins, Department dep, Institution fromIns, Department fromDep, Institution toIns, Department toDep) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableByKeywordForBillsWithoutToStaff — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createTableByKeyword(BillType billType, Institution ins, Department dep, Institution fromIns, Department fromDep, Institution toIns, Department toDep) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTableByKeyword — see lower::lir's module docs");
    }

    public void clearOpdBillSearchData() {
        getSearchKeyword().setPatientName(null);
        getSearchKeyword().setPatientPhone(null);
        getSearchKeyword().setTotal(null);
        getSearchKeyword().setNetTotal(null);
        getSearchKeyword().setBillNo(null);
        fromInstitution = null;
        fromDepartment = null;
        toInstitution = null;
        toDepartment = null;
        selectedOpdPackageBillSelector = null;
    }

    public void clearChannelBillSearchData() {
        getSearchKeyword().setPatientName(null);
        getSearchKeyword().setPatientPhone(null);
        getSearchKeyword().setTotal(null);
        getSearchKeyword().setNetTotal(null);
        getSearchKeyword().setBillNo(null);
        fromInstitution = null;
        fromDepartment = null;
        toInstitution = null;
        toDepartment = null;
    }

    public void processAllFinancialTransactionalSummary() {
        billSummaryRows = null;
        grossTotal = 0.0;
        discount = 0.0;
        netTotal = 0.0;
        String jpql;
        Map params = new HashMap();
        List<BillTypeAtomic> billTypesToFilter = new ArrayList<>();
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_OUT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT_REVERSE));
        jpql = "select new com.divudi.core.light.common.BillSummaryRow("
                + "b.billTypeAtomic, "
                + "sum(b.total), "
                + "sum(b.discount), "
                + "sum(b.netTotal),"
                + "count(b)) "
                + " from Bill b "
                + " where b.retired=:ret"
                + " and b.createdAt between :fromDate and :toDate "
                + " and b.billTypeAtomic in :abts ";

        Bill b = new Bill();
        b.getTotal();
        b.getDiscount();
        b.getNetTotal();
        b.getBillTypeAtomic();
        b.getCreater();
        if (institution == null && department == null) {
            jpql += " and b.institution=:ins";
            params.put("ins", sessionController.getInstitution());

        } else if (institution != null && department == null) {
            jpql += " and b.institution=:ins";
            params.put("ins", getInstitution());

            jpql += " and b.department=:dept";
            params.put("dept", sessionController.getDepartment());

        } else if (institution != null && department != null) {
            jpql += " and b.institution=:ins";
            params.put("ins", getInstitution());

            jpql += " and b.department=:dept";
            params.put("dept", getDepartment());
        }

        if (webUser != null) {
            jpql += " and b.creater=:wu";
            params.put("wu", webUser);
        }

        jpql += " group by b.billTypeAtomic order by b.billTypeAtomic";

        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        params.put("ret", false);
        params.put("abts", billTypesToFilter);

        billSummaryRows = getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);

        for (BillSummaryRow bss : billSummaryRows) {
            grossTotal += bss.getGrossTotal();
            discount += bss.getDiscount();
            netTotal += bss.getNetTotal();
        }
    }

    public void processUserFinancialTransactionalSummaryByBillForBillTypeAtomic() {
        reportTemplateType = ReportTemplateType.BILL_TYPE_ATOMIC_SUMMARY_USING_BILLS;
        billSummaryRows = null;
        grossTotal = 0.0;
        discount = 0.0;
        netTotal = 0.0;
        String jpql;
        Map params = new HashMap();
        List<BillTypeAtomic> billTypesToFilter = new ArrayList<>();
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_OUT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT_REVERSE));
        jpql = "select new com.divudi.core.light.common.BillSummaryRow("
                + "b.billTypeAtomic, "
                + "sum(b.total), "
                + "sum(b.discount), "
                + "sum(b.netTotal),"
                + "count(b)) "
                + " from Bill b "
                + " where b.retired=:ret"
                + " and b.createdAt between :fromDate and :toDate "
                + " and b.billTypeAtomic in :abts "
                + " and b.creater=:user";

//        Bill b = new Bill();
//        b.getTotal();
//        b.getDiscount();
//        b.getNetTotal();
//        b.getBillTypeAtomic();
//        b.getCreater();
        jpql += " group by b.billTypeAtomic order by b.billTypeAtomic";

        params.put("user", getWebUser());
        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        params.put("ret", false);
        params.put("abts", billTypesToFilter);

        billSummaryRows = getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);

        for (BillSummaryRow bss : billSummaryRows) {
            grossTotal += bss.getGrossTotal();
            discount += bss.getDiscount();
            netTotal += bss.getNetTotal();
        }
    }

    public void processUserFinancialTransactionalSummarybyBillForPaymentMethodAndBillTypeAtomic() {
        reportTemplateType = ReportTemplateType.BILLT_TYPE_AND_PAYMENT_METHOD_SUMMARY_PAYMENTS;
        if (institution == null) {
            setDepartments(null);
        }
        billSummaryRows = null;
        totalPaying = 0.0;
        cashTotal = 0.0;
        cardTotal = 0.0;
        chequeTotal = 0.0;
        slipTotal = 0.0;
        totalOfOtherPayments = 0.0;

        String jpql;
        Map params = new HashMap();
        List<BillTypeAtomic> billTypesToFilter = new ArrayList<>();
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_OUT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT_REVERSE));

        jpql = "select new com.divudi.core.light.common.BillSummaryRow("
                + "p.bill.billTypeAtomic, "
                + "sum(p.paidValue), "
                + "count(p.bill), "
                + "p.paymentMethod ) "
                + " from Payment p "
                + " where p.bill.retired=:ret"
                + " and p.createdAt between :fromDate and :toDate "
                + " and p.bill.billTypeAtomic in :abts ";

        if (webUser != null) {
            jpql += " and p.bill.creater=:wu";
            params.put("wu", webUser);
        }

//        if (institution == null) {
//            jpql += " and p.bill.institution=:ins";
//            params.put("ins", sessionController.getInstitution());
//        } else {
//            jpql += " and p.bill.institution=:ins";
//            params.put("ins", institution);
//        }
//
//        if (department == null) {
////            jpql += " and p.bill.department=:dept";
////            params.put("dept", sessionController.getLoggedUser().getDepartment());
//        } else {
//            jpql += " and p.bill.department=:dept";
//            params.put("dept", department);
//        }
        jpql += " group by p.paymentMethod, p.bill.billTypeAtomic "
                + " order by p.bill.billTypeAtomic";

        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        params.put("ret", false);
        params.put("abts", billTypesToFilter);
        billSummaryRows = paymentFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);

        for (BillSummaryRow bss : billSummaryRows) {
            if (bss.getPaymentMethod() == PaymentMethod.Cash) {
                cashTotal += bss.getPaidValue();
            } else if (bss.getPaymentMethod() == PaymentMethod.Card) {
                cardTotal += bss.getPaidValue();
            } else if (bss.getPaymentMethod() == PaymentMethod.Cheque) {
                chequeTotal += bss.getPaidValue();
            } else if (bss.getPaymentMethod() == PaymentMethod.Slip) {
                slipTotal += bss.getPaidValue();
            } else {

                totalOfOtherPayments += bss.getPaidValue();
            }
            totalPaying += bss.getPaidValue();
        }
    }

    public void processUserFinancialTransactionalSummaryByPaymentMethod() {
        reportTemplateType = ReportTemplateType.PAYMENT_METHOD_SUMMARY_USING_BILLS;
        if (institution == null) {
            setDepartments(null);
        }
        billSummaryRows = null;
        totalPaying = 0.0;
        cashTotal = 0.0;
        cardTotal = 0.0;
        chequeTotal = 0.0;
        slipTotal = 0.0;
        totalOfOtherPayments = 0.0;

        String jpql;
        Map<String, Object> params = new HashMap<>();

        jpql = "select new com.divudi.core.light.common.BillSummaryRow("
                + "p.paymentMethod, "
                + "sum(p.paidValue), "
                + "count(p.bill)) "
                + "from Payment p "
                + "where p.bill.retired = :ret "
                + "and p.createdAt between :fromDate and :toDate ";

        if (webUser != null) {
            jpql += " and p.bill.creater = :wu";
            params.put("wu", webUser);
        }

        jpql += " group by p.paymentMethod "
                + "order by p.paymentMethod";

        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        params.put("ret", false);

        List<?> result = paymentFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);

        billSummaryRows = new ArrayList<>();
        for (Object obj : result) {
            if (obj instanceof BillSummaryRow) {
                billSummaryRows.add((BillSummaryRow) obj);
            } else {
            }
        }

        for (BillSummaryRow bss : billSummaryRows) {
            if (bss.getPaymentMethod() == PaymentMethod.Cash) {
                cashTotal += bss.getPaidValue();
            } else if (bss.getPaymentMethod() == PaymentMethod.Card) {
                cardTotal += bss.getPaidValue();
            } else if (bss.getPaymentMethod() == PaymentMethod.Cheque) {
                chequeTotal += bss.getPaidValue();
            } else if (bss.getPaymentMethod() == PaymentMethod.Slip) {
                slipTotal += bss.getPaidValue();
            } else {
                totalOfOtherPayments += bss.getPaidValue();
            }
            totalPaying += bss.getPaidValue();
        }
    }

    public void fillInstitutionInDepartment(Institution ins) {
        if (ins == null) {
            setDepartments(null);
        } else {
            setDepartments(getDepartmentController().getInstitutionDepatrments(ins));
        }
    }

    public void processAllFinancialTransactionalSummarybyPaymentMethod() {
        if (institution == null) {
            setDepartments(null);
        }
        billSummaryRows = null;
        totalPaying = 0.0;
        cashTotal = 0.0;
        cardTotal = 0.0;
        chequeTotal = 0.0;
        slipTotal = 0.0;
        totalOfOtherPayments = 0.0;

        String jpql;
        Map params = new HashMap();
        List<BillTypeAtomic> billTypesToFilter = new ArrayList<>();
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_OUT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT_REVERSE));

        jpql = "select new com.divudi.core.light.common.BillSummaryRow("
                + "p.bill.billTypeAtomic, "
                + "sum(p.paidValue), "
                + "count(p.bill), "
                + "p.paymentMethod ) "
                + " from Payment p "
                + " where p.bill.retired=:ret"
                + " and p.createdAt between :fromDate and :toDate "
                + " and p.bill.billTypeAtomic in :abts ";

        if (institution == null) {
            jpql += " and p.bill.institution=:ins";
            params.put("ins", sessionController.getInstitution());
        } else {
            jpql += " and p.bill.institution=:ins";
            params.put("ins", institution);
        }

        if (department == null) {
//            jpql += " and p.bill.department=:dept";
//            params.put("dept", sessionController.getLoggedUser().getDepartment());
        } else {
            jpql += " and p.bill.department=:dept";
            params.put("dept", department);
        }

        jpql += " group by p.paymentMethod, p.bill.billTypeAtomic "
                + " order by p.bill.billTypeAtomic";

        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        params.put("ret", false);
        params.put("abts", billTypesToFilter);
        billSummaryRows = paymentFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);

        for (BillSummaryRow bss : billSummaryRows) {
            if (bss.getPaymentMethod() == PaymentMethod.Cash) {
                cashTotal += bss.getPaidValue();
            } else if (bss.getPaymentMethod() == PaymentMethod.Card) {
                cardTotal += bss.getPaidValue();
            } else if (bss.getPaymentMethod() == PaymentMethod.Cheque) {
                chequeTotal += bss.getPaidValue();
            } else if (bss.getPaymentMethod() == PaymentMethod.Slip) {
                slipTotal += bss.getPaidValue();
            } else {

                totalOfOtherPayments += bss.getPaidValue();
            }
            totalPaying += bss.getPaidValue();
        }
    }

    public void processAllFinancialTransactionalSummarybyUsers() {
        if (institution == null) {
            setDepartments(null);
        }
        billSummaryRows = null;
        grossTotal = 0.0;
        discount = 0.0;
        netTotal = 0.0;
        totalBillCount = 0.0;
        String jpql;
        Map params = new HashMap();
        List<BillTypeAtomic> billTypesToFilter = new ArrayList<>();
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_OUT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT_REVERSE));

        jpql = "select new com.divudi.core.light.common.BillSummaryRow("
                + "sum(b.total), "
                + "sum(b.discount), "
                + "sum(b.netTotal), "
                + "count(b), "
                + "b.creater.webUserPerson ) "
                + " from Bill b "
                + " where b.retired=:ret"
                + " and b.createdAt between :fromDate and :toDate "
                + " and b.billTypeAtomic in :abts ";

        if (institution != null) {
            jpql += " and b.institution=:ins";
            params.put("ins", getInstitution());

            if (department != null) {
                jpql += " and b.department=:dept";
                params.put("dept", getDepartment());
            }
        }

        jpql += " group by b.creater "
                + " order by  b.creater";

        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        params.put("ret", false);
        params.put("abts", billTypesToFilter);
        billSummaryRows = getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);

        for (BillSummaryRow bss : billSummaryRows) {
            grossTotal += bss.getGrossTotal();
            discount += bss.getDiscount();
            netTotal += bss.getNetTotal();
            totalBillCount += bss.getBillCount();
        }
    }

    public void processAllFinancialTransactionalSummarybyUserPayment() {
        billSummaryRows = null;
        grossTotal = 0.0;
        discount = 0.0;
        netTotal = 0.0;
        totalBillCount = 0.0;
        String jpql;
        Map params = new HashMap();
        List<BillTypeAtomic> billTypesToFilter = new ArrayList<>();
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_OUT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT_REVERSE));

        jpql = "select new com.divudi.core.light.common.BillSummaryRow("
                + "sum(b.total), "
                + "sum(b.discount), "
                + "sum(b.netTotal), "
                + "count(b), "
                + "b.paymentMethod,"
                + "b.creater.webUserPerson ) "
                + " from Bill b "
                + " where b.retired=:ret"
                + " and b.createdAt between :fromDate and :toDate "
                + " and b.billTypeAtomic in :abts ";

        if (department != null) {
            jpql += " and b.department=:dept";
            params.put("dept", getDepartment());
        }

        jpql += " group by b.paymentMethod, b.creater.webUserPerson"
                + " order by b.creater.webUserPerson";

        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        params.put("ret", false);
        params.put("abts", billTypesToFilter);

        billSummaryRows = getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);

        for (BillSummaryRow bss : billSummaryRows) {
            grossTotal += bss.getGrossTotal();
            discount += bss.getDiscount();
            netTotal += bss.getNetTotal();
            totalBillCount += bss.getBillCount();
        }
    }

    public void processAllFinancialTransactionalBillListBySingleUserByIds() {
        if (startBillId == null && endBillId == null) {
            JsfUtil.addErrorMessage("Enter at leat on bill number");
            return;
        }
        if (webUser == null) {
            webUser = sessionController.getLoggedUser();
        }
        billSummaryRows = null;
        grossTotal = 0.0;
        discount = 0.0;
        netTotal = 0.0;
        totalBillCount = 0.0;
        String jpql;
        Map params = new HashMap();
        List<BillTypeAtomic> billTypesToFilter = new ArrayList<>();
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_OUT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT_REVERSE));

        jpql = "select b "
                + " from Bill b "
                + " where b.retired=:ret "
                + " and b.creater=:wu ";

        if (billTypeAtomic == null) {
            jpql += "  and b.billTypeAtomic in :abts  ";
            params.put("abts", billTypesToFilter);
        } else {
            jpql += "  and b.billTypeAtomic=:abt  ";
            params.put("abt", billTypeAtomic);
        }

        if (startBillId != null) {
            jpql += " and b.id > :sid ";
            params.put("sid", startBillId);
        }
        if (endBillId != null) {
            jpql += " and b.id < :eid ";
            params.put("eid", endBillId);
        }

        if (paymentMethod != null) {
            jpql += " and b.paymentMethod=:pm ";
            params.put("pm", paymentMethod);
        }
        if (paymentMethods != null) {
            jpql += " and b.paymentMethod in :pms ";
            params.put("pms", paymentMethods);
        }
        jpql += " order by b.paymentMethod, b.billTypeAtomic ";

        params.put("wu", webUser);
        params.put("ret", false);

        bills = getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);

        for (Bill bss : bills) {
            grossTotal += bss.getTotal();
            discount += bss.getDiscount();
            netTotal += bss.getNetTotal();
            totalBillCount++;
        }
    }

    public void processAllFinancialTransactionalSummarybySingleUserByIds() {
        if (startBillId == null && endBillId == null) {
            JsfUtil.addErrorMessage("Enter at leat on bill number");
            return;
        }
        if (webUser == null) {
            webUser = sessionController.getLoggedUser();
        }
        billSummaryRows = null;
        grossTotal = 0.0;
        discount = 0.0;
        netTotal = 0.0;
        totalBillCount = 0.0;
        String jpql;
        Map params = new HashMap();
        List<BillTypeAtomic> billTypesToFilter = new ArrayList<>();
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_OUT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT_REVERSE));

        jpql = "select new com.divudi.core.light.common.BillSummaryRow("
                + "b.billTypeAtomic, "
                + "sum(b.total), "
                + "sum(b.discount), "
                + "sum(b.netTotal), "
                + "count(b),"
                + "b.paymentMethod "
                + ") "
                + " from Bill b "
                + " where b.retired=:ret "
                + " and b.creater=:wu "
                + " and b.billTypeAtomic in :abts ";

        if (startBillId != null) {
            jpql += " and b.id > :sid ";
            params.put("sid", startBillId);
        }
        if (endBillId != null) {
            jpql += " and b.id < :eid ";
            params.put("eid", endBillId);
        }

        if (paymentMethod != null) {
            jpql += " and b.paymentMethod=:pm ";
            params.put("pm", paymentMethod);
        }
        if (paymentMethods != null) {
            jpql += " and b.paymentMethod in :pms ";
            params.put("pms", paymentMethods);
        }
        jpql += " group by b.paymentMethod, b.billTypeAtomic "
                + " order by b.creater.webUserPerson";

        params.put("wu", webUser);
        params.put("ret", false);
        params.put("abts", billTypesToFilter);

        billSummaryRows = getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);

        for (BillSummaryRow bss : billSummaryRows) {
            grossTotal += bss.getGrossTotal();
            discount += bss.getDiscount();
            netTotal += bss.getNetTotal();
            totalBillCount += bss.getBillCount();
        }
    }

    public void processAllFinancialTransactionalSummarybySingleUserByIdsAdmin() {
        if (startBillId == null && endBillId == null) {
            JsfUtil.addErrorMessage("Enter at leat on bill number");
            return;
        }
        if (webUser == null) {
            webUser = sessionController.getLoggedUser();
        }
        billSummaryRows = null;
        grossTotal = 0.0;
        discount = 0.0;
        netTotal = 0.0;
        totalBillCount = 0.0;
        String jpql;
        Map params = new HashMap();
        List<BillTypeAtomic> billTypesToFilter = new ArrayList<>();
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_OUT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT_REVERSE));

        jpql = "select new com.divudi.core.light.common.BillSummaryRow("
                + "b.billTypeAtomic, "
                + "sum(b.total), "
                + "sum(b.discount), "
                + "sum(b.netTotal), "
                + "count(b),"
                + "b.paymentMethod "
                + ") "
                + " from Bill b "
                + " where b.retired=:ret "
                + " and b.creater=:wu "
                + " and b.billTypeAtomic in :abts ";

        if (startBillId != null) {
            jpql += " and b.id > :sid ";
            params.put("sid", startBillId);
        }
        if (endBillId != null) {
            jpql += " and b.id < :eid ";
            params.put("eid", endBillId);
        }

        if (paymentMethod != null) {
            jpql += " and b.paymentMethod=:pm ";
            params.put("pm", paymentMethod);
        }
        if (paymentMethods != null) {
            jpql += " and b.paymentMethod in :pms ";
            params.put("pms", paymentMethods);
        }
        jpql += " group by b.paymentMethod, b.billTypeAtomic "
                + " order by b.creater.webUserPerson";

        params.put("wu", webUser);
        params.put("ret", false);
        params.put("abts", billTypesToFilter);

        billSummaryRows = getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);

        for (BillSummaryRow bss : billSummaryRows) {
            grossTotal += bss.getGrossTotal();
            discount += bss.getDiscount();
            netTotal += bss.getNetTotal();
            totalBillCount += bss.getBillCount();
        }
    }

    public void processAllFinancialTransactionalSummarybyDepartment() {
        billSummaryRows = null;
        grossTotal = 0.0;
        discount = 0.0;
        netTotal = 0.0;
        totalBillCount = 0.0;

        String jpql;
        Map params = new HashMap();
        List<BillTypeAtomic> billTypesToFilter = new ArrayList<>();
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_OUT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT_REVERSE));

        jpql = "select new com.divudi.core.light.common.BillSummaryRow("
                + "b.billTypeAtomic, "
                + "sum(b.total), "
                + "sum(b.discount), "
                + "sum(b.netTotal),"
                + "count(b)) "
                + " from Bill b "
                + " where b.retired=:ret"
                + " and b.createdAt between :fromDate and :toDate "
                + " and b.billTypeAtomic in :abts "
                + " and b.department=:dept"
                + " group by b.billTypeAtomic"
                + " order by b.billTypeAtomic ";
//        Bill b = new Bill();
//        b.getTotal();
//        b.getDiscount();
//        b.getNetTotal();
//        b.getBillTypeAtomic();
        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        params.put("ret", false);
        params.put("abts", billTypesToFilter);
        params.put("dept", getDepartment());
        billSummaryRows = getBillFacade().findLightsByJpql(jpql, params, TemporalType.TIMESTAMP);

        for (BillSummaryRow bss : billSummaryRows) {
            grossTotal += bss.getGrossTotal();
            discount += bss.getDiscount();
            netTotal += bss.getNetTotal();
            totalBillCount += bss.getBillCount();
        }
    }

    public void listBills() {
        bills = null;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select b from Bill b where 1=1 ");
        if (toDate != null && fromDate != null) {
            jpql.append(" and b.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }

        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" and b.department.institution = :ins ");
        }

        if (refunded) {
            params.put("ref", refunded);
            jpql.append(" and b.refunded = :ref ");
        } else if (cancelled) {
            params.put("can", cancelled);
            jpql.append(" and b.cancelled = :can ");
        }

        if (department != null) {
            params.put("dept", department);
            jpql.append(" and b.department = :dept ");
        }

        if (site != null) {
            params.put("site", site);
            jpql.append(" and b.department.site = :site ");
        }

        if (webUser != null) {
            jpql.append(" and b.creater=:wu ");
            params.put("wu", webUser);
        }

        if (billClassType != null) {
            jpql.append(" and type(b)=:billClassType ");
            switch (billClassType) {
                case Bill:
                    params.put("billClassType", com.divudi.core.entity.Bill.class);
                    break;
                case BilledBill:
                    params.put("billClassType", com.divudi.core.entity.BilledBill.class);
                    break;
                case CancelledBill:
                    params.put("billClassType", com.divudi.core.entity.CancelledBill.class);
                    break;
                case OtherBill:
                    params.put("billClassType", com.divudi.core.entity.Bill.class);
                    break;
                case PreBill:
                    params.put("billClassType", com.divudi.core.entity.PreBill.class);
                    break;
                case RefundBill:
                    params.put("billClassType", com.divudi.core.entity.RefundBill.class);
                    break;

            }
        }

        if (billType != null) {
            jpql.append(" and b.billType=:billType ");
            params.put("billType", billType);
        }

        if (billTypeAtomic != null) {
            jpql.append(" and b.billTypeAtomic=:billTypeAtomic ");
            params.put("billTypeAtomic", billTypeAtomic);
        }

        // Order by bill ID
        jpql.append(" order by b.id ");

        // Execute the query
        bills = getBillFacade().findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);

        total = 0.0;
        netTotal = 0.0;
        discount = 0.0;
        if (bills != null) {
            for (Bill bill : bills) {
                if (bill != null) {
                    total += bill.getTotal();
                    netTotal += bill.getNetTotal();
                    discount += bill.getDiscount();
                }
            }
        }
    }

    public void listBillsDto() {
        billListReportDtos = null;
        Map<String, Object> params = new HashMap<>();

        // Build JPQL query with constructor expression for direct DTO creation
        StringBuilder jpql = new StringBuilder(
                "SELECT new com.divudi.core.data.dto.BillListReportDTO("
                + "b.id, "
                + "COALESCE(b.deptId, ''), "
                + "COALESCE(b.billClassType, ''), " // billClass is a trasnsient attribute
                + "b.billTypeAtomic, " // billTypeAtomic enum - DTO will convert to string
                + "b.paymentMethod, " // paymentMethod enum - DTO will convert to string
                + "COALESCE(b.patient.person.name, ''), " // b.patient.person.nameWithTitle is a transient
                + "b.createdAt, "
                + "COALESCE(b.creater.name, ''), "
                + "COALESCE(b.retired, false), "
                + "COALESCE(b.cancelled, false), "
                + "COALESCE(b.refunded, false), "
                + "COALESCE(b.total, 0), "
                + "COALESCE(b.discount, 0), "
                + "COALESCE(b.netTotal, 0)) "
                + "FROM Bill b "
                + "WHERE 1=1 "
        );

        // Apply date range filter
        if (toDate != null && fromDate != null) {
            jpql.append(" AND b.createdAt BETWEEN :fromDate AND :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }

        // Apply institution filter
        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" AND b.department.institution = :ins ");
        }

        // Apply refunded filter
        if (refunded) {
            params.put("ref", refunded);
            jpql.append(" AND b.refunded = :ref ");
        } else if (cancelled) {
            params.put("can", cancelled);
            jpql.append(" AND b.cancelled = :can ");
        }

        // Apply department filter
        if (department != null) {
            params.put("dept", department);
            jpql.append(" AND b.department = :dept ");
        }

        // Apply site filter
        if (site != null) {
            params.put("site", site);
            jpql.append(" AND b.department.site = :site ");
        }

        // Apply user filter
        if (webUser != null) {
            jpql.append(" AND b.creater=:wu ");
            params.put("wu", webUser);
        }

        // Apply bill class type filter
        if (billClassType != null) {
            jpql.append(" AND TYPE(b)=:billClassType ");
            switch (billClassType) {
                case Bill:
                    params.put("billClassType", com.divudi.core.entity.Bill.class);
                    break;
                case BilledBill:
                    params.put("billClassType", com.divudi.core.entity.BilledBill.class);
                    break;
                case CancelledBill:
                    params.put("billClassType", com.divudi.core.entity.CancelledBill.class);
                    break;
                case OtherBill:
                    params.put("billClassType", com.divudi.core.entity.Bill.class);
                    break;
                case PreBill:
                    params.put("billClassType", com.divudi.core.entity.PreBill.class);
                    break;
                case RefundBill:
                    params.put("billClassType", com.divudi.core.entity.RefundBill.class);
                    break;
            }
        }

        // Apply bill type filter
        if (billType != null) {
            jpql.append(" AND b.billType=:billType ");
            params.put("billType", billType);
        }

        // Apply bill type atomic filter
        if (billTypeAtomic != null) {
            jpql.append(" AND b.billTypeAtomic=:billTypeAtomic ");
            params.put("billTypeAtomic", billTypeAtomic);
        }

        // Order by bill ID
        jpql.append(" ORDER BY b.id ");

        // Execute the query using findLightsByJpql for DTO queries
        try {
            // Explicit cast required for generic type safety
            billListReportDtos = (List<BillListReportDTO>) (List<?>) getBillFacade().findLightsByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);

            // Calculate totals directly from DTOs
            total = 0.0;
            netTotal = 0.0;
            discount = 0.0;
            if (billListReportDtos != null) {
                for (BillListReportDTO dto : billListReportDtos) {
                    if (dto != null) {
                        total += (dto.getTotal() != null ? dto.getTotal().doubleValue() : 0.0);
                        netTotal += (dto.getNetTotal() != null ? dto.getNetTotal().doubleValue() : 0.0);
                        discount += (dto.getDiscount() != null ? dto.getDiscount().doubleValue() : 0.0);
                    }
                }
            }

            JsfUtil.addSuccessMessage("Report generated successfully with "
                    + (billListReportDtos != null ? billListReportDtos.size() : 0) + " records");
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error generating report: " + e.getMessage());
            billListReportDtos = new ArrayList<>();
        }
    }

    public String navigateToOptimizedBillListReport() {
        return "/analytics/bills_dto.xhtml?faces-redirect=true";
    }

    public String navigateToLegacyBillListReport() {
        return "/analytics/bills.xhtml?faces-redirect=true";
    }

    public boolean isAllBillListReportOptimizedMethodEnabled() {
        return configOptionApplicationController.getBooleanValueByKey("All Bill List Report - Optimized Method", false);
    }

    public boolean isAllBillListReportLegacyMethodEnabled() {
        return configOptionApplicationController.getBooleanValueByKey("All Bill List Report - Legacy Method", true);
    }

    public void listCancellationBills() {
        bills = null;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select b from Bill b where 1=1 ");
        if (toDate != null && fromDate != null) {
            jpql.append(" and b.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }

        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" and b.department.institution = :ins ");
        }

        if (department != null) {
            params.put("dept", department);
            jpql.append(" and b.department = :dept ");
        }

        if (site != null) {
            params.put("site", site);
            jpql.append(" and b.department.site = :site ");
        }

        if (webUser != null) {
            jpql.append(" and b.creater=:wu ");
            params.put("wu", webUser);
        }

        jpql.append(" and type(b)=:billClassType ");
        params.put("billClassType", com.divudi.core.entity.CancelledBill.class);

        if (billType != null) {
            jpql.append(" and b.billType=:billType ");
            params.put("billType", billType);
        }

        if (billTypeAtomic != null) {
            jpql.append(" and b.billTypeAtomic=:billTypeAtomic ");
            params.put("billTypeAtomic", billTypeAtomic);
        }

        // Order by bill ID
        jpql.append(" order by b.id ");

        // Execute the query
        bills = getBillFacade().findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);

        total = 0.0;
        netTotal = 0.0;
        discount = 0.0;
        if (bills != null) {
            for (Bill bill : bills) {
                if (bill != null) {
                    total += bill.getTotal();
                    netTotal += bill.getNetTotal();
                    discount += bill.getDiscount();
                }
            }
        }
    }

    public void listReturnBills() {
        bills = null;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select b from Bill b where 1=1 ");
        if (toDate != null && fromDate != null) {
            jpql.append(" and b.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }

        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" and b.department.institution = :ins ");
        }

        if (department != null) {
            params.put("dept", department);
            jpql.append(" and b.department = :dept ");
        }

        if (site != null) {
            params.put("site", site);
            jpql.append(" and b.department.site = :site ");
        }

        if (webUser != null) {
            jpql.append(" and b.creater=:wu ");
            params.put("wu", webUser);
        }

        jpql.append(" and type(b)=:billClassType ");
        params.put("billClassType", com.divudi.core.entity.RefundBill.class);

        if (billType != null) {
            jpql.append(" and b.billType=:billType ");
            params.put("billType", billType);
        }

        if (billTypeAtomic != null) {
            jpql.append(" and b.billTypeAtomic=:billTypeAtomic ");
            params.put("billTypeAtomic", billTypeAtomic);
        }

        // Order by bill ID
        jpql.append(" order by b.id ");

        // Execute the query
        bills = getBillFacade().findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);

        total = 0.0;
        netTotal = 0.0;
        discount = 0.0;
        if (bills != null) {
            for (Bill bill : bills) {
                if (bill != null) {
                    total += bill.getTotal();
                    netTotal += bill.getNetTotal();
                    discount += bill.getDiscount();
                }
            }
        }
    }

    public void listPharmaceuticalBillItems() {
        pharmaceuticalBillItems = null;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select pbi from PharmaceuticalBillItem pbi "
                + " join pbi.billItem bi join bi.bill b "
                + " where 1=1 "
                + " ");
        if (toDate != null && fromDate != null) {
            jpql.append(" and b.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }

        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" and b.department.institution = :ins ");
        }

        if (department != null) {
            params.put("dept", department);
            jpql.append(" and b.department = :dept ");
        }

        if (site != null) {
            params.put("site", site);
            jpql.append(" and b.department.site = :site ");
        }

        if (webUser != null) {
            jpql.append(" and b.creater=:wu ");
            params.put("wu", webUser);
        }

        if (billClassType != null) {
            jpql.append(" and type(b)=:billClassType ");
            switch (billClassType) {
                case Bill:
                    params.put("billClassType", com.divudi.core.entity.Bill.class);
                    break;
                case BilledBill:
                    params.put("billClassType", com.divudi.core.entity.BilledBill.class);
                    break;
                case CancelledBill:
                    params.put("billClassType", com.divudi.core.entity.CancelledBill.class);
                    break;
                case OtherBill:
                    params.put("billClassType", com.divudi.core.entity.Bill.class);
                    break;
                case PreBill:
                    params.put("billClassType", com.divudi.core.entity.PreBill.class);
                    break;
                case RefundBill:
                    params.put("billClassType", com.divudi.core.entity.RefundBill.class);
                    break;

            }
        }

        if (billType != null) {
            jpql.append(" and b.billType=:billType ");
            params.put("billType", billType);
        }

        if (billTypeAtomic != null) {
            jpql.append(" and b.billTypeAtomic=:billTypeAtomic ");
            params.put("billTypeAtomic", billTypeAtomic);
        }

        // Order by bill ID
        jpql.append(" order by pbi.id ");

        pharmaceuticalBillItems = pharmaceuticalBillItemFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    public void listPatientInvestigations() {
        patientInvestigations = null;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select pi from PatientInvestigation pi "
                + " join pi.billItem bi join bi.bill b "
                + " where 1=1 "
                + " ");
        if (toDate != null && fromDate != null) {
            jpql.append(" and b.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }

        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" and b.department.institution = :ins ");
        }

        if (department != null) {
            params.put("dept", department);
            jpql.append(" and b.department = :dept ");
        }

        if (site != null) {
            params.put("site", site);
            jpql.append(" and b.department.site = :site ");
        }

        if (webUser != null) {
            jpql.append(" and b.creater=:wu ");
            params.put("wu", webUser);
        }

        if (billClassType != null) {
            jpql.append(" and type(b)=:billClassType ");
            switch (billClassType) {
                case Bill:
                    params.put("billClassType", com.divudi.core.entity.Bill.class);
                    break;
                case BilledBill:
                    params.put("billClassType", com.divudi.core.entity.BilledBill.class);
                    break;
                case CancelledBill:
                    params.put("billClassType", com.divudi.core.entity.CancelledBill.class);
                    break;
                case OtherBill:
                    params.put("billClassType", com.divudi.core.entity.Bill.class);
                    break;
                case PreBill:
                    params.put("billClassType", com.divudi.core.entity.PreBill.class);
                    break;
                case RefundBill:
                    params.put("billClassType", com.divudi.core.entity.RefundBill.class);
                    break;
            }
        }

        if (billType != null) {
            jpql.append(" and b.billType=:billType ");
            params.put("billType", billType);
        }

        if (billTypeAtomic != null) {
            jpql.append(" and b.billTypeAtomic=:billTypeAtomic ");
            params.put("billTypeAtomic", billTypeAtomic);
        }

        jpql.append(" order by pi.id ");

        patientInvestigations = patientInvestigationFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    public void listBillsOpdCreditCompanySettle() {
        bills = null;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select b from Bill b where 1=1 ");
        if (toDate != null && fromDate != null) {
            jpql.append(" and b.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }

        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" and b.department.institution = :ins ");
        }

        if (department != null) {
            params.put("dept", department);
            jpql.append(" and b.department = :dept ");
        }

        if (site != null) {
            params.put("site", site);
            jpql.append(" and b.department.site = :site ");
        }

        if (webUser != null) {
            jpql.append(" and b.creater=:wu ");
            params.put("wu", webUser);
        }

        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.OPD_CREDIT_COMPANY_PAYMENT_RECEIVED);
        btas.add(BillTypeAtomic.OPD_CREDIT_COMPANY_PAYMENT_CANCELLATION);
        // Include deprecated pharmacy credit settle types for historical records
        // These are being phased out in favor of unified OPD credit settlement
        btas.add(BillTypeAtomic.PHARMACY_CREDIT_COMPANY_PAYMENT_RECEIVED);
        btas.add(BillTypeAtomic.PHARMACY_CREDIT_COMPANY_PAYMENT_CANCELLATION);

        jpql.append(" and b.billTypeAtomic in :btas ");
        params.put("btas", btas);

        // Order by bill ID
        jpql.append(" order by b.id ");

        // Execute the query
        bills = getBillFacade().findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);

        if (bills != null) {
            for (Bill bill : bills) {
                if (bill != null) {
                    total += bill.getTotal();
                    netTotal += bill.getNetTotal();
                    discount += bill.getDiscount();
                }
            }
        }
    }

    public void listBillTypes() {
        bundle = new ReportTemplateRowBundle();
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder(("select new com.divudi.core.data.ReportTemplateRow(" + "b.billType, b.billClassType, b.billTypeAtomic, count(b), sum(b.total), sum(b.discount), sum(b.netTotal))") + " from Bill b where b.retired=:ret ");
        params.put("ret", false);
        if ((toDate != null) && (fromDate != null)) {
            jpql.append(" and b.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }
        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" and b.department.institution = :ins ");
        }
        if (department != null) {
            params.put("dept", department);
            jpql.append(" and b.department = :dept ");
        }
        if (site != null) {
            params.put("site", site);
            jpql.append(" and b.department.site = :site ");
        }
        if (webUser != null) {
            jpql.append(" and b.creater=:wu ");
            params.put("wu", webUser);
        }
        jpql.append(" group by b.billType, b.billClassType, b.billTypeAtomic ");
        List<ReportTemplateRow> rows = (List<ReportTemplateRow>) (getBillFacade().findLightsByJpql(jpql.toString(), params, TemporalType.TIMESTAMP));
        bundle.setReportTemplateRows(rows);
        bundle.calculateTotalByValues();
    }

    public String navigateToListBillsWithErrors() {
        bills = null;
        return "/dataAdmin/bills_with_errors?faces-redirect=true";
    }

    public void findAllBillsWithErrors() {
        bills = new ArrayList<>();
        findBillsWithErrors();
        findBillsFromAgentHistoriesWithBalanceErrors();
    }

    public void findBillsWithErrors() {
        List<Bill> allBills;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select b from Bill b where 1=1 ");
        if (toDate != null && fromDate != null) {
            jpql.append(" and b.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }

        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" and b.department.institution = :ins ");
        }

        if (department != null) {
            params.put("dept", department);
            jpql.append(" and b.department = :dept ");
        }

        if (site != null) {
            params.put("site", site);
            jpql.append(" and b.department.site = :site ");
        }

        if (webUser != null) {
            jpql.append(" and b.creater=:wu ");
            params.put("wu", webUser);
        }

        if (billClassType != null) {
            jpql.append(" and type(b)=:billClassType ");
            switch (billClassType) {
                case Bill:
                    params.put("billClassType", com.divudi.core.entity.Bill.class);
                    break;
                case BilledBill:
                    params.put("billClassType", com.divudi.core.entity.BilledBill.class);
                    break;
                case CancelledBill:
                    params.put("billClassType", com.divudi.core.entity.CancelledBill.class);
                    break;
                case OtherBill:
                    params.put("billClassType", com.divudi.core.entity.Bill.class);
                    break;
                case PreBill:
                    params.put("billClassType", com.divudi.core.entity.PreBill.class);
                    break;
                case RefundBill:
                    params.put("billClassType", com.divudi.core.entity.RefundBill.class);
                    break;

            }
        }

        if (billType != null) {
            jpql.append(" and b.billType=:billType ");
            params.put("billType", billType);
        }

        if (billTypeAtomic != null) {
            jpql.append(" and b.billTypeAtomic=:billTypeAtomic ");
            params.put("billTypeAtomic", billTypeAtomic);
        }

        // Order by bill ID
        jpql.append(" order by b.id ");

        // Execute the query
        allBills = getBillFacade().findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);

        if (allBills != null) {
            for (Bill tmpBill : allBills) {
                boolean billHasErrors;
                billService.reloadBill(tmpBill);
                billHasErrors = billService.checkBillForErrors(tmpBill);
                if (!billHasErrors) {
                    continue;
                }
                bills.add(tmpBill);
                total += tmpBill.getTotal();
                netTotal += tmpBill.getNetTotal();
                discount += tmpBill.getDiscount();
            }
        }
    }

    public void findBillsFromAgentHistoriesWithBalanceErrors() {
        List<AgentHistory> allHistories;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select ah from AgentHistory ah where ah.retired = false");

        if (fromDate != null && toDate != null) {
            jpql.append(" and ah.createdAt between :fromDate and :toDate ");
            params.put("fromDate", fromDate);
            params.put("toDate", toDate);
        }

        if (institution != null) {
            jpql.append(" and ah.bill.institution = :ins ");
            params.put("ins", institution);
        }

//        if (collectingCentre != null) {
//            jpql.append(" and ah.agency = :cc ");
//            params.put("cc", collectingCentre);
//        }
        jpql.append(" order by ah.createdAt ");

        allHistories = agentHistoryFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);

        if (allHistories != null) {
            for (AgentHistory ah : allHistories) {
                double expectedBalanceAfter = CommonFunctions.roundToTwoDecimalsBigDecimal(
                        ah.getBalanceBeforeTransaction() + ah.getTransactionValue()
                );
                double actualBalanceAfter = ah.getBalanceAfterTransaction();

                double diff = Math.abs(expectedBalanceAfter - actualBalanceAfter);

                if (diff > 1.0) { // Significant error found
                    Bill b = ah.getBill();
                    if (b != null && !bills.contains(b)) { // Avoid duplicates
                        String msg = "Agent history balance mismatch.";
                        b.setTmpComments((b.getTmpComments() == null ? "" : b.getTmpComments()) + msg + " ");
                        bills.add(b);
                    }
                }
            }
        }
    }

    public void listBillItems() {
        billItems = null;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select bi from BillItem bi where 1=1 ");
        if ((toDate != null) && (fromDate != null)) {
            jpql.append(" and bi.bill.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }
        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" and bi.bill.department.institution = :ins ");
        }
        if (department != null) {
            params.put("dept", department);
            jpql.append(" and bi.bill.department = :dept ");
        }
        if (site != null) {
            params.put("site", site);
            jpql.append(" and bi.bill.department.site = :site ");
        }
        if (webUser != null) {
            jpql.append(" and bi.bill.creater=:wu ");
            params.put("wu", webUser);
        }
        jpql.append(" order by bi.id ");
        billItems = getBillItemFacade().findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    public void listBillFees() {
        billFees = null;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select bf from BillFee bf join bf.bill b where 1=1 ");
        if ((toDate != null) && (fromDate != null)) {
            jpql.append(" and b.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }
        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" and b.department.institution = :ins ");
        }
        if (department != null) {
            params.put("dept", department);
            jpql.append(" and b.department = :dept ");
        }
        if (site != null) {
            params.put("site", site);
            jpql.append(" and b.department.site = :site ");
        }
        if (webUser != null) {
            jpql.append(" and b.creater=:wu ");
            params.put("wu", webUser);
        }
        jpql.append(" order by b.id ");
        billFees = getBillFeeFacade().findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    public void listPayments() {
        payments = null;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select p from Payment p where p.retired=:ret");
        params.put("ret", false);
        if ((toDate != null) && (fromDate != null)) {
            jpql.append(" and p.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }
        if (institution != null) {
            params.put("ins", institution);
            jpql.append(" and p.department.institution = :ins ");
        }
        if (department != null) {
            params.put("dept", department);
            jpql.append(" and p.department = :dept ");
        }
        jpql.append(" order by p.id ");
        payments = paymentFacade.findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
    }

    public String fillAllBills(Date fromDate, Date toDate, Institution institution, Department department, PaymentMethod paymentMethod, BillTypeAtomic billtypeAtomic) {
        bills = null;
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder("select b from Bill b where 1=1 ");

        // Handle date filtering
        if (toDate != null && fromDate != null) {
            jpql.append(" and b.createdAt between :fromDate and :toDate ");
            params.put("toDate", toDate);
            params.put("fromDate", fromDate);
        }

        // Include BillTypeAtomic filtering
        List<BillTypeAtomic> billTypesToFilter = new ArrayList<>();
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_IN));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CASH_OUT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT));
        billTypesToFilter.addAll(BillTypeAtomic.findByFinanceType(BillFinanceType.CREDIT_SETTLEMENT_REVERSE));
        if (!billTypesToFilter.isEmpty()) {
            jpql.append(" and b.billTypeAtomic in :abts ");
            params.put("abts", billTypesToFilter);
        }

        // Institution and department filtering
        if (institution != null) {
            jpql.append(" and b.institution = :ins ");
            params.put("ins", institution);
            if (department != null) {
                jpql.append(" and b.department = :dept ");
                params.put("dept", department);
            }
        }

        if (paymentMethod != null) {
            jpql.append(" and b.paymentMethod=:pm ");
            params.put("pm", paymentMethod);
        }

        if (billtypeAtomic != null) {
            jpql.append(" and b.billTypeAtomic=:ba ");
            params.put("ba", billtypeAtomic);
        }

        if (webUser != null) {
            jpql.append(" and b.creater=:wu ");
            params.put("wu", webUser);
        }

        // Order by bill ID
        jpql.append(" order by b.id ");

        bills = getBillFacade().findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
        return "/analytics/all_bills";
    }

    public void fillAllBills() {
        bills = null;
        String jpql;
        Map params = new HashMap();
        jpql = (("select b from " + " Bill b ") + " where b.createdAt between :fromDate and :toDate ") + " order by b.id ";
        params.put("toDate", getToDate());
        params.put("fromDate", getFromDate());
        bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    public void fillOtherInstitutionBills() {
        bills = null;
        if (otherInstitution == null) {
            JsfUtil.addErrorMessage("Select other Institution");
            return;
        }
        String jpql;
        Map m = new HashMap();
        jpql = ("select b from " + " Bill b ") + " where b.createdAt between :fromDate and :toDate ";
        jpql += " and b.institution in :ins ";
        m.put("ins", sessionController.getLoggableInstitutions());
        jpql += " and (b.fromInstitution=:oi or b.toInstitution=:oi or b.bank=:oi or b.referenceInstitution=:oi or b.creditCompany=:oi and b.collectingCentre=:oi or b.paymentSchemeInstitution=:oi or b.referredByInstitution=:oi ) ";
        m.put("oi", otherInstitution);
        jpql += " order by b.id ";
        m.put("toDate", getToDate());
        m.put("fromDate", getFromDate());
        bills = getBillFacade().findByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    public String getInstitutionType(Bill bill) {
        if ((bill == null) || (otherInstitution == null)) {
            return "";
        }
        if ((bill.getFromInstitution() != null) && bill.getFromInstitution().equals(otherInstitution)) {
            return "From Institution";
        } else {
            if ((bill.getToInstitution() != null) && bill.getToInstitution().equals(otherInstitution)) {
                return "To Institution";
            } else {
                if ((bill.getBank() != null) && bill.getBank().equals(otherInstitution)) {
                    return "Bank";
                } else {
                    if ((bill.getReferenceInstitution() != null) && bill.getReferenceInstitution().equals(otherInstitution)) {
                        return "Reference Institution";
                    } else {
                        if ((bill.getCreditCompany() != null) && bill.getCreditCompany().equals(otherInstitution)) {
                            return "Credit Company";
                        } else {
                            if ((bill.getCollectingCentre() != null) && bill.getCollectingCentre().equals(otherInstitution)) {
                                return "Collecting Centre";
                            } else {
                                if ((bill.getPaymentSchemeInstitution() != null) && bill.getPaymentSchemeInstitution().equals(otherInstitution)) {
                                    return "Payment Scheme Institution";
                                } else {
                                    if ((bill.getReferredByInstitution() != null) && bill.getReferredByInstitution().equals(otherInstitution)) {
                                        return "Referred By Institution";
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        return "";
    }

    public String viewOPD(Bill b) {
        if (b.getBillType() == BillType.OpdBill) {
            return "/opd/bill_reprint?faces-redirect=true";
        } else {
            JsfUtil.addErrorMessage("Please Search Again and View Bill");
            bills = new ArrayList<>();
            return "";
        }
    }

    public String viewOPDBillById(Long billId) {
        if (billId == null) {
            return null;
        }
        Bill tb = getBillFacade().find(billId);
        if (tb == null) {
            return null;
        }
        bill = tb;
        return "/opd/bill_reprint?faces-redirect=true";
    }

    public void createTableCashIn() {
        bills = null;
        String sql;
        Map temMap = new HashMap();

        sql = "select b from BilledBill b where b.billType = :billType "
                + " and b.institution=:ins "
                + " and b.createdAt between :fromDate and :toDate "
                + " and b.retired=false"
                + " and b.creater=:w ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPersonName() != null && !getSearchKeyword().getPersonName().trim().equals("")) {
            sql += " and  ((b.fromWebUser.webUserPerson.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPersonName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            sql += " and  ((b.netTotal) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getNetTotal().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";
//
        temMap.put("billType", BillType.CashIn);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ins", getSessionController().getInstitution());
        temMap.put("w", getSessionController().getLoggedUser());

        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
    }

    public void createTableCashOut() {
        bills = null;
        String sql;
        Map temMap = new HashMap();

        sql = "select b from BilledBill b where b.billType = :billType "
                + " and b.institution=:ins "
                + " and b.createdAt between :fromDate and :toDate "
                + " and b.retired=false"
                + " and b.creater=:w ";

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPersonName() != null && !getSearchKeyword().getPersonName().trim().equals("")) {
            sql += " and  ((b.toWebUser.webUserPerson.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPersonName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            sql += " and  ((b.netTotal) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getNetTotal().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";
//
        temMap.put("billType", BillType.CashOut);
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("ins", getSessionController().getInstitution());
        temMap.put("w", getSessionController().getLoggedUser());

        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
    }

    public void createSearchBill() {
        // Check if getSearchKeyword() itself is null to prevent NPE
        if (getSearchKeyword() == null) {
            JsfUtil.addErrorMessage("Search keyword is null");
            return;
        }

        // Check if all necessary fields in getSearchKeyword() are null
        if ((getSearchKeyword().getInsId() == null || getSearchKeyword().getInsId().isEmpty())
                && (getSearchKeyword().getDeptId() == null || getSearchKeyword().getDeptId().isEmpty())
                && (getSearchKeyword().getBhtNo() == null || getSearchKeyword().getBhtNo().trim().isEmpty())
                && getSearchKeyword().getRefBillNo() == null) {
            JsfUtil.addErrorMessage("Enter BHT No or Bill No");
            return;
        }

        bills = null;
        String sql;
        Map<String, Object> m = new HashMap<>();

        sql = "select b from Bill b where b.id is not null";

        // Check and handle InsId
        if (getSearchKeyword().getInsId() != null && !getSearchKeyword().getInsId().isEmpty()) {
            sql += " and (b.insId=:insId or b.deptId=:insId)  ";
            m.put("insId", getSearchKeyword().getInsId());
        }

        // Check and handle DeptId
        if (getSearchKeyword().getDeptId() != null && !getSearchKeyword().getDeptId().isEmpty()) {
            sql += " and (b.insId=:deptId or b.deptId=:deptId)  ";
            m.put("deptId", getSearchKeyword().getDeptId());
        }

        // Check and handle BhtNo
        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().isEmpty()) {
            sql += " and b.patientEncounter.bhtNo=:bht";
            m.put("bht", getSearchKeyword().getBhtNo().trim());
        }

        // Check and handle RefBillNo
        if (getSearchKeyword().getRefBillNo() != null) {
            try {
                long l = Long.parseLong(getSearchKeyword().getRefBillNo());
                sql += " and b.id=:id";
                m.put("id", l);
            } catch (NumberFormatException e) {
                // Handle the case where RefBillNo is not a valid number
                JsfUtil.addErrorMessage("Invalid Bill No");
            }
        }

        sql += " order by b.deptId";

        // Fetch bills using the query
        bills = getBillFacade().findByJpql(sql, m, 5000);
    }

    public void searchByInsId() {
        if (getSearchKeyword() == null) {
            JsfUtil.addErrorMessage("Search keyword is null");
            return;
        }
        if (getSearchKeyword().getInsId() == null) {
            JsfUtil.addErrorMessage("Enter Ins ID");
            return;
        }
        bills = null;
        String jpql;
        Map<String, Object> params = new HashMap<>();
        jpql = "select b from Bill b where b.id is not null";
        jpql += " and b.insId=:insId ";
        params.put("insId", getSearchKeyword().getInsId());
        jpql += " order by b.insId";
        bills = getBillFacade().findByJpql(jpql, params, 500);
    }

    public void searchByDeptId() {
        if (getSearchKeyword() == null) {
            JsfUtil.addErrorMessage("Search keyword is null");
            return;
        }
        if (getSearchKeyword().getDeptId() == null) {
            JsfUtil.addErrorMessage("Enter Ins ID");
            return;
        }
        bills = null;
        String jpql;
        Map<String, Object> params = new HashMap<>();
        jpql = "select b from Bill b where b.id is not null";
        jpql += " and b.deptId=:deptId ";
        params.put("deptId", getSearchKeyword().getDeptId());
        jpql += " order by b.deptId";
        bills = getBillFacade().findByJpql(jpql, params, 500);
    }

    public void searchById() {
        if (getSearchKeyword() == null) {
            JsfUtil.addErrorMessage("Search keyword is null");
            return;
        }
        if (getSearchKeyword().getId() == null) {
            JsfUtil.addErrorMessage("Enter Ins ID");
            return;
        }
        bills = null;
        String jpql;
        Map<String, Object> params = new HashMap<>();
        jpql = "select b from Bill b where b.id is not null";
        jpql += " and b.id=:id ";
        params.put("id", getSearchKeyword().getId());
        jpql += " order by b.id";
        bills = getBillFacade().findByJpql(jpql, params, 500);
    }

    public void searchByBhtNumber() {
        if (getSearchKeyword() == null) {
            JsfUtil.addErrorMessage("Search keyword is null");
            return;
        }
        if (getSearchKeyword().getBhtNo() == null) {
            JsfUtil.addErrorMessage("Enter Ins ID");
            return;
        }
        bills = null;
        String jpql;
        Map<String, Object> params = new HashMap<>();
        jpql = "select b from Bill b where b.id is not null";
        jpql += " and b.patientEncounter.bhtNo=:bhtNo ";
        params.put("bhtNo", getSearchKeyword().getBhtNo());
        jpql += " order by b.id";
        bills = getBillFacade().findByJpql(jpql, params, 500);
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createSearchAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createSearchAll — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createCollectingTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCollectingTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createCollectingTableAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCollectingTableAll — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createCollectingBillItemTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCollectingBillItemTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createCollectingBillItemTableAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCollectingBillItemTableAll — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createCreditTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCreditTable — see lower::lir's module docs");
    }

    private List<Bill> filterBills(List<Bill> bills, String settledBillType) {
        List<Bill> filteredBills = new ArrayList<>();
        String billType;

        for (Bill b : bills) {
            if (b.getBillItems() == null || b.getBillItems().isEmpty()) {
                billType = "";
            } else if (b.getBillItems().get(0).getPatientEncounter() != null) {
                billType = "IP";
            } else {
                if (b.getBillItems().get(0).getReferenceBill() != null
                        && b.getBillItems().get(0).getReferenceBill().getBillTypeAtomic() != null) {
                    billType = checkBillTypeByBill(b.getBillItems().get(0).getReferenceBill().getBillTypeAtomic());
                } else {
                    billType = "";
                }
            }

            // Only add bills that match the status filter
            if (billType.equals(settledBillType)) {
                filteredBills.add(b);
            }
        }

        return filteredBills; // Return the filtered list of bills
    }

    public String checkBillTypeByBill(BillTypeAtomic bta) {
        switch (bta) {
            case OPD_BATCH_BILL_WITH_PAYMENT:
            case OPD_BATCH_BILL_PAYMENT_COLLECTION_AT_CASHIER:
                return "OP";
            case PACKAGE_OPD_BATCH_BILL_WITH_PAYMENT:
            case PACKAGE_OPD_BATCH_BILL_PAYMENT_COLLECTION_AT_CASHIER:
                return "PACKAGE";
            case INWARD_FINAL_BILL_PAYMENT_BY_CREDIT_COMPANY:
                return "IP";
            case PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS:
            case PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS:
                return "PHARMACY";
            default:
                return "";
        }
    }

    // TODO(body: retention_calls_stubbed_member:createCreditTableBillItem)
    public void createCreditTableBillItemAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCreditTableBillItemAll — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createCreditTableBillItem)
    public void createCreditTableBillItemOpd() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCreditTableBillItemOpd — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createCreditTableBillItem)
    public void createCreditTableBillItemBht() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCreditTableBillItemBht — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createCreditTableBillItem(BillType billType, boolean all) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCreditTableBillItem — see lower::lir's module docs");
    }

    public List<Bill> getChannelPaymentBillsOld() {
        if (bills == null) {
            String sql;
            Map temMap = new HashMap();
            if (bills == null) {
                sql = (("SELECT b FROM BilledBill b WHERE b.retired=false and b.id in" + "(Select bt.bill.id From BillItem bt Where bt.referenceBill.billType=:btp") + " or bt.referenceBill.billType=:btp2) and b.billType=:type and b.createdAt ") + "between :fromDate and :toDate order by b.id";
                temMap.put("toDate", getToDate());
                temMap.put("fromDate", getFromDate());
                temMap.put("type", BillType.PaymentBill);
                temMap.put("btp", BillType.ChannelPaid);
                temMap.put("btp2", BillType.ChannelCredit);
                bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 100);
                if (bills == null) {
                    bills = new ArrayList<>();
                }
            }
        }
        return bills;
    }

    public void channelPaymentBills() {
        Date startTime = new Date();

        String sql;
        Map m = new HashMap();

        BillType[] bt = {
            BillType.ChannelOnCall,
            BillType.ChannelCash,
            BillType.ChannelAgent,
            BillType.ChannelStaff,
            BillType.ChannelCredit,};

        List<BillType> bts = Arrays.asList(bt);

        sql = "SELECT bi FROM BillItem bi WHERE bi.retired = false "
                + " and bi.bill.billType=:bt "
                + " and type(bi.bill)=:class "
                + " and bi.paidForBillFee.bill.billType in :bts "
                + " and bi.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((bi.paidForBillFee.bill.patientEncounter.patient.person.name) like :patientName )";
            m.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((bi.paidForBillFee.bill.insId) like :billNo or (bi.paidForBillFee.bill.deptId) like :billNo )";
            m.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getInsId() != null && !getSearchKeyword().getInsId().trim().equals("")) {
            sql += " and  ((bi.bill.insId) like :insId )";
            m.put("insId", "%" + getSearchKeyword().getInsId().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  ((bi.paidForBillFee.staff.speciality.name) like :special )";
            m.put("special", "%" + getSearchKeyword().getSpeciality().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((bi.paidForBillFee.staff.person.name) like :staff )";
            m.put("staff", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((bi.paidForBillFee.feeValue) like :total )";
            m.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        sql += " order by bi.bill.createdAt desc  ";

        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("bt", BillType.PaymentBill);
        m.put("bts", bts);
        m
                .put("class", BilledBill.class
                );

        if (getReportKeyWord().isAdditionalDetails()) {
            billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
        } else {
            billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP, 50);
        }
    }

    public void channelPaymentBillsNew() {
        Date startTime = new Date();

        String sql;
        Map m = new HashMap();

        BillType[] bt = {
            BillType.ChannelOnCall,
            BillType.ChannelCash,
            BillType.ChannelAgent,
            BillType.ChannelStaff,
            BillType.ChannelPaid,
            BillType.ChannelCredit,};

        List<BillType> bts = Arrays.asList(bt);

        sql = "SELECT bi FROM BillItem bi WHERE bi.retired = false "
                + " and bi.bill.billType=:bt "
                + " and type(bi.bill)=:class "
                + " and bi.paidForBillFee.bill.billType in :bts "
                + " and bi.createdAt between :fromDate and :toDate ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((bi.paidForBillFee.bill.patientEncounter.patient.person.name) like :patientName )";
            m.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((bi.paidForBillFee.bill.insId) like :billNo or (bi.paidForBillFee.bill.deptId) like :billNo )";
            m.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getInsId() != null && !getSearchKeyword().getInsId().trim().equals("")) {
            sql += " and  ((bi.bill.insId) like :insId )";
            m.put("insId", "%" + getSearchKeyword().getInsId().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  ((bi.paidForBillFee.staff.speciality.name) like :special )";
            m.put("special", "%" + getSearchKeyword().getSpeciality().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((bi.paidForBillFee.staff.person.name) like :staff )";
            m.put("staff", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((bi.paidForBillFee.feeValue) like :total )";
            m.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        sql += " order by bi.bill.createdAt desc  ";

        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("bt", BillType.ChannelProPayment);
        m.put("bts", bts);
        m
                .put("class", BilledBill.class
                );
        if (getReportKeyWord().isAdditionalDetails()) {
            billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
        } else {
            billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP, 50);
        }
    }

    public void channelAgentPaymentBills() {
        Date startTime = new Date();
        String sql;
        Map m = new HashMap();
        sql = ("SELECT bi FROM BillItem bi WHERE bi.retired = false " + " and bi.bill.billType=:bt") + " and bi.createdAt between :fromDate and :toDate ";
        if (getSearchKeyword().getIns() != null) {
            sql += " and bi.bill.toInstitution=:ins";
            m.put("ins", getSearchKeyword().getIns());
        }
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        m.put("bt", BillType.ChannelAgencyPayment);
        billItems = getBillItemFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void createChannelDueBillFeeOld() {
        String sql;
        Map temMap = new HashMap();
        sql = (("select b from BillFee b where b.retired=false and (b.bill.billType=:btp or b.bill.billType=:btp2) " + " and b.bill.id in(Select bs.bill.id From BillSession bs where bs.retired=false ) ") + "and b.bill.cancelled=false and (b.feeValue - b.paidValue) > 0 and  ") + "b.bill.createdAt between :fromDate and :toDate order by b.staff.id  ";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("btp", BillType.ChannelPaid);
        temMap.put("btp2", BillType.ChannelCredit);
        billFees = getBillFeeFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void createChannelDueBillFee() {
        Date startTime = new Date();

        selectedServiceSession = null;

        BillType[] billTypes = {BillType.ChannelAgent, BillType.ChannelCash, BillType.ChannelOnCall, BillType.ChannelStaff};
        List<BillType> bts = Arrays.asList(billTypes);
        String sql = " SELECT b FROM BillFee b "
                + "  where type(b.bill)=:class "
                + " and b.bill.retired=false "
                + " and b.bill.billTypeAtomic <> :bta"
                + " and b.bill.paidAmount!=0 "
                + " and b.bill.refunded=false "
                + " and b.fee.feeType=:ftp"
                + " and b.bill.cancelled=false "
                + " and (b.feeValue - b.paidValue) > 0 "
                + " and b.bill.billType in :bt ";

        HashMap hm = new HashMap();
        hm.put("bta", BillTypeAtomic.CHANNEL_BOOKING_FOR_PAYMENT_ONLINE_PENDING_PAYMENT);

        if (getFromDate() != null && getToDate() != null) {
            sql += " and b.bill.appointmentAt between :frm and  :to";
            hm.put("frm", getFromDate());
            hm.put("to", getToDate());
        }

        if (getSelectedServiceSession() != null) {
            sql += " and bs.serviceSession=:ss";
            hm.put("ss", getSelectedServiceSession());
        }

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.bill.patient.person.name) like :patientName )";
            hm.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.bill.insId) like :billNo )";
            hm.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.feeValue) like :total )";
            hm.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getSpeciality() != null && !getSearchKeyword().getSpeciality().trim().equals("")) {
            sql += " and  ((b.staff.speciality.name) like :special )";
            hm.put("special", "%" + getSearchKeyword().getSpeciality().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.staff.person.name) like :staff )";
            hm.put("staff", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (configOptionApplicationController.getBooleanValueByKey("Only Show Completed Channel Bookings On Doctor Payments")) {
            sql += " and b.bill.singleBillSession.completed=:com ";
            hm.put("com", true);
        }

        sql += " order by b.speciality.name ";

        //hm.put("ins", sessionController.getInstitution());
        hm.put("bt", bts);
        hm.put("ftp", FeeType.Staff);
        hm.put("class", BilledBill.class);

        if (getReportKeyWord().isAdditionalDetails()) {
            billFees = billFeeFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
        } else {
            billFees = billFeeFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP, 50);
        }
    }

    public void createChannelDueBillFeeByAgent() {
        selectedServiceSession = null;

        //BillType[] billTypes = {BillType.ChannelAgent, BillType.ChannelCash, BillType.ChannelOnCall, BillType.ChannelStaff};
        // List<BillType> bts = Arrays.asList(billTypes);
        String sql = " SELECT b FROM BillFee b "
                + "  where type(b.bill)=:class "
                + " and b.bill.retired=false "
                + " and b.bill.paidAmount!=0 "
                + " and b.bill.refunded=false "
                + " and b.fee.feeType=:ftp"
                + " and b.bill.cancelled=false "
                + " and (b.feeValue - b.paidValue) > 0 "
                + " and b.bill.billType in :bt ";

        HashMap hm = new HashMap();
        if (getFromDate() != null && getToDate() != null) {
            sql += " and b.bill.appointmentAt between :frm and  :to";
            hm.put("frm", getFromDate());
            hm.put("to", getToDate());
        }

        if (getSelectedServiceSession() != null) {
            sql += " and bs.serviceSession=:ss";
            hm.put("ss", getSelectedServiceSession());
        }

//        if (getCurrentStaff() != null) {
//            sql += " and b.staff=:stf ";
//            hm.put("stf", getCurrentStaff());
//        }
        //hm.put("ins", sessionController.getInstitution());
        hm.put("bt", BillType.ChannelAgent);
        hm.put("ftp", FeeType.OtherInstitution);
        hm
                .put("class", BilledBill.class
                );
        billFees = billFeeFacade.findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:createAgentPaymentTable)
    public void createChannelAgencyPaymentTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createChannelAgencyPaymentTable — see lower::lir's module docs");
    }

    public void creatAgentDirectFundPaymentTable() {
        bills = channelService.fetchAgentDirectFundBills(searchKeyword, fromDate, toDate, null);
    }

    // TODO(body: retention_calls_stubbed_member:createAgentPaymentTable)
    public void createChannelAgencyCreditNoteTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createChannelAgencyCreditNoteTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createAgentPaymentTable)
    public void createChannelAgencyDebitNoteTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createChannelAgencyDebitNoteTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createAgentPaymentTable)
    public void createCollectingCenterCreditNoteTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCollectingCenterCreditNoteTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createAgentPaymentTable)
    public void createCollectingCenterDebitNoteTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCollectingCenterDebitNoteTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createAgentPaymentTable)
    public void createCollectingCentrePaymentTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCollectingCentrePaymentTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createPatientDepositTable)
    public void createPatientDepositTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPatientDepositTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createPatientDepositTable)
    public void createPatientDepositReturnTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPatientDepositReturnTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createAgentPaymentTable(BillType billType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createAgentPaymentTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createPatientDepositTable(BillType billType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPatientDepositTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createInwardServiceTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardServiceTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createInwardServiceBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardServiceBills — see lower::lir's module docs");
    }

    public void createInwardServiceTableForLab() {
        String sql;
        Map temMap = new HashMap();
        sql = "select (b.bill) from BillItem b where "
                + " b.bill.billTypeAtomic =:type "
                + " and b.bill.createdAt between :fromDate and :toDate"
                + " and b.bill.retired=false ";

        if (showLoggedDepartmentOnly) {
            Department dept = sessionController.getDepartment();
            if (dept != null) {
                sql += " and b.bill.department=:dept";
                temMap.put("dept", dept);
            }
        }

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and ((b.bill.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and ((b.bill.patientEncounter.patient.person.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and ((b.bill.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and ((b.bill.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and ((b.item.name) like :item )";
            temMap.put("item", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        sql += " order by b.bill.id desc ";
        temMap.put("type", BillTypeAtomic.INWARD_SERVICE_BILL);
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);

        List<Bill> billList = new ArrayList<>();

        billList = getBillFacade().findByJpqlWithoutCache(sql, temMap, TemporalType.TIMESTAMP);

        Set<Bill> uniqueBills = new HashSet<>(billList);

        bills = new ArrayList<>(uniqueBills);
    }

    public void findInwardServiceBills() {
        if (getSearchKeyword().getItemName() == null || getSearchKeyword().getItemName().trim().equals("")) {
            findInwardServiceBill();
        } else {
            createInwardServiceTableForLab();
        }
    }

    public void findInwardServiceBill() {
        bills = new ArrayList<>();

        String sql;
        Map temMap = new HashMap();
        sql = "select b from Bill b where "
                + " b.billTypeAtomic = :type "
                + " and b.createdAt between :fromDate and :toDate"
                + " and b.retired=false ";

        if (showLoggedDepartmentOnly) {
            Department dept = sessionController.getDepartment();
            if (dept != null) {
                sql += " and b.department=:dept";
                temMap.put("dept", dept);
            }
        }

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and ((b.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and ((b.patientEncounter.patient.person.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and ((b.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        sql += " order by b.id desc ";

        temMap.put("type", BillTypeAtomic.INWARD_SERVICE_BILL);
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);

        bills = getBillFacade().findByJpqlWithoutCache(sql, temMap, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createInwardServiceTableDischarged() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardServiceTableDischarged — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createInwardFinalBillsCheck() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardFinalBillsCheck — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createInwardFinalBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardFinalBills — see lower::lir's module docs");
    }

    public void createInwardProvisionalBills() {
        Date startTime = new Date();

        String sql;
        Map temMap = new HashMap();
        sql = "select b from BilledBill b where"
                + " b.billType = :billType and "
                + " b.createdAt between :fromDate and :toDate "
                + "and b.retired=false ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNumber() != null && !getSearchKeyword().getNumber().trim().equals("")) {
            sql += " and  (((b.patientEncounter.patient.code) =:number ) or ((b.patientEncounter.patient.phn) =:number )) ";
            temMap.put("number", getSearchKeyword().getNumber().trim().toUpperCase());
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and  ((b.patientEncounter.patient.person.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            try {
                double netTotal = Double.parseDouble(getSearchKeyword().getNetTotal().trim());
                sql += " and  ((b.netTotal) = :netTotal )";
                temMap.put("netTotal", netTotal);
            } catch (NumberFormatException e) {
                JsfUtil.addErrorMessage("Invalid number format for Net Total");
            }
        }

        sql += " order by b.deptId desc  ";

        temMap.put("billType", BillType.InwardProvisionalBill);
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);

//        if (getReportKeyWord().isBool1()) {
        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
//        } else {
//            bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
//        }
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createCancelledInwardFinalBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCancelledInwardFinalBills — see lower::lir's module docs");
    }

    public void createInwardPaymentBills() {
        bills = fetchInwardPaymentBillsByAtomicType(BillTypeAtomic.INWARD_PAYMENT);
    }

    public void createInwardDepositBills() {
        bills = fetchInwardPaymentBillsByAtomicType(BillTypeAtomic.INWARD_DEPOSIT);
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    private List<Bill> fetchInwardPaymentBillsByAtomicType(BillTypeAtomic billTypeAtomic) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchInwardPaymentBillsByAtomicType — see lower::lir's module docs");
    }

    public boolean isInwardBillSearchTruncated() {
        return inwardBillSearchTruncated;
    }

    public int getInwardBillSearchMaxResults() {
        return INWARD_BILL_SEARCH_MAX_RESULTS;
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createInwardRefundBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardRefundBills — see lower::lir's module docs");
    }

    public void searchSurgery() {
        Date startTime = new Date();

        if (searchKeyword.isActiveAdvanceOption() && searchKeyword.getItem() == null && searchKeyword.getItemName().equals("")) {
            JsfUtil.addErrorMessage("You Need To select Surgury to Search All");
            return;
        }

        String sql;
        Map temMap = new HashMap();
        sql = "select b from BilledBill b where "
                + " b.billType = :billType and "
                + " b.createdAt between :fromDate and :toDate "
                + " and b.retired=false  ";

        if (getSearchKeyword().getStaffName() != null && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.staff.person.name) like :staffName )";
            temMap.put("staffName", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and  ((b.patientEncounter.patient.person.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null
                && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.procedure.item.name) like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItem() != null) {
            sql += " and b.procedure.item=:item ";
            temMap.put("item", getSearchKeyword().getItem());
        }

        if (getSearchKeyword().getTotal() != null && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.total) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        sql += " order by b.createdAt desc  ";

        temMap.put("billType", BillType.SurgeryBill);
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);

        if (searchKeyword.isActiveAdvanceOption()) {
            bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        } else {
            bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
        }
    }

    public void createInwardSurgeryBills() {
        Date startTime = new Date();

        if (searchKeyword.isActiveAdvanceOption() && searchKeyword.getItem() == null && searchKeyword.getItemName().equals("")) {
            JsfUtil.addErrorMessage("You Need To select Surgury to Search All");
            return;
        }

        String sql;
        Map temMap = new HashMap();
        sql = "select b from BilledBill b where "
                + " b.billType = :billType and "
                + " b.createdAt between :fromDate and :toDate "
                + " and b.retired=false  ";

        if (getSearchKeyword().getStaffName() != null
                && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.staff.person.name) like :staffName )";
            temMap.put("staffName", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientName() != null
                && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null
                && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and  ((b.patientEncounter.patient.person.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null
                && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null
                && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null
                && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.procedure.item.name) like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItem() != null) {
            sql += " and b.procedure.item=:item ";
            temMap.put("item", getSearchKeyword().getItem());
        }

        if (getSearchKeyword().getTotal() != null
                && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.total) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        sql += " order by b.deptId desc  ";

        temMap.put("billType", BillType.SurgeryBill);
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);

        if (searchKeyword.isActiveAdvanceOption()) {
            bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
        } else {
            bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
        }
    }

    public void createInwardSurgeryBillsReport() {
        String sql;
        Map temMap = new HashMap();
        sql = "select b from BilledBill b where "
                + " b.billType = :billType and "
                + " b.createdAt between :fromDate and :toDate "
                + " and b.retired=false  ";

        if (getSearchKeyword().getStaffName() != null
                && !getSearchKeyword().getStaffName().trim().equals("")) {
            sql += " and  ((b.staff.person.name) like :staffName )";
            temMap.put("staffName", "%" + getSearchKeyword().getStaffName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientName() != null
                && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null
                && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and  ((b.patientEncounter.patient.person.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null
                && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null
                && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  ((b.insId) like :billNo )";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getItemName() != null
                && !getSearchKeyword().getItemName().trim().equals("")) {
            sql += " and  ((b.procedure.item.name) like :itm )";
            temMap.put("itm", "%" + getSearchKeyword().getItemName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getTotal() != null
                && !getSearchKeyword().getTotal().trim().equals("")) {
            sql += " and  ((b.total) like :total )";
            temMap.put("total", "%" + getSearchKeyword().getTotal().trim().toUpperCase() + "%");
        }

        sql += " order by b.deptId desc  ";

        temMap.put("billType", BillType.SurgeryBill);
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);

        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createInwardPaymentBillsDischarged() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInwardPaymentBillsDischarged — see lower::lir's module docs");
    }

    public void createInwardProBills() {
        Date startTime = new Date();

        String sql;
        Map temMap = new HashMap();
        sql = "select b from BilledBill b where "
                + " b.billType = :billType "
                + " and b.createdAt between :fromDate and :toDate"
                + " and b.retired=false";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNumber() != null && !getSearchKeyword().getNumber().trim().equals("")) {
            sql += " and  (((b.patientEncounter.patient.code) =:number ) or ((b.patientEncounter.patient.phn) =:number )) ";
            temMap.put("number", getSearchKeyword().getNumber().trim().toUpperCase());
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and  ((b.patientEncounter.patient.person.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  (((b.deptId) like :billNo )or((b.insId) like :billNo ))";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            try {
                Double netTotalValue = Double.parseDouble(getSearchKeyword().getNetTotal().trim().replace(",", ""));
                if (netTotalValue.isNaN() || netTotalValue.isInfinite()) {
                    throw new NumberFormatException();
                }
                sql += " and abs(b.netTotal - :netTotal) < 0.01 ";
                temMap.put("netTotal", netTotalValue);
            } catch (NumberFormatException e) {
                JsfUtil.addErrorMessage("Invalid Net Total value. Please enter a valid number.");
                bills = new ArrayList<>(); // don't show results that ignore the filter the user typed
                return;
            }
        }

        sql += " order by b.insId desc";

        temMap.put("billType", BillType.InwardProfessional);
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);

        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void createInwardProBillsDischarged() {
        String sql;
        Map temMap = new HashMap();
//        sql = "select b from BilledBill b where b.createdAt is not null and b.billType = :billType and b.patientEncounter.discharged=true and "
//                + " b.id in(Select bf.bill.id From BillFee bf where bf.retired=false and bf.createdAt between :fromDate and :toDate and bf.billItem is null)"
//                + " and b.createdAt between :fromDate and :toDate and b.retired=false";

        sql = "select b from BilledBill b where b.createdAt is not null "
                + " and b.patientEncounter.discharged=true and"
                + " b.billType = :billType and b.createdAt between :fromDate and :toDate "
                + "and b.retired=false  ";

        if (getSearchKeyword().getPatientName() != null && !getSearchKeyword().getPatientName().trim().equals("")) {
            sql += " and  ((b.patientEncounter.patient.person.name) like :patientName )";
            temMap.put("patientName", "%" + getSearchKeyword().getPatientName().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getPatientPhone() != null && !getSearchKeyword().getPatientPhone().trim().equals("")) {
            sql += " and  ((b.patientEncounter.patient.person.phone) like :patientPhone )";
            temMap.put("patientPhone", "%" + getSearchKeyword().getPatientPhone().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBhtNo() != null && !getSearchKeyword().getBhtNo().trim().equals("")) {
            sql += " and  ((b.patientEncounter.bhtNo) like :bht )";
            temMap.put("bht", "%" + getSearchKeyword().getBhtNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getBillNo() != null && !getSearchKeyword().getBillNo().trim().equals("")) {
            sql += " and  (((b.deptId) like :billNo )or((b.insId) like :billNo ))";
            temMap.put("billNo", "%" + getSearchKeyword().getBillNo().trim().toUpperCase() + "%");
        }

        if (getSearchKeyword().getNetTotal() != null && !getSearchKeyword().getNetTotal().trim().equals("")) {
            try {
                Double netTotalValue = Double.parseDouble(getSearchKeyword().getNetTotal().trim().replace(",", ""));
                if (netTotalValue.isNaN() || netTotalValue.isInfinite()) {
                    throw new NumberFormatException();
                }
                sql += " and abs(b.netTotal - :netTotal) < 0.01 ";
                temMap.put("netTotal", netTotalValue);
            } catch (NumberFormatException e) {
                JsfUtil.addErrorMessage("Invalid Net Total value. Please enter a valid number.");
                bills = new ArrayList<>(); // don't show results that ignore the filter the user typed
                return;
            }
        }

        sql += "order by b.deptId desc";

        temMap.put("billType", BillType.InwardBill);
        temMap.put("toDate", toDate);
        temMap.put("fromDate", fromDate);

        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP, 50);
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void createPettyTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPettyTable — see lower::lir's module docs");
    }

    public void createPettyApproveTable() {
        List<BillType> billTypes = new ArrayList<>();
        billTypes.add(BillType.PettyCashCancelApprove);
        bills = null;
        String sql;
        Map temMap = new HashMap();
        sql = "select b from Bill b where b.billType IN :billTypes and b.createdAt between :fromDate and :toDate and b.retired=false";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTypes", billTypes);
        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void createPettyCashToApproveTable() {
        List<BillTypeAtomic> billTypes = new ArrayList<>();
        billTypes.add(BillTypeAtomic.PETTY_CASH_ISSUE);
        bills = null;
        String sql;
        Map temMap = new HashMap();
        sql = "select b from Bill b where b.billTypeAtomic IN :billTypes and b.createdAt between :fromDate and :toDate and b.retired=false order by b.id desc";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTypes", billTypes);
        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void createCreditCompanyPaymentToApproveTable() {
        List<BillTypeAtomic> billTypes = new ArrayList<>();
        billTypes.add(BillTypeAtomic.OPD_CREDIT_COMPANY_PAYMENT_RECEIVED);
        bills = null;
        String sql;
        Map temMap = new HashMap();
        sql = "select b from Bill b where b.billTypeAtomic IN :billTypes and b.createdAt between :fromDate and :toDate and b.retired=false order by b.id desc";
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("billTypes", billTypes);
        bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:fetchBillTable)
    public void createIncomeBillTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createIncomeBillTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchBillTable)
    public void createExpensesBillTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createExpensesBillTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:exactAmountFilter)
    public void fetchBillTable(BillType billType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchBillTable — see lower::lir's module docs");
    }

    public void createAllBillContacts() {
        String sql;
        Map temMap = new HashMap();
        telephoneNumbers = new ArrayList<>();

        if (getReportKeyWord().getString1().equals("0")) {
            sql = "select b.patient.person.phone from Bill b where ";
        } else {
            sql = "select b from Bill b where ";
        }

        sql += " b.retired = false "
                + " and b.cancelled=false "
                + " and b.refunded=false "
                + " and (b.patient.person.phone is not null "
                + " or b.patient.person.phone!=:em) "
                + " and b.createdAt between :fd and :td  ";

        if (getReportKeyWord().getString().equals("0")) {
        }
        if (getReportKeyWord().getString().equals("1")) {
            BillType[] billTypes = {BillType.ChannelCash, BillType.ChannelPaid};
            sql += " and b.billType in :bts ";
            temMap.put("bts", Arrays.asList(billTypes));
        }
        if (getReportKeyWord().getString().equals("2")) {
            BillType[] billTypes = {BillType.OpdBill};
            sql += " and b.billType in :bts ";
            temMap.put("bts", Arrays.asList(billTypes));
        }
        if (getReportKeyWord().getString().equals("3")) {
            BillType[] billTypes = {BillType.PharmacySale};
            sql += " and b.billType in :bts ";
            temMap.put("bts", Arrays.asList(billTypes));
        }
        if (getReportKeyWord().getArea() != null) {
            sql += " and b.patient.person.area=:a ";
            temMap.put("a", getReportKeyWord().getArea());
        }

        if (getReportKeyWord().getString1().equals("0")) {
            sql += " group by b.patient.person.phone ";
        }
        sql += " order by b.patient.person.phone ";

        temMap.put("em", "");
        temMap.put("fd", fromDate);
        temMap.put("td", toDate);

        if (getReportKeyWord().getString1().equals("0")) {
            List<Object> objs = getBillFacade().findObjectByJpql(sql, temMap, TemporalType.TIMESTAMP);

            for (Object o : objs) {
                String s = (String) o;
                if (s != null && !"".equals(s)) {
                    String ss = s.substring(0, 3);
                    if (ss.equals("077") || ss.equals("076")
                            || ss.equals("071") || ss.equals("072")
                            || ss.equals("075") || ss.equals("078")) {
                        telephoneNumbers.add(s);
                    }

                }
            }
        } else {
            bills = getBillFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
            for (Bill b : bills) {
                if (b.getPatient().getPerson().getPhone() != null && !"".equals(b.getPatient().getPerson().getPhone())) {
                    String ss = b.getPatient().getPerson().getPhone().substring(0, 3);
                    if (getReportKeyWord().getString1().equals("1")) {
                        if (b.getPatient().getAgeYears() <= getReportKeyWord().getFrom()) {
                            if (ss.equals("077") || ss.equals("076")
                                    || ss.equals("071") || ss.equals("072")
                                    || ss.equals("075") || ss.equals("078")) {
                                telephoneNumbers.add(b.getPatient().getPerson().getPhone());
                            }
                        }
                    }
                    if (getReportKeyWord().getString1().equals("2")) {
                        if (b.getPatient().getAgeYears() >= getReportKeyWord().getTo()) {
                            if (b.getPatient().getAgeYears() <= getReportKeyWord().getFrom()) {
                                if (ss.equals("077") || ss.equals("076")
                                        || ss.equals("071") || ss.equals("072")
                                        || ss.equals("075") || ss.equals("078")) {
                                    telephoneNumbers.add(b.getPatient().getPerson().getPhone());
                                }
                            }
                        }
                    }
                    if (getReportKeyWord().getString1().equals("3")) {
                        if (b.getPatient().getAgeYears() >= getReportKeyWord().getFrom()
                                && b.getPatient().getAgeYears() <= getReportKeyWord().getTo()) {
                            if (b.getPatient().getAgeYears() <= getReportKeyWord().getFrom()) {
                                if (ss.equals("077") || ss.equals("076")
                                        || ss.equals("071") || ss.equals("072")
                                        || ss.equals("075") || ss.equals("078")) {
                                    telephoneNumbers.add(b.getPatient().getPerson().getPhone());
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    public String navigateToCancelPurchaseOrder() {
        grnReturnWorkflowController.setActiveIndex(2);
        makeNull();
        fromDate = CommonFunctions.getStartOfMonth();
        toDate = CommonFunctions.getEndOfDay();
        return "/pharmacy/pharmacy_purhcase_order_list_to_cancel?faces-redirect=true";
    }

    public String navigateToPurchaseOrderFinalize() {
        makeNull();
        return "/pharmacy/pharmacy_purhcase_order_list_to_finalize?faces-redirect=true";
    }

    public String navigateToTransferRequestFinalize() {
        makeNull();
        return "/pharmacy/pharmacy_transfer_request_list_to_finalize?faces-redirect=true";
    }

    public String navigateToTransferRequestApprove() {
        makeNull();
        return "/pharmacy/pharmacy_transfer_request_list_to_approve?faces-redirect=true";
    }

    public String navigateToListPurchaseOrdersToReceive() {
        makeListNull();
        return "/pharmacy/pharmacy_purchase_order_list_for_recieve?faces-redirect=true";
    }

    public String navigateToListPurchaseOrdersToReceiveDto() {
        makeListNull();
        return "/pharmacy/pharmacy_purchase_order_list_for_recieve_dto?faces-redirect=true";
    }

    public String navigateToGrnListToFinalize() {
        makeListNull();
        return "/pharmacy/pharmacy_grn_list_to_finalize?faces-redirect=true";
    }

    public String navigateToGrnListToApprove() {
        makeListNull();
        return "/pharmacy/pharmacy_grn_list_to_approve?faces-redirect=true";
    }

    public String navigateToDirectPurchaseListToFinalize() {
        makeListNull();
        return "/pharmacy/pharmacy_direct_purchase_list_to_finalize?faces-redirect=true";
    }

    public String navigateToDirectPurchaseListToApprove() {
        makeListNull();
        return "/pharmacy/pharmacy_direct_purchase_list_to_approve?faces-redirect=true";
    }

    public String navigateToIssueForRequestListToFinalize() {
        makeListNull();
        // A pending issue draft blocks new issues regardless of age, so default the recovery
        // list to a wide window rather than today-only, or old orphaned drafts stay invisible
        // while the (date-less) block persists (#23608).
        fromDate = CommonFunctions.getStartOfDay(CommonFunctions.addDaysToDate(new Date(), -365L));
        toDate = CommonFunctions.getEndOfDay(new Date());
        return "/pharmacy/pharmacy_issue_for_request_list_to_finalize?faces-redirect=true";
    }

    public String navigateToIssueForRequestListToApprove() {
        makeListNull();
        // See navigateToIssueForRequestListToFinalize — same reason (#23608).
        fromDate = CommonFunctions.getStartOfDay(CommonFunctions.addDaysToDate(new Date(), -365L));
        toDate = CommonFunctions.getEndOfDay(new Date());
        return "/pharmacy/pharmacy_issue_for_request_list_to_approve?faces-redirect=true";
    }

    public String navigateToReceiveListToFinalize() {
        makeListNull();
        return "/pharmacy/pharmacy_receive_list_to_finalize?faces-redirect=true";
    }

    public String navigateToReceiveListToApprove() {
        makeListNull();
        return "/pharmacy/pharmacy_receive_list_to_approve?faces-redirect=true";
    }

    public void createReceiveTableToFinalize() {
        bills = null;
        String jpql = (((((("Select b From Bill b " + " where b.retired=false ") + " and b.cancelled=false ") + " and b.billTypeAtomic = :bTp ") + " and b.department = :dept ") + " and b.checkedBy is null ") + " and b.createdAt between :fromDate and :toDate ") + " order by b.createdAt desc";
        Map<String, Object> params = new HashMap<>();
        params.put("bTp", BillTypeAtomic.PHARMACY_RECEIVE_PRE);
        params.put("dept", sessionController.getDepartment());
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
    }

    public void createReceiveTableToApprove() {
        bills = null;
        String jpql = (((((("Select b From Bill b " + " where b.retired=false ") + " and b.cancelled=false ") + " and b.billTypeAtomic = :bTp ") + " and b.department = :dept ") + " and b.checkedBy is not null ") + " and b.createdAt between :fromDate and :toDate ") + " order by b.createdAt desc";
        Map<String, Object> params = new HashMap<>();
        params.put("bTp", BillTypeAtomic.PHARMACY_RECEIVE_PRE);
        params.put("dept", sessionController.getDepartment());
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
    }

    public void createDisposalIssueTableToFinalize() {
        bills = null;
        String jpql = (((((("Select b From Bill b " + " where b.retired=false ") + " and b.cancelled=false ") + " and b.billTypeAtomic = :bTp ") + " and b.department = :dept ") + " and b.checkedBy is null ") + " and b.createdAt between :fromDate and :toDate ") + " order by b.createdAt desc";
        Map<String, Object> params = new HashMap<>();
        params.put("bTp", BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_PRE);
        params.put("dept", sessionController.getDepartment());
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
    }

    public void createDisposalIssueTableToApprove() {
        bills = null;
        String jpql = (((((("Select b From Bill b " + " where b.retired=false ") + " and b.cancelled=false ") + " and b.billTypeAtomic = :bTp ") + " and b.department = :dept ") + " and b.checkedBy is not null ") + " and b.createdAt between :fromDate and :toDate ") + " order by b.createdAt desc";
        Map<String, Object> params = new HashMap<>();
        params.put("bTp", BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE_PRE);
        params.put("dept", sessionController.getDepartment());
        params.put("fromDate", getFromDate());
        params.put("toDate", getToDate());
        bills = getBillFacade().findByJpql(jpql, params, TemporalType.TIMESTAMP, 50);
    }

    public String navigateToPurchaseOrderApprove() {
        makeListNull();
        return "/pharmacy/pharmacy_purhcase_order_list_to_approve_dto?faces-redirect=true";
    }

    public void createDocPaymentDue() {
        if (getReportKeyWord().getString().equals("0")) {
            fetchDueFeeTable(new BillType[]{BillType.OpdBill, BillType.CollectingCentreBill}, false);
        } else {
            fetchDueFeeTable(new BillType[]{BillType.InwardBill, BillType.InwardProfessional}, true);
        }
    }

    private void fetchDueFeeTable(BillType[] billTypes, boolean isInward) {
        String sql;
        Map m = new HashMap();

        sql = "select b from BillFee b where"
                + " b.retired=false "
                + " and b.bill.billType in :bts "
                + " and b.bill.cancelled=false "
                + " and (b.feeValue - b.paidValue) > 0 "
                + " and (b.collectedByDoctorAtBilling = false or b.collectedByDoctorAtBilling is null) "
                + " and b.bill.createdAt between :fromDate and :toDate ";

        sql += " order by b.staff.person.name ";

        Calendar cal = Calendar.getInstance();
        cal.setTime(new Date());
        cal.set(2013, 00, 01, 00, 00, 00);
        m.put("fromDate", cal.getTime());
        m.put("toDate", getToDate());
        m.put("bts", Arrays.asList(billTypes));

        billFees = getBillFeeFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        List<BillFee> afterPaid = new ArrayList<>();

        sql = "Select bi.paidForBillFee FROM BillItem bi "
                + " where bi.retired=false "
                + " and bi.bill.billType=:bType "
                + " and bi.referenceBill.billType in :refType "
                + " and bi.bill.createdAt > :toDate "
                + " and bi.paidForBillFee.bill.createdAt <= :toDate";

//        sql += " order by b.createdAt desc  ";
        m = new HashMap();
        m.put("toDate", getToDate());
        m.put("bType", BillType.PaymentBill);
        m.put("refType", Arrays.asList(billTypes));
//        temMap.put("refType", BillType.OpdBill);

        afterPaid = getBillFeeFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
        billFees.addAll(afterPaid);
        List<BillFee> removeingBillFees = new ArrayList<>();

        for (BillFee bf : billFees) {
            sql = "SELECT bi FROM BillItem bi where bi.retired=false "
                    + " and bi.bill.cancelled=false "
                    + " and bi.referanceBillItem.id=" + bf.getBillItem().getId();

            BillItem rbi = null;
            if (isInward) {
                m = new HashMap();
                m.put("btp", BillType.InwardBill);
                sql = "SELECT bi FROM BillItem bi where bi.retired=false "
                        + " and bi.bill.cancelled=false "
                        + " and bi.bill.billType=:btp "
                        + " and bi.referanceBillItem.id=" + bf.getBillItem().getId();
            } else {
                m = new HashMap();
//                m.put("class", RefundBill.class);
                sql = "SELECT bi FROM BillItem bi where "
                        + " bi.retired=false"
                        + " and bi.bill.cancelled=false "
                        //                        + " and type(bi.bill)=:class "
                        + " and bi.referanceBillItem.id=" + bf.getBillItem().getId();
            }
            rbi = getBillItemFacade().findFirstByJpql(sql, m);

            if (rbi != null) {
                removeingBillFees.add(bf);
            }
        }
        billFees.removeAll(removeingBillFees);
        total = 0.0;
        for (BillFee bf : billFees) {
            total += bf.getFeeValue();
        }
    }

    public void listnerBillTypeChange() {
        reportKeyWord.setArea(null);
    }

    public String navigateToLabReportSearch() {
        patientInvestigations = new ArrayList<>();
        return "/lab/search_for_reporting_ondemand?faces-redirect=true";
    }

    public String navigateToListSingleUserBills() {
        processAllFinancialTransactionalBillListBySingleUserByIds();
        return "/cashier/shift_end_summary_bill_list?faces-redirect=true";
    }

    public String navigateToListCashBookEntry() {
        cashBookEntries = new ArrayList<>();
        return "/cashier/cash_book_entry?faces-redirect=true";
    }

    public String navigateToListCashBookEntrySiteSummary() {
        cashBookEntries = new ArrayList<>();
        return "/cashier/cash_book_summery_site?faces-redirect=true";
    }

    public String navigateToListCashBookEntryDepartmentSummary() {
        cashBookEntries = new ArrayList<>();
        return "/cashier/cash_book_summery_department?faces-redirect=true";
    }

    public String navigateToListCashBookEntryInstitutionSummary() {
        cashBookEntries = new ArrayList<>();
        return "/cashier/cash_book_summery_institution?faces-redirect=true";
    }

    public String navigateToPatientReportSearch() {
        patientInvestigations = new ArrayList<>();
        return "/lab/patient_reports_search?faces-redirect=true";
    }

    public String navigateToLabAnalytics() {
        patientInvestigations = new ArrayList<>();
        return "/reportLab/lab_summeries_index?faces-redirect=true";
    }

    public void genarateCashBookEntries() {
        cashBookEntries = cashBookEntryController.genarateCashBookEntries(fromDate, toDate, site, institution, department);
    }

    public void generateOpdServicesByBillItem() {
        opdBillItemDtos = generateOpdServicesByBillItemDto();
    }

    public List<OpdBillItemDTO> generateOpdServicesByBillItemDto() {
        Map<String, Object> m = new HashMap<>();
        m.put("br", false);
        m.put("fd", fromDate);
        m.put("td", toDate);

        List<BillTypeAtomic> btas = BillTypeAtomic.findByServiceType(ServiceType.OPD);

        String jpql = "SELECT new com.divudi.core.data.dto.OpdBillItemDTO("
                + "bi.id, "
                + "bill.id, "
                + "bill.deptId, "
                + "bill.billTypeAtomic, "
                + "bill.billClassType, "
                + "bill.createdAt, "
                + "bill.cancelled, "
                + "bill.refunded, "
                + "bill.paymentMethod, "
                + "ps.name, "
                + "toIns.name, "
                + "cc.name, "
                + "pat.name, "
                + "pat.title, "
                + "pat.dob, "
                + "pat.sex, "
                + "pat.phone, "
                + "cat.name, "
                + "itm.name, "
                + "creater.name, "
                + "cb.createdAt, "
                + "cbCreater.name, "
                + "rb.createdAt, "
                + "rbCreater.name, "
                + "bi.grossValue, "
                + "bi.discount, "
                + "bi.netValue, "
                + "doc.name, "
                + "doc.title, "
                + "bref.id"
                + ") "
                + "FROM BillItem bi "
                + "JOIN bi.bill bill "
                + "LEFT JOIN bill.toInstitution toIns "
                + "LEFT JOIN bill.creditCompany cc "
                + "LEFT JOIN bill.patient patient "
                + "LEFT JOIN patient.person pat "
                + "LEFT JOIN bi.item itm "
                + "LEFT JOIN itm.category cat "
                + "LEFT JOIN bill.creater createrUser "
                + "LEFT JOIN createrUser.webUserPerson creater "
                + "LEFT JOIN bill.paymentScheme ps "
                + "LEFT JOIN bill.cancelledBill cb "
                + "LEFT JOIN cb.creater cbCreaterUser "
                + "LEFT JOIN cbCreaterUser.webUserPerson cbCreater "
                + "LEFT JOIN bill.refundedBill rb "
                + "LEFT JOIN rb.creater rbCreaterUser "
                + "LEFT JOIN rbCreaterUser.webUserPerson rbCreater "
                + "LEFT JOIN bill.fromStaff fromStaff "
                + "LEFT JOIN fromStaff.person doc "
                + "LEFT JOIN bill.backwardReferenceBill bref "
                + "WHERE bill.retired = :br "
                + "AND bill.createdAt BETWEEN :fd AND :td ";

        if (!btas.isEmpty()) {
            jpql += "AND bill.billTypeAtomic IN :bts ";
            m.put("bts", btas);
        }
        if (category != null) {
            jpql += "AND cat.id = :catId ";
            m.put("catId", category.getId());
        }
        if (item != null) {
            jpql += "AND itm.id = :itemId ";
            m.put("itemId", item.getId());
        }
        if (department != null) {
            jpql += "AND bill.department = :dep ";
            m.put("dep", department);
        }
        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            m.put("ins", institution);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            m.put("site", site);
        }

        return (List<OpdBillItemDTO>) billItemFacade.findLightsByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    public void createItemizedSalesSummary() {
        bundle = generateItemizedSalesSummary();
    }

    public void createItemizedSalesSummaryDto() {
        opdSaleSummaryDtos = generateItemizedSalesSummaryDto();
    }

    public void createCombinedItemizedServiceSummaryDto() {
        List<BillTypeAtomic> btas = new ArrayList<>(BillTypeAtomic.findByServiceType(ServiceType.OPD));
        btas.add(BillTypeAtomic.INWARD_SERVICE_BILL);
        btas.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.INWARD_SERVICE_BILL_REFUND);
        btas.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.INWARD_SERVICE_BATCH_BILL_REFUND);
        opdSaleSummaryDtos = billService.fetchItemizedServiceInstanceDTOs(fromDate, toDate, institution, site, department, category, item, btas);
    }

    public void createItemizedSalesReport() {
        bundle = generateItemizedSalesReport();
        if (withProfessionalFee) {
            bundle.setName("Itemized Sales Report - With Professional Fee");
            bundle.setBundleType("itemized_sales_report_with_professional_fee");
        } else {
            bundle.setName("Itemized Sales Report - Without Professional Fee");
            bundle.setBundleType("itemized_sales_report_without_professional_fee");
        }
    }

    public void createIncomeBreakdownByCategory() {
        bundle = generateIncomeBreakdownByCategory();
        if (withProfessionalFee) {
            bundle.setName("Income Breakdown By Category - With Professional Fee");
            bundle.setBundleType("income_breakdown_by_category_with_professional_fee");
        } else {
            bundle.setName("Income Breakdown By Category - Without Professional Fee");
            bundle.setBundleType("income_breakdown_by_category_with_out_professional_fee");
        }
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void generateStaffWelfareBillReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateStaffWelfareBillReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void generateDailyReturn() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDailyReturn — see lower::lir's module docs");
    }

    public ReportTemplateRowBundle generatePaymentColumnForCollections(List<BillTypeAtomic> bts, List<PaymentMethod> pms) {
        ReportTemplateRowBundle b = new ReportTemplateRowBundle();
        Map<String, Object> parameters = new HashMap<>();
        String jpql = ((((((((((((((((((((("SELECT new com.divudi.core.data.ReportTemplateRow(" + "bill.department, FUNCTION('date', p.createdAt), p.creater, ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cash THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Card THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.MultiplePaymentMethods THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Credit THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff_Welfare THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Voucher THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.IOU THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Agent THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cheque THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Slip THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.ewallet THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientDeposit THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientPoints THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.OnlineSettlement THEN p.paidValue ELSE 0 END)) ") + "FROM Payment p ") + "JOIN p.bill bill ") + "WHERE p.retired <> :bfr ") + "AND bill.retired <> :br ") + "AND bill.billTypeAtomic in :bts ") + "AND p.paymentMethod in :pms ";
        parameters.put("bfr", true);
        parameters.put("br", true);
        parameters.put("bts", bts);
        parameters.put("pms", pms);
        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }
        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            parameters.put("site", site);
        }
        if (webUser != null) {
            jpql += "AND bill.creater = :wu ";
            parameters.put("wu", webUser);
        }
        if (paymentMethod != null) {
            jpql += "AND p.paymentMethod = :pm ";
            parameters.put("pm", paymentMethod);
        }
        jpql += "AND p.createdAt BETWEEN :fd AND :td ";
        parameters.put("fd", fromDate);
        parameters.put("td", toDate);
        jpql += "GROUP BY bill.department, FUNCTION('date', p.createdAt), p.creater";
        List<ReportTemplateRow> rs = (List<ReportTemplateRow>) (paymentFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP));
        b.setReportTemplateRows(rs);
        b.calculateTotalsWithCredit();
        return b;
    }

    public ReportTemplateRowBundle generateTotalPaymentColumnByDepartment(List<BillTypeAtomic> bts, List<PaymentMethod> pms) {
        ReportTemplateRowBundle b = new ReportTemplateRowBundle();
        Map<String, Object> parameters = new HashMap<>();
        String jpql = (((((("SELECT new com.divudi.core.data.ReportTemplateRow(" + "bill.department, sum(p.paidValue) ) ") + "FROM Payment p ") + "JOIN p.bill bill ") + "WHERE p.retired <> :bfr ") + "AND bill.retired <> :br ") + "AND bill.billTypeAtomic in :bts ") + "AND p.paymentMethod in :pms ";
        parameters.put("bfr", true);
        parameters.put("br", true);
        parameters.put("bts", bts);
        parameters.put("pms", pms);
        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }
        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            parameters.put("site", site);
        }
        if (webUser != null) {
            jpql += "AND bill.creater = :wu ";
            parameters.put("wu", webUser);
        }
        if (paymentMethod != null) {
            jpql += "AND p.paymentMethod = :pm ";
            parameters.put("pm", paymentMethod);
        }
        jpql += "AND p.createdAt BETWEEN :fd AND :td ";
        parameters.put("fd", fromDate);
        parameters.put("td", toDate);
        jpql += "GROUP BY bill.department";
        List<ReportTemplateRow> rs = (List<ReportTemplateRow>) (paymentFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP));
        b.setReportTemplateRows(rs);
        b.calculateTotalsByAddingRowTotals();
        return b;
    }

    private ReportTemplateRowBundle generatePharmacyCollectionWithPaymentBreakdown(List<BillTypeAtomic> billTypes, List<PaymentMethod> paymentMethodsForQuery) {
        ReportTemplateRowBundle pb = new ReportTemplateRowBundle();

        Map<String, Object> parameters = new HashMap<>();

        String jpql = "SELECT new com.divudi.core.data.ReportTemplateRow("
                + "bill.department, MIN(p.createdAt), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cash THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Card THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.MultiplePaymentMethods THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Credit THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff_Welfare THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Voucher THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.IOU THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Agent THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cheque THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Slip THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.ewallet THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientDeposit THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientPoints THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.OnlineSettlement THEN p.paidValue ELSE 0 END)) "
                + "FROM Payment p "
                + "JOIN p.bill bill "
                + "WHERE p.retired <> :bfr "
                + "AND bill.retired <> :br ";

        parameters.put("bfr", true);
        parameters.put("br", true);

        if (billTypes != null && !billTypes.isEmpty()) {
            jpql += "AND bill.billTypeAtomic in :bts ";
            parameters.put("bts", billTypes);
        }

        if (paymentMethodsForQuery != null && !paymentMethodsForQuery.isEmpty()) {
            jpql += "AND p.paymentMethod in :pms ";
            parameters.put("pms", paymentMethodsForQuery);
        }

        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }
        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            parameters.put("site", site);
        }
        if (webUser != null) {
            jpql += "AND p.creater = :wu ";
            parameters.put("wu", webUser);
        }
        if (paymentMethod != null) {
            jpql += "AND p.paymentMethod = :pm ";
            parameters.put("pm", paymentMethod);
        }

        jpql += "AND p.createdAt BETWEEN :fd AND :td ";
        parameters.put("fd", fromDate);
        parameters.put("td", toDate);

        jpql += "GROUP BY bill.department";

        List<ReportTemplateRow> rows = (List<ReportTemplateRow>) paymentFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP);

        pb.setReportTemplateRows(rows);
        pb.calculateTotalsWithCredit();

        ensureCollectionMethodLists();
        double bundleGrand = 0.0;
        double bundleCollection = 0.0;
        if (rows != null) {
            for (ReportTemplateRow row : rows) {
                double grand = computeGrandTotal(row);
                double collection = calculateCollectionTotal(row, allCashierCollectionIncludedMethods);
                double excluded = grand - collection;
                row.setCashierGrandTotal(grand);
                row.setCashierCollectionTotal(collection);
                row.setCashierExcludedTotal(excluded);
                bundleGrand += grand;
                bundleCollection += collection;
            }
        }
        double bundleExcluded = bundleGrand - bundleCollection;

        pb.setCashierGrandTotal(bundleGrand);
        pb.setCashierCollectionTotal(bundleCollection);
        pb.setCashierExcludedTotal(bundleExcluded);
        pb.setCashierCollectionPaymentMethods(new ArrayList<>(allCashierCollectionIncludedMethods));
        pb.setCashierExcludedPaymentMethods(new ArrayList<>(allCashierCollectionExcludedMethods));
        pb.setTotal(bundleGrand);

        pb.setBundleType("pharmacyCollection");
        pb.setName("Pharmacy Collection");
        return pb;
    }

    // TODO(body: retention_calls_stubbed_member:generateCashierSummary)
    public void generateMyCashierSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateMyCashierSummary — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateCashierSummary)
    public String navigateToSelectedCashierSummary(WebUser wu) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToSelectedCashierSummary — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateCashierDetailed)
    public String navigateToSelectedCashierDetails(WebUser wu) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToSelectedCashierDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void generateCashierSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateCashierSummary — see lower::lir's module docs");
    }

    public void listAllDrawers() {
        String jpql;
        Map<String, Object> params = new HashMap<>();
        jpql = "select d from Drawer d " + " where d.retired=:ret";
        params.put("ret", false);
        if (webUser != null) {
            jpql += " and d.drawerUser=:wu";
            params.put("wu", webUser);
        }
        jpql += " order by d.drawerUser.name ";
        drawerList = drawerFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_calls_stubbed_member:generateCashierDetailed)
    public void generateMyCashierDetailed() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateMyCashierDetailed — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void generateCashierDetailed() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateCashierDetailed — see lower::lir's module docs");
    }

    public ReportTemplateRowBundle generatePaymentMethodColumnsByBills(List<BillTypeAtomic> bts) {
        return generatePaymentMethodColumnsByBills(bts, null);
    }

    public ReportTemplateRowBundle generatePaymentMethodColumnsByBills(List<BillTypeAtomic> bts, List<PaymentMethod> billPaymentMethods) {
        Map<String, Object> parameters = new HashMap<>();
        String jpql = "SELECT new com.divudi.core.data.ReportTemplateRow("
                + "bill, "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cash THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Card THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.MultiplePaymentMethods THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Credit THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff_Welfare THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Voucher THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.IOU THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Agent THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cheque THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Slip THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.ewallet THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientDeposit THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientPoints THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.OnlineSettlement THEN p.paidValue ELSE 0 END)) "
                + "FROM Payment p "
                + "JOIN p.bill bill "
                + "WHERE p.retired <> :bfr AND bill.retired <> :br ";

        parameters.put("bfr", true);
        parameters.put("br", true);

        jpql += "AND bill.billTypeAtomic in :bts ";
        parameters.put("bts", bts);

        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }

        if (billPaymentMethods != null) {
            jpql += "AND bill.paymentMethod in :bpms ";
            parameters.put("bpms", billPaymentMethods);
        }

        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            parameters.put("site", site);
        }
        if (webUser != null) {
            jpql += "AND p.creater = :wu ";
            parameters.put("wu", webUser);
        }
        if (paymentMethod != null) {
            jpql += "AND p.paymentMethod = :pm ";
            parameters.put("pm", paymentMethod);
        }

        jpql += "AND p.createdAt BETWEEN :fd AND :td ";
        parameters.put("fd", fromDate);
        parameters.put("td", toDate);

        jpql += "GROUP BY bill";

        List<ReportTemplateRow> rs = (List<ReportTemplateRow>) paymentFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP);

        ReportTemplateRowBundle b = new ReportTemplateRowBundle();
        b.setReportTemplateRows(rs);
        b.createRowValuesFromBill();
        b.calculateTotalsWithCredit();

        // Explicitly calculate and set bundle total from bill netTotals for the Net Total column footer
        // This ensures the total is preserved even if calculateTotalsWithCredit doesn't set it properly
        double bundleNetTotal = 0.0;
        if (rs != null) {
            for (ReportTemplateRow row : rs) {
                if (row.getBill() != null) {
                    bundleNetTotal += row.getBill().getNetTotal();
                }
            }
        }
        b.setTotal(bundleNetTotal);

        return b;
    }

    public ReportTemplateRowBundle generatePaymentMethodColumnsByBillsWithCashierTotals(List<BillTypeAtomic> bts, List<PaymentMethod> billPaymentMethods) {
        Map<String, Object> parameters = new HashMap<>();
        String jpql = "SELECT new com.divudi.core.data.ReportTemplateRow("
                + "bill, "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cash THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Card THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.MultiplePaymentMethods THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Credit THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff_Welfare THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Voucher THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.IOU THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Agent THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cheque THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Slip THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.ewallet THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientDeposit THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientPoints THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.OnlineSettlement THEN p.paidValue ELSE 0 END)) "
                + "FROM Payment p "
                + "JOIN p.bill bill "
                + "WHERE p.retired <> :bfr AND bill.retired <> :br ";

        parameters.put("bfr", true);
        parameters.put("br", true);

        jpql += "AND bill.billTypeAtomic in :bts ";
        parameters.put("bts", bts);

        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }

        if (billPaymentMethods != null) {
            jpql += "AND bill.paymentMethod in :bpms ";
            parameters.put("bpms", billPaymentMethods);
        }

        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            parameters.put("site", site);
        }
        if (webUser != null) {
            jpql += "AND p.creater = :wu ";
            parameters.put("wu", webUser);
        }
        if (paymentMethod != null) {
            jpql += "AND p.paymentMethod = :pm ";
            parameters.put("pm", paymentMethod);
        }

        jpql += "AND p.createdAt BETWEEN :fd AND :td ";
        parameters.put("fd", fromDate);
        parameters.put("td", toDate);

        jpql += "GROUP BY bill";

        List<ReportTemplateRow> rs = (List<ReportTemplateRow>) paymentFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP);

        ReportTemplateRowBundle b = new ReportTemplateRowBundle();
        b.setReportTemplateRows(rs);
        b.createRowValuesFromBill();
        b.calculateTotalsWithCredit();

        // Calculate cashier totals
        ensureCollectionMethodLists();
        double bundleGrand = 0.0;
        double bundleCollection = 0.0;
        if (rs != null) {
            for (ReportTemplateRow row : rs) {
                double grand = computeGrandTotal(row);
                double collection = calculateCollectionTotal(row, allCashierCollectionIncludedMethods);
                double excluded = grand - collection;
                row.setCashierGrandTotal(grand);
                row.setCashierCollectionTotal(collection);
                row.setCashierExcludedTotal(excluded);
                bundleGrand += grand;
                bundleCollection += collection;
            }
        }
        double bundleExcluded = bundleGrand - bundleCollection;

        // Calculate bundle total from row netTotals for the Net Total column footer
        double bundleNetTotal = 0.0;
        if (rs != null) {
            for (ReportTemplateRow row : rs) {
                if (row.getBill() != null) {
                    bundleNetTotal += row.getBill().getNetTotal();
                }
            }
        }

        b.setCashierGrandTotal(bundleGrand);
        b.setCashierCollectionTotal(bundleCollection);
        b.setCashierExcludedTotal(bundleExcluded);
        b.setTotal(bundleNetTotal);
        b.setCashierCollectionPaymentMethods(new ArrayList<>(allCashierCollectionIncludedMethods));
        b.setCashierExcludedPaymentMethods(new ArrayList<>(allCashierCollectionExcludedMethods));

        return b;
    }

    public ReportTemplateRowBundle generatePaymentMethodColumnsByStaffWelfareBills(List<BillTypeAtomic> bts, List<PaymentMethod> billPaymentMethods) {
        Map<String, Object> parameters = new HashMap<>();
        String jpql = "SELECT new com.divudi.core.data.ReportTemplateRow("
                + "bill, "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cash THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Card THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.MultiplePaymentMethods THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Credit THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff_Welfare THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Voucher THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.IOU THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Agent THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cheque THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Slip THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.ewallet THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientDeposit THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientPoints THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.OnlineSettlement THEN p.paidValue ELSE 0 END)) "
                + "FROM Payment p "
                + "JOIN p.bill bill "
                + "WHERE p.retired <> :bfr AND bill.retired <> :br "
                + "AND bill.toStaff IS NOT NULL ";

        parameters.put("bfr", true);
        parameters.put("br", true);

        jpql += "AND bill.billTypeAtomic in :bts ";
        parameters.put("bts", bts);

        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }

        if (billPaymentMethods != null) {
            jpql += "AND bill.paymentMethod in :bpms ";
            parameters.put("bpms", billPaymentMethods);
        }

        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            parameters.put("site", site);
        }
        if (webUser != null) {
            jpql += "AND p.creater = :wu ";
            parameters.put("wu", webUser);
        }
        if (paymentMethod != null) {
            jpql += "AND p.paymentMethod = :pm ";
            parameters.put("pm", paymentMethod);
        }

        if (staff != null) {
            jpql += "AND ((bill.toStaff.person.name) = :staffName ) ";
            parameters.put("staffName", staff.getPerson().getName());
        }

        jpql += "AND p.createdAt BETWEEN :fd AND :td ";
        parameters.put("fd", fromDate);
        parameters.put("td", toDate);

        jpql += "GROUP BY bill";

        List<ReportTemplateRow> rs = (List<ReportTemplateRow>) paymentFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP);

        ReportTemplateRowBundle b = new ReportTemplateRowBundle();
        b.setReportTemplateRows(rs);
        b.createRowValuesFromBill();
        b.calculateTotalsWithCredit();

        // Explicitly calculate and set bundle total from bill netTotals for the Net Total column footer
        // This ensures the total is preserved even if calculateTotalsWithCredit doesn't set it properly
        double bundleNetTotal = 0.0;
        if (rs != null) {
            for (ReportTemplateRow row : rs) {
                if (row.getBill() != null) {
                    bundleNetTotal += row.getBill().getNetTotal();
                }
            }
        }
        b.setTotal(bundleNetTotal);

        return b;
    }

    public ReportTemplateRowBundle generateBillItems(List<BillTypeAtomic> bts, List<PaymentMethod> billPaymentMethods) {
        Map<String, Object> parameters = new HashMap<>();
        String jpql = (("SELECT new com.divudi.core.data.ReportTemplateRow(billItem) " + "FROM BillItem billItem ") + "JOIN billItem.bill bill ") + "WHERE billItem.retired <> :bfr AND bill.retired <> :br ";
        parameters.put("bfr", true);
        parameters.put("br", true);
        jpql += "AND bill.billTypeAtomic in :bts ";
        parameters.put("bts", bts);
        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }
        if (billPaymentMethods != null) {
            jpql += "AND bill.paymentMethod in :bpms ";
            parameters.put("bpms", billPaymentMethods);
        }
        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            parameters.put("site", site);
        }
        if (webUser != null) {
            jpql += "AND bill.creater = :wu ";
            parameters.put("wu", webUser);
        }
        jpql += "AND bill.createdAt BETWEEN :fd AND :td ";
        parameters.put("fd", fromDate);
        parameters.put("td", toDate);
        jpql += "GROUP BY billItem";
        List<ReportTemplateRow> rs = (List<ReportTemplateRow>) (paymentFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP));
        ReportTemplateRowBundle b = new ReportTemplateRowBundle();
        b.setReportTemplateRows(rs);
        b.createRowValuesFromBillItems();
        b.calculateTotalsWithCredit();
        return b;
    }

    public ReportTemplateRowBundle generateStaffWelfareBillItems(List<BillTypeAtomic> bts, List<PaymentMethod> billPaymentMethods) {
        Map<String, Object> parameters = new HashMap<>();
        String jpql = ((("SELECT new com.divudi.core.data.ReportTemplateRow(billItem) " + "FROM BillItem billItem ") + "JOIN billItem.bill bill ") + "WHERE billItem.retired <> :bfr AND bill.retired <> :br ") + "AND bill.toStaff IS NOT NULL ";
        parameters.put("bfr", true);
        parameters.put("br", true);
        jpql += "AND bill.billTypeAtomic in :bts ";
        parameters.put("bts", bts);
        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }
        if (billPaymentMethods != null) {
            jpql += "AND bill.paymentMethod in :bpms ";
            parameters.put("bpms", billPaymentMethods);
        }
        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            parameters.put("site", site);
        }
        if (webUser != null) {
            jpql += "AND bill.creater = :wu ";
            parameters.put("wu", webUser);
        }
        if (staff != null) {
            jpql += "AND ((bill.toStaff.person.name) = :toStaffName ) ";
            parameters.put("toStaffName", staff.getPerson().getName());
        }
        jpql += "AND bill.createdAt BETWEEN :fd AND :td ";
        parameters.put("fd", fromDate);
        parameters.put("td", toDate);
        jpql += "GROUP BY billItem";
        List<ReportTemplateRow> rs = (List<ReportTemplateRow>) (paymentFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP));
        ReportTemplateRowBundle b = new ReportTemplateRowBundle();
        b.setReportTemplateRows(rs);
        b.createRowValuesFromBillItems();
        b.calculateTotalsWithCredit();
        return b;
    }

    private double getSafeTotal(ReportTemplateRowBundle bundle) {
        return bundle != null && bundle.getTotal() != null ? bundle.getTotal() : 0.0;
    }

    // TODO(body: retention_calls_stubbed_member:billItemsToBundleForOpd)
    public ReportTemplateRowBundle generateOpdServiceByBillItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateOpdServiceByBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:billItemsToItamizedSaleSummary)
    public ReportTemplateRowBundle generateItemizedSalesSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateItemizedSalesSummary — see lower::lir's module docs");
    }

    public List<OpdSaleSummaryDTO> generateItemizedSalesSummaryDto() {
        return billService.fetchOpdSaleSummaryDTOs(fromDate, toDate, institution, site, department, category, item);
    }

    // TODO(body: retained_name_unbound)
    public void billItemsToItamizedSaleSummary(ReportTemplateRowBundle rtrb, List<BillItem> billItems) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for billItemsToItamizedSaleSummary — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getPaymentTypeOfPaymentMethods)
    public ReportTemplateRowBundle generateIncomeBreakdownByCategory() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateIncomeBreakdownByCategory — see lower::lir's module docs");
    }

    public ReportTemplateRowBundle generateOpdProfessionalFees(String paymentStatusStr) {
        PaymentStatus paymentStatus = PaymentStatus.ALL;
        if (paymentStatusStr != null) {
            try {
                paymentStatus = PaymentStatus.valueOf(paymentStatusStr.toUpperCase());
            } catch (IllegalArgumentException e) {

            }
        }

        bundle = new ReportTemplateRowBundle();
        String jpql = "select bf "
                + " from BillFee bf "
                + " join bf.billItem bi "
                + " where (bf.collectedByDoctorAtBilling = false or bf.collectedByDoctorAtBilling is null) and bf.retired=:bfr "
                + " and bi.bill.retired=:br "
                + " and bf.fee.feeType=:ft "
                + " and bi.bill.createdAt between :fd and :td ";

        Map<String, Object> m = new HashMap<>();
        m.put("br", false);
        m.put("bfr", false);
        m.put("fd", fromDate);
        m.put("ft", FeeType.Staff);
        m.put("td", toDate);

        // Add payment status condition
        if (paymentStatus == PaymentStatus.DUE) {
            jpql += " and (bf.paidValue IS NULL OR bf.paidValue = 0) "
                    + " and bi.bill.cancelled = :can "
                    + " and bi.refunded = :refu";
            m.put("can", false);
            m.put("refu", false);
        } else if (paymentStatus == PaymentStatus.DONE) {
            jpql += " and bf.paidValue > 0 ";
        }
        // If paymentStatus is ALL, no additional condition is added

        // Add other conditions based on your filters
        List<BillTypeAtomic> btas = visitType.equalsIgnoreCase("OP") ? BillTypeAtomic.findByServiceType(ServiceType.OPD) : BillTypeAtomic.findByServiceType(ServiceType.INWARD);
        bundle.setDescription("Bill Types Listed: " + btas);
        if (!btas.isEmpty()) {
            jpql += " and bi.bill.billTypeAtomic in :bts ";
            m.put("bts", btas);
        }

        if (department != null) {
            jpql += " and bi.bill.department=:dep ";
            m.put("dep", department);
        }
        if (institution != null) {
            jpql += " and bi.bill.department.institution=:ins ";
            m.put("ins", institution);
        }
        if (site != null) {
            jpql += " and bi.bill.department.site=:site ";
            m.put("site", site);
        }
        if (category != null) {
            jpql += " and bi.item.category=:cat ";
            m.put("cat", category);
        }
        if (item != null) {
            jpql += " and bi.item=:item ";
            m.put("item", item);
        }
        if (speciality != null) {
            jpql += " and bf.speciality=:speciality ";
            m.put("speciality", speciality);
        }
        if (staff != null) {
            jpql += " and bf.staff=:staff ";
            m.put("staff", staff);
        }
        if (mrnNo != null && !mrnNo.isEmpty()) {
            jpql += " and UPPER(bi.bill.patient.phn) LIKE :phn ";
            m.put("phn", "%" + mrnNo.toUpperCase() + "%");
        }

        List<BillFee> bifs = billFeeFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);

        if (bifs != null) {
            for (BillFee bf : bifs) {
                ReportTemplateRow r = new ReportTemplateRow(bf);
                bundle.getReportTemplateRows().add(r);
            }
        }
        bundle.setName("Professional Fees");
        bundle.setBundleType("professional_fees");

        bundle.getReportTemplateRows().stream()
                .forEach(rtr -> {
                    rtr.setInstitution(institution);
                    rtr.setDepartment(department);
                    rtr.setSite(site);
                    rtr.setFromDate(fromDate);
                    rtr.setToDate(toDate);
                    rtr.setStaff(staff);
                    rtr.setSpeciality(speciality);
                });

        if (visitType.equalsIgnoreCase("OP")) {
            bundle.calculateTotalsForProfessionalFees();
        } else {
            bundle.calculateTotalsForProfessionalFeesForInward();
        }

        return bundle;
    }

    // TODO(body: retention_calls_stubbed_member:getPaymentTypeOfPaymentMethods)
    public ReportTemplateRowBundle generateItemizedSalesReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateItemizedSalesReport — see lower::lir's module docs");
    }

    public ReportTemplateRowBundle generateBillsByItemCategory() {
        ReportTemplateRowBundle oiBundle = new ReportTemplateRowBundle();
        String jpql = "select bi "
                + " from BillItem bi "
                + " where bi.bill.retired=:br "
                + " and bi.bill.createdAt between :fd and :td ";
        Map m = new HashMap();
        m.put("br", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        List<BillTypeAtomic> btas = BillTypeAtomic.findByServiceType(ServiceType.OPD);
        oiBundle.setDescription("Bill Types Listed: " + btas);
        if (!btas.isEmpty()) {
            jpql += " and bi.bill.billTypeAtomic in :bts ";
            m.put("bts", btas);
        }

        if (department != null) {
            jpql += " and bi.bill.department=:dep ";
            m.put("dep", department);
        }
        if (institution != null) {
            jpql += " and bi.bill.department.institution=:ins ";
            m.put("ins", institution);
        }
        if (site != null) {
            jpql += " and bi.bill.department.site=:site ";
            m.put("site", site);
        }
        if (category != null) {
            jpql += " and bi.item.category=:cat ";
            m.put("cat", category);
        }
        if (item != null) {
            jpql += " and bi.item=:item ";
            m.put("item", item);
        }

        List<BillItem> bis = billItemFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
        billItemsToItamizedSaleReport(oiBundle, bis);

        oiBundle.setName("Itemized Sales Report");
        oiBundle.setBundleType("itemized_sales_report");

        oiBundle.getReportTemplateRows().stream()
                .forEach(rtr -> {
                    rtr.setInstitution(institution);
                    rtr.setDepartment(department);
                    rtr.setSite(site);
                    rtr.setFromDate(fromDate);
                    rtr.setToDate(toDate);
                });

        return oiBundle;
    }

    public void createBillsByItemCategory() {
        bundle = generateBillsByItemCategory();
    }

    public ReportTemplateRowBundle generateOpdServiceCollectionCashier() {
        ReportTemplateRowBundle opdServiceCollection = new ReportTemplateRowBundle();
        String jpql = "select bi "
                + " from BillItem bi "
                + " where bi.bill.retired=:br "
                + " and bi.bill.createdAt between :fd and :td ";
        Map m = new HashMap();
        m.put("br", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        List<BillTypeAtomic> btas = BillTypeAtomic.findByServiceType(ServiceType.OPD);
        opdServiceCollection.setDescription("Bill Types Listed: " + btas);
        if (!btas.isEmpty()) {
            jpql += " and bi.bill.billTypeAtomic in :bts ";
            m.put("bts", btas);
        }

        if (department != null) {
            jpql += " and bi.bill.department=:dep ";
            m.put("dep", department);
        }
        if (institution != null) {
            jpql += " and bi.bill.department.institution=:ins ";
            m.put("ins", institution);
        }
        if (site != null) {
            jpql += " and bi.bill.department.site=:site ";
            m.put("site", site);
        }
        if (webUser != null) {
            jpql += " and bi.bill.creater=:wu ";
            m.put("wu", webUser);
        }

        List<BillItem> bis = billItemFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
        billItemsToBundleForOpdUnderCategory(opdServiceCollection, bis, PaymentType.NON_CREDIT);

        opdServiceCollection.setName("OPD Service Collection");
        opdServiceCollection.setBundleType("opdServiceCollection");

        opdServiceCollection.getReportTemplateRows().stream()
                .forEach(rtr -> {
                    rtr.setInstitution(institution);
                    rtr.setDepartment(department);
                    rtr.setSite(site);
                    rtr.setFromDate(fromDate);
                    rtr.setToDate(toDate);
                });

        return opdServiceCollection;
    }

    public ReportTemplateRowBundle generateOpdServiceCollection(PaymentType paymentType) {
        ReportTemplateRowBundle opdServiceCollection = new ReportTemplateRowBundle();
        String jpql = "select bi "
                + " from BillItem bi "
                + " where bi.bill.retired=:br "
                + " and bi.retired=:bir "
                + " and bi.bill.createdAt between :fd and :td ";
        Map m = new HashMap();
        m.put("br", false);
        m.put("bir", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        List<BillTypeAtomic> btas = BillTypeAtomic.findByServiceType(ServiceType.OPD);
        opdServiceCollection.setDescription("Bill Types Listed: " + btas);
        if (!btas.isEmpty()) {
            jpql += " and bi.bill.billTypeAtomic in :bts ";
            m.put("bts", btas);
        }

        if (department != null) {
            jpql += " and bi.bill.department=:dep ";
            m.put("dep", department);
        }
        if (institution != null) {
            jpql += " and bi.bill.department.institution=:ins ";
            m.put("ins", institution);
        }
        if (site != null) {
            jpql += " and bi.bill.department.site=:site ";
            m.put("site", site);
        }

        List<BillItem> bis = billItemFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
        billItemsToBundleForOpdUnderCategory(opdServiceCollection, bis, paymentType);

        if (paymentType == PaymentType.CREDIT) {
            opdServiceCollection.setName("OPD Service Collection - Credit");
            opdServiceCollection.setBundleType("opdServiceCollectionCredit");
        } else {
            opdServiceCollection.setName("OPD Service Collection");
            opdServiceCollection.setBundleType("opdServiceCollection");
        }

        opdServiceCollection.getReportTemplateRows().stream()
                .forEach(rtr -> {
                    rtr.setInstitution(institution);
                    rtr.setDepartment(department);
                    rtr.setSite(site);
                    rtr.setFromDate(fromDate);
                    rtr.setToDate(toDate);
                });

        return opdServiceCollection;
    }

    public ReportTemplateRowBundle generateCreditOpdServiceCollection() {
        ReportTemplateRowBundle opdServiceCollection = new ReportTemplateRowBundle();
        String jpql = "select bi "
                + " from BillItem bi "
                + " where bi.bill.retired=:br "
                + " and bi.retired=:bir "
                + " and bi.bill.createdAt between :fd and :td ";
        Map m = new HashMap();
        m.put("br", false);
        m.put("bir", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        List<BillTypeAtomic> btas = BillTypeAtomic.findByServiceType(ServiceType.OPD);
        opdServiceCollection.setDescription("Bill Types Listed: " + btas);
        if (!btas.isEmpty()) {
            jpql += " and bi.bill.billTypeAtomic in :bts ";
            m.put("bts", btas);
        }

        if (department != null) {
            jpql += " and bi.bill.department=:dep ";
            m.put("dep", department);
        }
        if (institution != null) {
            jpql += " and bi.bill.department.institution=:ins ";
            m.put("ins", institution);
        }
        if (site != null) {
            jpql += " and bi.bill.department.site=:site ";
            m.put("site", site);
        }

        List<BillItem> bis = billItemFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
        billItemsToBundleForOpdCreditUnderCategory(opdServiceCollection, bis, PaymentType.CREDIT);

        opdServiceCollection.setName("OPD Service Collection - Credit");
        opdServiceCollection.setBundleType("opdServiceCollectionCredit");

        opdServiceCollection.getReportTemplateRows().stream()
                .forEach(rtr -> {
                    rtr.setInstitution(institution);
                    rtr.setDepartment(department);
                    rtr.setSite(site);
                    rtr.setFromDate(fromDate);
                    rtr.setToDate(toDate);
                });

        return opdServiceCollection;
    }

    public ReportTemplateRowBundle generateOpdServiceCollectionWithoutProfessionalFee(PaymentType paymentType) {
        ReportTemplateRowBundle opdServiceCollection = new ReportTemplateRowBundle();
        String jpql = "select bi "
                + " from BillItem bi "
                + " where bi.bill.retired=:br "
                + " and bi.retired=:bir "
                + " and bi.bill.createdAt between :fd and :td ";
        Map m = new HashMap();
        m.put("br", false);
        m.put("bir", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        List<BillTypeAtomic> btas = BillTypeAtomic.findByServiceType(ServiceType.OPD);
        opdServiceCollection.setDescription("Bill Types Listed: " + btas);
        if (!btas.isEmpty()) {
            jpql += " and bi.bill.billTypeAtomic in :bts ";
            m.put("bts", btas);
        }

        if (department != null) {
            jpql += " and bi.bill.department=:dep ";
            m.put("dep", department);
        }
        if (institution != null) {
            jpql += " and bi.bill.department.institution=:ins ";
            m.put("ins", institution);
        }
        if (site != null) {
            jpql += " and bi.bill.department.site=:site ";
            m.put("site", site);
        }

        List<BillItem> bis = billItemFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
        billItemsToBundleForOpdUnderCategoryWithoutProfessionalFee(opdServiceCollection, bis, paymentType);

        if (paymentType == PaymentType.CREDIT) {
            opdServiceCollection.setName("OPD Service Collection - Credit");
            opdServiceCollection.setBundleType("opdServiceCollectionCredit");
        } else {
            opdServiceCollection.setName("OPD Service Collection");
            opdServiceCollection.setBundleType("opdServiceCollection");
        }

        opdServiceCollection.getReportTemplateRows().stream()
                .forEach(rtr -> {
                    rtr.setInstitution(institution);
                    rtr.setDepartment(department);
                    rtr.setSite(site);
                    rtr.setFromDate(fromDate);
                    rtr.setToDate(toDate);
                });

        return opdServiceCollection;
    }

    public ReportTemplateRowBundle generatePatientDepositCollection() {
        ReportTemplateRowBundle depositCollection = new ReportTemplateRowBundle();

        // Query bills for patient deposit receipts
        List<BillTypeAtomic> depositBillTypes = new ArrayList<>();
        depositBillTypes.add(BillTypeAtomic.PATIENT_DEPOSIT);
        depositBillTypes.add(BillTypeAtomic.PATIENT_DEPOSIT_REFUND);
        depositBillTypes.add(BillTypeAtomic.PATIENT_DEPOSIT_CANCELLED);

        String jpql = "select b "
                + " from Bill b "
                + " left join fetch b.patient patient "
                + " left join fetch patient.person "
                + " where b.retired = :br "
                + " and b.createdAt between :fd and :td "
                + " and b.billTypeAtomic in :btas ";

        Map<String, Object> m = new HashMap<>();
        m.put("br", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("btas", depositBillTypes);

        if (department != null) {
            jpql += " and b.department = :dep ";
            m.put("dep", department);
        }
        if (institution != null) {
            jpql += " and b.department.institution = :ins ";
            m.put("ins", institution);
        }
        if (site != null) {
            jpql += " and b.department.site = :site ";
            m.put("site", site);
        }

        System.out.println("DEBUG generatePatientDepositCollection: Querying patient deposit receipts");
        System.out.println("  - Bill Types: " + depositBillTypes);
        List<Bill> bills = billFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
        System.out.println("  - Found bills: " + (bills != null ? bills.size() : 0));

        billToBundleForPatientDeposits(depositCollection, bills);
        depositCollection.setName("Patient Deposit Receipts");
        depositCollection.setBundleType("patientDepositPayments");
        depositCollection.setDescription("Patient Deposit Receipts");

        System.out.println("  - Bundle Total: " + depositCollection.getTotal());

        return depositCollection;
    }

    public ReportTemplateRowBundle generateInwardDepositCollection() {
        ReportTemplateRowBundle depositCollection = new ReportTemplateRowBundle();

        // Query bills for inward deposit receipts
        List<BillTypeAtomic> inwardDepositBillTypes = new ArrayList<>();
        inwardDepositBillTypes.add(BillTypeAtomic.INWARD_DEPOSIT);
        inwardDepositBillTypes.add(BillTypeAtomic.INWARD_APPOINTMENT_BILL);
        inwardDepositBillTypes.add(BillTypeAtomic.INWARD_DEPOSIT_CANCELLATION);
        inwardDepositBillTypes.add(BillTypeAtomic.INWARD_APPOINTMENT_CANCEL_BILL);
        inwardDepositBillTypes.add(BillTypeAtomic.INWARD_APPOINTMENT_BILL_REFUND);
        inwardDepositBillTypes.add(BillTypeAtomic.INWARD_DEPOSIT_REFUND);
        inwardDepositBillTypes.add(BillTypeAtomic.INWARD_DEPOSIT_REFUND_CANCELLATION);

        String jpql = "select b "
                + " from Bill b "
                + " left join fetch b.patient patient "
                + " left join fetch patient.person "
                + " where b.retired = :br "
                + " and b.createdAt between :fd and :td "
                + " and b.billTypeAtomic in :btas ";

        Map<String, Object> m = new HashMap<>();
        m.put("br", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("btas", inwardDepositBillTypes);

        if (department != null) {
            jpql += " and b.department = :dep ";
            m.put("dep", department);
        }
        if (institution != null) {
            jpql += " and b.department.institution = :ins ";
            m.put("ins", institution);
        }
        if (site != null) {
            jpql += " and b.department.site = :site ";
            m.put("site", site);
        }

        List<Bill> bills = billFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);

        billToBundleForPatientDeposits(depositCollection, bills);
        depositCollection.setName("Inward Deposit Collection");
        depositCollection.setBundleType("inwardDepositPayments");
        depositCollection.setDescription("Inward Deposit Receipts, Cancellations, and Refunds");

        return depositCollection;
    }

    public ReportTemplateRowBundle generateInwardPaymentCollection() {
        ReportTemplateRowBundle paymentCollection = new ReportTemplateRowBundle();

        List<BillTypeAtomic> inwardPaymentBillTypes = new ArrayList<>();
        inwardPaymentBillTypes.add(BillTypeAtomic.INWARD_PAYMENT);
        inwardPaymentBillTypes.add(BillTypeAtomic.INWARD_PAYMENT_CANCELLATION);
        inwardPaymentBillTypes.add(BillTypeAtomic.INWARD_PAYMENT_REFUND);
        inwardPaymentBillTypes.add(BillTypeAtomic.INWARD_PAYMENT_REFUND_CANCELLATION);
        inwardPaymentBillTypes.add(BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT);
        inwardPaymentBillTypes.add(BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT_CANCELLATION);
        inwardPaymentBillTypes.add(BillTypeAtomic.POST_FINAL_BILL_INWARD_PAYMENT_REFUND);

        String jpql = "select b "
                + " from Bill b "
                + " left join fetch b.patient patient "
                + " left join fetch patient.person "
                + " where b.retired = :br "
                + " and b.createdAt between :fd and :td "
                + " and b.billTypeAtomic in :btas ";

        Map<String, Object> m = new HashMap<>();
        m.put("br", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("btas", inwardPaymentBillTypes);

        if (department != null) {
            jpql += " and b.department = :dep ";
            m.put("dep", department);
        }
        if (institution != null) {
            jpql += " and b.department.institution = :ins ";
            m.put("ins", institution);
        }
        if (site != null) {
            jpql += " and b.department.site = :site ";
            m.put("site", site);
        }

        List<Bill> bills = billFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);

        billToBundleForPatientDeposits(paymentCollection, bills);
        paymentCollection.setName("Inward Payment Collection");
        paymentCollection.setBundleType("inwardPaymentCollection");
        paymentCollection.setDescription("Inward Payments, Post-Discharge Payments, their Cancellations, and Refunds");

        return paymentCollection;
    }

    public ReportTemplateRowBundle generatePharmacyCollection() {
        ReportTemplateRowBundle pb;
        //TODO: Use a List of Bill Type Atomics instead of calling the findByServiceTypeAndPaymentCategory
        List<BillTypeAtomic> pharmacyBillTypesAtomics = new ArrayList<>();
        pharmacyBillTypesAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE); // Retail Sale
        pharmacyBillTypesAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_WITHOUT_STOCKS); // Retail Sale
        pharmacyBillTypesAtomics.add(BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK); // Retail Sale

        pharmacyBillTypesAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED); // Retail Sale Cancellations
        pharmacyBillTypesAtomics.add(BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK_CANCELLED); // Retail Sale Cancellations

        pharmacyBillTypesAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER); // Accept Payments at cashier

        pharmacyBillTypesAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS); // Return Item Payments
        pharmacyBillTypesAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS); // Return Items and Payments
        pharmacyBillTypesAtomics.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_REFUND); // Retail Sale Refund

        pharmacyBillTypesAtomics.add(BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK_REFUND); // Sale Without Stock Refund

        List<PaymentMethod> nonCreditPaymentMethods = PaymentMethod.getMethodsByType(PaymentType.NON_CREDIT); // All Payment methods except credit payment method should be here . ie credit, staff

        pb = reportTemplateController.generateValueByDepartmentReport(
                pharmacyBillTypesAtomics,
                nonCreditPaymentMethods,
                fromDate,
                toDate,
                institution,
                department,
                site);
        pb.setName("Pharmacy Sale");
        pb.setBundleType("pharmacyCollection");
        double pharmacyCollectionTotal = 0.0;
        for (ReportTemplateRow row : pb.getReportTemplateRows()) {
            System.out.println("row = " + row);
            pharmacyCollectionTotal += row.getTotal();
        }
        pb.setTotal(pharmacyCollectionTotal);
        return pb;
    }

    public ReportTemplateRowBundle generateCcCollection() {
        ReportTemplateRowBundle pb;
        List<BillTypeAtomic> ccCollection = new ArrayList<>();
        ccCollection.add(BillTypeAtomic.CC_PAYMENT_CANCELLATION_BILL);
        ccCollection.add(BillTypeAtomic.CC_PAYMENT_RECEIVED_BILL);
        pb = reportTemplateController.generateBillReport(
                ccCollection,
                fromDate,
                toDate,
                institution,
                department,
                site, false, false);
        pb.setName("Collecting Centre Collection");
        pb.setBundleType("ccCollection");
        double ccCollectionTotal = 0.0;
        for (ReportTemplateRow row : pb.getReportTemplateRows()) {
            ccCollectionTotal += row.getBill().getNetTotal();
        }
        pb.setTotal(ccCollectionTotal);
        return pb;
    }

    public ReportTemplateRowBundle generateAgencyCollection() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> ccCollection = new ArrayList<>();
        ccCollection.add(BillTypeAtomic.AGENCY_PAYMENT_RECEIVED);
        ccCollection.add(BillTypeAtomic.AGENCY_PAYMENT_CANCELLATION);
        ap = reportTemplateController.generateBillReport(ccCollection, fromDate, toDate, institution, department, site, false, false);
        ap.setName("Agency Payment Collection");
        ap.setBundleType("PayentBillReport");
        return ap;
    }

    public ReportTemplateRowBundle generateAgencyCollectionForOpd() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> ccCollection = new ArrayList<>();
        ccCollection.add(BillTypeAtomic.AGENCY_PAYMENT_RECEIVED);
        ccCollection.add(BillTypeAtomic.AGENCY_PAYMENT_CANCELLATION);
        ap = reportTemplateController.generateBillReport(ccCollection, fromDate, toDate, institution, department, site, false, false);
        ap.setName("Agency Payment Collection");
        ap.setBundleType("PayentBillReport");
        return ap;
    }

    public ReportTemplateRowBundle generateCreditCompanyCollectionForOpd() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> ccCollection = new ArrayList<>();
        ccCollection.add(BillTypeAtomic.OPD_CREDIT_COMPANY_PAYMENT_RECEIVED);
        ccCollection.add(BillTypeAtomic.OPD_CREDIT_COMPANY_PAYMENT_CANCELLATION);
        ccCollection.add(BillTypeAtomic.CREDIT_COMPANY_OPD_PATIENT_PAYMENT);
        ccCollection.add(BillTypeAtomic.OPD_CREDIT_COMPANY_CREDIT_NOTE);
        ccCollection.add(BillTypeAtomic.OPD_CREDIT_COMPANY_DEBIT_NOTE);
        ccCollection.add(BillTypeAtomic.PHARMACY_CREDIT_COMPANY_PAYMENT_RECEIVED);
        ccCollection.add(BillTypeAtomic.PHARMACY_CREDIT_COMPANY_PAYMENT_CANCELLATION);
        ccCollection.add(BillTypeAtomic.PHARMACY_CREDIT_COMPANY_CREDIT_NOTE);
        ccCollection.add(BillTypeAtomic.PHARMACY_CREDIT_COMPANY_DEBIT_NOTE);
        ap = reportTemplateController.generateBillReport(ccCollection, fromDate, toDate, institution, department, site, false, false);
        ap.setName("Outpatient Credit Company Payment Collection");
        ap.setBundleType("companyPaymentBillOpd");
        return ap;
    }

    public ReportTemplateRowBundle generateCreditCompanyCollectionForInward() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> ccCollection = new ArrayList<>();
        ccCollection.add(BillTypeAtomic.INPATIENT_CREDIT_COMPANY_PAYMENT_RECEIVED);
        ccCollection.add(BillTypeAtomic.INPATIENT_CREDIT_COMPANY_PAYMENT_CANCELLATION);
        ccCollection.add(BillTypeAtomic.INPATIENT_CREDIT_COMPANY_CREDIT_NOTE);
        ccCollection.add(BillTypeAtomic.INPATIENT_CREDIT_COMPANY_DEBIT_NOTE);
        ap = reportTemplateController.generateBillReport(ccCollection, fromDate, toDate, institution, department, site, false, false);
        ap.setName("Inpatient Credit Company Payment Collection");
        ap.setBundleType("companyPaymentBillInward");
        return ap;
    }

    @Deprecated
    public ReportTemplateRowBundle generateCreditCompanyCollectionForPharmacy() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> ccCollection = new ArrayList<>();
        ccCollection.add(BillTypeAtomic.PHARMACY_CREDIT_COMPANY_PAYMENT_RECEIVED);
        ccCollection.add(BillTypeAtomic.PHARMACY_CREDIT_COMPANY_PAYMENT_CANCELLATION);
        ccCollection.add(BillTypeAtomic.PHARMACY_CREDIT_COMPANY_CREDIT_NOTE);
        ccCollection.add(BillTypeAtomic.PHARMACY_CREDIT_COMPANY_DEBIT_NOTE);
        ap = reportTemplateController.generateBillReport(ccCollection, fromDate, toDate, institution, department, site, false, false);
        ap.setName("Pharmacy Credit Company Payment Collection");
        ap.setBundleType("companyPaymentBillPharmacy");
        return ap;
    }

    public ReportTemplateRowBundle generateCreditCompanyCollectionForChannelling() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> ccCollection = new ArrayList<>();
        ccCollection.add(BillTypeAtomic.CHANNELLING_CREDIT_COMPANY_PAYMENT_RECEIVED);
        ccCollection.add(BillTypeAtomic.CHANNELLING_CREDIT_COMPANY_PAYMENT_CANCELLATION);
        ccCollection.add(BillTypeAtomic.CHANNELLING_CREDIT_COMPANY_CREDIT_NOTE);
        ccCollection.add(BillTypeAtomic.CHANNELLING_CREDIT_COMPANY_DEBIT_NOTE);
        ap = reportTemplateController.generateBillReport(ccCollection, fromDate, toDate, institution, department, site, false, false);
        ap.setName("Channelling Credit Company Payment Collection");
        ap.setBundleType("companyPaymentBillChannelling");
        return ap;
    }

    public ReportTemplateRowBundle generateInwardProfessionalPayments() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> ccCollection = new ArrayList<>();
        ccCollection.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE);
        ccCollection.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE_RETURN);
        ap = reportTemplateController.generateBillReport(ccCollection, fromDate, toDate, institution, department, site, false, false);
        ap.setName("Inward Professional Payments");
        ap.setBundleType("ProfessionalPaymentBillReportInward");
        return ap;
    }

    public ReportTemplateRowBundle generateChannellingProfessionalPayments() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> ccCollection = new ArrayList<>();
        ccCollection.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE);
        ccCollection.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_RETURN);
        ccCollection.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_FOR_AGENCIES);
        ccCollection.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_FOR_AGENCIES_RETURN);
        ccCollection.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_SESSION);
        ap = reportTemplateController.generateBillReport(ccCollection, fromDate, toDate, institution, department, site, false, false);
        ap.setName("Channelling Professional Payments");
        ap.setBundleType("ProfessionalPaymentBillReportChannelling");
        return ap;
    }

    public ReportTemplateRowBundle generateOpdProfessionalPayments() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> opdCollection = new ArrayList<>();
        opdCollection.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES);
        opdCollection.add(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_OPD_SERVICES_RETURN);
        ap = reportTemplateController.generateBillReport(opdCollection, fromDate, toDate, institution, department, site, false, false);
        ap.setName("OPD Professional Payments");
        ap.setBundleType("ProfessionalPaymentBillReportOpd");
        return ap;
    }

    public ReportTemplateRowBundle generateCreditCardPayments() {
        ReportTemplateRowBundle ap;
        ap = reportTemplateController.generatePaymentReport(PaymentMethod.Card, fromDate, toDate, institution, department, site);
        ap.setName("Credit Card Payments");
        ap.setBundleType("paymentReportCards");
        return ap;
    }

    public ReportTemplateRowBundle retirePaymentsReceivedForIndividualOpdBills() {
        ReportTemplateRowBundle ap;
        ap = reportTemplateController.generatePaymentReport(
                null,
                fromDate,
                toDate,
                institution,
                department,
                site);
        ap.setName("Credit Card Payments");
        ap.setBundleType("paymentReportCards");
        List<ReportTemplateRow> rtrs = new ArrayList<>();
        for (ReportTemplateRow r : ap.getReportTemplateRows()) {
            if (r.getPayment() == null) {
                continue;
            }
            if (r.getPayment().getBill() == null) {
                continue;
            }
            if (r.getPayment().getBill().getBillTypeAtomic() == null) {
                continue;
            }
            if (r.getPayment().getBill().getBillTypeAtomic() == BillTypeAtomic.OPD_BILL_CANCELLATION
                    || r.getPayment().getBill().getBillTypeAtomic() == BillTypeAtomic.OPD_BILL_PAYMENT_COLLECTION_AT_CASHIER
                    || r.getPayment().getBill().getBillTypeAtomic() == BillTypeAtomic.OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION
                    || r.getPayment().getBill().getBillTypeAtomic() == BillTypeAtomic.OPD_BILL_WITH_PAYMENT) {
                r.getPayment().setRetired(true);
                r.getPayment().setRetirer(sessionController.getLoggedUser());
                r.getPayment().setRetireComments("Reriting OPD Individual Payment Cancellations");
                paymentFacade.edit(r.getPayment());
            }
        }
        return ap;
    }

    public ReportTemplateRowBundle generateStaffPayments() {
        ReportTemplateRowBundle ap;
        ap = reportTemplateController.generatePaymentReport(PaymentMethod.Staff_Welfare, fromDate, toDate, institution, department, site);
        ap.setName("Staff Welfare Payments");
        ap.setBundleType("paymentReportStaffWelfare");
        return ap;
    }

    public ReportTemplateRowBundle generateVoucherPayments() {
        ReportTemplateRowBundle ap;
        ap = reportTemplateController.generatePaymentReport(PaymentMethod.Voucher, fromDate, toDate, institution, department, site);
        ap.setName("Voucher Payments");
        ap.setBundleType("paymentReportVoucher");
        return ap;
    }

    public ReportTemplateRowBundle generateChequePayments() {
        ReportTemplateRowBundle ap;
        ap = reportTemplateController.generatePaymentReport(PaymentMethod.Cheque, fromDate, toDate, institution, department, site);
        ap.setName("Cheque Payments");
        ap.setBundleType("paymentReportCheque");
        return ap;
    }

    public ReportTemplateRowBundle generateEwalletPayments() {
        ReportTemplateRowBundle ap;
        ap = reportTemplateController.generatePaymentReport(PaymentMethod.ewallet, fromDate, toDate, institution, department, site);
        ap.setName("e-Wallet Payments");
        ap.setBundleType("paymentReportEwallet");
        return ap;
    }

    public ReportTemplateRowBundle generatePettyCashPayments() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.PETTY_CASH_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.PETTY_CASH_ISSUE);
        btas.add(BillTypeAtomic.PETTY_CASH_RETURN);
        ap = reportTemplateController.generateBillReport(btas, fromDate, toDate, institution, department, site, false, false);
        ap.setName("Petty Cash Payments");
        ap.setBundleType("pettyCashPayments");
        return ap;
    }

    public ReportTemplateRowBundle generateCreditBills() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.OPD_BATCH_BILL_WITH_PAYMENT);
        btas.add(BillTypeAtomic.OPD_BATCH_BILL_PAYMENT_COLLECTION_AT_CASHIER);
        btas.add(BillTypeAtomic.OPD_BATCH_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.OPD_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.OPD_BILL_REFUND);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER);
        ap = reportTemplateController.generateBillReport(btas, fromDate, toDate, institution, department, site, false, true);
        ap.setName("Credit Bills");
        ap.setBundleType("creditBills");
        return ap;
    }

    public ReportTemplateRowBundle generateOpdCreditBillList() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.OPD_BATCH_BILL_WITH_PAYMENT);
        btas.add(BillTypeAtomic.OPD_BATCH_BILL_PAYMENT_COLLECTION_AT_CASHIER);
        btas.add(BillTypeAtomic.OPD_BATCH_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.OPD_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.OPD_BILL_REFUND);
        ap = reportTemplateController.generateBillReport(btas, fromDate, toDate, institution, department, site, false, true);
        ap.setName("OPD Credit Bills");
        ap.setBundleType("opdCreditBills");
        return ap;
    }

    public ReportTemplateRowBundle generatePharmacyCreditBillList() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> pharmacyBillTypes = new ArrayList<>();
        pharmacyBillTypes.add(BillTypeAtomic.PHARMACY_RETAIL_SALE);
        pharmacyBillTypes.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_WITHOUT_STOCKS);
        pharmacyBillTypes.add(BillTypeAtomic.PHARMACY_SALE_WITHOUT_STOCK);
        pharmacyBillTypes.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER);
        ap = reportTemplateController.generateBillReport(pharmacyBillTypes, fromDate, toDate, institution, department, site, false, true);
        ap.setName("Pharmacy Credit Bills");
        ap.setBundleType("pharmacyCreditBills");
        return ap;
    }

    public ReportTemplateRowBundle generateCreditBillsWithoutProfessionalFees() {
        ReportTemplateRowBundle ap;
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.OPD_BATCH_BILL_WITH_PAYMENT);
        btas.add(BillTypeAtomic.OPD_BATCH_BILL_PAYMENT_COLLECTION_AT_CASHIER);
        btas.add(BillTypeAtomic.OPD_BATCH_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.OPD_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.OPD_BILL_REFUND);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_PREBILL_SETTLED_AT_CASHIER);
        ap = reportTemplateController.generateBillReportWithoutProfessionalFees(btas, fromDate, toDate, institution, department, site);
        ap.setName("Credit Bills");
        ap.setBundleType("creditBills");
        return ap;
    }

    public ReportTemplateRowBundle generateSlipPayments() {
        ReportTemplateRowBundle ap;
        ap = reportTemplateController.generatePaymentReport(PaymentMethod.Slip, fromDate, toDate, institution, department, site);
        ap.setName("Slip Payments");
        ap.setBundleType("paymentReportSlip");
        return ap;
    }

    public ReportTemplateRowBundle generatePatientDepositUtilization() {
        ReportTemplateRowBundle ap;
        ap = reportTemplateController.generatePaymentReport(PaymentMethod.PatientDeposit, fromDate, toDate, institution, department, site);
        ap.setName("Patient Deposit Utilization");
        ap.setBundleType("patientDepositUtilization");
        return ap;
    }

    public ReportTemplateRowBundle generateOpdPatientDepositPayments() {
        try {
            // Get OPD bill types
            List<BillTypeAtomic> opdBillTypes = BillTypeAtomic.findByServiceType(ServiceType.OPD);

            // Use new payment report method with bill type filtering
            ReportTemplateRowBundle ap = reportTemplateController.generatePaymentReportByBillTypes(
                    PaymentMethod.PatientDeposit,
                    opdBillTypes,
                    fromDate,
                    toDate,
                    institution,
                    department,
                    site);

            if (ap != null) {
                ap.setName("Patient Deposit Utilization for OPD Bills");
                ap.setBundleType("opdPatientDepositPayments");
                return ap;
            } else {
                // Return empty bundle if result is null
                ReportTemplateRowBundle emptyBundle = new ReportTemplateRowBundle();
                emptyBundle.setName("Patient Deposit Utilization for OPD Bills");
                emptyBundle.setBundleType("opdPatientDepositPayments");
                return emptyBundle;
            }
        } catch (Exception e) {
            // Log error and return empty bundle on any exception
            System.err.println("Error generating OPD patient deposit payments report: " + e.getMessage());
            e.printStackTrace();
            ReportTemplateRowBundle emptyBundle = new ReportTemplateRowBundle();
            emptyBundle.setName("Patient Deposit Utilization for OPD Bills (Error)");
            emptyBundle.setBundleType("opdPatientDepositPayments");
            return emptyBundle;
        }
    }

    public ReportTemplateRowBundle generatePharmacyPatientDepositPayments() {
        try {
            // Get Pharmacy bill types
            List<BillTypeAtomic> pharmacyBillTypes = BillTypeAtomic.findByServiceType(ServiceType.PHARMACY);

            // Use new payment report method with bill type filtering
            ReportTemplateRowBundle ap = reportTemplateController.generatePaymentReportByBillTypes(
                    PaymentMethod.PatientDeposit,
                    pharmacyBillTypes,
                    fromDate,
                    toDate,
                    institution,
                    department,
                    site);

            if (ap != null) {
                ap.setName("Patient Deposit Utilization for Pharmacy Bills");
                ap.setBundleType("pharmacyPatientDepositPayments");
                return ap;
            } else {
                // Return empty bundle if result is null
                ReportTemplateRowBundle emptyBundle = new ReportTemplateRowBundle();
                emptyBundle.setName("Patient Deposit Utilization for Pharmacy Bills");
                emptyBundle.setBundleType("pharmacyPatientDepositPayments");
                return emptyBundle;
            }
        } catch (Exception e) {
            // Log error and return empty bundle on any exception
            System.err.println("Error generating Pharmacy patient deposit payments report: " + e.getMessage());
            e.printStackTrace();
            ReportTemplateRowBundle emptyBundle = new ReportTemplateRowBundle();
            emptyBundle.setName("Patient Deposit Utilization for Pharmacy Bills (Error)");
            emptyBundle.setBundleType("pharmacyPatientDepositPayments");
            return emptyBundle;
        }
    }

    public ReportTemplateRowBundle generateInwardPatientDepositPayments() {
        try {
            // Get specific inward payment bill types only
            List<BillTypeAtomic> inwardDepositBillTypes = Arrays.asList(
                    BillTypeAtomic.INWARD_PAYMENT,
                    BillTypeAtomic.INWARD_APPOINTMENT_BILL,
                    BillTypeAtomic.INWARD_PAYMENT_CANCELLATION,
                    BillTypeAtomic.INWARD_APPOINTMENT_CANCEL_BILL,
                    BillTypeAtomic.INWARD_PAYMENT_REFUND,
                    BillTypeAtomic.INWARD_PAYMENT_REFUND_CANCELLATION
            );

            // Use payment report method with bill type filtering
            ReportTemplateRowBundle ap = reportTemplateController.generatePaymentReportByBillTypes(
                    PaymentMethod.PatientDeposit,
                    inwardDepositBillTypes,
                    fromDate,
                    toDate,
                    institution,
                    department,
                    site);

            if (ap != null) {
                ap.setName("Patient Deposit Utilization for Inward Payments");
                ap.setBundleType("inwardPatientDepositPayments");
                return ap;
            } else {
                // Return empty bundle if result is null
                ReportTemplateRowBundle emptyBundle = new ReportTemplateRowBundle();
                emptyBundle.setName("Patient Deposit Utilization for Inward Payments");
                emptyBundle.setBundleType("inwardPatientDepositPayments");
                return emptyBundle;
            }
        } catch (Exception e) {
            // Log error and return empty bundle on any exception
            System.err.println("Error generating inward patient deposit payments report: " + e.getMessage());
            e.printStackTrace();
            ReportTemplateRowBundle emptyBundle = new ReportTemplateRowBundle();
            emptyBundle.setName("Patient Deposit Utilization for Inward Payments (Error)");
            emptyBundle.setBundleType("inwardPatientDepositPayments");
            return emptyBundle;
        }
    }

    public void updateBillItemValues() {
        bundle = new ReportTemplateRowBundle();
        String jpql = "select bi "
                + " from BillItem bi "
                + " where bi.bill.retired=:br "
                + " and bi.bill.createdAt between :fd and :td ";
        Map m = new HashMap();
        m.put("br", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        List<BillTypeAtomic> btas = BillTypeAtomic.findByServiceType(ServiceType.OPD);
        if (!btas.isEmpty()) {
            jpql += " and bi.bill.billTypeAtomic in :bts ";
            m.put("bts", btas);
        } else {
            // Handle the case where no bill types are found, perhaps by logging or throwing an exception
        }

        if (department != null) {
            jpql += " and bi.bill.department=:dep ";
            m.put("dep", department);
        }
        if (institution != null) {
            jpql += " and bi.bill.department.institution=:ins ";
            m.put("ins", institution);
        }
        if (site != null) {
            jpql += " and bi.bill.department.site=:site ";
            m.put("site", site);
        }
        List<BillItem> bis = billItemFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
        billService.createBillItemFeeBreakdownAsHospitalFeeItemDiscount(bis);
    }

    public void billItemsToBundleForOpdUnderCategory(ReportTemplateRowBundle rtrb, List<BillItem> billItems, PaymentType paymentType) {
        Map<String, ReportTemplateRow> categoryMap = new TreeMap<>();
        Map<String, ReportTemplateRow> itemMap = new TreeMap<>();
        List<ReportTemplateRow> rowsToAdd = new ArrayList<>();
        double totalOpdServiceCollection = 0.0;
        double totalGrossValue = 0.0;
        double totalHospitalFee = 0.0;
        double totalSiscount = 0.0;
        double totalStaffFee = 0.0;
        long totalQuantity = 0l;

        for (BillItem bi : billItems) {

            if (bi.getBill() == null || bi.getBill().getPaymentMethod() == null
                    || bi.getBill().getPaymentMethod().getPaymentType() == PaymentType.NONE) {
                continue;
            }

            if (paymentType == PaymentType.CREDIT) {
                if (bi.getBill().getPaymentMethod().getPaymentType() != PaymentType.CREDIT) {
                    continue;
                }
            } else if (paymentType == PaymentType.NON_CREDIT) {
                if (bi.getBill().getPaymentMethod().getPaymentType() == PaymentType.CREDIT) {
                    continue;
                }

            }

            String categoryName = bi.getItem() != null && bi.getItem().getCategory() != null
                    ? bi.getItem().getCategory().getName() : "No Category";
            String itemName = bi.getItem() != null ? bi.getItem().getName() : "No Item";
            String itemKey = categoryName + "->" + itemName;

            // Initialize the maps if keys are not present
            categoryMap.putIfAbsent(categoryName, new ReportTemplateRow());
            itemMap.putIfAbsent(itemKey, new ReportTemplateRow());

            ReportTemplateRow categoryRow = categoryMap.get(categoryName);
            ReportTemplateRow itemRow = itemMap.get(itemKey);

            // Set category and item details
            if (bi.getItem() != null) {
                categoryRow.setCategory(bi.getItem().getCategory());
                itemRow.setItem(bi.getItem());
            }

            // Initialize financial values
            double grossValue = bi.getGrossValue();
            double hospitalFee = bi.getHospitalFee();
            double discount = bi.getDiscount();
            double staffFee = bi.getStaffFee();
            double netValue = bi.getNetValue();

            // Determine quantity modifier based on bill class type
            long qtyModifier = (bi.getBill().getBillClassType() == BillClassType.CancelledBill
                    || bi.getBill().getBillClassType() == BillClassType.RefundBill) ? -1 : 1;

            // Adjust financial values for cancelled/refunded items
            if (qtyModifier == -1) {
                grossValue = -Math.abs(grossValue);
                hospitalFee = -Math.abs(hospitalFee);
                discount = -Math.abs(discount);
                staffFee = -Math.abs(staffFee);
                netValue = -Math.abs(netValue);
            }

            // Calculate the adjusted quantity
            long quantity = (long) (bi.getQtyAbsolute() * qtyModifier);

            // Accumulate the total collection
            totalOpdServiceCollection += netValue;

            totalGrossValue += grossValue;

            totalHospitalFee += hospitalFee;

            totalSiscount += discount;

            totalStaffFee += staffFee;

            totalQuantity += quantity;

            // Update the rows with the adjusted values
            updateRow(categoryRow, quantity, grossValue, hospitalFee, discount, staffFee, netValue);
            updateRow(itemRow, quantity, grossValue, hospitalFee, discount, staffFee, netValue);
        }

        // Add the rows to the report template bundle
        categoryMap.forEach((categoryName, catRow) -> {
            rowsToAdd.add(catRow);

            itemMap.entrySet().stream()
                    .filter(entry -> entry.getKey().startsWith(categoryName + "->"))
                    .forEach(entry -> {
                        rowsToAdd.add(entry.getValue());
                    });
        });

        rtrb.getReportTemplateRows().addAll(rowsToAdd);

        rtrb.setTotal(totalOpdServiceCollection);
        rtrb.setGrossTotal(totalGrossValue);
        rtrb.setHospitalTotal(totalHospitalFee);
        rtrb.setStaffTotal(totalStaffFee);
        rtrb.setDiscount(totalSiscount);
        rtrb.setCount(totalQuantity);
    }

    public void billItemsToBundleForOpdCreditUnderCategory(ReportTemplateRowBundle rtrb, List<BillItem> billItems, PaymentType paymentType) {
        // Use TreeMap to maintain alphabetical order
        Map<String, ReportTemplateRow> categoryMap = new TreeMap<>();
        Map<String, ReportTemplateRow> itemMap = new TreeMap<>();
        List<ReportTemplateRow> rowsToAdd = new ArrayList<>();
        double totalOpdServiceCollection = 0.0;
        double totalGrossValue = 0.0;
        double totalHospitalFee = 0.0;
        double totalSiscount = 0.0;
        double totalStaffFee = 0.0;
        long totalQuantity = 0l;

        for (BillItem bi : billItems) {
            PaymentType thisBillItemsBillsPaymentType
                    = null;
            if (bi.getBill() == null || bi.getBill().getPaymentMethod() == null
                    || bi.getBill().getPaymentMethod().getPaymentType() == PaymentType.NONE) {
                continue;
            } else {
                thisBillItemsBillsPaymentType = bi.getBill().getPaymentMethod().getPaymentType();
            }

            if (paymentType == PaymentType.NON_CREDIT) {
                if (thisBillItemsBillsPaymentType == PaymentType.CREDIT) {
                    continue;
                }
            }

            if (paymentType == PaymentType.CREDIT) {
                if (thisBillItemsBillsPaymentType == PaymentType.NON_CREDIT) {
                    continue;
                }
            }

            String categoryName = bi.getItem() != null && bi.getItem().getCategory() != null
                    ? bi.getItem().getCategory().getName() : "No Category";
            String itemName = bi.getItem() != null ? bi.getItem().getName() : "No Item";
            String itemKey = categoryName + "->" + itemName;

            // Initialize the maps if keys are not present
            categoryMap.putIfAbsent(categoryName, new ReportTemplateRow());
            itemMap.putIfAbsent(itemKey, new ReportTemplateRow());

            ReportTemplateRow categoryRow = categoryMap.get(categoryName);
            ReportTemplateRow itemRow = itemMap.get(itemKey);

            // Set category and item details
            if (bi.getItem() != null) {
                categoryRow.setCategory(bi.getItem().getCategory());
                itemRow.setItem(bi.getItem());
            }

            // Initialize financial values
            double grossValue = bi.getGrossValue();
            double hospitalFee = bi.getHospitalFee();
            double discount = bi.getDiscount();
            double staffFee = bi.getStaffFee();
            double netValue = bi.getNetValue();

            // Determine quantity modifier based on bill class type
            long qtyModifier = (bi.getBill().getBillClassType() == BillClassType.CancelledBill
                    || bi.getBill().getBillClassType() == BillClassType.RefundBill) ? -1 : 1;

            // Adjust financial values for cancelled/refunded items
            if (qtyModifier == -1) {
                grossValue = -Math.abs(grossValue);
                hospitalFee = -Math.abs(hospitalFee);
                discount = -Math.abs(discount);
                staffFee = -Math.abs(staffFee);
                netValue = -Math.abs(netValue);
            }

            // Calculate the adjusted quantity
            long quantity = (long) (bi.getQtyAbsolute() * qtyModifier);

            // Accumulate the total collection
            totalOpdServiceCollection += netValue;

            totalGrossValue += grossValue;

            totalHospitalFee += hospitalFee;

            totalSiscount += discount;

            totalStaffFee += staffFee;

            totalQuantity += quantity;

            // Update the rows with the adjusted values
            updateRow(categoryRow, quantity, grossValue, hospitalFee, discount, staffFee, netValue);
            updateRow(itemRow, quantity, grossValue, hospitalFee, discount, staffFee, netValue);
        }

        // Add the rows to the report template bundle
        categoryMap.forEach((categoryName, catRow) -> {
            rowsToAdd.add(catRow);

            itemMap.entrySet().stream()
                    .filter(entry -> entry.getKey().startsWith(categoryName + "->"))
                    .forEach(entry -> {
                        rowsToAdd.add(entry.getValue());
                    });
        });

        rtrb.getReportTemplateRows().addAll(rowsToAdd);

        rtrb.setTotal(totalOpdServiceCollection);
        rtrb.setGrossTotal(totalGrossValue);
        rtrb.setHospitalTotal(totalHospitalFee);
        rtrb.setStaffTotal(totalStaffFee);
        rtrb.setDiscount(totalSiscount);
        rtrb.setCount(totalQuantity);
    }

    public void billItemsToBundleForOpdUnderCategoryWithoutProfessionalFee(ReportTemplateRowBundle rtrb, List<BillItem> billItems, PaymentType paymentType) {
        // Use TreeMap to maintain alphabetical order
        Map<String, ReportTemplateRow> categoryMap = new TreeMap<String, ReportTemplateRow>();
        Map<String, ReportTemplateRow> itemMap = new TreeMap<String, ReportTemplateRow>();
        List<ReportTemplateRow> rowsToAdd = new ArrayList<>();
        double totalOpdServiceCollection = 0.0;
        double totalGrossValue = 0.0;
        double totalHospitalFee = 0.0;
        double totalDiscount = 0.0;
        double totalStaffFee = 0.0;
        long totalQuantity = 0L;

        for (BillItem bi : billItems) {
            if (bi.getBill() == null || bi.getBill().getPaymentMethod() == null
                    || bi.getBill().getPaymentMethod().getPaymentType() == PaymentType.NONE) {
                continue;
            }

            if (paymentType == PaymentType.CREDIT) {
                if (bi.getBill().getPaymentMethod().getPaymentType() != PaymentType.CREDIT) {
                    continue;
                }
            } else if (paymentType == PaymentType.NON_CREDIT) {
                if (bi.getBill().getPaymentMethod().getPaymentType() == PaymentType.CREDIT) {
                    continue;
                }
            }

            // Identify category and item with null checks
            String categoryName = (bi.getItem() != null && bi.getItem().getCategory() != null && bi.getItem().getCategory().getName() != null)
                    ? bi.getItem().getCategory().getName() : "No Category";
            String itemName = (bi.getItem() != null && bi.getItem().getName() != null) ? bi.getItem().getName() : "No Item";
            String itemKey = categoryName + "->" + itemName;

            // Initialize the maps if keys are not present
            categoryMap.putIfAbsent(categoryName, new ReportTemplateRow());
            itemMap.putIfAbsent(itemKey, new ReportTemplateRow());

            ReportTemplateRow categoryRow = categoryMap.get(categoryName);
            ReportTemplateRow itemRow = itemMap.get(itemKey);

            // Set category and item details
            if (bi.getItem() != null) {
                categoryRow.setCategory(bi.getItem().getCategory());
                itemRow.setItem(bi.getItem());
            }

            // Initialize financial values
            double grossValue = bi.getGrossValue();
            double hospitalFee = bi.getHospitalFee();
            double discount = bi.getDiscount();
            double staffFee = bi.getStaffFee();
            double netValue = bi.getNetValue();

            // Determine quantity modifier based on bill class type
            long qtyModifier = (bi.getBill().getBillClassType() == BillClassType.CancelledBill
                    || bi.getBill().getBillClassType() == BillClassType.RefundBill) ? -1 : 1;

            // Adjust financial values for cancelled/refunded items
            if (qtyModifier == -1) {
                grossValue = -Math.abs(grossValue);
                hospitalFee = -Math.abs(hospitalFee);
                discount = -Math.abs(discount);
                staffFee = -Math.abs(staffFee);
                netValue = -Math.abs(netValue);
            }

            // Calculate the adjusted quantity
            long quantity = (long) (bi.getQtyAbsolute() * qtyModifier);

            // Accumulate the total collection
            totalOpdServiceCollection += hospitalFee - discount;

            totalGrossValue += grossValue;

            totalHospitalFee += hospitalFee;

            totalDiscount += discount;

            totalStaffFee += staffFee;

            totalQuantity += quantity;

            // Update the rows with the adjusted values
            updateRow(categoryRow, quantity, grossValue, hospitalFee, discount, staffFee, netValue);
            updateRow(itemRow, quantity, grossValue, hospitalFee, discount, staffFee, netValue);
        }

        // Add the rows to the report template bundle
        categoryMap.forEach((categoryName, catRow) -> {
            rowsToAdd.add(catRow);

            itemMap.entrySet().stream()
                    .filter(entry -> entry.getKey().startsWith(categoryName + "->"))
                    .forEach(entry -> {
                        rowsToAdd.add(entry.getValue());
                    });
        });

        rtrb.getReportTemplateRows().addAll(rowsToAdd);

        rtrb.setTotal(totalOpdServiceCollection);
        rtrb.setGrossTotal(totalGrossValue);
        rtrb.setHospitalTotal(totalHospitalFee);
        rtrb.setStaffTotal(totalStaffFee);
        rtrb.setDiscount(totalDiscount);
        rtrb.setCount(totalQuantity);
    }

    public void billToBundleForPatientDeposits(ReportTemplateRowBundle rtrb, List<Bill> bills) {
        double totalDepositCollection = 0.0;
        List<ReportTemplateRow> rows = new ArrayList<>();
        for (Bill b : bills) {
            ReportTemplateRow row = new ReportTemplateRow();
            row.setBill(b);
            totalDepositCollection += b.getNetTotal();
            rows.add(row);
        }
        rtrb.getReportTemplateRows().addAll(rows);
        rtrb.setTotal(totalDepositCollection);
    }

    public void summarizeBillItemsToIncomeByCategory(ReportTemplateRowBundle reportBundle, List<BillItem> billItems) {
        Map<String, ReportTemplateRow> categoryMap = new HashMap<>();
        List<ReportTemplateRow> rowsToAdd = new ArrayList<>();
        double totalNetIncome = 0.0;
        double totalIncome = 0.0;
        double totalDiscount = 0.0;
        double totalHospitalFees = 0.0;
        double totalStaffFees = 0.0;

        for (BillItem iteratingBillItem : billItems) {
            if (iteratingBillItem.getBill() == null) {
                continue;
            }

            String categoryName = iteratingBillItem.getItem() != null && iteratingBillItem.getItem().getCategory() != null ? iteratingBillItem.getItem().getCategory().getName() : "No Category";
            categoryMap.putIfAbsent(categoryName, new ReportTemplateRow());

            ReportTemplateRow categoryRow = categoryMap.get(categoryName);
            if (iteratingBillItem.getItem() != null) {
                categoryRow.setCategory(iteratingBillItem.getItem().getCategory());
            }

            long countModifier = (iteratingBillItem.getBill().getBillClassType() == BillClassType.CancelledBill || iteratingBillItem.getBill().getBillClassType() == BillClassType.RefundBill) ? -1 : 1;
            double grossValue = countModifier * Math.abs(iteratingBillItem.getGrossValue());
            double hospitalFee = countModifier * Math.abs(iteratingBillItem.getHospitalFee());
            double iteratingDiscount = countModifier * Math.abs(iteratingBillItem.getDiscount());
            double staffFee = countModifier * Math.abs(iteratingBillItem.getStaffFee());
            double netValue = 0.0;
            if (withProfessionalFee) {
                netValue = countModifier * Math.abs(iteratingBillItem.getNetValue());
            } else {
                netValue = countModifier * Math.abs(iteratingBillItem.getNetValue() - iteratingBillItem.getStaffFee());
            }

            totalIncome += grossValue;
            totalNetIncome += netValue;
            totalHospitalFees += hospitalFee;
            totalDiscount += iteratingDiscount;
            totalStaffFees += staffFee;
            updateCategoryRow(categoryRow, countModifier, grossValue, hospitalFee, iteratingDiscount, staffFee, netValue);
        }

        // Iterate over categoryMap to add each category's row to rowsToAdd
        categoryMap.forEach((categoryName, catRow) -> rowsToAdd.add(catRow));

        reportBundle.getReportTemplateRows().addAll(rowsToAdd);

        reportBundle.setTotal(totalNetIncome);
        reportBundle.setDiscount(totalDiscount);
        reportBundle.setGrossTotal(totalIncome);
        reportBundle.setHospitalTotal(totalHospitalFees);
        reportBundle.setStaffTotal(totalStaffFees);
    }

    @Deprecated
    public void summarizeBillItemsToIncomeByCategoryWithoutProfessionalFee(ReportTemplateRowBundle reportBundle, List<BillItem> billItems) {
        Map<String, ReportTemplateRow> categoryMap = new HashMap<>();
        List<ReportTemplateRow> rowsToAdd = new ArrayList<>();
        double totalNetIncome = 0.0;
        double totalIncome = 0.0;
        double totalDiscount = 0.0;
        double totalHospitalFees = 0.0;

        for (BillItem loopBillItem : billItems) {
            if (loopBillItem.getBill() == null || loopBillItem.getBill().getPaymentMethod() == null || loopBillItem.getBill().getPaymentMethod().getPaymentType() == PaymentType.NONE) {
                continue;
            }

            String categoryName = loopBillItem.getItem() != null && loopBillItem.getItem().getCategory() != null ? loopBillItem.getItem().getCategory().getName() : "No Category";
            categoryMap.putIfAbsent(categoryName, new ReportTemplateRow());

            ReportTemplateRow categoryRow = categoryMap.get(categoryName);
            if (loopBillItem.getItem() != null) {
                categoryRow.setCategory(loopBillItem.getItem().getCategory());
            }

            long countModifier = (loopBillItem.getBill().getBillClassType() == BillClassType.CancelledBill || loopBillItem.getBill().getBillClassType() == BillClassType.RefundBill) ? -1 : 1;
            double grossValue = countModifier * Math.abs(loopBillItem.getGrossValue());
            double hospitalFee = countModifier * Math.abs(loopBillItem.getHospitalFee());
            double discount = countModifier * Math.abs(loopBillItem.getDiscount());
            double netValue = countModifier * Math.abs(loopBillItem.getNetValue());

            totalIncome += grossValue;
            totalNetIncome += netValue;
            totalHospitalFees += hospitalFee;
            totalDiscount += discount;
            updateCategoryRow(categoryRow, countModifier, grossValue, hospitalFee, discount, netValue);
        }

        // Iterate over categoryMap to add each category's row to rowsToAdd
        categoryMap.forEach((categoryName, catRow) -> rowsToAdd.add(catRow));

        reportBundle.getReportTemplateRows().addAll(rowsToAdd);

        reportBundle.setTotal(totalNetIncome);
        reportBundle.setDiscount(totalDiscount);
        reportBundle.setGrossTotal(totalIncome);
        reportBundle.setHospitalTotal(totalHospitalFees);
    }

    private void updateCategoryRow(ReportTemplateRow row, long countModifier, double grossValue, double hospitalFee, double discount, double professionalFee, double netValue) {
        if (row.getItemCount() == null) {
            row.setItemCount(0L);
        }
        if (row.getItemTotal() == null) {
            row.setItemTotal(0.0);
        }
        if (row.getItemHospitalFee() == null) {
            row.setItemHospitalFee(0.0);
        }
        if (row.getItemDiscountAmount() == null) {
            row.setItemDiscountAmount(0.0);
        }
        if (row.getItemProfessionalFee() == null) {
            row.setItemProfessionalFee(0.0);
        }
        if (row.getItemNetTotal() == null) {
            row.setItemNetTotal(0.0);
        }

        row.setItemCount(row.getItemCount() + countModifier);
        row.setItemTotal(row.getItemTotal() + grossValue);
        row.setItemHospitalFee(row.getItemHospitalFee() + hospitalFee);
        row.setItemDiscountAmount(row.getItemDiscountAmount() + discount);
        row.setItemProfessionalFee(row.getItemProfessionalFee() + professionalFee);
        row.setItemNetTotal(row.getItemNetTotal() + netValue);
    }

    private void updateCategoryRow(ReportTemplateRow row, long countModifier, double grossValue, double hospitalFee, double discount, double netValue) {
        if (row.getItemCount() == null) {
            row.setItemCount(0L);
        }
        if (row.getItemTotal() == null) {
            row.setItemTotal(0.0);
        }
        if (row.getItemHospitalFee() == null) {
            row.setItemHospitalFee(0.0);
        }
        if (row.getItemDiscountAmount() == null) {
            row.setItemDiscountAmount(0.0);
        }

        if (row.getItemNetTotal() == null) {
            row.setItemNetTotal(0.0);
        }

        row.setItemCount(row.getItemCount() + countModifier);
        row.setItemTotal(row.getItemTotal() + grossValue);
        row.setItemHospitalFee(row.getItemHospitalFee() + hospitalFee);
        row.setItemDiscountAmount(row.getItemDiscountAmount() + discount);
        row.setItemNetTotal(row.getItemNetTotal() + netValue);
    }

    public void generateOpdSaleByBill() {
        Map<String, Object> parameters = new HashMap<>();
        String jpql = (((((((((((((((((("SELECT new com.divudi.core.data.ReportTemplateRow(" + "bill, ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cash THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Card THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.MultiplePaymentMethods THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Credit THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff_Welfare THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Voucher THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.IOU THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Agent THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cheque THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Slip THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.ewallet THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientDeposit THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientPoints THEN p.paidValue ELSE 0 END), ") + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.OnlineSettlement THEN p.paidValue ELSE 0 END)) ") + "FROM Payment p ") + "JOIN p.bill bill ") + "WHERE p.retired <> :bfr AND bill.retired <> :br ";
        parameters.put("bfr", true);
        parameters.put("br", true);
        List<BillTypeAtomic> bts = BillTypeAtomic.findByServiceType(ServiceType.OPD);
        jpql += "AND bill.billTypeAtomic in :bts ";
        parameters.put("bts", bts);
        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }
        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            parameters.put("site", site);
        }
        if (webUser != null) {
            jpql += "AND p.creater = :wu ";
            parameters.put("wu", webUser);
        }
        if (paymentMethod != null) {
            jpql += "AND p.paymentMethod = :pm ";
            parameters.put("pm", paymentMethod);
        }
        jpql += "AND p.createdAt BETWEEN :fd AND :td ";
        parameters.put("fd", fromDate);
        parameters.put("td", toDate);
        jpql += "GROUP BY bill";
        List<ReportTemplateRow> rs = (List<ReportTemplateRow>) (paymentFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP));
        bundle = new ReportTemplateRowBundle();
        bundle.setReportTemplateRows(rs);
        bundle.createRowValuesFromBill();
        bundle.calculateTotalsWithCredit();
    }

    public void processAgentChannelBookings() {
        agentBookings = new ArrayList<>();

        String jpql = "Select new com.divudi.core.data.dto.channel.ChannelIncomeDTO( "
                + " b.id, b.createdAt, b.deptId, b.billTypeAtomic, "
                + " COALESCE(pa.person.name, ''), pa.person.title, "
                + " COALESCE(b.creater.name, ''), "
                + " b.cancelled, b.refunded, "
                + " COALESCE(b.hospitalFee, 0.0), COALESCE(b.staffFee, 0.0), COALESCE(b.total, 0.0), COALESCE(b.netTotal, 0.0), COALESCE(b.discount, 0.0), "
                + " b.agentRefNo, cc.name, "
                + " b.institution.name, b.department.name, ti.name, td.name "
                + " ) "
                + " FROM Bill b "
                + " LEFT JOIN b.patient pa "
                + " LEFT JOIN b.creditCompany cc "
                + " LEFT JOIN b.toInstitution ti "
                + " LEFT JOIN b.toDepartment td "
                + " WHERE b.retired = :ret "
                + " AND b.billTypeAtomic IN :bts ";

        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);

        List<BillTypeAtomic> bts = new ArrayList<>();
        bts.add(BillTypeAtomic.CHANNEL_BOOKING_WITH_PAYMENT);
//        bts.add(BillTypeAtomic.CHANNEL_CANCELLATION_WITH_PAYMENT);
//        bts.add(BillTypeAtomic.CHANNEL_REFUND_WITH_PAYMENT);
        m.put("bts", bts);

        jpql += " AND b.paymentMethod = :pm ";
        m.put("pm", PaymentMethod.Agent);

        if (creditCompany != null) {
            jpql += " AND cc = :creditcom ";
            m.put("creditcom", creditCompany);
        }

        if (institution != null) {
            jpql += " AND b.institution = :ins ";
            m.put("ins", institution);
        }

        if (site != null) {
            jpql += " AND b.department.site = :site ";
            m.put("site", site);
        }

        if (department != null) {
            jpql += " AND b.department = :dept ";
            m.put("dept", department);
        }

        if (toInstitution != null) {
            jpql += " AND ti = :tins ";
            m.put("tins", toInstitution);
        }

        if (toSite != null) {
            jpql += " AND td.site = :tsite ";
            m.put("tsite", toSite);
        }

        if (toDepartment != null) {
            jpql += " AND td = :tdept ";
            m.put("tdept", toDepartment);
        }

        if (webUser != null) {
            jpql += " AND b.creater = :wu ";
            m.put("wu", webUser);
        }

        jpql += " AND b.createdAt BETWEEN :fromDate AND :toDate ";
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());

        agentBookings = (List<ChannelIncomeDTO>) billFacade.findLightsByJpql(jpql, m, TemporalType.TIMESTAMP);

        hosTotal = 0.0;
        staffTotal = 0.0;
        grossTotal = 0.0;
        discountTotal = 0.0;
        amountTotal = 0.0;

        for (ChannelIncomeDTO b : agentBookings) {
            if (!b.isCancelled() && !b.isRefunded()) {
                hosTotal += b.getHosFee();
                staffTotal += b.getDoctorFee();
                grossTotal += (b.getGrossTotal());
                discountTotal += b.getDiscount();
                amountTotal += b.getPaymentFee();
            }
        }
    }

    public void listAgentChannelBookings() {
        String jpql = "SELECT b "
                + " FROM Bill b "
                + " WHERE b.retired = :ret "
                + " AND b.billTypeAtomic IN :bts ";

        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);

        List<BillTypeAtomic> bts = new ArrayList<>();
        bts.add(BillTypeAtomic.CHANNEL_BOOKING_WITH_PAYMENT);
//        bts.add(BillTypeAtomic.CHANNEL_CANCELLATION_WITH_PAYMENT);
//        bts.add(BillTypeAtomic.CHANNEL_REFUND_WITH_PAYMENT);
        m.put("bts", bts);

        jpql += " AND b.paymentMethod = :pm ";
        m.put("pm", PaymentMethod.Agent);

        if (creditCompany != null) {
            jpql += " AND b.creditCompany = :creditcom ";
            m.put("creditcom", creditCompany);
        }

        if (institution != null) {
            jpql += " AND b.institution = :ins ";
            m.put("ins", institution);
        }

        if (site != null) {
            jpql += " AND b.department.site = :site ";
            m.put("site", site);
        }

        if (department != null) {
            jpql += " AND b.department = :dept ";
            m.put("dept", department);
        }

        if (toInstitution != null) {
            jpql += " AND b.toInstitution = :tins ";
            m.put("tins", toInstitution);
        }

        if (toSite != null) {
            jpql += " AND b.toDepartment.site = :tsite ";
            m.put("tsite", toSite);
        }

        if (toDepartment != null) {
            jpql += " AND b.toDepartment = :tdept ";
            m.put("tdept", toDepartment);
        }

        if (webUser != null) {
            jpql += " AND b.creater = :wu ";
            m.put("wu", webUser);
        }

        jpql += " AND b.createdAt BETWEEN :fromDate AND :toDate ";
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());

        bills = billFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);

        hosTotal = 0.0;
        staffTotal = 0.0;
        grossTotal = 0.0;
        discountTotal = 0.0;
        amountTotal = 0.0;

        for (Bill b : bills) {
            if (!b.isCancelled() && !b.isRefunded()) {
                hosTotal += b.getHospitalFee();
                staffTotal += b.getStaffFee();
                grossTotal += (b.getHospitalFee() + b.getStaffFee());
                discountTotal += b.getDiscount();
                amountTotal += b.getNetTotal();
            }
        }
    }

    public void generateChannelIncome() {
        if (!filterChannelBillsByAppointmentDate && !filterChannelBillsByBilledDate) {
            JsfUtil.addErrorMessage("Please select at least one date filter.");
            return;
        }

        Map<String, Object> parameters = new HashMap<>();
        String jpql = "SELECT new com.divudi.core.data.ReportTemplateRow("
                + "bill, "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cash THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Card THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.MultiplePaymentMethods THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Credit THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff_Welfare THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Voucher THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.IOU THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Agent THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cheque THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Slip THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.ewallet THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientDeposit THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientPoints THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.OnlineSettlement THEN p.paidValue ELSE 0 END)) "
                + "FROM Payment p "
                + "JOIN p.bill bill "
                + "WHERE p.retired <> :bfr AND bill.retired <> :br ";

        parameters.put("bfr", true);
        parameters.put("br", true);

        List<BillTypeAtomic> bts = BillTypeAtomic.findByServiceType(ServiceType.CHANNELLING);
        bts.remove(BillTypeAtomic.CHANNEL_BOOKING_WITH_PAYMENT_PENDING_ONLINE);

        if (bookingType != null) {
            switch (bookingType) {
                case "System Bookings":
                    bts.remove(BillTypeAtomic.CHANNEL_BOOKING_FOR_PAYMENT_ONLINE_COMPLETED_PAYMENT);
                    bts.remove(BillTypeAtomic.CHANNEL_CANCELLATION_WITH_PAYMENT_ONLINE_BOOKING);
                    bts.remove(BillTypeAtomic.CHANNEL_AGENT_PAID_TO_HOSPITAL_FOR_ONLINE_BOOKINGS_BILL);
                    bts.remove(BillTypeAtomic.CHANNEL_AGENT_PAID_TO_HOSPITAL_FOR_ONLINE_BOOKINGS_BILL_CANCELLATION);
                    bts.remove(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_RETURN);
                    bts.remove(BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_CHANNELING_SERVICE_SESSION);
                    break;
                case "Online Bookings":
                    bts = new ArrayList<BillTypeAtomic>();
                    bts.add(BillTypeAtomic.CHANNEL_BOOKING_FOR_PAYMENT_ONLINE_COMPLETED_PAYMENT);
                    bts.add(BillTypeAtomic.CHANNEL_CANCELLATION_WITH_PAYMENT_ONLINE_BOOKING);
                    break;
                case "Agent Bookings":
                    jpql += " And bill.billType = :bt ";
                    parameters.put("bt", BillType.ChannelAgent);
                    bts = new ArrayList<BillTypeAtomic>();
                    bts.add(BillTypeAtomic.CHANNEL_BOOKING_WITH_PAYMENT);
                    bts.add(BillTypeAtomic.CHANNEL_CANCELLATION_WITH_PAYMENT);
                    break;
                default:
                    break;
            }
        }

        //List<BillTypeAtomic> bts = BillTypeAtomic.findByServiceType(ServiceType.CHANNELLING);
        jpql += "AND bill.billTypeAtomic IN :bts ";
        parameters.put("bts", bts);

        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }
        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }

        if (speciality != null) {
            jpql += "AND bill.staff.speciality = :spec ";
            parameters.put("spec", speciality);
        }
        if (staff != null) {
            jpql += "AND bill.staff = :stf ";
            parameters.put("stf", staff);
        }
        if (webUser != null) {
            jpql += "AND p.creater = :wu ";
            parameters.put("wu", webUser);
        }
        if (paymentMethod != null) {
            jpql += "AND p.paymentMethod = :pm ";
            parameters.put("pm", paymentMethod);
        }

        if (filterChannelBillsByBilledDate) {
            jpql += "AND bill.createdAt BETWEEN :fd AND :td ";
            parameters.put("fd", fromDate);
            parameters.put("td", toDate);
        }
        if (filterChannelBillsByAppointmentDate) {
            jpql += "AND bill.singleBillSession.sessionInstance.sessionDate BETWEEN :fdAppt AND :tdAppt ";
            parameters.put("fdAppt", appointmentFromDate);
            parameters.put("tdAppt", appointmentToDate);
        }

        // Ensure proper grouping
        jpql += "GROUP BY bill";

        List<ReportTemplateRow> rs = (List<ReportTemplateRow>) paymentFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP);

        bundle = new ReportTemplateRowBundle();
        bundle.setReportTemplateRows(rs);
        bundle.createRowValuesFromBillForChannelBills();
        bundle.calculateTotals();

        channelIncomeReportSC = getFiltersForChannelIncomeReport();
    }

    public void billItemsToItamizedSaleReport(ReportTemplateRowBundle rtrb, List<BillItem> billItems) {
        Map<String, ReportTemplateRow> categoryMap = new HashMap<>();
        Map<String, ReportTemplateRow> itemSummaryMap = new HashMap<>();
        Map<String, List<ReportTemplateRow>> detailedBillItemRows = new HashMap<>();
        List<ReportTemplateRow> rowsToAdd = new ArrayList<>();
        double totalOpdServiceCollection = 0.0;

        for (BillItem bi : billItems) {

            if (bi.getBill() == null || bi.getBill().getPaymentMethod() == null || bi.getBill().getPaymentMethod().getPaymentType() == PaymentType.NONE) {
                if (bi.getBill().getPaymentMethod() == null) {
                    if (bi.getBill().getPatientEncounter() == null) {
                        continue;
                    }
                } else {
                    continue;
                }
            }

            String categoryName = bi.getItem() != null && bi.getItem().getCategory() != null
                    ? bi.getItem().getCategory().getName()
                    : "No Category";
            String itemName = bi.getItem() != null ? bi.getItem().getName() : "No Item";
            String itemKey = categoryName + "->" + itemName;

            categoryMap.putIfAbsent(categoryName, new ReportTemplateRow());
            itemSummaryMap.putIfAbsent(itemKey, new ReportTemplateRow());
            detailedBillItemRows.putIfAbsent(itemKey, new ArrayList<>());

            // Summary Row for item categories
            if (bi.getItem() != null) {
                categoryMap.get(categoryName).setCategory(bi.getItem().getCategory());
                itemSummaryMap.get(itemKey).setItem(bi.getItem());
            }

            // Create a detailed row for each BillItem without item details to avoid redundancy
            ReportTemplateRow detailedRow = new ReportTemplateRow();
            detailedRow.setBillItem(bi);  // Assuming a method to set other attributes from BillItem

            double total = bi.getGrossValue();
            double hospitalFee = bi.getHospitalFee();
            double discount = bi.getDiscount();
            double professionalFee = bi.getStaffFee();
            double netTotal = 0.0;
            if (withProfessionalFee) {
                netTotal = bi.getNetValue();
            } else {
                netTotal = bi.getNetValue() - bi.getStaffFee();
            }

            long countModifier = (bi.getBill().getBillClassType() == BillClassType.CancelledBill
                    || bi.getBill().getBillClassType() == BillClassType.RefundBill) ? -1 : 1;

            long count = (long) bi.getQtyAbsolute() * countModifier;

            if (countModifier == -1) {
                total = -Math.abs(total);
                hospitalFee = -Math.abs(hospitalFee);
                discount = -Math.abs(discount);
                professionalFee = -Math.abs(professionalFee);
                netTotal = -Math.abs(netTotal);
            }

            totalOpdServiceCollection += netTotal;

            // Update the detailed row
            updateRow(detailedRow, count, total, hospitalFee, discount, professionalFee, netTotal);

            // Add the detailed row to the list for this item
            detailedBillItemRows.get(itemKey).add(detailedRow);

            // Update category summary row
            updateRow(categoryMap.get(categoryName), count, total, hospitalFee, discount, professionalFee, netTotal);

            // Update item summary row
            updateRow(itemSummaryMap.get(itemKey), count, total, hospitalFee, discount, professionalFee, netTotal);
        }

        // Add category rows and item summary rows, then each individual detailed bill item row within each item
        categoryMap.forEach((categoryName, catRow) -> {
            rowsToAdd.add(catRow);
            itemSummaryMap.entrySet().stream()
                    .filter(entry -> entry.getKey().startsWith(categoryName + "->"))
                    .forEach(entry -> {
                        rowsToAdd.add(entry.getValue());
                        List<ReportTemplateRow> billItemRows = detailedBillItemRows.get(entry.getKey());
                        billItemRows.forEach(rowsToAdd::add);
                    });
        });

        rtrb.getReportTemplateRows().addAll(rowsToAdd);
        rtrb.setTotal(totalOpdServiceCollection);
    }

    // TODO(body: retained_name_unbound)
    public ReportTemplateRowBundle billItemsToBundleForOpd(ReportTemplateRowBundle rtrb, List<BillItem> billItems) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for billItemsToBundleForOpd — see lower::lir's module docs");
    }

    private void updateRow(ReportTemplateRow row, long count, double total, double hospitalFee, double discount, double professionalFee, double netTotal) {
        if (row.getItemCount() == null) {
            row.setItemCount(0L);
        }
        if (row.getItemTotal() == null) {
            row.setItemTotal(0.0);
        }
        if (row.getItemHospitalFee() == null) {
            row.setItemHospitalFee(0.0);
        }
        if (row.getItemDiscountAmount() == null) {
            row.setItemDiscountAmount(0.0);
        }
        if (row.getItemProfessionalFee() == null) {
            row.setItemProfessionalFee(0.0);
        }
        if (row.getItemNetTotal() == null) {
            row.setItemNetTotal(0.0);
        }

        row.setItemCount(row.getItemCount() + count);
        row.setItemTotal(row.getItemTotal() + total);
        row.setItemHospitalFee(row.getItemHospitalFee() + hospitalFee);
        row.setItemDiscountAmount(row.getItemDiscountAmount() + discount);
        row.setItemProfessionalFee(row.getItemProfessionalFee() + professionalFee);
        row.setItemNetTotal(row.getItemNetTotal() + netTotal);
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void generateAllCashierSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateAllCashierSummary — see lower::lir's module docs");
    }

    private String buildReportFileName(String reportName) {
        SimpleDateFormat displayDate = new SimpleDateFormat("dd-MM-yyyy");

        String from = (fromDate != null) ? displayDate.format(fromDate) : "ALL";
        String to = (toDate != null) ? displayDate.format(toDate) : "ALL";

        String inst = (institution != null) ? institution.getName() : "All_Institutions";
        String dept = (department != null) ? department.getName() : "All_Departments";

        // Clean special characters
        inst = inst.replaceAll("[^a-zA-Z0-9]", "_");
        dept = dept.replaceAll("[^a-zA-Z0-9]", "_");

        return reportName + "_"
                + from + "_to_" + to + "_"
                + inst + "_" + dept;
    }

    public String getAllCashierSummaryExcelFileName() {
        return buildReportFileName("All_Cashier_Summary");
    }

    public String getAllCashierSummaryPdfFileName() {
        return buildReportFileName("All_Cashier_Summary");
    }

    // TODO(body: retention_unresolved_qualified_name)
    public void postProcessAllCashierSummaryExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessAllCashierSummaryExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportAllCashierSummaryToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportAllCashierSummaryToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private PdfPCell rightCell(Object value, Font font) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for rightCell — see lower::lir's module docs");
    }

    public void generateDepartmentRevenueReport() {
        Map<String, Object> parameters = new HashMap<>();
        String jpql = "SELECT new com.divudi.core.data.ReportTemplateRow("
                + "bill.toDepartment, bill.billTypeAtomic, "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cash THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Card THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.MultiplePaymentMethods THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Credit THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Staff_Welfare THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Voucher THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.IOU THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Agent THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Cheque THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.Slip THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.ewallet THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientDeposit THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.PatientPoints THEN p.paidValue ELSE 0 END), "
                + "SUM(CASE WHEN p.paymentMethod = com.divudi.core.data.PaymentMethod.OnlineSettlement THEN p.paidValue ELSE 0 END)) "
                + "FROM Payment p "
                + "JOIN p.bill bill "
                + "WHERE p.retired <> :bfr AND bill.retired <> :br ";

        parameters.put("bfr", true);
        parameters.put("br", true);

        if (institution != null) {
            jpql += "AND bill.department.institution = :ins ";
            parameters.put("ins", institution);
        }
        if (department != null) {
            jpql += "AND bill.department = :dep ";
            parameters.put("dep", department);
        }
        if (site != null) {
            jpql += "AND bill.department.site = :site ";
            parameters.put("site", site);
        }

        if (toInstitution != null) {
            jpql += "AND bill.toDepartment.institution = :ins ";
            parameters.put("ins", institution);
        }
        if (toDepartment != null) {
            jpql += "AND bill.toDepartment = :dep ";
            parameters.put("dep", department);
        }
        if (toSite != null) {
            jpql += "AND bill.toDepartment.site = :site ";
            parameters.put("site", site);
        }

        jpql += "AND p.createdAt BETWEEN :fd AND :td ";
        parameters.put("fd", fromDate);
        parameters.put("td", toDate);

        jpql += "GROUP BY bill.toDepartment, bill.billTypeAtomic";

        List<ReportTemplateRow> rs = (List<ReportTemplateRow>) paymentFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP);

        bundle = new ReportTemplateRowBundle();
        bundle.setReportTemplateRows(rs);
        bundle.calculateTotalsWithCredit();
        updateAllCashierSummaryTotalsWithConfiguration();
    }

    private void updateAllCashierSummaryTotalsWithConfiguration() {
        Map<PaymentMethod, Boolean> configuration = buildCashierCollectionConfiguration();

        allCashierCollectionIncludedMethods = configuration.entrySet().stream()
                .filter(Map.Entry::getValue)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());

        allCashierCollectionExcludedMethods = configuration.entrySet().stream()
                .filter(e -> !e.getValue())
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());

        double totalGrand = 0.0;
        double totalCollection = 0.0;

        if (bundle != null && bundle.getReportTemplateRows() != null) {
            for (ReportTemplateRow row : bundle.getReportTemplateRows()) {
                if (row == null) {
                    continue;
                }
                double rowGrand = computeGrandTotal(row);
                double rowCollection = calculateCollectionTotal(row, allCashierCollectionIncludedMethods);

                double rowExcluded = rowGrand - rowCollection;
                row.setCashierGrandTotal(rowGrand);
                row.setCashierCollectionTotal(rowCollection);
                row.setCashierExcludedTotal(rowExcluded);

                totalGrand += rowGrand;
                totalCollection += rowCollection;
            }
        }

        double totalExcluded = totalGrand - totalCollection;

        allCashierSummaryGrandTotal = totalGrand;
        allCashierSummaryCollectionTotal = totalCollection;
        allCashierSummaryExcludedTotal = totalExcluded;

        if (bundle != null) {
            bundle.setCashierGrandTotal(totalGrand);
            bundle.setCashierCollectionTotal(totalCollection);
            bundle.setCashierExcludedTotal(totalExcluded);
            bundle.setCashierCollectionPaymentMethods(allCashierCollectionIncludedMethods);
            bundle.setCashierExcludedPaymentMethods(allCashierCollectionExcludedMethods);
        }
    }

    private Map<PaymentMethod, Boolean> buildCashierCollectionConfiguration() {
        Map<PaymentMethod, Boolean> configuration = new LinkedHashMap<>();
        logger.debug("DEBUG buildCashierCollectionConfiguration: START");
        for (PaymentMethod paymentMethod : PaymentMethod.values()) {
            boolean defaultValue = defaultIncludePaymentMethodInCollection(paymentMethod);
            boolean configuredValue = defaultValue;
            if (configOptionApplicationController != null) {
                configuredValue = configOptionApplicationController.getBooleanValueByKey(
                        buildCollectionConfigurationKey(paymentMethod), defaultValue);
                if (configuredValue != defaultValue) {
                    logger.debug("DEBUG buildCashierCollectionConfiguration: " + paymentMethod + " overridden from " + defaultValue + " to " + configuredValue + " by database config");
                }
            }
            configuration.put(paymentMethod, configuredValue);
            logger.debug("DEBUG buildCashierCollectionConfiguration: " + paymentMethod + " = " + configuredValue);
        }
        logger.debug("DEBUG buildCashierCollectionConfiguration: COMPLETE");
        return configuration;
    }

    private boolean defaultIncludePaymentMethodInCollection(PaymentMethod paymentMethod) {
        if (paymentMethod == null) {
            return true;
        }
        if (paymentMethod == PaymentMethod.None) {
            return false;
        }
        // PatientDeposit should be included in collection totals, then deducted separately
        boolean result = !isDeprecatedPaymentMethod(paymentMethod);
        logger.debug("DEBUG defaultIncludePaymentMethodInCollection: " + paymentMethod + " = " + result);
        return result;
    }

    private boolean isDeprecatedPaymentMethod(PaymentMethod paymentMethod) {
        if (paymentMethod == null) {
            return false;
        }
        try {
            Field field = PaymentMethod.class.getField(paymentMethod.name());
            return field.isAnnotationPresent(Deprecated.class);
        } catch (NoSuchFieldException | SecurityException ex) {
            return false;
        }
    }

    private String buildCollectionConfigurationKey(PaymentMethod paymentMethod) {
        String label = paymentMethod != null ? paymentMethod.getLabel() : "Unknown";
        return "Include " + label + " in Collection Total";
    }

    private double getPaymentMethodValue(ReportTemplateRow row, PaymentMethod paymentMethod) {
        if (row == null || paymentMethod == null) {
            return 0.0;
        }
        switch (paymentMethod) {
            case OnCall:
                return row.getOnCallValue();
            case Cash:
                return row.getCashValue();
            case Card:
                return row.getCardValue();
            case MultiplePaymentMethods:
                return row.getMultiplePaymentMethodsValue();
            case Staff:
                return row.getStaffValue();
            case Credit:
                return row.getCreditValue();
            case Staff_Welfare:
                return row.getStaffWelfareValue();
            case Voucher:
                return row.getVoucherValue();
            case IOU:
                return row.getIouValue();
            case Agent:
                return row.getAgentValue();
            case Cheque:
                return row.getChequeValue();
            case Slip:
                return row.getSlipValue();
            case ewallet:
                return row.getEwalletValue();
            case PatientDeposit:
                return row.getPatientDepositValue();
            case PatientPoints:
                return row.getPatientPointsValue();
            case OnlineSettlement:
                return row.getOnlineSettlementValue();
            default:
                return 0.0;
        }
    }

    private double calculateCollectionTotal(ReportTemplateRow row, List<PaymentMethod> includedMethods) {
        if (row == null || includedMethods == null || includedMethods.isEmpty()) {
            return 0.0;
        }
        double total = 0.0;
        for (PaymentMethod pm : includedMethods) {
            total += getPaymentMethodValue(row, pm);
        }
        return total;
    }

    private double calculateCollectionTotal(ReportTemplateRowBundle bundle, List<PaymentMethod> methods) {
        if (bundle == null || methods == null || methods.isEmpty()) {
            return 0.0;
        }
        double total = 0.0;
        for (PaymentMethod pm : methods) {
            total += bundlePaymentMethodValue(bundle, pm);
        }
        return total;
    }

    private double computeGrandTotal(ReportTemplateRow row) {
        if (row == null) {
            return 0.0;
        }
        return ((((((((((((((row.getOnCallValue() + row.getCashValue()) + row.getCardValue()) + row.getMultiplePaymentMethodsValue()) + row.getStaffValue()) + row.getCreditValue()) + row.getStaffWelfareValue()) + row.getVoucherValue()) + row.getIouValue()) + row.getAgentValue()) + row.getChequeValue()) + row.getSlipValue()) + row.getEwalletValue()) + row.getPatientDepositValue()) + row.getPatientPointsValue()) + row.getOnlineSettlementValue();
    }

    public double rowCashierGrandTotal(ReportTemplateRow row) {
        if (row == null) {
            return 0.0;
        }
        double total = computeGrandTotal(row);
        row.setCashierGrandTotal(total);
        return total;
    }

    public double rowCashierCollectionTotal(ReportTemplateRow row) {
        if (row == null) {
            return 0.0;
        }
        ensureCollectionMethodLists();
        double total = calculateCollectionTotal(row, allCashierCollectionIncludedMethods);
        row.setCashierCollectionTotal(total);
        return total;
    }

    public double rowCashierExcludedTotal(ReportTemplateRow row) {
        if (row == null) {
            return 0.0;
        }
        double excluded = rowCashierGrandTotal(row) - rowCashierCollectionTotal(row);
        row.setCashierExcludedTotal(excluded);
        return excluded;
    }

    public double bundleCashierGrandTotal(ReportTemplateRowBundle targetBundle) {
        if (targetBundle == null) {
            return 0.0;
        }
        if (targetBundle.isCashierGrandTotalComputed()) {
            return targetBundle.getCashierGrandTotal();
        }
        double total = 0.0;
        List<ReportTemplateRow> rows = targetBundle.getReportTemplateRows();
        if (rows != null && !rows.isEmpty()) {
            for (ReportTemplateRow row : rows) {
                total += rowCashierGrandTotal(row);
            }
        } else {
            List<PaymentMethod> included = resolveCollectionMethods(targetBundle, true);
            List<PaymentMethod> excluded = resolveCollectionMethods(targetBundle, false);
            total = calculateCollectionTotal(targetBundle, included)
                    + calculateCollectionTotal(targetBundle, excluded);
        }
        targetBundle.setCashierGrandTotal(total);
        return total;
    }

    public double bundleCashierCollectionTotal(ReportTemplateRowBundle targetBundle) {
        System.out.println("DEBUG bundleCashierCollectionTotal: START - Bundle: " + (targetBundle != null ? targetBundle.toString() : "null"));

        if (targetBundle == null) {
            return 0.0;
        }

        if (targetBundle.isCashierCollectionTotalComputed()) {
            double cachedTotal = targetBundle.getCashierCollectionTotal();
            return cachedTotal;
        }

        ensureCollectionMethodLists();
        double total = 0.0;
        System.out.println("DEBUG bundleCashierCollectionTotal: Initial total = " + total);

        List<ReportTemplateRow> rows = targetBundle.getReportTemplateRows();
        System.out.println("DEBUG bundleCashierCollectionTotal: Rows count = " + (rows != null ? rows.size() : "null"));

        if (rows != null && !rows.isEmpty()) {
            System.out.println("DEBUG bundleCashierCollectionTotal: Processing rows - count: " + rows.size());
            for (ReportTemplateRow row : rows) {
                double rowTotal = calculateCollectionTotal(row, allCashierCollectionIncludedMethods);
                total += rowTotal;
            }
        } else {
            System.out.println("DEBUG bundleCashierCollectionTotal: No rows, processing bundle directly");
            List<PaymentMethod> included = resolveCollectionMethods(targetBundle, true);
            System.out.println("DEBUG bundleCashierCollectionTotal: Included payment methods count = " + (included != null ? included.size() : "null"));
            total = calculateCollectionTotal(targetBundle, included);
            if (targetBundle.getCashierCollectionPaymentMethods() == null
                    || targetBundle.getCashierCollectionPaymentMethods().isEmpty()) {
                targetBundle.setCashierCollectionPaymentMethods(new ArrayList<>(included));
            }
        }

        targetBundle.setCashierCollectionTotal(total);
        return total;
    }

    public double bundleCashierExcludedTotal(ReportTemplateRowBundle targetBundle) {
        if (targetBundle == null) {
            return 0.0;
        }
        if (targetBundle.isCashierExcludedTotalComputed()) {
            return targetBundle.getCashierExcludedTotal();
        }
        double excluded = bundleCashierGrandTotal(targetBundle) - bundleCashierCollectionTotal(targetBundle);
        if ((targetBundle.getCashierExcludedPaymentMethods() == null) || targetBundle.getCashierExcludedPaymentMethods().isEmpty()) {
            List<PaymentMethod> excludedMethods = resolveCollectionMethods(targetBundle, false);
            targetBundle.setCashierExcludedPaymentMethods(new ArrayList<>(excludedMethods));
        }
        targetBundle.setCashierExcludedTotal(excluded);
        return excluded;
    }

    public double getAllCashierSummaryGrandTotal() {
        double total = 0.0;
        if (bundle != null && bundle.getReportTemplateRows() != null) {
            for (ReportTemplateRow row : bundle.getReportTemplateRows()) {
                total += rowCashierGrandTotal(row);
            }
        }
        allCashierSummaryGrandTotal = total;
        if (bundle != null) {
            bundle.setCashierGrandTotal(total);
        }
        return total;
    }

    public double getAllCashierSummaryCollectionTotal() {
        ensureCollectionMethodLists();
        double total = 0.0;
        if (bundle != null && bundle.getReportTemplateRows() != null) {
            for (ReportTemplateRow row : bundle.getReportTemplateRows()) {
                total += rowCashierCollectionTotal(row);
            }
        }
        allCashierSummaryCollectionTotal = total;
        if (bundle != null) {
            bundle.setCashierCollectionTotal(total);
        }
        return total;
    }

    public double getAllCashierSummaryExcludedTotal() {
        double excluded = getAllCashierSummaryGrandTotal() - getAllCashierSummaryCollectionTotal();
        allCashierSummaryExcludedTotal = excluded;
        if (bundle != null) {
            bundle.setCashierExcludedTotal(excluded);
        }
        return excluded;
    }

    private void ensureCollectionMethodLists() {
        if (allCashierCollectionIncludedMethods != null && !allCashierCollectionIncludedMethods.isEmpty()) {
            return;
        }
        Map<PaymentMethod, Boolean> configuration = buildCashierCollectionConfiguration();
        allCashierCollectionIncludedMethods = configuration.entrySet().stream()
                .filter(Map.Entry::getValue)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());
        allCashierCollectionExcludedMethods = configuration.entrySet().stream()
                .filter(e -> !e.getValue())
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());
    }

    private List<PaymentMethod> resolveCollectionMethods(ReportTemplateRowBundle targetBundle, boolean included) {
        List<PaymentMethod> fromBundle = null;
        if (targetBundle != null) {
            fromBundle = included ? targetBundle.getCashierCollectionPaymentMethods() : targetBundle.getCashierExcludedPaymentMethods();
        }
        if (fromBundle != null && !fromBundle.isEmpty()) {
            return new ArrayList<>(fromBundle);
        }
        ensureCollectionMethodLists();
        return new ArrayList<>(included ? allCashierCollectionIncludedMethods : allCashierCollectionExcludedMethods);
    }

    private List<PaymentMethod> filterCollectionMethodsByValue(List<PaymentMethod> methods, ReportTemplateRowBundle targetBundle) {
        if (methods == null || methods.isEmpty()) {
            return Collections.emptyList();
        }
        return methods.stream()
                .filter(pm -> Math.abs(bundlePaymentMethodValue(targetBundle, pm)) > 0.0001)
                .collect(Collectors.toList());
    }

    private List<PaymentMethod> buildPharmacyCollectionPaymentMethods(List<PaymentMethod> baseNonCreditMethods) {
        if (baseNonCreditMethods != null) {
            return new ArrayList<>(baseNonCreditMethods);
        }
        return new ArrayList<>();
    }

    public double bundlePaymentMethodValue(ReportTemplateRowBundle targetBundle, PaymentMethod paymentMethod) {
        if (targetBundle == null || paymentMethod == null) {
            return 0.0;
        }
        switch (paymentMethod) {
            case OnCall:
                return targetBundle.getOnCallValue();
            case Cash:
                return targetBundle.getCashValue();
            case Card:
                return targetBundle.getCardValue();
            case MultiplePaymentMethods:
                return targetBundle.getMultiplePaymentMethodsValue();
            case Staff:
                return targetBundle.getStaffValue();
            case Credit:
                return targetBundle.getCreditValue();
            case Staff_Welfare:
                return targetBundle.getStaffWelfareValue();
            case Voucher:
                return targetBundle.getVoucherValue();
            case IOU:
                return targetBundle.getIouValue();
            case Agent:
                return targetBundle.getAgentValue();
            case Cheque:
                return targetBundle.getChequeValue();
            case Slip:
                return targetBundle.getSlipValue();
            case ewallet:
                return targetBundle.getEwalletValue();
            case PatientDeposit:
                return targetBundle.getPatientDepositValue();
            case PatientPoints:
                return targetBundle.getPatientPointsValue();
            case OnlineSettlement:
                return targetBundle.getOnlineSettlementValue();
            default:
                return 0.0;
        }
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void generateTotalCashierSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateTotalCashierSummary — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:trackReportExecution)
    public void generateShiftStartEndSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateShiftStartEndSummary — see lower::lir's module docs");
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

    public Date getAppointmentToDate() {
        if (appointmentToDate == null) {
            appointmentToDate = CommonFunctions.getEndOfDay(new Date());
        }
        return appointmentToDate;
    }

    public void setAppointmentToDate(Date toDate) {
        this.appointmentToDate = toDate;
    }

    public Date getAppointmentFromDate() {
        if (appointmentFromDate == null) {
            appointmentFromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return appointmentFromDate;
    }

    public void setAppointmentFromDate(Date fromDate) {
        this.appointmentFromDate = fromDate;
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

    public List<PharmacyBhtIssueRequestDTO> getBhtIssueRequestRows() {
        return bhtIssueRequestRows;
    }

    public void setBhtIssueRequestRows(List<PharmacyBhtIssueRequestDTO> bhtIssueRequestRows) {
        this.bhtIssueRequestRows = bhtIssueRequestRows;
    }

    public List<Bill> getFilteredBills() {
        return filteredBills;
    }

    public void setFilteredBills(List<Bill> filteredBills) {
        this.filteredBills = filteredBills;
    }

    public List<BillListReportDTO> getBillListReportDtos() {
        return billListReportDtos;
    }

    public void setBillListReportDtos(List<BillListReportDTO> billListReportDtos) {
        this.billListReportDtos = billListReportDtos;
    }

    public List<PharmacyPreBillSearchDTO> getPreBillSearchDtos() {
        return preBillSearchDtos;
    }

    public void setPreBillSearchDtos(List<PharmacyPreBillSearchDTO> preBillSearchDtos) {
        this.preBillSearchDtos = preBillSearchDtos;
    }

    public List<PharmacyCashierPreBillSearchDTO> getCashierPreBillSearchDtos() {
        return cashierPreBillSearchDtos;
    }

    public void setCashierPreBillSearchDtos(List<PharmacyCashierPreBillSearchDTO> cashierPreBillSearchDtos) {
        this.cashierPreBillSearchDtos = cashierPreBillSearchDtos;
    }

    public Map<Long, List<PharmacyPreBillSearchDTO>> getReturnBillsByParentBillId() {
        if (returnBillsByParentBillId == null) {
            returnBillsByParentBillId = new HashMap<>();
        }
        return returnBillsByParentBillId;
    }

    public void setReturnBillsByParentBillId(Map<Long, List<PharmacyPreBillSearchDTO>> returnBillsByParentBillId) {
        this.returnBillsByParentBillId = returnBillsByParentBillId;
    }

    public List<PharmacyTransferRequestListDTO> getTransferRequestDtos() {
        return transferRequestDtos;
    }

    public void setTransferRequestDtos(List<PharmacyTransferRequestListDTO> transferRequestDtos) {
        this.transferRequestDtos = transferRequestDtos;
    }

    public List<PharmacyTransferRequestListDTO> getTransferRequestApprovalSearchDtos() {
        return transferRequestApprovalSearchDtos;
    }

    public void setTransferRequestApprovalSearchDtos(List<PharmacyTransferRequestListDTO> transferRequestApprovalSearchDtos) {
        this.transferRequestApprovalSearchDtos = transferRequestApprovalSearchDtos;
    }

    public List<PharmacyTransferRequestListDTO> getTransferRequestsToApproveDtos() {
        return transferRequestsToApproveDtos;
    }

    public void setTransferRequestsToApproveDtos(List<PharmacyTransferRequestListDTO> transferRequestsToApproveDtos) {
        this.transferRequestsToApproveDtos = transferRequestsToApproveDtos;
    }

    public List<PharmacyTransferIssuedListDTO> getTransferIssuedListDtos() {
        return transferIssuedListDtos;
    }

    public void setTransferIssuedListDtos(List<PharmacyTransferIssuedListDTO> transferIssuedListDtos) {
        this.transferIssuedListDtos = transferIssuedListDtos;
    }

    public List<PharmacyItemPurchaseDTO> getDisposalIssueBillDtos() {
        return disposalIssueBillDtos;
    }

    public void setDisposalIssueBillDtos(List<PharmacyItemPurchaseDTO> disposalIssueBillDtos) {
        this.disposalIssueBillDtos = disposalIssueBillDtos;
    }

    public List<PharmacyItemPurchaseDTO> getDisposalIssueBillItemDtos() {
        return disposalIssueBillItemDtos;
    }

    public void setDisposalIssueBillItemDtos(List<PharmacyItemPurchaseDTO> disposalIssueBillItemDtos) {
        this.disposalIssueBillItemDtos = disposalIssueBillItemDtos;
    }

    public List<PharmacyAdjustmentBillItemDTO> getPharmacyAdjustmentBillItemDtos() {
        return pharmacyAdjustmentBillItemDtos;
    }

    public void setPharmacyAdjustmentBillItemDtos(List<PharmacyAdjustmentBillItemDTO> pharmacyAdjustmentBillItemDtos) {
        this.pharmacyAdjustmentBillItemDtos = pharmacyAdjustmentBillItemDtos;
    }

    public List<PharmacyPurchaseOrderDTO> getPharmacyPurchaseOrderDtos() {
        return pharmacyPurchaseOrderDtos;
    }

    public void setPharmacyPurchaseOrderDtos(List<PharmacyPurchaseOrderDTO> pharmacyPurchaseOrderDtos) {
        this.pharmacyPurchaseOrderDtos = pharmacyPurchaseOrderDtos;
    }

    public Long getSelectedRequestId() {
        return selectedRequestId;
    }

    public void setSelectedRequestId(Long selectedRequestId) {
        this.selectedRequestId = selectedRequestId;
        if (selectedRequestId != null) {
            this.selectedRequest = billFacade.find(selectedRequestId);
        } else {
            this.selectedRequest = null;
        }
    }

    public Bill getSelectedRequest() {
        return selectedRequest;
    }

    public void setSelectedRequest(Bill selectedRequest) {
        this.selectedRequest = selectedRequest;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public List<BillFee> getBillFees() {
        return billFees;
    }

    public void setBillFees(List<BillFee> billFees) {
        this.billFees = billFees;
    }

    public List<PatientInvestigation> getPatientInvestigations() {
        return patientInvestigations;
    }

    public void setPatientInvestigations(List<PatientInvestigation> patientInvestigations) {
        this.patientInvestigations = patientInvestigations;
    }

    public PatientInvestigationFacade getPatientInvestigationFacade() {
        return patientInvestigationFacade;
    }

    public void setPatientInvestigationFacade(PatientInvestigationFacade patientInvestigationFacade) {
        this.patientInvestigationFacade = patientInvestigationFacade;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public int getMaxResult() {
        return maxResult;
    }

    public void setMaxResult(int maxResult) {
        this.maxResult = maxResult;
    }

    public List<Bill> getSelectedBills() {
        if (selectedBills == null) {
            selectedBills = new ArrayList<>();
        }
        return selectedBills;
    }

    public void setSelectedBills(List<Bill> selectedBills) {
        this.selectedBills = selectedBills;
    }

    public PharmacyBean getPharmacyBean() {
        return pharmacyBean;
    }

    public void setPharmacyBean(PharmacyBean pharmacyBean) {
        this.pharmacyBean = pharmacyBean;
    }

    public BillType getBillType() {
        return billType;
    }

    public void setBillType(BillType billType) {
        this.billType = billType;
    }

    public TransferController getTransferController() {
        return transferController;
    }

    public void setTransferController(TransferController transferController) {
        this.transferController = transferController;
    }

    public List<PatientInvestigation> getPatientInvestigationsSigle() {
        if (patientInvestigationsSigle == null) {
            createPatientInvestigationsTableSingle();
        }
        return patientInvestigationsSigle;
    }

    public void setPatientInvestigationsSigle(List<PatientInvestigation> patientInvestigationsSigle) {
        this.patientInvestigationsSigle = patientInvestigationsSigle;
    }

    public Bill getCancellingIssueBill() {
        return cancellingIssueBill;
    }

    public void setCancellingIssueBill(Bill cancellingIssueBill) {
        this.cancellingIssueBill = cancellingIssueBill;
    }

    public double getNetTotalValue() {
        return netTotalValue;
    }

    public void setNetTotalValue(double netTotalValue) {
        this.netTotalValue = netTotalValue;
    }

    public List<BillFee> getBillFeesDone() {
        return billFeesDone;
    }

    public void setBillFeesDone(List<BillFee> billFeesDone) {
        this.billFeesDone = billFeesDone;
    }

    public Speciality getSpeciality() {
        return speciality;
    }

    public void setSpeciality(Speciality speciality) {
        this.speciality = speciality;

        // to trigger the doctor list update based on speciality change in the search criteria
        staffListBySpeciality = null;
        getstaffListBySpeciality();
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public List<Staff> completeStaffForSearchKeywordSpeciality(String query) {
        return staffController.completeStaffByNameAndSpecialityName(query, getSearchKeyword().getSpeciality());
    }

    public List<Staff> getstaffListBySpeciality() {
        if (staffListBySpeciality == null) {
            staffListBySpeciality = staffController.getSpecialityStaffOptional(speciality);
        }
        return staffListBySpeciality;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public double getDueTotal() {
        return dueTotal;
    }

    public void setDueTotal(double dueTotal) {
        this.dueTotal = dueTotal;
    }

    public double getDoneTotal() {
        return doneTotal;
    }

    public void setDoneTotal(double doneTotal) {
        this.doneTotal = doneTotal;
    }

    public double getTotalPaying() {
        return totalPaying;
    }

    public void setTotalPaying(double totalPaying) {
        this.totalPaying = totalPaying;
    }

    public List<PatientInvestigation> getUserPatientInvestigations() {
        return userPatientInvestigations;
    }

    public void setUserPatientInvestigations(List<PatientInvestigation> userPatientInvestigations) {
        this.userPatientInvestigations = userPatientInvestigations;
    }

    public double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(double netTotal) {
        this.netTotal = netTotal;
    }

    public List<Bill> getAceptPaymentBills() {
        if (aceptPaymentBills == null) {
            aceptPaymentBills = new ArrayList<>();
        }
        return aceptPaymentBills;
    }

    public void setAceptPaymentBills(List<Bill> aceptPaymentBills) {
        this.aceptPaymentBills = aceptPaymentBills;
    }

    public String getMenuBarSearchText() {
        return menuBarSearchText;
    }

    public void setMenuBarSearchText(String menuBarSearchText) {
        this.menuBarSearchText = menuBarSearchText;
    }

    public boolean isChannelingPanelVisible() {
        return channelingPanelVisible;
    }

    public void setChannelingPanelVisible(boolean channelingPanelVisible) {
        this.channelingPanelVisible = channelingPanelVisible;
    }

    public boolean isPharmacyPanelVisible() {
        return pharmacyPanelVisible;
    }

    public void setPharmacyPanelVisible(boolean pharmacyPanelVisible) {
        this.pharmacyPanelVisible = pharmacyPanelVisible;
    }

    public boolean isOpdPanelVisible() {
        return opdPanelVisible;
    }

    public void setOpdPanelVisible(boolean opdPanelVisible) {
        this.opdPanelVisible = opdPanelVisible;
    }

    public boolean isInwardPanelVisible() {
        return inwardPanelVisible;
    }

    public void setInwardPanelVisible(boolean inwardPanelVisible) {
        this.inwardPanelVisible = inwardPanelVisible;
    }

    public boolean isLabPanelVisile() {
        return labPanelVisile;
    }

    public void setLabPanelVisile(boolean labPanelVisile) {
        this.labPanelVisile = labPanelVisile;
    }

    public boolean isPatientPanelVisible() {
        return patientPanelVisible;
    }

    public void setPatientPanelVisible(boolean patientPanelVisible) {
        this.patientPanelVisible = patientPanelVisible;
    }

    public List<Bill> getChannellingBills() {
        return channellingBills;
    }

    public void setChannellingBills(List<Bill> channellingBills) {
        this.channellingBills = channellingBills;
    }

    public List<Bill> getOpdBills() {
        return opdBills;
    }

    public void setOpdBills(List<Bill> opdBills) {
        this.opdBills = opdBills;
    }

    public List<Bill> getPharmacyBills() {
        return pharmacyBills;
    }

    public void setPharmacyBills(List<Bill> pharmacyBills) {
        this.pharmacyBills = pharmacyBills;
    }

    public List<Admission> getAdmissions() {
        return admissions;
    }

    public void setAdmissions(List<Admission> admissions) {
        this.admissions = admissions;
    }

    public List<PatientInvestigation> getPis() {
        return pis;
    }

    public void setPis(List<PatientInvestigation> pis) {
        this.pis = pis;
    }

    public List<Patient> getPatients() {
        return patients;
    }

    public void setPatients(List<Patient> patients) {
        this.patients = patients;
    }

    public List<BillSession> getBillSessions() {
        return billSessions;
    }

    public void setBillSessions(List<BillSession> billSessions) {
        this.billSessions = billSessions;
    }

    public BillSession getSelectedBillSession() {
        return selectedBillSession;
    }

    public void setSelectedBillSession(BillSession selectedBillSession) {
        this.selectedBillSession = selectedBillSession;
    }

    public List<String> getTelephoneNumbers() {
        return telephoneNumbers;
    }

    public void setTelephoneNumbers(List<String> telephoneNumbers) {
        this.telephoneNumbers = telephoneNumbers;
    }

    public List<String> getSelectedTelephoneNumbers() {
        return selectedTelephoneNumbers;
    }

    public void setSelectedTelephoneNumbers(List<String> selectedTelephoneNumbers) {
        this.selectedTelephoneNumbers = selectedTelephoneNumbers;
    }

    public boolean isPaginator() {
        return paginator;
    }

    public void setPaginator(boolean paginator) {
        this.paginator = paginator;
    }

    public int getRows() {
        return rows;
    }

    public void setRows(int rows) {
        this.rows = rows;
    }

    public String getSmsText() {
        return smsText;
    }

    public void setSmsText(String smsText) {
        this.smsText = smsText;
    }

    public String getUniqueSmsText() {
        return uniqueSmsText;
    }

    public void setUniqueSmsText(String uniqueSmsText) {
        this.uniqueSmsText = uniqueSmsText;
    }

    public ReportKeyWord getReportKeyWord() {
        if (reportKeyWord == null) {
            reportKeyWord = new ReportKeyWord();
        }
        return reportKeyWord;
    }

    public void setReportKeyWord(ReportKeyWord reportKeyWord) {
        this.reportKeyWord = reportKeyWord;
    }

    public StockFacade getStockFacade() {
        return stockFacade;
    }

    public void setStockFacade(StockFacade stockFacade) {
        this.stockFacade = stockFacade;
    }

    public List<PharmacyAdjustmentRow> getPharmacyAdjustmentRows() {
        return pharmacyAdjustmentRows;
    }

    public void setPharmacyAdjustmentRows(List<PharmacyAdjustmentRow> pharmacyAdjustmentRows) {
        this.pharmacyAdjustmentRows = pharmacyAdjustmentRows;
    }

    // TODO(body: retention_calls_stubbed_member:appendExcelPrintedByFooter)
    public void postProcessXLSStockTakingNew(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessXLSStockTakingNew — see lower::lir's module docs");
    }

    // getFileBillsAndBillItemsForDownload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public String navigateBack() {
        return backLink;
    }

    public List<BillTypeAtomic> prepareDistinctBillTypeAtomic() {
        String jpql = "SELECT DISTINCT b.billTypeAtomic FROM Bill b JOIN b.payments p";
        List<?> results = billFacade.findLightsByJpql(jpql);
        List<BillTypeAtomic> billTypeAtomics = new ArrayList<>();

        for (Object result : results) {
            if (result instanceof BillTypeAtomic) {
                billTypeAtomics.add((BillTypeAtomic) result);
            }
        }

        return billTypeAtomics;
    }

    // getFileForBillsAndBillItemsForDownload() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_legacy_framework_type)
    public void createBillsBillItemsList(Set<Bill> bills, List<BillItem> billItems) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createBillsBillItemsList — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createBillsBillItemsList)
    public void prepareDataBillsAndBillItemsDownload(boolean old) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareDataBillsAndBillItemsDownload — see lower::lir's module docs");
    }

    // getBundleAsPdf() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getDailyReturnBundleAsPdf() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getWhtReportAsPdf() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getOpdProfessionalFeePaymentsAsPdf() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getOpdProfessionalPaymentsAsPdf() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getShiftEndSummaryReportAsPdf() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getWhtReportAsExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getOpdProfessionalFeePaymentsAsExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getOpdProfessionalPaymentsAsExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getDailyReturnBundleAsExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getBundleAsExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public void directPurchaseOrderSearch() {
        bills = null;
        Map<String, Object> m = new HashMap<>();
        String jpql = "SELECT b FROM Bill b WHERE b.retired = false AND b.billType = :bTp " + "AND b.createdAt BETWEEN :fromDate AND :toDate";
        m.put("bTp", BillType.StorePurchase);
        m.put("fromDate", getFromDate());
        m.put("toDate", getToDate());
        bills = billFacade.findByJpql(jpql, m);
    }

    // TODO(body: retention_calls_stubbed_member:createBillsBillItemsList)
    public void prepareDataBillsAndBillItemsDownload() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareDataBillsAndBillItemsDownload — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTableByKeyword)
    public void searchOpdBillsWithIndications() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchOpdBillsWithIndications — see lower::lir's module docs");
    }

    private Map<String, Object> redactPiiFromParameters(Map<String, Object> parameters) {
        if (parameters == null) {
            return null;
        }

        Map<String, Object> redacted = new HashMap<>();
        Set<String> sensitiveKeys = new HashSet<>(Arrays.asList(
                "patient", "person", "phone", "nic", "stf", "staffname",
                "patientname", "personname", "name", "email", "address"
        ));

        for (Map.Entry<String, Object> entry : parameters.entrySet()) {
            String key = entry.getKey().toLowerCase();
            if (sensitiveKeys.stream().anyMatch(key::contains)) {
                redacted.put(entry.getKey(), "***");
            } else {
                redacted.put(entry.getKey(), entry.getValue());
            }
        }
        return redacted;
    }

    public String navigateToRequestListAndRefresh() {
        createRequestTableDto();
        return "pharmacy_transfer_request_list";
    }

    public void createTableByKeywordForPharmacyDisposalIssue() {
        bills = new ArrayList<>();
        if (sessionController.getDepartment() == null) {
            JsfUtil.addErrorMessage("Please select a department");
            return;
        }

        Map<String, Object> params = new HashMap<>();
        String jpql = "SELECT b FROM Bill b "
                + "WHERE b.retired = :retired "
                + "AND b.billTypeAtomic = :billTypeAtomic "
                + "AND b.department = :department "
                + "AND b.createdAt BETWEEN :fromDate AND :toDate "
                + "AND (b.cancelled = :cancelled OR b.cancelled IS NULL) ";

        params.put("retired", false);
        params.put("billTypeAtomic", BillTypeAtomic.PHARMACY_DISPOSAL_ISSUE);
        params.put("department", sessionController.getDepartment());
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);
        params.put("cancelled", false);

        jpql += "ORDER BY b.createdAt DESC";

        try {
            bills = billFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP, 1000);
            if (bills == null) {
                bills = new ArrayList<>();
            }
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error searching disposal issue bills: " + e.getMessage());
            bills = new ArrayList<>();
        }
    }

    // getShiftEndSummaryReportAsExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public String getSearchTypeAsString() {
        if (searchType == null) {
            return "All";
        }

        switch (searchType) {
            case "op":
                return "Outpatients";
            case "ip":
                return "In Patients";
            case "ch":
                return "Channelling";
            default:
                return "All";
        }
    }

    public Map<String, Object> getFiltersForWhtReport() {
        Map<String, Object> params = new LinkedHashMap<>();
        String dateTimeFormat = sessionController.getApplicationPreference().getLongDateTimeFormat();
        String formattedFromDate = fromDate != null ? new SimpleDateFormat(dateTimeFormat).format(fromDate) : "Not available";
        String formattedToDate = toDate != null ? new SimpleDateFormat(dateTimeFormat).format(toDate) : "Not available";

        params.put("From Date", formattedFromDate);
        params.put("To Date", formattedToDate);
        params.put("Institution", institution != null ? institution.getName() : "All Institutions");
        params.put("Site", site != null ? site.getName() : "All Sites");
        params.put("Department", department != null ? department.getName() : "All Departments");
        params.put("Speciality", speciality != null ? speciality.getName() : "All Specialities");
        params.put("Staff", staff != null && staff.getPerson() != null && staff.getPerson().getNameWithTitle() != null ? staff.getPerson().getNameWithTitle() : "All Staff");
        params.put("Visit Type", getSearchTypeAsString());

        return params;
    }

    private Map<String, Object> getFiltersForOpdProfessionalFeePaymentsReport() {
        Map<String, Object> params = new LinkedHashMap<>();
        String dateTimeFormat = sessionController.getApplicationPreference().getLongDateTimeFormat();
        String formattedFromDate = fromDate != null ? new SimpleDateFormat(dateTimeFormat).format(fromDate) : "Not available";
        String formattedToDate = toDate != null ? new SimpleDateFormat(dateTimeFormat).format(toDate) : "Not available";

        params.put("From Date", formattedFromDate);
        params.put("To Date", formattedToDate);
        params.put("Institution", institution != null ? institution.getName() : "All Institutions");
        params.put("Site", site != null ? site.getName() : "All Sites");
        params.put("Department", department != null ? department.getName() : "All Departments");
        params.put("Category", category != null ? category.getName() : "All");
        params.put("Item", item != null && item.getName() != null ? item.getName() : "All");
        params.put("MRN", (mrnNo != null && !mrnNo.isEmpty()) ? mrnNo : "All");
        params.put("Speciality", speciality != null ? speciality.getName() : "All");
        params.put("Doctor", staff != null && staff.getPerson() != null && staff.getPerson().getNameWithTitle() != null ? staff.getPerson().getNameWithTitle() : "All");

        return params;
    }

    private Map<String, Object> getFiltersForOpdProfessionalPaymentsReport() {
        Map<String, Object> params = new LinkedHashMap<>();
        String dateTimeFormat = sessionController.getApplicationPreference().getLongDateTimeFormat();
        String formattedFromDate = fromDate != null ? new SimpleDateFormat(dateTimeFormat).format(fromDate) : "Not available";
        String formattedToDate = toDate != null ? new SimpleDateFormat(dateTimeFormat).format(toDate) : "Not available";

        params.put("From Date", formattedFromDate);
        params.put("To Date", formattedToDate);
        params.put("Institution", institution != null ? institution.getName() : "All Institutions");
        params.put("Site", site != null ? site.getName() : "All Sites");
        params.put("Department", department != null ? department.getName() : "All Departments");
        params.put("Category", category != null ? category.getName() : "All");
        params.put("Item", item != null && item.getName() != null ? item.getName() : "All");
        params.put("Speciality", speciality != null ? speciality.getName() : "All");
        params.put("Doctor", staff != null && staff.getPerson() != null && staff.getPerson().getNameWithTitle() != null ? staff.getPerson().getNameWithTitle() : "All");

        return params;
    }

    public Map<String, Object> getFiltersForShiftEndSummaryReport() {
        Map<String, Object> params = new LinkedHashMap<>();
        String dateTimeFormat = sessionController.getApplicationPreference().getLongDateTimeFormat();
        String formattedFromDate = fromDate != null ? new SimpleDateFormat(dateTimeFormat).format(fromDate) : "Not available";
        String formattedToDate = toDate != null ? new SimpleDateFormat(dateTimeFormat).format(toDate) : "Not available";

        params.put("From Date", formattedFromDate);
        params.put("To Date", formattedToDate);
        params.put("User", (webUser != null && webUser.getWebUserPerson() != null) ? webUser.getWebUserPerson().getName() : "All");
        params.put("Institution", institution != null ? institution.getName() : "All Institutions");
        params.put("Site", site != null ? site.getName() : "All Sites");
        params.put("Department", department != null ? department.getName() : "All Departments");

        return params;
    }

    public String getDateBasis() {
        return dateBasis;
    }

    public void setDateBasis(String dateBasis) {
        this.dateBasis = dateBasis;
    }

    private Map<String, Object> getFiltersForChannelIncomeReport() {
        Map<String, Object> params = new LinkedHashMap<>();
        SimpleDateFormat dateFormat = new SimpleDateFormat(sessionController.getApplicationPreference().getLongDateTimeFormat());

        if (filterChannelBillsByBilledDate) {
            params.put("Billed From", fromDate);
            params.put("Billed To", toDate);
        }
        if (filterChannelBillsByAppointmentDate) {
            params.put("Appointment From", appointmentFromDate);
            params.put("Appointment To", appointmentToDate);
        }

        params.put("Institution", institution != null ? institution.getName() : "All Institutions");
        params.put("Department", department != null ? department.getName() : "All Departments");
        params.put("Speciality", speciality != null ? speciality.getName() : "All");
        params.put("Doctor", staff != null && staff.getPerson() != null && staff.getPerson().getNameWithTitle() != null ? staff.getPerson().getNameWithTitle() : "All");
        params.put("User", webUser != null ? webUser.getName() : "All");
        params.put("Booking Type", getChannelIncomeBookingTypeAsString());
        params.put("Payment Method", paymentMethod != null ? paymentMethod.getLabel() : "All");

        return params;
    }

    private String getChannelIncomeBookingTypeAsString() {
        String bt = "";

        if (bookingType == null || bookingType.isEmpty()) {
            bt = "All Bills";
            return bt;
        }

        switch (bookingType) {
            case "Online Bookings":
                bt = "Online Bookings";
                break;
            case "System Bookings":
                bt = "System Bookings (With Agent Bookings)";
                break;
            case "Agent Bookings":
                bt = "Agent Bookings";
                break;
            default:
                bt = "All Bills";
                break;
        }

        return bt;
    }

    private Map<String, Object> getFiltersForChannelBillSearch() {
        Map<String, Object> params = new LinkedHashMap<>();

        if (filterChannelBillsByAppointmentDate) {
            params.put("Filtered By", "Appointment Date");
        } else {
            params.put("Filtered By", "Bill Date");
        }
        params.put("From Date", fromDate);
        params.put("To Date", toDate);
        if (searchKeyword != null) {
            params.put("Bill No", searchKeyword.getBillNo() != null && !searchKeyword.getBillNo().trim().isEmpty() ? searchKeyword.getBillNo() : "All");
            params.put("Name", searchKeyword.getPatientName() != null && !searchKeyword.getPatientName().trim().isEmpty() ? searchKeyword.getPatientName() : "All");
            params.put("Phone", searchKeyword.getPatientPhone() != null && !searchKeyword.getPatientPhone().trim().isEmpty() ? searchKeyword.getPatientPhone() : "All");
            params.put("Total", searchKeyword.getTotal() != null ? searchKeyword.getTotal() : "All");
            params.put("Net Total", searchKeyword.getNetTotal() != null ? searchKeyword.getNetTotal() : "All");
        }
        params.put("Consultant", staff != null && staff.getPerson() != null && staff.getPerson().getNameWithTitle() != null ? staff.getPerson().getNameWithTitle() : "All");
        params.put("Speciality", speciality != null ? speciality.getName() : "All");

        return params;
    }

    private Map<String, Object> getFiltersForOpdBillSearch() {
        Map<String, Object> params = new LinkedHashMap<>();

        params.put("From Date", fromDate);
        params.put("To Date", toDate);
        params.put("Logged Department Only", showLoggedDepartmentOnly);
        if (searchKeyword != null) {
            params.put("Bill No", searchKeyword.getBillNo() != null && !searchKeyword.getBillNo().trim().isEmpty() ? searchKeyword.getBillNo() : "All");
            params.put("MRN No", searchKeyword.getCode() != null && !searchKeyword.getCode().trim().isEmpty() ? searchKeyword.getCode() : "All");
            params.put("Name", searchKeyword.getPatientName() != null && !searchKeyword.getPatientName().trim().isEmpty() ? searchKeyword.getPatientName() : "All");
            params.put("Phone", searchKeyword.getPatientPhone() != null && !searchKeyword.getPatientPhone().trim().isEmpty() ? searchKeyword.getPatientPhone() : "All");
            params.put("Total", searchKeyword.getTotal() != null ? searchKeyword.getTotal() : "All");
            params.put("Net Total", searchKeyword.getNetTotal() != null ? searchKeyword.getNetTotal() : "All");
        }
        params.put("From Institution", fromInstitution != null ? fromInstitution.getName() : "All Institutions");
        params.put("From Department", fromDepartment != null ? fromDepartment.getName() : "All Departments");
        params.put("To Institution", toInstitution != null ? toInstitution.getName() : "All Institutions");
        params.put("To Department", toDepartment != null ? toDepartment.getName() : "All Departments");

        return params;
    }

    public ChannelBillSearch getChannelBillSearchReport() {
        String fileName = "Channel_Bills";
        String dates;
        if (channelBillsSearchCriteria != null && channelBillsSearchCriteria.get("From Date") instanceof Date && channelBillsSearchCriteria.get("To Date") instanceof Date) {
            dates = CommonFunctions.dateRangeForFileName((Date) channelBillsSearchCriteria.get("From Date"), (Date) channelBillsSearchCriteria.get("To Date"), sessionController.getApplicationPreference().getLongDateFormat());
        } else {
            dates = CommonFunctions.dateRangeForFileName(fromDate, toDate, sessionController.getApplicationPreference().getLongDateFormat());
        }

        if (dates != null && !dates.isEmpty()) {
            fileName += "_" + dates;
        }
        String institutionName = "";
        String userName = "";
        if (sessionController != null && sessionController.getLoggedUser() != null) {
            if (sessionController.getLoggedUser().getInstitution() != null && sessionController.getLoggedUser().getInstitution().getName() != null) {
                institutionName = sessionController.getLoggedUser().getInstitution().getName();
            }
            if (sessionController.getLoggedUser().getName() != null) {
                userName = sessionController.getLoggedUser().getName();
            }
        }

        ChannelBillSearch oBReport = new ChannelBillSearch(fileName, institutionName, channelBillsSearchCriteria != null ? channelBillsSearchCriteria : getFiltersForChannelBillSearch(), bills, userName);

        return oBReport;
    }

    // getChannelBillsAsExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // TODO(body: retention_calls_stubbed_member:setColumnFooter)
    public ChannelIncomeReport getChannelIncomeReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getChannelIncomeReport — see lower::lir's module docs");
    }

    // getChannelIncomeReportAsPdf() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getChannelIncomeReportAsExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public OpdBillSearch getOpdBillSearchReport() {
        String fileName = "OPD_Bills";
        String dates;
        if (opdBillsSearchCriteria != null && opdBillsSearchCriteria.get("From Date") instanceof Date && opdBillsSearchCriteria.get("To Date") instanceof Date) {
            dates = CommonFunctions.dateRangeForFileName((Date) opdBillsSearchCriteria.get("From Date"), (Date) opdBillsSearchCriteria.get("To Date"), sessionController.getApplicationPreference().getLongDateFormat());
        } else {
            dates = CommonFunctions.dateRangeForFileName(fromDate, toDate, sessionController.getApplicationPreference().getLongDateFormat());
        }
        if (dates != null && !dates.isEmpty()) {
            fileName += "_" + dates;
        }
        String institutionName = "";
        String userName = "";
        if (sessionController != null && sessionController.getLoggedUser() != null) {
            if (sessionController.getLoggedUser().getInstitution() != null && sessionController.getLoggedUser().getInstitution().getName() != null) {
                institutionName = sessionController.getLoggedUser().getInstitution().getName();
            }
            if (sessionController.getLoggedUser().getName() != null) {
                userName = sessionController.getLoggedUser().getName();
            }
        }

        OpdBillSearch oBReport = new OpdBillSearch(fileName, institutionName, opdBillsSearchCriteria != null ? opdBillsSearchCriteria : getFiltersForOpdBillSearch(), bills, userName);

        return oBReport;
    }

    // getOpdBillsAsExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public List<ChannelIncomeDTO> getAgentBookings() {
        return this.agentBookings;
    }

    public void setAgentBookings(List<ChannelIncomeDTO> agentBookings) {
        this.agentBookings = agentBookings;
    }

    public boolean filterBySingleDate(Object value, Object filter, Locale locale) {
        if (filter == null) {
            return true;
        }
        if (value == null) {
            return false;
        }

        if (!(value instanceof Date)) {
            return false;
        }

        java.time.LocalDate filterDate;
        if (filter instanceof java.time.LocalDate) {
            filterDate = (java.time.LocalDate) filter;
        } else if (filter instanceof Date) {
            filterDate = ((Date) filter).toInstant()
                    .atZone(ZoneId.systemDefault())
                    .toLocalDate();
        } else {
            return false;
        }

        java.time.LocalDate rowDate = ((Date) value).toInstant()
                .atZone(ZoneId.systemDefault())
                .toLocalDate();

        return rowDate.equals(filterDate);
    }

    public class billsWithbill {
        Bill b;
        List<Bill> caBills;

        public Bill getB() {
            return b;
        }

        public void setB(Bill b) {
            this.b = b;
        }

        public List<Bill> getCaBills() {
            if (caBills == null) {
                caBills = new ArrayList<>();
            }
            return caBills;
        }

        public void setCaBills(List<Bill> caBills) {
            this.caBills = caBills;
        }
    }

    public class PharmacyAdjustmentRow {

        public PharmacyAdjustmentRow() {
        }

        public PharmacyAdjustmentRow(Item itm, double purchaseRate, double saleRate, double befoerQty, double afterQty, double adjusetedQty, String batchNo, Date expiry) {
            this.itm = itm;
            this.purchaseRate = purchaseRate;
            this.saleRate = saleRate;
            this.befoerQty = befoerQty;
            this.afterQty = afterQty;
            this.adjusetedQty = adjusetedQty;
            this.batchNo = batchNo;
            this.expiry = expiry;
            this.adjusetedVal = adjusetedQty * purchaseRate;
            this.befoerVal = befoerQty * purchaseRate;
            this.afterVal = afterQty * purchaseRate;
        }
        Item itm;
        double purchaseRate;
        double saleRate;
        double befoerQty;
        double afterQty;
        double adjusetedQty;
        double befoerVal;
        double afterVal;
        double adjusetedVal;
        String batchNo;
        Date expiry;

        public Item getItm() {
            return itm;
        }

        public void setItm(Item itm) {
            this.itm = itm;
        }

        public double getPurchaseRate() {
            return purchaseRate;
        }

        public void setPurchaseRate(double purchaseRate) {
            this.purchaseRate = purchaseRate;
        }

        public double getSaleRate() {
            return saleRate;
        }

        public void setSaleRate(double saleRate) {
            this.saleRate = saleRate;
        }

        public double getBefoerQty() {
            return befoerQty;
        }

        public void setBefoerQty(double befoerQty) {
            this.befoerQty = befoerQty;
        }

        public double getAfterQty() {
            return afterQty;
        }

        public void setAfterQty(double afterQty) {
            this.afterQty = afterQty;
        }

        public double getAdjusetedQty() {
            return adjusetedQty;
        }

        public void setAdjusetedQty(double adjusetedQty) {
            this.adjusetedQty = adjusetedQty;
        }

        public String getBatchNo() {
            return batchNo;
        }

        public void setBatchNo(String batchNo) {
            this.batchNo = batchNo;
        }

        public Date getExpiry() {
            return expiry;
        }

        public void setExpiry(Date expiry) {
            this.expiry = expiry;
        }

        public double getBefoerVal() {
            return befoerVal;
        }

        public void setBefoerVal(double befoerVal) {
            this.befoerVal = befoerVal;
        }

        public double getAfterVal() {
            return afterVal;
        }

        public void setAfterVal(double afterVal) {
            this.afterVal = afterVal;
        }

        public double getAdjusetedVal() {
            return adjusetedVal;
        }

        public void setAdjusetedVal(double adjusetedVal) {
            this.adjusetedVal = adjusetedVal;
        }
    }
}
