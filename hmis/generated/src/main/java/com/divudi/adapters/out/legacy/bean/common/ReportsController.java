package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.domain.core.data.BillClassType; import com.divudi.domain.core.data.BillType; import com.divudi.core.data.BillTypeAtomic; import com.divudi.core.data.ItemLight; import com.divudi.core.data.PaymentMethod; import com.divudi.core.data.ReportTemplateRow; import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.core.entity.AgentHistory; import com.divudi.core.entity.Bill; import com.divudi.core.entity.BillFee; import com.divudi.core.entity.BillItem; import com.divudi.core.entity.BillSession; import com.divudi.core.entity.CancelledBill; import com.divudi.core.entity.Category; import com.divudi.core.entity.Department; import com.divudi.core.entity.Doctor; import com.divudi.core.entity.EncounterCreditCompany; import com.divudi.core.entity.Institution; import com.divudi.core.entity.Item; import com.divudi.core.entity.Patient; import com.divudi.core.entity.PatientDeposit; import com.divudi.core.entity.PatientEncounter; import com.divudi.core.entity.Payment; import com.divudi.core.entity.PaymentScheme; import com.divudi.core.entity.RefundBill; import com.divudi.core.entity.Route; import com.divudi.core.entity.ServiceSession; import com.divudi.core.entity.Speciality; import com.divudi.core.entity.Staff; import com.divudi.core.entity.Token; import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.BillFacade; import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade; import com.divudi.adapters.out.legacy.core.facade.BillItemFacade; import com.divudi.adapters.out.legacy.core.facade.DrawerFacade; import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade; import com.divudi.adapters.out.legacy.core.facade.PatientFacade; import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade; import com.divudi.adapters.out.legacy.core.facade.PatientReportFacade; import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.itextpdf.text.*;
import java.io.*;
import java.time.*;
import java.util.*;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xddf.usermodel.chart.*;
import org.apache.poi.xssf.usermodel.*;

import com.divudi.adapters.out.legacy.bean.collectingCentre.CollectingCentreBillController;
import com.divudi.bean.common.AgentAndCcApplicationController;
import com.divudi.adapters.out.legacy.bean.lab.PatientInvestigationController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyController;
import com.divudi.domain.core.data.analytics.ReportTemplateType;
import com.divudi.adapters.out.legacy.core.data.dataStructure.InstitutionBillEncounter;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.data.reports.CollectionCenterReport;
import com.divudi.core.data.reports.FinancialReport;
import com.divudi.core.data.reports.LaboratoryReport;
import com.divudi.core.data.reports.ManagementReport;
import com.divudi.core.entity.cashTransaction.CashBookEntry;
import com.divudi.core.entity.cashTransaction.Drawer;
import com.divudi.core.entity.channel.AgentReferenceBook;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.RoomCategory;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.lab.PatientReport;
import com.divudi.core.entity.lab.PatientReportItemValue;
import com.divudi.core.light.common.BillLight;
import com.divudi.core.light.common.BillSummaryRow;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.PharmacyBean;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.awt.Image;
import java.io.Serializable;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.time.format.DateTimeFormatter;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.util.CellRangeAddress;
import org.jfree.chart.ChartFactory;
import org.jfree.chart.ChartUtils;
import org.jfree.chart.JFreeChart;
import org.jfree.data.category.DefaultCategoryDataset;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;

