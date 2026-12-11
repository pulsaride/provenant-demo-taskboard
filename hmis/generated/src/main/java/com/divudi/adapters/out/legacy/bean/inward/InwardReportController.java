package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.*;

import static com.divudi.domain.core.data.inward.AdmissionStatus.ADMITTED_BUT_NOT_DISCHARGED;
import static com.divudi.domain.core.data.inward.AdmissionStatus.ANY_STATUS;
import static com.divudi.domain.core.data.inward.AdmissionStatus.DISCHARGED_AND_FINAL_BILL_COMPLETED;
import static com.divudi.domain.core.data.inward.AdmissionStatus.DISCHARGED_BUT_FINAL_BILL_NOT_COMPLETED;

import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.PaymentType;
import com.divudi.core.data.ReportTemplateRow;
import com.divudi.core.data.ReportTemplateRowBundle;
import com.divudi.domain.core.data.ServiceType;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.dto.AdmissionDischargeDTO;
import com.divudi.core.data.dto.InwardAdmissionDTO;
import com.divudi.core.data.dto.InwardAdmissionDemographicDataDTO;
import com.divudi.core.data.dto.InwardIncomeDoctorSpecialtyDTO;
import com.divudi.adapters.out.legacy.core.data.dto.IpIncomeCategoryWiseRowDTO;
import com.divudi.core.data.dto.IpUnsettledInvoiceDTO;
import com.divudi.core.data.dto.MonthServiceCountDTO;
import com.divudi.domain.core.data.dto.MonthlySurgeryCountDTO;
import com.divudi.core.data.dto.PaymentTypeAdmissionDTO;
import com.divudi.domain.core.data.dto.RoomCategoryOccupancyDTO;
import com.divudi.adapters.out.legacy.core.data.dto.RoomOccupancyRowDTO;
import com.divudi.core.data.dto.SurgeryCountDoctorWiseDTO;
import com.divudi.domain.core.data.dto.SurgeryCountSurgeryWiseDTO;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.CancelledBill;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Consultant;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.clinical.ClinicalEntity;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.RoomCategory;
import com.divudi.core.entity.inward.SurgeryType;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.adapters.out.legacy.core.facade.AdmissionTypeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.EncounterComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientTransferRequestFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.lowagie.text.Document;
import com.lowagie.text.DocumentException;
import com.lowagie.text.Element;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Image;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.OutputStream;
import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.stream.Collectors;
import javax.imageio.ImageIO;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xddf.usermodel.chart.AxisCrosses;
import org.apache.poi.xddf.usermodel.chart.AxisPosition;
import org.apache.poi.xddf.usermodel.chart.BarDirection;
import org.apache.poi.xddf.usermodel.chart.ChartTypes;
import org.apache.poi.xddf.usermodel.chart.LegendPosition;
import org.apache.poi.xddf.usermodel.chart.MarkerStyle;
import org.apache.poi.xddf.usermodel.chart.XDDFBarChartData;
import org.apache.poi.xddf.usermodel.chart.XDDFCategoryAxis;
import org.apache.poi.xddf.usermodel.chart.XDDFChartLegend;
import org.apache.poi.xddf.usermodel.chart.XDDFDataSource;
import org.apache.poi.xddf.usermodel.chart.XDDFDataSourcesFactory;
import org.apache.poi.xddf.usermodel.chart.XDDFLineChartData;
import org.apache.poi.xddf.usermodel.chart.XDDFNumericalDataSource;
import org.apache.poi.xddf.usermodel.chart.XDDFValueAxis;
import org.jfree.chart.ChartFactory;
import org.jfree.chart.JFreeChart;
import org.jfree.chart.axis.NumberAxis;
import org.jfree.chart.plot.CategoryPlot;
import org.jfree.chart.plot.PlotOrientation;
import org.jfree.chart.renderer.category.BarRenderer;
import org.jfree.chart.renderer.category.LineAndShapeRenderer;
import org.jfree.data.category.DefaultCategoryDataset;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import software.xdev.chartjs.model.charts.BarChart;
import software.xdev.chartjs.model.charts.LineChart;
import software.xdev.chartjs.model.color.RGBAColor;
import software.xdev.chartjs.model.data.BarData;
import software.xdev.chartjs.model.data.LineData;
import software.xdev.chartjs.model.dataset.BarDataset;
import software.xdev.chartjs.model.dataset.LineDataset;
import software.xdev.chartjs.model.options.BarOptions;
import software.xdev.chartjs.model.options.Legend;
import software.xdev.chartjs.model.options.LineOptions;
import software.xdev.chartjs.model.options.Plugins;
import software.xdev.chartjs.model.options.Title;
import software.xdev.chartjs.model.options.elements.Fill;
import software.xdev.chartjs.model.options.scale.Scales;
import software.xdev.chartjs.model.options.scale.cartesian.linear.LinearScaleOptions;
import software.xdev.chartjs.model.options.scale.cartesian.linear.LinearTickOptions;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class InwardReportController implements Serializable {

    public InwardReportController() {
    }

    @Autowired
    @Lazy
    PatientEncounterFacade peFacade;

    @Autowired
    @Lazy
    AdmissionTypeFacade admissionTypeFacade;

    @Autowired
    @Lazy
    PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    BillFacade billFacade;

    @Autowired
    @Lazy
    BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    PatientRoomFacade patientRoomFacade;

    @Autowired
    @Lazy
    EncounterComponentFacade encounterComponentFacade;

    @Autowired
    @Lazy
    PatientTransferRequestFacade patientTransferRequestFacade;

    @Inject
    SessionController sessionController;

    @Inject
    InwardReportControllerBht inwardReportControllerBht;

    @Inject
    BhtSummeryController bhtSummeryController;

    @Inject
    InwardBeanController inwardBeanController;

    @Inject
    EnumController enumController;

    @Inject
    RoomCategoryController roomCategoryController;

    PaymentMethod paymentMethod;

    AdmissionType admissionType;

    Institution institution;

    Institution site;

    Department department;

    private String dateBasis = "createdAt";

    Date fromDate;

    Date toDate;

    private Date fromYearStartDate;

    private Date toYearEndDate;

    Admission patientEncounter;

    double grossTotals;

    double discounts;

    double netTotals;

    boolean withFooter;

    String invoceNo;

    String vatRegNo;

    Bill bill;

    private String patientCode;

    List<IncomeByCategoryRecord> incomeByCategoryRecords;

    List<IndividualBhtIncomeByCategoryRecord> individualBhtIncomeByCategoryRecord;

    List<AdmissionType> admissionty;

    private List<AdmissionType> admissionTypes;

    List<PatientEncounter> patientEncounters;

    List<BillItem> billItems;

    List<BillItem> billedBill;

    List<BillItem> cancelledBill;

    List<BillItem> refundBill;

    List<PatientInvestigation> patientInvestigations;

    double totalBilledBill;

    double totalCancelledBill;

    double totalRefundBill;

    boolean dischargeDate = true;

    boolean bhtNo = true;

    boolean paymentMethord = true;

    boolean creditCompany = true;

    boolean person = true;

    boolean guardian = true;

    boolean room = true;

    boolean refDoctor = true;

    boolean AddmitDetails = true;

    boolean billedBy = true;

    boolean finalBillTotal = true;

    boolean paidByPatient = true;

    boolean creditPaidAmount = true;

    boolean dueAmount = true;

    boolean calculatedAmount = true;

    boolean differentAmount = true;

    boolean developers = false;

    boolean withoutCancelBHT = true;

    private Speciality currentSpeciality;

    private String reportType;

    private String visitType;

    private String paymentType;

    private Category category;

    private List<RoomCategory> roomCategories;

    private boolean withProfessionalFee;

    private double ipIncomeTotalSponsorPay;

    private double ipIncomeTotalPatientPay;

    private ReportTemplateRowBundle bundle;

    private SurgeryType surgeryType;

    private List<MonthlySurgeryCountDTO> monthlySurgeryCountList;

    private Map<String, String> surgerySurveyAppliedFilters;

    private List<String> surgeryHeaders;

    private Date dischargeFromDate;

    private Date dischargeToDate;

    private Date invoiceApprovedFromDate;

    private Date invoiceApprovedToDate;

    private Department serviceCenter;

    private Institution sponsor;

    private String dischargeType;

    private String patientCategory;

    private AdmissionStatus admissionStatus;

    private RoomCategory roomCategory;

    private Staff consultant;

    private List<IpUnsettledInvoiceDTO> unsettledInvoicesList;

    private List<AdmissionDischargeDTO> admissionDischargesList;

    private List<String[]> admissionDischargeCriteriaSnapshot;

    private static final String BHT_CANCEL_RETIRE_COMMENT = "BHT Cancel";

    private static final String ADMISSION_DISCHARGE_STATUS_CANCELLED = "CANCELLED";

    private ClinicalEntity dischargeCondition;

    private String admissionDischargeStatus;

    private Item surgeryItem;

    private List<InwardIncomeDoctorSpecialtyDTO> spcDocIncomeBillList;

    private InwardIncomeDoctorSpecialtyDTO totalValuesSpcDocIncome;

    private Doctor currentDoctor;

    private boolean byDoctor;

    private List<InwardAdmissionDemographicDataDTO> demographicDataList;

    private boolean demographicDataUnknownGender = false;

    private boolean demographicGeneratedByDoctor;

    private ReportKeyWord reportKeyWord;

    private String surgeryWiseLineChartModel;

    private String surgeryWiseBarChartModel;

    private String specialtyLineChartImage;

    private String specialtyBarChartImage;

    private String doctorLineChartImage;

    private String doctorBarChartImage;

    private Date admissionReportProcessedAt;

    private String admissionReportProcessedBy;

    private double ipIncomeCashTotal;

    private double ipIncomeCreditTotal;

    private double ipIncomeNoPaymentMethodTotal;

    private List<Map<String, Object>> ipIncomeBillDiscounts;

    private double ipIncomeTotalBillDiscount;

    double netTotal;

    double netPaid;

    private Map<Long, Long> categoryAvailableRoomsCache;

    private List<RoomOccupancyRowDTO> roomOccupancyList;

    private RoomOccupancyRowDTO roomOccupancyGrandTotal;

    private String roomOccupancyRatioMode = RoomCategoryOccupancyDTO.RATIO_MODE_AGGREGATED_ROOM_UTILIZATION;

    private List<RoomCategory> allRoomCategories;

    private List<RoomCategory> selectedRoomCategories;

    private List<SurgeryCountDoctorWiseDTO> billList;

    private static final String[] MONTH_LABELS = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"};

    private static final java.awt.Color[] DOCTOR_COLORS = {
        new java.awt.Color(75, 192, 192), new java.awt.Color(255, 99, 132),
        new java.awt.Color(54, 162, 235), new java.awt.Color(255, 206, 86),
        new java.awt.Color(153, 102, 255), new java.awt.Color(255, 159, 64),
        new java.awt.Color(199, 199, 199), new java.awt.Color(83, 102, 255),
        new java.awt.Color(255, 99, 255), new java.awt.Color(99, 255, 132)
    };

    private static final java.awt.Color[] SPECIALTY_COLORS = {
        new java.awt.Color(220, 20, 60), new java.awt.Color(65, 105, 225),
        new java.awt.Color(255, 140, 0), new java.awt.Color(34, 139, 34),
        new java.awt.Color(138, 43, 226), new java.awt.Color(255, 215, 0)
    };

    private List<SurgeryCountSurgeryWiseDTO> surgeryCountSurgeryWiseList;

    private String lineChartModel;

    private String barChartModel;

    private String specialtyLineChartModel;

    private String specialtyBarChartModel;

    private String doctorLineData;

    private String doctorLineOptions;

    private String doctorBarData;

    private String doctorBarOptions;

    private String specialtyLineData;

    private String specialtyLineOptions;

    private String specialtyBarData;

    private String specialtyBarOptions;

    private List<InwardAdmissionDTO> list;

    private String paymentTypeLineChartModel;

    private String paymentTypeBarChartModel;

    private List<PaymentTypeAdmissionDTO> paymentTypeAdmissionCountList;

    double total;

    double paid;

    double creditPaid;

    double creditUsed;

    double calTotal;

    double totalVat;

    double totalVatCalculatedValue;

    private List<PatientEncounter> paidCachesBuiltFor;

    private final Map<Long, Double> patientPaidByEncounterId = new HashMap<>();

    private double patientPaidTotal;

    private double dueTotal;

    private final Map<Long, Double> ccPaidByEncounterId = new HashMap<>();

    private double ccPaidTotal;

    private static final int MAX_CHART_IMAGE_DATA_URL_LENGTH = 3000000;

    private static final List<AdmissionDischargeColumn> ADMISSION_DISCHARGE_COLUMNS = Collections.unmodifiableList(Arrays.asList(
            AdmissionDischargeColumn.of("MRN", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getPhn),
            AdmissionDischargeColumn.wide("Patient Name", AdmissionDischargeDTO::getPatientName),
            AdmissionDischargeColumn.of("Mobile No", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getMobileNumber),
            AdmissionDischargeColumn.of("IP No", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getBhtNo),
            AdmissionDischargeColumn.excelOnly("House No/Post Box", AdmissionDischargeDTO::getHouseNo),
            AdmissionDischargeColumn.excelOnly("Street / Village", AdmissionDischargeDTO::getStreetVillage),
            AdmissionDischargeColumn.excelOnly("Locality / Post Office", AdmissionDischargeDTO::getLocality),
            AdmissionDischargeColumn.excelOnly("District", AdmissionDischargeDTO::getDistrict),
            AdmissionDischargeColumn.excelOnly("City", AdmissionDischargeDTO::getCity),
            AdmissionDischargeColumn.excelOnly("State", AdmissionDischargeDTO::getState),
            AdmissionDischargeColumn.excelOnly("Country", AdmissionDischargeDTO::getCountry),
            AdmissionDischargeColumn.excelOnly("PIN", AdmissionDischargeDTO::getPin),
            AdmissionDischargeColumn.printOnly("Address", AdmissionDischargeDTO::getRawAddress),
            AdmissionDischargeColumn.wide("Admission Remarks", AdmissionDischargeDTO::getAdmissionRemarks),
            AdmissionDischargeColumn.of("Admission Category", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getAdmissionTypeName),
            AdmissionDischargeColumn.of("Age", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getAge),
            AdmissionDischargeColumn.of("Gender", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getSex),
            AdmissionDischargeColumn.of("Department", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getDepartmentName),
            AdmissionDischargeColumn.of("Admission Date", AdmissionDischargeColumn.Kind.DATE, AdmissionDischargeDTO::getDateOfAdmission),
            AdmissionDischargeColumn.of("Expected Date of Discharge", AdmissionDischargeColumn.Kind.DATE, AdmissionDischargeDTO::getDateOfDischarge),
            AdmissionDischargeColumn.of("Discharge Date", AdmissionDischargeColumn.Kind.DATE, AdmissionDischargeDTO::getDateOfDischarge),
            AdmissionDischargeColumn.of("Discharge Type", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getDischargeTypeName),
            AdmissionDischargeColumn.of("Ward / Bed", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getWardBedName),
            AdmissionDischargeColumn.of("Sponsor Bed Type", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getSponsorBedType),
            AdmissionDischargeColumn.wide("Consultant", AdmissionDischargeDTO::getConsultantName),
            AdmissionDischargeColumn.wide("Referral Hospital", AdmissionDischargeDTO::getReferralHospitalName),
            AdmissionDischargeColumn.wide("Referral Doctor", AdmissionDischargeDTO::getReferralDoctorName),
            AdmissionDischargeColumn.wide("Sponsor", AdmissionDischargeDTO::getSponsorName),
            AdmissionDischargeColumn.wide("Plan", AdmissionDischargeDTO::getPlan),
            AdmissionDischargeColumn.of("Sponsor Amount", AdmissionDischargeColumn.Kind.MONEY, AdmissionDischargeDTO::getTotalCompanyPaidAtFinalProcessing),
            AdmissionDischargeColumn.of("Patient Amount", AdmissionDischargeColumn.Kind.MONEY, AdmissionDischargeDTO::getTotalPatientPaidAtFinalProcessing),
            AdmissionDischargeColumn.of("Hospital Amount", AdmissionDischargeColumn.Kind.MONEY, AdmissionDischargeDTO::getHospitalFee),
            AdmissionDischargeColumn.of("Professional Fees", AdmissionDischargeColumn.Kind.MONEY, AdmissionDischargeDTO::getProfessionalFee),
            AdmissionDischargeColumn.of("Advance", AdmissionDischargeColumn.Kind.MONEY, AdmissionDischargeDTO::getAdvance),
            AdmissionDischargeColumn.of("Discount", AdmissionDischargeColumn.Kind.MONEY, AdmissionDischargeDTO::getDiscount),
            AdmissionDischargeColumn.of("Invoice Amount", AdmissionDischargeColumn.Kind.MONEY, AdmissionDischargeDTO::getNetTotal),
            AdmissionDischargeColumn.of("Bill Balance", AdmissionDischargeColumn.Kind.MONEY, AdmissionDischargeDTO::getAmountDueAtFinalProcessing),
            AdmissionDischargeColumn.of("Patient Balance", AdmissionDischargeColumn.Kind.MONEY, AdmissionDischargeDTO::getAmountDueAtFinalProcessing),
            AdmissionDischargeColumn.of("Admission User", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getAdmittedByName),
            AdmissionDischargeColumn.of("Discharge User", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getClinicalDischargedByName),
            AdmissionDischargeColumn.wide("Admission Status", AdmissionDischargeDTO::getAdmissionStatusLabel),
            AdmissionDischargeColumn.wide("Cancel Remarks", AdmissionDischargeDTO::getCancelRemarks),
            AdmissionDischargeColumn.of("Length of Stay (LOS) Days", AdmissionDischargeColumn.Kind.DECIMAL, AdmissionDischargeDTO::getLosDays),
            AdmissionDischargeColumn.of("TAT", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getTatFormatted),
            AdmissionDischargeColumn.of("Billing TAT", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getBillingTatFormatted),
            AdmissionDischargeColumn.of("Final Bill By", AdmissionDischargeColumn.Kind.TEXT, AdmissionDischargeDTO::getFinalBillCreatorName),
            AdmissionDischargeColumn.of("Final Bill Date Time", AdmissionDischargeColumn.Kind.DATE, AdmissionDischargeDTO::getFinalBillCreatedAt),
            AdmissionDischargeColumn.of("Received Date", AdmissionDischargeColumn.Kind.DATE, AdmissionDischargeDTO::getFinalBillCreatedAt)
    ));
    // TODO(methods_dropped_legacy_signature: getIpUnsettledInvoicesExcel, getAdmissionCountPdf, getAdmissionCountExcelWithCharts)

    public List<PatientEncounter> getPatientEncounters() {
        return patientEncounters;
    }

    public void setPatientEncounters(List<PatientEncounter> patientEncounters) {
        this.patientEncounters = patientEncounters;
    }

    public String processRoomOccupancyReportAndReload() {
        processRoomOccupancyReport();
        return "/reports/managementReports/ROOM_OCCUPANCY";
    }

    public void processRoomOccupancyReport() {
        if (fromDate == null || toDate == null) {
            JsfUtil.addErrorMessage("Please select From and To dates.");
            return;
        }

        allRoomCategories = new ArrayList<>(getRoomOccupancyCategoriesForReport());

        roomOccupancyList = new ArrayList<>();
        Map<Integer, Map<Integer, RoomOccupancyRowDTO>> grid = new TreeMap<>();

        loadAdmissionsIntoGrid(grid);
        loadRoomCategoryMetricsIntoGrid(grid);

        roomOccupancyGrandTotal = new RoomOccupancyRowDTO(null, null);
        roomOccupancyGrandTotal.setGrandTotal(true);

        for (Map.Entry<Integer, Map<Integer, RoomOccupancyRowDTO>> yearEntry : grid.entrySet()) {
            for (Map.Entry<Integer, RoomOccupancyRowDTO> monthEntry : yearEntry.getValue().entrySet()) {
                RoomOccupancyRowDTO row = monthEntry.getValue();

                row.ensureCategories(allRoomCategories);
                applyAvailableCounts(row);

                int daysInMonth = java.time.YearMonth.of(
                        yearEntry.getKey(), monthEntry.getKey()).lengthOfMonth();
                calculateRowDerived(row, daysInMonth);

                roomOccupancyList.add(row);
                roomOccupancyGrandTotal.merge(row);
            }
        }

        roomOccupancyGrandTotal.ensureCategories(allRoomCategories);
        applyAvailableCounts(roomOccupancyGrandTotal);
        long totalDays = java.time.temporal.ChronoUnit.DAYS.between(
                fromDate.toInstant(), toDate.toInstant()) + 1;
        calculateRowDerived(roomOccupancyGrandTotal, totalDays);
    }

    // TODO(body: retention_unresolved_type_name)
    public void downloadRoomOccupancyExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadRoomOccupancyExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void writeRoomOccupancyRow(Row dataRow, RoomOccupancyRowDTO rowDto, List<RoomCategory> categories, CellStyle textStyle, CellStyle integerStyle, CellStyle decimalStyle) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for writeRoomOccupancyRow — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void createLongCell(Row row, int column, Long value, CellStyle style) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createLongCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void createDoubleCell(Row row, int column, Double value, CellStyle style) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createDoubleCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void createMergedHeaderCell(Sheet sheet, Row row, int firstRow, int lastRow, int firstColumn, int lastColumn, String value, CellStyle style) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createMergedHeaderCell — see lower::lir's module docs");
    }

    private XSSFCellStyle createRoomOccupancyHeaderStyle(XSSFWorkbook workbook) {
        XSSFCellStyle style = workbook.createCellStyle();
        XSSFFont font = workbook.createFont();
        font.setBold(true);
        font.setColor(IndexedColors.WHITE.getIndex());
        style.setFont(font);
        style.setAlignment(HorizontalAlignment.CENTER);
        style.setVerticalAlignment(VerticalAlignment.CENTER);
        style.setFillForegroundColor(IndexedColors.DARK_BLUE.getIndex());
        style.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        applyRoomOccupancyBorders(style);
        return style;
    }

    private XSSFCellStyle createRoomOccupancySubHeaderStyle(XSSFWorkbook workbook) {
        XSSFCellStyle style = workbook.createCellStyle();
        XSSFFont font = workbook.createFont();
        font.setBold(true);
        style.setFont(font);
        style.setAlignment(HorizontalAlignment.CENTER);
        style.setVerticalAlignment(VerticalAlignment.CENTER);
        style.setFillForegroundColor(IndexedColors.GREY_25_PERCENT.getIndex());
        style.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        applyRoomOccupancyBorders(style);
        return style;
    }

    private XSSFCellStyle createRoomOccupancyTextStyle(XSSFWorkbook workbook) {
        XSSFCellStyle style = workbook.createCellStyle();
        style.setAlignment(HorizontalAlignment.LEFT);
        applyRoomOccupancyBorders(style);
        return style;
    }

    private XSSFCellStyle createRoomOccupancyNumberStyle(XSSFWorkbook workbook, String format) {
        XSSFCellStyle style = workbook.createCellStyle();
        style.setAlignment(HorizontalAlignment.RIGHT);
        style.setDataFormat(workbook.createDataFormat().getFormat(format));
        applyRoomOccupancyBorders(style);
        return style;
    }

    // TODO(body: retention_unresolved_type_name)
    private XSSFCellStyle createRoomOccupancyTotalStyle(XSSFWorkbook workbook, boolean numeric, String format) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createRoomOccupancyTotalStyle — see lower::lir's module docs");
    }

    private void applyRoomOccupancyBorders(CellStyle style) {
        style.setBorderBottom(BorderStyle.THIN);
        style.setBorderTop(BorderStyle.THIN);
        style.setBorderLeft(BorderStyle.THIN);
        style.setBorderRight(BorderStyle.THIN);
    }

    private List<RoomCategory> getRoomOccupancyCategoriesForReport() {
        if (selectedRoomCategories != null && !selectedRoomCategories.isEmpty()) {
            return selectedRoomCategories;
        }
        List<RoomCategory> categories = roomCategoryController != null ? roomCategoryController.getItems() : null;
        return categories != null ? categories : new ArrayList<>();
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadRoomOccupancyPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadRoomOccupancyPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addRoomOccupancyPdfInfoRow(PdfPTable table, String label, String value, com.lowagie.text.Font labelFont, com.lowagie.text.Font valueFont) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addRoomOccupancyPdfInfoRow — see lower::lir's module docs");
    }

    private float[] buildRoomOccupancyPdfColumnWidths(int categoryCount) {
        float[] widths = new float[3 + (categoryCount * 4)];
        widths[0] = 1.0f;
        widths[1] = 1.0f;
        widths[2] = 1.6f;
        int index = 3;
        for (int i = 0; i < categoryCount; i++) {
            widths[index++] = 1.0f;
            widths[index++] = 1.0f;
            widths[index++] = 1.0f;
            widths[index++] = 1.0f;
        }
        return widths;
    }

    private void addRoomOccupancyPdfHeaderCell(PdfPTable table, String value, com.lowagie.text.Font font, java.awt.Color backgroundColor, int rowspan, int colspan) {
        PdfPCell cell = new PdfPCell(new Phrase(value != null ? value : "", font));
        cell.setBackgroundColor(backgroundColor);
        cell.setHorizontalAlignment(Element.ALIGN_CENTER);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setPadding(3);
        cell.setRowspan(rowspan);
        cell.setColspan(colspan);
        table.addCell(cell);
    }

    private void addRoomOccupancyPdfRow(PdfPTable table, RoomOccupancyRowDTO row, List<RoomCategory> categories, com.lowagie.text.Font font, java.awt.Color backgroundColor) {
        boolean grandTotalRow = row != null && row.isGrandTotal();
        addRoomOccupancyPdfCell(table, grandTotalRow ? "Grand Total" : row != null && row.getYear() != null ? row.getYear().toString() : "",
                font, backgroundColor, Element.ALIGN_LEFT);
        addRoomOccupancyPdfCell(table, grandTotalRow || row == null ? "" : row.getMonthName(),
                font, backgroundColor, Element.ALIGN_LEFT);
        addRoomOccupancyPdfCell(table, formatRoomOccupancyLong(row != null ? row.getNumberOfAdmissions() : null),
                font, backgroundColor, Element.ALIGN_RIGHT);

        for (RoomCategory category : categories) {
            RoomCategoryOccupancyDTO metric = row != null ? row.metricFor(category) : new RoomCategoryOccupancyDTO();
            addRoomOccupancyPdfCell(table, formatRoomOccupancyLong(metric.getNumberOfRooms()), font, backgroundColor, Element.ALIGN_RIGHT);
            addRoomOccupancyPdfCell(table, formatRoomOccupancyLong(metric.getNumberOfDays()), font, backgroundColor, Element.ALIGN_RIGHT);
            addRoomOccupancyPdfCell(table, formatRoomOccupancyDouble(metric.getRatio()), font, backgroundColor, Element.ALIGN_RIGHT);
            addRoomOccupancyPdfCell(table, formatRoomOccupancyDouble(metric.getAvg()), font, backgroundColor, Element.ALIGN_RIGHT);
        }
    }

    private void addRoomOccupancyPdfCell(PdfPTable table, String value, com.lowagie.text.Font font, java.awt.Color backgroundColor, int alignment) {
        PdfPCell cell = new PdfPCell(new Phrase(value != null ? value : "", font));
        if (backgroundColor != null) {
            cell.setBackgroundColor(backgroundColor);
        }
        cell.setHorizontalAlignment(alignment);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setPadding(2);
        table.addCell(cell);
    }

    private String formatRoomOccupancyLong(Long value) {
        return String.format("%,d", value != null ? value : 0L);
    }

    private String formatRoomOccupancyDouble(Double value) {
        return String.format("%.2f", value != null ? value : 0.0);
    }

    private void loadAdmissionsIntoGrid(Map<Integer, Map<Integer, RoomOccupancyRowDTO>> grid) {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT FUNCTION('YEAR', pe.dateOfAdmission), ")
                .append("FUNCTION('MONTH', pe.dateOfAdmission), ")
                .append("COUNT(pe.id) ")
                .append("FROM PatientEncounter pe ")
                .append("WHERE pe.retired = false ")
                .append("AND pe.dateOfAdmission BETWEEN :fd AND :td ");

        params.put("fd", fromDate);
        params.put("td", toDate);

        if (institution != null) {
            jpql.append(" and pe.institution = :ins ");
            params.put("ins", institution);
        }
        if (site != null) {
            jpql.append(" and pe.department.site = :site ");
            params.put("site", site);
        }
        if (department != null) {
            jpql.append(" and pe.department = :dep ");
            params.put("dep", department);
        }
        if (selectedRoomCategories != null && !selectedRoomCategories.isEmpty()) {
            jpql.append("AND pe.currentPatientRoom.roomFacilityCharge.roomCategory IN :cat ");
            params.put("cat", selectedRoomCategories);
        }

        jpql.append("GROUP BY FUNCTION('YEAR', pe.dateOfAdmission), FUNCTION('MONTH', pe.dateOfAdmission) ")
                .append("ORDER BY 1, 2");

        List<Object[]> rows = peFacade.findObjectsArrayByJpql(
                jpql.toString(), params, TemporalType.TIMESTAMP);
        for (Object[] r : rows) {
            RoomOccupancyRowDTO row = getOrCreateRow(grid, toInteger(r[0]), toInteger(r[1]));
            row.addAdmissions(toLong(r[2]));
        }
    }

    private void loadRoomCategoryMetricsIntoGrid(Map<Integer, Map<Integer, RoomOccupancyRowDTO>> grid) {
        categoryAvailableRoomsCache = new HashMap<>();

        List<RoomCategory> reportCategories = allRoomCategories != null
                ? allRoomCategories : getRoomOccupancyCategoriesForReport();
        if (reportCategories.isEmpty()) {
            return;
        }

        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT FUNCTION('YEAR', pr.admittedAt), ")
                .append("FUNCTION('MONTH', pr.admittedAt), ")
                .append("rfc.roomCategory, ")
                .append("pr.patientEncounter.id, ")
                .append("COUNT(DISTINCT pr.id), ")
                .append("SUM(FUNCTION('DATEDIFF', COALESCE(pr.dischargedAt, CURRENT_TIMESTAMP), pr.admittedAt) + 1), ")
                .append("MAX(FUNCTION('DATEDIFF', COALESCE(pr.patientEncounter.dateOfDischarge, CURRENT_TIMESTAMP), pr.patientEncounter.dateOfAdmission) + 1), ")
                .append("(SELECT COUNT(DISTINCT availableRfc.id) ")
                .append("FROM RoomFacilityCharge availableRfc ")
                .append("WHERE availableRfc.retired = false ")
                .append("AND availableRfc.roomCategory = rfc.roomCategory) ")
                .append("FROM PatientRoom pr ")
                .append("JOIN pr.roomFacilityCharge rfc ")
                .append("WHERE pr.retired = false ")
                .append("AND pr.admittedAt BETWEEN :fd AND :td ");
        params.put("fd", fromDate);
        params.put("td", toDate);

        if (institution != null) {
            jpql.append(" and rfc.department.institution = :ins ");
            params.put("ins", institution);
        }
        if (site != null) {
            jpql.append(" and rfc.department.site = :site ");
            params.put("site", site);
        }
        if (department != null) {
            jpql.append(" and rfc.department = :dep ");
            params.put("dep", department);
        }
        jpql.append(" AND rfc.roomCategory IN :cat ");
        params.put("cat", reportCategories);
        jpql.append("GROUP BY FUNCTION('YEAR', pr.admittedAt), FUNCTION('MONTH', pr.admittedAt), ")
                .append("rfc.roomCategory, pr.patientEncounter.id ")
                .append("ORDER BY 1, 2, 3");

        List<Object[]> rows = patientRoomFacade.findObjectsArrayByJpql(
                jpql.toString(), params, TemporalType.TIMESTAMP);
        for (Object[] r : rows) {
            Integer year = toInteger(r[0]);
            Integer month = toInteger(r[1]);
            RoomCategory category = (RoomCategory) r[2];
            Long roomCount = toLong(r[4]);
            Long categoryDays = toLong(r[5]);
            Long totalLengthOfStayDays = toLong(r[6]);
            Long availableRooms = toLong(r[7]);

            if (category != null && category.getId() != null) {
                categoryAvailableRoomsCache.put(category.getId(), availableRooms);
            }

            RoomOccupancyRowDTO row = getOrCreateRow(grid, year, month);
            row.addCategoryDays(category, roomCount, categoryDays);
            row.addCategoryPatientRatioDays(category, categoryDays, totalLengthOfStayDays);
        }
    }

    private Long toLong(Object value) {
        if (value == null) {
            return 0L;
        }
        if (value instanceof Number) {
            return ((Number) value).longValue();
        }
        return Long.valueOf(value.toString());
    }

    private Integer toInteger(Object value) {
        if (value == null) {
            return null;
        }
        if (value instanceof Number) {
            return ((Number) value).intValue();
        }
        return Integer.valueOf(value.toString());
    }

    private RoomOccupancyRowDTO getOrCreateRow(Map<Integer, Map<Integer, RoomOccupancyRowDTO>> grid, Integer year, Integer month) {
        return grid.computeIfAbsent(year, y -> new TreeMap<>())
                .computeIfAbsent(month, m -> new RoomOccupancyRowDTO(year, month));
    }

    private void applyAvailableCounts(RoomOccupancyRowDTO row) {
        for (Map.Entry<RoomCategory, RoomCategoryOccupancyDTO> e : row.getCategoryMetrics().entrySet()) {
            Long available = categoryAvailableRoomsCache.getOrDefault(e.getKey().getId(), 0L);
            e.getValue().setTotalAvailable(available);
        }
    }

    private void calculateRowDerived(RoomOccupancyRowDTO row, long daysInPeriod) {
        for (RoomCategoryOccupancyDTO cat : row.getCategoryMetrics().values()) {
            cat.calculateDerived(daysInPeriod, roomOccupancyRatioMode);
        }
        row.getIcuOccupancy().calculateDerived(daysInPeriod);
        row.getWardBedOldOccupancy().calculateDerived(daysInPeriod);
        row.getWardBedNewOccupancy().calculateDerived(daysInPeriod);
        row.calculateDerivedMetrics();
    }

    public List<RoomOccupancyRowDTO> getRoomOccupancyList() {
        return roomOccupancyList;
    }

    public void setRoomOccupancyList(List<RoomOccupancyRowDTO> v) {
        roomOccupancyList = v;
    }

    public RoomOccupancyRowDTO getRoomOccupancyGrandTotal() {
        return roomOccupancyGrandTotal;
    }

    public String getRoomOccupancyRatioMode() {
        return roomOccupancyRatioMode;
    }

    public void setRoomOccupancyRatioMode(String roomOccupancyRatioMode) {
        this.roomOccupancyRatioMode = roomOccupancyRatioMode;
    }

    public String getRoomOccupancyRatioModeAggregatedRoomUtilization() {
        return RoomCategoryOccupancyDTO.RATIO_MODE_AGGREGATED_ROOM_UTILIZATION;
    }

    public String getRoomOccupancyRatioModePatientCategoryDuration() {
        return RoomCategoryOccupancyDTO.RATIO_MODE_PATIENT_CATEGORY_DURATION;
    }

    // TODO(body: retention_calls_stubbed_member:fillAdmissions)
    public void fillAdmissionBook() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAdmissionBook — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillAdmissions)
    public void fillAdmissionBookNew() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAdmissionBookNew — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillAdmissions)
    public void fillAdmissionBookOnlyInward() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAdmissionBookOnlyInward — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillAdmissions)
    public void fillAdmissionBookOnlyDischarged() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAdmissionBookOnlyDischarged — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillAdmissions)
    public void fillAdmissionBookOnlyDischargedNotFinalized() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAdmissionBookOnlyDischargedNotFinalized — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillAdmissions)
    public void fillAdmissionBookOnlyDischargedFinalized() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAdmissionBookOnlyDischargedFinalized — see lower::lir's module docs");
    }

    public List<SurgeryCountDoctorWiseDTO> getExportableBillList() {
        if (billList == null) {
            return new ArrayList<>();
        }
        return billList.stream()
                .filter(dto -> !dto.isGrandTotal())
                .collect(java.util.stream.Collectors.toList());
    }

    public void createIpIncomeCategoryWiseReport() {
        if ((reportType == null) || reportType.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please select a report type");
            return;
        }
        if (((visitType == null) || visitType.trim().isEmpty()) || visitType.equals("Any")) {
            JsfUtil.addErrorMessage("Please select a visit type");
            return;
        }
        bundle = generateIpIncomeCategoryWiseReport();
    }

    // TODO(body: retention_calls_stubbed_member:findIpIncomeCategoryWiseRowsSingleQuery)
    public ReportTemplateRowBundle generateIpIncomeCategoryWiseReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateIpIncomeCategoryWiseReport — see lower::lir's module docs");
    }

    private List<BillTypeAtomic> ipIncomeChargeableBillTypes() {
        List<BillTypeAtomic> btas = new ArrayList<>(Arrays.asList(BillTypeAtomic.INWARD_SERVICE_BILL, BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION, BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION, BillTypeAtomic.INWARD_SERVICE_BILL_REFUND, BillTypeAtomic.INWARD_SERVICE_BATCH_BILL, BillTypeAtomic.INWARD_SERVICE_BATCH_BILL_CANCELLATION, BillTypeAtomic.INWARD_SERVICE_BATCH_BILL_REFUND, BillTypeAtomic.INWARD_OUTSIDE_CHARGES_BILL, BillTypeAtomic.INWARD_OUTSIDE_CHARGES_BILL_CANCELLATION));
        btas.addAll(inwardBeanController.getInwardMedicineBillTypes());
        return btas;
    }

    // TODO(body: retention_calls_stubbed_member:getPaymentTypeOfPaymentMethods)
    private List<IpIncomeCategoryWiseRowDTO> findIpIncomeCategoryWiseRowsSingleQuery(List<BillTypeAtomic> btasOP, List<BillTypeAtomic> btasIP) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findIpIncomeCategoryWiseRowsSingleQuery — see lower::lir's module docs");
    }

    private void summarizeIpIncomeCategoryWiseRows(ReportTemplateRowBundle reportBundle, List<IpIncomeCategoryWiseRowDTO> rows, boolean includeItems) {
        Map<String, ReportTemplateRow> categoryMap = new TreeMap<>();
        Map<String, ReportTemplateRow> itemMap = new TreeMap<>();
        Map<String, String> itemKeyToCategoryName = new HashMap<>();
        List<ReportTemplateRow> rowsToAdd = new ArrayList<>();
        double totalNetIncome = 0.0;
        double totalIncome = 0.0;
        double totalDiscount = 0.0;
        double totalHospitalFees = 0.0;
        double totalStaffFees = 0.0;
        double totalSponsorPay = 0.0;
        double totalPatientPay = 0.0;
        long totalCount = 0L;

        for (IpIncomeCategoryWiseRowDTO rowDto : rows) {
            if (rowDto.getBillId() == null) {
                continue;
            }

            PaymentMethod paymentMethodForBillItem = null;
            paymentMethodForBillItem = rowDto.getEncounterPaymentMethod() != null
                    ? rowDto.getEncounterPaymentMethod()
                    : rowDto.getBillPaymentMethod();

            // A row with no payment method still counts as income (#25433)
            if (paymentMethodForBillItem != null && paymentMethodForBillItem.getPaymentType() == PaymentType.NONE) {
                continue;
            }

            String categoryName = rowDto.getCategoryName() != null
                    ? rowDto.getCategoryName()
                    : "No Category";
            String itemName = rowDto.getItemName() != null
                    ? rowDto.getItemName()
                    : "No Item";
            String itemKey = categoryName + "->" + itemName;

            categoryMap.putIfAbsent(categoryName, new ReportTemplateRow());

            ReportTemplateRow categoryRow = categoryMap.get(categoryName);
            if (rowDto.getCategoryId() != null) {
                Category categoryRef = new Category();
                categoryRef.setId(rowDto.getCategoryId());
                categoryRef.setName(rowDto.getCategoryName());
                categoryRow.setCategory(categoryRef);
            } else if (categoryRow.getCategory() == null) {
                // Label the uncategorised row; it was blank in the table and exports
                Category categoryRef = new Category();
                categoryRef.setName(categoryName);
                categoryRow.setCategory(categoryRef);
            }

            ReportTemplateRow itemRow = null;
            if (includeItems) {
                itemRow = itemMap.get(itemKey);
                if (itemRow == null) {
                    itemRow = new ReportTemplateRow();
                    if (rowDto.getItemId() != null) {
                        Item itemRef = new Item();
                        itemRef.setId(rowDto.getItemId());
                        itemRef.setName(rowDto.getItemName());
                        if (rowDto.getCategoryId() != null) {
                            Category categoryRef = new Category();
                            categoryRef.setId(rowDto.getCategoryId());
                            categoryRef.setName(rowDto.getCategoryName());
                            itemRef.setCategory(categoryRef);
                        }
                        itemRow.setItem(itemRef);
                    }
                    itemMap.put(itemKey, itemRow);
                    itemKeyToCategoryName.put(itemKey, categoryName);
                }
            }

            long countModifier = ipIncomeCountModifier(rowDto);

            double grossValue = ipIncomeSignedValue(rowDto, rowDto.getGrossValue());
            double hospitalFee = ipIncomeSignedValue(rowDto, rowDto.getHospitalFee());
            double iteratingDiscount = ipIncomeSignedValue(rowDto, rowDto.getDiscount());
            double staffFee = ipIncomeSignedValue(rowDto, rowDto.getStaffFee());
            double netValue = ipIncomeNetValue(rowDto);

            double sponsorDiscount = 0.0;
            double sponsorPay = 0.0;
            double patientPay = 0.0;
            if (paymentMethodForBillItem == null) {
                // no payment method: in the totals, but neither sponsor nor patient pay
            } else if (paymentMethodForBillItem.getPaymentType() == PaymentType.CREDIT) {
                sponsorPay = netValue;
            } else if (paymentMethodForBillItem.getPaymentType() == PaymentType.NON_CREDIT) {
                patientPay = netValue;
            }

            totalIncome += grossValue;
            totalNetIncome += netValue;
            totalHospitalFees += hospitalFee;
            totalDiscount += iteratingDiscount;
            totalStaffFees += staffFee;
            totalSponsorPay += sponsorPay;
            totalPatientPay += patientPay;
            totalCount += countModifier;

            updateIpIncomeCategoryRow(categoryRow, countModifier, grossValue, hospitalFee, iteratingDiscount,
                    sponsorDiscount, staffFee, netValue, sponsorPay, patientPay);

            if (includeItems && itemRow != null) {
                updateIpIncomeCategoryRow(itemRow, countModifier, grossValue, hospitalFee, iteratingDiscount,
                        sponsorDiscount, staffFee, netValue, sponsorPay, patientPay);
            }
        }

        Map<String, List<ReportTemplateRow>> itemRowsByCategory = new HashMap<>();
        if (includeItems) {
            for (Map.Entry<String, ReportTemplateRow> entry : itemMap.entrySet()) {
                String categoryName = itemKeyToCategoryName.get(entry.getKey());
                itemRowsByCategory
                        .computeIfAbsent(categoryName, k -> new ArrayList<>())
                        .add(entry.getValue());
            }
        }

        categoryMap.forEach((categoryName, catRow) -> {
            rowsToAdd.add(catRow);
            if (includeItems) {
                List<ReportTemplateRow> itemRows = itemRowsByCategory.get(categoryName);
                if (itemRows != null) {
                    rowsToAdd.addAll(itemRows);
                }
            }
        });

        reportBundle.getReportTemplateRows().addAll(rowsToAdd);

        reportBundle.setTotal(totalNetIncome);
        reportBundle.setDiscount(totalDiscount);
        reportBundle.setGrossTotal(totalIncome);
        reportBundle.setHospitalTotal(totalHospitalFees);
        reportBundle.setStaffTotal(totalStaffFees);
        reportBundle.setCount(totalCount);

        ipIncomeTotalSponsorPay = totalSponsorPay;
        ipIncomeTotalPatientPay = totalPatientPay;
    }

    private void updateIpIncomeCategoryRow(ReportTemplateRow row, long countModifier, double grossValue, double hospitalFee, double discount, double sponsorDiscount, double professionalFee, double netValue, double sponsorPay, double patientPay) {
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
        if (row.getItemDiscount() == null) {
            row.setItemDiscount(0.0);
        }
        if (row.getItemProfessionalFee() == null) {
            row.setItemProfessionalFee(0.0);
        }
        if (row.getItemNetTotal() == null) {
            row.setItemNetTotal(0.0);
        }
        if (row.getRowValueIn() == null) {
            row.setRowValueIn(0.0);
        }
        if (row.getRowValueOut() == null) {
            row.setRowValueOut(0.0);
        }

        row.setItemCount(row.getItemCount() + countModifier);
        row.setItemTotal(row.getItemTotal() + grossValue);
        row.setItemHospitalFee(row.getItemHospitalFee() + hospitalFee);
        row.setItemDiscountAmount(row.getItemDiscountAmount() + discount);
        row.setItemDiscount(row.getItemDiscount() + sponsorDiscount);
        row.setItemProfessionalFee(row.getItemProfessionalFee() + professionalFee);
        row.setItemNetTotal(row.getItemNetTotal() + netValue);
        row.setRowValueIn(row.getRowValueIn() + sponsorPay);
        row.setRowValueOut(row.getRowValueOut() + patientPay);
    }

    private void applyIpIncomeExcelBorders(CellStyle style) {
        style.setBorderBottom(BorderStyle.THIN);
        style.setBorderTop(BorderStyle.THIN);
        style.setBorderLeft(BorderStyle.THIN);
        style.setBorderRight(BorderStyle.THIN);
    }

    private Paragraph buildSectionTitle(String text) {
        Paragraph p = new Paragraph(text, FontFactory.getFont(FontFactory.HELVETICA_BOLD, 11));
        p.setAlignment(Element.ALIGN_CENTER);
        p.setSpacingBefore(12f);
        p.setSpacingAfter(6f);
        return p;
    }

    private void populateIpIncomeProfitMatrixAndBillDiscounts(List<IpIncomeCategoryWiseRowDTO> rows) {
        ipIncomeCashTotal = 0.0;
        ipIncomeCreditTotal = 0.0;
        ipIncomeNoPaymentMethodTotal = 0.0;
        ipIncomeTotalBillDiscount = 0.0;
        ipIncomeBillDiscounts = new ArrayList<>();

        // Collect per-bill bill-level discounts (one entry per bill, avoid duplicates)
        // Key: bill.id  →  { invoiceNo, billDiscount }
        Map<Long, Map<String, Object>> billDiscountMap = new LinkedHashMap<>();

        for (IpIncomeCategoryWiseRowDTO rowDto : rows) {
            if (rowDto.getBillId() == null) {
                continue;
            }

            // ── Resolve payment method ──────────────────────────────────────────
            PaymentMethod pm = null;
            pm = rowDto.getEncounterPaymentMethod() != null
                    ? rowDto.getEncounterPaymentMethod()
                    : rowDto.getBillPaymentMethod();
            if (pm != null && pm.getPaymentType() == PaymentType.NONE) {
                continue;
            }

            // ── Net value (shared with summarizeIpIncomeCategoryWiseRows) ───────
            double netValue = ipIncomeNetValue(rowDto);

            // ── Profit Matrix: Cash vs Credit ───────────────────────────────────
            if (pm == null) {
                ipIncomeNoPaymentMethodTotal += netValue;
            } else if (pm.getPaymentType() == PaymentType.NON_CREDIT) {
                ipIncomeCashTotal += netValue;
            } else if (pm.getPaymentType() == PaymentType.CREDIT) {
                ipIncomeCreditTotal += netValue;
            }

            // ── Bill Discount: aggregate per bill ───────────────────────────────
            Double billDiscount = rowDto.getBillDiscount();
            if (billDiscount != null && billDiscount != 0.0) {
                Long billId = rowDto.getBillId();
                if (!billDiscountMap.containsKey(billId)) {
                    Map<String, Object> entry = new LinkedHashMap<>();
                    entry.put("invoiceNo", rowDto.getBillDeptId() != null
                            ? rowDto.getBillDeptId() : String.valueOf(billId));
                    entry.put("discount", ipIncomeSignedValue(rowDto, billDiscount));
                    billDiscountMap.put(billId, entry);
                }
            }
        }

        ipIncomeBillDiscounts = new ArrayList<>(billDiscountMap.values());
        ipIncomeTotalBillDiscount = ipIncomeBillDiscounts.stream()
                .mapToDouble(e -> (Double) e.get("discount"))
                .sum();
    }

    private double nullSafeDouble(Double value) {
        return value == null ? 0.0 : value;
    }

    private double ipIncomeSignedValue(IpIncomeCategoryWiseRowDTO rowDto, Double value) {
        if ((rowDto.getBillType() == BillType.PaymentBill) || (rowDto.getBillClassType() == BillClassType.RefundBill)) {
            return ipIncomeBillClassSign(rowDto) * Math.abs(nullSafeDouble(value));
        }
        return nullSafeDouble(value);
    }

    private double ipIncomeNetValue(IpIncomeCategoryWiseRowDTO rowDto) {
        if ((rowDto.getBillType() == BillType.PaymentBill) || withProfessionalFee) {
            return ipIncomeSignedValue(rowDto, rowDto.getNetValue());
        }
        return ipIncomeSignedValue(rowDto, rowDto.getNetValue()) - ipIncomeSignedValue(rowDto, rowDto.getStaffFee());
    }

    private long ipIncomeCountModifier(IpIncomeCategoryWiseRowDTO rowDto) {
        double value = ipIncomeSignedValue(rowDto, rowDto.getNetValue());
        if (value == 0.0) {
            value = ipIncomeSignedValue(rowDto, rowDto.getGrossValue());
        }
        if (value == 0.0) {
            return ipIncomeBillClassSign(rowDto);
        }
        return value < 0 ? -1 : 1;
    }

    private long ipIncomeBillClassSign(IpIncomeCategoryWiseRowDTO rowDto) {
        return (rowDto.getBillClassType() == BillClassType.CancelledBill
                || rowDto.getBillClassType() == BillClassType.RefundBill) ? -1 : 1;
    }

    public void processSurgeryCountDoctorWiseReport() {
        billList = new ArrayList<>();
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder();

        jpql.append(" Select new com.divudi.core.data.dto.SurgeryCountDoctorWiseDTO(")
                .append(" b.staff, ")
                .append(" b.staff.person.name, ")
                .append(" b.staff.speciality.name, ")
                .append(" b.createdAt")
                .append(") ")
                .append(" from BillFee b ")
                .append(" Where b.retired = false ")
                .append(" And b.bill.billTypeAtomic = :bta ")
                .append(" And b.bill.cancelled = false ")
                .append(" And (type(b.staff) = :doctorClass OR type(b.staff) = :consultantClass) ")
                .append(" AND b.createdAt BETWEEN :fromDate AND :toDate ");

        params.put("bta", BillTypeAtomic.INWARD_THEATRE_PROFESSIONAL_FEE_BILL);
        params.put("fromDate", fromYearStartDate);
        params.put("toDate", toYearEndDate);
        params.put("doctorClass", Doctor.class);
        params.put("consultantClass", Consultant.class);

        if (currentSpeciality != null) {
            jpql.append(" AND b.staff.speciality = :spe ");
            params.put("spe", currentSpeciality);
        }

        jpql.append(" ORDER BY b.staff.speciality.name, b.staff.person.name ");

        List<SurgeryCountDoctorWiseDTO> rawList = (List<SurgeryCountDoctorWiseDTO>) billFeeFacade.findLightsByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);

        // Post-process to set the doctor name with title
        for (SurgeryCountDoctorWiseDTO dto : rawList) {
            if (dto.getStaff() != null && dto.getStaff().getPerson() != null) {
                dto.setDoctorName(dto.getStaff().getPerson().getNameWithTitle());
            }
        }

        // Group by specialty and doctor, count surgeries month-wise
        Map<String, Map<Long, SurgeryCountDoctorWiseDTO>> specialtyDoctorMap = new LinkedHashMap<>();
        Calendar cal = Calendar.getInstance();

        for (SurgeryCountDoctorWiseDTO dto : rawList) {
            String speciality = dto.getSpecialityName();
            Long staffId = dto.getStaff().getId();

            // Get or create specialty map
            Map<Long, SurgeryCountDoctorWiseDTO> doctorMap = specialtyDoctorMap.get(speciality);
            if (doctorMap == null) {
                doctorMap = new LinkedHashMap<>();
                specialtyDoctorMap.put(speciality, doctorMap);
            }

            // Get or create doctor aggregation
            SurgeryCountDoctorWiseDTO aggregated = doctorMap.get(staffId);
            if (aggregated == null) {
                aggregated = new SurgeryCountDoctorWiseDTO(
                        dto.getStaff(),
                        dto.getDoctorName(),
                        dto.getSpecialityName(),
                        null
                );
                doctorMap.put(staffId, aggregated);
            }

            // Increment month counter
            cal.setTime(dto.getCreatedAt());
            int month = cal.get(Calendar.MONTH);
            aggregated.addMonthCount(month, 1);
        }

        // Build final list with subtotals and grand total
        billList = new ArrayList<>();
        SurgeryCountDoctorWiseDTO grandTotal = new SurgeryCountDoctorWiseDTO();

        for (Map.Entry<String, Map<Long, SurgeryCountDoctorWiseDTO>> specialtyEntry : specialtyDoctorMap.entrySet()) {
            String speciality = specialtyEntry.getKey();
            Map<Long, SurgeryCountDoctorWiseDTO> doctorMap = specialtyEntry.getValue();

            SurgeryCountDoctorWiseDTO subtotal = new SurgeryCountDoctorWiseDTO(speciality);

            // Add all doctors for this specialty
            for (SurgeryCountDoctorWiseDTO doctor : doctorMap.values()) {
                billList.add(doctor);
                subtotal.addAllCounts(doctor);
                grandTotal.addAllCounts(doctor);
            }

            // Add subtotal row
            billList.add(subtotal);
        }

        // Add grand total row
        billList.add(grandTotal);

        createChartModels();
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadSurgeryCountDoctorWisePdf() throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadSurgeryCountDoctorWisePdf — see lower::lir's module docs");
    }

    private void addSurgeryPdfCell(PdfPTable table, String value, com.lowagie.text.Font font, java.awt.Color bg, int hAlign, boolean topBorder) {
        PdfPCell cell = new PdfPCell(new Phrase(value == null ? "" : value, font));
        if (bg != null) {
            cell.setBackgroundColor(bg);
        }
        cell.setHorizontalAlignment(hAlign);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setPadding(3);
        if (topBorder) {
            cell.setBorderWidthTop(2f);
        }
        table.addCell(cell);
    }

    private Image buildChartImage(JFreeChart chart, int width, int height) throws Exception {
        BufferedImage bi = chart.createBufferedImage(width, height);
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        ImageIO.write(bi, "png", baos);
        Image img = Image.getInstance(baos.toByteArray());
        img.setWidthPercentage(100);
        return img;
    }

    private List<SurgeryCountDoctorWiseDTO> getDoctorChartRows() {
        if (billList == null) {
            return new ArrayList<>();
        }
        return billList.stream()
                .filter(dto -> !dto.isSubtotal() && !dto.isGrandTotal())
                .collect(Collectors.toList());
    }

    private List<SurgeryCountDoctorWiseDTO> getSpecialtyChartRows() {
        if (billList == null) {
            return new ArrayList<>();
        }
        return billList.stream()
                .filter(SurgeryCountDoctorWiseDTO::isSubtotal)
                .collect(Collectors.toList());
    }

    // TODO(body: retention_unresolved_type_name)
    private int[] writeChartDataBlock(XSSFSheet sheet, int startRow, String seriesHeader, List<SurgeryCountDoctorWiseDTO> rows, boolean useSpecialtyName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for writeChartDataBlock — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void addLineChart(XSSFSheet sheet, XSSFDrawing drawing, int col, int row, int[] block, String title) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addLineChart — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void addBarChart(XSSFSheet sheet, XSSFDrawing drawing, int col, int row, int[] block, String title) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addBarChart — see lower::lir's module docs");
    }

    private DefaultCategoryDataset buildDoctorDataset() {
        DefaultCategoryDataset ds = new DefaultCategoryDataset();
        for (SurgeryCountDoctorWiseDTO dto : billList) {
            if (dto.isSubtotal() || dto.isGrandTotal()) {
                continue;
            }
            int[] vals = {dto.getJanuary(), dto.getFebruary(), dto.getMarch(),
                dto.getApril(), dto.getMay(), dto.getJune(),
                dto.getJuly(), dto.getAugust(), dto.getSeptember(),
                dto.getOctober(), dto.getNovember(), dto.getDecember()};
            for (int i = 0; i < 12; i++) {
                ds.addValue(vals[i], dto.getDoctorName(), MONTH_LABELS[i]);
            }
        }
        return ds;
    }

    private DefaultCategoryDataset buildSpecialtyDataset() {
        DefaultCategoryDataset ds = new DefaultCategoryDataset();
        for (SurgeryCountDoctorWiseDTO dto : billList) {
            if (!dto.isSubtotal()) {
                continue;
            }
            int[] vals = {dto.getJanuary(), dto.getFebruary(), dto.getMarch(),
                dto.getApril(), dto.getMay(), dto.getJune(),
                dto.getJuly(), dto.getAugust(), dto.getSeptember(),
                dto.getOctober(), dto.getNovember(), dto.getDecember()};
            for (int i = 0; i < 12; i++) {
                ds.addValue(vals[i], dto.getSpecialityName(), MONTH_LABELS[i]);
            }
        }
        return ds;
    }

    private void applyColors(CategoryPlot plot, java.awt.Color[] palette) {
        for (int i = 0; i < plot.getDataset().getRowCount(); i++) {
            plot.getRenderer().setSeriesPaint(i, palette[i % palette.length]);
        }
    }

    // TODO(body: retention_unresolved_qualified_name)
    private Image buildDoctorLineChart(int year) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildDoctorLineChart — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private Image buildDoctorBarChart(int year) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildDoctorBarChart — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private Image buildSpecialtyLineChart(int year) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildSpecialtyLineChart — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private Image buildSpecialtyBarChart(int year) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildSpecialtyBarChart — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void downloadSurgeryCountDoctorWiseExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadSurgeryCountDoctorWiseExcel — see lower::lir's module docs");
    }

    public void processSurgeryCountSurgeryWiseReport() {
        surgeryCountSurgeryWiseList = new ArrayList<>();
        if (fromYearStartDate == null || toYearEndDate == null) {
            JsfUtil.addErrorMessage("Please select both From and To dates.");
            return;
        }

        StringBuilder jpql = new StringBuilder();
        jpql.append(" select i.id, ")
                .append(" i.name, ")
                .append(" c.name, ")
                .append(" function('MONTH', b.createdAt) ")
                .append(" from BilledBill b ")
                .append(" join b.procedure p ")
                .append(" join p.item i ")
                .append(" left join i.category c ")
                .append(" where b.retired = false ")
                .append(" and b.cancelled = false ")
                .append(" and b.billType = :bt ")
                .append(" and b.createdAt between :fd and :td ")
                .append(" and p is not null ")
                .append(" and i is not null ");

        Map<String, Object> params = new HashMap<>();
        params.put("bt", BillType.SurgeryBill);
        params.put("fd", fromYearStartDate);
        params.put("td", toYearEndDate);

        if (institution != null) {
            jpql.append(" and b.institution = :inst ");
            params.put("inst", institution);
        }
        if (department != null) {
            jpql.append(" and b.department = :dept ");
            params.put("dept", department);
        }
        if (site != null) {
            jpql.append(" and b.department.site = :site ");
            params.put("site", site);
        }
        if (surgeryType != null) {
            jpql.append(" and c = :stype ");
            params.put("stype", surgeryType);
        }
        if (surgeryItem != null) {
            jpql.append(" and i = :sitem ");
            params.put("sitem", surgeryItem);
        }

        jpql.append(" order by i.name ");

        List<Object[]> results = billFacade.findObjectArrayByJpql(
                jpql.toString(), params, TemporalType.TIMESTAMP);

        if (results == null || results.isEmpty()) {
            JsfUtil.addErrorMessage("No surgery records found for the selected period.");
            return;
        }

        Map<Long, SurgeryCountSurgeryWiseDTO> surgeryMap = new LinkedHashMap<>();

        for (Object[] row : results) {
            Long itemId = row[0] != null ? ((Number) row[0]).longValue() : 0L;
            String surgeryName = row[1] != null ? row[1].toString() : "Unknown";
            String categoryName = row[2] != null ? row[2].toString() : "N/A";
            int month = row[3] != null ? ((Number) row[3]).intValue() : 0;

            SurgeryCountSurgeryWiseDTO dto = surgeryMap.get(itemId);
            if (dto == null) {
                dto = new SurgeryCountSurgeryWiseDTO();
                dto.setSurgeryName(surgeryName);
                dto.setSurgeryCategory(categoryName);
                surgeryMap.put(itemId, dto);
            }

            int monthIndex = month - 1;
            if (monthIndex >= 0 && monthIndex < 12) {
                dto.addMonthCount(monthIndex, 1);
            }
        }

        SurgeryCountSurgeryWiseDTO grandTotal = new SurgeryCountSurgeryWiseDTO();
        grandTotal.setSurgeryName("Grand Total");
        grandTotal.setSurgeryCategory("");
        grandTotal.setGrandTotal(true);

        for (SurgeryCountSurgeryWiseDTO dto : surgeryMap.values()) {
            dto.calculateYearTotal();
            surgeryCountSurgeryWiseList.add(dto);
            grandTotal.addAllCounts(dto);
        }

        grandTotal.calculateYearTotal();
        surgeryCountSurgeryWiseList.add(grandTotal);
        createSurgeryWiseChartModels();
    }

    public List<SurgeryCountSurgeryWiseDTO> getExportableSurgeryCountSurgeryWiseList() {
        if (surgeryCountSurgeryWiseList == null) {
            return new ArrayList<>();
        }
        return surgeryCountSurgeryWiseList.stream()
                .filter(dto -> !dto.isGrandTotal())
                .collect(java.util.stream.Collectors.toList());
    }

    public void createSurgeryWiseChartModels() {
        createSurgeryWiseBarChart();
        createSurgeryWiseLineChart();
    }

    private void createSurgeryWiseBarChart() {
        if (surgeryCountSurgeryWiseList == null || surgeryCountSurgeryWiseList.isEmpty()) {
            surgeryWiseBarChartModel = null;
            return;
        }

        String[] colors = {
            "75, 192, 192", "255, 99, 132", "54, 162, 235", "255, 206, 86",
            "153, 102, 255", "255, 159, 64", "199, 199, 199", "83, 102, 255",
            "255, 99, 255", "99, 255, 132", "220, 20, 60", "65, 105, 225"
        };
        int colorIndex = 0;

        BarChart barChart = new BarChart();
        BarData barData = new BarData();
        barData.addLabels("Jan", "Feb", "Mar", "Apr", "May", "Jun",
                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");

        for (SurgeryCountSurgeryWiseDTO dto : surgeryCountSurgeryWiseList) {
            if (dto.isGrandTotal()) {
                continue;
            }
            String[] rgb = colors[colorIndex % colors.length].split(",");
            RGBAColor bgColor = new RGBAColor(
                    Integer.parseInt(rgb[0].trim()),
                    Integer.parseInt(rgb[1].trim()),
                    Integer.parseInt(rgb[2].trim()), 0.7);
            RGBAColor borderColor = new RGBAColor(
                    Integer.parseInt(rgb[0].trim()),
                    Integer.parseInt(rgb[1].trim()),
                    Integer.parseInt(rgb[2].trim()), 1);

            BarDataset dataset = new BarDataset()
                    .setLabel(dto.getSurgeryName())
                    .addData(dto.getJanuary()).addData(dto.getFebruary()).addData(dto.getMarch())
                    .addData(dto.getApril()).addData(dto.getMay()).addData(dto.getJune())
                    .addData(dto.getJuly()).addData(dto.getAugust()).addData(dto.getSeptember())
                    .addData(dto.getOctober()).addData(dto.getNovember()).addData(dto.getDecember())
                    .setBackgroundColor(bgColor)
                    .setBorderColor(borderColor)
                    .setBorderWidth(1);
            barData.addDataset(dataset);
            colorIndex++;
        }

        barChart.setData(barData);

        BarOptions barOptionsObj = new BarOptions();
        Plugins plugins = new Plugins();
        plugins.setTitle(new Title().setDisplay(true)
                .setText("Surgery Wise Count - Year " + getSelectedYear()));
        plugins.setLegend(new Legend().setDisplay(true).setPosition(Legend.Position.TOP));
        barOptionsObj.setPlugins(plugins);

        Scales scales = new Scales();
        scales.addScale("y", new LinearScaleOptions()
                .setBeginAtZero(true)
                .setTicks(new LinearTickOptions().setStepSize(1)));
        barOptionsObj.setScales(scales);

        barChart.setOptions(barOptionsObj);
        surgeryWiseBarChartModel = barChart.toJson();
    }

    private void createSurgeryWiseLineChart() {
        if (surgeryCountSurgeryWiseList == null || surgeryCountSurgeryWiseList.isEmpty()) {
            surgeryWiseLineChartModel = null;
            return;
        }

        String[] colors = {
            "75, 192, 192", "255, 99, 132", "54, 162, 235", "255, 206, 86",
            "153, 102, 255", "255, 159, 64", "199, 199, 199", "83, 102, 255",
            "255, 99, 255", "99, 255, 132", "220, 20, 60", "65, 105, 225"
        };
        int colorIndex = 0;

        LineChart lineChart = new LineChart();
        LineData lineData = new LineData();
        lineData.addLabels("Jan", "Feb", "Mar", "Apr", "May", "Jun",
                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");

        for (SurgeryCountSurgeryWiseDTO dto : surgeryCountSurgeryWiseList) {
            if (dto.isGrandTotal()) {
                continue;
            }
            String[] rgb = colors[colorIndex % colors.length].split(",");
            RGBAColor borderColor = new RGBAColor(
                    Integer.parseInt(rgb[0].trim()),
                    Integer.parseInt(rgb[1].trim()),
                    Integer.parseInt(rgb[2].trim()), 1);

            LineDataset dataset = new LineDataset()
                    .setLabel(dto.getSurgeryName())
                    .addData(dto.getJanuary()).addData(dto.getFebruary()).addData(dto.getMarch())
                    .addData(dto.getApril()).addData(dto.getMay()).addData(dto.getJune())
                    .addData(dto.getJuly()).addData(dto.getAugust()).addData(dto.getSeptember())
                    .addData(dto.getOctober()).addData(dto.getNovember()).addData(dto.getDecember())
                    .setBorderColor(borderColor)
                    .setFill(new Fill(false))
                    .setTension(0.4f);
            lineData.addDataset(dataset);
            colorIndex++;
        }

        lineChart.setData(lineData);

        LineOptions lineOptionsObj = new LineOptions();
        Plugins plugins = new Plugins();
        plugins.setTitle(new Title().setDisplay(true)
                .setText("Surgery Wise Count - Year " + getSelectedYear()));
        plugins.setLegend(new Legend().setDisplay(true).setPosition(Legend.Position.RIGHT));
        lineOptionsObj.setPlugins(plugins);

        Scales scales = new Scales();
        scales.addScale("y", new LinearScaleOptions()
                .setBeginAtZero(true)
                .setTicks(new LinearTickOptions().setStepSize(1)));
        lineOptionsObj.setScales(scales);

        lineChart.setOptions(lineOptionsObj);
        surgeryWiseLineChartModel = lineChart.toJson();
    }

    public void processMonthlyWiseSurgerySurveyReport() {
        if (reportType == null) {
            return;
        }

        monthlySurgeryCountList = new ArrayList<>();
        surgerySurveyAppliedFilters = buildSurgerySurveyFilterSummary();

        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder();

        if (reportType.equals("SUMMARY")) {

            jpql.append(" Select new com.divudi.core.data.dto.MonthServiceCountDTO(")
                    .append(" FUNCTION('MONTH', a.dateOfDischarge), ")
                    .append(" COALESCE(c.name, 'Uncategorized'), ")
                    .append(" count(s) ")
                    .append(") ")
                    .append(" from PatientEncounter s ")
                    .append(" join s.parentEncounter a ")
                    .append(" left join s.item i ")
                    .append(" left join i.category c ")
                    .append(" Where s.retired = false ")
                    .append(" and a.discharged = true ")
                    .append(" and a.dateOfDischarge is not null ")
                    .append(" AND a.dateOfDischarge BETWEEN :fromDate AND :toDate ")
                    .append("   and exists ( ")
                    .append("       select bf.id ")
                    .append("       from Bill bf ")
                    .append("       where bf.retired = false ")
                    .append("         and bf.cancelled = false ")
                    .append("         and bf.billTypeAtomic = :bt ")
                    .append("         and (bf.patientEncounter = s OR bf.patientEncounter = a) ")
                    .append("         and not exists ( ")
                    .append("             select cb.id from CancelledBill cb ")
                    .append("             where cb.retired = false ")
                    .append("             and cb.billedBill = bf ")
                    .append("         ) ")
                    .append("   ) ");

            params.put("bt", BillTypeAtomic.INWARD_THEATRE_PROFESSIONAL_FEE_BILL);
            params.put("fromDate", fromDate);
            params.put("toDate", toDate);

            if (surgeryType != null) {
                jpql.append(" and s.item.category = :stype ");
                params.put("stype", surgeryType);
            }

            if (institution != null) {
                jpql.append(" and a.institution = :inst");
                params.put("inst", institution);
            }

            if (department != null) {
                jpql.append(" and a.department = :dept");
                params.put("dept", department);
            }

            if (site != null) {
                jpql.append(" and a.department.site = :site");
                params.put("site", site);
            }

            jpql.append(" Group By FUNCTION('MONTH', a.dateOfDischarge), COALESCE(c.name, 'Uncategorized') ");

        } else if (reportType.equals("DETAIL")) {

            jpql.append(" Select new com.divudi.core.data.dto.MonthServiceCountDTO(")
                    .append(" FUNCTION('MONTH', a.dateOfDischarge), ")
                    .append(" s.item.name, ")
                    .append(" count(s) ")
                    .append(") ")
                    .append(" from PatientEncounter s ")
                    .append(" join s.parentEncounter a ")
                    .append(" Where s.retired = false ")
                    .append(" and a.discharged = true ")
                    .append(" and a.dateOfDischarge is not null ")
                    .append(" AND a.dateOfDischarge BETWEEN :fromDate AND :toDate ")
                    .append("   and exists ( ")
                    .append("       select bf.id ")
                    .append("       from Bill bf ")
                    .append("       where bf.retired = false ")
                    .append("         and bf.cancelled = false ")
                    .append("         and bf.billTypeAtomic = :bt ")
                    .append("         and (bf.patientEncounter = s OR bf.patientEncounter = a) ")
                    .append("         and not exists ( ")
                    .append("             select cb.id from CancelledBill cb ")
                    .append("             where cb.retired = false ")
                    .append("             and cb.billedBill = bf ")
                    .append("         ) ")
                    .append("   ) ");

            params.put("bt", BillTypeAtomic.INWARD_THEATRE_PROFESSIONAL_FEE_BILL);

            params.put("fromDate", fromDate);
            params.put("toDate", toDate);

            if (surgeryType != null) {
                jpql.append(" and s.item.category = :stype ");
                params.put("stype", surgeryType);
            }

            if (institution != null) {
                jpql.append(" and a.institution = :inst");
                params.put("inst", institution);
            }

            if (department != null) {
                jpql.append(" and a.department = :dept");
                params.put("dept", department);
            }

            if (site != null) {
                jpql.append(" and a.department.site = :site");
                params.put("site", site);
            }

            jpql.append(" Group By FUNCTION('MONTH', a.dateOfDischarge), s.item.name ");

        }

        List<MonthServiceCountDTO> rawList
                = (List<MonthServiceCountDTO>) billFacade.findDTOsByJpql(
                        jpql.toString(), params, TemporalType.TIMESTAMP);

        if (rawList.isEmpty()) {
            monthlySurgeryCountList = null;
            return;
        }

        Set<String> surgeryHeaderSet = new HashSet<>();
        Map<Integer, MonthlySurgeryCountDTO> monthMap = new LinkedHashMap<>();

        for (MonthServiceCountDTO dto : rawList) {

            Integer month = dto.getMonth();

            MonthlySurgeryCountDTO aggregated = monthMap.get(month);
            if (aggregated == null) {

                aggregated = new MonthlySurgeryCountDTO();
                aggregated.setMonth(month);
                monthMap.put(month, aggregated);
            }

            aggregated.addServiceCount(dto.getServiceName(), dto.getServiceCount());
            surgeryHeaderSet.add(dto.getServiceName());
        }

        surgeryHeaders = new ArrayList<>(surgeryHeaderSet);
        Collections.sort(surgeryHeaders);

        MonthlySurgeryCountDTO grandTotal = new MonthlySurgeryCountDTO();
        grandTotal.setGrandTotal(true);

        for (int month = 1; month <= 12; month++) {

            MonthlySurgeryCountDTO dto = monthMap.get(month);

            if (dto == null) {
                continue;
            }

            dto.alignWithHeaders(surgeryHeaders);
            grandTotal.addAll(dto);
            monthlySurgeryCountList.add(dto);
        }

        if (!monthlySurgeryCountList.isEmpty()) {
            grandTotal.alignWithHeaders(surgeryHeaders);
            monthlySurgeryCountList.add(grandTotal);
        }
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadSurgerySurveyPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadSurgerySurveyPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addInfoRow(PdfPTable info, String label, String value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addInfoRow — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:insertSurgerySurveyExcelFilterSummary)
    public void postProcessSurgerySurveySummaryExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessSurgerySurveySummaryExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:insertSurgerySurveyExcelFilterSummary)
    public void postProcessSurgerySurveyDetailExcel(Object document) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for postProcessSurgerySurveyDetailExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void insertSurgerySurveyExcelFilterSummary(Object document, String title) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for insertSurgerySurveyExcelFilterSummary — see lower::lir's module docs");
    }

    private Map<String, String> buildSurgerySurveyFilterSummary() {
        // Same date-time pattern as the report's date pickers, so the applied
        // time bounds are visible, not just the dates.
        String pattern = sessionController != null && sessionController.getApplicationPreference() != null
                ? sessionController.getApplicationPreference().getLongDateTimeFormat()
                : "dd MMM yyyy HH:mm:ss";
        SimpleDateFormat sdf = new SimpleDateFormat(pattern);
        Map<String, String> filters = new LinkedHashMap<>();
        filters.put("From Date", fromDate != null ? sdf.format(fromDate) : "All");
        filters.put("To Date", toDate != null ? sdf.format(toDate) : "All");
        filters.put("Surgery Type", surgeryType != null ? surgeryType.getName() : "All");
        filters.put("Institution", institution != null ? institution.getName() : "All");
        filters.put("Site", site != null ? site.getName() : "All");
        filters.put("Department", department != null ? department.getName() : "All");
        return filters;
    }

    public void processIpUnsettledInvoicesReport() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder();

        jpql.append("SELECT new com.divudi.core.data.dto.IpUnsettledInvoiceDTO(")
                .append("pe.id, ")
                .append("pe.patient.phn, ")
                .append("pe.patient.person.name, ")
                .append("pe.patient.person.title, ")
                .append("pe.patient.person.phone, ")
                .append("pe.patient.person.dob, ")
                .append("pe.currentPatientRoom, ")
                .append("pe.dateOfDischarge, ")
                .append("pe.paymentFinalized, ")
                .append("COALESCE(pe.netTotal, 0.0), ")
                .append("COALESCE(pe.creditPaidAmount, 0.0), ")
                .append("pe.creater")
                .append(") FROM PatientEncounter pe ");

        if (roomCategory != null) {
            jpql.append("LEFT JOIN pe.currentPatientRoom room ")
                    .append("LEFT JOIN room.roomFacilityCharge rfc ");
        }

        jpql.append("WHERE pe.retired = :ret ")
                .append("AND pe.dateOfAdmission BETWEEN :fd AND :td ");

        params.put("ret", false);
        params.put("fd", fromDate);
        params.put("td", toDate);

        if (dischargeFromDate != null && dischargeToDate != null) {
            jpql.append("AND pe.dateOfDischarge BETWEEN :dfd AND :dtd ");
            params.put("dfd", dischargeFromDate);
            params.put("dtd", dischargeToDate);
        }

        if (invoiceApprovedFromDate != null && invoiceApprovedToDate != null) {
            jpql.append("AND pe.finalBill IS NOT NULL ")
                    .append("AND pe.finalBill.createdAt BETWEEN :iafd AND :iatd ");
            params.put("iafd", invoiceApprovedFromDate);
            params.put("iatd", invoiceApprovedToDate);
        }

        if (institution != null) {
            jpql.append("AND pe.institution = :inst ");
            params.put("inst", institution);
        }
        if (site != null) {
            jpql.append("AND pe.department.site = :site ");
            params.put("site", site);
        }
        if (department != null) {
            jpql.append("AND pe.department = :dept ");
            params.put("dept", department);
        }
        if (consultant != null) {
            jpql.append("AND pe.referringConsultant = :cons ");
            params.put("cons", consultant);
        }
        if (serviceCenter != null) {
            jpql.append("AND pe.department = :sc ");
            params.put("sc", serviceCenter);
        }
        if (sponsor != null) {
            jpql.append("AND pe.creditCompany = :sponsor ");
            params.put("sponsor", sponsor);
        }
        if (admissionType != null) {
            jpql.append("AND pe.admissionType = :at ");
            params.put("at", admissionType);
        }
        if (paymentMethod != null) {
            jpql.append("AND pe.paymentMethod = :pm ");
            params.put("pm", paymentMethod);
        }
        if (roomCategory != null) {
            jpql.append("AND rfc.roomCategory = :rc ");
            params.put("rc", roomCategory);
        }
        if (admissionStatus != null) {
            switch (admissionStatus) {
                case ADMITTED_BUT_NOT_DISCHARGED:
                    jpql.append("AND pe.discharged = :dis AND pe.paymentFinalized = FALSE ");
                    params.put("dis", false);
                    break;
                case DISCHARGED_BUT_FINAL_BILL_NOT_COMPLETED:
                    jpql.append("AND pe.discharged = :dis AND pe.paymentFinalized = FALSE ");
                    params.put("dis", true);
                    break;
                case DISCHARGED_AND_FINAL_BILL_COMPLETED:
                    jpql.append("AND pe.discharged = :dis AND pe.paymentFinalized = TRUE ");
                    params.put("dis", true);
                    break;
                case ANY_STATUS:
                default:
                    jpql.append("AND pe.paymentFinalized = FALSE ");
                    break;
            }
        } else {
            jpql.append("AND pe.paymentFinalized = FALSE ");
        }

        jpql.append("ORDER BY pe.dateOfAdmission ");

        try {
            unsettledInvoicesList = (List<IpUnsettledInvoiceDTO>) peFacade.findLightsByJpql(
                    jpql.toString(), params, TemporalType.TIMESTAMP);
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error loading unsettled invoices: " + e.getMessage());
            unsettledInvoicesList = new ArrayList<>();
            return;
        }

        if (unsettledInvoicesList == null || unsettledInvoicesList.isEmpty()) {
            unsettledInvoicesList = new ArrayList<>();
            return;
        }

        List<Long> encounterIds = unsettledInvoicesList.stream()
                .filter(dto -> dto != null && dto.getAdmissionId() != null)
                .map(IpUnsettledInvoiceDTO::getAdmissionId)
                .collect(Collectors.toList());

        if (encounterIds.isEmpty()) {
            return;
        }

        List<PatientEncounter> encounters = peFacade.findByJpql(
                "SELECT pe FROM PatientEncounter pe WHERE pe.id IN :ids",
                Collections.singletonMap("ids", encounterIds));

        Map<Long, PatientEncounter> encounterById = (encounters == null)
                ? Collections.emptyMap()
                : encounters.stream().collect(
                        Collectors.toMap(PatientEncounter::getId, pe -> pe));

        List<PatientEncounter> allChildren = peFacade.findByJpql(
                "SELECT pe FROM PatientEncounter pe WHERE pe.parentEncounter.id IN :ids AND pe.retired = false",
                Collections.singletonMap("ids", encounterIds));
        Map<Long, List<PatientEncounter>> childrenByParentId = (allChildren == null)
                ? Collections.emptyMap()
                : allChildren.stream()
                        .filter(pe -> pe.getParentEncounter() != null)
                        .collect(Collectors.groupingBy(pe -> pe.getParentEncounter().getId()));

        Map<Long, Double> paidByEncounterId = batchFetchPaidAmounts(encounterIds);

        for (IpUnsettledInvoiceDTO dto : unsettledInvoicesList) {
            if (dto == null) {
                continue;
            }

            PatientEncounter pe = encounterById.get(dto.getAdmissionId());
            if (pe == null) {
                dto.setNetTotal(0.0);
                dto.setCreditPaidAmount(0.0);
                continue;
            }

            List<PatientEncounter> children = childrenByParentId.getOrDefault(dto.getAdmissionId(), Collections.emptyList());
            double total = inwardBeanController.calculateInwardTotal(pe, children);
            double collected = paidByEncounterId.getOrDefault(dto.getAdmissionId(), 0.0);
            collected = Math.min(collected, total);

            dto.setNetTotal(total);
            dto.setCreditPaidAmount(collected);
        }
    }

    public void processAdmissionDischargeReport() {
        if (fromDate == null || toDate == null) {
            JsfUtil.addErrorMessage("Please select Admission From and To dates.");
            return;
        }
        admissionDischargeCriteriaSnapshot = buildAdmissionDischargeCriteria();

        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder();

        // Every relationship read in the SELECT is LEFT JOINed with an alias. A path such as
        // fb.creater.name would be an implicit INNER JOIN and silently drop every admission
        // that has no final bill yet (i.e. all "Admitted but not discharged" rows).
        jpql.append("SELECT new com.divudi.core.data.dto.AdmissionDischargeDTO(")
                .append("pt.phn, ")
                .append("pp.name, ")
                .append("pp.mobile, ")
                .append("pe.bhtNo, ")
                .append("pp.address, ")
                .append("pe.comments, ")
                .append("admType.name, ")
                .append("pp.dob, ")
                .append("pp.sex, ")
                .append("dept.name, ")
                .append("pe.dateOfAdmission, ")
                .append("pe.dateOfDischarge, ")
                .append("d.name, ")
                .append("rfc.name, ")
                .append("rcp.name, ")
                .append("cc.name, ")
                .append("pe.totalCompanyPaidAtFinalProcessing, ")
                .append("pe.totalPatientPaidAtFinalProcessing, ")
                .append("pe.discount, ")
                .append("pe.netTotal, ")
                .append("pe.amountDueAtFinalProcessing, ")
                .append("cd.name, ")
                .append("pe.clinicalDischargeDateTime, ")
                .append("fbc.name, ")
                .append("fb.createdAt, ")
                .append("pe.id, ")
                .append("COALESCE(crp.name, cr.name), ")
                .append("fb.hospitalFee, ")
                .append("fb.professionalFee, ")
                .append("rhi.name, ")
                .append("rdp.name, ")
                .append("rcat.name, ")
                .append("pe.retired, ")
                .append("pe.discharged, ")
                .append("pe.paymentFinalized) ")
                .append("FROM PatientEncounter pe ")
                .append("LEFT JOIN pe.patient pt ")
                .append("LEFT JOIN pt.person pp ")
                .append("LEFT JOIN pe.admissionType admType ")
                .append("LEFT JOIN pe.department dept ")
                .append("LEFT JOIN pe.dischargeCondition d ")
                .append("LEFT JOIN pe.currentPatientRoom room ")
                .append("LEFT JOIN room.roomFacilityCharge rfc ")
                .append("LEFT JOIN rfc.roomCategory rcat ")
                .append("LEFT JOIN pe.referringConsultant rc ")
                .append("LEFT JOIN rc.person rcp ")
                .append("LEFT JOIN pe.referringDoctor rd ")
                .append("LEFT JOIN rd.person rdp ")
                .append("LEFT JOIN pe.referredByInstitution rhi ")
                .append("LEFT JOIN pe.creditCompany cc ")
                .append("LEFT JOIN pe.creater cr ")
                .append("LEFT JOIN cr.webUserPerson crp ")
                .append("LEFT JOIN pe.clinicalDischargedBy cd ")
                .append("LEFT JOIN pe.finalBill fb ")
                .append("LEFT JOIN fb.creater fbc ");

        jpql.append("WHERE pe.dateOfAdmission BETWEEN :fd AND :td ");
        params.put("fd", fromDate);
        params.put("td", toDate);

        appendAdmissionDischargeStatusFilter(jpql, params);

        if (dischargeFromDate != null && dischargeToDate != null) {
            jpql.append("AND pe.dateOfDischarge BETWEEN :dfd AND :dtd ");
            params.put("dfd", dischargeFromDate);
            params.put("dtd", dischargeToDate);
        }
        if (invoiceApprovedFromDate != null && invoiceApprovedToDate != null) {
            jpql.append("AND fb.createdAt BETWEEN :iafd AND :iatd ");
            params.put("iafd", invoiceApprovedFromDate);
            params.put("iatd", invoiceApprovedToDate);
        }
        if (institution != null) {
            jpql.append("AND pe.institution = :inst ");
            params.put("inst", institution);
        }
        if (site != null) {
            jpql.append("AND dept.site = :site ");
            params.put("site", site);
        }
        if (department != null) {
            jpql.append("AND pe.department = :dept ");
            params.put("dept", department);
        }
        if (consultant != null) {
            jpql.append("AND pe.referringConsultant = :cons ");
            params.put("cons", consultant);
        }
        if (serviceCenter != null) {
            jpql.append("AND pe.department = :sc ");
            params.put("sc", serviceCenter);
        }
        if (sponsor != null) {
            jpql.append("AND pe.creditCompany = :sponsor ");
            params.put("sponsor", sponsor);
        }
        if (admissionType != null) {
            jpql.append("AND pe.admissionType = :at ");
            params.put("at", admissionType);
        }
        if (paymentMethod != null) {
            jpql.append("AND pe.paymentMethod = :pm ");
            params.put("pm", paymentMethod);
        }
        if (roomCategory != null) {
            jpql.append("AND rfc.roomCategory = :rc ");
            params.put("rc", roomCategory);
        }
        if (dischargeCondition != null) {
            jpql.append("AND d = :dcond ");
            params.put("dcond", dischargeCondition);
        }

        jpql.append("ORDER BY pe.dateOfAdmission ");

        try {
            admissionDischargesList = (List<AdmissionDischargeDTO>) peFacade.findLightsByJpql(
                    jpql.toString(),
                    params,
                    TemporalType.TIMESTAMP
            );
            if (admissionDischargesList == null) {
                admissionDischargesList = new ArrayList<>();
            }
            fillAdmissionDischargeAdvanceAndPlan(admissionDischargesList);
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error loading admissions & discharges: " + e.getMessage());
            admissionDischargesList = new ArrayList<>();
        }
    }

    private void appendAdmissionDischargeStatusFilter(StringBuilder jpql, Map<String, Object> params) {
        String status = admissionDischargeStatus == null ? "" : admissionDischargeStatus.trim();

        if (ADMISSION_DISCHARGE_STATUS_CANCELLED.equals(status)) {
            jpql.append("AND pe.retired = :ret AND pe.retireComments = :cancelMarker ");
            params.put("ret", true);
            params.put("cancelMarker", BHT_CANCEL_RETIRE_COMMENT);
            return;
        }

        AdmissionStatus selected = null;
        if (!status.isEmpty()) {
            try {
                selected = AdmissionStatus.valueOf(status);
            } catch (IllegalArgumentException e) {
                selected = null;
            }
        }

        if (selected == null || selected == ANY_STATUS) {
            jpql.append("AND (pe.retired = :ret OR (pe.retired = :cancelledRet AND pe.retireComments = :cancelMarker)) ");
            params.put("ret", false);
            params.put("cancelledRet", true);
            params.put("cancelMarker", BHT_CANCEL_RETIRE_COMMENT);
            return;
        }

        jpql.append("AND pe.retired = :ret ");
        params.put("ret", false);
        switch (selected) {
            case ADMITTED_BUT_NOT_DISCHARGED:
                jpql.append("AND pe.discharged = :dis AND pe.paymentFinalized = FALSE ");
                params.put("dis", false);
                break;
            case DISCHARGED_BUT_FINAL_BILL_NOT_COMPLETED:
                jpql.append("AND pe.discharged = :dis AND pe.paymentFinalized = FALSE ");
                params.put("dis", true);
                break;
            case DISCHARGED_AND_FINAL_BILL_COMPLETED:
                jpql.append("AND pe.discharged = :dis AND pe.paymentFinalized = TRUE ");
                params.put("dis", true);
                break;
            default:
                break;
        }
    }

    private void fillAdmissionDischargeAdvanceAndPlan(List<AdmissionDischargeDTO> rows) {
        if (rows == null || rows.isEmpty()) {
            return;
        }
        List<Long> encounterIds = new ArrayList<>(rows.size());
        for (AdmissionDischargeDTO row : rows) {
            if (row.getEncounterId() != null) {
                encounterIds.add(row.getEncounterId());
            }
        }
        if (encounterIds.isEmpty()) {
            return;
        }

        Map<Long, Double> advanceByEncounterId = batchFetchPaidAmounts(encounterIds);
        Map<Long, String> planByEncounterId = batchFetchSponsorPlans(encounterIds);

        for (AdmissionDischargeDTO row : rows) {
            Long id = row.getEncounterId();
            if (id == null) {
                continue;
            }
            row.setAdvance(advanceByEncounterId.getOrDefault(id, 0.0));
            row.setPlan(planByEncounterId.get(id));
        }
    }

    private Map<Long, String> batchFetchSponsorPlans(List<Long> encounterIds) {
        String jpql = "SELECT ecc.patientEncounter.id, ecc.descreption "
                + "FROM EncounterCreditCompany ecc "
                + "WHERE ecc.retired = false "
                + "  AND ecc.patientEncounter.id IN :ids "
                + "ORDER BY ecc.id";
        Map<String, Object> params = new HashMap<>();
        params.put("ids", encounterIds);

        List<Object[]> rows = getBillFacade().findObjectsArrayByJpql(jpql, params, TemporalType.TIMESTAMP);

        Map<Long, Set<String>> plans = new HashMap<>();
        if (rows != null) {
            for (Object[] row : rows) {
                if (row[0] == null || row[1] == null) {
                    continue;
                }
                String plan = row[1].toString().trim();
                if (plan.isEmpty()) {
                    continue;
                }
                Long id = ((Number) row[0]).longValue();
                plans.computeIfAbsent(id, k -> new LinkedHashSet<>()).add(plan);
            }
        }

        Map<Long, String> result = new HashMap<>(plans.size());
        for (Map.Entry<Long, Set<String>> e : plans.entrySet()) {
            result.put(e.getKey(), String.join(", ", e.getValue()));
        }
        return result;
    }

    public String getAdmissionDischargeStatusLabel() {
        String status = admissionDischargeStatus == null ? "" : admissionDischargeStatus.trim();
        if (status.isEmpty()) {
            return "All";
        }
        if (ADMISSION_DISCHARGE_STATUS_CANCELLED.equals(status)) {
            return "Cancelled";
        }
        try {
            return AdmissionStatus.valueOf(status).getLabel();
        } catch (IllegalArgumentException e) {
            return "All";
        }
    }

    public List<String[]> getAdmissionDischargeCriteria() {
        return admissionDischargeCriteriaSnapshot != null
                ? admissionDischargeCriteriaSnapshot
                : buildAdmissionDischargeCriteria();
    }

    private List<String[]> buildAdmissionDischargeCriteria() {
        SimpleDateFormat sdf = new SimpleDateFormat("dd/MM/yyyy HH:mm");
        List<String[]> criteria = new ArrayList<>();
        criteria.add(new String[]{"Admission Date", formatAdmissionDischargeRange(fromDate, toDate, sdf)});
        if (dischargeFromDate != null && dischargeToDate != null) {
            criteria.add(new String[]{"Discharge Date", formatAdmissionDischargeRange(dischargeFromDate, dischargeToDate, sdf)});
        }
        if (invoiceApprovedFromDate != null && invoiceApprovedToDate != null) {
            criteria.add(new String[]{"Invoice Approved Date", formatAdmissionDischargeRange(invoiceApprovedFromDate, invoiceApprovedToDate, sdf)});
        }
        criteria.add(new String[]{"Institution", institution != null ? institution.getName() : "All"});
        criteria.add(new String[]{"Site", site != null ? site.getName() : "All"});
        criteria.add(new String[]{"Department", department != null ? department.getName() : "All"});
        criteria.add(new String[]{"Discharge Type", dischargeCondition != null ? dischargeCondition.getName() : "All"});
        criteria.add(new String[]{"Consultant", consultant != null && consultant.getPerson() != null
            ? consultant.getPerson().getNameWithTitle() : "All"});
        criteria.add(new String[]{"Sponsor", sponsor != null ? sponsor.getName() : "All"});
        criteria.add(new String[]{"Admission Status", getAdmissionDischargeStatusLabel()});
        criteria.add(new String[]{"Admission Category", admissionType != null ? admissionType.getName() : "All"});
        criteria.add(new String[]{"Payment Mode", paymentMethod != null ? paymentMethod.getLabel() : "All"});
        return criteria;
    }

    private String formatAdmissionDischargeRange(Date from, Date to, SimpleDateFormat sdf) {
        return (from != null ? sdf.format(from) : "-") + "  to  " + (to != null ? sdf.format(to) : "-");
    }

    public List<AdmissionDischargeColumn> getAdmissionDischargePrintColumns() {
        List<AdmissionDischargeColumn> columns = new ArrayList<>();
        for (AdmissionDischargeColumn column : ADMISSION_DISCHARGE_COLUMNS) {
            if (column.isPrint()) {
                columns.add(column);
            }
        }
        return columns;
    }

    public String formatAdmissionDischargeCell(AdmissionDischargeDTO row, AdmissionDischargeColumn column) {
        if (row == null || column == null) {
            return "";
        }
        Object value = column.valueOf(row);
        if (value == null) {
            return "";
        }
        switch (column.getKind()) {
            case MONEY:
                return String.format("%,.2f", ((Number) value).doubleValue());
            case DECIMAL:
                return String.format("%.2f", ((Number) value).doubleValue());
            case DATE:
                return new SimpleDateFormat("dd/MM/yyyy HH:mm:ss").format((Date) value);
            default:
                return value.toString();
        }
    }

    public String navigateToAdmissionDischargeReportPrint() {
        if (admissionDischargesList == null) {
            JsfUtil.addErrorMessage("Please process the report first.");
            return null;
        }
        return "/reports/inpatientReports/admission_discharge_report_print?faces-redirect=true";
    }

    // TODO(body: retention_unresolved_type_name)
    public void downloadAdmissionDischargeExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAdmissionDischargeExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadAdmissionDischargePdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadAdmissionDischargePdf — see lower::lir's module docs");
    }

    private Map<Long, Double> batchFetchPaidAmounts(List<Long> encounterIds) {
        if (encounterIds == null || encounterIds.isEmpty()) {
            return Collections.emptyMap();
        }

        String sql = "SELECT b.patientEncounter.id, SUM(b.netTotal) "
                + "FROM Bill b "
                + "WHERE b.retired = false "
                + "  AND b.cancelled = false "
                + "  AND b.billType = :btp "
                + "  AND b.patientEncounter.id IN :ids "
                + "GROUP BY b.patientEncounter.id";

        Map<String, Object> params = new HashMap<>();
        params.put("btp", BillType.InwardPaymentBill);
        params.put("ids", encounterIds);

        List<Object[]> rows = getBillFacade().findObjectsArrayByJpql(sql, params, TemporalType.TIMESTAMP);

        Map<Long, Double> result = new HashMap<>(encounterIds.size());
        if (rows != null) {
            for (Object[] row : rows) {
                Long id = ((Number) row[0]).longValue();
                Double paid = row[1] != null ? ((Number) row[1]).doubleValue() : 0.0;
                result.put(id, Math.max(0.0, paid));
            }
        }
        return result;
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadIpUnsettledInvoicesPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadIpUnsettledInvoicesPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:addInfoCell)
    private PdfPTable buildIpUnsettledInfoTable(SimpleDateFormat sdf, SimpleDateFormat sdt) throws DocumentException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildIpUnsettledInfoTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addInfoCell(PdfPTable table, String label, String value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addInfoCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addIpUnsettledHeaderRow(PdfPTable table) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addIpUnsettledHeaderRow — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addIpUnsettledRow(PdfPTable table, IpUnsettledInvoiceDTO row, int idx, SimpleDateFormat sdt) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addIpUnsettledRow — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addIpUnsettledGrandTotalRow(PdfPTable table, double totalNet, double totalCollected, double totalDue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addIpUnsettledGrandTotalRow — see lower::lir's module docs");
    }

    private PdfPCell makeTotalCell(double value, com.lowagie.text.Font font, java.awt.Color bg) {
        PdfPCell cell = new PdfPCell(new Phrase(formatAmount(value), font));
        cell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        cell.setBackgroundColor(bg);
        cell.setPadding(4);
        return cell;
    }

    private PdfPCell makeTotalCell(String value, com.lowagie.text.Font font, java.awt.Color bg) {
        PdfPCell cell = new PdfPCell(new Phrase(value, font));
        cell.setBackgroundColor(bg);
        cell.setPadding(4);
        return cell;
    }

    private String formatAmount(Double v) {
        return CommonFunctions.formatMoneyAmount(v);
    }

    private String nullSafe(String value) {
        return CommonFunctions.nullSafeString(value);
    }

    // getIpUnsettledInvoicesExcel() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    public void processSpecialtyDoctorWiseIncomeReport() {
        spcDocIncomeBillList = new ArrayList<>();
        totalValuesSpcDocIncome = new InwardIncomeDoctorSpecialtyDTO();
        totalValuesSpcDocIncome.setDocFee(0.0);
        totalValuesSpcDocIncome.setHosFee(0.0);
        totalValuesSpcDocIncome.setTotalCharge(0.0);
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder();

        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.INWARD_SERVICE_BILL);
        btas.add(BillTypeAtomic.INWARD_PROFESSIONAL_FEE_BILL);
        btas.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.INWARD_SERVICE_BILL_REFUND);

        if (byDoctor) {
            jpql.append(" Select new com.divudi.core.data.dto.InwardIncomeDoctorSpecialtyDTO(")
                    .append(" bf.staff.id, ")
                    .append(" bf.staff.person.title,")
                    .append(" coalesce(bf.staff.person.name, 'N/A'), ")
                    .append(" coalesce(bf.staff.speciality.name, 'N/A'), ")
                    .append(" coalesce(bf.feeValue, 0.0), ")
                    .append(" coalesce(bf.billItem.hospitalFee, 0.0) ")
                    .append(") ");
        } else {
            jpql.append(" Select new com.divudi.core.data.dto.InwardIncomeDoctorSpecialtyDTO(")
                    .append(" bf.staff.speciality.id, ")
                    .append(" coalesce(bf.staff.speciality.name, 'N/A'), ")
                    .append(" coalesce(bf.feeValue, 0.0), ")
                    .append(" coalesce(bf.billItem.hospitalFee, 0.0) ")
                    .append(") ");
        }

        jpql.append(" from BillFee bf")
                .append(" Where (bf.collectedByDoctorAtBilling = false or bf.collectedByDoctorAtBilling is null) and bf.retired = false ")
                .append(" And bf.bill.retired=false ")
                .append(" And bf.billItem.retired=false ")
                .append(" And bf.bill.billTypeAtomic in :btas ")
                .append(" And (type(bf.staff) = :doctorClass OR type(bf.staff) = :consultantClass) ")
                .append(" AND bf.bill.createdAt BETWEEN :fromDate AND :toDate ");

        params.put("btas", btas);
        params.put("fromDate", fromYearStartDate);
        params.put("toDate", toYearEndDate);
        params.put("doctorClass", Doctor.class);
        params.put("consultantClass", Consultant.class);

        if (currentSpeciality != null) {
            jpql.append(" AND bf.staff.speciality = :spe ");
            params.put("spe", currentSpeciality);
        }

        if (currentDoctor != null) {
            jpql.append(" and bf.staff.id=:staffid ");
            params.put("staffid", currentDoctor.getId());
        }

        jpql.append(" ORDER BY bf.staff.speciality.name, bf.staff.person.name ");

        List<InwardIncomeDoctorSpecialtyDTO> rawList = (List<InwardIncomeDoctorSpecialtyDTO>) billFeeFacade.findLightsByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);

        if (byDoctor) {
            processDoctorWiseIncomeReport(rawList);
        } else {
            processSpecialtyWiseIncomeReport(rawList);
        }
    }

    public void calculateTotalValuesSpcDocIncome(Map<Long, InwardIncomeDoctorSpecialtyDTO> m) {
        if (spcDocIncomeBillList == null) {
            spcDocIncomeBillList = new ArrayList<>();
        }

        Double docChargeTotal = 0.0;
        Double hospitalChargeTotal = 0.0;
        Double totalCharge = 0.0;

        InwardIncomeDoctorSpecialtyDTO curr;

        for (Map.Entry<Long, InwardIncomeDoctorSpecialtyDTO> entry : m.entrySet()) {
            curr = entry.getValue();
            curr.setTotalCharge(curr.getDocFee() + curr.getHosFee());

            if (entry.getValue().getTotalCharge() == 0.0) {
                continue;
            }

            getSpcDocIncomeBillList().add(curr);
            docChargeTotal += curr.getDocFee();
            hospitalChargeTotal += curr.getHosFee();
            totalCharge += curr.getTotalCharge();
        }

        totalValuesSpcDocIncome = new InwardIncomeDoctorSpecialtyDTO();
        totalValuesSpcDocIncome.setDocFee(docChargeTotal);
        totalValuesSpcDocIncome.setHosFee(hospitalChargeTotal);
        totalValuesSpcDocIncome.setTotalCharge(totalCharge);
    }

    public void processSpecialtyWiseIncomeReport(List<InwardIncomeDoctorSpecialtyDTO> rawList) {
        if (rawList == null || rawList.isEmpty()) {
            return;
        }

        Map<Long, InwardIncomeDoctorSpecialtyDTO> specialtyMap = new LinkedHashMap<>();

        for (InwardIncomeDoctorSpecialtyDTO dto : rawList) {
            if (dto.getStaffId() == null) {
                continue;
            }

            Long sId = dto.getStaffId();
            InwardIncomeDoctorSpecialtyDTO currentSpc = specialtyMap.computeIfAbsent(sId, k -> {
                InwardIncomeDoctorSpecialtyDTO spc = new InwardIncomeDoctorSpecialtyDTO();
                spc.setStaffId(dto.getStaffId());
                spc.setSpecialtyName(dto.getSpecialtyName());

                return spc;
            });

            currentSpc.setDocFee(currentSpc.getDocFee() + dto.getDocFee());
            currentSpc.setHosFee(currentSpc.getHosFee() + dto.getHosFee());
        }

        calculateTotalValuesSpcDocIncome(specialtyMap);
    }

    public void processDoctorWiseIncomeReport(List<InwardIncomeDoctorSpecialtyDTO> rawList) {
        if (rawList == null || rawList.isEmpty()) {
            return;
        }

        Map<Long, InwardIncomeDoctorSpecialtyDTO> doctorMap = new LinkedHashMap<>();

        for (InwardIncomeDoctorSpecialtyDTO dto : rawList) {
            if (dto.getStaffId() == null) {
                continue;
            }

            Long sId = dto.getStaffId();
            InwardIncomeDoctorSpecialtyDTO currentDoc = doctorMap.computeIfAbsent(sId, k -> {
                InwardIncomeDoctorSpecialtyDTO doc = new InwardIncomeDoctorSpecialtyDTO();
                doc.setStaffId(dto.getStaffId());
                doc.setDoctorTitle(dto.getDoctorTitle());
                doc.setDoctorName(dto.getDoctorName());
                doc.setSpecialtyName(dto.getSpecialtyName());

                return doc;
            });

            currentDoc.setDocFee(currentDoc.getDocFee() + dto.getDocFee());
            currentDoc.setHosFee(currentDoc.getHosFee() + dto.getHosFee());
        }

        calculateTotalValuesSpcDocIncome(doctorMap);
    }

    public void processSpecialtyDoctorDemographicDataReport() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder();
        demographicDataList = null;

        if (byDoctor) {
            jpql.append(" Select new com.divudi.core.data.dto.InwardAdmissionDemographicDataDTO(")
                    .append(" rc.id, ")
                    .append(" rcp.title, ")
                    .append(" coalesce(rcp.name, 'N/A'), ")
                    .append(" coalesce(rcs.name, 'N/A'), ")
                    .append(" pp.dob, ")
                    .append(" pp.sex ")
                    .append(") ");
        } else {
            jpql.append(" Select new com.divudi.core.data.dto.InwardAdmissionDemographicDataDTO(")
                    .append(" rcs.id, ")
                    .append(" coalesce(rcs.name, 'N/A'), ")
                    .append(" pp.dob, ")
                    .append(" pp.sex ")
                    .append(") ");
        }

        jpql.append(" from Admission a ")
                .append(" left join a.referringConsultant rc ")
                .append(" left join rc.person rcp ")
                .append(" left join rc.speciality rcs ")
                .append(" left join a.patient p ")
                .append(" left join p.person pp")
                .append(" Where a.retired = false ")
                .append(" And type(a.referringConsultant) = :consultantClass ")
                //            .append(" And a.dateOfAdmission <= :toDate ")
                //            .append(" And (a.dateOfDischarge >= :fromDate OR a.dateOfDischarge IS NULL) ");
                // date range considered for discharge date
                .append(" AND a.dateOfDischarge BETWEEN :fromDate AND :toDate ");

        params.put("fromDate", fromDate);
        params.put("toDate", toDate);
        params.put("consultantClass", Consultant.class);

        if (currentSpeciality != null) {
            jpql.append(" And rcs = :spe ");
            params.put("spe", currentSpeciality);
        }
        if (currentDoctor != null) {
            jpql.append(" And rc.id = :conId");
            params.put("conId", currentDoctor.getId());
        }
        if (institution != null) {
            jpql.append(" And a.institution = :inst");
            params.put("inst", institution);
        }
        if (department != null) {
            jpql.append(" And a.department = :dept");
            params.put("dept", department);
        }
        if (site != null) {
            jpql.append(" And a.department.site = :site");
            params.put("site", site);
        }

        jpql.append(" ORDER BY rcs.name, rcp.name ");

        List<InwardAdmissionDemographicDataDTO> rawList = (List<InwardAdmissionDemographicDataDTO>) peFacade.findLightsByJpqlWithoutCache(jpql.toString(), params, TemporalType.TIMESTAMP);
        demographicDataUnknownGender = false;

        if (byDoctor) {
            processDemographicDataDoctorWiseReport(rawList);
            demographicGeneratedByDoctor = true;
        } else {
            processDemographicDataSpecialtyWiseReport(rawList);
            demographicGeneratedByDoctor = false;
        }
    }

    public void processDemographicDataSpecialtyWiseReport(List<InwardAdmissionDemographicDataDTO> rawList) {
        if (rawList == null || rawList.isEmpty()) {
            return;
        }

        Map<Long, InwardAdmissionDemographicDataDTO> specialtyList = new LinkedHashMap<>();

        for (InwardAdmissionDemographicDataDTO dto : rawList) {
            if (dto.getId() == null) {
                continue;
            }

            InwardAdmissionDemographicDataDTO currentSpc = specialtyList.computeIfAbsent(dto.getId(), k -> {
                InwardAdmissionDemographicDataDTO newDto = new InwardAdmissionDemographicDataDTO(dto.getSpecialityName(), null, null);
                return newDto;
            }
            );

            currentSpc.incrementGenderCount(dto.getPatientSex());
            currentSpc.incrementAgeGroupCount(dto.getPatientAge());
            currentSpc.incrementTotalCount();

            if (dto.getPatientSex() == Sex.Unknown) {
                demographicDataUnknownGender = true;
            }
        }

        demographicDataList = new ArrayList<>(specialtyList.values());
    }

    public void processDemographicDataDoctorWiseReport(List<InwardAdmissionDemographicDataDTO> rawList) {
        if (rawList == null || rawList.isEmpty()) {
            return;
        }

        Map<Long, InwardAdmissionDemographicDataDTO> doctorList = new LinkedHashMap<>();

        for (InwardAdmissionDemographicDataDTO dto : rawList) {
            if (dto.getId() == null) {
                continue;
            }

            InwardAdmissionDemographicDataDTO currentSpc = doctorList.computeIfAbsent(dto.getId(), k -> {
                InwardAdmissionDemographicDataDTO newDto = new InwardAdmissionDemographicDataDTO(dto.getSpecialityName(), dto.getDoctorTitle(), dto.getDoctorName());
                return newDto;
            }
            );

            currentSpc.incrementGenderCount(dto.getPatientSex());
            currentSpc.incrementAgeGroupCount(dto.getPatientAge());
            currentSpc.incrementTotalCount();

            if (dto.getPatientSex() == Sex.Unknown) {
                demographicDataUnknownGender = true;
            }
        }

        demographicDataList = new ArrayList<>(doctorList.values());
    }

    public void createChartModels() {
        createDoctorCharts();
        createSpecialtyCharts();
    }

    private void createDoctorCharts() {
        // Define color palette (RGB strings without alpha for now)
        String[] colors = {
            "75, 192, 192", "255, 99, 132", "54, 162, 235", "255, 206, 86",
            "153, 102, 255", "255, 159, 64", "199, 199, 199", "83, 102, 255",
            "255, 99, 255", "99, 255, 132"
        };
        int colorIndex = 0;

        // Line Chart
        LineChart lineChart = new LineChart();
        LineData lineData = new LineData();
        lineData.addLabels("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");
        for (SurgeryCountDoctorWiseDTO dto : billList) {
            if (dto.isSubtotal() || dto.isGrandTotal()) {
                continue;
            }
            String[] rgb = colors[colorIndex % colors.length].split(",");
            RGBAColor borderColor = new RGBAColor(Integer.parseInt(rgb[0].trim()), Integer.parseInt(rgb[1].trim()), Integer.parseInt(rgb[2].trim()), 1);
            LineDataset dataset = new LineDataset()
                    .setLabel(dto.getDoctorName())
                    .addData(dto.getJanuary()).addData(dto.getFebruary()).addData(dto.getMarch())
                    .addData(dto.getApril()).addData(dto.getMay()).addData(dto.getJune())
                    .addData(dto.getJuly()).addData(dto.getAugust()).addData(dto.getSeptember())
                    .addData(dto.getOctober()).addData(dto.getNovember()).addData(dto.getDecember())
                    .setBorderColor(borderColor)
                    .setFill(new Fill(false))
                    .setTension(0.4f);
            lineData.addDataset(dataset);
            colorIndex++;
        }
        lineChart.setData(lineData);
        LineOptions lineOptionsObj = new LineOptions();
        Plugins plugins = new Plugins();
        plugins.setTitle(new Title().setDisplay(true).setText("Doctor Wise Surgery Count - Year " + getSelectedYear()));
        plugins.setLegend(new Legend().setDisplay(true).setPosition(Legend.Position.RIGHT));
        lineOptionsObj.setPlugins(plugins);
        Scales scales = new Scales();
        scales.addScale("y", new LinearScaleOptions().setBeginAtZero(true).setTicks(new LinearTickOptions().setStepSize(1)));
        lineOptionsObj.setScales(scales);
        lineChart.setOptions(lineOptionsObj);
        lineChartModel = lineChart.toJson();

        // Bar Chart (similar logic)
        BarChart barChart = new BarChart();
        BarData barData = new BarData();
        barData.addLabels("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");
        colorIndex = 0;
        for (SurgeryCountDoctorWiseDTO dto : billList) {
            if (dto.isSubtotal() || dto.isGrandTotal()) {
                continue;
            }
            String[] rgb = colors[colorIndex % colors.length].split(",");
            RGBAColor bgColor = new RGBAColor(Integer.parseInt(rgb[0].trim()), Integer.parseInt(rgb[1].trim()), Integer.parseInt(rgb[2].trim()), 0.7);
            RGBAColor borderColor = new RGBAColor(Integer.parseInt(rgb[0].trim()), Integer.parseInt(rgb[1].trim()), Integer.parseInt(rgb[2].trim()), 1);
            BarDataset dataset = new BarDataset()
                    .setLabel(dto.getDoctorName())
                    .addData(dto.getJanuary()).addData(dto.getFebruary()).addData(dto.getMarch())
                    .addData(dto.getApril()).addData(dto.getMay()).addData(dto.getJune())
                    .addData(dto.getJuly()).addData(dto.getAugust()).addData(dto.getSeptember())
                    .addData(dto.getOctober()).addData(dto.getNovember()).addData(dto.getDecember())
                    .setBackgroundColor(bgColor)
                    .setBorderColor(borderColor)
                    .setBorderWidth(1);
            barData.addDataset(dataset);
            colorIndex++;
        }
        barChart.setData(barData);
        BarOptions barOptionsObj = new BarOptions();
        plugins = new Plugins();
        plugins.setTitle(new Title().setDisplay(true).setText("Doctor Wise Surgery Count - Year " + getSelectedYear()));
        plugins.setLegend(new Legend().setDisplay(true).setPosition(Legend.Position.TOP));
        barOptionsObj.setPlugins(plugins);
        scales = new Scales();
        scales.addScale("y", new LinearScaleOptions().setBeginAtZero(true).setTicks(new LinearTickOptions().setStepSize(1)));
        barOptionsObj.setScales(scales);
        barChart.setOptions(barOptionsObj);
        barChartModel = barChart.toJson();
    }

    private void createSpecialtyCharts() {
        // Similar to createDoctorCharts, but for specialties (use subtotals)
        String[] colors = {
            "220, 20, 60", "65, 105, 225", "255, 140, 0",
            "34, 139, 34", "138, 43, 226", "255, 215, 0"
        };
        int colorIndex = 0;

        // Line Chart
        LineChart lineChart = new LineChart();
        LineData lineData = new LineData();
        lineData.addLabels("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");
        for (SurgeryCountDoctorWiseDTO dto : billList) {
            if (!dto.isSubtotal()) {
                continue;
            }
            String[] rgb = colors[colorIndex % colors.length].split(",");
            RGBAColor borderColor = new RGBAColor(Integer.parseInt(rgb[0].trim()), Integer.parseInt(rgb[1].trim()), Integer.parseInt(rgb[2].trim()), 1);
            LineDataset dataset = new LineDataset()
                    .setLabel(dto.getSpecialityName())
                    .addData(dto.getJanuary()).addData(dto.getFebruary()).addData(dto.getMarch())
                    .addData(dto.getApril()).addData(dto.getMay()).addData(dto.getJune())
                    .addData(dto.getJuly()).addData(dto.getAugust()).addData(dto.getSeptember())
                    .addData(dto.getOctober()).addData(dto.getNovember()).addData(dto.getDecember())
                    .setBorderColor(borderColor)
                    .setBorderWidth(3)
                    .setFill(new Fill(false))
                    .setTension(0.4f);
            lineData.addDataset(dataset);
            colorIndex++;
        }
        lineChart.setData(lineData);
        LineOptions lineOptionsObj = new LineOptions();
        Plugins plugins = new Plugins();
        plugins.setTitle(new Title().setDisplay(true).setText("Specialty Wise Surgery Count - Year " + getSelectedYear()));
        plugins.setLegend(new Legend().setDisplay(true).setPosition(Legend.Position.RIGHT));
        lineOptionsObj.setPlugins(plugins);
        Scales scales = new Scales();
        scales.addScale("y", new LinearScaleOptions().setBeginAtZero(true).setTicks(new LinearTickOptions().setStepSize(5)));
        lineOptionsObj.setScales(scales);
        lineChart.setOptions(lineOptionsObj);
        specialtyLineChartModel = lineChart.toJson();

        // Bar Chart (similar)
        BarChart barChart = new BarChart();
        BarData barData = new BarData();
        barData.addLabels("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");
        colorIndex = 0;
        for (SurgeryCountDoctorWiseDTO dto : billList) {
            if (!dto.isSubtotal()) {
                continue;
            }
            String[] rgb = colors[colorIndex % colors.length].split(",");
            RGBAColor bgColor = new RGBAColor(Integer.parseInt(rgb[0].trim()), Integer.parseInt(rgb[1].trim()), Integer.parseInt(rgb[2].trim()), 0.7);
            RGBAColor borderColor = new RGBAColor(Integer.parseInt(rgb[0].trim()), Integer.parseInt(rgb[1].trim()), Integer.parseInt(rgb[2].trim()), 1);
            BarDataset dataset = new BarDataset()
                    .setLabel(dto.getSpecialityName())
                    .addData(dto.getJanuary()).addData(dto.getFebruary()).addData(dto.getMarch())
                    .addData(dto.getApril()).addData(dto.getMay()).addData(dto.getJune())
                    .addData(dto.getJuly()).addData(dto.getAugust()).addData(dto.getSeptember())
                    .addData(dto.getOctober()).addData(dto.getNovember()).addData(dto.getDecember())
                    .setBackgroundColor(bgColor)
                    .setBorderColor(borderColor)
                    .setBorderWidth(2);
            barData.addDataset(dataset);
            colorIndex++;
        }
        barChart.setData(barData);
        BarOptions barOptionsObj = new BarOptions();
        plugins = new Plugins();
        plugins.setTitle(new Title().setDisplay(true).setText("Specialty Wise Surgery Count - Year " + getSelectedYear()));
        plugins.setLegend(new Legend().setDisplay(true).setPosition(Legend.Position.TOP));
        barOptionsObj.setPlugins(plugins);
        scales = new Scales();
        scales.addScale("y", new LinearScaleOptions().setBeginAtZero(true).setTicks(new LinearTickOptions().setStepSize(5)));
        barOptionsObj.setScales(scales);
        barChart.setOptions(barOptionsObj);
        specialtyBarChartModel = barChart.toJson();
    }

    public int getSelectedYear() {
        Calendar cal = Calendar.getInstance();
        if (fromYearStartDate != null) {
            cal.setTime(fromYearStartDate);
        }
        return cal.get(Calendar.YEAR);
    }

    public String getDoctorLineData() {
        return doctorLineData;
    }

    public String getDoctorLineOptions() {
        return doctorLineOptions;
    }

    public String getDoctorBarData() {
        return doctorBarData;
    }

    public String getDoctorBarOptions() {
        return doctorBarOptions;
    }

    public String getSpecialtyLineData() {
        return specialtyLineData;
    }

    public String getSpecialtyLineOptions() {
        return specialtyLineOptions;
    }

    public String getSpecialtyBarData() {
        return specialtyBarData;
    }

    public String getSpecialtyBarOptions() {
        return specialtyBarOptions;
    }

    public void clearAdmissionCountConsultantWiseReport() {
        list = null;
        specialtyLineChartImage = null;
        specialtyBarChartImage = null;
        doctorLineChartImage = null;
        doctorBarChartImage = null;
        admissionReportProcessedAt = null;
        admissionReportProcessedBy = null;
        specialtyLineChartModel = null;
        specialtyBarChartModel = null;
        lineChartModel = null;
        barChartModel = null;
        fromYearStartDate = null;
        toYearEndDate = null;
        currentSpeciality = null;
    }

    public void processAdmissionCountConsultantWiseReport() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder();

        jpql.append(" Select new com.divudi.core.data.dto.InwardAdmissionDTO(")
                .append(" e.referringConsultant.id, ")
                .append(" e.referringConsultant.person.title, ")
                .append(" e.referringConsultant.person.name, ")
                .append(" e.referringConsultant.speciality.name, ")
                .append(" e.dateOfDischarge ")
                .append(") ")
                .append(" from PatientEncounter e ")
                .append(" Where e.retired = false ")
                .append(" And type(e.referringConsultant) = :consultantClass ")
                .append(" AND e.dateOfDischarge BETWEEN :fromDate AND :toDate ");

        params.put("fromDate", fromYearStartDate);
        params.put("toDate", toYearEndDate);
        params.put("consultantClass", Consultant.class);

        if (currentSpeciality != null) {
            jpql.append(" AND e.referringConsultant.speciality = :spe ");
            params.put("spe", currentSpeciality);
        }

        jpql.append(" ORDER BY e.referringConsultant.speciality.name, e.referringConsultant.person.name ");

        List<InwardAdmissionDTO> rawList = (List<InwardAdmissionDTO>) peFacade.findLightsByJpqlWithoutCache(jpql.toString(), params, TemporalType.TIMESTAMP);

        // Group by specialty and doctor, count surgeries month-wise
        Map<String, Map<Long, InwardAdmissionDTO>> specialtyDoctorMap = new LinkedHashMap<>();
        Calendar cal = Calendar.getInstance();

        for (InwardAdmissionDTO dto : rawList) {
            String speciality = dto.getSpecialityName();
            Long staffId = dto.getStaffId();

            // Get or create specialty map
            Map<Long, InwardAdmissionDTO> doctorMap = specialtyDoctorMap.get(speciality);
            if (doctorMap == null) {
                doctorMap = new LinkedHashMap<>();
                specialtyDoctorMap.put(speciality, doctorMap);
            }

            // Get or create doctor aggregation
            InwardAdmissionDTO aggregated = doctorMap.get(staffId);
            if (aggregated == null) {
                aggregated = new InwardAdmissionDTO(
                        dto.getStaffId(),
                        dto.getDoctorTitle(),
                        dto.getDoctorName(),
                        dto.getSpecialityName(),
                        null
                );
                doctorMap.put(staffId, aggregated);
            }

            // Increment month counter
            if (dto.getDateOfDischarge() != null) {
                cal.setTime(dto.getDateOfDischarge());
                int month = cal.get(Calendar.MONTH);
                aggregated.addMonthCount(month, 1);
            }
        }

        // Build final list with subtotals and grand total
        list = new ArrayList<>();
        InwardAdmissionDTO grandTotal = new InwardAdmissionDTO();

        for (Map.Entry<String, Map<Long, InwardAdmissionDTO>> specialtyEntry : specialtyDoctorMap.entrySet()) {
            String speciality = specialtyEntry.getKey();
            Map<Long, InwardAdmissionDTO> doctorMap = specialtyEntry.getValue();

            InwardAdmissionDTO subtotal = new InwardAdmissionDTO(speciality);

            // Add all doctors for this specialty
            for (InwardAdmissionDTO doctor : doctorMap.values()) {
                list.add(doctor);
                subtotal.addAllCounts(doctor);
                grandTotal.addAllCounts(doctor);
            }

            // Add subtotal row
            list.add(subtotal);
        }

        // Add grand total row
        list.add(grandTotal);

        createAdmissionCountCharts();
        admissionReportProcessedAt = new Date();
        if (sessionController != null && sessionController.getLoggedUser() != null) {
            com.divudi.core.entity.WebUser u = sessionController.getLoggedUser();
            String personName = (u.getWebUserPerson() != null && u.getWebUserPerson().getName() != null)
                    ? u.getWebUserPerson().getName() : null;
            admissionReportProcessedBy = (personName != null && !personName.isBlank()) ? personName : u.getName();
        }
    }

    public void createAdmissionCountCharts() {
        createConsultantWiseCharts();
        createSpecialtyWiseCharts();
    }

    private void createConsultantWiseCharts() {
        // Define color palette (RGB strings without alpha for now)
        String[] colors = {
            "75, 192, 192", "255, 99, 132", "54, 162, 235", "255, 206, 86",
            "153, 102, 255", "255, 159, 64", "199, 199, 199", "83, 102, 255",
            "255, 99, 255", "99, 255, 132"
        };
        int colorIndex = 0;

        // Line Chart
        LineChart lineChart = new LineChart();
        LineData lineData = new LineData();
        lineData.addLabels("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");
        for (InwardAdmissionDTO dto : list) {
            if (dto.isSubtotal() || dto.isGrandTotal()) {
                continue;
            }
            String[] rgb = colors[colorIndex % colors.length].split(",");
            RGBAColor borderColor = new RGBAColor(Integer.parseInt(rgb[0].trim()), Integer.parseInt(rgb[1].trim()), Integer.parseInt(rgb[2].trim()), 1);
            LineDataset dataset = new LineDataset()
                    .setLabel(dto.getDoctorName())
                    .addData(dto.getJanuary()).addData(dto.getFebruary()).addData(dto.getMarch())
                    .addData(dto.getApril()).addData(dto.getMay()).addData(dto.getJune())
                    .addData(dto.getJuly()).addData(dto.getAugust()).addData(dto.getSeptember())
                    .addData(dto.getOctober()).addData(dto.getNovember()).addData(dto.getDecember())
                    .setBorderColor(borderColor)
                    .setFill(new Fill(false))
                    .setTension(0.4f);
            lineData.addDataset(dataset);
            colorIndex++;
        }
        lineChart.setData(lineData);
        LineOptions lineOptionsObj = new LineOptions();
        Plugins plugins = new Plugins();
        plugins.setTitle(new Title().setDisplay(true).setText("Doctor Wise Count"));
        plugins.setLegend(new Legend().setDisplay(true).setPosition(Legend.Position.TOP));
        lineOptionsObj.setPlugins(plugins);
        Scales scales = new Scales();
        scales.addScale("y", new LinearScaleOptions().setBeginAtZero(true).setTicks(new LinearTickOptions().setStepSize(1)));
        lineOptionsObj.setScales(scales);
        lineChart.setOptions(lineOptionsObj);
        lineChartModel = lineChart.toJson();

        // Bar Chart (similar logic)
        BarChart barChart = new BarChart();
        BarData barData = new BarData();
        barData.addLabels("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");
        colorIndex = 0;
        for (InwardAdmissionDTO dto : list) {
            if (dto.isSubtotal() || dto.isGrandTotal()) {
                continue;
            }
            String[] rgb = colors[colorIndex % colors.length].split(",");
            RGBAColor bgColor = new RGBAColor(Integer.parseInt(rgb[0].trim()), Integer.parseInt(rgb[1].trim()), Integer.parseInt(rgb[2].trim()), 0.7);
            RGBAColor borderColor = new RGBAColor(Integer.parseInt(rgb[0].trim()), Integer.parseInt(rgb[1].trim()), Integer.parseInt(rgb[2].trim()), 1);
            BarDataset dataset = new BarDataset()
                    .setLabel(dto.getDoctorName())
                    .addData(dto.getJanuary()).addData(dto.getFebruary()).addData(dto.getMarch())
                    .addData(dto.getApril()).addData(dto.getMay()).addData(dto.getJune())
                    .addData(dto.getJuly()).addData(dto.getAugust()).addData(dto.getSeptember())
                    .addData(dto.getOctober()).addData(dto.getNovember()).addData(dto.getDecember())
                    .setBackgroundColor(bgColor)
                    .setBorderColor(borderColor)
                    .setBorderWidth(1);
            barData.addDataset(dataset);
            colorIndex++;
        }
        barChart.setData(barData);
        BarOptions barOptionsObj = new BarOptions();
        plugins = new Plugins();
        plugins.setTitle(new Title().setDisplay(true).setText("Doctor Wise Count"));
        plugins.setLegend(new Legend().setDisplay(true).setPosition(Legend.Position.TOP));
        barOptionsObj.setPlugins(plugins);
        scales = new Scales();
        scales.addScale("y", new LinearScaleOptions().setBeginAtZero(true).setTicks(new LinearTickOptions().setStepSize(1)));
        barOptionsObj.setScales(scales);
        barChart.setOptions(barOptionsObj);
        barChartModel = barChart.toJson();
    }

    private void createSpecialtyWiseCharts() {
        // Similar to createDoctorCharts, but for specialties (use subtotals)
        String[] colors = {
            "220, 20, 60", "65, 105, 225", "255, 140, 0",
            "34, 139, 34", "138, 43, 226", "255, 215, 0"
        };
        int colorIndex = 0;

        // Line Chart
        LineChart lineChart = new LineChart();
        LineData lineData = new LineData();
        lineData.addLabels("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");
        for (InwardAdmissionDTO dto : list) {
            if (!dto.isSubtotal()) {
                continue;
            }
            String[] rgb = colors[colorIndex % colors.length].split(",");
            RGBAColor borderColor = new RGBAColor(Integer.parseInt(rgb[0].trim()), Integer.parseInt(rgb[1].trim()), Integer.parseInt(rgb[2].trim()), 1);
            LineDataset dataset = new LineDataset()
                    .setLabel(dto.getSpecialityName())
                    .addData(dto.getJanuary()).addData(dto.getFebruary()).addData(dto.getMarch())
                    .addData(dto.getApril()).addData(dto.getMay()).addData(dto.getJune())
                    .addData(dto.getJuly()).addData(dto.getAugust()).addData(dto.getSeptember())
                    .addData(dto.getOctober()).addData(dto.getNovember()).addData(dto.getDecember())
                    .setBorderColor(borderColor)
                    .setBorderWidth(3)
                    .setFill(new Fill(false))
                    .setTension(0.4f);
            lineData.addDataset(dataset);
            colorIndex++;
        }
        lineChart.setData(lineData);
        LineOptions lineOptionsObj = new LineOptions();
        Plugins plugins = new Plugins();
        plugins.setTitle(new Title().setDisplay(true).setText("Specialty Wise Count"));
        plugins.setLegend(new Legend().setDisplay(true).setPosition(Legend.Position.TOP));
        lineOptionsObj.setPlugins(plugins);
        Scales scales = new Scales();
        scales.addScale("y", new LinearScaleOptions().setBeginAtZero(true).setTicks(new LinearTickOptions().setStepSize(5)));
        lineOptionsObj.setScales(scales);
        lineChart.setOptions(lineOptionsObj);
        specialtyLineChartModel = lineChart.toJson();

        // Bar Chart (similar)
        BarChart barChart = new BarChart();
        BarData barData = new BarData();
        barData.addLabels("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");
        colorIndex = 0;
        for (InwardAdmissionDTO dto : list) {
            if (!dto.isSubtotal()) {
                continue;
            }
            String[] rgb = colors[colorIndex % colors.length].split(",");
            RGBAColor bgColor = new RGBAColor(Integer.parseInt(rgb[0].trim()), Integer.parseInt(rgb[1].trim()), Integer.parseInt(rgb[2].trim()), 0.7);
            RGBAColor borderColor = new RGBAColor(Integer.parseInt(rgb[0].trim()), Integer.parseInt(rgb[1].trim()), Integer.parseInt(rgb[2].trim()), 1);
            BarDataset dataset = new BarDataset()
                    .setLabel(dto.getSpecialityName())
                    .addData(dto.getJanuary()).addData(dto.getFebruary()).addData(dto.getMarch())
                    .addData(dto.getApril()).addData(dto.getMay()).addData(dto.getJune())
                    .addData(dto.getJuly()).addData(dto.getAugust()).addData(dto.getSeptember())
                    .addData(dto.getOctober()).addData(dto.getNovember()).addData(dto.getDecember())
                    .setBackgroundColor(bgColor)
                    .setBorderColor(borderColor)
                    .setBorderWidth(2);
            barData.addDataset(dataset);
            colorIndex++;
        }
        barChart.setData(barData);
        BarOptions barOptionsObj = new BarOptions();
        plugins = new Plugins();
        plugins.setTitle(new Title().setDisplay(true).setText("Specialty Wise Count"));
        plugins.setLegend(new Legend().setDisplay(true).setPosition(Legend.Position.TOP));
        barOptionsObj.setPlugins(plugins);
        scales = new Scales();
        scales.addScale("y", new LinearScaleOptions().setBeginAtZero(true).setTicks(new LinearTickOptions().setStepSize(5)));
        barOptionsObj.setScales(scales);
        barChart.setOptions(barOptionsObj);
        specialtyBarChartModel = barChart.toJson();
    }

    public void processPaymentTypeWiseAdmissionCountReport() {
        Map<String, Object> params = new HashMap<>();
        StringBuilder jpql = new StringBuilder();

        jpql.append(" SELECT new com.divudi.core.data.dto.PaymentTypeAdmissionDTO(")
                .append(" e.dateOfAdmission, ")
                .append(" e.paymentMethod, ")
                .append(" e.claimable ")
                .append(") ")
                .append(" FROM PatientEncounter e ")
                .append(" WHERE e.retired = false ")
                .append(" AND e.paymentMethod IN :methods ")
                .append(" AND e.dateOfAdmission BETWEEN :fromDate AND :toDate ");

        params.put("methods", Arrays.asList(
                PaymentMethod.Cash,
                PaymentMethod.Credit
        ));

        params.put("fromDate", fromYearStartDate);
        params.put("toDate", toYearEndDate);

        List<PaymentTypeAdmissionDTO> rawList
                = (List<PaymentTypeAdmissionDTO>) peFacade.findLightsByJpqlWithoutCache(
                        jpql.toString(),
                        params,
                        TemporalType.TIMESTAMP
                );

        // Month-wise aggregation
        Map<Integer, PaymentTypeAdmissionDTO> monthMap = new LinkedHashMap<>();

        for (PaymentTypeAdmissionDTO dto : rawList) {

            int month = dto.getMonth();

            PaymentTypeAdmissionDTO aggregated = monthMap.get(month);
            if (aggregated == null) {
                aggregated = new PaymentTypeAdmissionDTO();
                aggregated.setMonth(month);
                monthMap.put(month, aggregated);
            }

            aggregated.add(dto);

        }

        // Final list + grand total
        paymentTypeAdmissionCountList = new ArrayList<>();
        PaymentTypeAdmissionDTO grandTotal = new PaymentTypeAdmissionDTO();

//        for (PaymentTypeAdmissionDTO row : monthMap.values()) {
//            System.out.println(
//                    "Month=" + row.getMonth()
//                    + " Cash=" + row.getCash()
//                    + " Claim=" + row.getCashToBeClaim()
//                    + " Credit=" + row.getCredit()
//            );
//            paymentTypeAdmissionCountList.add(row);
//            grandTotal.addAll(row);
//        }
        for (int month = 0; month < 12; month++) {
            PaymentTypeAdmissionDTO row = monthMap.get(month);
            if (row != null) {
                paymentTypeAdmissionCountList.add(row);
                grandTotal.addAll(row);
            }
        }

        grandTotal.setIsGrandTotal(true);
        paymentTypeAdmissionCountList.add(grandTotal);

        createPaymentTypeWiseAdmissionCountCharts();
    }

    public void createPaymentTypeWiseAdmissionCountCharts() {
        createPaymentTypeLineChart();
        createPaymentTypeBarChart();
    }

    private void createPaymentTypeLineChart() {
        long[] cash = new long[12];
        long[] cashTbc = new long[12];
        long[] credit = new long[12];

        for (PaymentTypeAdmissionDTO dto : paymentTypeAdmissionCountList) {

            if (dto.isIsGrandTotal()) {
                continue;
            }
            int m = dto.getMonth();
            cash[m] = dto.getCash();
            cashTbc[m] = dto.getCashToBeClaim();
            credit[m] = dto.getCredit();
        }

        LineChart chart = new LineChart();
        LineData data = new LineData();

        data.addLabels("Jan", "Feb", "Mar", "Apr", "May", "Jun",
                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");

        // Cash
        LineDataset cashDs = new LineDataset()
                .setLabel("Cash")
                .setBorderColor(new RGBAColor(54, 162, 235, 1))
                .setFill(new Fill(false))
                .setTension(0.4f);
        for (long v : cash) {
            cashDs.addData(v);
        }

        // Cash To Be Claim
        LineDataset tbcDs = new LineDataset()
                .setLabel("Cash (To Be Claim)")
                .setBorderColor(new RGBAColor(255, 159, 64, 1))
                .setFill(new Fill(false))
                .setTension(0.4f);
        for (long v : cashTbc) {
            tbcDs.addData(v);
        }

        // Credit
        LineDataset creditDs = new LineDataset()
                .setLabel("Credit")
                .setBorderColor(new RGBAColor(255, 99, 132, 1))
                .setFill(new Fill(false))
                .setTension(0.4f);
        for (long v : credit) {
            creditDs.addData(v);
        }

        data.addDataset(cashDs);
        data.addDataset(tbcDs);
        data.addDataset(creditDs);

        chart.setData(data);

        LineOptions options = new LineOptions();
        options.setPlugins(new Plugins()
                .setTitle(new Title().setDisplay(true)
                        .setText("Payment Type Wise Admission Count"))
                .setLegend(new Legend().setDisplay(true)));

        Scales scales = new Scales();
        scales.addScale("y", new LinearScaleOptions().setBeginAtZero(true).setTicks(new LinearTickOptions().setStepSize(5)));
        options.setScales(scales);
        chart.setOptions(options);

        paymentTypeLineChartModel = chart.toJson();
    }

    private void createPaymentTypeBarChart() {
        long[] cash = new long[12];
        long[] cashTbc = new long[12];
        long[] credit = new long[12];

        for (PaymentTypeAdmissionDTO dto : paymentTypeAdmissionCountList) {
            if (dto.isIsGrandTotal()) {
                continue;
            }
            int m = dto.getMonth();
            cash[m] = dto.getCash();
            cashTbc[m] = dto.getCashToBeClaim();
            credit[m] = dto.getCredit();
        }

        BarChart chart = new BarChart();
        BarData data = new BarData();

        data.addLabels("Jan", "Feb", "Mar", "Apr", "May", "Jun",
                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");

        BarDataset cashDs = new BarDataset().setLabel("Cash").setBackgroundColor(new RGBAColor(54, 162, 235, 0.7f))
                .setBorderColor(new RGBAColor(54, 162, 235, 1f))
                .setBorderWidth(1);
        for (long v : cash) {
            cashDs.addData(v);
        }

        BarDataset tbcDs = new BarDataset().setLabel("Cash (To Be Claim)").setBackgroundColor(new RGBAColor(255, 159, 64, 0.7f))
                .setBorderColor(new RGBAColor(255, 159, 64, 1f))
                .setBorderWidth(1);
        for (long v : cashTbc) {
            tbcDs.addData(v);
        }

        BarDataset creditDs = new BarDataset().setLabel("Credit").setBackgroundColor(new RGBAColor(255, 99, 132, 0.7f))
                .setBorderColor(new RGBAColor(255, 99, 132, 1f))
                .setBorderWidth(1);
        for (long v : credit) {
            creditDs.addData(v);
        }

        data.addDataset(cashDs);
        data.addDataset(tbcDs);
        data.addDataset(creditDs);

        chart.setData(data);

        BarOptions options = new BarOptions();
        options.setPlugins(new Plugins()
                .setTitle(new Title().setDisplay(true)
                        .setText("Payment Type Wise Admission Count"))
                .setLegend(new Legend().setDisplay(true)));

        Scales scales = new Scales();
        scales.addScale("y", new LinearScaleOptions().setBeginAtZero(true).setTicks(new LinearTickOptions().setStepSize(5)));
        options.setScales(scales);

        chart.setOptions(options);

        paymentTypeBarChartModel = chart.toJson();
    }

    // TODO(body: retention_calls_stubbed_member:calTtoal)
    public void fillAdmissions(Boolean discharged, Boolean finalized) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillAdmissions — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    private void calTtoal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calTtoal — see lower::lir's module docs");
    }

    private void calTtoal(List<PatientEncounter> patientEncounters) {
        if (patientEncounters == null) {
            return;
        }
        netTotal = 0;
        netPaid = 0;
        for (PatientEncounter p : patientEncounters) {
            if (p.getFinalBill() != null) {
                netTotal += p.getFinalBill().getNetTotal();
                netPaid += p.getPaidByCreditCompany() + p.getFinalBill().getPaidAmount();
            }
        }
    }

    public void fillAdmissionBookOnlyInwardDeleted() {
        Date startTime = new Date();
        Map m = new HashMap();
        String sql = ("select b from PatientEncounter b " + " where b.retired=true ") + " and b.dateOfAdmission between :fd and :td ";
        if (admissionType != null) {
            sql += " and b.admissionType =:ad";
            m.put("ad", admissionType);
        }
        m.put("fd", fromDate);
        m.put("td", toDate);
        patientEncounters = getPeFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void fillDischargeBook() {
        Map m = new HashMap();
        String dateField = "admissionDate".equals(dateBasis) ? "b.dateOfAdmission" : "b.createdAt";
        String sql = "select b from PatientEncounter b "
                + " where b.retired=false "
                + " and b.discharged=true "
                //                + " and b.paymentFinalized=true "
                + " and " + dateField + " between :fd and :td ";

        if (admissionType != null) {
            sql += " and b.admissionType =:ad ";
            m.put("ad", admissionType);
        }

        if (institution != null) {
            sql += " and b.creditCompany =:ins ";
            m.put("ins", institution);
        }

        if (site != null) {
            sql += " and b.department.site =:site ";
            m.put("site", site);
        }

        if (department != null) {
            sql += " and b.department =:dept ";
            m.put("dept", department);
        }

        if (paymentMethod != null) {
            sql += " and b.paymentMethod =:pm ";
            m.put("pm", paymentMethod);
        }

        if (reportKeyWord.getStaff() != null) {
            sql += " and b.referringDoctor =:refDoc ";
            m.put("refDoc", reportKeyWord.getStaff());
        }

        sql += " order by  b.dateOfDischarge";

        m.put("fd", fromDate);
        m.put("td", toDate);
        patientEncounters = getPeFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
        calTotalDischarged();
    }

    public void calTotalDischarged() {
        if (patientEncounters == null) {
            return;
        }
        setTotal(0);
        paid = 0;
        calTotal = 0;
        creditPaid = 0;
        creditUsed = 0;
        for (PatientEncounter p : patientEncounters) {
            inwardReportControllerBht.setPatientEncounter(p);
            inwardReportControllerBht.process();
            p.setTransTotal(inwardReportControllerBht.getNetTotal());

            if (p.getFinalBill() != null) {
                setTotal(getTotal() + p.getFinalBill().getNetTotal());
                paid += p.getFinalBill().getPaidAmount();
            }

            creditUsed += p.getCreditUsedAmount();
            creditPaid += p.getPaidByCreditCompany();
            calTotal += p.getTransTotal();
        }
        rebuildPaidCaches();
    }

    private void rebuildPaidCaches() {
        paidCachesBuiltFor = patientEncounters;
        loadCcPaidForRows();
        loadPatientPaidForRows();
    }

    private void ensurePaidCaches() {
        if (paidCachesBuiltFor != patientEncounters) {
            rebuildPaidCaches();
        }
    }

    private void loadPatientPaidForRows() {
        patientPaidByEncounterId.clear();
        patientPaidTotal = 0;
        dueTotal = 0;
        if (patientEncounters == null) {
            return;
        }
        List<Long> encounterIds = new ArrayList<>();
        for (PatientEncounter p : patientEncounters) {
            if (p != null && p.getId() != null && !encounterIds.contains(p.getId())) {
                encounterIds.add(p.getId());
            }
        }
        for (int from = 0; from < encounterIds.size(); from += 500) {
            String jpql = "SELECT b.patientEncounter.id, SUM(b.netTotal) FROM Bill b"
                    + " WHERE b.retired = false"
                    + " AND b.billType = :btp"
                    + " AND b.paymentMethod <> :pm"
                    + " AND b.patientEncounter.id IN :ids"
                    + " GROUP BY b.patientEncounter.id";
            Map<String, Object> params = new HashMap<>();
            params.put("btp", BillType.InwardPaymentBill);
            params.put("pm", PaymentMethod.Credit);
            params.put("ids", new ArrayList<>(encounterIds.subList(from, Math.min(from + 500, encounterIds.size()))));
            List<Object[]> rows = getBillFacade().findAggregates(jpql, params);
            if (rows == null) {
                continue;
            }
            for (Object[] row : rows) {
                double v = row[1] == null ? 0.0 : ((Number) row[1]).doubleValue();
                patientPaidByEncounterId.put((Long) row[0], Math.max(0.0, v));
            }
        }
        for (PatientEncounter p : patientEncounters) {
            if (p == null) {
                continue;
            }
            patientPaidTotal += getPatientPaidForRow(p);
            dueTotal += getDueForRow(p);
        }
    }

    public double getPatientPaidForRow(PatientEncounter p) {
        if (p == null || p.getId() == null) {
            return 0.0;
        }
        ensurePaidCaches();
        Double v = patientPaidByEncounterId.get(p.getId());
        return v == null ? 0.0 : v;
    }

    public double getDueForRow(PatientEncounter p) {
        if ((p == null) || (p.getFinalBill() == null)) {
            return 0.0;
        }
        return p.getFinalBill().getNetTotal() - (getPatientPaidForRow(p) + getCcPaidForRow(p));
    }

    public double getPatientPaidTotal() {
        ensurePaidCaches();
        return patientPaidTotal;
    }

    public double getDueTotal() {
        ensurePaidCaches();
        return dueTotal;
    }

    private void loadCcPaidForRows() {
        ccPaidByEncounterId.clear();
        ccPaidTotal = 0;
        if (patientEncounters == null) {
            return;
        }
        Map<Long, Double> paidByFinalBillId = new HashMap<>();
        List<Long> finalBillIds = new ArrayList<>();
        for (PatientEncounter p : patientEncounters) {
            if (p != null && p.getFinalBill() != null && p.getFinalBill().getId() != null
                    && !finalBillIds.contains(p.getFinalBill().getId())) {
                finalBillIds.add(p.getFinalBill().getId());
            }
        }
        for (int from = 0; from < finalBillIds.size(); from += 500) {
            String jpql = "SELECT c.referenceBill.id, SUM(c.settledAmountBySponsor) FROM Bill c"
                    + " WHERE c.billTypeAtomic = :bta"
                    + " AND c.referenceBill.id IN :fbIds"
                    + " AND c.cancelled = false"
                    + " AND c.retired = false"
                    + " GROUP BY c.referenceBill.id";
            Map<String, Object> params = new HashMap<>();
            params.put("bta", BillTypeAtomic.INWARD_FINAL_BILL_PAYMENT_BY_CREDIT_COMPANY);
            params.put("fbIds", new ArrayList<>(finalBillIds.subList(from, Math.min(from + 500, finalBillIds.size()))));
            List<Object[]> rows = getBillFacade().findAggregates(jpql, params);
            if (rows == null) {
                continue;
            }
            for (Object[] row : rows) {
                paidByFinalBillId.put((Long) row[0], row[1] == null ? 0.0 : ((Number) row[1]).doubleValue());
            }
        }
        for (PatientEncounter p : patientEncounters) {
            if (p == null || p.getId() == null) {
                continue;
            }
            double v = 0.0;
            if (p.getFinalBill() != null) {
                Double fromCommitments = paidByFinalBillId.get(p.getFinalBill().getId());
                v = fromCommitments != null ? fromCommitments : p.getFinalBill().getSettledAmountBySponsor();
            }
            ccPaidByEncounterId.put(p.getId(), v);
            ccPaidTotal += v;
        }
    }

    public double getCcPaidForRow(PatientEncounter p) {
        if (p == null || p.getId() == null) {
            return 0.0;
        }
        ensurePaidCaches();
        Double v = ccPaidByEncounterId.get(p.getId());
        return v == null ? 0.0 : v;
    }

    public double getCcPaidTotal() {
        ensurePaidCaches();
        return ccPaidTotal;
    }

    public void calTotalDischargedNoChanges() {
        if (patientEncounters == null) {
            return;
        }

        total = 0.0;
        totalVat = 0.0;
        totalVatCalculatedValue = 0.0;
        paid = 0;
        calTotal = 0;
        creditPaid = 0;
        creditUsed = 0;
        for (PatientEncounter p : patientEncounters) {
            p.setTransPaidByPatient(calPaidByPatient(p));
            p.setTransPaidByCompany(calPaidByCompany(p));
            if (p.getFinalBill() == null) {
                continue;
            }
            for (BillItem bi : p.getFinalBill().getBillItems()) {
                if (bi.getInwardChargeType() == InwardChargeType.VAT) {
                    p.getFinalBill().setVat(bi.getNetValue() + p.getFinalBill().getVat());
                }
                // Computed VAT line (#25766): its amount is on the item (Bill.vat stays 0), so it adds to the VAT without touching the header VAT twice.
                if (bi.getInwardChargeType() == InwardChargeType.ComputedVAT) {
                    p.getFinalBill().setVat(bi.getVat() + p.getFinalBill().getVat());
                }
                if (bi.getInwardChargeType() != InwardChargeType.VAT
                        && bi.getInwardChargeType() != InwardChargeType.ComputedVAT
                        && bi.getInwardChargeType() != InwardChargeType.Medicine) {
                    p.getFinalBill().setVatCalulatedAmount(bi.getNetValue() + p.getFinalBill().getVatCalulatedAmount());
                }
            }

            total += p.getFinalBill().getNetTotal();
            totalVat += p.getFinalBill().getVat();
            totalVatCalculatedValue += p.getFinalBill().getVatCalulatedAmount();
            paid += p.getTransPaidByPatient();
            creditPaid += p.getTransPaidByCompany();
        }
    }

    private double calPaidByPatient(PatientEncounter patientEncounter) {
        Map m = new HashMap();
        String sql = (("select sum(b.netTotal) from Bill b " + " where b.patientEncounter=:pe") + " and b.billType=:btp ") + " and b.createdAt <= :td ";
        m.put("btp", BillType.InwardPaymentBill);
        m.put("td", toDate);
        m.put("pe", patientEncounter);
        return getPeFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    private double calPaidByCompany(PatientEncounter patientEncounter) {
        Map m = new HashMap();
        String sql = ((("select sum(b.netValue) " + "  from BillItem b ") + " where b.patientEncounter=:pe") + " and b.bill.billType=:btp ") + " and b.bill.createdAt <= :td ";
        m.put("btp", BillType.CashRecieveBill);
        m.put("td", toDate);
        m.put("pe", patientEncounter);
        return getPeFacade().findDoubleByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void fillDischargeBookPaymentNotFinalized() {
        Map m = new HashMap();
        String sql = "select b from PatientEncounter b "
                + " where b.retired=false "
                + " and b.discharged=true "
                + " and b.paymentFinalized=false "
                + " and b.dateOfDischarge between :fd and :td ";

        if (admissionType != null) {
            sql += " and b.admissionType =:ad ";
            m.put("ad", admissionType);
        }

        if (institution != null) {
            sql += " and b.creditCompany =:ins ";
            m.put("ins", institution);
        }

        if (paymentMethod != null) {
            sql += " and b.paymentMethod =:pm ";
            m.put("pm", paymentMethod);
        }

        if (reportKeyWord.getStaff() != null) {
            sql += " and b.referringDoctor =:refDoc ";
            m.put("refDoc", reportKeyWord.getStaff());
        }

        sql += " order by  b.dateOfDischarge";

        m.put("fd", fromDate);
        m.put("td", toDate);
        patientEncounters = getPeFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        calTotalDischarged();
    }

    public void fillDischargeBookPaymentFinalized() {
        Map m = new HashMap();
        String sql = "select b from PatientEncounter b "
                + " where b.retired=false "
                + " and b.discharged=true "
                + " and b.paymentFinalized=true "
                + " and b.dateOfDischarge between :fd and :td ";

        if (admissionType != null) {
            sql += " and b.admissionType =:ad ";
            m.put("ad", admissionType);
        }

        if (institution != null) {
            sql += " and b.creditCompany =:ins ";
            m.put("ins", institution);
        }

        if (paymentMethod != null) {
            sql += " and b.paymentMethod =:pm ";
            m.put("pm", paymentMethod);
        }

        if (reportKeyWord.getStaff() != null) {
            sql += " and b.referringDoctor =:refDoc ";
            m.put("refDoc", reportKeyWord.getStaff());
        }

        sql += " order by  b.dateOfDischarge";

        m.put("fd", fromDate);
        m.put("td", toDate);
        patientEncounters = getPeFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        calTotalDischarged();
    }

    public void fillDischargeBookPaymentFinalizedNoChanges() {
        Date startTime = new Date();

        String dateField = "admissionDate".equals(dateBasis) ? "b.dateOfAdmission" : "b.dateOfDischarge";
        Map m = new HashMap();
        String sql = "select b from PatientEncounter b "
                + " where b.retired=false "
                + " and b.discharged=true "
                //                + " and b.paymentFinalized=true "
                + " and " + dateField + " between :fd and :td ";

        if (admissionType != null) {
            sql += " and b.admissionType =:ad ";
            m.put("ad", admissionType);
        }

        if (institution != null) {
            sql += " and b.creditCompany =:ins ";
            m.put("ins", institution);
        }

        if (paymentMethod != null) {
            sql += " and b.paymentMethod =:pm ";
            m.put("pm", paymentMethod);
        }

        sql += " order by  b.dateOfDischarge";

        m.put("fd", fromDate);
        m.put("td", toDate);
        patientEncounters = getPeFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        calTotalDischargedNoChanges();
    }

    public void fillDischargeBookPaymentFinalizedNoChangesOnlyDue() {
        Date startTime = new Date();

        String dateField = "admissionDate".equals(dateBasis) ? "b.dateOfAdmission" : "b.dateOfDischarge";
        Map m = new HashMap();
        String sql = "select b from PatientEncounter b "
                + " where b.retired=false "
                + " and b.discharged=true "
                + " and b.paymentFinalized=true "
                + " and " + dateField + " between :fd and :td ";

        if (admissionType != null) {
            sql += " and b.admissionType =:ad ";
            m.put("ad", admissionType);
        }

        if (institution != null) {
            sql += " and b.creditCompany =:ins ";
            m.put("ins", institution);
        }

        if (paymentMethod != null) {
            sql += " and b.paymentMethod =:pm ";
            m.put("pm", paymentMethod);
        }

        sql += " order by  b.dateOfDischarge";

        m.put("fd", fromDate);
        m.put("td", toDate);
        patientEncounters = getPeFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);

        calTotalDischargedNoChanges();

        List<PatientEncounter> list = patientEncounters;
        patientEncounters = null;
        patientEncounters = new ArrayList<>();
        setTotal(0);
        paid = 0;
        calTotal = 0;
        creditPaid = 0;
        creditUsed = 0;
        for (PatientEncounter p : list) {
            if (p.getFinalBill() == null) {
                continue;
            }
            p.setTransPaidByPatient(calPaidByPatient(p));
            p.setTransPaidByCompany(calPaidByCompany(p));

            double paidValue = p.getTransPaidByPatient() + p.getTransPaidByCompany();
            double dueValue = p.getFinalBill().getNetTotal() - paidValue;

            if (Math.round(dueValue) != 0) {
                setTotal(getTotal() + p.getFinalBill().getNetTotal());
                paid += p.getTransPaidByPatient();
                creditPaid += p.getTransPaidByCompany();

                patientEncounters.add(p);
            }

        }
    }

    public void makeListNull() {
        billItems = null;
    }

    public void updateOutSideBill(BillItem bi) {
        if (bi.getBill().isPaid()) {
            if (bi.getDescreption() == null || bi.getDescreption().equals("")) {
                JsfUtil.addErrorMessage("Please Enter Memo");
                return;
            }
            if (bi.getBill().getEditedAt() == null && bi.getBill().getEditor() == null) {
                bi.getBill().setEditor(getSessionController().getLoggedUser());
                bi.getBill().setEditedAt(new Date());
                getBillFacade().edit(bi.getBill());
                getBillItemFacade().edit(bi);
                JsfUtil.addSuccessMessage("This Bill Mark as Paid");
            } else {
                JsfUtil.addErrorMessage("Alreddy Mark as Paid");
            }
        } else {
            bi.getBill().setEditor(null);
            bi.getBill().setEditedAt(null);
            getBillFacade().edit(bi.getBill());
            bi.setDescreption("");
            getBillItemFacade().edit(bi);
            JsfUtil.addSuccessMessage("This Bill Mark as Un Paid");
        }
    }

    public void createOutSideBills() {
        Date startTime = new Date();

        makeListNull();
        String sql;
        Map temMap = new HashMap();
        sql = "select b from BillItem b"
                + " where b.bill.billType = :billType "
                + " and b.retired=false "
                + " and b.bill.retired=false ";

        if (reportKeyWord.getString().equals("0")) {
            sql += " and b.bill.patientEncounter.dateOfDischarge between :fromDate and :toDate ";
            temMap.put("toDate", toDate);
            temMap.put("fromDate", fromDate);
        }

        if (reportKeyWord.getString().equals("1")) {
            sql += " and b.bill.createdAt between :fromDate and :toDate ";
            temMap.put("toDate", toDate);
            temMap.put("fromDate", fromDate);
        }

        if (reportKeyWord.getString1().equals("0")) {
            sql += " and b.bill.paid!=true ";
        }

        if (reportKeyWord.getString1().equals("1")) {
            sql += " and b.bill.paid=true ";
        }

        if (institution != null) {
            sql += " and b.bill.fromInstitution=:ins ";
            temMap.put("ins", institution);
        }

        temMap.put("billType", BillType.InwardOutSideBill);

        billItems = getBillItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);

        if (billItems == null) {
            billItems = new ArrayList<>();
        }

        total = 0.0;
        for (BillItem b : billItems) {
            total += b.getBill().getNetTotal();
        }
    }

    public void createPatientInvestigationsTableAll() {
        Date startTime = new Date();

        String sql = "select pi from PatientInvestigation pi join pi.investigation  "
                + " i join pi.billItem.bill b join b.patient.person p where "
                + " b.createdAt between :fromDate and :toDate  "
                + "and pi.encounter is not null ";

        Map temMap = new HashMap();

        if (patientEncounter != null) {
            sql += "and pi.encounter=:en";
            temMap.put("en", patientEncounter);
        }

        if (getPatientCode() != null && !getPatientCode().trim().equals("")) {
            sql += " and  (((pi.billItem.bill.patientEncounter.patient.code) =:number ) or ((pi.billItem.bill..patientEncounter.patient.phn) =:number )) ";
            temMap.put("number", getPatientCode().trim().toUpperCase());
        }
//
        sql += " order by pi.id desc  ";
//

        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());

        //System.err.println("Sql " + sql);
        patientInvestigations = getPatientInvestigationFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public Admission getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(Admission patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public PatientInvestigationFacade getPatientInvestigationFacade() {
        return patientInvestigationFacade;
    }

    public void setPatientInvestigationFacade(PatientInvestigationFacade patientInvestigationFacade) {
        this.patientInvestigationFacade = patientInvestigationFacade;
    }

    public List<PatientInvestigation> getPatientInvestigations() {
        return patientInvestigations;
    }

    public void setPatientInvestigations(List<PatientInvestigation> patientInvestigations) {
        this.patientInvestigations = patientInvestigations;
    }

    public BhtSummeryController getBhtSummeryController() {
        return bhtSummeryController;
    }

    public void setBhtSummeryController(BhtSummeryController bhtSummeryController) {
        this.bhtSummeryController = bhtSummeryController;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public double getPaid() {
        return paid;
    }

    public void setPaid(double paid) {
        this.paid = paid;
    }

    public List<IncomeByCategoryRecord> getIncomeByCategoryRecords() {
        return incomeByCategoryRecords;
    }

    public void setIncomeByCategoryRecords(List<IncomeByCategoryRecord> incomeByCategoryRecords) {
        this.incomeByCategoryRecords = incomeByCategoryRecords;
    }

    public void listBhtViceIncome() {
        Date startTime = new Date();

        String sql;
        individualBhtIncomeByCategoryRecord = new ArrayList<>();
        grossTotals = 0.0;
        netTotals = 0.0;
        discounts = 0.0;
        Map m = new HashMap();
        sql = "select pe, category,"
                + " bf.billItem.item.inwardChargeType, "
                + " sum(bf.feeGrossValue), sum(bf.feeDiscount),"
                + " sum(bf.feeValue) "
                + "from BillFee bf "
                + "join bf.billItem.item.category as category "
                + "join bf.bill.patientEncounter as pe "
                + "where (bf.collectedByDoctorAtBilling = false or bf.collectedByDoctorAtBilling is null) and "
                + "pe is not null and "
                + "bf.bill.billType=:billType and "
                + "pe.dateOfDischarge between :fd and :td ";
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("billType", BillType.InwardBill);

        sql = sql + " group by pe.id, category.name, bf.billItem.item.inwardChargeType ";
        sql = sql + " order by pe.id, bf.billItem.item.inwardChargeType, category.name";

//        Item item;
//        item.getInwardChargeType()
        List<Object[]> results = getPeFacade().findAggregates(sql, m, TemporalType.DATE);

//        PatientEncounter pe = new PatientEncounter();
//        pe.getAdmissionType();
        if (results == null) {
            return;
        }

        for (Object[] objs : results) {
            IndividualBhtIncomeByCategoryRecord ibr = new IndividualBhtIncomeByCategoryRecord();
            PatientEncounter pe = (PatientEncounter) objs[0];
            Category cat = (Category) objs[1];
            InwardChargeType ict = (InwardChargeType) objs[2];
            ibr.setBht(pe);
            ibr.setFinalBill(pe.getFinalBill());
            ibr.setCategory(cat);
            ibr.setInwardChargeType(ict);
            ibr.setGrossValue((Double) objs[3]);
            ibr.setDiscount((Double) objs[4]);
            ibr.setNetValue((Double) objs[5]);

            grossTotals = grossTotals + ibr.getGrossValue();
            discounts = discounts + ibr.getDiscount();
            netTotals = netTotals + ibr.getNetValue();

            individualBhtIncomeByCategoryRecord.add(ibr);
        }
    }

    public void listDischargedBhtIncomeByCategories() {
        String sql;
        incomeByCategoryRecords = new ArrayList<>();
        grossTotals = 0.0;
        netTotals = 0.0;
        discounts = 0.0;
        Map m = new HashMap();
        sql = "select bf.billItem.item.category, "
                + " sum(bf.feeDiscount),"
                + " sum(bf.feeMargin),"
                + " sum(bf.feeGrossValue),"
                + " sum(bf.feeValue)"
                + " from BillFee bf where (bf.collectedByDoctorAtBilling = false or bf.collectedByDoctorAtBilling is null) and"
                + " bf.bill.patientEncounter is not null"
                + " and bf.bill.patientEncounter.discharged=true ";

        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("billType", BillType.InwardBill);
        sql = sql + " and bf.bill.billType=:billType and"
                + " bf.bill.patientEncounter.dateOfDischarge between :fd and :td ";

        if (admissionType != null) {
            sql = sql + " and bf.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);

        }

        if (paymentMethod != null) {
            sql = sql + " and bf.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }

        if (institution != null) {
            sql = sql + " and bf.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }

        sql = sql + " group by bf.billItem.item.category order by bf.billItem.item.category.name";
        List<Object[]> results = getPeFacade().findAggregates(sql, m, TemporalType.DATE);

//        PatientEncounter pe = new PatientEncounter();
//        pe.getAdmissionType();
        if (results == null) {
            return;
        }

        for (Object[] objs : results) {

            IncomeByCategoryRecord ibr = new IncomeByCategoryRecord();
            ibr.setCategory((Category) objs[0]);
            ibr.setDiscount((double) objs[1]);
            ibr.setMatrix((double) objs[2]);
            ibr.setGrossAmount((double) objs[3]);
            ibr.setNetAmount((double) objs[4]);

            grossTotals = grossTotals + ibr.getGrossAmount();
            discounts = discounts + ibr.getDiscount();
            netTotals = netTotals + ibr.getNetAmount();

            incomeByCategoryRecords.add(ibr);

        }
    }

    public void fillProfessionalPaymentDone() {
        Date startTime = new Date();
        billedBill = createBilledBillProfessionalPaymentTableInwardAll(new BilledBill());
        cancelledBill = createCancelBillRefundBillProfessionalPaymentTableInwardAll(new CancelledBill());
        refundBill = createCancelBillRefundBillProfessionalPaymentTableInwardAll(new RefundBill());
        totalBilledBill = calTotalCreateBilledBillProfessionalPaymentTableInwardAll(new BilledBill());
        totalCancelledBill = calTotalCreateCancelBillRefundBillProfessionalPaymentTableInwardAll(new CancelledBill());
        totalRefundBill = calTotalCreateCancelBillRefundBillProfessionalPaymentTableInwardAll(new RefundBill());
    }

    public void fillProfessionalPaymentDoneOPD() {
        Date startTime = new Date();

        BillType[] bts = {BillType.OpdBill};
        List<BillType> billTypes = Arrays.asList(bts);
        billedBill = createProfessionalPaymentTable(new BilledBill(), BillType.PaymentBill, billTypes);
        cancelledBill = createProfessionalPaymentTable(new CancelledBill(), BillType.PaymentBill, null);
        refundBill = createProfessionalPaymentTable(new RefundBill(), BillType.PaymentBill, null);

        totalBilledBill = createProfessionalPaymentTableTotals(new BilledBill(), BillType.PaymentBill, billTypes);
        totalCancelledBill = createProfessionalPaymentTableTotals(new CancelledBill(), BillType.PaymentBill, null);
        totalRefundBill = createProfessionalPaymentTableTotals(new RefundBill(), BillType.PaymentBill, null);
    }

    List<BillItem> createBilledBillProfessionalPaymentTableInwardAll(Bill bill) {
        billItems = null;
        HashMap temMap = new HashMap();
        temMap.put("bclass", bill.getClass());
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("bType", BillType.PaymentBill);
        temMap.put("refType", BillType.InwardBill);
        temMap.put("refType2", BillType.InwardProfessional);
        String sql = ((((("Select b FROM BillItem b " + " where b.retired=false ") + " and b.bill.billType=:bType ") + " and type(b.bill)=:bclass") + " and (b.referenceBill.billType=:refType ") + " or b.referenceBill.billType=:refType2) ") + " and b.createdAt between :fromDate and :toDate ";
        if (admissionType != null) {
            sql = (sql + " and (b.referenceBill.billType=:refType ") + " or b.referenceBill.billType=:refType2) ";
            temMap.put("at", admissionType);
        }
        if (admissionType != null) {
            sql = sql + " and b.bill.patientEncounter.admissionType=:at ";
            temMap.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and b.bill.patientEncounter.paymentMethod=:bt ";
            temMap.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and b.bill.patientEncounter.creditCompany=:cc ";
            temMap.put("cc", institution);
        }
        return getBillItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    List<BillItem> createCancelBillRefundBillProfessionalPaymentTableInwardAll(Bill bill) {
        billItems = null;
        HashMap temMap = new HashMap();
        temMap.put("bclass", bill.getClass());
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("bType", BillType.PaymentBill);
        String sql = (((("Select b FROM BillItem b " + " where b.retired=false ") + " and b.bill.billType=:bType ") + " and b.paidForBillFee.bill.patientEncounter is not null") + " and type(b.bill)=:bclass") + " and b.createdAt between :fromDate and :toDate ";
        if (admissionType != null) {
            sql = sql + " and b.bill.patientEncounter.admissionType=:at ";
            temMap.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and b.bill.patientEncounter.paymentMethod=:bt ";
            temMap.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and b.bill.patientEncounter.creditCompany=:cc ";
            temMap.put("cc", institution);
        }
        return getBillItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    List<BillItem> createProfessionalPaymentTable(Bill bill, BillType bt, List<BillType> billTypes) {
        billItems = null;
        HashMap temMap = new HashMap();
        temMap.put("bclass", bill.getClass());
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("bt", bt);
        String sql = ((((" Select b FROM BillItem b " + " where b.retired=false ") + " and b.bill.billType=:bt ") + " and type(b.bill)=:bclass ") + " and b.paidForBillFee.bill.patientEncounter is null ") + " and b.createdAt between :fromDate and :toDate ";
        if (paymentMethod != null) {
            sql = sql + " and b.paidForBillFee.bill.paymentMethod=:pm ";
            temMap.put("pm", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and b.paidForBillFee.bill.creditCompany=:cc ";
            temMap.put("cc", institution);
        }
        if (billTypes != null) {
            sql += " and b.referenceBill.billType in :bts ";
            temMap.put("bts", billTypes);
        }
        return getBillItemFacade().findByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public double createProfessionalPaymentTableTotals(Bill bill, BillType bt, List<BillType> billTypes) {
        billItems = null;
        HashMap temMap = new HashMap();
        temMap.put("bclass", bill.getClass());
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("bt", bt);
        String sql = ((((" Select sum(b.netValue) FROM BillItem b  " + " where b.retired=false ") + " and b.bill.billType=:bt ") + " and type(b.bill)=:bclass") + " and b.paidForBillFee.bill.patientEncounter is null ") + " and b.createdAt between :fromDate and :toDate ";
        if (paymentMethod != null) {
            sql = sql + " and b.paidForBillFee.bill.paymentMethod=:pm ";
            temMap.put("pm", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and b.paidForBillFee.bill.creditCompany=:cc ";
            temMap.put("cc", institution);
        }
        if (billTypes != null) {
            sql += " and b.referenceBill.billType in :bts ";
            temMap.put("bts", billTypes);
        }
        return getBillItemFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public double calTotalCreateBilledBillProfessionalPaymentTableInwardAll(Bill bill) {
        billItems = null;
        HashMap temMap = new HashMap();
        temMap.put("bclass", bill.getClass());
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("bType", BillType.PaymentBill);
        temMap.put("refType", BillType.InwardBill);
        temMap.put("refType2", BillType.InwardProfessional);
        String sql = ((((("Select sum(b.netValue) FROM BillItem b " + " where b.retired=false ") + " and b.bill.billType=:bType ") + " and type(b.bill)=:bclass") + " and (b.referenceBill.billType=:refType ") + " or b.referenceBill.billType=:refType2) ") + " and b.createdAt between :fromDate and :toDate ";
        if (admissionType != null) {
            sql = sql + " and b.bill.patientEncounter.admissionType=:at ";
            temMap.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and b.bill.patientEncounter.paymentMethod=:bt ";
            temMap.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and b.bill.patientEncounter.creditCompany=:cc ";
            temMap.put("cc", institution);
        }
        return getBillItemFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public double calTotalCreateCancelBillRefundBillProfessionalPaymentTableInwardAll(Bill bill) {
        billItems = null;
        HashMap temMap = new HashMap();
        temMap.put("bclass", bill.getClass());
        temMap.put("toDate", getToDate());
        temMap.put("fromDate", getFromDate());
        temMap.put("bType", BillType.PaymentBill);
        String sql = (((("Select sum(b.netValue) FROM BillItem b " + " where b.retired=false ") + " and b.bill.billType=:bType ") + " and b.paidForBillFee.bill.patientEncounter is not null") + " and type(b.bill)=:bclass") + " and b.createdAt between :fromDate and :toDate ";
        if (admissionType != null) {
            sql = sql + " and b.bill.patientEncounter.admissionType=:at ";
            temMap.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and b.bill.patientEncounter.paymentMethod=:bt ";
            temMap.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and b.bill.patientEncounter.creditCompany=:cc ";
            temMap.put("cc", institution);
        }
        return getBillItemFacade().findDoubleByJpql(sql, temMap, TemporalType.TIMESTAMP);
    }

    public void listnerDeveloperCheckBox() {
        if (developers) {
            dischargeDate = false;
            bhtNo = false;
            paymentMethord = false;
            creditCompany = false;
            person = false;
            guardian = false;
            room = false;
            refDoctor = false;
            AddmitDetails = false;
            billedBy = false;
            finalBillTotal = false;
            paidByPatient = false;
            creditPaidAmount = false;
            dueAmount = false;
            calculatedAmount = false;
            differentAmount = false;
        } else {
            dischargeDate = true;
            bhtNo = true;
            paymentMethord = true;
            creditCompany = true;
            person = true;
            guardian = true;
            room = true;
            refDoctor = true;
            AddmitDetails = true;
            billedBy = true;
            finalBillTotal = true;
            paidByPatient = true;
            creditPaidAmount = true;
            dueAmount = true;
            calculatedAmount = true;
            differentAmount = true;
        }
    }

    // getAdmissionCountPdf() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private String buildAdmissionCountHtml() {
        SimpleDateFormat sdf = new SimpleDateFormat("dd/MMM/yyyy");
        SimpleDateFormat sdtf = new SimpleDateFormat("dd/MMM/yyyy HH:mm:ss");
        String fromDate = fromYearStartDate != null ? sdf.format(fromYearStartDate) : "";
        String toDate = toYearEndDate != null ? sdf.format(toYearEndDate) : "";
        String institutionName = (sessionController != null && sessionController.getInstitution() != null)
                ? sessionController.getInstitution().getName() : "";
        String processedBy = admissionReportProcessedBy != null ? admissionReportProcessedBy : "";
        String processedAt = admissionReportProcessedAt != null ? sdtf.format(admissionReportProcessedAt) : "";
        String printedBy = "";
        if (sessionController != null && sessionController.getLoggedUser() != null) {
            com.divudi.core.entity.WebUser u = sessionController.getLoggedUser();
            String personName = (u.getWebUserPerson() != null && u.getWebUserPerson().getName() != null
                    && !u.getWebUserPerson().getName().isBlank())
                    ? u.getWebUserPerson().getName() : null;
            printedBy = personName != null ? personName : u.getName();
        }
        String printedAt = sdtf.format(new Date());

        StringBuilder sb = new StringBuilder();
        sb.append("<!DOCTYPE html><html><head><meta charset='UTF-8'/>")
                .append("<style>")
                .append("body{font-family:Arial,sans-serif;font-size:10px;margin:8mm;}")
                .append("h1{text-align:center;font-size:15px;margin:0 0 2px 0;}")
                .append("h2{text-align:center;font-size:12px;margin:0 0 4px 0;}")
                .append(".dates{text-align:center;font-size:10px;margin-bottom:6px;}")
                .append("table{border-collapse:collapse;width:100%;font-size:9px;}")
                .append("th,td{border:1px solid #000;padding:2px 3px;}")
                .append("th{background-color:#c8c8c8;font-weight:bold;text-align:center;}")
                .append(".name{text-align:left;}")
                .append(".num{text-align:center;}")
                .append(".subtotal td{font-weight:bold;background-color:#ebebef;}")
                .append(".grandtotal td{font-weight:bold;background-color:#d0d0d0;font-size:10px;}")
                .append(".total{background-color:#a0a0a0;font-weight:bold;text-align:center;}")
                .append(".meta{font-size:9px;margin-bottom:6px;border-collapse:collapse;width:100%;}")
                .append(".meta td{border:none;padding:1px 4px;vertical-align:top;}")
                .append("</style></head><body>");

        sb.append("<h1>").append(escapeHtml(institutionName)).append("</h1>");
        sb.append("<h2>Doctor Wise Admission Count Report</h2>");
        sb.append("<div class='dates'>From: <b>").append(fromDate)
                .append("</b>&nbsp;&nbsp;&nbsp;To: <b>").append(toDate).append("</b></div>");

        sb.append("<table><thead><tr>")
                .append("<th class='name'>Doctor Name</th>")
                .append("<th class='name'>Speciality</th>");
        for (String m : new String[]{"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"}) {
            sb.append("<th>").append(m).append("</th>");
        }
        sb.append("<th>Total</th></tr></thead><tbody>");

        if (list != null) {
            for (InwardAdmissionDTO dto : list) {
                boolean sub = dto.isSubtotal();
                boolean grand = dto.isGrandTotal();
                sb.append("<tr class='").append(grand ? "grandtotal" : sub ? "subtotal" : "").append("'>");
                if (!sub && !grand) {
                    sb.append("<td class='name'>").append(escapeHtml(dto.getNameWithTitle())).append("</td>");
                    sb.append("<td class='name'>").append(escapeHtml(dto.getSpecialityName())).append("</td>");
                } else {
                    sb.append("<td colspan='2' class='name'>").append(escapeHtml(dto.getNameWithTitle())).append("</td>");
                }
                int[] months = {dto.getJanuary(), dto.getFebruary(), dto.getMarch(), dto.getApril(),
                    dto.getMay(), dto.getJune(), dto.getJuly(), dto.getAugust(),
                    dto.getSeptember(), dto.getOctober(), dto.getNovember(), dto.getDecember()};
                for (int v : months) {
                    sb.append("<td class='num'>").append(v > 0 ? v : "").append("</td>");
                }
                sb.append("<td class='total'>").append(dto.getTotalAdmissions()).append("</td>");
                sb.append("</tr>");
            }
        }
        sb.append("</tbody></table>");

        sb.append("<table class='meta'>")
                .append("<tr>")
                .append("<td>")
                .append("<b>Processed By:</b> ").append(escapeHtml(processedBy)).append("<br/>")
                .append("<b>Processed At:</b> ").append(escapeHtml(processedAt))
                .append("</td>")
                .append("<td style='text-align:right;'>")
                .append("<b>Printed By:</b> ").append(escapeHtml(printedBy)).append("<br/>")
                .append("<b>Printed At:</b> ").append(escapeHtml(printedAt))
                .append("</td>")
                .append("</tr>")
                .append("</table>");

        // Append charts if captured from the browser
        String[] chartTitles = {
            "Specialty Wise Admission Trend",
            "Specialty Wise Admission Count",
            "Doctor Wise Admission Trend",
            "Doctor Wise Admission Count"
        };
        String[] chartImages = {specialtyLineChartImage, specialtyBarChartImage, doctorLineChartImage, doctorBarChartImage};
        boolean hasCharts = false;
        for (String img : chartImages) {
            if (img != null && img.startsWith("data:image/png;base64,")) {
                hasCharts = true;
                break;
            }
        }
        if (hasCharts) {
            sb.append("<div style='page-break-before:always; margin-top:10px;'>")
                    .append("<h2>Admission Count Visual Reports</h2>")
                    .append("<table style='border:none; width:100%;'>");
            int col = 0;
            for (int i = 0; i < chartImages.length; i++) {
                if (col % 2 == 0) {
                    if (col > 0) {
                        sb.append("</tr>");
                    }
                    sb.append("<tr>");
                }
                sb.append("<td style='border:none; width:50%; padding:5px; text-align:center; vertical-align:top;'>");
                String img = chartImages[i];
                if (img != null && img.startsWith("data:image/png;base64,")) {
                    sb.append("<div style='font-weight:bold; margin-bottom:4px;'>").append(chartTitles[i]).append("</div>");
                    sb.append("<img src='").append(img).append("' style='width:100%;'/>");
                }
                sb.append("</td>");
                col++;
            }
            sb.append("</tr></table></div>");
        }

        sb.append("</body></html>");
        return sb.toString();
    }

    private String escapeHtml(String s) {
        if (s == null) {
            return "";
        }
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;");
    }

    // getAdmissionCountExcelWithCharts() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private String sanitizeChartImage(String image) {
        if (image == null || image.isBlank()) {
            return null;
        }
        if (!image.startsWith("data:image/png;base64,")) {
            return null;
        }
        if (image.length() > MAX_CHART_IMAGE_DATA_URL_LENGTH) {
            JsfUtil.addErrorMessage("Chart image is too large to export.");
            return null;
        }
        return image;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Institution getSite() {
        return site;
    }

    public void setSite(Institution site) {
        this.site = site;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department deptartment) {
        this.department = deptartment;
    }

    public void clearDepartment() {
        this.department = null;
    }

    public String getDateBasis() {
        return dateBasis;
    }

    public void setDateBasis(String dateBasis) {
        this.dateBasis = dateBasis;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    @Deprecated
    public List<AdmissionType> getAdmissionty() {
        admissionty = getAdmissionTypeFacade().findAll("name", true);
        return admissionty;
    }

    public void setAdmissionty(List<AdmissionType> admissionty) {
        this.admissionty = admissionty;
    }

    public AdmissionTypeFacade getAdmissionTypeFacade() {
        return admissionTypeFacade;
    }

    public void setAdmissionTypeFacade(AdmissionTypeFacade admissionTypeFacade) {
        this.admissionTypeFacade = admissionTypeFacade;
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

    public List<BillItem> getBilledBill() {
        return billedBill;
    }

    public void setBilledBill(List<BillItem> billedBill) {
        this.billedBill = billedBill;
    }

    public List<BillItem> getCancelledBill() {
        return cancelledBill;
    }

    public void setCancelledBill(List<BillItem> cancelledBill) {
        this.cancelledBill = cancelledBill;
    }

    public List<BillItem> getRefundBill() {
        return refundBill;
    }

    public void setRefundBill(List<BillItem> refundBill) {
        this.refundBill = refundBill;
    }

    public double getTotalBilledBill() {
        return totalBilledBill;
    }

    public void setTotalBilledBill(double totalBilledBill) {
        this.totalBilledBill = totalBilledBill;
    }

    public double getTotalCancelledBill() {
        return totalCancelledBill;
    }

    public void setTotalCancelledBill(double totalCancelledBill) {
        this.totalCancelledBill = totalCancelledBill;
    }

    public double getTotalRefundBill() {
        return totalRefundBill;
    }

    public void setTotalRefundBill(double totalRefundBill) {
        this.totalRefundBill = totalRefundBill;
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

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public PatientEncounterFacade getPeFacade() {
        return peFacade;
    }

    public void setPeFacade(PatientEncounterFacade peFacade) {
        this.peFacade = peFacade;
    }

    public double getGrossTotals() {
        return grossTotals;
    }

    public void setGrossTotals(double grossTotals) {
        this.grossTotals = grossTotals;
    }

    public double getDiscounts() {
        return discounts;
    }

    public void setDiscounts(double discounts) {
        this.discounts = discounts;
    }

    public double getNetTotals() {
        return netTotals;
    }

    public void setNetTotals(double netTotals) {
        this.netTotals = netTotals;
    }

    public List<IndividualBhtIncomeByCategoryRecord> getIndividualBhtIncomeByCategoryRecord() {
        return individualBhtIncomeByCategoryRecord;
    }

    public void setIndividualBhtIncomeByCategoryRecord(List<IndividualBhtIncomeByCategoryRecord> individualBhtIncomeByCategoryRecord) {
        this.individualBhtIncomeByCategoryRecord = individualBhtIncomeByCategoryRecord;
    }

    public boolean isWithFooter() {
        return withFooter;
    }

    public void setWithFooter(boolean withFooter) {
        this.withFooter = withFooter;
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

    public List<AdmissionType> getAdmissionTypes() {
        if (admissionTypes == null) {
            fillAdmissionTypes();
        }
        return admissionTypes;
    }

    public void setAdmissionTypes(List<AdmissionType> admissionTypes) {
        this.admissionTypes = admissionTypes;
    }

    private void fillAdmissionTypes() {
        String jpql = ("select ad from AdmissionType ad " + "where ad.retired=false ") + "order by ad.name";
        admissionTypes = admissionTypeFacade.findByJpql(jpql);
    }

    public String getPatientCode() {
        return patientCode;
    }

    public void setPatientCode(String patientCode) {
        this.patientCode = patientCode;
    }

    public Date getFromYearStartDate() {
        if (fromYearStartDate == null) {
            Calendar cal = Calendar.getInstance();
            cal.set(Calendar.MONTH, Calendar.JANUARY);
            cal.set(Calendar.DAY_OF_MONTH, 1);
            cal.set(Calendar.HOUR_OF_DAY, 0);
            cal.set(Calendar.MINUTE, 0);
            cal.set(Calendar.SECOND, 0);
            cal.set(Calendar.MILLISECOND, 0);
            fromYearStartDate = cal.getTime();
        }
        return fromYearStartDate;
    }

    public void setFromYearStartDate(Date fromYearStartDate) {
        this.fromYearStartDate = fromYearStartDate;
    }

    public Date getToYearEndDate() {
        if (toYearEndDate == null) {
            Calendar cal = Calendar.getInstance();
            cal.set(Calendar.MONTH, Calendar.DECEMBER);
            cal.set(Calendar.DAY_OF_MONTH, 31);
            cal.set(Calendar.HOUR_OF_DAY, 23);
            cal.set(Calendar.MINUTE, 59);
            cal.set(Calendar.SECOND, 59);
            cal.set(Calendar.MILLISECOND, 999);
            toYearEndDate = cal.getTime();
        }
        return toYearEndDate;
    }

    public void setToYearEndDate(Date toYearEndDate) {
        this.toYearEndDate = toYearEndDate;
    }

    public List<SurgeryCountDoctorWiseDTO> getBillList() {
        return billList;
    }

    public void setBillList(List<SurgeryCountDoctorWiseDTO> billList) {
        this.billList = billList;
    }

    public Speciality getCurrentSpeciality() {
        return currentSpeciality;
    }

    public void setCurrentSpeciality(Speciality currentSpeciality) {
        this.currentSpeciality = currentSpeciality;
    }

    public String getLineChartModel() {
        return lineChartModel;
    }

    public void setLineChartModel(String lineChartModel) {
        this.lineChartModel = lineChartModel;
    }

    public String getBarChartModel() {
        return barChartModel;
    }

    public void setBarChartModel(String barChartModel) {
        this.barChartModel = barChartModel;
    }

    public String getSpecialtyLineChartModel() {
        return specialtyLineChartModel;
    }

    public void setSpecialtyLineChartModel(String specialtyLineChartModel) {
        this.specialtyLineChartModel = specialtyLineChartModel;
    }

    public String getSpecialtyBarChartModel() {
        return specialtyBarChartModel;
    }

    public void setSpecialtyBarChartModel(String specialtyBarChartModel) {
        this.specialtyBarChartModel = specialtyBarChartModel;
    }

    public List<PaymentTypeAdmissionDTO> getPaymentTypeAdmissionCountList() {
        return paymentTypeAdmissionCountList;
    }

    public void setPaymentTypeAdmissionCountList(List<PaymentTypeAdmissionDTO> paymentTypeAdmissionCountList) {
        this.paymentTypeAdmissionCountList = paymentTypeAdmissionCountList;
    }

    public String getPaymentTypeLineChartModel() {
        return paymentTypeLineChartModel;
    }

    public String getPaymentTypeBarChartModel() {
        return paymentTypeBarChartModel;
    }

    public List<InwardAdmissionDTO> getList() {
        return list;
    }

    public void setList(List<InwardAdmissionDTO> list) {
        this.list = list;
    }

    public List<InwardIncomeDoctorSpecialtyDTO> getSpcDocIncomeBillList() {
        return spcDocIncomeBillList;
    }

    public void setSpcDocIncomeBillList(List<InwardIncomeDoctorSpecialtyDTO> spcDocIncomeBillList) {
        this.spcDocIncomeBillList = spcDocIncomeBillList;
    }

    public InwardIncomeDoctorSpecialtyDTO getTotalValuesSpcDocIncome() {
        return totalValuesSpcDocIncome;
    }

    public void setTotalValuesSpcDocIncome(InwardIncomeDoctorSpecialtyDTO totalValuesSpcDocIncome) {
        this.totalValuesSpcDocIncome = totalValuesSpcDocIncome;
    }

    public Doctor getCurrentDoctor() {
        return currentDoctor;
    }

    public void setCurrentDoctor(Doctor currentDoctor) {
        this.currentDoctor = currentDoctor;
    }

    public boolean getByDoctor() {
        return byDoctor;
    }

    public void setByDoctor(boolean dw) {
        this.byDoctor = dw;
    }

    public boolean isDemographicGeneratedByDoctor() {
        return demographicGeneratedByDoctor;
    }

    public void setDemographicGeneratedByDoctor(boolean dw) {
        this.demographicGeneratedByDoctor = dw;
    }

    public void setDemographicDataList(List<InwardAdmissionDemographicDataDTO> list) {
        this.demographicDataList = list;
    }

    public List<InwardAdmissionDemographicDataDTO> getDemographicDataList() {
        return demographicDataList;
    }

    public boolean getDemographicDataUnknownGender() {
        return demographicDataUnknownGender;
    }

    public void setDemographicDataUnknownGender(boolean demographicDataUnknownGender) {
        this.demographicDataUnknownGender = demographicDataUnknownGender;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public List<MonthlySurgeryCountDTO> getMonthlySurgeryCountList() {
        return monthlySurgeryCountList;
    }

    public void setMonthlySurgeryCountList(List<MonthlySurgeryCountDTO> monthlySurgeryCountList) {
        this.monthlySurgeryCountList = monthlySurgeryCountList;
    }

    public List<String> getSurgeryHeaders() {
        return surgeryHeaders;
    }

    public void setSurgeryHeaders(List<String> surgeryHeaders) {
        this.surgeryHeaders = surgeryHeaders;
    }

    public SurgeryType getSurgeryType() {
        return surgeryType;
    }

    public void setSurgeryType(SurgeryType surgeryType) {
        this.surgeryType = surgeryType;
    }

    public Date getDischargeFromDate() {
        return dischargeFromDate;
    }

    public void setDischargeFromDate(Date dischargeFromDate) {
        this.dischargeFromDate = dischargeFromDate;
    }

    public Date getDischargeToDate() {
        return dischargeToDate;
    }

    public void setDischargeToDate(Date dischargeToDate) {
        this.dischargeToDate = dischargeToDate;
    }

    public Date getInvoiceApprovedFromDate() {
        return invoiceApprovedFromDate;
    }

    public void setInvoiceApprovedFromDate(Date invoiceApprovedFromDate) {
        this.invoiceApprovedFromDate = invoiceApprovedFromDate;
    }

    public Date getInvoiceApprovedToDate() {
        return invoiceApprovedToDate;
    }

    public void setInvoiceApprovedToDate(Date invoiceApprovedToDate) {
        this.invoiceApprovedToDate = invoiceApprovedToDate;
    }

    public Department getServiceCenter() {
        return serviceCenter;
    }

    public void setServiceCenter(Department serviceCenter) {
        this.serviceCenter = serviceCenter;
    }

    public Institution getSponsor() {
        return sponsor;
    }

    public void setSponsor(Institution sponsor) {
        this.sponsor = sponsor;
    }

    public String getDischargeType() {
        return dischargeType;
    }

    public void setDischargeType(String dischargeType) {
        this.dischargeType = dischargeType;
    }

    public String getPatientCategory() {
        return patientCategory;
    }

    public void setPatientCategory(String patientCategory) {
        this.patientCategory = patientCategory;
    }

    public AdmissionStatus getAdmissionStatus() {
        return admissionStatus;
    }

    public void setAdmissionStatus(AdmissionStatus admissionStatus) {
        this.admissionStatus = admissionStatus;
    }

    public RoomCategory getRoomCategory() {
        return roomCategory;
    }

    public void setRoomCategory(RoomCategory roomCategory) {
        this.roomCategory = roomCategory;
    }

    public ClinicalEntity getDischargeCondition() {
        return dischargeCondition;
    }

    public void setDischargeCondition(ClinicalEntity dischargeCondition) {
        this.dischargeCondition = dischargeCondition;
    }

    public String getAdmissionDischargeStatus() {
        return admissionDischargeStatus;
    }

    public void setAdmissionDischargeStatus(String admissionDischargeStatus) {
        this.admissionDischargeStatus = admissionDischargeStatus;
    }

    public Staff getConsultant() {
        return consultant;
    }

    public void setConsultant(Staff consultant) {
        this.consultant = consultant;
    }

    public List<IpUnsettledInvoiceDTO> getUnsettledInvoicesList() {
        return unsettledInvoicesList;
    }

    public void setUnsettledInvoicesList(List<IpUnsettledInvoiceDTO> unsettledInvoicesList) {
        this.unsettledInvoicesList = unsettledInvoicesList;
    }

    public List<SurgeryCountSurgeryWiseDTO> getSurgeryCountSurgeryWiseList() {
        return surgeryCountSurgeryWiseList;
    }

    public void setSurgeryCountSurgeryWiseList(List<SurgeryCountSurgeryWiseDTO> surgeryCountSurgeryWiseList) {
        this.surgeryCountSurgeryWiseList = surgeryCountSurgeryWiseList;
    }

    public Item getSurgeryItem() {
        return surgeryItem;
    }

    public void setSurgeryItem(Item surgeryItem) {
        this.surgeryItem = surgeryItem;
    }

    public String getSurgeryWiseLineChartModel() {
        return surgeryWiseLineChartModel;
    }

    public void setSurgeryWiseLineChartModel(String surgeryWiseLineChartModel) {
        this.surgeryWiseLineChartModel = surgeryWiseLineChartModel;
    }

    public String getSurgeryWiseBarChartModel() {
        return surgeryWiseBarChartModel;
    }

    public void setSurgeryWiseBarChartModel(String surgeryWiseBarChartModel) {
        this.surgeryWiseBarChartModel = surgeryWiseBarChartModel;
    }

    public String getSpecialtyLineChartImage() {
        return specialtyLineChartImage;
    }

    public void setSpecialtyLineChartImage(String specialtyLineChartImage) {
        this.specialtyLineChartImage = sanitizeChartImage(specialtyLineChartImage);
    }

    public String getSpecialtyBarChartImage() {
        return specialtyBarChartImage;
    }

    public void setSpecialtyBarChartImage(String specialtyBarChartImage) {
        this.specialtyBarChartImage = sanitizeChartImage(specialtyBarChartImage);
    }

    public String getDoctorLineChartImage() {
        return doctorLineChartImage;
    }

    public void setDoctorLineChartImage(String doctorLineChartImage) {
        this.doctorLineChartImage = sanitizeChartImage(doctorLineChartImage);
    }

    public String getDoctorBarChartImage() {
        return doctorBarChartImage;
    }

    public void setDoctorBarChartImage(String doctorBarChartImage) {
        this.doctorBarChartImage = sanitizeChartImage(doctorBarChartImage);
    }

    public Date getAdmissionReportProcessedAt() {
        return admissionReportProcessedAt;
    }

    public void setAdmissionReportProcessedAt(Date admissionReportProcessedAt) {
        this.admissionReportProcessedAt = admissionReportProcessedAt;
    }

    public String getAdmissionReportProcessedBy() {
        return admissionReportProcessedBy;
    }

    public void setAdmissionReportProcessedBy(String admissionReportProcessedBy) {
        this.admissionReportProcessedBy = admissionReportProcessedBy;
    }

    public String getVisitType() {
        return visitType;
    }

    public void setVisitType(String visitType) {
        this.visitType = visitType;
    }

    public String getPaymentType() {
        return paymentType;
    }

    public void setPaymentType(String paymentType) {
        this.paymentType = paymentType;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public boolean isWithProfessionalFee() {
        return withProfessionalFee;
    }

    public void setWithProfessionalFee(boolean withProfessionalFee) {
        this.withProfessionalFee = withProfessionalFee;
    }

    public double getIpIncomeTotalSponsorPay() {
        return ipIncomeTotalSponsorPay;
    }

    public void setIpIncomeTotalSponsorPay(double ipIncomeTotalSponsorPay) {
        this.ipIncomeTotalSponsorPay = ipIncomeTotalSponsorPay;
    }

    public double getIpIncomeTotalPatientPay() {
        return ipIncomeTotalPatientPay;
    }

    public void setIpIncomeTotalPatientPay(double ipIncomeTotalPatientPay) {
        this.ipIncomeTotalPatientPay = ipIncomeTotalPatientPay;
    }

    public ReportTemplateRowBundle getBundle() {
        return bundle;
    }

    public void setBundle(ReportTemplateRowBundle bundle) {
        this.bundle = bundle;
    }

    public List<RoomCategory> getRoomCategories() {
        return roomCategories;
    }

    public void setRoomCategories(List<RoomCategory> roomCategories) {
        this.roomCategories = roomCategories;
    }

    public double getIpIncomeNoPaymentMethodTotal() {
        return ipIncomeNoPaymentMethodTotal;
    }

    public void setIpIncomeNoPaymentMethodTotal(double ipIncomeNoPaymentMethodTotal) {
        this.ipIncomeNoPaymentMethodTotal = ipIncomeNoPaymentMethodTotal;
    }

    public double getIpIncomeCashTotal() {
        return ipIncomeCashTotal;
    }

    public void setIpIncomeCashTotal(double ipIncomeCashTotal) {
        this.ipIncomeCashTotal = ipIncomeCashTotal;
    }

    public double getIpIncomeCreditTotal() {
        return ipIncomeCreditTotal;
    }

    public void setIpIncomeCreditTotal(double ipIncomeCreditTotal) {
        this.ipIncomeCreditTotal = ipIncomeCreditTotal;
    }

    public List<Map<String, Object>> getIpIncomeBillDiscounts() {
        return ipIncomeBillDiscounts;
    }

    public void setIpIncomeBillDiscounts(List<Map<String, Object>> ipIncomeBillDiscounts) {
        this.ipIncomeBillDiscounts = ipIncomeBillDiscounts;
    }

    public double getIpIncomeTotalBillDiscount() {
        return ipIncomeTotalBillDiscount;
    }

    public void setIpIncomeTotalBillDiscount(double ipIncomeTotalBillDiscount) {
        this.ipIncomeTotalBillDiscount = ipIncomeTotalBillDiscount;
    }

    public List<AdmissionDischargeDTO> getAdmissionDischargesList() {
        return admissionDischargesList;
    }

    public void setAdmissionDischargesList(List<AdmissionDischargeDTO> admissionDischargesList) {
        this.admissionDischargesList = admissionDischargesList;
    }

    public List<RoomCategory> getAllRoomCategories() {
        return allRoomCategories;
    }

    public void setAllRoomCategories(List<RoomCategory> allRoomCategories) {
        this.allRoomCategories = allRoomCategories;
    }

    public List<RoomCategory> getSelectedRoomCategories() {
        return selectedRoomCategories;
    }

    public void setSelectedRoomCategories(List<RoomCategory> selectedRoomCategories) {
        this.selectedRoomCategories = selectedRoomCategories;
    }

    public double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(double netTotal) {
        this.netTotal = netTotal;
    }

    public double getNetPaid() {
        return netPaid;
    }

    public void setNetPaid(double netPaid) {
        this.netPaid = netPaid;
    }

    public double getCalTotal() {
        return calTotal;
    }

    public void setCalTotal(double calTotal) {
        this.calTotal = calTotal;
    }

    public double getCreditPaid() {
        return creditPaid;
    }

    public void setCreditPaid(double creditPaid) {
        this.creditPaid = creditPaid;
    }

    public double getCreditUsed() {
        return creditUsed;
    }

    public void setCreditUsed(double creditUsed) {
        this.creditUsed = creditUsed;
    }

    public InwardReportControllerBht getInwardReportControllerBht() {
        return inwardReportControllerBht;
    }

    public void setInwardReportControllerBht(InwardReportControllerBht inwardReportControllerBht) {
        this.inwardReportControllerBht = inwardReportControllerBht;
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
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

    public boolean isDischargeDate() {
        return dischargeDate;
    }

    public void setDischargeDate(boolean dischargeDate) {
        this.dischargeDate = dischargeDate;
    }

    public boolean isBhtNo() {
        return bhtNo;
    }

    public void setBhtNo(boolean bhtNo) {
        this.bhtNo = bhtNo;
    }

    public boolean isPaymentMethord() {
        return paymentMethord;
    }

    public void setPaymentMethord(boolean paymentMethord) {
        this.paymentMethord = paymentMethord;
    }

    public boolean isCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(boolean creditCompany) {
        this.creditCompany = creditCompany;
    }

    public boolean isPerson() {
        return person;
    }

    public void setPerson(boolean person) {
        this.person = person;
    }

    public boolean isRoom() {
        return room;
    }

    public void setRoom(boolean room) {
        this.room = room;
    }

    public boolean isRefDoctor() {
        return refDoctor;
    }

    public void setRefDoctor(boolean refDoctor) {
        this.refDoctor = refDoctor;
    }

    public boolean isAddmitDetails() {
        return AddmitDetails;
    }

    public void setAddmitDetails(boolean AddmitDetails) {
        this.AddmitDetails = AddmitDetails;
    }

    public boolean isBilledBy() {
        return billedBy;
    }

    public void setBilledBy(boolean billedBy) {
        this.billedBy = billedBy;
    }

    public boolean isFinalBillTotal() {
        return finalBillTotal;
    }

    public void setFinalBillTotal(boolean finalBillTotal) {
        this.finalBillTotal = finalBillTotal;
    }

    public boolean isPaidByPatient() {
        return paidByPatient;
    }

    public void setPaidByPatient(boolean paidByPatient) {
        this.paidByPatient = paidByPatient;
    }

    public boolean isCreditPaidAmount() {
        return creditPaidAmount;
    }

    public void setCreditPaidAmount(boolean creditPaidAmount) {
        this.creditPaidAmount = creditPaidAmount;
    }

    public boolean isDueAmount() {
        return dueAmount;
    }

    public void setDueAmount(boolean dueAmount) {
        this.dueAmount = dueAmount;
    }

    public boolean isCalculatedAmount() {
        return calculatedAmount;
    }

    public void setCalculatedAmount(boolean calculatedAmount) {
        this.calculatedAmount = calculatedAmount;
    }

    public boolean isDifferentAmount() {
        return differentAmount;
    }

    public void setDifferentAmount(boolean differentAmount) {
        this.differentAmount = differentAmount;
    }

    public boolean isGuardian() {
        return guardian;
    }

    public void setGuardian(boolean guardian) {
        this.guardian = guardian;
    }

    public boolean isDevelopers() {
        return developers;
    }

    public void setDevelopers(boolean developers) {
        this.developers = developers;
    }

    public boolean isWithoutCancelBHT() {
        return withoutCancelBHT;
    }

    public void setWithoutCancelBHT(boolean withoutCancelBHT) {
        this.withoutCancelBHT = withoutCancelBHT;
    }

    public String getInvoceNo() {
        return invoceNo;
    }

    public void setInvoceNo(String invoceNo) {
        this.invoceNo = invoceNo;
    }

    public double getTotalVat() {
        return totalVat;
    }

    public void setTotalVat(double totalVat) {
        this.totalVat = totalVat;
    }

    public double getTotalVatCalculatedValue() {
        return totalVatCalculatedValue;
    }

    public void setTotalVatCalculatedValue(double totalVatCalculatedValue) {
        this.totalVatCalculatedValue = totalVatCalculatedValue;
    }

    public String getVatRegNo() {
        return vatRegNo;
    }

    public void setVatRegNo(String vatRegNo) {
        this.vatRegNo = vatRegNo;
    }

    // TODO(body: retention_unresolved_type_name)
    public void downloadIpIncomeCategoryWiseExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadIpIncomeCategoryWiseExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadIpIncomeCategoryWisePdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadIpIncomeCategoryWisePdf — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:addPdfInfoCell)
    private PdfPTable buildIpIncomeCategoryWisePdfInfoTable(SimpleDateFormat sdt) throws DocumentException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildIpIncomeCategoryWisePdfInfoTable — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addPdfInfoCell(PdfPTable table, String label, String value) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPdfInfoCell — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private void addPdfHeaderCell(PdfPTable table, String text) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addPdfHeaderCell — see lower::lir's module docs");
    }

    private void addPdfCell(PdfPTable table, String text, com.lowagie.text.Font font, int alignment, java.awt.Color bg) {
        PdfPCell cell = new PdfPCell(new Phrase(text != null ? text : "", font));
        cell.setHorizontalAlignment(alignment);
        cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
        cell.setPaddingTop(5f);
        cell.setPaddingBottom(5f);
        cell.setPaddingLeft(4f);
        cell.setPaddingRight(4f);
        if (bg != null) {
            cell.setBackgroundColor(bg);
        }
        table.addCell(cell);
    }

    public class IncomeByCategoryRecord {
        Category category;
        Category subCategory;
        double grossAmount;
        double discount;
        double matrix;
        double netAmount;

        public Category getCategory() {
            return category;
        }

        public void setCategory(Category category) {
            this.category = category;
        }

        public Category getSubCategory() {
            return subCategory;
        }

        public void setSubCategory(Category subCategory) {
            this.subCategory = subCategory;
        }

        public double getGrossAmount() {
            return grossAmount;
        }

        public void setGrossAmount(double grossAmount) {
            this.grossAmount = grossAmount;
        }

        public double getMatrix() {
            return matrix;
        }

        public void setMatrix(double matrix) {
            this.matrix = matrix;
        }

        public double getDiscount() {
            return discount;
        }

        public void setDiscount(double discount) {
            this.discount = discount;
        }

        public double getNetAmount() {
            return netAmount;
        }

        public void setNetAmount(double netAmount) {
            this.netAmount = netAmount;
        }
    }

    public class IndividualBhtIncomeByCategoryRecord {
        PatientEncounter bht;
        Bill finalBill;
        Category category;
        Category subCategory;
        InwardChargeType inwardChargeType;
        double grossValue;
        double discount;
        double inwardAddition;
        double netValue;

        public PatientEncounter getBht() {
            return bht;
        }

        public void setBht(PatientEncounter bht) {
            this.bht = bht;
        }

        public Bill getFinalBill() {
            return finalBill;
        }

        public void setFinalBill(Bill finalBill) {
            this.finalBill = finalBill;
        }

        public Category getCategory() {
            return category;
        }

        public void setCategory(Category category) {
            this.category = category;
        }

        public Category getSubCategory() {
            return subCategory;
        }

        public void setSubCategory(Category subCategory) {
            this.subCategory = subCategory;
        }

        public InwardChargeType getInwardChargeType() {
            return inwardChargeType;
        }

        public void setInwardChargeType(InwardChargeType inwardChargeType) {
            this.inwardChargeType = inwardChargeType;
        }

        public double getGrossValue() {
            return grossValue;
        }

        public void setGrossValue(double grossValue) {
            this.grossValue = grossValue;
        }

        public double getDiscount() {
            return discount;
        }

        public void setDiscount(double discount) {
            this.discount = discount;
        }

        public double getInwardAddition() {
            return inwardAddition;
        }

        public void setInwardAddition(double inwardAddition) {
            this.inwardAddition = inwardAddition;
        }

        public double getNetValue() {
            return netValue;
        }

        public void setNetValue(double netValue) {
            this.netValue = netValue;
        }
    }

    public static class AdmissionDischargeColumn implements Serializable {

        AdmissionDischargeColumn(String header, Kind kind, Getter getter, boolean excel, boolean print, float pdfWidth) {
            this.header = header;
            this.kind = kind;
            this.getter = getter;
            this.excel = excel;
            this.print = print;
            this.pdfWidth = pdfWidth;
        }
        private static final long serialVersionUID = 1L;
        private final String header;
        private final Kind kind;
        private final Getter getter;
        private final boolean excel;
        private final boolean print;
        private final float pdfWidth;

        static AdmissionDischargeColumn of(String header, Kind kind, Getter getter) {
            return new AdmissionDischargeColumn(header, kind, getter, true, true,
                    kind == Kind.DATE ? 1.4f : 1.0f);
        }

        static AdmissionDischargeColumn wide(String header, Getter getter) {
            return new AdmissionDischargeColumn(header, Kind.TEXT, getter, true, true, 1.6f);
        }

        static AdmissionDischargeColumn excelOnly(String header, Getter getter) {
            return new AdmissionDischargeColumn(header, Kind.TEXT, getter, true, false, 1.0f);
        }

        static AdmissionDischargeColumn printOnly(String header, Getter getter) {
            return new AdmissionDischargeColumn(header, Kind.TEXT, getter, false, true, 2.2f);
        }

        Object valueOf(AdmissionDischargeDTO row) {
            return getter.apply(row);
        }

        public String getHeader() {
            return header;
        }

        public Kind getKind() {
            return kind;
        }

        public boolean isNumeric() {
            return (kind == Kind.MONEY) || (kind == Kind.DECIMAL);
        }

        public boolean isExcel() {
            return excel;
        }

        public boolean isPrint() {
            return print;
        }

        public float getPdfWidth() {
            return pdfWidth;
        }

        public enum Kind {
            TEXT,
            MONEY,
            DECIMAL,
            DATE,
            ;
        }

        // TODO(type_visibility_widened: Getter: package: project_supertype)
        public interface Getter extends java.util.function.Function<AdmissionDischargeDTO, Object>, Serializable {
        }
    }
}
