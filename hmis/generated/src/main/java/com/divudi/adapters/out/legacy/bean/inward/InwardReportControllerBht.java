package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;
import org.apache.poi.ss.usermodel.*;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.BillListReportDTO;
import com.divudi.core.data.dto.InpatientPharmacyIssueDTO;
import com.divudi.domain.core.data.dto.InpatientPharmacyNetSummaryDTO;
import com.divudi.core.data.dto.InpatientServiceIssueDTO;
import com.divudi.core.data.dto.InwardProfessionalPaymentAdmissionDTO;
import com.divudi.domain.core.data.dto.InwardProfessionalPaymentAdmissionGroupDTO;
import com.divudi.domain.core.data.dto.InwardProfessionalPaymentDetailRowDTO;
import com.divudi.core.data.dto.InwardProfessionalPaymentFeeRowDTO;
import com.divudi.domain.core.data.dto.InwardProfessionalPaymentReportRowDTO;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.adapters.out.legacy.core.data.table.String1Value2;
import com.divudi.adapters.out.legacy.core.data.table.String2Value4;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Category;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.PatientItem;
import com.divudi.core.entity.Service;
import com.divudi.core.entity.Speciality;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.InpatientPharmacySummaryService;
import com.lowagie.text.Element;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import jakarta.servlet.http.HttpServletResponse;
import java.io.ByteArrayOutputStream;
import java.io.OutputStream;
import java.io.Serializable;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_initialiser_block)
@Named
@SessionScope
// TODO(initializer_block_not_emitted: com.divudi.bean.inward.InwardReportControllerBht)
public class InwardReportControllerBht implements Serializable {

    @Autowired
    @Lazy
    BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    PatientItemFacade patientItemFacade;

    @Autowired
    @Lazy
    PatientRoomFacade patientRoomFacade;

    @Autowired
    @Lazy
    BillFacade billFacade;

    @Autowired
    @Lazy
    BillService billService;

    @Autowired
    @Lazy
    InpatientPharmacySummaryService inpatientPharmacySummaryService;

    @Inject
    private SessionController sessionController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    AdmissionController admissionController;

    @Inject
    InwardSearch inwardSearch;

    @Inject
    com.divudi.bean.common.UserSettingsController userSettingsController;

    PatientEncounter patientEncounter;

    Bill bill;

    private AdmissionType admissionType;

    private PaymentMethod paymentMethod;

    private Institution institution;

    private List<OpdService> opdServices;

    List<String1Value2> timedServices;

    List<RoomChargeInward> roomChargeInwards;

    List<String1Value2> professionals;

    List<String2Value4> inwardCharges;

    List<BillItem> creditPayment;

    List<Bill> paidbyPatientBillList;

    List<PatientRoom> patientRooms;

    private List<BillItem> pharmacyIssueBillItemsToPatientEncounter;

    private double pharmacyIssueBillItemsToPatientEncounterNetTotal;

    private List<InpatientPharmacyIssueDTO> pharmacyIssueDtosToPatientEncounter;

    private double pharmacyIssueDtosToPatientEncounterNetTotal;

    private double pharmacyIssueDtosToPatientEncounterGrossTotal;

    private double pharmacyIssueDtosToPatientEncounterDiscountTotal;

    private double pharmacyIssueDtosToPatientEncounterServiceChargeTotal;

    private List<InpatientPharmacyNetSummaryDTO> pharmacyNetSummaryDtosToPatientEncounter;

    private double pharmacyNetSummaryDtosToPatientEncounterNetTotal;

    private List<InpatientServiceIssueDTO> serviceIssueDtosToPatientEncounter;

    private double serviceIssueDtosToPatientEncounterNetTotal;

    private List<BillListReportDTO> serviceBillDtosToPatientEncounter;

    private double serviceBillDtosToPatientEncounterNetTotal;

    private List<BillListReportDTO> paymentBillDtosToPatientEncounter;

    private double paymentBillDtosToPatientEncounterNetTotal;

    private List<BillListReportDTO> paymentBillDtosForDepartment;

    private double paymentBillDtosForDepartmentNetTotal;

    private Date fromDate;

    private Date toDate;

    private String bhtNoFilter;

    private String patientNameFilter;

    private List<InwardProfessionalPaymentAdmissionGroupDTO> professionalPaymentReportGroups;

    private String professionalPaymentReportType = "summary";

    private String professionalPaymentSearchMode = "dateRange";

    private PatientEncounter admissionFromForProfessionalPaymentReport;

    private PatientEncounter admissionToForProfessionalPaymentReport;

    private boolean onlyAdmissionsWithoutProfessionalFees;

    private String professionalPaymentDateBasis = "admission";

    private AdmissionType professionalPaymentAdmissionType;

    private Institution professionalPaymentInstitution;

    private Institution professionalPaymentSite;

    private Department professionalPaymentDepartment;

    private boolean professionalPaymentScopeInitialized;

    private List<BillItem> labBillItemsToPatientEncounter;

    private double labBillItemsToPatientEncounterNetTotal;

    ReportKeyWord reportKeyWord;

    double opdSrviceGross;

    double opdServiceMargin;

    double opdServiceDiscount;

    private double opdNetTotal;

    double roomGross;

    double roomDiscount;

    double timedGross;

    double timedDiscount;

    double professionalGross;

    double inwardGross;

    double inwardMargin;

    double inwardDiscount;

    double inwardNetValue;

    double total;

    double discount;

    double netTotal;

    double creditPaymentTotalValue;

    double paidbyPatientTotalValue;

    Bill finalBill;

    private Department department;

    private Patient patient;

    private List<Bill> issueBills;

    private List<RequestIssueRow> requestIssueRows;

    private List<Bill> requestIssueSummaryBills;

    private boolean showRefundCancelTests;

    private static final List<String> SUMMARY_COLUMN_KEYS_IN_ORDER = Arrays.asList(
            "bhtNo", "admitted", "discharged", "finalBillNo", "consultant",
            "speciality", "sumAddedFee", "sumPaidFee");

    private static final List<String> DETAILED_COLUMN_KEYS_IN_ORDER = Arrays.asList(
            "bhtNo", "admitted", "discharged", "finalBillNo", "consultant",
            "speciality", "addedFeeDate", "addedFeeValue", "paidDate",
            "paidBillNumber", "comments", "paidFeeValue");

    private static final Map<String, String> SUMMARY_COLUMN_HEADERS = new LinkedHashMap<>();

    private static final Map<String, String> DETAILED_COLUMN_HEADERS = new LinkedHashMap<>();

    @Autowired
    @Lazy
    BillItemFacade billItemFacade;

    double roomAddition;

    @Inject
    InwardBeanController inwardBeanController;