// TODO(field: ejb_reference_not_carried: billFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: paymentFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: billFeeFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: billItemFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: patientInvestigationFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: stockFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: patientReportFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: patientReportItemValueFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: patientFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: drawerFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: peFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: patientEncounterFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: encounterCreditCompanyFacade: ejb_ref_unresolved)
// TODO(field: ejb_reference_not_carried: agentReferenceBookFacade: ejb_ref_unresolved)
// TODO(field: ui_component_library_type_not_emitted: downloadingExcel: StreamedContent)
// TODO(ui_runtime_type_not_carried: p:fileUpload)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class ReportsController implements Serializable {

    public ReportsController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private PharmacyBean pharmacyBean;

    @Autowired
    @Lazy
    private ReportTimerController reportTimerController;

    @Inject
    private SessionController sessionController;

    @Inject
    TransferController transferController;

    @Inject
    private DepartmentController departmentController;

    @Inject
    CollectingCentreBillController collectingCentreBillController;

    @Inject
    private WebUserController webUserController;

    @Inject
    PharmacyController pharmacyController;

    @Inject
    PatientInvestigationController patientInvestigationController;

    @Inject
    AgentAndCcApplicationController agentAndCcApplicationController;

    private List<PatientEncounter> patientEncounters;

    private String visitType;

    private String methodType;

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

    private PaymentMethod paymentMethod;

    private List<PaymentMethod> paymentMethods;

    private List<Bill> bills;

    private List<Payment> payments;

    private List<BillLight> billLights;

    private List<BillSummaryRow> billSummaryRows;

    private List<Bill> selectedBills;

    private List<Bill> aceptPaymentBills;

    private List<BillFee> billFees;

    private List<BillFee> billFeesDone;

    private List<BillItem> billItems;

    private List<PatientInvestigation> patientInvestigations;

    private List<PatientReport> patientReports;

    private List<PatientReportItemValue> organismAntibioticSensitivityData;

    private List<PatientInvestigation> patientInvestigationsSigle;

    private BillTypeAtomic billTypeAtomic;

    private BillClassType billClassType;

    private Institution collectingCentre;

    private RoomCategory roomCategory;

    private List<ReportTemplateRow> filteredReportTemplateRows;

    BillSummaryRow billSummaryRow;

    Bill cancellingIssueBill;

    Bill bill;

    Speciality speciality;

    PatientEncounter patientEncounter;

    Staff staff;

    Item item;

    double dueTotal;

    double doneTotal;

    double netTotal;

    private double totalBillCount;

    private double grossTotal;

    private double discount;

    ServiceSession selectedServiceSession;

    Staff currentStaff;

    private String mrnNo;

    List<BillItem> billItem;

    List<PatientInvestigation> userPatientInvestigations;

    double netTotalValue;

    private double payableByPatient;

    private double payableByCompany;

    private double gopAmount;

    private double dueByCompany;

    double billed;

    double paidByPatient;

    double paidByCompany;

    private ItemLight investigationCode;

    String menuBarSearchText;

    String smsText;

    String uniqueSmsText;

    boolean channelingPanelVisible;

    boolean pharmacyPanelVisible;

    boolean opdPanelVisible;

    boolean inwardPanelVisible;

    boolean labPanelVisile;

    boolean patientPanelVisible;

    ReportKeyWord reportKeyWord;

    private Route route;

    List<Bill> channellingBills;

    List<BillSession> billSessions;

    List<Bill> opdBills;

    List<Bill> pharmacyBills;

    List<Admission> admissions;

    List<PatientInvestigation> pis;

    List<Patient> patients;

    List<String> telephoneNumbers;

    List<String> selectedTelephoneNumbers;

    BillSession selectedBillSession;

    private Institution creditCompany;

    private Institution otherInstitution;

    private Institution institution;

    private Department department;

    List<Bill> prescreptionBills;

    private Department fromDepartment;

    private Department toDepartment;

    private Institution fromInstitution;

    private Institution toInstitution;

    private int manageListIndex;

    private Patient patient;

    private Institution dealer;

    private List<Bill> grnBills;

    Bill currentBill;

    private Long currentBillId;

    private Bill preBill;

    boolean billPreview;

    private Long barcodeIdLong;

    private Date maxDate;

    private Doctor referingDoctor;

    private Month month;

    private PaymentScheme paymentScheme;

    private String remarks;

    private double cashTotal;

    private double cardTotal;

    private double chequeTotal;

    private double slipTotal;

    private double totalOfOtherPayments;

    private double billCount;

    private Token token;

    private int managePaymentIndex = -1;

    private double hosTotal;

    private double staffTotal;

    private double discountTotal;

    private double amountTotal;

    double totalPaying;

    private String cashBookNumber;

    private String invoiceNumber;

    private boolean duplicateBillView;

    private ReportTemplateRowBundle bundle;

    private ReportTemplateRowBundle bundleBillItems;

    private List<CashBookEntry> cashBookEntries;

    private Institution site;

    private Institution toSite;

    private List<Drawer> drawerList;

    private Drawer selectedDrawer;

    private int opdAnalyticsIndex;

    private AdmissionType admissionType;

    private List<AgentHistory> agentHistories;

    private String searchType;

    private String reportType;

    private String serviceGroup;

    private boolean withProfessionalFee;

    private Drawer drawer;

    private Department serviceDepartment;

    private Department billedDepartment;

    private List<Department> departments;

    private Map<Integer, Map<String, Map<Integer, Double>>> groupedBillItemsWeekly;

    private Map<String, Map<Integer, Double>> groupedBillItemsWeeklyValues7to7;

    private Map<String, Map<Integer, Double>> groupedBillItemsWeeklyValues7to1;

    private Map<String, Map<Integer, Double>> groupedBillItemsWeeklyValues1to7;

    double total;

    double paid;

    double creditPaid;

    double creditUsed;

    double calTotal;

    double totalVat;

    double totalVatCalculatedValue;

    private int rowCounter = 0;

    private Map<Institution, Map<YearMonth, Bill>> groupedCollectingCenterWiseBillsMonthly;

    private Map<Route, Map<YearMonth, Bill>> groupedRouteWiseBillsMonthly;

    private List<YearMonth> yearMonths;

    private String settlementStatus;

    private String dischargedStatus;

    private String selectedDateType = "invoice";

    private Investigation investigation;

    Map<Integer, Map<String, Map<Integer, Double>>> weeklyDailyBillItemMap7to7;

    Map<Integer, Map<String, Map<Integer, Double>>> weeklyDailyBillItemMap7to1;

    Map<Integer, Map<String, Map<Integer, Double>>> weeklyDailyBillItemMap1to7;

    // TODO(initializer: unsupported_form)
    Map<PatientEncounter, List<Bill>> billPatientEncounterMap;

    private Map<Institution, List<InstitutionBillEncounter>> billInstitutionEncounterMap;

    private Map<PatientEncounter, List<InstitutionBillEncounter>> institutionBillPatientEncounterMap;

    private int globalIndex;

    // TODO(initializer: unsupported_form)
    Map<Institution, Double> instituteGopMap;

    // TODO(initializer: unsupported_form)
    Map<Institution, Double> institutPaidByCompanyMap;

    // TODO(initializer: unsupported_form)
    Map<Institution, Double> institutePayableByCompanyMap;

    // TODO(initializer: unsupported_form)
    Map<Institution, Double> instituteDueByCompanyMap;

    private Map<PatientEncounter, Double> patientEncounterGopMap;

    private Map<PatientEncounter, Double> patientEncounterPaidByCompanyMap;

    private Map<String, Map<String, EncounterCreditCompany>> encounterCreditCompanyMap;

    private Institution institutionOfDepartment;

    private boolean withInactiveBooks;

    private boolean withDeletedBooks;

    private boolean withoutDateRange;

    private boolean showChart;

    boolean paginator = true;

    int rows = 20;
    // TODO(methods_dropped_legacy_signature: getFile, setFile, getDownloadingExcel, setDownloadingExcel)

    public boolean isWithoutDateRange() {
        return withoutDateRange;
    }

    public void setWithoutDateRange(boolean withoutDateRange) {
        this.withoutDateRange = withoutDateRange;
    }

    public boolean isWithInactiveBooks() {
        return withInactiveBooks;
    }

    public void setWithInactiveBooks(boolean withInactiveBooks) {
        this.withInactiveBooks = withInactiveBooks;
    }

    public boolean isWithDeletedBooks() {
        return withDeletedBooks;
    }

    public void setWithDeletedBooks(boolean withDeletedBooks) {
        this.withDeletedBooks = withDeletedBooks;
    }

    public Institution getInstitutionOfDepartment() {
        return institutionOfDepartment;
    }

    public Map<PatientEncounter, List<InstitutionBillEncounter>> getInstitutionBillPatientEncounterMap() {
        if (institutionBillPatientEncounterMap == null) {
            institutionBillPatientEncounterMap = new HashMap<>();
        }
        return institutionBillPatientEncounterMap;
    }

    public void setInstitutionBillPatientEncounterMap(Map<PatientEncounter, List<InstitutionBillEncounter>> institutionBillPatientEncounterMap) {
        if (institutionBillPatientEncounterMap == null) {
            institutionBillPatientEncounterMap = new HashMap<>();
        }
        this.institutionBillPatientEncounterMap = institutionBillPatientEncounterMap;
    }

    public Map<PatientEncounter, Double> getPatientEncounterGopMap() {
        if (patientEncounterGopMap == null) {
            patientEncounterGopMap = new HashMap<>();
        }
        return patientEncounterGopMap;
    }

    public void setPatientEncounterGopMap(Map<PatientEncounter, Double> patientEncounterGopMap) {
        this.patientEncounterGopMap = patientEncounterGopMap;
    }

    public Map<PatientEncounter, Double> getPatientEncounterPaidByCompanyMap() {
        if (patientEncounterPaidByCompanyMap == null) {
            patientEncounterPaidByCompanyMap = new HashMap<>();
        }
        return patientEncounterPaidByCompanyMap;
    }

    public void setPatientEncounterPaidByCompanyMap(Map<PatientEncounter, Double> patientEncounterPaidByCompanyMap) {
        this.patientEncounterPaidByCompanyMap = patientEncounterPaidByCompanyMap;
    }

    public int nextRowCounter() {
        return ++rowCounter;
    }

    public void resetCounter() {
        rowCounter = 0;
    }

    public void setInstitutionOfDepartment(Institution institutionOfDepartment) {
        this.institutionOfDepartment = institutionOfDepartment;
    }

    public Map<Institution, List<InstitutionBillEncounter>> getBillInstitutionEncounterMap() {
        return billInstitutionEncounterMap;
    }

    public void setBillInstitutionEncounterMap(Map<Institution, List<InstitutionBillEncounter>> billInstitutionEncounterMap) {
        if (billInstitutionEncounterMap == null) {
            billInstitutionEncounterMap = new HashMap<>();
        }
        this.billInstitutionEncounterMap = billInstitutionEncounterMap;
    }

    public Map<Institution, Double> getInstituteGopMap() {
        return instituteGopMap;
    }

    public void setInstituteGopMap(Map<Institution, Double> instituteGopMap) {
        this.instituteGopMap = instituteGopMap;
    }

    public Map<Institution, Double> getInstitutPaidByCompanyMap() {
        return institutPaidByCompanyMap;
    }

    public void setInstitutPaidByCompanyMap(Map<Institution, Double> institutPaidByCompanyMap) {
        this.institutPaidByCompanyMap = institutPaidByCompanyMap;
    }

    public Map<Institution, Double> getInstitutePayableByCompanyMap() {
        return institutePayableByCompanyMap;
    }

    public void setInstitutePayableByCompanyMap(Map<Institution, Double> institutePayableByCompanyMap) {
        this.institutePayableByCompanyMap = institutePayableByCompanyMap;
    }

    public Map<Institution, Double> getInstituteDueByCompanyMap() {
        return instituteDueByCompanyMap;
    }

    public void setInstituteDueByCompanyMap(Map<Institution, Double> instituteDueByCompanyMap) {
        this.instituteDueByCompanyMap = instituteDueByCompanyMap;
    }

    // TODO(body: body_reaches_dropped_member:patientEncounterFacade)
    public PatientEncounterFacade getPatientEncounterFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPatientEncounterFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:patientEncounterFacade)
    public void setPatientEncounterFacade(PatientEncounterFacade patientEncounterFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPatientEncounterFacade — see lower::lir's module docs");
    }

    public int getGlobalIndex() {
        return globalIndex;
    }

    public void setGlobalIndex(int globalIndex) {
        this.globalIndex = globalIndex;
    }

    public void resetGlobalIndex() {
        globalIndex = 0;
    }

    public double getPayableByPatient() {
        return payableByPatient;
    }

    public double getPayableByCompany() {
        return payableByCompany;
    }

    public void setPayableByCompany(double payableByCompany) {
        this.payableByCompany = payableByCompany;
    }

    public double getDueByCompany() {
        return dueByCompany;
    }

    public void setDueByCompany(double dueByCompany) {
        this.dueByCompany = dueByCompany;
    }

    public double getGopAmount() {
        return gopAmount;
    }

    public void setGopAmount(double gopAmount) {
        this.gopAmount = gopAmount;
    }

    public void setPayableByPatient(double payableByPatient) {
        this.payableByPatient = payableByPatient;
    }

    public Map<String, Map<String, EncounterCreditCompany>> getEncounterCreditCompanyMap() {
        if (encounterCreditCompanyMap == null) {
            encounterCreditCompanyMap = new HashMap<>();
        }
        return encounterCreditCompanyMap;
    }

    public void setEncounterCreditCompanyMap(Map<String, Map<String, EncounterCreditCompany>> encounterCreditCompanyMap) {
        this.encounterCreditCompanyMap = encounterCreditCompanyMap;
    }

    public int getNextIndex() {
        return ++globalIndex;
    }

    public String getDischargedStatus() {
        return dischargedStatus;
    }

    public void setDischargedStatus(String dischargedStatus) {
        this.dischargedStatus = dischargedStatus;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    // getFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // setFile() not reproduced: its real signature needs org.primefaces.model.file.UploadedFile — no equivalent in the target stack.

    // TODO(body: body_reaches_dropped_member:patientReportFacade)
    public PatientReportFacade getPatientReportFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPatientReportFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:patientReportFacade)
    public void setPatientReportFacade(PatientReportFacade patientReportFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPatientReportFacade — see lower::lir's module docs");
    }

    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }

    public String getSelectedDateType() {
        return selectedDateType;
    }

    public void setSelectedDateType(String selectedDateType) {
        this.selectedDateType = selectedDateType;
    }

    public Investigation getInvestigation() {
        return investigation;
    }

    public void setInvestigation(Investigation investigation) {
        this.investigation = investigation;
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

    public String getServiceGroup() {
        return serviceGroup;
    }

    public void setServiceGroup(String serviceGroup) {
        this.serviceGroup = serviceGroup;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public Map<Integer, Map<String, Map<Integer, Double>>> getWeeklyDailyBillItemMap7to7() {
        return weeklyDailyBillItemMap7to7;
    }

    public void setWeeklyDailyBillItemMap7to7(Map<Integer, Map<String, Map<Integer, Double>>> weeklyDailyBillItemMap7to7) {
        this.weeklyDailyBillItemMap7to7 = weeklyDailyBillItemMap7to7;
    }

    public Map<Integer, Map<String, Map<Integer, Double>>> getWeeklyDailyBillItemMap7to1() {
        return weeklyDailyBillItemMap7to1;
    }

    public void setWeeklyDailyBillItemMap7to1(Map<Integer, Map<String, Map<Integer, Double>>> weeklyDailyBillItemMap7to1) {
        this.weeklyDailyBillItemMap7to1 = weeklyDailyBillItemMap7to1;
    }

    public Map<Integer, Map<String, Map<Integer, Double>>> getWeeklyDailyBillItemMap1to7() {
        return weeklyDailyBillItemMap1to7;
    }

    public void setWeeklyDailyBillItemMap1to7(Map<Integer, Map<String, Map<Integer, Double>>> weeklyDailyBillItemMap1to7) {
        this.weeklyDailyBillItemMap1to7 = weeklyDailyBillItemMap1to7;
    }

    // TODO(body: body_reaches_dropped_member:patientFacade)
    public PatientFacade getPatientFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPatientFacade — see lower::lir's module docs");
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

    public String getInvoiceNumber() {
        return invoiceNumber;
    }

    public void setInvoiceNumber(String invoiceNumber) {
        this.invoiceNumber = invoiceNumber;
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

    public Doctor getReferingDoctor() {
        return referingDoctor;
    }

    public void setReferingDoctor(Doctor referingDoctor) {
        this.referingDoctor = referingDoctor;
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

    public List<ReportTemplateRow> getFilteredReportTemplateRows() {
        if (filteredReportTemplateRows == null) {
            filteredReportTemplateRows = new ArrayList<>();
        }
        return filteredReportTemplateRows;
    }

    public void setFilteredReportTemplateRows(List<ReportTemplateRow> filteredReportTemplateRows) {
        this.filteredReportTemplateRows = filteredReportTemplateRows;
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

    public Date getMaxDate() {
        maxDate = CommonFunctions.getEndOfDay(new Date());
        return maxDate;
    }

    public Map<Integer, Map<String, Map<Integer, Double>>> getGroupedBillItemsWeekly() {
        return groupedBillItemsWeekly;
    }

    public void setGroupedBillItemsWeekly(Map<Integer, Map<String, Map<Integer, Double>>> groupedBillItemsWeekly) {
        this.groupedBillItemsWeekly = groupedBillItemsWeekly;
    }

    public Map<String, Map<Integer, Double>> getGroupedBillItemsWeeklyValues7to7() {
        return groupedBillItemsWeeklyValues7to7;
    }

    public void setGroupedBillItemsWeeklyValues7to7(Map<String, Map<Integer, Double>> groupedBillItemsWeeklyValues7to7) {
        this.groupedBillItemsWeeklyValues7to7 = groupedBillItemsWeeklyValues7to7;
    }

    public Map<String, Map<Integer, Double>> getGroupedBillItemsWeeklyValues7to1() {
        return groupedBillItemsWeeklyValues7to1;
    }

    public void setGroupedBillItemsWeeklyValues7to1(Map<String, Map<Integer, Double>> groupedBillItemsWeeklyValues7to1) {
        this.groupedBillItemsWeeklyValues7to1 = groupedBillItemsWeeklyValues7to1;
    }

    public Map<String, Map<Integer, Double>> getGroupedBillItemsWeeklyValues1to7() {
        return groupedBillItemsWeeklyValues1to7;
    }

    public void setGroupedBillItemsWeeklyValues1to7(Map<String, Map<Integer, Double>> groupedBillItemsWeeklyValues1to7) {
        this.groupedBillItemsWeeklyValues1to7 = groupedBillItemsWeeklyValues1to7;
    }

    public Map<PatientEncounter, List<Bill>> getBillPatientEncounterMap() {
        return billPatientEncounterMap;
    }

    public void setBillPatientEncounterMap(Map<PatientEncounter, List<Bill>> billPatientEncounterMap) {
        this.billPatientEncounterMap = billPatientEncounterMap;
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

    public String getCashBookNumber() {
        return cashBookNumber;
    }

    public void setCashBookNumber(String cashBookNumber) {
        this.cashBookNumber = cashBookNumber;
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

    // TODO(body: body_reaches_dropped_member:drawerFacade)
    public DrawerFacade getDrawerFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDrawerFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:drawerFacade)
    public void setDrawerFacade(DrawerFacade drawerFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setDrawerFacade — see lower::lir's module docs");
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

    public Month getMonth() {
        return month;
    }

    public void setMonth(Month month) {
        this.month = month;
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

    public List<Month> getMonths() {
        return Arrays.asList(Month.values());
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

    // TODO(body: body_reaches_dropped_member:billFacade)
    public BillFacade getBillFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billFacade)
    public void setBillFacade(BillFacade billFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setBillFacade — see lower::lir's module docs");
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public WebUserController getWebUserController() {
        return webUserController;
    }

    public void setWebUserController(WebUserController webUserController) {
        this.webUserController = webUserController;
    }

    // TODO(body: body_reaches_dropped_member:billFeeFacade)
    public BillFeeFacade getBillFeeFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillFeeFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billFeeFacade)
    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setBillFeeFacade — see lower::lir's module docs");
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

    // TODO(body: body_reaches_dropped_member:patientInvestigationFacade)
    public PatientInvestigationFacade getPatientInvestigationFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPatientInvestigationFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:patientInvestigationFacade)
    public void setPatientInvestigationFacade(PatientInvestigationFacade patientInvestigationFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPatientInvestigationFacade — see lower::lir's module docs");
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    // TODO(body: body_reaches_dropped_member:billItemFacade)
    public BillItemFacade getBillItemFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillItemFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:billItemFacade)
    public void setBillItemFacade(BillItemFacade billItemFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setBillItemFacade — see lower::lir's module docs");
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

    public List<AgentHistory> getAgentHistories() {
        return agentHistories;
    }

    public void setAgentHistories(List<AgentHistory> agentHistories) {
        this.agentHistories = agentHistories;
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

    public double getBilled() {
        return billed;
    }

    public void setBilled(double billed) {
        this.billed = billed;
    }

    public double getPaidByPatient() {
        return paidByPatient;
    }

    public void setPaidByPatient(double paidByPatient) {
        this.paidByPatient = paidByPatient;
    }

    public double getPaidByCompany() {
        return paidByCompany;
    }

    public void setPaidByCompany(double paidByCompany) {
        this.paidByCompany = paidByCompany;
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

    public Date getCurrentDate() {
        return new Date();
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

    public Institution getCollectingCentre() {
        return collectingCentre;
    }

    public void setCollectingCentre(Institution collectingCentre) {
        this.collectingCentre = collectingCentre;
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

    public Route getRoute() {
        return route;
    }

    public void setRoute(Route route) {
        this.route = route;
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

    // TODO(body: body_reaches_dropped_member:stockFacade)
    public StockFacade getStockFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStockFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:stockFacade)
    public void setStockFacade(StockFacade stockFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setStockFacade — see lower::lir's module docs");
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    // TODO(body: body_reaches_dropped_member:peFacade)
    public PatientEncounterFacade getPeFacade() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPeFacade — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:peFacade)
    public void setPeFacade(PatientEncounterFacade peFacade) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPeFacade — see lower::lir's module docs");
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public List<PatientEncounter> getPatientEncounters() {
        return patientEncounters;
    }

    public void setPatientEncounters(List<PatientEncounter> patientEncounters) {
        this.patientEncounters = patientEncounters;
    }

    public ItemLight getInvestigationCode() {
        return investigationCode;
    }

    public void setInvestigationCode(ItemLight investigationCode) {
        this.investigationCode = investigationCode;
    }

    public double getPaid() {
        return paid;
    }

    public void setPaid(double paid) {
        this.paid = paid;
    }

    public RoomCategory getRoomCategory() {
        return roomCategory;
    }

    public void setRoomCategory(RoomCategory roomCategory) {
        this.roomCategory = roomCategory;
    }

    public double getCreditPaid() {
        return creditPaid;
    }

    public void setCreditPaid(double creditPaid) {
        this.creditPaid = creditPaid;
    }

    public String getSettlementStatus() {
        return settlementStatus;
    }

    public void setSettlementStatus(String settlementStatus) {
        this.settlementStatus = settlementStatus;
    }

    public Map<Institution, Map<YearMonth, Bill>> getGroupedCollectingCenterWiseBillsMonthly() {
        return groupedCollectingCenterWiseBillsMonthly;
    }

    public void setGroupedCollectingCenterWiseBillsMonthly(Map<Institution, Map<YearMonth, Bill>> groupedCollectingCenterWiseBillsMonthly) {
        this.groupedCollectingCenterWiseBillsMonthly = groupedCollectingCenterWiseBillsMonthly;
    }

    public List<YearMonth> getYearMonths() {
        return yearMonths;
    }

    public void setYearMonths(List<YearMonth> yearMonths) {
        this.yearMonths = yearMonths;
    }

    public Map<Route, Map<YearMonth, Bill>> getGroupedRouteWiseBillsMonthly() {
        return groupedRouteWiseBillsMonthly;
    }

    public void setGroupedRouteWiseBillsMonthly(Map<Route, Map<YearMonth, Bill>> groupedRouteWiseBillsMonthly) {
        this.groupedRouteWiseBillsMonthly = groupedRouteWiseBillsMonthly;
    }

    public boolean isShowChart() {
        return showChart;
    }

    public void setShowChart(boolean showChart) {
        this.showChart = showChart;
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateSampleCarrierReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateSampleCarrierReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private ReportTemplateRowBundle generateSampleCarrierBillItems(List<BillTypeAtomic> bts) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateSampleCarrierBillItems — see lower::lir's module docs");
    }

    private String fmt(Object v) {
        if (v == null) return "-";
        if (v instanceof BigDecimal) {
            return ((BigDecimal) v).setScale(2, RoundingMode.HALF_UP).toString();
        }
        if (v instanceof Number) {
            return String.format("%,.2f", ((Number) v).doubleValue());
        }
        return v.toString();
    }

    // TODO(body: retention_unresolved_qualified_name)
    private com.itextpdf.text.pdf.PdfPCell textCell(String text, com.itextpdf.text.Font font) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for textCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private com.itextpdf.text.pdf.PdfPCell numCell(Object val, com.itextpdf.text.Font font) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for numCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<String, Object> getFiltersForSampleCarrierReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForSampleCarrierReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportSampleCarrierReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportSampleCarrierReportToPDF — see lower::lir's module docs");
    }

    public String fromDateFormatted() {
        return new SimpleDateFormat("dd_MM_yyyy").format(getFromDate());
    }

    public String toDateFormatted() {
        return new SimpleDateFormat("dd_MM_yyyy").format(getToDate());
    }

    // TODO(body: retention_unresolved_type_name)
    public void postProcessSampleCarrierReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessSampleCarrierReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generatePackageReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePackageReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private ReportTemplateRowBundle generateBillItems(List<BillTypeAtomic> bts) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateOPDWeeklyReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateOPDWeeklyReport — see lower::lir's module docs");
    }

    public int getNumberOfWeeksOfMonth() {
        if (month == null) {
            return 0;
        }
        LocalDate firstDayOfMonth = LocalDate.of(LocalDate.now().getYear(), month, 1);
        LocalDate lastDayOfMonth = firstDayOfMonth.with(TemporalAdjusters.lastDayOfMonth());
        Date lastDate = Date.from(lastDayOfMonth.atStartOfDay(ZoneId.systemDefault()).toInstant());
        return getWeekOfMonth(lastDate);
    }

    public String getDateRangeText(Integer week, boolean onlyDateAndMonth) {
        if (week == null) {
            return "-";
        }
        List<Integer> daysOfWeek = getDaysOfWeek(week);
        if (daysOfWeek.isEmpty()) {
            return "-";
        }
        int startDay = daysOfWeek.get(0);
        int endDay = daysOfWeek.get(daysOfWeek.size() - 1);
        int yearValue = LocalDate.now().getYear();
        int monthValue = month.getValue();
        LocalDate startDate = LocalDate.of(yearValue, monthValue, startDay);
        LocalDate endDate = LocalDate.of(yearValue, monthValue, endDay);
        String pattern = sessionController.getApplicationPreference().getLongDateTimeFormat();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern(pattern);
        if (onlyDateAndMonth) {
            pattern = "dd/MM";
            formatter = DateTimeFormatter.ofPattern(pattern);
            return (formatter.format(startDate) + " - ") + formatter.format(endDate);
        } else {
            return (formatter.format(startDate.atStartOfDay()) + " - ") + formatter.format(endDate.atTime(LocalTime.MAX));
        }
    }

    // TODO(body: retention_unresolved_type_name)
    private void groupBillItemsDaily() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for groupBillItemsDaily — see lower::lir's module docs");
    }

    public List<String> getItemListByWeek(int week, Map<Integer, Map<String, Map<Integer, Double>>> weeklyBillItemMap) {
        if (weeklyBillItemMap == null) {
            return new ArrayList<>();
        }
        List<String> itemList = new ArrayList<>();
        if (weeklyBillItemMap.containsKey(week)) {
            itemList.addAll(weeklyBillItemMap.get(week).keySet());
        }
        return itemList;
    }

    // TODO(body: retention_unresolved_type_name)
    public double getCountByWeekAndDay(int week, int day, String itemName, Map<Integer, Map<String, Map<Integer, Double>>> weeklyBillItemMap) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCountByWeekAndDay — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double getSumByWeek(int week, String itemName, Map<Integer, Map<String, Map<Integer, Double>>> weeklyBillItemMap) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getSumByWeek — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Integer> getDaysOfWeek(int weekOfMonth) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDaysOfWeek — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void groupBillItemsWeekly() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for groupBillItemsWeekly — see lower::lir's module docs");
    }

    public double getWeeklyGroupedBillValues(String billItemName, int weekNumber, int timeSlot) {
        Map<String, Map<Integer, Double>> billItemMap;
        if (timeSlot == 1) {
            billItemMap = groupedBillItemsWeeklyValues7to7;
        } else {
            if (timeSlot == 2) {
                billItemMap = groupedBillItemsWeeklyValues7to1;
            } else {
                if (timeSlot == 3) {
                    billItemMap = groupedBillItemsWeeklyValues1to7;
                } else {
                    return 0.0;
                }
            }
        }
        if (billItemMap.containsKey(billItemName)) {
            return billItemMap.get(billItemName).getOrDefault(weekNumber, 0.0);
        } else {
            return 0.0;
        }
    }

    public Double getTotalWeeklyGroupedBillValues(String key, Integer entryKey) {
        Double total = 0.0;
        for (int i = 1; i <= 6; i++) {
            Double value = getWeeklyGroupedBillValues(key, i, entryKey);
            if (value != null) {
                total += value;
            }
        }

        return total;
    }

    public static int getWeekOfMonth(Date date) {
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(date);
        calendar.setFirstDayOfWeek(Calendar.SUNDAY);
        return calendar.get(Calendar.WEEK_OF_MONTH);
    }

    // TODO(body: retention_unresolved_type_name)
    private ReportTemplateRowBundle generateWeeklyBillItems(List<BillTypeAtomic> bts) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateWeeklyBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateInvoiceAndReportSerialWiseReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateInvoiceAndReportSerialWiseReport — see lower::lir's module docs");
    }

    private void addAllPaymentMethods(List<PaymentMethod> paymentMethods) {
        paymentMethods.add(PaymentMethod.Cash);
        paymentMethods.add(PaymentMethod.Card);
        paymentMethods.add(PaymentMethod.Agent);
        paymentMethods.add(PaymentMethod.Cheque);
        paymentMethods.add(PaymentMethod.Slip);
        paymentMethods.add(PaymentMethod.Credit);
        paymentMethods.add(PaymentMethod.PatientDeposit);
        paymentMethods.add(PaymentMethod.MultiplePaymentMethods);
    }

    // TODO(body: retention_unresolved_type_name)
    private ReportTemplateRowBundle generateBillItems(List<BillTypeAtomic> bts, List<PaymentMethod> billPaymentMethods) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateRouteAnalysisReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateRouteAnalysisReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void groupRouteWiseBillsMonthly() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for groupRouteWiseBillsMonthly — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void groupCollectingCenterWiseBillsMonthly() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for groupCollectingCenterWiseBillsMonthly — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double getCollectionCenterWiseTotalSampleCount(YearMonth yearmonth) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCollectionCenterWiseTotalSampleCount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double getCollectionCenterWiseTotalServiceAmount(YearMonth yearmonth) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCollectionCenterWiseTotalServiceAmount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double calculateCollectionCenterWiseBillCount(YearMonth yearmonth) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateCollectionCenterWiseBillCount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double calculateRouteWiseBillCount(YearMonth yearmonth) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateRouteWiseBillCount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double calculateRouteWiseTotalSampleCount(YearMonth yearmonth) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateRouteWiseTotalSampleCount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double calculateRouteWiseTotalServiceAmount(YearMonth yearmonth) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateRouteWiseTotalServiceAmount — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<YearMonth, Double> getSampleCountChartData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getSampleCountChartData — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<YearMonth, Double> getServiceAmountChartData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getServiceAmountChartData — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:paymentFacade)
    public ReportTemplateRowBundle generateCollectingCenterWiseBillItems(List<BillTypeAtomic> bts) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateCollectingCenterWiseBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateCollectionCenterWiseInvoiceListReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateCollectionCenterWiseInvoiceListReport — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:paymentFacade)
    public ReportTemplateRowBundle generateCollectingCenterWiseBills(List<BillTypeAtomic> bts) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateCollectingCenterWiseBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<String, Object> getFiltersForCollectionCenterWiseInvoiceListReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForCollectionCenterWiseInvoiceListReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportCollectionCenterWiseInvoiceListReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCollectionCenterWiseInvoiceListReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void postProcessCollectionCenterWiseInvoiceListReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessCollectionCenterWiseInvoiceListReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateDebtorBalanceReport(boolean onlyDueBills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDebtorBalanceReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportDebtorBalanceReportIPToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportDebtorBalanceReportIPToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportDebtorBalanceReportIPToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportDebtorBalanceReportIPToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportDebtorBalanceReportOPToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportDebtorBalanceReportOPToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void removeNonDues() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeNonDues — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:paymentFacade)
    public ReportTemplateRowBundle generateDebtorBalanceReportBills(List<BillTypeAtomic> bts, List<PaymentMethod> billPaymentMethods, boolean onlyDueBills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDebtorBalanceReportBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generatePaymentSettlementReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generatePaymentSettlementReport — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:paymentFacade)
    public ReportTemplateRowBundle generateReportBillItems(List<BillTypeAtomic> bts, List<PaymentMethod> billPaymentMethods) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReportBillItems — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:paymentFacade)
    public ReportTemplateRowBundle generateReportBill(List<BillTypeAtomic> bts, List<PaymentMethod> billPaymentMethods) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateReportBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateCollectionCenterBookWiseDetailReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateCollectionCenterBookWiseDetailReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<String, Object> getFiltersForCollectionCenterBookWiseDetailReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForCollectionCenterBookWiseDetailReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportCollectionCenterBookWiseDetailToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCollectionCenterBookWiseDetailToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportCollectionCenterBookWiseDetailToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCollectionCenterBookWiseDetailToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public ReportTemplateRowBundle generateCollectionCenterBookWiseBills(List<BillTypeAtomic> bts) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateCollectionCenterBookWiseBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<ReportTemplateRow> filterReportTemplateRowsByEnabledStatus(Map<String, AgentReferenceBook> agentReferenceBooks, List<ReportTemplateRow> rows) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for filterReportTemplateRowsByEnabledStatus — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Bill resolveEffectiveBill(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for resolveEffectiveBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<String, AgentReferenceBook> getAgentReferenceBookMapByReportTemplateRows(List<ReportTemplateRow> rows) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getAgentReferenceBookMapByReportTemplateRows — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateCollectionCenterBillWiseDetailReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateCollectionCenterBillWiseDetailReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fixBillingDepartmentInCollectionCenterBillWiseDetailReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fixBillingDepartmentInCollectionCenterBillWiseDetailReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void groupBillItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for groupBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateTotalHospitalFeeByBillItems(List<BillItem> billItems) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotalHospitalFeeByBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateTotalStaffFeeByBillItems(List<BillItem> billItems) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotalStaffFeeByBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateTotalCollectionCenterFeeByBillItems(List<BillItem> billItems) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotalCollectionCenterFeeByBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateTotalNetValueByBillItems(List<BillItem> billItems) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateTotalNetValueByBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public ReportTemplateRowBundle generateCollectingCenterBillWiseBillItems(List<BillTypeAtomic> bts) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateCollectingCenterBillWiseBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateCreditInvoiceDispatchReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateCreditInvoiceDispatchReport — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:paymentFacade)
    public ReportTemplateRowBundle generateCreditInvoiceDispatchBillItems(List<BillTypeAtomic> bts, List<PaymentMethod> billPaymentMethods) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateCreditInvoiceDispatchBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void externalLaboratoryWorkloadReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for externalLaboratoryWorkloadReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void laboratoryWorkloadReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for laboratoryWorkloadReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<String, Object> getFiltersForLaboratoryWorkloadReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForLaboratoryWorkloadReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportLaboratoryWorkloadDetailReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportLaboratoryWorkloadDetailReportToPDF — see lower::lir's module docs");
    }

    private String safeGet(java.util.function.Supplier<String> supplier) {
        try {
            String value = supplier.get();
            return (value != null && !value.isEmpty()) ? value : "-";
        } catch (NullPointerException e) {
            return "-";
        }
    }

    private String safeFormatDate(java.util.Date date, SimpleDateFormat sdf) {
        return (date != null) ? sdf.format(date) : "-";
    }

    // TODO(body: retention_calls_stubbed_member:textCell)
    private void addEmptyRow(com.itextpdf.text.pdf.PdfPTable table, int columnCount, com.itextpdf.text.Font font) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addEmptyRow — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void postProcessLaboratoryWorkloadReportExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessLaboratoryWorkloadReportExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportLaboratoryWorkloadReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportLaboratoryWorkloadReportToPDF — see lower::lir's module docs");
    }

    private List<BillTypeAtomic> cancelAndRefundBillTypeAtomics() {
        return Arrays.asList(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION, BillTypeAtomic.INWARD_SERVICE_BATCH_BILL_CANCELLATION, BillTypeAtomic.PROFESSIONAL_PAYMENT_FOR_STAFF_FOR_INWARD_SERVICE_RETURN, BillTypeAtomic.INWARD_SERVICE_BILL_REFUND, BillTypeAtomic.OPD_BILL_CANCELLATION, BillTypeAtomic.OPD_BATCH_BILL_CANCELLATION, BillTypeAtomic.PACKAGE_OPD_BILL_CANCELLATION, BillTypeAtomic.PACKAGE_OPD_BATCH_BILL_CANCELLATION, BillTypeAtomic.OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION, BillTypeAtomic.PACKAGE_OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION, BillTypeAtomic.PACKAGE_OPD_BILL_CANCELLATION, BillTypeAtomic.OPD_BILL_REFUND, BillTypeAtomic.PACKAGE_OPD_BILL_REFUND, BillTypeAtomic.CC_BILL_CANCELLATION, BillTypeAtomic.CC_BILL_REFUND);
    }

    // TODO(body: retention_unresolved_type_name)
    private ReportTemplateRowBundle generateExternalLaboratoryWorkloadBillItems(List<BillTypeAtomic> bts, boolean externalLaboratoryOnly) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateExternalLaboratoryWorkloadBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void removeCancelledNonInvestigationBillsWithSentInstitutionDepartmentFilters(List<ReportTemplateRow> rs) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeCancelledNonInvestigationBillsWithSentInstitutionDepartmentFilters — see lower::lir's module docs");
    }

    public void resetToDepartment() {
        toDepartment = null;
    }

    private boolean isCancelledOrRefundBill(Bill bill) {
        BillClassType type = bill.getBillClassType();
        return (type == BillClassType.CancelledBill) || (type == BillClassType.RefundBill);
    }

    private boolean isInternalInvestigation(BillItem item) {
        return (item.getPatientInvestigation() != null) && Boolean.FALSE.equals(item.getPatientInvestigation().getOutsourced());
    }

    private boolean isOutsourcedInstitution(BillItem item) {
        if (toInstitution == null) {
            return true;
        }
        return ((item.getPatientInvestigation() != null) && (item.getPatientInvestigation().getOutsourcedInstitution() != null)) && item.getPatientInvestigation().getOutsourcedInstitution().equals(toInstitution);
    }

    private boolean isOutsourcedDepartment(BillItem item) {
        if (toDepartment == null) {
            return true;
        }
        return ((item.getPatientInvestigation() != null) && (item.getPatientInvestigation().getOutsourcedDepartment() != null)) && item.getPatientInvestigation().getOutsourcedDepartment().equals(toDepartment);
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean isFromInternalReference(BillItem item, Bill currentBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isFromInternalReference — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private ReportTemplateRowBundle generateExternalLaboratoryWorkloadSummaryBillItems(List<BillTypeAtomic> bts, boolean externalLaboratoryOnly) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateExternalLaboratoryWorkloadSummaryBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void createSummaryRows(List<ReportTemplateRow> rs) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createSummaryRows — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateOpdAndInwardDueReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateOpdAndInwardDueReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateOpdAndInwardDueIPBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateOpdAndInwardDueIPBills — see lower::lir's module docs");
    }

    public String getPolicyNumberFromEncounterCreditCompanyMap(String bht, String creditCompanyName) {
        Map<String, EncounterCreditCompany> creditCompanyMap = getEncounterCreditCompanyMap().get(bht);
        if (creditCompanyMap != null) {
            EncounterCreditCompany ecc = creditCompanyMap.get(creditCompanyName);
            if (ecc != null) {
                return ecc.getPolicyNo();
            }
        }
        return "";
    }

    public String getReferenceNumberFromEncounterCreditCompanyMap(String bht, String creditCompanyName) {
        Map<String, EncounterCreditCompany> creditCompanyMap = getEncounterCreditCompanyMap().get(bht);
        if (creditCompanyMap != null) {
            EncounterCreditCompany ecc = creditCompanyMap.get(creditCompanyName);
            if (ecc != null) {
                return ecc.getReferanceNo();
            }
        }
        return "";
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<String, Map<String, EncounterCreditCompany>> getEncounterCreditCompanies() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getEncounterCreditCompanies — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<PatientEncounter, List<Bill>> getCreditCompanyBills(List<PatientEncounter> patientEncounters, String dueType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCreditCompanyBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateCreditCompanyDueTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateCreditCompanyDueTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void calculateCreditCompanyAmounts() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateCreditCompanyAmounts — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void updateSettledAmountsForIPByInwardFinalBillPaymentForCreditCompany(List<PatientEncounter> patientEncounters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateSettledAmountsForIPByInwardFinalBillPaymentForCreditCompany — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<Long, Double> calculateSettledSponsorBillIP(List<PatientEncounter> patientEncounters) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateSettledSponsorBillIP — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<ReportTemplateRow> filterByCreditCompanyPaymentMethod(List<ReportTemplateRow> rows) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for filterByCreditCompanyPaymentMethod — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<InstitutionBillEncounter> filterByCreditCompanyPaymentMethodByInstitutionBillEncounter(List<InstitutionBillEncounter> rows) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for filterByCreditCompanyPaymentMethodByInstitutionBillEncounter — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public ReportTemplateRowBundle generateOpdAndInwardDueBills(List<BillTypeAtomic> bts, List<PaymentMethod> paymentMethods) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateOpdAndInwardDueBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportOpdAndInwardOPToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportOpdAndInwardOPToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportOpdAndInwardOPToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportOpdAndInwardOPToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getResponse)
    public void exportOpdAndInwardIPToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportOpdAndInwardIPToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportOpdAndInwardIPToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportOpdAndInwardIPToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateDebtorBalanceIPBills(boolean onlyDue, List<PaymentMethod> paymentMethods) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDebtorBalanceIPBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public ReportTemplateRowBundle generateDebtorBalanceBills(List<BillTypeAtomic> bts, List<PaymentMethod> paymentMethods) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDebtorBalanceBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void updateSettledAmountsForIP() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateSettledAmountsForIP — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Bill> calculateSettledPatientBillIP(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateSettledPatientBillIP — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Bill> calculateSettledSponsorBillIP(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateSettledSponsorBillIP — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void updateSettledAmountsForOP() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateSettledAmountsForOP — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private List<Bill> calculateSettledSponsorBillOP(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateSettledSponsorBillOP — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void groupBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for groupBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateSubTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateSubTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateGrossAmountSubTotalByBills(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateGrossAmountSubTotalByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculatePatientShareSubTotalByBills(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculatePatientShareSubTotalByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateSponsorShareSubTotalByBills(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateSponsorShareSubTotalByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateDueAmountSubTotalByBills(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateDueAmountSubTotalByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateGrossAmountNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateGrossAmountNetTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateDiscountNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateDiscountNetTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculatePatientShareNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculatePatientShareNetTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateDueAmountNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateDueAmountNetTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateSponsorShareNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateSponsorShareNetTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateNetAmountSubTotalByBills(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateNetAmountSubTotalByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateDiscountSubTotalByBills(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateDiscountSubTotalByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateNetAmountNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateNetAmountNetTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void generateDiscountReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDiscountReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double calculateDiscountForOP(BillItem billItem, List<ReportTemplateRow> reportTemplateRows) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateDiscountForOP — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public double calculateDiscountForIP(BillItem billItem, List<ReportTemplateRow> reportTemplateRows) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateDiscountForIP — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public ReportTemplateRowBundle generateDiscountBills(List<BillTypeAtomic> bts) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDiscountBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public ReportTemplateRowBundle generateDiscountBillItems(List<BillTypeAtomic> bts) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateDiscountBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportCollectionCenterBillWiseDetailReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCollectionCenterBillWiseDetailReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportCollectionCenterBillWiseDetailReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportCollectionCenterBillWiseDetailReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportWeeklyOPDSummaryReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportWeeklyOPDSummaryReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportWeeklyOPDSummaryReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportWeeklyOPDSummaryReportToExcel — see lower::lir's module docs");
    }

    private String getShiftDescription(Integer key) {
        switch (key) {
            case 1:
                return "7:00 PM - 7:00 AM (Night)";
            case 2:
                return "7:00 AM - 1:00 PM";
            case 3:
                return "1:00 PM - 7:00 PM";
            default:
                return "Unknown Shift";
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportDetailedWeeklyOPDReportToPDF() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportDetailedWeeklyOPDReportToPDF — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addWeeklyReportSection(Document document, String sectionTitle, List<String> itemList, List<Integer> daysOfWeek, Map<Integer, Map<String, Map<Integer, Double>>> weeklyDailyBillItemMap, int week, com.itextpdf.text.Font headerFont, com.itextpdf.text.Font regularFont) throws DocumentException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addWeeklyReportSection — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportDetailedWeeklyOPDReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportDetailedWeeklyOPDReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void populateDataRows(Sheet sheet, int rowIndex, List<String> itemList, List<Integer> daysOfWeek, Map<Integer, Map<String, Map<Integer, Double>>> weeklyDailyBillItemMap, int week) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for populateDataRows — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportRouteAnalysisDetailReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportRouteAnalysisDetailReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean exportRouteAnalysisReportToExcel(boolean detailReport) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportRouteAnalysisReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private int addRouteAnalysisChartImage(XSSFWorkbook workbook, XSSFSheet sheet, int rowIndex, String title, Map<YearMonth, Double> data, String categoryLabel, String valueLabel) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addRouteAnalysisChartImage — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void writeRouteAnalysisExcelTable(XSSFWorkbook workbook, XSSFSheet sheet, int rowIndex, boolean detailReport) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for writeRouteAnalysisExcelTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void writeRouteAnalysisMonthlyCells(Row row, int cellIndex, List<YearMonth> yearMonths, Map<YearMonth, Bill> monthlyData, CellStyle numberStyle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for writeRouteAnalysisMonthlyCells — see lower::lir's module docs");
    }

    private void createStyledCell(Row row, int column, String value, CellStyle style) {
        Cell cell = row.createCell(column);
        cell.setCellValue(value);
        cell.setCellStyle(style);
    }

    // TODO(body: retention_unresolved_type_name)
    private List<YearMonth> getRouteAnalysisYearMonths() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getRouteAnalysisYearMonths — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<YearMonth, Double> getRouteAnalysisSampleCountChartData(boolean detailReport) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getRouteAnalysisSampleCountChartData — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private Map<YearMonth, Double> getRouteAnalysisServiceAmountChartData(boolean detailReport) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getRouteAnalysisServiceAmountChartData — see lower::lir's module docs");
    }

    private double safeAverage(double total, double count) {
        if (count == 0) {
            return 0;
        }
        return BigDecimal.valueOf(total / count).setScale(2, RoundingMode.HALF_UP).doubleValue();
    }

    // TODO(body: retention_unresolved_type_name)
    public Map<String, Object> getFiltersForRouteAnalysisReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getFiltersForRouteAnalysisReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportRouteAnalysisDetailReportToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportRouteAnalysisDetailReportToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportRouteAnalysisSummaryReportToPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportRouteAnalysisSummaryReportToPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private byte[] generateChartAsBytes(String title, Map<YearMonth, Double> data, String categoryLabel, String valueLabel) throws IOException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateChartAsBytes — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void exportRouteAnalysisSummaryReportToExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for exportRouteAnalysisSummaryReportToExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateIpGrossAmountSubTotalByBills(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateIpGrossAmountSubTotalByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateIpDiscountSubTotalByBills(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateIpDiscountSubTotalByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateIpNetAmountSubTotalByBills(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateIpNetAmountSubTotalByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateIpPatientShareSubTotalByBills(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateIpPatientShareSubTotalByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateIpSponsorShareSubTotalByBills(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateIpSponsorShareSubTotalByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateIpDueAmountSubTotalByBills(List<Bill> bills) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateIpDueAmountSubTotalByBills — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateIpGrossAmountNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateIpGrossAmountNetTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateIpDiscountNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateIpDiscountNetTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateIpNetAmountNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateIpNetAmountNetTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateIpPatientShareNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateIpPatientShareNetTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateIpSponsorShareNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateIpSponsorShareNetTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Double calculateIpDueAmountNetTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateIpDueAmountNetTotal — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:patientReportItemValueFacade)
    public void organismAntibioticSensitivityReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for organismAntibioticSensitivityReport — see lower::lir's module docs");
    }

    public List<PatientReportItemValue> getOrganismAntibioticSensitivityData() {
        return organismAntibioticSensitivityData;
    }

    public void setOrganismAntibioticSensitivityData(List<PatientReportItemValue> organismAntibioticSensitivityData) {
        this.organismAntibioticSensitivityData = organismAntibioticSensitivityData;
    }
}
