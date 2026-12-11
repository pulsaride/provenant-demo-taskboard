package com.divudi.adapters.out.legacy.bean.opd;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.BillBeanController; import com.divudi.bean.common.BillSearch; import com.divudi.bean.common.ConfigOptionApplicationController; import com.divudi.bean.common.DepartmentController; import com.divudi.bean.common.EnumController; import com.divudi.bean.common.ExcelController; import com.divudi.adapters.out.legacy.bean.common.OpdPreSettleController; import com.divudi.adapters.out.legacy.bean.common.PdfController; import com.divudi.adapters.out.legacy.bean.common.ReportTimerController; import com.divudi.bean.common.SessionController; import com.divudi.adapters.out.legacy.bean.common.TokenController; import com.divudi.adapters.out.legacy.bean.common.TransferController; import com.divudi.bean.common.WebUserController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyBillSearch; import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyPreSettleController; import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacySaleBhtController;

import static com.divudi.core.data.PaymentMethod.Card;
import static com.divudi.core.data.PaymentMethod.Cash;
import static com.divudi.core.data.PaymentMethod.Credit;
import static com.divudi.core.data.PaymentMethod.OnlineSettlement;

import com.divudi.adapters.out.legacy.bean.cashTransaction.CashBookEntryController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerEntryController;
import com.divudi.bean.channel.ChannelSearchController;
import com.divudi.adapters.out.legacy.bean.channel.analytics.ReportTemplateController;
import com.divudi.adapters.out.legacy.bean.inward.AdmissionTypeController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.BillCategory;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.adapters.out.legacy.core.data.BillItemReportBundle;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.adapters.out.legacy.core.data.HospitalDoctorFeeBundle;
import com.divudi.core.data.IncomeBundle;
import com.divudi.core.data.IncomeRow;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.core.data.dto.BillItemDTO;
import com.divudi.core.data.dto.BillItemReportDTO;
import com.divudi.core.data.dto.HospitalDoctorFeeReportDTO;
import com.divudi.core.data.dto.LabDailySummaryDTO;
import com.divudi.core.data.dto.OpdIncomeReportDTO;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.adapters.out.legacy.core.data.pharmacy.DailyStockBalanceReport;
import com.divudi.core.data.reports.CommonReports;
import com.divudi.core.data.reports.LaboratoryReport;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.DrawerFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.StockHistoryService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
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