    // TODO(body: retained_name_unbound)
    public String navigateToInpatientPharmacyItemList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToInpatientPharmacyItemList — see lower::lir's module docs");
    }

    public String navigateToInpatientPharmacyItemListDto() {
        if (patientEncounter == null) {
            JsfUtil.addErrorMessage("No encounter");
            return null;
        }
        pharmacyIssueDtosToPatientEncounter = new ArrayList<>();
        pharmacyIssueDtosToPatientEncounterNetTotal = 0.0;
        pharmacyIssueDtosToPatientEncounterGrossTotal = 0.0;
        pharmacyIssueDtosToPatientEncounterDiscountTotal = 0.0;
        pharmacyIssueDtosToPatientEncounterServiceChargeTotal = 0.0;
        try {

            // New mode: Include regular issues and returns, but omit cancellations
            List<BillTypeAtomic> pharmacyTypes = new ArrayList<>();
            pharmacyTypes.add(BillTypeAtomic.PHARMACY_DIRECT_ISSUE);
            pharmacyTypes.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE);
            pharmacyTypes.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN);
            pharmacyTypes.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE);
            pharmacyTypes.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN);
            pharmacyTypes.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD);
            pharmacyTypes.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN);

            List<InpatientPharmacyIssueDTO> allDtos = fetchPharmacyIssueDtos(pharmacyTypes);

            // Use all results
            pharmacyIssueDtosToPatientEncounter.addAll(allDtos);


            // Calculate sum - positive for issues, negative for returns
            for (InpatientPharmacyIssueDTO dto : allDtos) {
                BillTypeAtomic billType = dto.getBillTypeAtomic();
                double netValue = dto.getNetValue() != null ? dto.getNetValue() : 0.0;
                double grossValue = dto.getGrossValue() != null ? dto.getGrossValue() : 0.0;
                double marginValue = dto.getMarginValue() != null ? dto.getMarginValue() : 0.0;
                double discount = dto.getDiscount() != null ? dto.getDiscount() : 0.0;

                boolean isReturn = billType == BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN
                        || billType == BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN
                        || billType == BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN;

                if (isReturn) {
                    pharmacyIssueDtosToPatientEncounterNetTotal -= Math.abs(netValue);
                    pharmacyIssueDtosToPatientEncounterGrossTotal -= Math.abs(grossValue);
                    pharmacyIssueDtosToPatientEncounterServiceChargeTotal -= Math.abs(marginValue);
                } else {
                    pharmacyIssueDtosToPatientEncounterNetTotal += Math.abs(netValue);
                    pharmacyIssueDtosToPatientEncounterGrossTotal += Math.abs(grossValue);
                    pharmacyIssueDtosToPatientEncounterServiceChargeTotal += Math.abs(marginValue);
                }
                pharmacyIssueDtosToPatientEncounterDiscountTotal += discount;
            }

        } catch (Exception e) {
            Logger.getLogger(InwardReportControllerBht.class.getName()).log(Level.SEVERE, "Error loading pharmacy issue DTOs", e);
            JsfUtil.addErrorMessage("Error loading pharmacy data");
            return null;
        }

        return "/inward/reports/inpatient_pharmacy_item_list_dto?faces-redirect=true";
    }

    public String navigateToPostDischargeReports() {
        if (patientEncounter == null) {
            JsfUtil.addErrorMessage("No encounter selected");
            return null;
        }
        if (!Boolean.TRUE.equals(patientEncounter.getDischarged()) || !patientEncounter.isPaymentFinalized()) {
            JsfUtil.addErrorMessage("Post-discharge reports are only available after the admission is discharged and payment finalized");
            return null;
        }
        return "/inward/reports/post_discharge_reports?faces-redirect=true";
    }

    public String navigateToInpatientPharmacyNetSummaryDto() {
        if (patientEncounter == null) {
            JsfUtil.addErrorMessage("No encounter");
            return null;
        }
        if (!Boolean.TRUE.equals(patientEncounter.getDischarged()) || !patientEncounter.isPaymentFinalized()) {
            JsfUtil.addErrorMessage("Post-discharge reports are only available after the admission is discharged and payment finalized");
            return null;
        }
        pharmacyNetSummaryDtosToPatientEncounter = new ArrayList<>();
        pharmacyNetSummaryDtosToPatientEncounterNetTotal = 0.0;
        try {
            // Same basis as the Medicine lines of the final bill; the previous query
            // deducted every cancelled issue twice (issue #24097).
            pharmacyNetSummaryDtosToPatientEncounter = inpatientPharmacySummaryService.fetchNetSummary(patientEncounter);

            for (InpatientPharmacyNetSummaryDTO dto : pharmacyNetSummaryDtosToPatientEncounter) {
                pharmacyNetSummaryDtosToPatientEncounterNetTotal += dto.getNetValue() != null ? dto.getNetValue() : 0.0;
            }

        } catch (Exception e) {
            Logger.getLogger(InwardReportControllerBht.class.getName()).log(Level.SEVERE, "Error loading pharmacy net summary DTOs", e);
            JsfUtil.addErrorMessage("Error loading pharmacy data");
            return null;
        }

        return "/inward/reports/inpatient_pharmacy_net_summary_dto?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:fetchOnlyIPServiceIssueDtos)
    public String navigateToInpatientServiceItemListDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToInpatientServiceItemListDto — see lower::lir's module docs");
    }

    public String navigateToInpatientPharmacyAndServiceItemListDto() {
        if (patientEncounter == null) {
            JsfUtil.addErrorMessage("No encounter");
            return null;
        }
        // Pharmacy part
        pharmacyIssueDtosToPatientEncounter = new ArrayList<>();
        pharmacyIssueDtosToPatientEncounterNetTotal = 0.0;
        try {
            List<BillTypeAtomic> pharmacyTypes = new ArrayList<>();
            pharmacyTypes.add(BillTypeAtomic.PHARMACY_DIRECT_ISSUE);
            pharmacyTypes.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE);
            pharmacyTypes.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN);
            pharmacyTypes.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE);
            pharmacyTypes.add(BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN);
            pharmacyTypes.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD);
            pharmacyTypes.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN);
            List<InpatientPharmacyIssueDTO> allDtos = fetchPharmacyIssueDtos(pharmacyTypes);
            pharmacyIssueDtosToPatientEncounter.addAll(allDtos);
            for (InpatientPharmacyIssueDTO dto : allDtos) {
                BillTypeAtomic billType = dto.getBillTypeAtomic();
                double netValue = dto.getNetValue() != null ? dto.getNetValue() : 0.0;
                if (billType == BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_RETURN
                        || billType == BillTypeAtomic.DIRECT_ISSUE_INWARD_DISCHARGE_MEDICINE_RETURN
                        || billType == BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN) {
                    pharmacyIssueDtosToPatientEncounterNetTotal -= Math.abs(netValue);
                } else {
                    pharmacyIssueDtosToPatientEncounterNetTotal += Math.abs(netValue);
                }
            }
        } catch (Exception e) {
            Logger.getLogger(InwardReportControllerBht.class.getName()).log(Level.SEVERE, "Error loading pharmacy issue DTOs for combined report", e);
            JsfUtil.addErrorMessage("Error loading pharmacy data");
            return null;
        }
        // Service part
        serviceIssueDtosToPatientEncounter = new ArrayList<>();
        serviceIssueDtosToPatientEncounterNetTotal = 0.0;
        try {
            List<BillTypeAtomic> serviceTypes = new ArrayList<>();
            serviceTypes.add(BillTypeAtomic.INWARD_SERVICE_BILL);
            serviceTypes.add(BillTypeAtomic.INWARD_SERVICE_BATCH_BILL);
            serviceTypes.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION);
            serviceTypes.add(BillTypeAtomic.INWARD_SERVICE_BATCH_BILL_CANCELLATION);
            serviceTypes.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
            serviceTypes.add(BillTypeAtomic.INWARD_SERVICE_BILL_REFUND);
            serviceTypes.add(BillTypeAtomic.INWARD_SERVICE_BATCH_BILL_REFUND); // deprecated, for old refund bills
            serviceTypes.add(BillTypeAtomic.INWARD_OUTSIDE_CHARGES_BILL);
            serviceTypes.add(BillTypeAtomic.INWARD_OUTSIDE_CHARGES_BILL_CANCELLATION);
            serviceIssueDtosToPatientEncounter = fetchServiceIssueDtos(serviceTypes);
            for (InpatientServiceIssueDTO dto : serviceIssueDtosToPatientEncounter) {
                double netValue = dto.getNetValue() != null ? dto.getNetValue() : 0.0;
                if (Boolean.TRUE.equals(dto.getCancellation()) || Boolean.TRUE.equals(dto.getRefund())) {
                    serviceIssueDtosToPatientEncounterNetTotal -= Math.abs(netValue);
                } else {
                    serviceIssueDtosToPatientEncounterNetTotal += Math.abs(netValue);
                }
            }
        } catch (Exception e) {
            Logger.getLogger(InwardReportControllerBht.class.getName()).log(Level.SEVERE, "Error loading service issue DTOs for combined report", e);
            JsfUtil.addErrorMessage("Error loading service data");
            return null;
        }
        return "/inward/reports/inpatient_pharmacy_and_service_item_list_dto?faces-redirect=true";
    }

    private List<InpatientServiceIssueDTO> fetchServiceIssueDtos(List<BillTypeAtomic> billTypes) {
        String jpql = "SELECT new com.divudi.core.data.dto.InpatientServiceIssueDTO("
                + "bi.id, "
                + "CASE WHEN bi.item.printName IS NULL OR bi.item.printName = '' "
                + "THEN CONCAT('Printing name is missing in ', bi.item.name) ELSE bi.item.printName END, "
                + "bi.qty, "
                + "bi.netValue, "
                + "bi.bill.createdAt, "
                + "bi.bill.billTypeAtomic, "
                + "COALESCE(bi.bill.department.name, 'N/A'), "
                + "bi.bill.cancelled) "
                + "FROM BillItem bi "
                + "WHERE bi.bill.patientEncounter = :patientEncounter "
                + "AND bi.bill.billTypeAtomic IN :billTypeAtomics "
                + "AND bi.retired = FALSE "
                + "AND bi.bill.retired = FALSE ";

        Map<String, Object> params = new HashMap<>();
        params.put("billTypeAtomics", billTypes);
        params.put("patientEncounter", patientEncounter);

        if (department != null) {
            jpql += "AND bi.bill.department = :department ";
            params.put("department", department);
        }

        jpql += "ORDER BY bi.bill.createdAt, bi.id";

        List<InpatientServiceIssueDTO> result = (List<InpatientServiceIssueDTO>) billItemFacade.findLightsByJpql(jpql, params);
        return result != null ? result : new ArrayList<>();
    }

    // TODO(body: retention_unresolved_type_name)
    private List<InpatientServiceIssueDTO> fetchOnlyIPServiceIssueDtos(List<BillTypeAtomic> billTypes) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchOnlyIPServiceIssueDtos — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchServiceBillDtos)
    public String navigateToInpatientServiceBillListDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToInpatientServiceBillListDto — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private List<BillListReportDTO> fetchServiceBillDtos(List<BillTypeAtomic> billTypes) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchServiceBillDtos — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private List<BillListReportDTO> fetchPaymentBillDtosForEncounter(List<BillTypeAtomic> depositTypes, List<BillTypeAtomic> appointmentTypes) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchPaymentBillDtosForEncounter — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchPaymentBillDtosForEncounter)
    public String navigateToInpatientPaymentBillListDto() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToInpatientPaymentBillListDto — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchPaymentBillDtosForDepartment)
    public String navigateToInwardPaymentBillListForDepartment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToInwardPaymentBillListForDepartment — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private List<BillListReportDTO> fetchPaymentBillDtosForDepartment(List<BillTypeAtomic> billTypes) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchPaymentBillDtosForDepartment — see lower::lir's module docs");
    }

    public String navigateToInwardProfessionalPaymentReport() {
        // First entry only, so a later "All Institutions" choice is kept on Search.
        if (!professionalPaymentScopeInitialized) {
            professionalPaymentInstitution = sessionController.getInstitution();
            professionalPaymentScopeInitialized = true;
        }
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay(new Date());
        }
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        // Issue #22805 review - without this guard, a BHT Range search left
        // with either endpoint unselected silently falls back to the date
        // range query below (dead giveaway: the filter panel still says "BHT
        // Range" but the results are date-range results).
        if ("bhtRange".equals(professionalPaymentSearchMode)
                && (admissionFromForProfessionalPaymentReport == null
                || admissionToForProfessionalPaymentReport == null)) {
            JsfUtil.addErrorMessage("Select both From BHT and To BHT for a BHT Range search");
            return null;
        }
        professionalPaymentReportGroups = new ArrayList<>();
        try {
            professionalPaymentReportGroups = fetchInwardProfessionalPaymentReportGroups();
        } catch (Exception e) {
            Logger.getLogger(InwardReportControllerBht.class.getName()).log(Level.SEVERE, "Error loading inpatient professional payment report", e);
            JsfUtil.addErrorMessage("Error loading professional payment report data");
            return null;
        }
        return "/inward/reports/inward_professional_payment_report_dto?faces-redirect=true";
    }

    private int summaryAdmissionRowSpan(InwardProfessionalPaymentAdmissionGroupDTO group) {
        return group.getSummaryAdmissionRowSpan();
    }

    private int detailedConsultantBlockRowSpan(InwardProfessionalPaymentDetailRowDTO detail) {
        return detail.getBlockRowSpan();
    }

    private int detailedAdmissionRowSpan(InwardProfessionalPaymentAdmissionGroupDTO group) {
        return group.getDetailedAdmissionRowSpan();
    }

    private List<String> visibleSummaryColumnKeys() {
        return userSettingsController.getVisibleColumnKeysInOrder("inward_professional_payment_summary", SUMMARY_COLUMN_KEYS_IN_ORDER);
    }

    private List<String> visibleDetailedColumnKeys() {
        return userSettingsController.getVisibleColumnKeysInOrder("inward_professional_payment_detailed", DETAILED_COLUMN_KEYS_IN_ORDER);
    }

    public int getSummaryEmptyRowColspan() {
        int count = 0;
        for (String key : visibleSummaryColumnKeys()) {
            if (!"bhtNo".equals(key) && !"admitted".equals(key) && !"discharged".equals(key) && !"finalBillNo".equals(key)) {
                count++;
            }
        }
        return Math.max(count, 1);
    }

    public int getDetailedEmptyRowColspan() {
        int count = 0;
        for (String key : visibleDetailedColumnKeys()) {
            if (!"bhtNo".equals(key) && !"admitted".equals(key) && !"discharged".equals(key) && !"finalBillNo".equals(key)) {
                count++;
            }
        }
        return Math.max(count, 1);
    }

    // TODO(body: retention_unresolved_type_name)
    public void downloadProfessionalPaymentSummaryExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadProfessionalPaymentSummaryExcel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void downloadProfessionalPaymentDetailedExcel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadProfessionalPaymentDetailedExcel — see lower::lir's module docs");
    }

    private void writeDetailedAdmissionCells(Row row, InwardProfessionalPaymentAdmissionGroupDTO group, SimpleDateFormat dateFormat, int bhtCol, int admittedCol, int dischargedCol, int finalBillCol) {
        if (bhtCol >= 0) {
            row.createCell(bhtCol).setCellValue(group.getBhtNo() != null ? group.getBhtNo() : "");
        }
        if (admittedCol >= 0) {
            row.createCell(admittedCol).setCellValue(group.getDateOfAdmission() != null ? dateFormat.format(group.getDateOfAdmission()) : "");
        }
        if (dischargedCol >= 0) {
            row.createCell(dischargedCol).setCellValue(group.getDateOfDischarge() != null ? dateFormat.format(group.getDateOfDischarge()) : "");
        }
        if (finalBillCol >= 0) {
            row.createCell(finalBillCol).setCellValue(group.getFirstFinalBillNo() != null ? group.getFirstFinalBillNo() : "");
        }
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadProfessionalPaymentSummaryPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadProfessionalPaymentSummaryPdf — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    public void downloadProfessionalPaymentDetailedPdf() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for downloadProfessionalPaymentDetailedPdf — see lower::lir's module docs");
    }

    private List<InwardProfessionalPaymentAdmissionGroupDTO> fetchInwardProfessionalPaymentReportGroups() {
        List<InwardProfessionalPaymentFeeRowDTO> feeRows = fetchProfessionalFeeRowsForDepartment();

        // Issue #23306 - "Professional Fee Added Date" basis has no meaningful
        // admission-side predicate (BillFee.createdAt isn't reachable from
        // PatientEncounter), so the admission list is restricted to whichever
        // encounters actually have a fee row in range, fetched by ID instead
        // of by date.
        boolean filterByFeeAdded = "feeAdded".equals(professionalPaymentDateBasis)
                && "dateRange".equals(professionalPaymentSearchMode);
        List<InwardProfessionalPaymentAdmissionDTO> admissions = filterByFeeAdded
                ? fetchProfessionalPaymentAdmissionsByEncounterIds(feeRows.stream()
                        .map(InwardProfessionalPaymentFeeRowDTO::getPatientEncounterId)
                        .distinct()
                        .collect(Collectors.toList()))
                : fetchProfessionalPaymentAdmissionsForDepartment();

        Map<Long, List<InwardProfessionalPaymentFeeRowDTO>> feeRowsByEncounter = feeRows.stream()
                .collect(Collectors.groupingBy(InwardProfessionalPaymentFeeRowDTO::getPatientEncounterId, LinkedHashMap::new, Collectors.toList()));

        List<Long> encounterIds = admissions.stream()
                .map(InwardProfessionalPaymentAdmissionDTO::getPatientEncounterId)
                .collect(Collectors.toList());
        Map<Long, String> firstFinalBillNoByEncounter = fetchFirstFinalBillNumbersByEncounterIds(encounterIds);

        List<InwardProfessionalPaymentAdmissionGroupDTO> groups = new ArrayList<>();
        for (InwardProfessionalPaymentAdmissionDTO admission : admissions) {
            InwardProfessionalPaymentAdmissionGroupDTO group = new InwardProfessionalPaymentAdmissionGroupDTO();
            group.setBhtNo(admission.getBhtNo());
            group.setDateOfAdmission(admission.getDateOfAdmission());
            group.setDateOfDischarge(admission.getDateOfDischarge());
            group.setFirstFinalBillNo(firstFinalBillNoByEncounter.get(admission.getPatientEncounterId()));

            List<InwardProfessionalPaymentFeeRowDTO> rowsForAdmission
                    = feeRowsByEncounter.getOrDefault(admission.getPatientEncounterId(), new ArrayList<>());
            group.setDetailRows(groupIntoDetailRows(rowsForAdmission));
            group.setDetailedRows(groupIntoDetailedRows(rowsForAdmission));
            groups.add(group);
        }

        // Issue #22803 - "admissions without professional fees" filter.
        // detailRows/detailedRows are always empty/non-empty together, since
        // both are derived from the same feeRowsByEncounter map.
        // A fee the doctor collected at billing is not a payable row but is still a professional
        // fee, so an admission that has only such a fee is not "without professional fees" (#17490).
        if (onlyAdmissionsWithoutProfessionalFees) {
            Set<Long> encountersWithDoctorCollectedFees = fetchEncounterIdsWithDoctorCollectedFees(encounterIds);
            List<InwardProfessionalPaymentAdmissionGroupDTO> kept = new ArrayList<>();
            for (int i = 0; i < groups.size(); i++) {
                InwardProfessionalPaymentAdmissionGroupDTO g = groups.get(i);
                boolean noPayableRows = g.getDetailRows() == null || g.getDetailRows().isEmpty();
                if (noPayableRows && !encountersWithDoctorCollectedFees.contains(admissions.get(i).getPatientEncounterId())) {
                    kept.add(g);
                }
            }
            groups = kept;
        }

        return groups;
    }

    private String appendProfessionalPaymentRangePredicate(String jpql, Map<String, Object> params) {
        if (("bhtRange".equals(professionalPaymentSearchMode) && (admissionFromForProfessionalPaymentReport != null)) && (admissionToForProfessionalPaymentReport != null)) {
            long peIdFrom = Math.min(admissionFromForProfessionalPaymentReport.getId(), admissionToForProfessionalPaymentReport.getId());
            long peIdTo = Math.max(admissionFromForProfessionalPaymentReport.getId(), admissionToForProfessionalPaymentReport.getId());
            params.put("peIdFrom", peIdFrom);
            params.put("peIdTo", peIdTo);
            return jpql + "AND pe.id BETWEEN :peIdFrom AND :peIdTo ";
        }
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);
        return ((jpql + "AND ") + resolveProfessionalPaymentDatePath()) + " BETWEEN :fromDate AND :toDate ";
    }

    private String resolveProfessionalPaymentDatePath() {
        if ("discharge".equals(professionalPaymentDateBasis)) {
            return "pe.dateOfDischarge";
        } else {
            if ("finalBillCreated".equals(professionalPaymentDateBasis)) {
                return "fb.createdAt";
            }
        }
        return "pe.dateOfAdmission";
    }

    private List<InwardProfessionalPaymentAdmissionDTO> fetchProfessionalPaymentAdmissionsForDepartment() {
        boolean filterByFinalBillCreated = "finalBillCreated".equals(professionalPaymentDateBasis)
                && "dateRange".equals(professionalPaymentSearchMode);

        String jpql = "SELECT new com.divudi.core.data.dto.InwardProfessionalPaymentAdmissionDTO("
                + "pe.id, "
                + "COALESCE(pe.bhtNo, ''), "
                + "pe.dateOfAdmission, "
                + "pe.dateOfDischarge, "
                + "COALESCE(fb.deptId, '')) "
                + "FROM PatientEncounter pe "
                + (filterByFinalBillCreated ? "JOIN pe.finalBill fb " : "LEFT JOIN pe.finalBill fb ")
                + "WHERE 1=1 ";

        Map<String, Object> params = new HashMap<>();

        jpql = appendProfessionalPaymentScopePredicate(jpql, params);
        jpql = appendProfessionalPaymentAdmissionTypePredicate(jpql, params);
        jpql = appendProfessionalPaymentRangePredicate(jpql, params);

        jpql += "ORDER BY pe.dateOfAdmission, pe.id";

        List<InwardProfessionalPaymentAdmissionDTO> result = (List<InwardProfessionalPaymentAdmissionDTO>) billFacade.findLightsByJpqlWithoutCache(jpql, params, TemporalType.TIMESTAMP);
        return result != null ? result : new ArrayList<>();
    }

    private String appendProfessionalPaymentScopePredicate(String jpql, Map<String, Object> params) {
        if (professionalPaymentInstitution != null) {
            params.put("ppInstitution", professionalPaymentInstitution);
            jpql += "AND pe.institution = :ppInstitution ";
        }
        if (professionalPaymentSite != null) {
            params.put("ppSite", professionalPaymentSite);
            jpql += "AND pe.department.site = :ppSite ";
        }
        if (professionalPaymentDepartment != null) {
            params.put("ppDepartment", professionalPaymentDepartment);
            jpql += "AND pe.department = :ppDepartment ";
        }
        return jpql;
    }

    public void clearProfessionalPaymentDepartment() {
        professionalPaymentDepartment = null;
    }

    private String appendProfessionalPaymentAdmissionTypePredicate(String jpql, Map<String, Object> params) {
        if (professionalPaymentAdmissionType == null) {
            return jpql;
        }
        params.put("admissionType", professionalPaymentAdmissionType);
        return jpql + "AND pe.admissionType = :admissionType ";
    }

    private List<InwardProfessionalPaymentAdmissionDTO> fetchProfessionalPaymentAdmissionsByEncounterIds(List<Long> encounterIds) {
        if (encounterIds == null || encounterIds.isEmpty()) {
            return new ArrayList<>();
        }
        String jpql = "SELECT new com.divudi.core.data.dto.InwardProfessionalPaymentAdmissionDTO("
                + "pe.id, "
                + "COALESCE(pe.bhtNo, ''), "
                + "pe.dateOfAdmission, "
                + "pe.dateOfDischarge, "
                + "COALESCE(fb.deptId, '')) "
                + "FROM PatientEncounter pe "
                + "LEFT JOIN pe.finalBill fb "
                + "WHERE pe.id IN :encounterIds "
                + "ORDER BY pe.dateOfAdmission, pe.id";

        // encounterIds come from the fee-rows query, which already applied
        // the Institution / Site / Department scope.
        Map<String, Object> params = new HashMap<>();
        params.put("encounterIds", encounterIds);

        List<InwardProfessionalPaymentAdmissionDTO> result = (List<InwardProfessionalPaymentAdmissionDTO>) billFacade.findLightsByJpqlWithoutCache(jpql, params, TemporalType.TIMESTAMP);
        return result != null ? result : new ArrayList<>();
    }

    private Set<Long> fetchEncounterIdsWithDoctorCollectedFees(List<Long> encounterIds) {
        Set<Long> result = new HashSet<>();
        if (encounterIds == null || encounterIds.isEmpty()) {
            return result;
        }
        String jpql = "SELECT DISTINCT b.patientEncounter.id "
                + "FROM BillFee bf JOIN bf.bill b "
                + "WHERE bf.retired = false "
                + "AND b.retired = false "
                + "AND b.cancelled = false "
                + "AND b.billType = :billType "
                + "AND b.billTypeAtomic = :bta "
                + "AND bf.collectedByDoctorAtBilling = true "
                + "AND b.patientEncounter.id IN :encounterIds";
        Map<String, Object> params = new HashMap<>();
        params.put("billType", BillType.InwardProfessional);
        params.put("bta", BillTypeAtomic.INWARD_PROFESSIONAL_FEE_BILL);
        params.put("encounterIds", encounterIds);
        List<?> rows = billFacade.findLightsByJpqlWithoutCache(jpql, params, TemporalType.TIMESTAMP);
        if (rows != null) {
            for (Object r : rows) {
                if (r != null) {
                    result.add(((Number) r).longValue());
                }
            }
        }
        return result;
    }

    private List<InwardProfessionalPaymentFeeRowDTO> fetchProfessionalFeeRowsForDepartment() {
        boolean filterByFeeAdded = "feeAdded".equals(professionalPaymentDateBasis)
                && "dateRange".equals(professionalPaymentSearchMode);

        String jpql = "SELECT new com.divudi.core.data.dto.InwardProfessionalPaymentFeeRowDTO("
                + "pe.id, "
                + "st.id, "
                + "COALESCE(per.name, ''), "
                + "sp.id, "
                + "COALESCE(sp.name, ''), "
                + "bf.feeValue, "
                + "bf.paidValue, "
                + "COALESCE(rbfBill.deptId, ''), "
                + "rbfBill.createdAt, "
                + "bf.createdAt, "
                + "per.title) "
                + "FROM BillFee bf "
                + "JOIN bf.bill b "
                + "JOIN b.patientEncounter pe "
                + (filterByFeeAdded ? "" : "LEFT JOIN pe.finalBill fb ")
                + "LEFT JOIN bf.staff st "
                + "LEFT JOIN st.person per "
                + "LEFT JOIN bf.speciality sp "
                + "LEFT JOIN bf.referenceBillFee rbf "
                + "LEFT JOIN rbf.bill rbfBill "
                + "WHERE bf.retired = false "
                + "AND b.retired = false "
                + "AND b.cancelled = false "
                // Issue #23846 - staff fees on inward service bills are professional
                // payables too, even though no separate professional fee bill exists.
                + "AND (b.billType = :billType "
                + "OR (b.billTypeAtomic = :serviceBillAtomic AND bf.staff IS NOT NULL AND bf.feeValue > 0)) "
                // Collected by the doctor at billing: not a hospital payable (#17490).
                + " and (bf.collectedByDoctorAtBilling = false or bf.collectedByDoctorAtBilling is null) ";

        Map<String, Object> params = new HashMap<>();
        params.put("billType", BillType.InwardProfessional);
        params.put("serviceBillAtomic", BillTypeAtomic.INWARD_SERVICE_BILL);

        jpql = appendProfessionalPaymentScopePredicate(jpql, params);
        jpql = appendProfessionalPaymentAdmissionTypePredicate(jpql, params);

        if (filterByFeeAdded) {
            params.put("fromDate", fromDate);
            params.put("toDate", toDate);
            jpql += "AND bf.createdAt BETWEEN :fromDate AND :toDate ";
        } else {
            jpql = appendProfessionalPaymentRangePredicate(jpql, params);
        }

        jpql += "ORDER BY pe.id, st.id, sp.id";

        List<InwardProfessionalPaymentFeeRowDTO> result = (List<InwardProfessionalPaymentFeeRowDTO>) billFacade.findLightsByJpqlWithoutCache(jpql, params, TemporalType.TIMESTAMP);
        return result != null ? result : new ArrayList<>();
    }

    private Map<Long, String> fetchFirstFinalBillNumbersByEncounterIds(List<Long> encounterIds) {
        Map<Long, String> result = new HashMap<>();
        if (encounterIds == null || encounterIds.isEmpty()) {
            return result;
        }
        String jpql = "SELECT b.patientEncounter.id, b.deptId, b.finalBillVersionSerial "
                + "FROM Bill b "
                + "WHERE b.patientEncounter.id IN :encounterIds "
                + "AND b.billType = :billType "
                + "AND b.billTypeAtomic = :atomic "
                + "AND b.retired = false "
                + "ORDER BY b.patientEncounter.id, b.finalBillVersionSerial ASC";
        Map<String, Object> params = new HashMap<>();
        params.put("encounterIds", encounterIds);
        params.put("billType", BillType.InwardFinalBill);
        params.put("atomic", BillTypeAtomic.INWARD_FINAL_BILL);

        List<Object[]> rows = billFacade.findAggregates(jpql, params, TemporalType.TIMESTAMP);
        if (rows == null) {
            return result;
        }
        for (Object[] row : rows) {
            Long encounterId = (Long) row[0];
            // ORDER BY finalBillVersionSerial ASC - first row seen per encounter wins.
            if (!result.containsKey(encounterId)) {
                result.put(encounterId, (String) row[1]);
            }
        }
        return result;
    }

    private List<InwardProfessionalPaymentReportRowDTO> groupIntoDetailRows(List<InwardProfessionalPaymentFeeRowDTO> rows) {
        SimpleDateFormat dateFormat = new SimpleDateFormat("dd/MM/yyyy");
        Map<String, InwardProfessionalPaymentReportRowDTO> rowsByStaffAndSpeciality = new LinkedHashMap<>();
        Map<String, LinkedHashSet<String>> billNumbersByKey = new LinkedHashMap<>();
        Map<String, LinkedHashSet<String>> billDatesByKey = new LinkedHashMap<>();

        for (InwardProfessionalPaymentFeeRowDTO fee : rows) {
            String key = fee.getStaffId() + "_" + fee.getSpecialityId();
            InwardProfessionalPaymentReportRowDTO row = rowsByStaffAndSpeciality.get(key);
            if (row == null) {
                row = new InwardProfessionalPaymentReportRowDTO();
                row.setConsultantName(fee.getStaffNameWithTitle());
                row.setSpecialityName(fee.getSpecialityName());
                rowsByStaffAndSpeciality.put(key, row);
                billNumbersByKey.put(key, new LinkedHashSet<>());
                billDatesByKey.put(key, new LinkedHashSet<>());
            }
            row.setSumAddedFee(row.getSumAddedFee() + (fee.getFeeValue() != null ? fee.getFeeValue() : 0.0));
            row.setSumPaidFee(row.getSumPaidFee() + (fee.getPaidValue() != null ? fee.getPaidValue() : 0.0));

            if (fee.getReferenceBillDeptId() != null && !fee.getReferenceBillDeptId().isEmpty()) {
                billNumbersByKey.get(key).add(fee.getReferenceBillDeptId());
            }
            if (fee.getReferenceBillCreatedAt() != null) {
                billDatesByKey.get(key).add(dateFormat.format(fee.getReferenceBillCreatedAt()));
            }
        }

        List<InwardProfessionalPaymentReportRowDTO> result = new ArrayList<>();
        for (Map.Entry<String, InwardProfessionalPaymentReportRowDTO> entry : rowsByStaffAndSpeciality.entrySet()) {
            InwardProfessionalPaymentReportRowDTO row = entry.getValue();
            row.setPaymentBillNumbers(String.join(", ", billNumbersByKey.get(entry.getKey())));
            row.setPaymentDates(String.join(", ", billDatesByKey.get(entry.getKey())));
            result.add(row);
        }
        return result;
    }

    private List<InwardProfessionalPaymentDetailRowDTO> groupIntoDetailedRows(List<InwardProfessionalPaymentFeeRowDTO> rows) {
        Map<String, InwardProfessionalPaymentDetailRowDTO> rowsByStaffAndSpeciality = new LinkedHashMap<>();

        for (InwardProfessionalPaymentFeeRowDTO fee : rows) {
            String key = fee.getStaffId() + "_" + fee.getSpecialityId();
            InwardProfessionalPaymentDetailRowDTO row = rowsByStaffAndSpeciality.get(key);
            if (row == null) {
                row = new InwardProfessionalPaymentDetailRowDTO();
                row.setConsultantName(fee.getStaffNameWithTitle());
                row.setSpecialityName(fee.getSpecialityName());
                rowsByStaffAndSpeciality.put(key, row);
            }

            double feeValue = fee.getFeeValue() != null ? fee.getFeeValue() : 0.0;
            row.getAddedFeeValues().add(feeValue);
            row.getAddedFeeDates().add(fee.getAddedFeeDate());
            row.setSumAddedFee(row.getSumAddedFee() + feeValue);

            if (fee.getPaidValue() != null && fee.getPaidValue() > 0) {
                row.getPaidFeeValues().add(fee.getPaidValue());
                row.getPaidFeeDates().add(fee.getReferenceBillCreatedAt());
                row.getPaidBillNumbers().add(fee.getReferenceBillDeptId());
                row.setSumPaidFee(row.getSumPaidFee() + fee.getPaidValue());
            }
        }

        return new ArrayList<>(rowsByStaffAndSpeciality.values());
    }

    public List<PatientEncounter> completeAdmissionForProfessionalPaymentReport(String query) {
        if (query == null || query.trim().isEmpty()) {
            return new ArrayList<>();
        }
        String jpql = "SELECT pe FROM PatientEncounter pe "
                + "WHERE pe.retired = false "
                + "AND pe.bhtNo LIKE :bhtNo ";

        Map<String, Object> params = new HashMap<>();
        params.put("bhtNo", "%" + query.trim() + "%");
        jpql = appendProfessionalPaymentScopePredicate(jpql, params);
        jpql += "ORDER BY pe.bhtNo";

        List<PatientEncounter> result = (List<PatientEncounter>) billFacade.findLightsByJpql(jpql, params, TemporalType.TIMESTAMP, 20);
        return result != null ? result : new ArrayList<>();
    }

    public String navigateToReprintServiceBill(Long billId) {
        if (billId == null) {
            JsfUtil.addErrorMessage("No bill");
            return null;
        }
        Bill b = billFacade.find(billId);
        if (b == null) {
            JsfUtil.addErrorMessage("Bill not found");
            return null;
        }
        inwardSearch.setBill(b);
        return "/inward/inward_reprint_bill_service?faces-redirect=true";
    }

    public String navigateToAdmissionProfile() {
        if (patientEncounter == null) {
            JsfUtil.addErrorMessage("No encounter selected");
            return null;
        }
        return admissionController.navigateToInpatientDashboard(patientEncounter);
    }

    private List<InpatientPharmacyIssueDTO> fetchPharmacyIssueDtos(List<BillTypeAtomic> billTypes) {
        String jpql = "SELECT new com.divudi.core.data.dto.InpatientPharmacyIssueDTO("
                + "bi.id, "
                + "bi.item.name, "
                + "bi.qty, "
                + "bi.netValue, "
                + "bi.bill.createdAt, "
                + "bi.bill.billTypeAtomic, "
                + "COALESCE(bi.bill.department.name, 'N/A'), "
                + "refBi.id, "
                + "bi.grossValue, "
                + "bi.discount, "
                + "bi.marginValue) "
                + "FROM BillItem bi LEFT JOIN bi.referanceBillItem refBi "
                + "WHERE bi.bill.patientEncounter = :patientEncounter "
                + "AND bi.bill.billTypeAtomic IN :billTypeAtomics "
                + "AND bi.retired = FALSE "
                + "AND bi.bill.retired = FALSE "
                + "AND bi.bill.cancelled = FALSE ";

        Map<String, Object> params = new HashMap<>();
        params.put("billTypeAtomics", billTypes);
        params.put("patientEncounter", patientEncounter);

        if (department != null) {
            jpql += "AND bi.bill.department = :department ";
            params.put("department", department);
        }

        jpql += "ORDER BY bi.bill.createdAt, bi.id";

        List<InpatientPharmacyIssueDTO> result = (List<InpatientPharmacyIssueDTO>) billItemFacade.findLightsByJpql(jpql, params);

        return result != null ? result : new ArrayList<>();
    }

    public String madeNull() {
        patientEncounter = null;
        return "/pharmacy/reports/inpatient_pharmacy_item_list.xhtml?faces-redirect=true";
    }

    public String madeNullIssue() {
        patientEncounter = null;
        bill = null;
        requestIssueRows = null;
        return "/pharmacy/reports/inpatient_pharmacy_requested_item_overview_by_bill?faces-redirect=true";
    }

    public String navigateToInpatientLabItemList() {
        if (patientEncounter == null) {
            JsfUtil.addErrorMessage("No encounter");
            return null;
        }

        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.INWARD_SERVICE_BILL);
        if (showRefundCancelTests) {
            btas.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION);
            btas.add(BillTypeAtomic.INWARD_SERVICE_BILL_REFUND);
        }

        List<BillItem> labBillItems = new ArrayList<>();
        labBillItems = fetchLabBillItems(patientEncounter, btas, showRefundCancelTests);

        labBillItems = labBillItems.stream()
                .filter(bi -> bi.getItem().getClass().equals(Investigation.class))
                .collect(Collectors.toList());

        labBillItemsToPatientEncounterNetTotal = 0.0;
        labBillItemsToPatientEncounter = new ArrayList<>();

        for (BillItem bi : labBillItems) {
            if (showRefundCancelTests || !bi.getBill().isCancelled()) {
                labBillItemsToPatientEncounter.add(bi);
                labBillItemsToPatientEncounterNetTotal += bi.getNetValue();
            }
        }

        return "/inward/reports/inpatient_lab_investigation_item_list?faces-redirect=true";
    }

    public List<BillItem> fetchLabBillItems(PatientEncounter pt, List<BillTypeAtomic> billTypesAtomics) {
        return fetchLabBillItems(pt, billTypesAtomics, false);
    }

    public List<BillItem> fetchLabBillItems(PatientEncounter pt, List<BillTypeAtomic> billTypesAtomics, boolean includeCancelledAndRefunded) {
        String jpql = "select bi "
                + "from BillItem bi "
                + "where bi.bill.retired = false "
                + "and bi.retired = false ";
        if (!includeCancelledAndRefunded) {
            jpql += "and bi.bill.cancelled = false "
                    + "and bi.refunded = false ";
        }
        jpql += "and bi.bill.billTypeAtomic in :billTypesAtomics "
                + "and bi.bill.patientEncounter = :pe ";

        HashMap<String, Object> params = new HashMap<>();
        params.put("pe", pt);
        params.put("billTypesAtomics", billTypesAtomics);

        return billItemFacade.findByJpql(jpql, params);
    }

    public String navigateToInpatientPharmacyItemListForPharmacy() {
        department = sessionController.getLoggedUser().getDepartment();
        patientEncounter = null;
        return "/pharmacy/reports/inpatient_pharmacy_item_list?faces-redirect=true";
    }

    public String navigateToInpatientPharmacyRequestedAndIssuedOverviewInPharmacy() {
        department = sessionController.getLoggedUser().getDepartment();
        patientEncounter = null;
        bill = null;
        requestIssueRows = null;
        return "/pharmacy/reports/inpatient_pharmacy_requested_item_overview_by_bill?faces-redirect=true";
    }

    // TODO(body: retained_name_unbound)
    public void processInpatientPharmacyItemList() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processInpatientPharmacyItemList — see lower::lir's module docs");
    }

    public Double[] fetchRoomValues() {
        HashMap hm = new HashMap();
        String sql = "SELECT"
                + " sum(pr.calculatedRoomCharge),"
                + " sum(pr.discountRoomCharge),"
                + " sum(pr.calculatedMaintainCharge), "
                + " sum(pr.discountMaintainCharge), "
                + " sum(pr.calculatedMoCharge), "
                + " sum(pr.discountMoCharge), "
                + " sum(pr.calculatedNursingCharge), "
                + " sum(pr.discountNursingCharge), "
                + " sum(pr.calculatedLinenCharge), "
                + " sum(pr.discountLinenCharge), "
                + " sum(pr.calculatedAdministrationCharge), "
                + " sum(pr.discountAdministrationCharge), "
                + " sum(pr.calculatedMedicalCareCharge), "
                + " sum(pr.discountMedicalCareCharge) "
                + " FROM PatientRoom pr "
                + " where pr.retired=false"
                //                + " and pr.patientEncounter.paymentFinalized=true
                + " and pr.patientEncounter=:pe ";

        if (admissionType != null) {
            sql = sql + " and pr.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);
        }

        if (paymentMethod != null) {
            sql = sql + " and pr.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }

        if (institution != null) {
            sql = sql + " and pr.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        hm.put("pe", patientEncounter);

        Object obj[] = patientRoomFacade.findAggregateModified(sql, hm, TemporalType.TIMESTAMP);
        if (obj == null) {
            Double[] dbl = new Double[14];
            dbl[0] = 0.0;
            dbl[1] = 0.0;
            dbl[2] = 0.0;
            dbl[3] = 0.0;
            dbl[4] = 0.0;
            dbl[5] = 0.0;
            dbl[6] = 0.0;
            dbl[7] = 0.0;
            dbl[8] = 0.0;
            dbl[9] = 0.0;
            dbl[10] = 0.0;
            dbl[11] = 0.0;
            dbl[12] = 0.0;
            dbl[13] = 0.0;

            return dbl;
        } else {
            return Arrays.copyOf(obj, obj.length, Double[].class);
        }
    }

    public List<Object[]> fetchDoctorPaymentInward() {
        HashMap hm = new HashMap();
        String sql = ((((((("Select b.paidForBillFee.staff.speciality," + " sum(b.paidForBillFee.feeValue) ") + " FROM BillItem b ") + " where b.retired=false ") + " and b.bill.billType=:bType ") + " and b.paidForBillFee.bill.patientEncounter.discharged=true ") + " and(b.paidForBillFee.bill.billType=:refType1 ") + " or b.paidForBillFee.bill.billType=:refType2 )") + " and b.paidForBillFee.bill.patientEncounter=:bhtno ";
        hm.put("bhtno", patientEncounter);
        if (admissionType != null) {
            sql = sql + " and b.bill.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and b.bill.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and b.bill.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        sql += " group by b.paidForBillFee.staff.speciality " + " order by b.paidForBillFee.staff.speciality.name ";
        hm.put("bType", BillType.PaymentBill);
        hm.put("refType1", BillType.InwardBill);
        hm.put("refType2", BillType.InwardProfessional);
        return billFeeFacade.findAggregates(sql, hm, TemporalType.TIMESTAMP);
    }

    public List<Object[]> fetchDoctorPaymentInwardModified() {
        HashMap hm = new HashMap();
        String sql = (((((("Select b.staff.speciality," + " sum(b.feeValue) ") + " FROM BillFee b ") + " where (b.collectedByDoctorAtBilling = false or b.collectedByDoctorAtBilling is null) and b.retired=false ") + " and b.bill.patientEncounter.discharged=true ") + " and(b.bill.billType=:refType1 ") + " or b.bill.billType=:refType2 )") + " and b.bill.patientEncounter=:bhtno ";
        hm.put("bhtno", patientEncounter);
        if (admissionType != null) {
            sql = sql + " and b.bill.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and b.bill.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and b.bill.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        sql += " group by b.staff.speciality " + " order by b.staff.speciality.name ";
        hm.put("refType1", BillType.InwardBill);
        hm.put("refType2", BillType.InwardProfessional);
        return billFeeFacade.findAggregates(sql, hm, TemporalType.TIMESTAMP);
    }

    public void createDoctorPaymentInward() {
        professionals = new ArrayList<>();
        List<Object[]> list = fetchDoctorPaymentInwardModified();
        for (Object[] obj : list) {
            Speciality speciality = (Speciality) obj[0];
            double dbl = (Double) obj[1];

            String1Value2 string1Value2 = new String1Value2();
            string1Value2.setString(speciality.getName());
            string1Value2.setValue1(dbl);

            professionalGross += string1Value2.getValue1();

            professionals.add(string1Value2);

        }
    }

    public void createTimedService() {
        HashMap hm = new HashMap();
        String sql = "SELECT i.item,"
                + " sum(i.serviceValue),"
                + " sum(i.discount) "
                + " FROM PatientItem i "
                + " where i.retired=false "
                + " and i.patientEncounter.discharged=true "
                + " and i.patientEncounter=:bhtno ";
        hm.put("bhtno", patientEncounter);

        if (admissionType != null) {
            sql = sql + " and i.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);

        }

        if (paymentMethod != null) {
            sql = sql + " and i.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }

        if (institution != null) {
            sql = sql + " and i.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }

        sql += " group by i.item "
                + " order by i.item.name";

        List<Object[]> results = billFeeFacade.findAggregates(sql, hm, TemporalType.DATE);

        if (results == null) {
            return;
        }

        timedServices = new ArrayList<>();

        for (Object[] obj : results) {
            String1Value2 row = new String1Value2();
            Item item = (Item) obj[0];
            row.setString(item.getName());
            row.setValue1((double) obj[1]);
            row.setValue2((double) obj[2]);

            timedGross += row.getValue1();
            timedDiscount += row.getValue2();
            timedServices.add(row);
        }
    }

    public void updateBillItemAndBill(Bill bill) {
        bill.setNetTotal(bill.getTotal() - bill.getDiscount());
        billFacade.edit(bill);

        if (bill.getSingleBillItem() != null) {
            bill.getSingleBillItem().setDiscount(bill.getDiscount());
            bill.getSingleBillItem().setNetValue(bill.getSingleBillItem().getGrossValue() - bill.getSingleBillItem().getDiscount());

            billItemFacade.edit(bill.getSingleBillItem());
        }
    }

    public void updateBillItem(BillItem billItem) {
        billItem.setNetValue((billItem.getGrossValue() + billItem.getMarginValue()) - billItem.getDiscount());
        billItemFacade.edit(billItem);
    }

    public void updatePatientBillItem(PatientItem patientItem) {
        patientItemFacade.edit(patientItem);
    }

    public void updateBillFee(BillFee billFee) {
        billFee.setFeeValue((billFee.getFeeGrossValue() + billFee.getFeeMargin()) - billFee.getFeeDiscount());
        billFeeFacade.edit(billFee);
    }

    public Double[] fetchAdmissionFeeValues() {
        Bill b = inwardBeanController.fetchFinalBill(patientEncounter);
        HashMap hm = new HashMap();
        hm.put("inwTp", InwardChargeType.AdmissionFee);
        hm.put("btp", BillType.InwardFinalBill);
        String sql = "SELECT  sum(i.grossValue),"
                + " sum(i.discount),"
                + " sum(i.netValue) "
                + " FROM BillItem i "
                + " where i.retired=false"
                + " and i.inwardChargeType=:inwTp"
                + " and i.bill.billType=:btp "
                + " and i.bill.patientEncounter.discharged=true "
                + " and i.bill.patientEncounter=:bhtno "
                + " and i.bill=:b ";
        hm.put("bhtno", patientEncounter);
        hm.put("b", b);
        if (admissionType != null) {
            sql = sql + " and i.bill.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);

        }

        if (paymentMethod != null) {
            sql = sql + " and i.bill.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }

        if (institution != null) {
            sql = sql + " and i.bill.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }

        Object obj[] = billFeeFacade.findAggregateModified(sql, hm, TemporalType.TIMESTAMP);
//        System.err.println("OBJ " + obj);
        if (obj == null) {
            Double[] dbl = new Double[3];
            dbl[0] = 0.0;
            dbl[1] = 0.0;
            dbl[2] = 0.0;
            return dbl;
        } else {
            return Arrays.copyOf(obj, obj.length, Double[].class);
        }
    }

    public double fetchOutSideFee() {
        HashMap hm = new HashMap();
        hm.put("btp", BillType.InwardOutSideBill);
        String sql = (((("SELECT  sum(i.netTotal)" + " FROM Bill i ") + " where i.retired=false") + " and i.billType=:btp ") + " and i.patientEncounter.discharged=true ") + " and i.patientEncounter=:bhtno ";
        hm.put("bhtno", patientEncounter);
        if (admissionType != null) {
            sql = sql + " and i.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and i.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and i.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        return billFeeFacade.findDoubleByJpql(sql, hm, TemporalType.DATE);
    }

    public double fetchAdmissionFee() {
        HashMap hm = new HashMap();
        String sql = ((("SELECT  sum(i.admissionType.admissionFee)" + " FROM PatientEncounter i ") + " where i.retired=false ") + " and i.discharged=true ") + " and i..bhtno=:bhtno ";
        hm.put("bhtno", patientEncounter);
        if (admissionType != null) {
            sql = sql + " and i.admissionType=:at ";
            hm.put("at", admissionType);
        }
        if (paymentMethod != null) {
            sql = sql + " and i.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }
        if (institution != null) {
            sql = sql + " and i.creditCompany=:cc ";
            hm.put("cc", institution);
        }
        return billFeeFacade.findDoubleByJpql(sql, hm, TemporalType.DATE);
    }

    public Double[] fetchIssue(BillType billType) {
        String sql;
        HashMap hm = new HashMap();
        sql = "SELECT  sum(b.grossValue),"
                + " sum(b.marginValue),"
                + " sum(b.discount),"
                + " sum(b.netValue) "
                + " FROM BillItem b "
                + " WHERE b.retired=false "
                + " and b.bill.billType=:btp "
                + " and b.bill.patientEncounter.discharged=true "
                + " and b.bill.patientEncounter=:pe ";

        if (admissionType != null) {
            sql = sql + " and b.bill.patientEncounter.admissionType=:at ";
            hm.put("at", admissionType);

        }

        if (paymentMethod != null) {
            sql = sql + " and b.bill.patientEncounter.paymentMethod=:bt ";
            hm.put("bt", paymentMethod);
        }

        if (institution != null) {
            sql = sql + " and b.bill.patientEncounter.creditCompany=:cc ";
            hm.put("cc", institution);
        }

        hm.put("pe", patientEncounter);
        hm.put("btp", billType);

        Object obj[] = billFeeFacade.findAggregateModified(sql, hm, TemporalType.TIMESTAMP);
//        System.err.println("OBJ " + obj);
        if (obj == null) {
            Double[] dbl = new Double[4];
            dbl[0] = 0.0;
            dbl[1] = 0.0;
            dbl[2] = 0.0;
            dbl[3] = 0.0;
            return dbl;
        } else {
            return Arrays.copyOf(obj, obj.length, Double[].class);
        }
    }

    public void createInwardService() {
        inwardCharges = new ArrayList<>();
        Double[] dbl = fetchAdmissionFeeValues();
        String2Value4 string1Value3 = new String2Value4();
        string1Value3.setString(InwardChargeType.AdmissionFee.getLabel());
        string1Value3.setValue1(dbl[0]);
        string1Value3.setValue3(dbl[1]);
        string1Value3.setValue4(dbl[2]);
        inwardGross += string1Value3.getValue1();
        inwardDiscount += string1Value3.getValue3();
        inwardNetValue += string1Value3.getValue4();
        inwardCharges.add(string1Value3);

        string1Value3 = new String2Value4();
        dbl = fetchIssue(BillType.PharmacyBhtPre);
        string1Value3.setString(InwardChargeType.Medicine.getLabel());
        string1Value3.setValue1(dbl[0]);
        string1Value3.setValue2(dbl[1]);
        string1Value3.setValue3(dbl[2]);
        string1Value3.setValue4(dbl[3]);
        inwardGross += string1Value3.getValue1();
        inwardMargin += string1Value3.getValue2();
        inwardDiscount += string1Value3.getValue3();
        inwardNetValue += string1Value3.getValue4();
        inwardCharges.add(string1Value3);

        string1Value3 = new String2Value4();
        dbl = fetchIssue(BillType.StoreBhtPre);
        string1Value3.setString(InwardChargeType.GeneralIssuing.getLabel());
        string1Value3.setValue1(dbl[0]);
        string1Value3.setValue2(dbl[1]);
        string1Value3.setValue3(dbl[2]);
        string1Value3.setValue4(dbl[3]);
        inwardGross += string1Value3.getValue1();
        inwardMargin += string1Value3.getValue2();
        inwardDiscount += string1Value3.getValue3();
        inwardNetValue += string1Value3.getValue4();
        inwardCharges.add(string1Value3);

        string1Value3 = new String2Value4();
        string1Value3.setString("Out Side Charges : ");
        string1Value3.setValue1(fetchOutSideFee());
        string1Value3.setValue4(string1Value3.getValue1());
        inwardGross += string1Value3.getValue1();
        inwardNetValue += string1Value3.getValue1();
        inwardCharges.add(string1Value3);
    }

    public void createOpdServiceWithoutPro() {
        String sql;
        Map m = new HashMap();
        sql = "select bf.billItem.item.category, "
                + " sum(bf.feeDiscount),"
                + " sum(bf.feeMargin),"
                + " sum(bf.feeGrossValue),"
                + " sum(bf.feeValue)"
                + " from BillFee bf "
                + " where bf.retired=false "
                + " and bf.bill.patientEncounter.discharged=true "
                + " and bf.billItem.retired=false "
                + " and bf.fee.feeType!=:ftp "
                + " and bf.bill.patientEncounter=:bhtno ";

        m.put("ftp", FeeType.Staff);
        m.put("billType", BillType.InwardBill);
        m.put("bhtno", patientEncounter);
        sql = sql + " and bf.bill.billType=:billType ";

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
        List<Object[]> results = billFeeFacade.findAggregates(sql, m);

        ////// // System.out.println("results = " + results);
//        PatientEncounter pe = new PatientEncounter();
//        pe.getAdmissionType();
        if (results == null) {
            return;
        }

        opdServices = new ArrayList<>();

        for (Object[] objs : results) {

            OpdService row = new OpdService();

            row.setCategory((Category) objs[0]);
            row.setDiscount((Double) objs[1]);
            row.setMargin((Double) objs[2]);
            row.setGrossValue((Double) objs[3]);
            row.setNetValue((Double) objs[4]);

            opdSrviceGross += row.getGrossValue();
            opdServiceMargin += row.getMargin();
            opdServiceDiscount += row.getDiscount();
            opdNetTotal += row.getNetValue();

            opdServices.add(row);

        }
    }

    public List<BillItem> createCreditPayment(PatientEncounter pe) {
        String sql;
        Map m = new HashMap();
        sql = (("SELECT bi FROM BillItem bi " + " WHERE bi.retired=false ") + " and bi.bill.billType=:bty") + " and bi.patientEncounter=:bhtno";
        m.put("bty", BillType.CashRecieveBill);
        m.put("bhtno", pe);
        creditPayment = billItemFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
        return creditPayment;
    }

    public List<Bill> createPaidByPatient(PatientEncounter pe) {
        String sql;
        Map m = new HashMap();
        sql = (("SELECT b FROM Bill b " + " WHERE b.retired=false ") + " and b.billType=:bty") + " and b.patientEncounter=:bhtno";
        m.put("bty", BillType.InwardPaymentBill);
        m.put("bhtno", pe);
        paidbyPatientBillList = billFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
        return paidbyPatientBillList;
    }

    public void createOpdServiceWithoutPro2() {
        String sql;
        Map m = new HashMap();
        sql = "select bi.item.category, "
                + " sum(bi.discount),"
                + " sum(bi.marginValue),"
                + " sum(bi.grossValue),"
                + " sum(bi.netValue)"
                + " from BillItem bi join BillFee bf on bi.id=bf.billItem.id "
                + " where bi.bill.patientEncounter.discharged=true "
                + " and bi.retired=false "
                + " and bi.bill.retired=false "
                + " and bi.bill.patientEncounter=:bhtno "
                + " and bf.retired=false "
                + " and bf.fee.feeType!=:ftp ";

        m.put("ftp", FeeType.Staff);
        m.put("billType", BillType.InwardBill);
        m.put("bhtno", patientEncounter);
        sql = sql + " and bi.bill.billType=:billType ";

        if (admissionType != null) {
            sql = sql + " and bi.bill.patientEncounter.admissionType=:at ";
            m.put("at", admissionType);

        }

        if (paymentMethod != null) {
            sql = sql + " and bi.bill.patientEncounter.paymentMethod=:bt ";
            m.put("bt", paymentMethod);
        }

        if (institution != null) {
            sql = sql + " and bi.bill.patientEncounter.creditCompany=:cc ";
            m.put("cc", institution);
        }

        sql = sql + " group by bi.item.category "
                + " order by bi.item.category.name";
        List<Object[]> results = billFeeFacade.findAggregates(sql, m, TemporalType.DATE);

        if (results == null) {
            return;
        }

        opdServices = new ArrayList<>();

        for (Object[] objs : results) {

            OpdService row = new OpdService();
            row.setCategory((Category) objs[0]);
            row.setDiscount((double) objs[1]);
            row.setMargin((double) objs[2]);
            row.setGrossValue((double) objs[3]);
            row.setNetValue((double) objs[4]);

            opdSrviceGross += row.getGrossValue();
            opdServiceMargin += row.getMargin();
            opdServiceDiscount += row.getDiscount();

            opdServices.add(row);

        }
    }

    public void createRoomTable() {
        roomChargeInwards = new ArrayList<>();

        Double[] dbl = fetchRoomValues();

        RoomChargeInward row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.RoomCharges);

        row.setCalculated(dbl[0]);
        row.setDiscount(dbl[1]);
//        row.setAddition(fetchPatientRoom_RoomAddition());
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomAddition += row.getAddition();
        roomChargeInwards.add(row);
        ///////////////
        row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.MaintainCharges);
        row.setCalculated(dbl[2]);
        row.setDiscount(dbl[3]);
//        row.setAddition(fetchPatientRoom_MaintainAddition());
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomAddition += row.getAddition();
        roomChargeInwards.add(row);
        ///////////////
        row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.MOCharges);
        row.setCalculated(dbl[4]);
        row.setDiscount(dbl[5]);
//        row.setAddition(fetchPatientRoom_MoAddition());
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomAddition += row.getAddition();
        roomChargeInwards.add(row);
        ///////////////
        row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.NursingCharges);
        row.setCalculated(dbl[6]);
        row.setDiscount(dbl[7]);
//        row.setAddition(fetchPatientRoom_NursingAddition());
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomAddition += row.getAddition();
        roomChargeInwards.add(row);
        ///////////////
        row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.LinenCharges);
        row.setCalculated(dbl[8]);
        row.setDiscount(dbl[9]);
//        row.setAddition(fetchPatientRoom_LinenAddition());
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomAddition += row.getAddition();
        roomChargeInwards.add(row);
        ///////////////
        row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.AdministrationCharge);
        row.setCalculated(dbl[10]);
        row.setDiscount(dbl[11]);
//        row.setAddition(fetchPatientRoom_AdminAddition());
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomAddition += row.getAddition();
        roomChargeInwards.add(row);
        ///////////////
        row = new RoomChargeInward();
        row.setInwardChargeType(InwardChargeType.MedicalCareICU);
        row.setCalculated(dbl[12]);
        row.setDiscount(dbl[13]);
//        row.setAddition(fetchPatientRoom_MedicalAddition());
        roomGross += row.getCalculated();
        roomDiscount += row.getDiscount();
        roomAddition += row.getAddition();
        roomChargeInwards.add(row);
        ///////////////
    }

    public void makeNull() {
        opdSrviceGross = 0;
        opdServiceMargin = 0;
        opdServiceDiscount = 0;
        opdNetTotal = 0;
        roomGross = 0;
        roomDiscount = 0;
        roomAddition = 0;
        finalBill = null;
        timedGross = 0;
        timedDiscount = 0;
        professionalGross = 0;
        inwardGross = 0;
        inwardMargin = 0;
        inwardDiscount = 0;
        inwardNetValue = 0;
    }

    public void selectLitener() {
        if (patientEncounter == null) {
            return;
        }
        bill = patientEncounter.getFinalBill();
    }

    public double calTotalCreditCompany(List<BillItem> list) {
        if (list == null) {
            return 0;
        }
        double dbl = 0;
        for (BillItem bi : list) {

            dbl += bi.getNetValue();
        }

        return dbl;
    }

    public double calPaidbyPatient(List<Bill> lst) {
        if (lst == null) {
            return 0.0;
        }
        double dbl = 0.0;
        for (Bill b : lst) {
            dbl += b.getNetTotal();
        }
        return dbl;
    }

    public void process() {
        Date startTime = new Date();

        makeNull();

        createOpdServiceWithoutPro();
        createRoomTable();
        createDoctorPaymentInward();
        createTimedService();
        createInwardService();
        paidbyPatientBillList = createPaidByPatient(getPatientEncounter());
        paidbyPatientTotalValue = calPaidbyPatient(paidbyPatientBillList);

        creditPayment = createCreditPayment(getPatientEncounter());
        creditPaymentTotalValue = calTotalCreditCompany(creditPayment);

        finalBill = inwardBeanController.fetchFinalBill(patientEncounter);
        calTotal();
    }

    public void calTotal() {
        total = 0;
        discount = 0;
        netTotal = 0;
        total = ((((((opdSrviceGross + opdServiceMargin) + roomGross) + roomAddition) + timedGross) + professionalGross) + inwardGross) + inwardMargin;
        discount = ((opdServiceDiscount + roomDiscount) + timedDiscount) + inwardDiscount;
        netTotal = ((((((opdNetTotal + roomGross) + roomAddition) - roomDiscount) + timedGross) - timedDiscount) + professionalGross) + inwardNetValue;
    }

    public void process2() {
        makeNull();

        createOpdServiceWithoutPro2();
        createRoomTable();
        createDoctorPaymentInward();
        createTimedService();
        createInwardService();
        finalBill = inwardBeanController.fetchFinalBill(patientEncounter);
    }

    public void createAllRooms() {
        HashMap m = new HashMap();
        String sql = ((("SELECT pr FROM PatientRoom pr " + " where pr.retired=false ") + " and pr.patientEncounter.paymentFinalized=true ") + " and pr.patientEncounter.dateOfDischarge between :fd and :td ") + " and pr.patientEncounter.discharged=true ";
        if (getReportKeyWord().getAdmissionType() != null) {
            sql = sql + " and pr.patientEncounter.admissionType=:at ";
            m.put("at", getReportKeyWord().getAdmissionType());
        }
        if (getReportKeyWord().getPaymentMethod() != null) {
            sql = sql + " and pr.patientEncounter.paymentMethod=:bt ";
            m.put("bt", getReportKeyWord().getPaymentMethod());
        }
        if (getReportKeyWord().getInstitution() != null) {
            sql = sql + " and pr.patientEncounter.creditCompany=:cc ";
            m.put("cc", getReportKeyWord().getInstitution());
        }
        if (getReportKeyWord().getPatientEncounter() != null) {
            sql = sql + " and pr.patientEncounter=:pe ";
            m.put("pe", getReportKeyWord().getPatientEncounter());
        }
        sql += " order by pr.patientEncounter.bhtNo ";
        m.put("fd", getReportKeyWord().getFromDate());
        m.put("td", getReportKeyWord().getToDate());
        patientRooms = patientRoomFacade.findByJpql(sql, m, TemporalType.TIMESTAMP);
    }

    public void fetchIssueBill() {
        issueBills = new ArrayList<>();
        bill = null;
        requestIssueRows = null;
        if (getPatientEncounter() == null) {
            JsfUtil.addErrorMessage("No Patient Encounter");
            return;
        }
        if (department == null) {
            JsfUtil.addErrorMessage("No Department selected");
            return;
        }
        String jpql;
        HashMap hm = new HashMap();
        jpql = ((((("select b from Bill b " + "where b.patientEncounter=:pe ") + "and b.billType=:bTp ") + "and b.billTypeAtomic=:bta ") + "and b.retired=false ") + "and b.cancelled=false ") + "and  b.toDepartment=:toDep";
        hm.put("pe", getPatientEncounter());
        hm.put("toDep", department);
        hm.put("bTp", BillType.InwardPharmacyRequest);
        hm.put("bta", BillTypeAtomic.REQUEST_MEDICINE_INWARD);
        issueBills = getBillFacade().findByJpql(jpql, hm);
    }

    public List<Bill> getBHTIssudBills(Bill b) {
        String sql = ("Select b From Bill b where b.retired=false " + " and b.billType=:btp ") + " and b.referenceBill=:ref ";
        HashMap hm = new HashMap();
        hm.put("ref", b);
        hm.put("btp", BillType.PharmacyBhtPre);
        return getBillFacade().findByJpql(sql, hm);
    }

    public List<Bill> getReturnAndCancelBHTIssueBills(Bill b) {
        String sql = ("Select b From Bill b where b.retired=false " + " and b.billTypeAtomic IN :btp ") + " and b.referenceBill=:ref ";
        HashMap hm = new HashMap();
        hm.put("ref", b);
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN);
        btas.add(BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION);
        hm.put("btp", btas);
        return getBillFacade().findByJpql(sql, hm);
    }

    public void processRequestIssueRows() {
        requestIssueRows = new ArrayList<>();
        requestIssueSummaryBills = new ArrayList<>();
        if (bill == null) {
            return;
        }
        List<BillItem> requestedItems = billService.fetchBillItems(bill);

        String issuedJpql = "select bi from BillItem bi "
                + " where bi.bill.referenceBill=:ref "
                + " and bi.bill.billType=:btp "
                + " and bi.bill.retired=false "
                + " and (bi.retired is null or bi.retired=false) "
                + " order by bi.bill.id, bi.id";
        HashMap<String, Object> issuedParams = new HashMap<>();
        issuedParams.put("ref", bill);
        issuedParams.put("btp", BillType.PharmacyBhtPre);
        List<BillItem> issuedItems = billItemFacade.findByJpql(issuedJpql, issuedParams);

        String reverseJpql = "select bi from BillItem bi "
                + " where bi.bill.billTypeAtomic in :btas "
                + " and bi.bill.retired=false "
                + " and bi.bill.cancelled=false "
                + " and (bi.retired is null or bi.retired=false) "
                + " and bi.referanceBillItem.bill.referenceBill=:ref";
        HashMap<String, Object> reverseParams = new HashMap<>();
        reverseParams.put("ref", bill);
        // DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION: request-issue cancellations made from the
        // inward cancel page before #24679; the referenceBill join limits it to this request.
        reverseParams.put("btas", Arrays.asList(
                BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN,
                BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_CANCELLATION,
                BillTypeAtomic.DIRECT_ISSUE_INWARD_MEDICINE_CANCELLATION));
        List<BillItem> reverseItems = billItemFacade.findByJpql(reverseJpql, reverseParams);

        Map<Long, Double> returnedByIssuedId = new HashMap<>();
        Map<Long, Double> cancelledByIssuedId = new HashMap<>();
        for (BillItem ri : reverseItems) {
            Long issuedId = ri.getReferanceBillItem().getId();
            if (ri.getBill().getBillTypeAtomic() == BillTypeAtomic.ISSUE_MEDICINE_ON_REQUEST_INWARD_RETURN) {
                returnedByIssuedId.merge(issuedId, absQty(ri), Double::sum);
            } else {
                cancelledByIssuedId.merge(issuedId, absQty(ri), Double::sum);
            }
        }

        Map<Long, List<BillItem>> issuedByRequestedId = new LinkedHashMap<>();
        for (BillItem req : requestedItems) {
            issuedByRequestedId.put(req.getId(), new ArrayList<>());
        }
        List<BillItem> unlinkedIssuedItems = new ArrayList<>();
        for (BillItem iss : issuedItems) {
            BillItem ref = iss.getReferanceBillItem();
            List<BillItem> group = ref == null ? null : issuedByRequestedId.get(ref.getId());
            if (group == null) {
                unlinkedIssuedItems.add(iss);
            } else {
                group.add(iss);
            }
        }

        int serial = 0;
        for (BillItem req : requestedItems) {
            serial++;
            List<BillItem> group = issuedByRequestedId.get(req.getId());
            if (group.isEmpty()) {
                requestIssueRows.add(new RequestIssueRow(serial, req, absQty(req), true, null, 0.0, 0.0, 0.0));
                continue;
            }
            boolean first = true;
            for (BillItem iss : group) {
                requestIssueRows.add(new RequestIssueRow(serial, req, absQty(req), first, iss, absQty(iss),
                        returnedByIssuedId.getOrDefault(iss.getId(), 0.0),
                        cancelledByIssuedId.getOrDefault(iss.getId(), 0.0)));
                first = false;
            }
        }
        for (BillItem iss : unlinkedIssuedItems) {
            requestIssueRows.add(new RequestIssueRow(null, null, null, false, iss, absQty(iss),
                    returnedByIssuedId.getOrDefault(iss.getId(), 0.0),
                    cancelledByIssuedId.getOrDefault(iss.getId(), 0.0)));
        }

        // Issue bills in order, each followed by its own returns/cancellations.
        Map<Bill, List<Bill>> reverseBillsByIssueBill = new LinkedHashMap<>();
        for (BillItem iss : issuedItems) {
            reverseBillsByIssueBill.putIfAbsent(iss.getBill(), new ArrayList<>());
        }
        for (BillItem ri : reverseItems) {
            List<Bill> reverseBills = reverseBillsByIssueBill.get(ri.getReferanceBillItem().getBill());
            if (reverseBills != null && !reverseBills.contains(ri.getBill())) {
                reverseBills.add(ri.getBill());
            }
        }
        for (Map.Entry<Bill, List<Bill>> e : reverseBillsByIssueBill.entrySet()) {
            requestIssueSummaryBills.add(e.getKey());
            requestIssueSummaryBills.addAll(e.getValue());
        }
    }

    private double absQty(BillItem bi) {
        if (bi.getPharmaceuticalBillItem() != null) {
            return Math.abs(bi.getPharmaceuticalBillItem().getQty());
        }
        return Math.abs(bi.getQty() == null ? 0.0 : bi.getQty());
    }

    public boolean isShowRefundCancelTests() {
        return showRefundCancelTests;
    }

    public void setShowRefundCancelTests(boolean showRefundCancelTests) {
        this.showRefundCancelTests = showRefundCancelTests;
    }

    public List<RequestIssueRow> getRequestIssueRows() {
        return requestIssueRows;
    }

    public List<Bill> getRequestIssueSummaryBills() {
        return requestIssueSummaryBills;
    }

    public List<String1Value2> getTimedServices() {
        return timedServices;
    }

    public void setTimedServices(List<String1Value2> timedServices) {
        this.timedServices = timedServices;
    }

    public List<RoomChargeInward> getRoomChargeInwards() {
        return roomChargeInwards;
    }

    public void setRoomChargeInwards(List<RoomChargeInward> roomChargeInwards) {
        this.roomChargeInwards = roomChargeInwards;
    }

    public AdmissionType getAdmissionType() {
        return admissionType;
    }

    public void setAdmissionType(AdmissionType admissionType) {
        this.admissionType = admissionType;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public List<OpdService> getOpdServices() {
        return opdServices;
    }

    public void setOpdServices(List<OpdService> opdServices) {
        this.opdServices = opdServices;
    }

    public List<String1Value2> getProfessionals() {
        return professionals;
    }

    public void setProfessionals(List<String1Value2> professionals) {
        this.professionals = professionals;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    public List<String2Value4> getInwardCharges() {
        return inwardCharges;
    }

    public void setInwardCharges(List<String2Value4> inwardCharges) {
        this.inwardCharges = inwardCharges;
    }

    public PatientRoomFacade getPatientRoomFacade() {
        return patientRoomFacade;
    }

    public void setPatientRoomFacade(PatientRoomFacade patientRoomFacade) {
        this.patientRoomFacade = patientRoomFacade;
    }

    public double getOpdSrviceGross() {
        return opdSrviceGross;
    }

    public void setOpdSrviceGross(double opdSrviceGross) {
        this.opdSrviceGross = opdSrviceGross;
    }

    public double getOpdServiceMargin() {
        return opdServiceMargin;
    }

    public void setOpdServiceMargin(double opdServiceMargin) {
        this.opdServiceMargin = opdServiceMargin;
    }

    public double getOpdServiceDiscount() {
        return opdServiceDiscount;
    }

    public void setOpdServiceDiscount(double opdServiceDiscount) {
        this.opdServiceDiscount = opdServiceDiscount;
    }

    public double getRoomGross() {
        return roomGross;
    }

    public void setRoomGross(double roomGross) {
        this.roomGross = roomGross;
    }

    public double getRoomDiscount() {
        return roomDiscount;
    }

    public void setRoomDiscount(double roomDiscount) {
        this.roomDiscount = roomDiscount;
    }

    public double getTimedGross() {
        return timedGross;
    }

    public void setTimedGross(double timedGross) {
        this.timedGross = timedGross;
    }

    public double getTimedDiscount() {
        return timedDiscount;
    }

    public void setTimedDiscount(double timedDiscount) {
        this.timedDiscount = timedDiscount;
    }

    public double getProfessionalGross() {
        return professionalGross;
    }

    public void setProfessionalGross(double professionalGross) {
        this.professionalGross = professionalGross;
    }

    public double getInwardGross() {
        return inwardGross;
    }

    public void setInwardGross(double inwardGross) {
        this.inwardGross = inwardGross;
    }

    public double getInwardMargin() {
        return inwardMargin;
    }

    public void setInwardMargin(double inwardMargin) {
        this.inwardMargin = inwardMargin;
    }

    public double getInwardDiscount() {
        return inwardDiscount;
    }

    public void setInwardDiscount(double inwardDiscount) {
        this.inwardDiscount = inwardDiscount;
    }

    public double getOpdNetTotal() {
        return opdNetTotal;
    }

    public void setOpdNetTotal(double opdNetTotal) {
        this.opdNetTotal = opdNetTotal;
    }

    public List<BillItem> getCreditPayment() {
        return creditPayment;
    }

    public void setCreditPayment(List<BillItem> creditPayment) {
        this.creditPayment = creditPayment;
    }

    public double getCreditPaymentTotalValue() {
        return creditPaymentTotalValue;
    }

    public void setCreditPaymentTotalValue(double creditPaymentTotalValue) {
        this.creditPaymentTotalValue = creditPaymentTotalValue;
    }

    public List<Bill> getPaidbyPatientBillList() {
        return paidbyPatientBillList;
    }

    public void setPaidbyPatientBillList(List<Bill> paidbyPatientBillList) {
        this.paidbyPatientBillList = paidbyPatientBillList;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public double getPaidbyPatientTotalValue() {
        return paidbyPatientTotalValue;
    }

    public void setPaidbyPatientTotalValue(double paidbyPatientTotalValue) {
        this.paidbyPatientTotalValue = paidbyPatientTotalValue;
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

    public List<PatientRoom> getPatientRooms() {
        return patientRooms;
    }

    public void setPatientRooms(List<PatientRoom> patientRooms) {
        this.patientRooms = patientRooms;
    }

    public List<BillItem> getPharmacyIssueBillItemsToPatientEncounter() {
        return pharmacyIssueBillItemsToPatientEncounter;
    }

    public void setPharmacyIssueBillItemsToPatientEncounter(List<BillItem> pharmacyIssueBillItemsToPatientEncounter) {
        this.pharmacyIssueBillItemsToPatientEncounter = pharmacyIssueBillItemsToPatientEncounter;
    }

    public double getPharmacyIssueBillItemsToPatientEncounterNetTotal() {
        return pharmacyIssueBillItemsToPatientEncounterNetTotal;
    }

    public void setPharmacyIssueBillItemsToPatientEncounterNetTotal(double pharmacyIssueBillItemsToPatientEncounterNetTotal) {
        this.pharmacyIssueBillItemsToPatientEncounterNetTotal = pharmacyIssueBillItemsToPatientEncounterNetTotal;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Patient getPatient() {
        return patient;
    }

    public void setPatient(Patient patient) {
        this.patient = patient;
    }

    public List<BillItem> getLabBillItemsToPatientEncounter() {
        return labBillItemsToPatientEncounter;
    }

    public void setLabBillItemsToPatientEncounter(List<BillItem> labBillItemsToPatientEncounter) {
        this.labBillItemsToPatientEncounter = labBillItemsToPatientEncounter;
    }

    public double getLabBillItemsToPatientEncounterNetTotal() {
        return labBillItemsToPatientEncounterNetTotal;
    }

    public void setLabBillItemsToPatientEncounterNetTotal(double labBillItemsToPatientEncounterNetTotal) {
        this.labBillItemsToPatientEncounterNetTotal = labBillItemsToPatientEncounterNetTotal;
    }

    public List<Bill> getIssueBills() {
        return issueBills;
    }

    public void setIssueBills(List<Bill> issueBills) {
        this.issueBills = issueBills;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public Bill getBill() {
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public Bill getFinalBill() {
        return finalBill;
    }

    public void setFinalBill(Bill finalBill) {
        this.finalBill = finalBill;
    }

    public double getRoomAddition() {
        return roomAddition;
    }

    public void setRoomAddition(double roomAddition) {
        this.roomAddition = roomAddition;
    }

    public InwardBeanController getInwardBeanController() {
        return inwardBeanController;
    }

    public void setInwardBeanController(InwardBeanController inwardBeanController) {
        this.inwardBeanController = inwardBeanController;
    }

    public double getInwardNetValue() {
        return inwardNetValue;
    }

    public void setInwardNetValue(double inwardNetValue) {
        this.inwardNetValue = inwardNetValue;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public PatientItemFacade getPatientItemFacade() {
        return patientItemFacade;
    }

    public void setPatientItemFacade(PatientItemFacade patientItemFacade) {
        this.patientItemFacade = patientItemFacade;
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

    public List<InpatientPharmacyIssueDTO> getPharmacyIssueDtosToPatientEncounter() {
        return pharmacyIssueDtosToPatientEncounter;
    }

    public void setPharmacyIssueDtosToPatientEncounter(List<InpatientPharmacyIssueDTO> pharmacyIssueDtosToPatientEncounter) {
        this.pharmacyIssueDtosToPatientEncounter = pharmacyIssueDtosToPatientEncounter;
    }

    public double getPharmacyIssueDtosToPatientEncounterNetTotal() {
        return pharmacyIssueDtosToPatientEncounterNetTotal;
    }

    public void setPharmacyIssueDtosToPatientEncounterNetTotal(double pharmacyIssueDtosToPatientEncounterNetTotal) {
        this.pharmacyIssueDtosToPatientEncounterNetTotal = pharmacyIssueDtosToPatientEncounterNetTotal;
    }

    public double getPharmacyIssueDtosToPatientEncounterGrossTotal() {
        return pharmacyIssueDtosToPatientEncounterGrossTotal;
    }

    public void setPharmacyIssueDtosToPatientEncounterGrossTotal(double pharmacyIssueDtosToPatientEncounterGrossTotal) {
        this.pharmacyIssueDtosToPatientEncounterGrossTotal = pharmacyIssueDtosToPatientEncounterGrossTotal;
    }

    public double getPharmacyIssueDtosToPatientEncounterDiscountTotal() {
        return pharmacyIssueDtosToPatientEncounterDiscountTotal;
    }

    public void setPharmacyIssueDtosToPatientEncounterDiscountTotal(double pharmacyIssueDtosToPatientEncounterDiscountTotal) {
        this.pharmacyIssueDtosToPatientEncounterDiscountTotal = pharmacyIssueDtosToPatientEncounterDiscountTotal;
    }

    public double getPharmacyIssueDtosToPatientEncounterServiceChargeTotal() {
        return pharmacyIssueDtosToPatientEncounterServiceChargeTotal;
    }

    public void setPharmacyIssueDtosToPatientEncounterServiceChargeTotal(double pharmacyIssueDtosToPatientEncounterServiceChargeTotal) {
        this.pharmacyIssueDtosToPatientEncounterServiceChargeTotal = pharmacyIssueDtosToPatientEncounterServiceChargeTotal;
    }

    public List<InpatientPharmacyNetSummaryDTO> getPharmacyNetSummaryDtosToPatientEncounter() {
        return pharmacyNetSummaryDtosToPatientEncounter;
    }

    public void setPharmacyNetSummaryDtosToPatientEncounter(List<InpatientPharmacyNetSummaryDTO> pharmacyNetSummaryDtosToPatientEncounter) {
        this.pharmacyNetSummaryDtosToPatientEncounter = pharmacyNetSummaryDtosToPatientEncounter;
    }

    public double getPharmacyNetSummaryDtosToPatientEncounterNetTotal() {
        return pharmacyNetSummaryDtosToPatientEncounterNetTotal;
    }

    public void setPharmacyNetSummaryDtosToPatientEncounterNetTotal(double pharmacyNetSummaryDtosToPatientEncounterNetTotal) {
        this.pharmacyNetSummaryDtosToPatientEncounterNetTotal = pharmacyNetSummaryDtosToPatientEncounterNetTotal;
    }

    public List<InpatientServiceIssueDTO> getServiceIssueDtosToPatientEncounter() {
        return serviceIssueDtosToPatientEncounter;
    }

    public void setServiceIssueDtosToPatientEncounter(List<InpatientServiceIssueDTO> serviceIssueDtosToPatientEncounter) {
        this.serviceIssueDtosToPatientEncounter = serviceIssueDtosToPatientEncounter;
    }

    public double getServiceIssueDtosToPatientEncounterNetTotal() {
        return serviceIssueDtosToPatientEncounterNetTotal;
    }

    public void setServiceIssueDtosToPatientEncounterNetTotal(double serviceIssueDtosToPatientEncounterNetTotal) {
        this.serviceIssueDtosToPatientEncounterNetTotal = serviceIssueDtosToPatientEncounterNetTotal;
    }

    public List<BillListReportDTO> getServiceBillDtosToPatientEncounter() {
        return serviceBillDtosToPatientEncounter;
    }

    public void setServiceBillDtosToPatientEncounter(List<BillListReportDTO> serviceBillDtosToPatientEncounter) {
        this.serviceBillDtosToPatientEncounter = serviceBillDtosToPatientEncounter;
    }

    public double getServiceBillDtosToPatientEncounterNetTotal() {
        return serviceBillDtosToPatientEncounterNetTotal;
    }

    public void setServiceBillDtosToPatientEncounterNetTotal(double serviceBillDtosToPatientEncounterNetTotal) {
        this.serviceBillDtosToPatientEncounterNetTotal = serviceBillDtosToPatientEncounterNetTotal;
    }

    public List<BillListReportDTO> getPaymentBillDtosToPatientEncounter() {
        return paymentBillDtosToPatientEncounter;
    }

    public void setPaymentBillDtosToPatientEncounter(List<BillListReportDTO> paymentBillDtosToPatientEncounter) {
        this.paymentBillDtosToPatientEncounter = paymentBillDtosToPatientEncounter;
    }

    public double getPaymentBillDtosToPatientEncounterNetTotal() {
        return paymentBillDtosToPatientEncounterNetTotal;
    }

    public void setPaymentBillDtosToPatientEncounterNetTotal(double paymentBillDtosToPatientEncounterNetTotal) {
        this.paymentBillDtosToPatientEncounterNetTotal = paymentBillDtosToPatientEncounterNetTotal;
    }

    public List<BillListReportDTO> getPaymentBillDtosForDepartment() {
        return paymentBillDtosForDepartment;
    }

    public void setPaymentBillDtosForDepartment(List<BillListReportDTO> paymentBillDtosForDepartment) {
        this.paymentBillDtosForDepartment = paymentBillDtosForDepartment;
    }

    public double getPaymentBillDtosForDepartmentNetTotal() {
        return paymentBillDtosForDepartmentNetTotal;
    }

    public void setPaymentBillDtosForDepartmentNetTotal(double paymentBillDtosForDepartmentNetTotal) {
        this.paymentBillDtosForDepartmentNetTotal = paymentBillDtosForDepartmentNetTotal;
    }

    public List<InwardProfessionalPaymentAdmissionGroupDTO> getProfessionalPaymentReportGroups() {
        return professionalPaymentReportGroups;
    }

    public void setProfessionalPaymentReportGroups(List<InwardProfessionalPaymentAdmissionGroupDTO> professionalPaymentReportGroups) {
        this.professionalPaymentReportGroups = professionalPaymentReportGroups;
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
            toDate = CommonFunctions.getEndOfDay(new Date());
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public String getBhtNoFilter() {
        return bhtNoFilter;
    }

    public void setBhtNoFilter(String bhtNoFilter) {
        this.bhtNoFilter = bhtNoFilter;
    }

    public String getPatientNameFilter() {
        return patientNameFilter;
    }

    public void setPatientNameFilter(String patientNameFilter) {
        this.patientNameFilter = patientNameFilter;
    }

    public String getProfessionalPaymentReportType() {
        return professionalPaymentReportType;
    }

    public void setProfessionalPaymentReportType(String professionalPaymentReportType) {
        this.professionalPaymentReportType = professionalPaymentReportType;
    }

    public String getProfessionalPaymentSearchMode() {
        return professionalPaymentSearchMode;
    }

    public void setProfessionalPaymentSearchMode(String professionalPaymentSearchMode) {
        this.professionalPaymentSearchMode = professionalPaymentSearchMode;
    }

    public String getProfessionalPaymentDateBasis() {
        return professionalPaymentDateBasis;
    }

    public void setProfessionalPaymentDateBasis(String professionalPaymentDateBasis) {
        this.professionalPaymentDateBasis = professionalPaymentDateBasis;
    }

    public Institution getProfessionalPaymentInstitution() {
        return professionalPaymentInstitution;
    }

    public void setProfessionalPaymentInstitution(Institution professionalPaymentInstitution) {
        this.professionalPaymentInstitution = professionalPaymentInstitution;
    }

    public Institution getProfessionalPaymentSite() {
        return professionalPaymentSite;
    }

    public void setProfessionalPaymentSite(Institution professionalPaymentSite) {
        this.professionalPaymentSite = professionalPaymentSite;
    }

    public Department getProfessionalPaymentDepartment() {
        return professionalPaymentDepartment;
    }

    public void setProfessionalPaymentDepartment(Department professionalPaymentDepartment) {
        this.professionalPaymentDepartment = professionalPaymentDepartment;
    }

    public AdmissionType getProfessionalPaymentAdmissionType() {
        return professionalPaymentAdmissionType;
    }

    public void setProfessionalPaymentAdmissionType(AdmissionType professionalPaymentAdmissionType) {
        this.professionalPaymentAdmissionType = professionalPaymentAdmissionType;
    }

    public PatientEncounter getAdmissionFromForProfessionalPaymentReport() {
        return admissionFromForProfessionalPaymentReport;
    }

    public void setAdmissionFromForProfessionalPaymentReport(PatientEncounter admissionFromForProfessionalPaymentReport) {
        this.admissionFromForProfessionalPaymentReport = admissionFromForProfessionalPaymentReport;
    }

    public PatientEncounter getAdmissionToForProfessionalPaymentReport() {
        return admissionToForProfessionalPaymentReport;
    }

    public void setAdmissionToForProfessionalPaymentReport(PatientEncounter admissionToForProfessionalPaymentReport) {
        this.admissionToForProfessionalPaymentReport = admissionToForProfessionalPaymentReport;
    }

    public boolean isOnlyAdmissionsWithoutProfessionalFees() {
        return onlyAdmissionsWithoutProfessionalFees;
    }

    public void setOnlyAdmissionsWithoutProfessionalFees(boolean onlyAdmissionsWithoutProfessionalFees) {
        this.onlyAdmissionsWithoutProfessionalFees = onlyAdmissionsWithoutProfessionalFees;
    }

    public static class RequestIssueRow implements Serializable {

        public RequestIssueRow(Integer serialNo, BillItem requestedBillItem, Double requestedQty, boolean firstRowOfRequestedItem, BillItem issuedBillItem, double issuedQty, double returnedQty, double cancelledQty) {
            this.serialNo = serialNo;
            this.requestedBillItem = requestedBillItem;
            this.requestedQty = requestedQty;
            this.firstRowOfRequestedItem = firstRowOfRequestedItem;
            this.issuedBillItem = issuedBillItem;
            this.issuedQty = issuedQty;
            this.returnedQty = returnedQty;
            this.cancelledQty = cancelledQty;
        }
        private static final long serialVersionUID = 1L;
        private final Integer serialNo;
        private final BillItem requestedBillItem;
        private final Double requestedQty;
        private final boolean firstRowOfRequestedItem;
        private final BillItem issuedBillItem;
        private final double issuedQty;
        private final double returnedQty;
        private final double cancelledQty;

        public Integer getSerialNo() {
            return serialNo;
        }

        public BillItem getRequestedBillItem() {
            return requestedBillItem;
        }

        public Double getRequestedQty() {
            return requestedQty;
        }

        public boolean isFirstRowOfRequestedItem() {
            return firstRowOfRequestedItem;
        }

        public BillItem getIssuedBillItem() {
            return issuedBillItem;
        }

        public double getIssuedQty() {
            return issuedQty;
        }

        public double getReturnedQty() {
            return returnedQty;
        }

        public double getCancelledQty() {
            return cancelledQty;
        }

        public double getNetIssuedQty() {
            return (issuedQty - returnedQty) - cancelledQty;
        }

        public boolean isNotIssued() {
            return (requestedBillItem != null) && (issuedBillItem == null);
        }

        public boolean isNotInRequest() {
            return requestedBillItem == null;
        }

        public boolean isSubstituted() {
            return requestedBillItem != null && issuedBillItem != null
                    && requestedBillItem.getItem() != null && issuedBillItem.getItem() != null
                    && !requestedBillItem.getItem().equals(issuedBillItem.getItem());
        }
    }

    public class OpdService {
        PatientEncounter bht;
        Category category;
        double grossValue;
        double discount;
        double margin;
        double netValue;

        public PatientEncounter getBht() {
            return bht;
        }

        public void setBht(PatientEncounter bht) {
            this.bht = bht;
        }

        public Category getCategory() {
            return category;
        }

        public void setCategory(Category category) {
            this.category = category;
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

        public double getMargin() {
            return margin;
        }

        public void setMargin(double margin) {
            this.margin = margin;
        }

        public double getNetValue() {
            return netValue;
        }

        public void setNetValue(double netValue) {
            this.netValue = netValue;
        }
    }

    public class RoomChargeInward {
        InwardChargeType inwardChargeType;
        double calculated;
        double discount;
        double addition;

        public InwardChargeType getInwardChargeType() {
            return inwardChargeType;
        }

        public void setInwardChargeType(InwardChargeType inwardChargeType) {
            this.inwardChargeType = inwardChargeType;
        }

        public double getCalculated() {
            return calculated;
        }

        public void setCalculated(double calculated) {
            this.calculated = calculated;
        }

        public double getDiscount() {
            return discount;
        }

        public void setDiscount(double discount) {
            this.discount = discount;
        }

        public double getAddition() {
            return addition;
        }

        public void setAddition(double addition) {
            this.addition = addition;
        }
    }
}
