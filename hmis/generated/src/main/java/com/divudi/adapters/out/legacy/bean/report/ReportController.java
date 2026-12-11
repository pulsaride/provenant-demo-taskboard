package com.divudi.adapters.out.legacy.bean.report;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.ConfigOptionApplicationController; import com.divudi.adapters.out.legacy.bean.common.ControllerWithReportFilters; import com.divudi.bean.common.DoctorController; import com.divudi.bean.common.InstitutionController; import com.divudi.adapters.out.legacy.bean.common.ItemApplicationController; import com.divudi.bean.common.ItemController; import com.divudi.bean.common.PatientController; import com.divudi.bean.common.PersonController; import com.divudi.bean.common.SessionController; import com.divudi.bean.common.WebUserController;

import com.divudi.core.entity.AgentHistory; import com.divudi.core.entity.Bill; import com.divudi.core.entity.BillItem; import com.divudi.core.entity.Category; import com.divudi.core.entity.Department; import com.divudi.core.entity.Doctor; import com.divudi.core.entity.Institution; import com.divudi.core.entity.Item; import com.divudi.core.entity.Patient; import com.divudi.core.entity.PatientDepositHistory; import com.divudi.core.entity.PaymentScheme; import com.divudi.core.entity.Person; import com.divudi.core.entity.Route; import com.divudi.core.entity.Service; import com.divudi.core.entity.Speciality; import com.divudi.core.entity.Staff; import com.divudi.core.entity.WebUser;