// TODO(field: ui_component_library_type_not_emitted: downloadingExcel: StreamedContent)
// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class OpdReportController implements Serializable {

    public OpdReportController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private BillFacade billFacade;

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
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private DrawerFacade drawerFacade;

    @Autowired
    @Lazy
    private BillService billService;

    @Autowired
    @Lazy
    StockHistoryService stockHistoryService;

    @Inject
    private BillBeanController billBean;

    @Inject
    private SessionController sessionController;

    @Inject
    private TransferController transferController;

    @Inject
    private PharmacySaleBhtController pharmacySaleBhtController;

    @Inject
    private WebUserController webUserController;

    @Inject
    private OpdPreSettleController opdPreSettleController;

    @Inject
    private PharmacyPreSettleController pharmacyPreSettleController;

    @Inject
    private TokenController tokenController;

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
    private ReportTimerController reportTimerController;

    @Inject
    AdmissionTypeController admissionTypeController;

    @Inject
    PaymentSchemeController paymentSchemeController;

    private String visitType;

    private String methodType;

    private String searchType;

    private String reportType;

    Long rowsPerPageForScreen;

    Long rowsPerPageForPrinting;

    private String fontSizeForPrinting;

    private String fontSizeForScreen;

    private Date fromDate;

    private Date toDate;

    private List<Bill> bills;

    private double total;

    private double discount;

    private double netTotal;

    private Category category;

    private BillType billType;

    private BillTypeAtomic billTypeAtomic;

    private BillClassType billClassType;

    private PaymentMethod paymentMethod;

    private AdmissionType admissionType;

    private PaymentScheme paymentScheme;

    private List<PaymentMethod> paymentMethods;

    private WebUser webUser;

    private Staff staff;

    private Staff currentStaff;

    private Institution institution;

    private Institution creditCompany;

    private Institution dealer;

    private Institution site;

    private Institution toSite;

    private Institution fromInstitution;

    private Institution toInstitution;

    private Department department;

    private Department fromDepartment;

    private Department toDepartment;

    private Patient patient;

    private PatientEncounter patientEncounter;

    private Item item;

    private SearchKeyword searchKeyword;

    private ReportKeyWord reportKeyWord;

    private IncomeBundle bundle;

    private ReportTemplateRowBundle bundleReport;

    private List<LabDailySummaryDTO> labDailySummaryDtos;

    private List<OpdIncomeReportDTO> opdIncomeReportDtos;

    private List<HospitalDoctorFeeReportDTO> hospitalDoctorFeeReportDtos;

    private HospitalDoctorFeeBundle hospitalDoctorFeeBundle;

    private List<BillItemReportDTO> billItemReportDtos;

    private BillItemReportBundle billItemReportBundle;

    private DailyStockBalanceReport dailyStockBalanceReport;

    private int maxResult = 50;

    private int tabIndex;

    private double totalAdditionCashValue = 0.0;

    private double totalAdditionCardValue = 0.0;

    private double totalAdditionFundTransferValue = 0.0;

    private double totalAdditionCreditValue = 0.0;

    private double totalAdditionInwardCreditValue = 0.0;

    private double totalAdditionOtherValue = 0.0;

    private double totalAdditionTotalValue = 0.0;

    private double totalAdditionDiscountValue = 0.0;

    private double totalAdditionServiceChargeValue = 0.0;

    private double totalDeductionCashValue = 0.0;

    private double totalDeductionCardValue = 0.0;

    private double totalDeductionFundTransferValue = 0.0;

    private double totalDeductionCreditValue = 0.0;

    private double totalDeductionInwardCreditValue = 0.0;

    private double totalDeductionOtherValue = 0.0;

    private double totalDeductionTotalValue = 0.0;

    private double totalDeductionDiscountValue = 0.0;

    private double totalDeductionServiceChargeValue = 0.0;
    // TODO(methods_dropped_legacy_signature: getDownloadingExcel, setDownloadingExcel, getFile, setFile)

    public String navigateToOpdIncomeReport() {
        return "/opd/analytics/summary_reports/opd_income_report?faces-redirect=true";
    }

    public String navigateToOpdIncomeReportDto() {
        return "/opd/analytics/summary_reports/opd_income_report_dto.xhtml?faces-redirect=true";
    }

    public String navigateToOptimizedOpdIncomeReport() {
        return "/opd/analytics/summary_reports/opd_income_report_dto.xhtml?faces-redirect=true";
    }

    public String navigateToLegacyOpdIncomeReport() {
        return "/opd/analytics/summary_reports/opd_income_report.xhtml?faces-redirect=true";
    }

    public String navigateToOpdIncomeDailySummary() {
        return "/opd/analytics/summary_reports/opd_income_daily_summary?faces-redirect=true";
    }

    public String navigateToPatientIndicationsReport() {
        return "/reports/opd/patient_indications_report?faces-redirect=true";
    }

    public String navigateToHospitalDoctorFeeReport() {
        return "/opd/analytics/summary_reports/hospital_doctor_fee_report.xhtml?faces-redirect=true";
    }

    public String navigateToBillItemReport() {
        return "/opd/analytics/summary_reports/bill_item_report.xhtml?faces-redirect=true";
    }

    public void processDailyStockBalanceReport() {
        if (department == null) {
            JsfUtil.addErrorMessage("Please select a department");
            return;
        }
        if (fromDate == null) {
            JsfUtil.addErrorMessage("Please select a date");
            return;
        }
        dailyStockBalanceReport = new DailyStockBalanceReport();
        dailyStockBalanceReport.setDate(fromDate);
        dailyStockBalanceReport.setDepartment(department);
        dailyStockBalanceReport.setOpeningStockValue(stockHistoryService.fetchOpeningStockQuantity(department, toDate));
        dailyStockBalanceReport.setClosingStockValue(stockHistoryService.fetchClosingStockQuantity(department, toDate));
    }

    public void listBillTypes() {
        bundleReport = new ReportTemplateRowBundle();
        Map<String, Object> params = new HashMap<>();
        List<BillTypeAtomic> btas = new ArrayList<>();
        StringBuilder jpql = new StringBuilder(("select new com.divudi.core.data.ReportTemplateRow(" + "b.billType, b.billClassType, b.billTypeAtomic, count(b), sum(b.total), sum(b.discount), sum(b.netTotal))") + " from Bill b where b.retired=:ret ");
        params.put("ret", false);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_CANCELLED);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_REFUND);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEMS_AND_PAYMENTS);
        btas.add(BillTypeAtomic.PHARMACY_RETAIL_SALE_RETURN_ITEM_PAYMENTS);
        btas.add(BillTypeAtomic.PHARMACY_DIRECT_PURCHASE);
        btas.add(BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_CANCELLED);
        btas.add(BillTypeAtomic.ACCEPT_ISSUED_MEDICINE_INWARD);
        btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE);
        btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION);
        btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN);
        btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE);
        btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_CANCELLATION);
        btas.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN);
        btas.add(BillTypeAtomic.PHARMACY_GRN);
        btas.add(BillTypeAtomic.PHARMACY_GRN_CANCELLED);
        btas.add(BillTypeAtomic.PHARMACY_GRN_REFUND);
        btas.add(BillTypeAtomic.PHARMACY_GRN_RETURN);
        btas.add(BillTypeAtomic.PHARMACY_GRN_PAYMENT);
        btas.add(BillTypeAtomic.PHARMACY_GRN_PAYMENT_CANCELLED);
        params.put("btas", btas);
        jpql.append(" and b.billTypeAtomic in :btas ");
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
            params.put("dep", department);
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
        bundleReport.setReportTemplateRows(rows);
        bundleReport.calculateTotalByValues();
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

        if (department != null) {
            params.put("dep", department);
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
                case OtherBill:
                    params.put("billClassType", com.divudi.core.entity.Bill.class);
                    break;
                case BilledBill:
                    params.put("billClassType", com.divudi.core.entity.BilledBill.class);
                    break;
                case CancelledBill:
                    params.put("billClassType", com.divudi.core.entity.CancelledBill.class);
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

    // TODO(body: retention_calls_stubbed_member:setDownloadingExcel)
    public void resetAllFiltersExceptDateRange() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetAllFiltersExceptDateRange — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:resetAllFiltersExceptDateRange)
    public void resetAllFilters() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resetAllFilters — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    public void processOpdIncomeReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processOpdIncomeReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generatePaymentDetailsForBillsAndBatchBills)
    public void generateOpdIncomeReportDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateOpdIncomeReportDto — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:new HospitalDoctorFeeBundle)
    public void generateHospitalDoctorFeeReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateHospitalDoctorFeeReport — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:new BillItemReportBundle)
    public void generateBillItemReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateBillItemReport — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type)
    public void downloadHospitalDoctorFeeExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadHospitalDoctorFeeExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:generateDailyIncomeSummary)
    public void processOpdIncomeSummaryByDateDTO() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processOpdIncomeSummaryByDateDTO — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:new IncomeBundle)
    public IncomeBundle generateDailyIncomeSummary(List<BillItemDTO> uniqueBills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDailyIncomeSummary — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:new IncomeRow)
    public void populateSummaryRow() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateSummaryRow — see lower::lir's module docs");
    }

    public void analyzeMultiplePayments(IncomeRow row, Bill batchBill, double dailyCard, double dailyCash, double dailyCredit) {
        List<Payment> billPaymnets = billSearch.fetchBillPayments(batchBill);

        for (Payment p : billPaymnets) {
            if (p.getPaymentMethod() == null) {

            } else {
                switch (p.getPaymentMethod()) {
                    case Card:
                        dailyCard += p.getPaidValue();
                        break;
                    case Cash:
                        dailyCash += p.getPaidValue();
                        break;
                    case Credit:
                        dailyCredit += p.getPaidValue();
                        break;
                }
            }
        }
    }

    public List<BillTypeAtomic> getOpdAndPackageBillTypeAtomics() {
        List<BillTypeAtomic> billTypeAtomics = new ArrayList<>();
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_PAYMENT_COLLECTION_AT_CASHIER);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_REFUND);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_TO_COLLECT_PAYMENT_AT_CASHIER);
        billTypeAtomics.add(BillTypeAtomic.OPD_BILL_WITH_PAYMENT);
        billTypeAtomics.add(BillTypeAtomic.PACKAGE_OPD_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.PACKAGE_OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        billTypeAtomics.add(BillTypeAtomic.PACKAGE_OPD_BILL_PAYMENT_COLLECTION_AT_CASHIER);
        billTypeAtomics.add(BillTypeAtomic.PACKAGE_OPD_BILL_REFUND);
        billTypeAtomics.add(BillTypeAtomic.PACKAGE_OPD_BILL_TO_COLLECT_PAYMENT_AT_CASHIER);
        billTypeAtomics.add(BillTypeAtomic.PACKAGE_OPD_BILL_WITH_PAYMENT);
        return billTypeAtomics;
    }

    public List<BillTypeAtomic> getOutPatientBillTypeAtomics() {
        List<BillTypeAtomic> ccBillTypeAtomics = new ArrayList<>();
        ccBillTypeAtomics.add(BillTypeAtomic.CC_BILL);
        ccBillTypeAtomics.add(BillTypeAtomic.CC_BILL_CANCELLATION);
        ccBillTypeAtomics.add(BillTypeAtomic.CC_BILL_REFUND);
        return ccBillTypeAtomics;
    }

    public List<BillTypeAtomic> getInwardBillTypeAtomics() {
        List<BillTypeAtomic> inwardBillTypeAtomics = new ArrayList<>();
        inwardBillTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BILL);
        inwardBillTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION);
        inwardBillTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        inwardBillTypeAtomics.add(BillTypeAtomic.INWARD_SERVICE_BILL_REFUND);
        return inwardBillTypeAtomics;
    }

    // TODO(body: retention_calls_stubbed_member:genarateRowBundle)
    public void generateDailyLabSummaryByDepartment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDailyLabSummaryByDepartment — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchBills)
    public void generateDailyLabSummaryByDepartmentDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDailyLabSummaryByDepartmentDto — see lower::lir's module docs");
    }

    // TODO(body: retained_name_unbound)
    public ReportTemplateRow genarateRowBundle(List<Bill> bills, ReportTemplateRow row) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for genarateRowBundle — see lower::lir's module docs");
    }

    public ReportTemplateRow genarateRowBundleInward(List<Bill> bills, ReportTemplateRow row) {
        List<BillItem> billItems = new ArrayList<>();
        for (Bill b : bills) {
            billItems.addAll(billBean.fillBillItems(b));
        }
        for (BillItem bi : billItems) {
            if (!(bi.getItem() instanceof Investigation)) {
                continue;
            }
            row.setLong2(row.getLong2() + Math.round(bi.getNetValue()));
            row.setTotal(row.getTotal() + bi.getNetValue());
            row.setDiscount(row.getDiscount() + bi.getDiscount());
            row.setServiceCharge(row.getServiceCharge() + bi.getMarginValue());
        }
        return row;
    }

    public ReportTemplateRow genarateRowBundleOther(List<Bill> bills, ReportTemplateRow row) {
        for (Bill b : bills) {
            List<Payment> payments = new ArrayList<>();
            payments = billService.fetchBillPayments(b);
            for (Payment p : payments) {
                if (null == p.getPaymentMethod()) {
                    continue;
                } else {
                    switch (p.getPaymentMethod()) {
                        case Cash:
                            row.setCashValue(row.getCashValue() + p.getPaidValue());
                            row.setTotal(row.getTotal() + p.getPaidValue());
                            break;
                        case Card:
                            row.setCardValue(row.getCardValue() + p.getPaidValue());
                            row.setTotal(row.getTotal() + p.getPaidValue());
                            break;
                        case Credit:
                            row.setCreditValue(row.getCreditValue() + p.getPaidValue());
                            row.setTotal(row.getTotal() + p.getPaidValue());
                            break;
                        case OnlineSettlement:
                            row.setLong1(row.getLong1() + Math.round(p.getPaidValue()));
                            row.setTotal(row.getTotal() + p.getPaidValue());
                            break;
                        default:
                            row.setLong3(row.getLong3() + Math.round(p.getPaidValue()));
                            row.setTotal(row.getTotal() + p.getPaidValue());
                            break;
                    }
                }
            }
        }
        return row;
    }

    public IncomeRow genarateDeductionRowBundleOther(List<Bill> bills, IncomeRow row) {
        for (Bill b : bills) {
            List<Payment> payments = new ArrayList<>();
            payments = billService.fetchBillPayments(b);
            for (Payment p : payments) {
                if (null == p.getPaymentMethod()) {
                    continue;
                } else {
                    switch (p.getPaymentMethod()) {
                        case Cash:
                            row.setCashValue(row.getCashValue() + p.getPaidValue());
                            row.setNetTotal(row.getNetTotal() + p.getPaidValue());
                            break;
                        case Card:
                            row.setCardValue(row.getCardValue() + p.getPaidValue());
                            row.setNetTotal(row.getNetTotal() + p.getPaidValue());
                            break;
                        case Credit:
                            row.setCreditValue(row.getCreditValue() + p.getPaidValue());
                            row.setNetTotal(row.getNetTotal() + p.getPaidValue());
                            break;
                        case OnlineSettlement:
                            row.setLong1(row.getLong1() + Math.round(p.getPaidValue()));
                            row.setNetTotal(row.getNetTotal() + p.getPaidValue());
                            break;
                        default:
                            row.setLong3(row.getLong3() + Math.round(p.getPaidValue()));
                            row.setNetTotal(row.getNetTotal() + p.getPaidValue());
                            break;
                    }
                }
            }
        }
        return row;
    }

    private void processMultiplePaymentBill(Bill bill, ReportTemplateRow row) {
        List<Payment> payments = new ArrayList<>();
        if (getOpdAndPackageBillTypeAtomics().contains(bill.getBillTypeAtomic())) {
            bill = bill.getBackwardReferenceBill();
        }
        payments = billService.fetchBillPayments(bill);

        if (!payments.isEmpty()) {
            for (Payment p : payments) {
                if (null == p.getPaymentMethod()) {
                    continue;
                } else {
                    switch (p.getPaymentMethod()) {
                        case Cash:
                            row.setCashValue(row.getCashValue() + p.getPaidValue());
                            row.setTotal(row.getTotal() + p.getPaidValue());
                            break;
                        case Card:
                            row.setCardValue(row.getCardValue() + p.getPaidValue());
                            row.setTotal(row.getTotal() + p.getPaidValue());
                            break;
                        case Credit:
                            row.setCreditValue(row.getCreditValue() + p.getPaidValue());
                            row.setTotal(row.getTotal() + p.getPaidValue());
                            break;
                        case OnlineSettlement:
                            row.setLong1(row.getLong1() + Math.round(p.getPaidValue()));
                            row.setTotal(row.getTotal() + p.getPaidValue());
                            break;
                        default:
                            row.setLong3(row.getLong3() + Math.round(p.getPaidValue()));
                            row.setTotal(row.getTotal() + p.getPaidValue());
                            break;
                    }
                }
            }
        }
    }

    private void processMultiplePaymentBill(Bill bill, IncomeRow row) {
        List<Payment> payments = new ArrayList<>();
        if (getOpdAndPackageBillTypeAtomics().contains(bill.getBillTypeAtomic())) {
            bill = bill.getBackwardReferenceBill();
        }
        payments = billService.fetchBillPayments(bill);

        if (!payments.isEmpty()) {
            for (Payment p : payments) {
                if (null == p.getPaymentMethod()) {
                    continue;
                } else {
                    switch (p.getPaymentMethod()) {
                        case Cash:
                            row.setCashValue(row.getCashValue() + p.getPaidValue());
                            row.setNetTotal(row.getNetTotal() + p.getPaidValue());
                            break;
                        case Card:
                            row.setCardValue(row.getCardValue() + p.getPaidValue());
                            row.setNetTotal(row.getNetTotal() + p.getPaidValue());
                            break;
                        case Credit:
                            row.setCreditValue(row.getCreditValue() + p.getPaidValue());
                            row.setNetTotal(row.getNetTotal() + p.getPaidValue());
                            break;
                        case OnlineSettlement:
                            row.setLong1(row.getLong1() + Math.round(p.getPaidValue()));
                            row.setNetTotal(row.getNetTotal() + p.getPaidValue());
                            break;
                        default:
                            row.setLong3(row.getLong3() + Math.round(p.getPaidValue()));
                            row.setNetTotal(row.getNetTotal() + p.getPaidValue());
                            break;
                    }
                }
            }
        }
    }

    public void initializeRows(ReportTemplateRow row) {
        row.setCashValue(0.0);
        row.setCardValue(0.0);
        row.setLong1(0L);
        row.setCreditValue(0.0);
        row.setLong2(0L);
        row.setLong3(0L);
        row.setTotal(0.0);
        row.setDiscount(0.0);
        row.setServiceCharge(0.0);
    }

    public void initializeDeductionRows(IncomeRow row) {
        row.setCashValue(0.0);
        row.setCardValue(0.0);
        row.setLong1(0L);
        row.setCreditValue(0.0);
        row.setLong2(0L);
        row.setLong3(0L);
        row.setNetTotal(0.0);
        row.setDiscount(0.0);
        row.setServiceCharge(0.0);
    }

    private void calculateTotalsFromRows(List<? extends Object> rows, boolean isAddition) {
        double cashValue = 0.0;
        double cardValue = 0.0;
        double fundTransferValue = 0.0;
        double creditValue = 0.0;
        double inwardCreditValue = 0.0;
        double otherValue = 0.0;
        double totalValue = 0.0;
        double discountValue = 0.0;
        double serviceChargeValue = 0.0;

        for (Object row : rows) {
            if (row instanceof ReportTemplateRow) {
                ReportTemplateRow rtr = (ReportTemplateRow) row;
                cashValue += rtr.getCashValue();
                cardValue += rtr.getCardValue();
                fundTransferValue += rtr.getLong1() != null ? rtr.getLong1().doubleValue() : 0.0;
                creditValue += rtr.getCreditValue();
                inwardCreditValue += rtr.getLong2() != null ? rtr.getLong2().doubleValue() : 0.0;
                otherValue += rtr.getLong3() != null ? rtr.getLong3().doubleValue() : 0.0;
                totalValue += rtr.getTotal();
                discountValue += rtr.getDiscount();
                serviceChargeValue += rtr.getServiceCharge();
            } else if (row instanceof IncomeRow) {
                IncomeRow ir = (IncomeRow) row;
                cashValue += ir.getCashValue();
                cardValue += ir.getCardValue();
                fundTransferValue += ir.getLong1() != null ? ir.getLong1().doubleValue() : 0.0;
                creditValue += ir.getCreditValue();
                inwardCreditValue += ir.getLong2() != null ? ir.getLong2().doubleValue() : 0.0;
                otherValue += ir.getLong3() != null ? ir.getLong3().doubleValue() : 0.0;
                totalValue += ir.getNetTotal();
                discountValue += ir.getDiscount();
                serviceChargeValue += ir.getServiceCharge();
            }
        }

        if (isAddition) {
            totalAdditionCashValue = cashValue;
            totalAdditionCardValue = cardValue;
            totalAdditionFundTransferValue = fundTransferValue;
            totalAdditionCreditValue = creditValue;
            totalAdditionInwardCreditValue = inwardCreditValue;
            totalAdditionOtherValue = otherValue;
            totalAdditionTotalValue = totalValue;
            totalAdditionDiscountValue = discountValue;
            totalAdditionServiceChargeValue = serviceChargeValue;
        } else {
            totalDeductionCashValue = cashValue;
            totalDeductionCardValue = cardValue;
            totalDeductionFundTransferValue = fundTransferValue;
            totalDeductionCreditValue = creditValue;
            totalDeductionInwardCreditValue = inwardCreditValue;
            totalDeductionOtherValue = otherValue;
            totalDeductionTotalValue = totalValue;
            totalDeductionDiscountValue = discountValue;
            totalDeductionServiceChargeValue = serviceChargeValue;
        }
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

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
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

    public StockFacade getStockFacade() {
        return stockFacade;
    }

    public void setStockFacade(StockFacade stockFacade) {
        this.stockFacade = stockFacade;
    }

    public PatientFacade getPatientFacade() {
        return patientFacade;
    }

    public void setPatientFacade(PatientFacade patientFacade) {
        this.patientFacade = patientFacade;
    }

    public DrawerFacade getDrawerFacade() {
        return drawerFacade;
    }

    public void setDrawerFacade(DrawerFacade drawerFacade) {
        this.drawerFacade = drawerFacade;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public TransferController getTransferController() {
        return transferController;
    }

    public void setTransferController(TransferController transferController) {
        this.transferController = transferController;
    }

    public PharmacySaleBhtController getPharmacySaleBhtController() {
        return pharmacySaleBhtController;
    }

    public void setPharmacySaleBhtController(PharmacySaleBhtController pharmacySaleBhtController) {
        this.pharmacySaleBhtController = pharmacySaleBhtController;
    }

    public WebUserController getWebUserController() {
        return webUserController;
    }

    public void setWebUserController(WebUserController webUserController) {
        this.webUserController = webUserController;
    }

    public OpdPreSettleController getOpdPreSettleController() {
        return opdPreSettleController;
    }

    public void setOpdPreSettleController(OpdPreSettleController opdPreSettleController) {
        this.opdPreSettleController = opdPreSettleController;
    }

    public PharmacyPreSettleController getPharmacyPreSettleController() {
        return pharmacyPreSettleController;
    }

    public void setPharmacyPreSettleController(PharmacyPreSettleController pharmacyPreSettleController) {
        this.pharmacyPreSettleController = pharmacyPreSettleController;
    }

    public TokenController getTokenController() {
        return tokenController;
    }

    public void setTokenController(TokenController tokenController) {
        this.tokenController = tokenController;
    }

    public DepartmentController getDepartmentController() {
        return departmentController;
    }

    public void setDepartmentController(DepartmentController departmentController) {
        this.departmentController = departmentController;
    }

    public BillSearch getBillSearch() {
        return billSearch;
    }

    public void setBillSearch(BillSearch billSearch) {
        this.billSearch = billSearch;
    }

    public PharmacyBillSearch getPharmacyBillSearch() {
        return pharmacyBillSearch;
    }

    public void setPharmacyBillSearch(PharmacyBillSearch pharmacyBillSearch) {
        this.pharmacyBillSearch = pharmacyBillSearch;
    }

    public OpdBillController getOpdBillController() {
        return opdBillController;
    }

    public void setOpdBillController(OpdBillController opdBillController) {
        this.opdBillController = opdBillController;
    }

    public ConfigOptionApplicationController getConfigOptionApplicationController() {
        return configOptionApplicationController;
    }

    public void setConfigOptionApplicationController(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    public ChannelSearchController getChannelSearchController() {
        return channelSearchController;
    }

    public void setChannelSearchController(ChannelSearchController channelSearchController) {
        this.channelSearchController = channelSearchController;
    }

    public ReportTemplateController getReportTemplateController() {
        return reportTemplateController;
    }

    public void setReportTemplateController(ReportTemplateController reportTemplateController) {
        this.reportTemplateController = reportTemplateController;
    }

    public CashBookEntryController getCashBookEntryController() {
        return cashBookEntryController;
    }

    public void setCashBookEntryController(CashBookEntryController cashBookEntryController) {
        this.cashBookEntryController = cashBookEntryController;
    }

    public ExcelController getExcelController() {
        return excelController;
    }

    public void setExcelController(ExcelController excelController) {
        this.excelController = excelController;
    }

    public PdfController getPdfController() {
        return pdfController;
    }

    public void setPdfController(PdfController pdfController) {
        this.pdfController = pdfController;
    }

    public DrawerEntryController getDrawerEntryController() {
        return drawerEntryController;
    }

    public void setDrawerEntryController(DrawerEntryController drawerEntryController) {
        this.drawerEntryController = drawerEntryController;
    }

    public DrawerController getDrawerController() {
        return drawerController;
    }

    public void setDrawerController(DrawerController drawerController) {
        this.drawerController = drawerController;
    }

    public EnumController getEnumController() {
        return enumController;
    }

    public void setEnumController(EnumController enumController) {
        this.enumController = enumController;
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

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay();
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public BillType getBillType() {
        return billType;
    }

    public void setBillType(BillType billType) {
        this.billType = billType;
    }

    public BillTypeAtomic getBillTypeAtomic() {
        return billTypeAtomic;
    }

    public void setBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        this.billTypeAtomic = billTypeAtomic;
    }

    public BillClassType getBillClassType() {
        return billClassType;
    }

    public void setBillClassType(BillClassType billClassType) {
        this.billClassType = billClassType;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public List<PaymentMethod> getPaymentMethods() {
        return paymentMethods;
    }

    public void setPaymentMethods(List<PaymentMethod> paymentMethods) {
        this.paymentMethods = paymentMethods;
    }

    public WebUser getWebUser() {
        return webUser;
    }

    public void setWebUser(WebUser webUser) {
        this.webUser = webUser;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public Staff getCurrentStaff() {
        return currentStaff;
    }

    public void setCurrentStaff(Staff currentStaff) {
        this.currentStaff = currentStaff;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public Institution getDealer() {
        return dealer;
    }

    public void setDealer(Institution dealer) {
        this.dealer = dealer;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public Institution getToSite() {
        return toSite;
    }

    public void setToSite(Institution toSite) {
        this.toSite = toSite;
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

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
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

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public SearchKeyword getSearchKeyword() {
        return searchKeyword;
    }

    public void setSearchKeyword(SearchKeyword searchKeyword) {
        this.searchKeyword = searchKeyword;
    }

    public ReportKeyWord getReportKeyWord() {
        return reportKeyWord;
    }

    public void setReportKeyWord(ReportKeyWord reportKeyWord) {
        this.reportKeyWord = reportKeyWord;
    }

    public IncomeBundle getBundle() {
        return bundle;
    }

    public void setBundle(IncomeBundle bundle) {
        this.bundle = bundle;
    }

    // getDownloadingExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // setDownloadingExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    public int getMaxResult() {
        return maxResult;
    }

    public void setMaxResult(int maxResult) {
        this.maxResult = maxResult;
    }

    public BillService getBillService() {
        return billService;
    }

    public void setBillService(BillService billService) {
        this.billService = billService;
    }

    public ReportTemplateRowBundle getBundleReport() {
        return bundleReport;
    }

    public void setBundleReport(ReportTemplateRowBundle bundleReport) {
        this.bundleReport = bundleReport;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public double getDiscount() {
        return discount;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(double netTotal) {
        this.netTotal = netTotal;
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    public Long getRowsPerPageForScreen() {
        rowsPerPageForScreen = configOptionApplicationController.getLongValueByKey("Pharmacy Analytics - Rows per Page for Printing", 20L);
        return rowsPerPageForScreen;
    }

    public void setRowsPerPageForScreen(Long rowsPerPageForScreen) {
        this.rowsPerPageForScreen = rowsPerPageForScreen;
    }

    public Long getRowsPerPageForPrinting() {
        rowsPerPageForPrinting = configOptionApplicationController.getLongValueByKey("Pharmacy Analytics - Rows per Page for Screen", 20L);
        return rowsPerPageForPrinting;
    }

    public void setRowsPerPageForPrinting(Long rowsPerPageForPrinting) {
        this.rowsPerPageForPrinting = rowsPerPageForPrinting;
    }

    public String getFontSizeForPrinting() {
        String value = configOptionApplicationController.getShortTextValueByKey("Pharmacy Analytics - Font Size for Printing", "10pt");
        if (value.matches("^\\d+$")) {
            value += "pt";
        }
        fontSizeForPrinting = value;
        return fontSizeForPrinting;
    }

    public String getFontSizeForScreen() {
        String value = configOptionApplicationController.getShortTextValueByKey("Pharmacy Analytics - Font Size for Screen", "1em");
        if (value.matches("^\\d+$")) {
            value += "em";
        }
        fontSizeForScreen = value;
        return fontSizeForScreen;
    }

    public void setFontSizeForPrinting(String fontSizeForPrinting) {
        this.fontSizeForPrinting = fontSizeForPrinting;
    }

    public void setFontSizeForScreen(String fontSizeForScreen) {
        this.fontSizeForScreen = fontSizeForScreen;
    }

    public DailyStockBalanceReport getDailyStockBalanceReport() {
        return dailyStockBalanceReport;
    }

    public void setDailyStockBalanceReport(DailyStockBalanceReport dailyStockBalanceReport) {
        this.dailyStockBalanceReport = dailyStockBalanceReport;
    }

    public int getTabIndex() {
        return tabIndex;
    }

    public void setTabIndex(int tabIndex) {
        this.tabIndex = tabIndex;
    }

    public double getTotalAdditionCashValue() {
        return totalAdditionCashValue;
    }

    public void setTotalAdditionCashValue(double totalAdditionCashValue) {
        this.totalAdditionCashValue = totalAdditionCashValue;
    }

    public double getTotalAdditionCardValue() {
        return totalAdditionCardValue;
    }

    public void setTotalAdditionCardValue(double totalAdditionCardValue) {
        this.totalAdditionCardValue = totalAdditionCardValue;
    }

    public double getTotalAdditionFundTransferValue() {
        return totalAdditionFundTransferValue;
    }

    public void setTotalAdditionFundTransferValue(double totalAdditionFundTransferValue) {
        this.totalAdditionFundTransferValue = totalAdditionFundTransferValue;
    }

    public double getTotalAdditionCreditValue() {
        return totalAdditionCreditValue;
    }

    public void setTotalAdditionCreditValue(double totalAdditionCreditValue) {
        this.totalAdditionCreditValue = totalAdditionCreditValue;
    }

    public double getTotalAdditionInwardCreditValue() {
        return totalAdditionInwardCreditValue;
    }

    public void setTotalAdditionInwardCreditValue(double totalAdditionInwardCreditValue) {
        this.totalAdditionInwardCreditValue = totalAdditionInwardCreditValue;
    }

    public double getTotalAdditionOtherValue() {
        return totalAdditionOtherValue;
    }

    public void setTotalAdditionOtherValue(double totalAdditionOtherValue) {
        this.totalAdditionOtherValue = totalAdditionOtherValue;
    }

    public double getTotalAdditionTotalValue() {
        return totalAdditionTotalValue;
    }

    public void setTotalAdditionTotalValue(double totalAdditionTotalValue) {
        this.totalAdditionTotalValue = totalAdditionTotalValue;
    }

    public double getTotalAdditionDiscountValue() {
        return totalAdditionDiscountValue;
    }

    public void setTotalAdditionDiscountValue(double totalAdditionDiscountValue) {
        this.totalAdditionDiscountValue = totalAdditionDiscountValue;
    }

    public double getTotalAdditionServiceChargeValue() {
        return totalAdditionServiceChargeValue;
    }

    public void setTotalAdditionServiceChargeValue(double totalAdditionServiceChargeValue) {
        this.totalAdditionServiceChargeValue = totalAdditionServiceChargeValue;
    }

    public double getTotalDeductionCashValue() {
        return totalDeductionCashValue;
    }

    public void setTotalDeductionCashValue(double totalDeductionCashValue) {
        this.totalDeductionCashValue = totalDeductionCashValue;
    }

    public double getTotalDeductionCardValue() {
        return totalDeductionCardValue;
    }

    public void setTotalDeductionCardValue(double totalDeductionCardValue) {
        this.totalDeductionCardValue = totalDeductionCardValue;
    }

    public double getTotalDeductionFundTransferValue() {
        return totalDeductionFundTransferValue;
    }

    public void setTotalDeductionFundTransferValue(double totalDeductionFundTransferValue) {
        this.totalDeductionFundTransferValue = totalDeductionFundTransferValue;
    }

    public double getTotalDeductionCreditValue() {
        return totalDeductionCreditValue;
    }

    public void setTotalDeductionCreditValue(double totalDeductionCreditValue) {
        this.totalDeductionCreditValue = totalDeductionCreditValue;
    }

    public double getTotalDeductionInwardCreditValue() {
        return totalDeductionInwardCreditValue;
    }

    public void setTotalDeductionInwardCreditValue(double totalDeductionInwardCreditValue) {
        this.totalDeductionInwardCreditValue = totalDeductionInwardCreditValue;
    }

    public double getTotalDeductionOtherValue() {
        return totalDeductionOtherValue;
    }

    public void setTotalDeductionOtherValue(double totalDeductionOtherValue) {
        this.totalDeductionOtherValue = totalDeductionOtherValue;
    }

    public double getTotalDeductionTotalValue() {
        return totalDeductionTotalValue;
    }

    public void setTotalDeductionTotalValue(double totalDeductionTotalValue) {
        this.totalDeductionTotalValue = totalDeductionTotalValue;
    }

    public double getTotalDeductionDiscountValue() {
        return totalDeductionDiscountValue;
    }

    public void setTotalDeductionDiscountValue(double totalDeductionDiscountValue) {
        this.totalDeductionDiscountValue = totalDeductionDiscountValue;
    }

    public double getTotalDeductionServiceChargeValue() {
        return totalDeductionServiceChargeValue;
    }

    public void setTotalDeductionServiceChargeValue(double totalDeductionServiceChargeValue) {
        this.totalDeductionServiceChargeValue = totalDeductionServiceChargeValue;
    }

    public List<LabDailySummaryDTO> getLabDailySummaryDtos() {
        return labDailySummaryDtos;
    }

    public void setLabDailySummaryDtos(List<LabDailySummaryDTO> labDailySummaryDtos) {
        this.labDailySummaryDtos = labDailySummaryDtos;
    }

    public List<OpdIncomeReportDTO> getOpdIncomeReportDtos() {
        return opdIncomeReportDtos;
    }

    public void setOpdIncomeReportDtos(List<OpdIncomeReportDTO> opdIncomeReportDtos) {
        this.opdIncomeReportDtos = opdIncomeReportDtos;
    }

    public List<HospitalDoctorFeeReportDTO> getHospitalDoctorFeeReportDtos() {
        return hospitalDoctorFeeReportDtos;
    }

    public void setHospitalDoctorFeeReportDtos(List<HospitalDoctorFeeReportDTO> hospitalDoctorFeeReportDtos) {
        this.hospitalDoctorFeeReportDtos = hospitalDoctorFeeReportDtos;
    }

    public HospitalDoctorFeeBundle getHospitalDoctorFeeBundle() {
        return hospitalDoctorFeeBundle;
    }

    public void setHospitalDoctorFeeBundle(HospitalDoctorFeeBundle hospitalDoctorFeeBundle) {
        this.hospitalDoctorFeeBundle = hospitalDoctorFeeBundle;
    }

    public List<BillItemReportDTO> getBillItemReportDtos() {
        return billItemReportDtos;
    }

    public void setBillItemReportDtos(List<BillItemReportDTO> billItemReportDtos) {
        this.billItemReportDtos = billItemReportDtos;
    }

    public BillItemReportBundle getBillItemReportBundle() {
        return billItemReportBundle;
    }

    public void setBillItemReportBundle(BillItemReportBundle billItemReportBundle) {
        this.billItemReportBundle = billItemReportBundle;
    }
}