import com.divudi.adapters.out.legacy.bean.inward.InwardReportController;
import com.divudi.adapters.out.legacy.bean.lab.PatientInvestigationController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PrescriptionListController;
import com.divudi.domain.core.data.BillItemStatus;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.adapters.out.legacy.core.data.CategoryCount;
import com.divudi.domain.core.data.HistoryType;
import com.divudi.core.data.InstitutionType;
import com.divudi.core.data.ItemCount;
import com.divudi.core.data.ItemLight;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.domain.core.data.ReportViewType;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.TestWiseCountReport;
import com.divudi.core.data.dataStructure.BillAndItemDataRow;
import com.divudi.core.data.dataStructure.ItemDetailsCell;
import com.divudi.adapters.out.legacy.core.data.dto.DurationServiceReportDTO;
import com.divudi.adapters.out.legacy.core.data.dto.InpatientDirectIssueBhtDTO;
import com.divudi.adapters.out.legacy.core.data.dto.InpatientDirectIssueDepartmentDTO;
import com.divudi.adapters.out.legacy.core.data.dto.InpatientDirectIssueItemDTO;
import com.divudi.core.data.dto.PatientEncounterDto;
import com.divudi.domain.core.data.dto.PatientJourneyRow;
import com.divudi.adapters.out.legacy.core.data.dto.PharmacySaleBhtBillDTO;
import com.divudi.adapters.out.legacy.core.data.dto.PharmacySaleDepartmentDTO;
import com.divudi.adapters.out.legacy.core.data.dto.PharmacySaleItemDTO;
import com.divudi.adapters.out.legacy.core.data.dto.ProfitMatrixRowDTO;
import com.divudi.domain.core.data.dto.ReferringDoctorRevenueDetailDTO;
import com.divudi.domain.core.data.dto.ReferringDoctorRevenueSummaryDTO;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.core.entity.channel.AgentReferenceBook;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.RoomCategory;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.Machine;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.adapters.out.legacy.core.facade.AgentHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.AgentReferenceBookFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientDepositHistoryFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.core.light.common.BillLight;
import com.divudi.core.light.common.PrescriptionSummaryReportRow;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.BillAnalyticsService;
import com.divudi.adapters.out.legacy.service.BillService;
import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.OutputStream;
import java.io.Serializable;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.TreeSet;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.DataFormat;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.VerticalAlignment;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.streaming.SXSSFSheet;
import org.apache.poi.xssf.streaming.SXSSFWorkbook;
import org.apache.poi.xssf.usermodel.XSSFCell;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFFont;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: reportTimerController: ejb_ref_unresolved)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class ReportController implements Serializable, ControllerWithReportFilters {

    public ReportController() {
    }

    @Autowired
    @Lazy
    BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    BillFacade billFacade;

    @Autowired
    @Lazy
    InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    AgentHistoryFacade agentHistoryFacade;

    @Autowired
    @Lazy
    PatientDepositHistoryFacade patientDepositHistoryFacade;

    @Autowired
    @Lazy
    AgentReferenceBookFacade agentReferenceBookFacade;

    @Autowired
    @Lazy
    PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    BillService billService;

    @Autowired
    @Lazy
    BillAnalyticsService billAnalyticsService;

    @Autowired
    @Lazy
    PatientEncounterFacade peFacade;

    @Inject
    private InstitutionController institutionController;

    @Inject
    DoctorController doctorController;

    @Inject
    PrescriptionListController prescriptionListController;

    @Inject
    PersonController personController;

    @Inject
    ItemApplicationController itemApplicationController;

    @Inject
    ItemController itemController;

    @Inject
    PatientController patientController;

    @Inject
    WebUserController webUserController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private SessionController sessionController;

    @Inject
    PharmacyReportController pharmacyReportController;

    @Inject
    PatientInvestigationController patientInvestigationController;

    @Inject
    PharmacyController pharmacyController;

    @Inject
    InwardReportController inwardReportController;

    private int reportIndex;

    private Institution institution;

    private Institution site;

    private Department department;

    private Institution fromInstitution;

    private Institution toInstitution;

    private Department fromDepartment;

    private Department toDepartment;

    private Date fromDate;

    private Date toDate;

    private Category category;

    private Item item;

    private Machine machine;

    private String processBy;

    private Institution collectingCentre;

    private Route route;

    private Date financialYear;

    private String phn;

    private Doctor referingDoctor;

    private Staff toStaff;

    private WebUser webUser;

    private double investigationResult;

    private double hospitalFeeTotal;

    private double ccFeeTotal;

    private double professionalFeeTotal;

    private double entireTotal;

    private double totalCredit;

    private double totalDebit;

    private String visitType;

    private Patient patient;

    private String diagnosis;

    private Investigation investigation;

    private Speciality currentSpeciality;

    private Service service;

    private String priorityType;

    private String patientMrn;

    private BillItemStatus status;

    private Doctor doctor;

    private String totalAverage;

    private String visit;

    private List<Bill> bills;

    private List<BillItem> billItems;

    private List<ReferringDoctorRevenueDetailDTO> referringDoctorRevenueDetailDtos;

    private List<ReferringDoctorRevenueSummaryDTO> referringDoctorRevenueSummaryDtos;

    private List<ItemCount> reportLabTestCounts;

    private List<CategoryCount> reportList;

    private List<Institution> collectionCenters;

    private List<AgentHistory> agentHistories;

    private List<BillTypeAtomic> billTypeAtomics;

    private List<PatientJourneyRow> patientJourneyRows;

    private BillTypeAtomic billTypeAtomic;

    private Date warrentyStartDate;

    private Date warrentyEndDate;

    private Date amcStartDate;

    private Date amcEndDate;

    private PaymentMethod paymentMethod;

    private String invoiceNumber;

    private List<ItemLight> investigationsAndServices;

    private ItemLight itemLight;

    private List<PrescriptionSummaryReportRow> prescriptionSummaryReportRows;

    private List<BillLight> billLights;

    private List<ItemCount> reportOpdServiceCount;

    private ReportTemplateRowBundle bundle;

    private List<PatientDepositHistory> patientDepositHistories;

    private List<PatientInvestigation> patientInvestigations;

    private PatientInvestigationStatus patientInvestigationStatus;

    private List<AgentReferenceBook> agentReferenceBooks;

    private boolean showPaymentData;

    private List<BillAndItemDataRow> billAndItemDataRows;

    private BillAndItemDataRow headerBillAndItemDataRow;

    private double totalCount;

    private double totalHosFee;

    private double totalCCFee;

    private double totalProFee;

    private double totalDiscount;

    private double totalNetHosFee;

    private double totalInvoiceAmount;

    private double totalProfitMargin;

    private double totalNetTotal;

    private Double staffFeeTotal;

    private Double grossFeeTotal;

    private Double discountTotal;

    private Double netTotal;

    private double totalReagentFee;

    private double totalAdditionalFee;

    private List<String> voucherStatusOnDebtorSettlement;

    private String selectedVoucherStatusOnDebtorSettlement;

    private BillItem voucherItem;

    private String type;

    private String reportType;

    private Speciality speciality;

    private String reportTemplateFileIndexName;

    private List<String> siteIds;

    private ReportViewType reportViewType;

    private List<ReportViewType> reportViewTypes;

    private PaymentScheme paymentScheme;

    private AdmissionType admissionType;

    // TODO(initializer: unsupported_form)
    private List<AdmissionType> admissionTypes;

    private List<RoomCategory> roomCategories;

    private Department serviceDepartment;

    private Department billedDepartment;

    private Date serviceAddedFromDate;

    private Date serviceAddedToDate;

    private Date invoiceFromDate;

    private Date invoiceToDate;

    private String serviceGroup;

    private List<DurationServiceReportDTO> durationServiceReportRows;

    private String bhtNo;

    private String patientName;

    private PatientEncounterDto patientEncounterDto;

    private PatientEncounterDto patientEncounterDtoForBhtNo;

    private Person person;

    private List<ProfitMatrixRowDTO> profitMatrixSummaryRows;

    private List<ProfitMatrixRowDTO> profitMatrixDetailRows;

    private List<PharmacySaleDepartmentDTO> pharmacySaleDepartments;

    // Isolated: final/initialization semantics are not preserved for this field.
    // TODO(initializer: not_verbatim)
    private static Set<BillTypeAtomic> RETURN_BILL_TYPES;

    // Isolated: final/initialization semantics are not preserved for this field.
    // TODO(initializer: not_verbatim)
    private static Set<BillTypeAtomic> DIRECT_ISSUE_ISSUE_TYPES;

    // Isolated: final/initialization semantics are not preserved for this field.
    // TODO(initializer: not_verbatim)
    private static Set<BillTypeAtomic> DIRECT_ISSUE_NEGATIVE_TYPES;

    private List<InpatientDirectIssueDepartmentDTO> inpatientDirectIssueDepartments;

    private double inpatientDirectIssueTotalQty;

    private double inpatientDirectIssueTotalRetail;

    private double inpatientDirectIssueTotalCost;

    private List<TestWiseCountReport> testWiseCounts;

    // TODO(body: retention_shadowed_type_name)
    public String getTableRowColor(AgentHistory ah) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getTableRowColor — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void generateItemMovementByBillReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateItemMovementByBillReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    @Deprecated
    public void generateItemMovementByBillReportOld() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateItemMovementByBillReportOld — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void ccSummaryReportByItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for ccSummaryReportByItem — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public Map<String, Object> getFiltersForCollectionCenterWiseSummaryReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForCollectionCenterWiseSummaryReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void postProcessCollectionCenterWiseSummaryReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessCollectionCenterWiseSummaryReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void exportPatientJourneyReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportPatientJourneyReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void exportCollectionCenterWiseSummaryReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCollectionCenterWiseSummaryReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void ccSummaryReportByBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for ccSummaryReportByBill — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public ReportTemplateRowBundle combineBundles(ReportTemplateRowBundle billedBundle, ReportTemplateRowBundle crBundle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for combineBundles — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:calculateTotals)
    public void createPatientDepositSummary() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPatientDepositSummary — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createReferringDoctorWiseRevenueReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createReferringDoctorWiseRevenueReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void createReferringDoctorWiseRevenueDetailedReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createReferringDoctorWiseRevenueDetailedReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void createReferringDoctorWiseRevenueSummaryReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createReferringDoctorWiseRevenueSummaryReport — see lower::lir's module docs");
    }

    public String fromDateFormatted() {
        return new SimpleDateFormat("dd_MM_yyyy").format(fromDate);
    }

    public String toDateFormatted() {
        return new SimpleDateFormat("dd_MM_yyyy").format(toDate);
    }

    public String getReportHeader() {
        return "Date From: " + fromDateFormatted()
                + " To: " + toDateFormatted()
                + "   |   Site: " + (site == null ? "All institutions" : site.getName())
                + "   |   Department: " + (department == null ? "All departments" : department.getName())
                + "   |   Service Group: " + (category == null ? "All service groups" : category.getName())
                + "   |   Service Name: " + (item == null ? "All services" : item.getName())
                + "   |   Visit type: " + (type == null ? "All visit types" : type)
                + "   |   Speciality: " + (speciality == null ? "Any speciality" : speciality.getName())
                + "   |   Consultant: " + (doctor == null ? "All Consultants" : doctor.getName());
    }

    // TODO(body: retention_shadowed_type_name)
    private String fmt(Object v) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fmt — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private com.itextpdf.text.pdf.PdfPCell textCell(String text, com.itextpdf.text.Font font) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for textCell — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private com.itextpdf.text.pdf.PdfPCell numCell(Object val, com.itextpdf.text.Font font) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for numCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportReferringDoctorWiseRevenueDetailPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportReferringDoctorWiseRevenueDetailPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void referringDoctorWiseRevenueSummaryReportPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for referringDoctorWiseRevenueSummaryReportPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void postProcessExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessExcel — see lower::lir's module docs");
    }

    public double getTotalCredit() {
        return totalCredit;
    }

    public double getTotalDebit() {
        return totalDebit;
    }

    // TODO(body: retention_unresolved_type_name)
    public void processCollectionCenterBalance() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processCollectionCenterBalance — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public Map<String, Object> getFiltersForCollectionCenterBalanceReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForCollectionCenterBalanceReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void postProcessCollectionCenterBalanceReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessCollectionCenterBalanceReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportCollectionCenterBalanceReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCollectionCenterBalanceReportToPDF — see lower::lir's module docs");
    }

    public void processCurrentCollectionCenterBalance() {
        bundle = new ReportTemplateRowBundle();
        String jpql;
        Map<String, Object> parameters = new HashMap<>();
        jpql = (("select new com.divudi.core.data.ReportTemplateRow(cc) " + " from Institution cc ") + " where cc.retired <> :ret ") + " and cc.institutionType=:insType ";
        parameters.put("ret", true);
        parameters.put("insType", InstitutionType.CollectingCentre);
        if (collectingCentre != null) {
            jpql += " and cc=:cc";
            parameters.put("cc", collectingCentre);
        }
        List<ReportTemplateRow> results = (List<ReportTemplateRow>) (institutionFacade.findLightsByJpql(jpql, parameters, TemporalType.TIMESTAMP));
        bundle.setReportTemplateRows(results);
    }

    // TODO(body: retention_shadowed_type_name)
    public void processIncomeBillCounts() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processIncomeBillCounts — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void processIncomeBillCountsByBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processIncomeBillCountsByBillItem — see lower::lir's module docs");
    }

    public void processIncomeBillCountsByBill() {
        JsfUtil.addErrorMessage("Not Supported Yet");
    }

    // TODO(body: retention_unresolved_type_name)
    public void processCollectingCentreBook() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processCollectingCentreBook — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public Map<String, Object> getFiltersForCollectionCenterBookReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForCollectionCenterBookReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void exportCollectionCenterBookReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCollectionCenterBookReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void postProcessCollectionCenterBookReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessCollectionCenterBookReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void createDebtorSettlement() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDebtorSettlement — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private List<BillItem> filterBillsByStatus(List<BillItem> billItems, String statusFilter) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for filterBillsByStatus — see lower::lir's module docs");
    }

    private String classifyVoucherSettlementStatus(BillItem billitem) {
        if (billitem == null) {
            return "Unsettled";
        }
        Bill ref = billitem.getReferenceBill();
        if (ref == null) {
            return "Unsettled";
        }
        if (Objects.equals(ref.getPaidAmount(), ref.getNetTotal())) {
            return "Settled";
        }
        if (ref.getNetTotal() > ref.getPaidAmount()) {
            return "Partially Settled";
        }
        return "Unsettled";
    }

    // TODO(body: retention_unresolved_type_name)
    public void processPettyCashPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPettyCashPayment — see lower::lir's module docs");
    }

    public String navigatetoOPDLabReportByMenu() {
        return "/lab/report_for_opd_print?faces-redirect=true";
    }

    public String navigateToPrescriptionSummaryReport() {
        return "/pharmacy/prescription_summary_report?faces-redirect=true";
    }

    public String navigateToPrescriptionList() {
        return prescriptionListController.navigateToPrescriptionList();
    }

    public String navigateToCourierLabReportsPrint() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/courier_lab_report_print?faces-redirect=true";
    }

    public String navigateToCCReportsPrint() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/collection_center_report_print?faces-redirect=true";
    }

    public String navigateToCCCurrentBalanceReport() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/collection_center_current_balance_report?faces-redirect=true";
    }

    public String navigateToCCBalanceReport() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/collection_center_balance_report?faces-redirect=true";
    }

    public String navigateToCCReceiptReport() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/collection_center_recipt_reports?faces-redirect=true";
    }

    public String navigateToCCBillWiseDetailReport() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/collection_center_bill_wise_detail_report?faces-redirect=true";
    }

    public String navigateToCCWiseInvoiceListReport() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/collection_center_wise_invoice_list_report?faces-redirect=true";
    }

    public String navigateToCCStatementReport() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/collection_center_statement_report?faces-redirect=true";
    }

    public String navigateToCCWiseSummaryReport() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/collection_center_wise_summary_report?faces-redirect=true";
    }

    public String navigateToTestWiseCountReport() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/collection_center_test_wise_count_report?faces-redirect=true";
    }

    public String navigateToCCRouteAnalysisReport() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/route_analysis_report?faces-redirect=true";
    }

    public String navigateToCCBookReport() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/collection_center_book_report?faces-redirect=true";
    }

    public String navigateToCCBookWiseDetail() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/collection_centre_book_wise_detail?faces-redirect=true";
    }

    public String navigateToCCInvestigationListReport() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/cc_investigation_list?faces-redirect=true";
    }

    public String navigateToCCBillItemListReport() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/collectionCenterReports/cc_bill_item_list?faces-redirect=true";
    }

    public String navigateToDashboard() {
        setReportTemplateFileIndexName("/reports/index.xhtml");
        return "/reports/dashboard/dashboard?faces-redirect=true";
    }

    public String navigateToPrescriptionListFromPrescriptionSummery(Long personId) {
        if ((personId == null) || (personId == 0)) {
            JsfUtil.addErrorMessage("This row has no referring doctor to list bills for");
            return "";
        }
        person = personController.findPerson(personId);
        doctor = doctorController.findDoctor(person);
        if (doctor == null) {
            JsfUtil.addErrorMessage("No doctor record found for this referring doctor");
            return "";
        }
        return prescriptionListController.navigateToPrescriptionListForDoctor(doctor, fromDate, toDate, department);
    }

    public void makeNull() {
        doctor = null;
        prescriptionSummaryReportRows = null;
        fromDate = null;
        toDate = null;
        person = null;
    }

    // TODO(body: retention_shadowed_type_name)
    public void processCollectingCentreBillWiseDetailReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processCollectingCentreBillWiseDetailReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void processPatientJourney() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPatientJourney — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void addEncounterRows(Object[] row) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addEncounterRows — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private String firstNonEmpty(String... values) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for firstNonEmpty — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private Date firstNonNullDate(Date... values) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for firstNonNullDate — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void processLabTestCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processLabTestCount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String returnSiteIdsString() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for returnSiteIdsString — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public Map<String, Object> getFiltersForTestCountReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForTestCountReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void exportTestCountReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportTestCountReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void calculateTotalTestCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotalTestCount — see lower::lir's module docs");
    }

    public void filterOpdServiceCountBySelectedService(Long selectedItemId) {
        if (selectedItemId != null) {
            item = itemController.findItem(selectedItemId);
            doctor = null;
        }
        processOpdServiceCountDoctorWise();
    }

    public void filterOpdServiceCountBySelectedDoctor(Long selectedDoctorId) {
        if (selectedDoctorId != null) {
            doctor = doctorController.findDoctor(selectedDoctorId);
            item = null;
        }
        processOpdServiceCountDoctorWise();
    }

    public void processOpdServiceCountDoctorWise() {
        List<BillTypeAtomic> billtypes = new ArrayList<>();
        billtypes.add(BillTypeAtomic.OPD_BILL_TO_COLLECT_PAYMENT_AT_CASHIER);
        String jpql = ((("select new com.divudi.core.data.ItemCount(bi.bill.fromStaff.person.name, bi.bill.fromStaff.id, bi.item.name, bi.item.id, count(bi)) " + " from BillItem bi ") + " where bi.bill.cancelled=:can ") + " and bi.bill.billTypeAtomic IN :bt") + " and bi.bill.billDate between :fd and :td ";
        Map<String, Object> m = new HashMap<>();
        m.put("can", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bt", billtypes);
        if (department != null) {
            jpql += " and bi.bill.department=:fdept ";
            m.put("fdept", department);
        }
        if (doctor != null) {
            jpql += " and bi.bill.fromStaff =:fs";
            m.put("fs", doctor);
        }
        if (item != null) {
            jpql += " and bi.item =:it";
            m.put("it", item);
        }
        jpql += " group by bi.item, bi.bill.fromStaff ";
        jpql += " order by bi.bill.fromStaff.person.name, bi.item.name";
        reportOpdServiceCount = (List<ItemCount>) (billItemFacade.findLightsByJpql(jpql, m));
    }

    // TODO(body: retention_shadowed_type_name)
    public void processCollectingCentreReportsToPrint() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processCollectingCentreReportsToPrint — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void listCcReportPrint() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listCcReportPrint — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public Map<String, Object> getFiltersForCollectionCenterReportPrint() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForCollectionCenterReportPrint — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void exportCollectionCenterReportPrintToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCollectionCenterReportPrintToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void postProcessCollectionCenterReportPrintExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessCollectionCenterReportPrintExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void processCollectingCentreStatementReportNew() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processCollectingCentreStatementReportNew — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public Map<String, Object> getFiltersForCollectionCenterStatementReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForCollectionCenterStatementReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportCollectionCenterStatementReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCollectionCenterStatementReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void postProcessCollectionCenterStatementReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessCollectionCenterStatementReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<AgentHistory> detectBalanceContinuationErrors(List<AgentHistory> histories) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for detectBalanceContinuationErrors — see lower::lir's module docs");
    }

    private List<AgentHistory> loadHistories(Institution collectingCentre) {
        Map<String, Object> m = new HashMap<>();
        String jpql = ((((("select ah " + " from AgentHistory ah ") + " where ah.retired = false ") + " and ah.bill.retired = false ") + " and ah.createdAt between :fd and :td ") + " and ah.agency = :cc ") + " order by ah.createdAt, ah.bill.id";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("cc", collectingCentre);
        return agentHistoryFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    public void processCollectingCentreBalanceContinuationErrors() {
        agentHistories = new ArrayList<>();
        if (collectingCentre == null) {
            JsfUtil.addErrorMessage("Please select a Collecting Centre before processing balance continuation errors.");
            return;
        }
        List<AgentHistory> histories = loadHistories(collectingCentre);
        agentHistories = detectBalanceContinuationErrors(histories);
    }

    public List<Institution> findCollectingCentresFromAgentHistories() {
        String jpql = ((("select distinct ah.agency " + " from AgentHistory ah ") + " where ah.retired = false ") + " and ah.bill.retired = false ") + " and ah.agency is not null ";
        Map<String, Object> params = new HashMap<>();
        if ((fromDate != null) && (toDate != null)) {
            jpql += " and ah.createdAt between :fd and :td ";
            params.put("fd", fromDate);
            params.put("td", toDate);
        }
        jpql += " order by ah.agency.name";
        return institutionFacade.findByJpql(jpql, params, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_unresolved_type_name)
    public void processAllCollectingCentresBalanceContinuationErrors() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processAllCollectingCentresBalanceContinuationErrors — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void processCollectingCentreStatementReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processCollectingCentreStatementReport — see lower::lir's module docs");
    }

    public void processPresciptionSummeryReport() {
        String jpql = (((("select new " + " com.divudi.core.light.common.PrescriptionSummaryReportRow(bi.referredBy.person.name, bi.referredBy.person.id, count(bi), sum(bi.netTotal)) ") + " from Bill bi ") + " where bi.cancelled=:can ") + " and bi.billDate between :fd and :td ") + " and bi.billType=:bitype ";
        Map m = new HashMap();
        m.put("can", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bitype", BillType.PharmacySale);
        if (department != null) {
            jpql += " and bi.fromDepartment=:fdept ";
            m.put("fdept", department);
        }
        jpql += " group by bi.referredBy ";
        jpql += " order by bi.referredBy.person.name ";
        prescriptionSummaryReportRows = (List<PrescriptionSummaryReportRow>) (billFacade.findLightsByJpql(jpql, m, TemporalType.DATE));
    }

    public void processPresciptionListEvenWhenNoPatientData() {
        String jpql = (((((("select new " + " com.divudi.core.light.common.BillLight(bi.id, bi.deptId, bi.billDate, bi.billTime, ") + " coalesce(p.person.name, 'No Patient'), bi.netTotal) ") + " from Bill bi ") + " left join bi.patient p ") + " where bi.cancelled=:can ") + " and bi.billDate between :fd and :td ") + " and bi.billType=:bitype ";
        Map m = new HashMap();
        m.put("can", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bitype", BillType.PharmacySale);
        if (department != null) {
            jpql += " and bi.fromDepartment=:fdept ";
            m.put("fdept", department);
        }
        if (doctor != null) {
            jpql += " and bi.referredBy=:refDoc ";
            m.put("refDoc", doctor);
        }
        jpql += " order by bi.id ";
        billLights = (List<BillLight>) (billFacade.findLightsByJpql(jpql, m, TemporalType.DATE));
    }

    public void processPresciptionList() {
        String jpql = (((("select new " + " com.divudi.core.light.common.BillLight(bi.id, bi.deptId, bi.billDate, bi.billTime, bi.patient.person.name, bi.netTotal) ") + " from Bill bi ") + " where bi.cancelled=:can ") + " and bi.billDate between :fd and :td ") + " and bi.billType=:bitype ";
        Map m = new HashMap();
        m.put("can", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bitype", BillType.PharmacySale);
        if (department != null) {
            jpql += " and bi.fromDepartment=:fdept ";
            m.put("fdept", department);
        }
        if (doctor != null) {
            jpql += " and bi.referredBy=:refDoc ";
            m.put("refDoc", doctor);
        }
        jpql += " order by bi.id ";
        billLights = (List<BillLight>) (billFacade.findLightsByJpql(jpql, m, TemporalType.DATE));
    }

    // TODO(body: retention_shadowed_type_name)
    public void processPharmacySaleItemCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPharmacySaleItemCount — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void processOpdServiceCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processOpdServiceCount — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void processCollectingCentreTransactionReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processCollectingCentreTransactionReport — see lower::lir's module docs");
    }

    public void processCollectingCentreAgentHistory() {
        String jpql = (("select ah " + " from AgentHistory ah ") + " where ah.retired=:ret") + " and ah.createdAt between :fd and :td ";
        Map<String, Object> m = new HashMap<>();
        m.put("ret", false);
        m.put("fd", fromDate);
        m.put("td", toDate);
        if (collectingCentre != null) {
            jpql += " and ah.agency = :cc ";
            m.put("cc", collectingCentre);
        }
        agentHistories = agentHistoryFacade.findByJpql(jpql, m, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_shadowed_type_name)
    public void processCollectingCentreReciptReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processCollectingCentreReciptReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public Map<String, Object> getFiltersForCollectionCenterReciptReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForCollectionCenterReciptReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportCollectionCenterReciptReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCollectionCenterReciptReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void postProcessCollectionCenterReciptReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessCollectionCenterReciptReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createProfitMatrixDetailReport)
    public void createProfitMatrixReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createProfitMatrixReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void createDurationServiceReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDurationServiceReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void exportDurationServiceReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportDurationServiceReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private Map<String, Object> getFiltersForDurationServiceReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForDurationServiceReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void postProcessDurationServiceReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessDurationServiceReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private String namesForDurationServiceReport(List<?> values) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for namesForDurationServiceReport — see lower::lir's module docs");
    }

    private String formatDate(Date date, SimpleDateFormat sdf) {
        return date != null ? sdf.format(date) : "-";
    }

    private String personName(Person person) {
        return person != null && person.getNameWithTitle() != null ? person.getNameWithInitials() : "";
    }

    // TODO(body: retention_shadowed_type_name)
    private void createProfitMatrixSummaryReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createProfitMatrixSummaryReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void createProfitMatrixDetailReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createProfitMatrixDetailReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void downloadSummaryPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadSummaryPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void downloadDetailPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadDetailPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void processPharmacySaleReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processPharmacySaleReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private List<PharmacySaleDepartmentDTO> buildHierarchy(List<PharmacySaleItemDTO> flatItems) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildHierarchy — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void downloadPharmacySaleReportExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadPharmacySaleReportExcel — see lower::lir's module docs");
    }

    public String getBhtNo() {
        return bhtNo;
    }

    public void setBhtNo(String bhtNo) {
        this.bhtNo = bhtNo;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public List<AdmissionType> getAdmissionTypes() {
        return admissionTypes;
    }

    public void setAdmissionTypes(List<AdmissionType> admissionTypes) {
        this.admissionTypes = admissionTypes;
    }

    public List<RoomCategory> getRoomCategories() {
        return roomCategories;
    }

    public void setRoomCategories(List<RoomCategory> roomCategories) {
        this.roomCategories = roomCategories;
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

    public Date getServiceAddedFromDate() {
        return serviceAddedFromDate;
    }

    public void setServiceAddedFromDate(Date serviceAddedFromDate) {
        this.serviceAddedFromDate = serviceAddedFromDate;
    }

    public Date getServiceAddedToDate() {
        return serviceAddedToDate;
    }

    public void setServiceAddedToDate(Date serviceAddedToDate) {
        this.serviceAddedToDate = serviceAddedToDate;
    }

    public Date getInvoiceFromDate() {
        return invoiceFromDate;
    }

    public void setInvoiceFromDate(Date invoiceFromDate) {
        this.invoiceFromDate = invoiceFromDate;
    }

    public Date getInvoiceToDate() {
        return invoiceToDate;
    }

    public void setInvoiceToDate(Date invoiceToDate) {
        this.invoiceToDate = invoiceToDate;
    }

    public String getServiceGroup() {
        return serviceGroup;
    }

    public void setServiceGroup(String serviceGroup) {
        this.serviceGroup = serviceGroup;
    }

    public List<DurationServiceReportDTO> getDurationServiceReportRows() {
        if (durationServiceReportRows == null) {
            durationServiceReportRows = new ArrayList<>();
        }
        return durationServiceReportRows;
    }

    public void setDurationServiceReportRows(List<DurationServiceReportDTO> durationServiceReportRows) {
        this.durationServiceReportRows = durationServiceReportRows;
    }

    public List<ProfitMatrixRowDTO> getProfitMatrixSummaryRows() {
        return profitMatrixSummaryRows;
    }

    public void setProfitMatrixSummaryRows(List<ProfitMatrixRowDTO> profitMatrixSummaryRows) {
        this.profitMatrixSummaryRows = profitMatrixSummaryRows;
    }

    public List<ProfitMatrixRowDTO> getProfitMatrixDetailRows() {
        return profitMatrixDetailRows;
    }

    public void setProfitMatrixDetailRows(List<ProfitMatrixRowDTO> profitMatrixDetailRows) {
        this.profitMatrixDetailRows = profitMatrixDetailRows;
    }

    public PatientEncounterDto getPatientEncounterDto() {
        return patientEncounterDto;
    }

    public void setPatientEncounterDto(PatientEncounterDto patientEncounterDto) {
        this.patientEncounterDto = patientEncounterDto;
    }

    public PatientEncounterDto getPatientEncounterDtoForBhtNo() {
        return patientEncounterDtoForBhtNo;
    }

    public void setPatientEncounterDtoForBhtNo(PatientEncounterDto patientEncounterDtoForBhtNo) {
        this.patientEncounterDtoForBhtNo = patientEncounterDtoForBhtNo;
    }

    public boolean isInpatientDirectIssueCostingEnabled() {
        return configOptionApplicationController.getBooleanValueByKey("Manage Costing", true);
    }

    private static double nzd(Double d) {
        return d != null ? d : 0.0;
    }

    // TODO(body: retention_shadowed_type_name)
    public void processInpatientDirectIssueReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processInpatientDirectIssueReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private List<InpatientDirectIssueDepartmentDTO> buildInpatientDirectIssueHierarchy(List<InpatientDirectIssueItemDTO> flat) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildInpatientDirectIssueHierarchy — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void downloadInpatientDirectIssueExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadInpatientDirectIssueExcel — see lower::lir's module docs");
    }

    public List<InpatientDirectIssueDepartmentDTO> getInpatientDirectIssueDepartments() {
        return inpatientDirectIssueDepartments;
    }

    public double getInpatientDirectIssueTotalQty() {
        return inpatientDirectIssueTotalQty;
    }

    public double getInpatientDirectIssueTotalRetail() {
        return inpatientDirectIssueTotalRetail;
    }

    public double getInpatientDirectIssueTotalCost() {
        return inpatientDirectIssueTotalCost;
    }

    // TODO(body: retention_shadowed_type_name)
    private ExcelStyleBundle createStyleBundle(SXSSFWorkbook wb) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createStyleBundle — see lower::lir's module docs");
    }

    private CellStyle createBorderedStyle(SXSSFWorkbook wb) {
        CellStyle style = wb.createCellStyle();
        style.setBorderTop(BorderStyle.THIN);
        style.setBorderBottom(BorderStyle.THIN);
        style.setBorderLeft(BorderStyle.THIN);
        style.setBorderRight(BorderStyle.THIN);
        return style;
    }

    // TODO(body: retention_shadowed_type_name)
    private void createCell(Row row, int col, String value, CellStyle style) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCell — see lower::lir's module docs");
    }

    private void createNumericCell(Row row, int col, double value, CellStyle style) {
        Cell cell = row.createCell(col);
        cell.setCellValue(value);
        cell.setCellStyle(style);
    }

    // TODO(body: body_reaches_dropped_member:createCell)
    private int writeInfoRow(SXSSFSheet sheet, int rowIdx, String label, String value, ExcelStyleBundle styles) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for writeInfoRow — see lower::lir's module docs");
    }

    private String nullSafe(String value) {
        return value != null ? value : "";
    }

    // TODO(body: retention_shadowed_type_name)
    public void downloadPharmacySaleReportPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadPharmacySaleReportPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void addInfoRow(PdfPTable table, String label, String value, com.lowagie.text.Font labelFont, com.lowagie.text.Font valueFont) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addInfoRow — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void addPdfTextCell(PdfPTable table, String text, com.lowagie.text.Font font, java.awt.Color bgColor, int alignment) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPdfTextCell — see lower::lir's module docs");
    }

    private void addPdfNumberCell(PdfPTable table, double value, com.lowagie.text.Font font, java.awt.Color bgColor) {
        PdfPCell cell = new PdfPCell(new Phrase(String.format("%,.2f", value), font));
        cell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        cell.setPadding(2);
        if (bgColor != null) {
            cell.setBackgroundColor(bgColor);
        }
        table.addCell(cell);
    }

    private void addPdfNumberCell(PdfPTable table, Double value, com.lowagie.text.Font font, java.awt.Color bgColor) {
        addPdfNumberCell(table, value != null ? value : 0.0, font, bgColor);
    }

    // TODO(body: retention_shadowed_type_name)
    private void addPdfNumberCellBordered(PdfPTable table, Double value, com.lowagie.text.Font font, java.awt.Color bgColor) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPdfNumberCellBordered — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private int insertMetaDataAtTop(Workbook workbook, Sheet sheet, String title, Map<String, Object> filters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for insertMetaDataAtTop — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void downloadLabTestCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadLabTestCount — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void downloadPharmacySaleItemCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadPharmacySaleItemCount — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void downloadOpdServiceCount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadOpdServiceCount — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public Workbook exportToExcel(List<CategoryCount> reportList, String reportName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportToExcel — see lower::lir's module docs");
    }

    public String navigateToAssetRegister() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/assets/asset_register?faces-redirect=true";
    }

    public String navigateToLabReportsTestCount() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/test_count?faces-redirect=true";
    }

    public String navigateToLabPeakHourStatistics() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/peak_hour_statistics?faces-redirect=true";
    }

    public String navigateToLabInvetigationWiseReport() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/investigation_wise_report?faces-redirect=true";
    }

    public String navigateToExternalLaboratoryWorkloadReport() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/external_laboratory_workload?faces-redirect=true";
    }

    public String navigateToLaboratoryWorkloadReport() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/laboratory_workload?faces-redirect=true";
    }

    public String navigateToSampleCarrierReport() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/sample_carrier?faces-redirect=true";
    }

    public String navigateToInvestigationMonthEndSummery() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/investigation_month_end_summery?faces-redirect=true";
    }

    public String navigateToInvestigationMonthEndDetails() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/investigation_month_end_detailed?faces-redirect=true";
    }

    public String navigateToLabOrganismAntibioticSensitivityReport() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/organism_antibiotic_sensitivity?faces-redirect=true";
    }

    public String navigateToLabRegisterReport() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/lab_register?faces-redirect=true";
    }

    public String navigateToTurnAroundTimeDetails() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/turn_around_time_details?faces-redirect=true";
    }

    public String navigateToTestWiseCountReports() {
        return "/reports/lab/test_wise_count_report?faces-redirect=true";
    }

    public String navigateToAnnualTestStatistics() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/annual_test_statistics?faces-redirect=true";
    }

    public String navigateToPoStatusReport() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/assets/po_status_report?faces-redirect=true";
    }

    public String navigateToEmployeeAssetIssue() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/assets/employee_asset_issue?faces-redirect=true";
    }

    public String navigateToFixedAssetIssue() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/assets/fixed_asset_issue?faces-redirect=true";
    }

    public String navigateToAssetWarentyExpireReport() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/assets/asset_warranty_expire_report?faces-redirect=true";
    }

    public String navigateToAssetGrnReport() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/assets/asset_grn_report?faces-redirect=true";
    }

    public String navigateToAssetTransferReport() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/assets/assest_transfer_report?faces-redirect=true";
    }

    public String navigateToAssetAmcExpiryReport() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/assets/assest_amc_expiry_report?faces-redirect=true";
    }

    public String navigateToAssetAmcReport() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/assets/amc_report?faces-redirect=true";
    }

    public String navigateToTurnAroundTimeHourly() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/turn_around_time_hourly?faces-redirect=true";
    }

    public String navigateToCollectionCenterStatement() {
        if (institutionController.getItems() == null) {
            institutionController.fillItems();
        }
        return "/reports/lab/collection_center_statement?faces-redirect=true";
    }

    public String navigateToManagementAdmissionCountReport() {
        reportType = "Summary";
        return "/reports/managementReports/referring_doctor_wise_revenue?faces-redirect=true";
    }

    public String navigateToReferringDoctorWiseRevenueDto() {
        reportType = "Summary";
        referringDoctorRevenueDetailDtos = null;
        referringDoctorRevenueSummaryDtos = null;
        return "/reports/managementReports/referring_doctor_wise_revenue_dto?faces-redirect=true";
    }

    public String navigateToOtRoomWiseSergeryCount() {
        return "/reports/managementReports/ot_room_wise_surgery_count?faces-redirect=true";
    }

    public String navigateToRoomOccupancyReport() {
        return "/reports/managementReports/room_occupancy_report?faces-redirect=true";
    }

    public String navigateToSugeryStatus() {
        return "/reports/managementReports/surgery_status";
    }

    public String navigateToReferringDoctorWiseRevenue() {
        return "/reports/managementReports/re?faces-redirect=true";
    }

    public String navigateToSurgeryWiseCount() {
        return "/reports/managementReports/surgery_wise_count?faces-redirect=true";
    }

    public String navigateToSurgeryCountDoctorWise() {
        return "/reports/managementReports/surgery_count_doctor_wise?faces-redirect=true";
    }

    public String navigateToSurgeryCountTypeWise() {
        return "/reports/managementReports/surgery_count_type?faces-redirect=true";
    }

    public String navigateToAdmissionCountConsultationWise() {
        inwardReportController.clearAdmissionCountConsultantWiseReport();
        return "/reports/managementReports/admission_count_consultant_wise?faces-redirect=true";
    }

    public String navigateToAdmissionCountPaymentTypeWise() {
        return "/reports/managementReports/admission_count_payment_type_wise?faces-redirect=true";
    }

    public String navigateToManagementHospitalCensusReport() {
        return "/reports/managementReports/hospital_census?faces-redirect=true";
    }

    public String navigateToROOMOCCUPANCY() {
        return "/reports/managementReports/ROOM_OCCUPANCY?faces-redirect=true";
    }

    public String navigateToOpdWeeklyReport() {
        return "/reports/managementReports/opd_weekly?faces-redirect=true";
    }

    public String navigateToSpecialityDoctorWiseIncome() {
        return "/reports/managementReports/specility_doctor_wise_income_report?faces-redirect=true";
    }

    public String navigateToSpecialityWiseDemograhicData() {
        return "/reports/statisticsReports/speciality_wise_demographic_data?faces-redirect=true";
    }

    public String navigateToLeaveReport() {
        return "/reports/HRReports/leave_report?faces-redirect=true";
    }

    public String navigateToLeaveReportSummery() {
        return "/reports/HRReports/leave_report_summery?faces-redirect=true";
    }

    public String navigateToLateLeaveDetails() {
        return "/reports/HRReports/late_leave_details?faces-redirect=true";
    }

    public String navigateToLeaveSummeryReport() {
        return "/reports/HRReports/leave_summery_report?faces-redirect=true";
    }

    public String navigateToDepartmentReports() {
        return "/reports/HRReports/department_report?faces-redirect=true";
    }

    public String navigateToEmployeeDetails() {
        return "/reports/HRReports/employee_details?faces-redirect=true";
    }

    public String navigateToEmployeeToRetired() {
        return "/reports/HRReports/employee_to_retired?faces-redirect=true";
    }

    public String navigateToStaffShiftReport() {
        return "/reports/HRReports/staff_shift_report?faces-redirect=true";
    }

    public String navigateToRosterTimeAndVerifyTime() {
        return "/reports/HRReports/rosterTabel_verify_time?faces-redirect=true";
    }

    public String navigateToEmployeeEndofProbation() {
        return "/reports/HRReports/employee_end_of_probation?faces-redirect=true";
    }

    public String navigateToAttendanceReport() {
        return "/reports/HRReports/attendance_report?faces-redirect=true";
    }

    public String navigateToLateInAndEarlyOut() {
        return "/reports/HRReports/late_in_and_early_out?faces-redirect=true";
    }

    public String navigateToStaffShiftDetailsByStaff() {
        return "/reports/HRReports/staff_shift_details_by_staff?faces-redirect=true";
    }

    public String navigateToVerifiedReport() {
        return "/reports/HRReports/verified_report?faces-redirect=true";
    }

    public String navigateToHeadCountReport() {
        return "/reports/HRReports/head_count?faces-redirect=true";
    }

    public String navigateToFingerPrintRecordByLogged() {
        return "/reports/HRReports/fingerprint_record_by_logged?faces-redirect=true";
    }

    public String navigateToFingerPrintRecordByVerified() {
        return "/reports/HRReports/fingerprint_record_by_verified?faces-redirect=true";
    }

    public String navigateToFingerPrintRecordNoShiftSettled() {
        return "/reports/HRReports/fingerprint_record_no_shift_settled?faces-redirect=true";
    }

    public String navigateToEmployeeWorkedDayReport() {
        return "/reports/HRReports/employee_worked_day_report?faces-redirect=true";
    }

    public String navigateToEmployeeWorkedDayReportSalaryCycle() {
        return "/reports/HRReports/employee_worked_day_report_salary_cycle?faces-redirect=true";
    }

    public String navigateToMonthendEmployeeWorkingTimeAndOvertime() {
        return "/reports/HRReports/monthend_employee_working_Time_and_overtime?faces-redirect=true";
    }

    public String navigateToMonthEndEmployeeNoPayReportByMinutes() {
        return "/reports/HRReports/month_end_employee_nopay_report_by_minutes?faces-redirect=true";
    }

    public String navigateToMonthEndEmployeeSummery() {
        return "/reports/HRReports/month_end_employee_summery?faces-redirect=true";
    }

    public String navigateToFingerAnalysisReportBySalaryCycle() {
        return "/reports/HRReports/finger_analysis_report_by_salary_cycle?faces-redirect=true";
    }

    public String navigateToFingerPrintApprove() {
        return "/reports/HRReports/fingerprint_approve?faces-redirect=true";
    }

    public String navigateToStaffPayrollAccountant() {
        return "/reports/salary_reports/staff_payroll_accountant?faces-redirect=true?faces-redirect=true";
    }

    public String navigateToNopayandSalaryAllowanceReport() {
        return "/reports/salary_reports/nopay_and_salary_allowance_report?faces-redirect=true";
    }

    public String navigateToStaffSalaryBankWise() {
        return "/reports/salary_reports/staff_salary_bank_wise?faces-redirect=true";
    }

    public String navigateToEPF() {
        return "/reports/salary_reports/EPF?faces-redirect=true";
    }

    public String navigateToETF() {
        return "/reports/salary_reports/ETF?faces-redirect=true";
    }

    public String navigateToLeaveForm() {
        return "/reports/HRReports/leave_form?faces-redirect=true";
    }

    public String navigateToAdditionalFormReportVerification() {
        return "/reports/HRReports/additional_form_report_veification?faces-redirect=true";
    }

    public String navigateToOnlineFormStatus() {
        return "/reports/HRReports/online_form_status?faces-redirect=true";
    }

    public String navigateToPatientJourney() {
        return "/reports/stastistic_reports/patient_journey?faces-redirect=true";
    }

    public String navigateToAdmissionDischargeReport() {
        return "/reports/inpatientReports/admission_discharge_report?faces-redirect=true";
    }

    public String navigateToGoodInTransit() {
        return "/reports/inventoryReports/good_in_transit?faces-redirect=true";
    }

    public String navigateToGrnReport() {
        return "/reports/inventoryReports/grn_report?faces-redirect=true";
    }

    public String navigateToGrnReturnVarianceReport() {
        return "/reports/inventoryReports/grn_return_variance_report?faces-redirect=true";
    }

    public String navigateToGrnSummaryReport() {
        return "/reports/inventoryReports/grn_summary_report?faces-redirect=true";
    }

    public String navigateToSlowFastNoneMovement() {
        return "/reports/inventoryReports/slow_fast_none_movement?faces-redirect=true";
    }

    public String navigateToGrn() {
        return "/reports/inventoryReports/grn?faces-redirect=true";
    }

    public String navigateToBeforeStockTaking() {
        return "/reports/inventoryReports/before_stock_taking?faces-redirect=true";
    }

    public String navigateToAfterStockTaking() {
        return "/reports/inventoryReports/after_stock_taking?faces-redirect=true";
    }

    public String navigateToStockLedger() {
        return "/reports/inventoryReports/stock_ledger?faces-redirect=true";
    }

    public String navigateToStockLedgerDto() {
        return "/reports/inventoryReports/stock_ledger_dto?faces-redirect=true";
    }

    public String navigateToExpiryItem() {
        return "/reports/inventoryReports/expiry_item?faces-redirect=true";
    }

    public String navigateToIpUnsettledInvoices() {
        return "/reports/inpatientReports/ip_unsettled_invoices?faces-redirect=true";
    }

    public String navigateToRoomChange() {
        return "/reports/inpatientReports/room_change?faces-redirect=true";
    }

    @Deprecated
    public String navigateToconsumption() {
        return "/reports/inventoryReports/consumption?faces-redirect=true";
    }

    public String navigateToConsumptionDto() {
        return "/reports/inventoryReports/consumption_dto?faces-redirect=true";
    }

    // TODO(body: retention_shadowed_type_name)
    public String navigateToCostOfGoodSoldReports() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCostOfGoodSoldReports — see lower::lir's module docs");
    }

    public String navigateToClosingStockReport() {
        pharmacyReportController.setReportType("itemWise");
        reportTemplateFileIndexName = "Closing Stock Report";
        return "/reports/inventoryReports/closing_stock_report?faces-redirect=true";
    }

    public String navigateToBatchWiseStockReport() {
        pharmacyReportController.setReportType("batchWise");
        reportTemplateFileIndexName = "Batch Wise Stock Report";
        return "/reports/inventoryReports/closing_stock_report?faces-redirect=true";
    }

    public String navigateToAdmissionCategoryWiseAdmission() {
        return "/reports/inpatientReports/admission_category_wise_admission?faces-redirect=true";
    }

    public String navigateToAdmissionReport() {
        return "/reports/inpatientReports/ip_admission_report?faces-redirect=true";
    }

    public String navigateToIpServiceReport() {
        return "/reports/inpatientReports/ip_service_report?faces-redirect=true";
    }

    public String navigateToHospitalCensusReport() {
        return "/reports/inpatientReports/hospital_census_report?faces-redirect=true";
    }

    public String navigateToIncomeBillCountReport() {
        reportViewTypes = new ArrayList<>();
        reportViewTypes.add(ReportViewType.BY_BILL);
        reportViewTypes.add(ReportViewType.BY_BILL_ITEM);
        reportViewType = ReportViewType.BY_BILL_ITEM;
        return "/analytics/summaries/income_bill_counts?faces-redirect=true";
    }

    public String navigateToInpatientDirectIssueReport() {
        inpatientDirectIssueDepartments = null;
        inpatientDirectIssueTotalQty = 0.0;
        inpatientDirectIssueTotalRetail = 0.0;
        inpatientDirectIssueTotalCost = 0.0;
        item = null;
        patientEncounterDtoForBhtNo = null;
        return "/reports/inventoryReports/inpatient_direct_issue_report?faces-redirect=true";
    }

    public String navigateToStockTransferReport() {
        return "/reports/inventoryReports/stock_transfer_report?faces-redirect=true";
    }

    public String navigateToCostOfGoodsSold() {
        return "/reports/inventoryReports/cost_of_goods_sold?faces-redirect=true";
    }

    public String navigateToDiscount() {
        return "/reports/financialReports/discount?faces-redirect=true";
    }

    public String navigateToExcessSearchCreditCompany() {
        return "/reports/financialReports/credit_company_inward_excess?faces-redirect=true";
    }

    public String navigateToExcessAgeCreditCompany() {
        return "/reports/financialReports/credit_company_inward_excess_age?faces-redirect=true";
    }

    public String navigateToExcessSearch() {
        return "/reports/financialReports/cash_inward_excess?faces-redirect=true";
    }

    public String navigateToExcessAge() {
        return "/reports/financialReports/cash_inward_excess_age?faces-redirect=true";
    }

    public String navigateToOutsidePayment() {
        return "/reports/financialReports/outside_payment?faces-redirect=true";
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

    public InstitutionController getInstitutionController() {
        return institutionController;
    }

    public void setInstitutionController(InstitutionController institutionController) {
        this.institutionController = institutionController;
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

    public Machine getMachine() {
        return machine;
    }

    public void setMachine(Machine machine) {
        this.machine = machine;
    }

    public int getReportIndex() {
        return reportIndex;
    }

    public void setReportIndex(int reportIndex) {
        this.reportIndex = reportIndex;
    }

    // TODO(annotation: Override)
    public Institution getInstitution() {
        return institution;
    }

    // TODO(annotation: Override)
    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    // TODO(annotation: Override)
    public Department getDepartment() {
        return department;
    }

    // TODO(annotation: Override)
    public void setDepartment(Department department) {
        this.department = department;
    }

    public boolean hasFromDate() {
        return fromDate != null;
    }

    public boolean hasToDate() {
        return toDate != null;
    }

    // TODO(annotation: Override)
    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        return fromDate;
    }

    // TODO(annotation: Override)
    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    // TODO(annotation: Override)
    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    // TODO(annotation: Override)
    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public List<ItemCount> getReportLabTestCounts() {
        return reportLabTestCounts;
    }

    public void setReportLabTestCounts(List<ItemCount> reportLabTestCounts) {
        this.reportLabTestCounts = reportLabTestCounts;
    }

    public List<CategoryCount> getReportList() {
        return reportList;
    }

    public void setReportList(List<CategoryCount> reportList) {
        this.reportList = reportList;
    }

    public List<PatientJourneyRow> getPatientJourneyRows() {
        return patientJourneyRows;
    }

    public void setPatientJourneyRows(List<PatientJourneyRow> patientJourneyRows) {
        this.patientJourneyRows = patientJourneyRows;
    }

    public String getProcessBy() {
        return processBy;
    }

    public void setProcessBy(String processBy) {
        this.processBy = processBy;
    }

    public double getInvestigationResult() {
        return investigationResult;
    }

    public void setInvestigationResult(double investigationResult) {
        this.investigationResult = investigationResult;
    }

    public String getVisitType() {
        return visitType;
    }

    public Sex[] getSex() {
        return Sex.values();
    }

    public void setVisitType(String visitType) {
        this.visitType = visitType;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public String getDiagnosis() {
        return diagnosis;
    }

    public void setDiagnosis(String diagnosis) {
        this.diagnosis = diagnosis;
    }

    public Investigation getInvestigation() {
        return investigation;
    }

    public void setInvestigation(Investigation investigation) {
        this.investigation = investigation;
    }

    public String getPriorityType() {
        return priorityType;
    }

    public void setPriorityType(String priorityType) {
        this.priorityType = priorityType;
    }

    public String getPatientMrn() {
        return patientMrn;
    }

    public void setPatientMrn(String patientMrn) {
        this.patientMrn = patientMrn;
    }

    public String getTotalAverage() {
        return totalAverage;
    }

    public void setTotalAverage(String totalAverage) {
        this.totalAverage = totalAverage;
    }

    public String getVisit() {
        return visit;
    }

    public void setVisit(String visit) {
        this.visit = visit;
    }

    public Date getFinancialYear() {
        return financialYear;
    }

    public void setFinancialYear(Date financialYear) {
        this.financialYear = financialYear;
    }

    public Speciality getCurrentSpeciality() {
        return currentSpeciality;
    }

    public void setCurrentSpeciality(Speciality currentSpeciality) {
        this.currentSpeciality = currentSpeciality;
    }

    public Date getWarrentyStartDate() {
        if (warrentyStartDate == null) {
            warrentyStartDate = CommonFunctions.getEndOfDay();
        }
        return warrentyStartDate;
    }

    public void setWarrentyStartDate(Date warrentyStartDate) {
        this.warrentyStartDate = warrentyStartDate;
    }

    public Date getWarrentyEndDate() {
        if (warrentyEndDate == null) {
            warrentyEndDate = CommonFunctions.getEndOfMonth(toDate);
        }
        return warrentyEndDate;
    }

    public void setWarrentyEndDate(Date warrentyEndDate) {
        this.warrentyEndDate = warrentyEndDate;
    }

    public Date getAmcStartDate() {
        if (amcStartDate == null) {
            amcStartDate = CommonFunctions.getEndOfDay();
        }
        return amcStartDate;
    }

    public void setAmcStartDate(Date amcStartDate) {
        this.amcStartDate = amcStartDate;
    }

    public Date getAmcEndDate() {
        if (amcEndDate == null) {
            amcEndDate = CommonFunctions.getEndOfMonth(toDate);
        }
        return amcEndDate;
    }

    public void setAmcEndDate(Date amcEndDate) {
        this.amcEndDate = amcEndDate;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public Service getService() {
        return service;
    }

    public void setService(Service service) {
        this.service = service;
    }

    public String getInvoiceNumber() {
        return invoiceNumber;
    }

    public void setInvoiceNumber(String invoiceNumber) {
        this.invoiceNumber = invoiceNumber;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public Institution getCollectingCentre() {
        return collectingCentre;
    }

    public void setCollectingCentre(Institution collectingCentre) {
        this.collectingCentre = collectingCentre;
    }

    public Route getRoute() {
        return route;
    }

    public void setRoute(Route route) {
        this.route = route;
    }

    public String getPhn() {
        return phn;
    }

    public void setPhn(String phn) {
        this.phn = phn;
    }

    public List<ItemLight> getInvestigationsAndServices() {
        if (investigationsAndServices == null) {
            investigationsAndServices = itemApplicationController.getInvestigationsAndServices();
        }
        return investigationsAndServices;
    }

    public void setInvestigationsAndServices(List<ItemLight> investigationsAndServices) {
        this.investigationsAndServices = investigationsAndServices;
    }

    public ItemLight getItemLight() {
        if (item == null) {
            itemLight = null;
        } else {
            itemLight = new ItemLight(item);
        }
        return itemLight;
    }

    public void setItemLight(ItemLight itemLight) {
        this.itemLight = itemLight;
        if (itemLight == null) {
            item = null;
        } else {
            item = itemController.findItem(itemLight.getId());
        }
    }

    public BillItemStatus getStatus() {
        return status;
    }

    public void setStatus(BillItemStatus status) {
        this.status = status;
    }

    public Doctor getDoctor() {
        return doctor;
    }

    public void setDoctor(Doctor doctor) {
        this.doctor = doctor;
    }

    // TODO(body: retention_shadowed_type_name)
    public void processCollectingCentreTestWiseCountReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processCollectingCentreTestWiseCountReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void processCollectingCentreTestWiseCountReportWithoutCancellationsAndRefunds() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processCollectingCentreTestWiseCountReportWithoutCancellationsAndRefunds — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void processLabTestWiseCountReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processLabTestWiseCountReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public Map<String, Object> getFiltersForTestWiseCountReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForTestWiseCountReport — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void exportTestWiseCountReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportTestWiseCountReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void postProcessTestWiseCountReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessTestWiseCountReportExcel — see lower::lir's module docs");
    }

    public List<TestWiseCountReport> getTestWiseCounts() {
        return testWiseCounts;
    }

    public void setTestWiseCounts(List<TestWiseCountReport> testWiseCounts) {
        this.testWiseCounts = testWiseCounts;
    }

    public List<Institution> getCollectionCenters() {
        return collectionCenters;
    }

    public void setCollectionCenters(List<Institution> collectionCenters) {
        this.collectionCenters = collectionCenters;
    }

    public List<PrescriptionSummaryReportRow> getPrescriptionSummaryReportRows() {
        return prescriptionSummaryReportRows;
    }

    public void setPrescriptionSummaryReportRows(List<PrescriptionSummaryReportRow> prescriptionSummaryReportRows) {
        this.prescriptionSummaryReportRows = prescriptionSummaryReportRows;
    }

    public List<BillLight> getBillLights() {
        return billLights;
    }

    public void setBillLights(List<BillLight> billLights) {
        this.billLights = billLights;
    }

    public Person getPerson() {
        return person;
    }

    public void setPerson(Person person) {
        this.person = person;
    }

    public List<ItemCount> getReportOpdServiceCount() {
        return reportOpdServiceCount;
    }

    public void setReportOpdServiceCount(List<ItemCount> reportOpdServiceCount) {
        this.reportOpdServiceCount = reportOpdServiceCount;
    }

    public String navigateToDynamicReportSummary() {
        return "/reports/dynamic_reports/dynamic_report_summary?faces-redirect=true";
    }

    public List<AgentHistory> getAgentHistories() {
        return agentHistories;
    }

    public void setAgentHistories(List<AgentHistory> agentHistories) {
        this.agentHistories = agentHistories;
    }

    public Doctor getReferingDoctor() {
        return referingDoctor;
    }

    public void setReferingDoctor(Doctor referingDoctor) {
        this.referingDoctor = referingDoctor;
    }

    public PatientInvestigationStatus getPatientInvestigationStatus() {
        return patientInvestigationStatus;
    }

    public void setPatientInvestigationStatus(PatientInvestigationStatus patientInvestigationStatus) {
        this.patientInvestigationStatus = patientInvestigationStatus;
    }

    // TODO(annotation: Override)
    public Institution getSite() {
        return site;
    }

    // TODO(annotation: Override)
    public void setSite(Institution site) {
        this.site = site;
    }

    public Staff getToStaff() {
        return toStaff;
    }

    public void setToStaff(Staff toStaff) {
        this.toStaff = toStaff;
    }

    public WebUser getWebUser() {
        return webUser;
    }

    public void setWebUser(WebUser webUser) {
        this.webUser = webUser;
    }

    public void setPatientInvestigations(List<PatientInvestigation> patientInvestigations) {
        this.patientInvestigations = patientInvestigations;
    }

    public ReportTemplateRowBundle getBundle() {
        return bundle;
    }

    public void setBundle(ReportTemplateRowBundle bundle) {
        this.bundle = bundle;
    }

    public List<PatientInvestigation> getPatientInvestigations() {
        return patientInvestigations;
    }

    public List<PatientDepositHistory> getPatientDepositHistories() {
        return patientDepositHistories;
    }

    public void setPatientDepositHistories(List<PatientDepositHistory> patientDepositHistories) {
        this.patientDepositHistories = patientDepositHistories;
    }

    public List<AgentReferenceBook> getAgentReferenceBooks() {
        return agentReferenceBooks;
    }

    public double getTotalNetTotal() {
        return totalNetTotal;
    }

    public void setTotalNetTotal(Double totalNetTotal) {
        this.totalNetTotal = totalNetTotal;
    }

    public double getTotalInvoiceAmount() {
        return totalInvoiceAmount;
    }

    public void setTotalInvoiceAmount(Double totalInvoiceAmount) {
        this.totalInvoiceAmount = totalInvoiceAmount;
    }

    public double getTotalProfitMargin() {
        return totalProfitMargin;
    }

    public void setTotalProfitMargin(Double totalProfitMargin) {
        this.totalProfitMargin = totalProfitMargin;
    }

    public void setAgentReferenceBooks(List<AgentReferenceBook> agentReferenceBooks) {
        this.agentReferenceBooks = agentReferenceBooks;
    }

    public boolean isShowPaymentData() {
        boolean allowedToChange;
        allowedToChange = webUserController.hasPrivilege("LabSummeriesLevel3");
        if (allowedToChange) {
            showPaymentData = false;
        }
        return showPaymentData;
    }

    public void setShowPaymentData(boolean showPaymentData) {
        this.showPaymentData = showPaymentData;
    }

    public List<BillAndItemDataRow> getBillAndItemDataRows() {
        if (billAndItemDataRows == null) {
            billAndItemDataRows = new ArrayList<>();
        }
        return billAndItemDataRows;
    }

    public void setBillAndItemDataRows(List<BillAndItemDataRow> billAndItemDataRows) {
        this.billAndItemDataRows = billAndItemDataRows;
    }

    public BillAndItemDataRow getHeaderBillAndItemDataRow() {
        return headerBillAndItemDataRow;
    }

    public void setHeaderBillAndItemDataRow(BillAndItemDataRow headerBillAndItemDataRow) {
        this.headerBillAndItemDataRow = headerBillAndItemDataRow;
    }

    public Double getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Double totalCount) {
        this.totalCount = totalCount;
    }

    public Double getTotalHosFee() {
        return totalHosFee;
    }

    public void setTotalHosFee(Double totalHosFee) {
        this.totalHosFee = totalHosFee;
    }

    public Double getTotalCCFee() {
        return totalCCFee;
    }

    public void setTotalCCFee(Double totalCCFee) {
        this.totalCCFee = totalCCFee;
    }

    public Double getTotalProFee() {
        return totalProFee;
    }

    public void setTotalProFee(Double totalProFee) {
        this.totalProFee = totalProFee;
    }

    public double getHospitalFeeTotal() {
        return hospitalFeeTotal;
    }

    public void setHospitalFeeTotal(double hospitalFeeTotal) {
        this.hospitalFeeTotal = hospitalFeeTotal;
    }

    public double getCcFeeTotal() {
        return ccFeeTotal;
    }

    public void setCcFeeTotal(double ccFeeTotal) {
        this.ccFeeTotal = ccFeeTotal;
    }

    public double getProfessionalFeeTotal() {
        return professionalFeeTotal;
    }

    public void setProfessionalFeeTotal(double professionalFeeTotal) {
        this.professionalFeeTotal = professionalFeeTotal;
    }

    public double getEntireTotal() {
        return entireTotal;
    }

    public void setEntireTotal(double entireTotal) {
        this.entireTotal = entireTotal;
    }

    public List<String> getVoucherStatusOnDebtorSettlement() {
        voucherStatusOnDebtorSettlement = new ArrayList<>(Arrays.asList("Settled", "Partially Settled", "Unsettled"));
        return voucherStatusOnDebtorSettlement;
    }

    public void setVoucherStatusOnDebtorSettlement(List<String> voucherStatusOnDebtorSettlement) {
        this.voucherStatusOnDebtorSettlement = voucherStatusOnDebtorSettlement;
    }

    public String getSelectedVoucherStatusOnDebtorSettlement() {
        return selectedVoucherStatusOnDebtorSettlement;
    }

    public void setSelectedVoucherStatusOnDebtorSettlement(String selectedVoucherStatusOnDebtorSettlement) {
        this.selectedVoucherStatusOnDebtorSettlement = selectedVoucherStatusOnDebtorSettlement;
    }

    public BillItem getVoucherItem() {
        return voucherItem;
    }

    public void setVoucherItem(BillItem voucherItem) {
        this.voucherItem = voucherItem;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public double getTotalDiscount() {
        return totalDiscount;
    }

    public void setTotalDiscount(double totalDiscount) {
        this.totalDiscount = totalDiscount;
    }

    public double getTotalNetHosFee() {
        return totalNetHosFee;
    }

    public void setTotalNetHosFee(double totalNetHosFee) {
        this.totalNetHosFee = totalNetHosFee;
    }

    public Speciality getSpeciality() {
        return speciality;
    }

    public void setSpeciality(Speciality speciality) {
        this.speciality = speciality;
    }

    public Double getStaffFeeTotal() {
        return staffFeeTotal;
    }

    public void setStaffFeeTotal(Double staffFeeTotal) {
        this.staffFeeTotal = staffFeeTotal;
    }

    public Double getGrossFeeTotal() {
        return grossFeeTotal;
    }

    public void setGrossFeeTotal(Double grossFeeTotal) {
        this.grossFeeTotal = grossFeeTotal;
    }

    public Double getDiscountTotal() {
        return discountTotal;
    }

    public void setDiscountTotal(Double discountTotal) {
        this.discountTotal = discountTotal;
    }

    public Double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(Double netTotal) {
        this.netTotal = netTotal;
    }

    public List<String> getSiteIds() {
        return siteIds;
    }

    public void setSiteIds(List<String> siteIds) {
        this.siteIds = siteIds;
    }

    public String getReportTemplateFileIndexName() {
        return reportTemplateFileIndexName;
    }

    public void setReportTemplateFileIndexName(String reportTemplateFileIndexName) {
        this.reportTemplateFileIndexName = reportTemplateFileIndexName;
    }

    public List<BillTypeAtomic> getBillTypeAtomics() {
        return billTypeAtomics;
    }

    public void setBillTypeAtomics(List<BillTypeAtomic> billTypeAtomics) {
        this.billTypeAtomics = billTypeAtomics;
    }

    public BillTypeAtomic getBillTypeAtomic() {
        return billTypeAtomic;
    }

    public void setBillTypeAtomic(BillTypeAtomic billTypeAtomic) {
        this.billTypeAtomic = billTypeAtomic;
    }

    public double getTotalReagentFee() {
        return totalReagentFee;
    }

    public void setTotalReagentFee(double totalReagentFee) {
        this.totalReagentFee = totalReagentFee;
    }

    public double getTotalAdditionalFee() {
        return totalAdditionalFee;
    }

    public void setTotalAdditionalFee(double totalAdditionalFee) {
        this.totalAdditionalFee = totalAdditionalFee;
    }

    public ReportViewType getReportViewType() {
        return reportViewType;
    }

    public void setReportViewType(ReportViewType reportViewType) {
        this.reportViewType = reportViewType;
    }

    public List<ReportViewType> getReportViewTypes() {
        return reportViewTypes;
    }

    public void setReportViewTypes(List<ReportViewType> reportViewTypes) {
        this.reportViewTypes = reportViewTypes;
    }

    // TODO(annotation: Override)
    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    // TODO(annotation: Override)
    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    // TODO(annotation: Override)
    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    // TODO(annotation: Override)
    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    // TODO(body: retention_unresolved_type_name)
    public void createReferringDoctorWiseRevenueReportDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createReferringDoctorWiseRevenueReportDto — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void createReferringDoctorWiseRevenueDetailedReportDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createReferringDoctorWiseRevenueDetailedReportDto — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void createReferringDoctorWiseRevenueSummaryReportDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createReferringDoctorWiseRevenueSummaryReportDto — see lower::lir's module docs");
    }

    public List<ReferringDoctorRevenueDetailDTO> getReferringDoctorRevenueDetailDtos() {
        return referringDoctorRevenueDetailDtos;
    }

    public void setReferringDoctorRevenueDetailDtos(List<ReferringDoctorRevenueDetailDTO> referringDoctorRevenueDetailDtos) {
        this.referringDoctorRevenueDetailDtos = referringDoctorRevenueDetailDtos;
    }

    public List<ReferringDoctorRevenueSummaryDTO> getReferringDoctorRevenueSummaryDtos() {
        return referringDoctorRevenueSummaryDtos;
    }

    public void setReferringDoctorRevenueSummaryDtos(List<ReferringDoctorRevenueSummaryDTO> referringDoctorRevenueSummaryDtos) {
        this.referringDoctorRevenueSummaryDtos = referringDoctorRevenueSummaryDtos;
    }

    // TODO(body: retention_shadowed_type_name)
    public String getReferringDoctorRevenueExportFileName() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getReferringDoctorRevenueExportFileName — see lower::lir's module docs");
    }

    private String sanitizeFileName(String name) {
        if (name == null) {
            return "";
        }
        return name.replaceAll("[^a-zA-Z0-9\\-_]", "_").replaceAll("_+", "_");
    }

    public List<PharmacySaleDepartmentDTO> getPharmacySaleDepartments() {
        return pharmacySaleDepartments;
    }

    public void setPharmacySaleDepartments(List<PharmacySaleDepartmentDTO> pharmacySaleDepartments) {
        this.pharmacySaleDepartments = pharmacySaleDepartments;
    }

    // TODO(body: retention_shadowed_type_name)
    private Map<String, Object> getFiltersForPettyCasgPaymentReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForPettyCasgPaymentReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportPettyCashPaymentReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportPettyCashPaymentReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportPettyCashPaymentReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportPettyCashPaymentReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private Map<String, Object> getFiltersForDebtorSettlementReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForDebtorSettlementReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportDebtorSettlementReportToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportDebtorSettlementReportToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private PdfPTable createInfoTable(Map<String, Object> filters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createInfoTable — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void postProcessBillWiseItemMovementReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessBillWiseItemMovementReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public String getBillWiseItemMovementReportFileName() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillWiseItemMovementReportFileName — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private Map<String, Object> getFiltersForBillWiseItemMovementReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForBillWiseItemMovementReport — see lower::lir's module docs");
    }

    private static class ExcelStyleBundle {
        CellStyle title;
        CellStyle infoBold;
        CellStyle info;
        CellStyle header;
        CellStyle deptHeader;
        CellStyle billHeader;
        CellStyle normal;
        CellStyle number;
        CellStyle bhtTotal;
        CellStyle bhtTotalNumber;
        CellStyle deptTotal;
        CellStyle deptTotalNumber;
        CellStyle grandTotal;
        CellStyle grandTotalNumber;
    }
}
