package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import static com.divudi.core.data.inward.InwardChargeType.RoomCharges;

import com.divudi.adapters.out.legacy.bean.cashTransaction.FinancialTransactionController;
import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.BillController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.EnumController;
import com.divudi.bean.common.NotificationController;
import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.adapters.out.legacy.bean.membership.MembershipSchemeController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.CountedServiceType;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ChargeItemTotal;
import com.divudi.adapters.out.legacy.core.data.dataStructure.CreditCompanyAllocation;
import com.divudi.adapters.out.legacy.core.data.dataStructure.DepartmentBillItems;
import com.divudi.adapters.out.legacy.core.data.dataStructure.InwardBillItem;
import com.divudi.domain.core.data.dto.FinalBillPrintRowDTO;
import com.divudi.domain.core.data.inward.AdmissionTypeEnum;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.domain.core.data.inward.TheatreTransferType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillFinanceDetails;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.EncounterCreditCompany;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.PatientItem;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.PriceMatrix;
import com.divudi.core.entity.RefundBill;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.inward.Admission;
import com.divudi.core.entity.inward.AdmissionType;
import com.divudi.core.entity.inward.GuardianRoom;
import com.divudi.core.entity.inward.InpatientPackage;
import com.divudi.core.entity.inward.PatientRoom;
import com.divudi.core.entity.inward.PatientRoomTimedItemCharge;
import com.divudi.core.entity.inward.PatientTransferRequest;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import com.divudi.core.entity.inward.TheatreRoom;
import com.divudi.core.entity.inward.TimedItem;
import com.divudi.core.entity.inward.TimedItemFee;
import com.divudi.core.entity.membership.InwardMemberShipDiscount;
import com.divudi.adapters.out.legacy.core.facade.AdmissionTypeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.DepartmentFacade;
import com.divudi.adapters.out.legacy.core.facade.EncounterCreditCompanyFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientRoomTimedItemChargeFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientTransferRequestFacade;
import com.divudi.adapters.out.legacy.core.facade.ServiceFacade;
import com.divudi.adapters.out.legacy.core.facade.TimedItemFeeFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.domain.core.util.FinalBillPdfSnapshotCacheEntry;
import com.divudi.adapters.out.legacy.core.util.InpatientPackagePricing;
import com.divudi.domain.core.util.InwardVatCalculator;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.FinalBillLockBean;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.IdentityHashMap;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import com.divudi.domain.bean.inward.RoomGanttBar;

// TODO(field: injection_point_unsatisfied: inwardMemberShipDiscount: InwardMemberShipDiscount: legacy_unsatisfied)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class BhtSummeryController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private PatientRoomFacade patientRoomFacade;

    @Autowired
    @Lazy
    private PatientRoomTimedItemChargeFacade patientRoomTimedItemChargeFacade;

    @Autowired
    @Lazy
    private PatientTransferRequestFacade patientTransferRequestFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private ServiceFacade serviceFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private PatientItemFacade patientItemFacade;

    @Autowired
    @Lazy
    private TimedItemFeeFacade timedItemFeeFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    AdmissionTypeFacade admissionTypeFacade;

    @Autowired
    @Lazy
    EncounterCreditCompanyFacade encounterCreditCompanyFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private FinalBillLockBean finalBillLockBean;

    @Inject
    WebUserController webUserController;

    @Inject
    PriceMatrixController priceMatrixController;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.AuditService auditService;

    @Inject
    private NotificationController notificationController;

    @Inject
    private SessionController sessionController;

    @Inject
    private InwardTimedItemController inwardTimedItemController;

    @Inject
    private SurgeryBillController surgeryBillController;

    @Inject
    private DischargeController dischargeController;

    @Inject
    BillController billController;

    @Inject
    RoomChangeController roomChangeController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    FinancialTransactionController financialTransactionController;

    @Inject
    ConfigOptionController configOptionController;

    @Inject
    AdmissionController admissionController;

    @Inject
    InwardPaymentController inwardPaymentController;

    @Inject
    InwardRefundController inwardRefundController;

    @Inject
    PostFinalBillInwardPaymentController postFinalBillInwardPaymentController;

    @Inject
    InwardDepositController inwardDepositController;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.FinalBillPdfSnapshotService finalBillPdfSnapshotService;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.inward.InwardProfessionalFeeClassificationService professionalFeeClassificationService;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.inward.InwardRoomChargeCalculationService inwardRoomChargeCalculationService;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.inward.InpatientPackagePricingService inpatientPackagePricingService;

    private List<DepartmentBillItems> departmentBillItems;

    private Map<Long, BillItem> latestCheckedBillItemsByItem;

    private List<BillFee> profesionallFee;

    private List<BillFee> doctorAndNurseFee;

    private List<BillFee> technicianFee;

    private DoctorFeeGroup selectedDoctorFeeGroup;

    List<BillItem> pharmacyItems;

    private List<Bill> paymentBill;

    private List<Bill> postFinalPaymentBill;

    private List<Bill> pharmacyIssues;

    private List<Bill> etuMedicineIssues;

    private List<Bill> pharmacyMedicineIssues;

    private List<Bill> inwardMedicineIssues;

    private List<Bill> theatreMedicineIssues;

    private List<Bill> storeMedicineIssues;

    private List<Bill> inventryMedicineIssues;

    List<Bill> storeIssues;

    private List<Bill> surgeryBills;

    private Bill surgeryBill;

    List<PatientItem> patientItems;

    private List<ChargeItemTotal> chargeItemTotals;

    private Map<InwardChargeType, Double> packageAllocationsOfRows;

    List<PatientRoom> patientRooms;

    private PatientRoom pendingOverlapRoom;

    private static final String DEFAULT_STAY_WINDOW_PATTERN = "dd MMM yyyy HH:mm";

    private List<CreditCompanyAllocation> creditCompanyAllocations;

    private EncounterCreditCompany newEncounterCreditCompany;

    private static final String PAYMENT_FINALIZED_MESSAGE = "Payment is Finalized U need to cancel Previuios Final Bill of This Bht";

    private boolean creatingNewVersion;

    private double grantTotal = 0.0;

    private double discount;

    private double billLevelDiscount = 0.0;

    private String discountComment;

    private double itemDiscountTotal = 0.0;

    private double chargeTypeDiscountTotal = 0.0;

    private double due;

    private double paid;

    private double paidByPatient;

    private double paidByCompany;

    private PatientItem tmpPI;

    private PatientEncounter patientEncounter;

    private PatientEncounter admissionToOpen;

    private Bill current;

    private Bill originalBill;

    private Bill tempBill;

    private Date currentTime;

    private Date toTime;

    Date fromDate;

    Date toDate;

    private Date date;

    private boolean printPreview;

    private FinalBillPdfSnapshotCacheEntry finalBillPdfSnapshotCacheEntry;

    private boolean custom2ShowAddress;

    private boolean custom2ShowNic;

    private boolean custom2ShowPhone;

    private boolean custom2ShowGuardian;

    private boolean custom2ShowCorporateSponsor;

    private boolean showCustomBill2Format;

    private boolean showCustomBill3Format;

    private boolean showCustomBill4Format;

    private boolean showBundledCustom1Format;

    @Inject
    BillBhtController billBhtController;

    private Item item;

    boolean changed = false;

    boolean showOrginalBill = false;

    private String duration;

    private boolean patientEncounterHasProvisionalBill = false;

    private List<PatientEncounter> childPatientEncouters;

    private Institution institution;

    private boolean estimatedBillView = false;

    private transient List<RoomGanttBar> cachedUnifiedGanttBars;

    private transient long cachedUnifiedGanttBarsComputedAtMillis;

    private static final long UNIFIED_GANTT_BARS_CACHE_TTL_MILLIS = 5000;

    private Map<InwardChargeType, Double> ownVatServiceNets = new HashMap<>();

    @Inject
    MembershipSchemeController membershipSchemeController;

    private static final String OVERLAP_MEMO_KEY = BhtSummeryController.class.getName() + ".overlapsByRoom";

    private List<BillItem> billItems;

    @Inject
    BillBeanController billBean;

    @Inject
    IntrimPrintController intrimPrintController;

    public static final String INWARD_BILL_CHECKING_REQUIRED = "Inward bills must be checked before the final bill is settled";

    @Autowired
    @Lazy
    private DepartmentFacade departmentFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    double adjustedTotal = 0;

    double grossTotal = 0;

    double marginTotal = 0;

    double vatTotal = 0;

    @Inject
    EnumController enumController;

    private static final Set<InwardChargeType> MEDICINE_CHARGE_TYPES_WITH_OWN_BREAKDOWN = new HashSet<>(Arrays.asList(
            InwardChargeType.Medicine, InwardChargeType.Etu_Medicine, InwardChargeType.Pharmacy_Medicine,
            InwardChargeType.Inward_Medicine, InwardChargeType.Theatre_Medicine, InwardChargeType.Store_Medicine,
            InwardChargeType.Inventry_Medicine));

    @Inject
    private InwardBeanController inwardBean;

    private List<Bill> additionalChargeBill;
    // TODO(methods_dropped_legacy_signature: onGroupedProfessionalFeeReorder, onEdit, getFinalBillPdfSnapshotStream, buildFinalBillPdfSnapshotStreamForBillId)

    // TODO(body: retention_calls_stubbed_member:createTablesWithEstimatedProfessionalFees)
    public String navigateToIntrimBillEstimate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToIntrimBillEstimate — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public String navigateToPatientRoomDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToPatientRoomDetails — see lower::lir's module docs");
    }

    public List<RoomGanttBar> getRoomGanttBars() {
        List<PatientRoom> rooms = getPatientRooms();
        if (rooms == null || rooms.isEmpty()) {
            return new ArrayList<>();
        }
        Date now = new Date();
        Date spanStart = null;
        Date spanEnd = null;
        for (PatientRoom r : rooms) {
            if (r.getAdmittedAt() != null) {
                if (spanStart == null || r.getAdmittedAt().before(spanStart)) {
                    spanStart = r.getAdmittedAt();
                }
            }
            Date end = r.getDischargedAt() != null ? r.getDischargedAt() : now;
            if (spanEnd == null || end.after(spanEnd)) {
                spanEnd = end;
            }
        }
        if (spanStart == null || spanEnd == null || !spanEnd.after(spanStart)) {
            return new ArrayList<>();
        }
        long totalMs = spanEnd.getTime() - spanStart.getTime();
        List<RoomGanttBar> bars = new ArrayList<>();
        for (PatientRoom r : rooms) {
            if (r.getAdmittedAt() == null) {
                continue;
            }
            if (r instanceof TheatreRoom) {
                continue;
            }
            Date barEnd = r.getDischargedAt() != null ? r.getDischargedAt() : now;
            long offsetMs = r.getAdmittedAt().getTime() - spanStart.getTime();
            long durationMs = barEnd.getTime() - r.getAdmittedAt().getTime();
            double rawOffset = (offsetMs * 100.0) / totalMs;
            double rawWidth = Math.max((durationMs * 100.0) / totalMs, 1.0);
            boolean guardian = "class com.divudi.core.entity.inward.GuardianRoom"
                    .equals(r.getPatientRoomClass());
            bars.add(new RoomGanttBar(
                    r.getRoomFacilityCharge() != null ? r.getRoomFacilityCharge().getName() : "—",
                    guardian,
                    !r.isDischarged(),
                    String.format(java.util.Locale.US, "%.3f", rawOffset),
                    String.format(java.util.Locale.US, "%.3f", rawWidth),
                    rawWidth > 8.0
            ));
        }
        return bars;
    }

    public void invalidateUnifiedGanttBarsCache() {
        cachedUnifiedGanttBars = null;
        cachedUnifiedGanttBarsComputedAtMillis = 0;
    }

    public List<RoomGanttBar> getUnifiedGanttBars() {
        if (cachedUnifiedGanttBars != null
                && (System.currentTimeMillis() - cachedUnifiedGanttBarsComputedAtMillis) < UNIFIED_GANTT_BARS_CACHE_TTL_MILLIS) {
            return cachedUnifiedGanttBars;
        }
        List<PatientRoom> rooms = getPatientRooms();
        List<PatientTransferRequest> theatreRequests = loadTheatreRequestsForTimeline();

        if ((rooms == null || rooms.isEmpty()) && theatreRequests.isEmpty()) {
            return new ArrayList<>();
        }
        if (rooms == null) {
            rooms = new ArrayList<>();
        }

        Date now = new Date();
        Date spanStart = null;
        Date spanEnd = null;

        for (PatientRoom r : rooms) {
            if (r.getAdmittedAt() != null) {
                if (spanStart == null || r.getAdmittedAt().before(spanStart)) {
                    spanStart = r.getAdmittedAt();
                }
            }
            Date end = r.getDischargedAt() != null ? r.getDischargedAt() : now;
            if (spanEnd == null || end.after(spanEnd)) {
                spanEnd = end;
            }
        }

        for (PatientTransferRequest req : theatreRequests) {
            if (req.getInitiatedAt() == null) {
                continue;
            }
            Date end = req.getReturnedToWardAt() != null ? req.getReturnedToWardAt() : now;
            if (spanStart == null || req.getInitiatedAt().before(spanStart)) {
                spanStart = req.getInitiatedAt();
            }
            if (spanEnd == null || end.after(spanEnd)) {
                spanEnd = end;
            }
        }

        if (spanStart == null || spanEnd == null || !spanEnd.after(spanStart)) {
            cachedUnifiedGanttBars = getRoomGanttBars();
            cachedUnifiedGanttBarsComputedAtMillis = System.currentTimeMillis();
            return cachedUnifiedGanttBars;
        }

        long totalMs = spanEnd.getTime() - spanStart.getTime();
        List<RoomGanttBar> bars = new ArrayList<>();

        // Ward room bars (same colour logic as getRoomGanttBars)
        for (PatientRoom r : rooms) {
            if (r.getAdmittedAt() == null) {
                continue;
            }
            if (r instanceof TheatreRoom) {
                continue;
            }
            Date barEnd = r.getDischargedAt() != null ? r.getDischargedAt() : now;
            long offsetMs = r.getAdmittedAt().getTime() - spanStart.getTime();
            long durationMs = barEnd.getTime() - r.getAdmittedAt().getTime();
            double rawOffset = (offsetMs * 100.0) / totalMs;
            double rawWidth = Math.max((durationMs * 100.0) / totalMs, 1.0);
            boolean guardian = "class com.divudi.core.entity.inward.GuardianRoom"
                    .equals(r.getPatientRoomClass());
            bars.add(new RoomGanttBar(
                    r.getRoomFacilityCharge() != null ? r.getRoomFacilityCharge().getName() : "—",
                    guardian,
                    !r.isDischarged(),
                    String.format(java.util.Locale.US, "%.3f", rawOffset),
                    String.format(java.util.Locale.US, "%.3f", rawWidth),
                    rawWidth > 8.0
            ));
        }

        // Theatre visit bars — amber while active, grey when returned
        for (PatientTransferRequest req : theatreRequests) {
            if (req.getInitiatedAt() == null) {
                continue;
            }
            Date barEnd = req.getReturnedToWardAt() != null ? req.getReturnedToWardAt() : now;
            boolean active = req.getReturnedToWardAt() == null;
            long offsetMs = req.getInitiatedAt().getTime() - spanStart.getTime();
            long durationMs = barEnd.getTime() - req.getInitiatedAt().getTime();
            double rawOffset = (offsetMs * 100.0) / totalMs;
            double rawWidth = Math.max((durationMs * 100.0) / totalMs, 1.0);
            String theatreName = req.getToRoomFacilityCharge() != null
                    ? req.getToRoomFacilityCharge().getName() : "Theatre";
            String barColor = active
                    ? "linear-gradient(90deg,#fd7e14,#ffc107)"
                    : "linear-gradient(90deg,#adb5bd,#ced4da)";
            bars.add(new RoomGanttBar(
                    theatreName,
                    barColor,
                    String.format(java.util.Locale.US, "%.3f", rawOffset),
                    String.format(java.util.Locale.US, "%.3f", rawWidth),
                    rawWidth > 8.0
            ));
        }

        cachedUnifiedGanttBars = bars;
        cachedUnifiedGanttBarsComputedAtMillis = System.currentTimeMillis();
        return cachedUnifiedGanttBars;
    }

    private List<PatientTransferRequest> loadTheatreRequestsForTimeline() {
        if (!(patientEncounter instanceof Admission)) {
            return new ArrayList<>();
        }
        HashMap<String, Object> params = new HashMap<>();
        params.put("admission", patientEncounter);
        params.put("type", TheatreTransferType.SEND_TO_THEATRE);
        String jpql = "SELECT r FROM PatientTransferRequest r "
                + "WHERE r.admission = :admission "
                + "AND r.theatreTransferType = :type "
                + "AND r.retired = false "
                + "ORDER BY r.initiatedAt";
        List<PatientTransferRequest> result = patientTransferRequestFacade.findByJpql(jpql, params);
        return result != null ? result : new ArrayList<>();
    }

    public String navigateToInpatientProfile() {
        if (patientEncounter == null) {
            JsfUtil.addErrorMessage("No Admission Selected");
            return "";
        }
        if (patientEncounter.getId() == null) {
            JsfUtil.addErrorMessage("This admission is not saved. Open the patient's admission from the admission list.");
            return "";
        }
        fillSurgeryBills();
        return "/inward/admission_profile.xhtml?faces-redirect=true";
    }

    private void fillSurgeryBills() {
        surgeryBills = billController.fillPatientSurgeryBills(patientEncounter);
        if ((surgeryBills == null) || surgeryBills.isEmpty()) {
            surgeryBill = null;
        } else {
            surgeryBill = surgeryBills.get(0);
        }
    }

    private void loadCustomBillFormatVisibility() {
        showCustomBill2Format = configOptionController.getBooleanValueByKeyReadOnly("Inward Final Bill - Show Custom Bill 2 Format", true);
        showCustomBill3Format = configOptionController.getBooleanValueByKeyReadOnly("Inward Final Bill - Show Custom Bill 3 Format", false);
        showCustomBill4Format = configOptionController.getBooleanValueByKeyReadOnly("Inward Final Bill - Show Custom Bill 4 Format", false);
        showBundledCustom1Format = configOptionController.getBooleanValueByKeyReadOnly("Inward Final Bill - Show Bundled Custom 1 Format", false);
    }

    private void persistCustomBillFormatVisibility() {
        configOptionController.setBooleanValueByKey("Inward Final Bill - Show Custom Bill 2 Format", showCustomBill2Format);
        configOptionController.setBooleanValueByKey("Inward Final Bill - Show Custom Bill 3 Format", showCustomBill3Format);
        configOptionController.setBooleanValueByKey("Inward Final Bill - Show Custom Bill 4 Format", showCustomBill4Format);
        configOptionController.setBooleanValueByKey("Inward Final Bill - Show Bundled Custom 1 Format", showBundledCustom1Format);
    }

    public void loadCustom2Config() {
        loadCustomBillFormatVisibility();
        custom2ShowAddress = configOptionController.getBooleanValueByKey("Inward Final Bill Custom2 - Show Patient Address", false);
        custom2ShowNic = configOptionController.getBooleanValueByKey("Inward Final Bill Custom2 - Show Patient NIC", false);
        custom2ShowPhone = configOptionController.getBooleanValueByKey("Inward Final Bill Custom2 - Show Patient Phone", false);
        custom2ShowGuardian = configOptionController.getBooleanValueByKey("Inward Final Bill Custom2 - Show Guardian", true);
        custom2ShowCorporateSponsor = configOptionController.getBooleanValueByKey("Inward Final Bill Custom2 - Show Corporate Sponsor", true);
    }

    public void saveCustom2Config() {
        if (!webUserController.hasPrivilege("ChangeReceiptPrintingPaperTypes")) {
            JsfUtil.addErrorMessage("You do not have privilege to change Custom Bills configuration");
            return;
        }
        try {
            persistCustomBillFormatVisibility();
            configOptionController.setBooleanValueByKey("Inward Final Bill Custom2 - Show Patient Address", custom2ShowAddress);
            configOptionController.setBooleanValueByKey("Inward Final Bill Custom2 - Show Patient NIC", custom2ShowNic);
            configOptionController.setBooleanValueByKey("Inward Final Bill Custom2 - Show Patient Phone", custom2ShowPhone);
            configOptionController.setBooleanValueByKey("Inward Final Bill Custom2 - Show Guardian", custom2ShowGuardian);
            configOptionController.setBooleanValueByKey("Inward Final Bill Custom2 - Show Corporate Sponsor", custom2ShowCorporateSponsor);
            JsfUtil.addSuccessMessage("Custom Bills configuration saved successfully");
            loadCustom2Config();
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error saving Custom Bills configuration: " + e.getMessage());
        }
    }

    public List<Map.Entry<String, Double>> getCustom2CategoryTotals(Bill bill) {
        return foldInwardCategoryTotals(bill);
    }

    public List<Map.Entry<String, Double>> getCustom3CategoryTotals(Bill bill) {
        return foldInwardCategoryTotals(bill);
    }

    public List<Map.Entry<String, Double>> foldInwardCategoryTotals(Bill bill) {
        Map<String, Double> totals = new TreeMap<>();
        if (bill == null || bill.getBillItems() == null) {
            return new ArrayList<>(totals.entrySet());
        }
        if (!isBundleGroupedChargeTypesOnFinalBill()) {
            for (BillItem bi : bill.getBillItems()) {
                InwardChargeType type = bi.getInwardChargeType();
                if (type == InwardChargeType.ProfessionalCharge) {
                    continue;
                }
                if (bi.getAdjustedValue() == 0.0) {
                    continue;
                }
                totals.merge(getChargeTypeLabel(type), bi.getAdjustedValue(), Double::sum);
            }
            return new ArrayList<>(totals.entrySet());
        }
        configOptionApplicationController.seedInBatch(() -> {
            for (BillItem bi : bill.getBillItems()) {
                InwardChargeType type = bi.getInwardChargeType();
                if (type == InwardChargeType.ProfessionalCharge) {
                    continue;
                }
                if (bi.getAdjustedValue() == 0.0) {
                    continue;
                }
                String group = configOptionApplicationController.getInwardChargeTypeFinalBillGroup(type);
                String label = (group != null && !group.trim().isEmpty()) ? group.trim() : getChargeTypeLabel(type);
                totals.merge(label, bi.getAdjustedValue(), Double::sum);
            }
        });
        return new ArrayList<>(totals.entrySet());
    }

    public List<Bill> getPatientPaymentBillsForFinalBill(Bill bill) {
        if (bill == null) {
            return new ArrayList<>();
        }
        return getInwardBean().fetchPatientPaymentBillsForFinalBill(bill.getPatientEncounter());
    }

    public double getCustom3DepositTotal(Bill bill) {
        double total = 0.0;
        for (Bill b : getPatientPaymentBillsForFinalBill(bill)) {
            total += b.getNetTotal();
        }
        return total;
    }

    public boolean isCustom2ShowAddress() {
        return custom2ShowAddress;
    }

    public void setCustom2ShowAddress(boolean custom2ShowAddress) {
        this.custom2ShowAddress = custom2ShowAddress;
    }

    public boolean isCustom2ShowNic() {
        return custom2ShowNic;
    }

    public void setCustom2ShowNic(boolean custom2ShowNic) {
        this.custom2ShowNic = custom2ShowNic;
    }

    public boolean isCustom2ShowPhone() {
        return custom2ShowPhone;
    }

    public void setCustom2ShowPhone(boolean custom2ShowPhone) {
        this.custom2ShowPhone = custom2ShowPhone;
    }

    public boolean isCustom2ShowGuardian() {
        return custom2ShowGuardian;
    }

    public void setCustom2ShowGuardian(boolean custom2ShowGuardian) {
        this.custom2ShowGuardian = custom2ShowGuardian;
    }

    public boolean isCustom2ShowCorporateSponsor() {
        return custom2ShowCorporateSponsor;
    }

    public void setCustom2ShowCorporateSponsor(boolean custom2ShowCorporateSponsor) {
        this.custom2ShowCorporateSponsor = custom2ShowCorporateSponsor;
    }

    public boolean isShowCustomBill2Format() {
        return showCustomBill2Format;
    }

    public void setShowCustomBill2Format(boolean showCustomBill2Format) {
        this.showCustomBill2Format = showCustomBill2Format;
    }

    public boolean isShowCustomBill3Format() {
        return showCustomBill3Format;
    }

    public void setShowCustomBill3Format(boolean showCustomBill3Format) {
        this.showCustomBill3Format = showCustomBill3Format;
    }

    public boolean isShowCustomBill4Format() {
        return showCustomBill4Format;
    }

    public void setShowCustomBill4Format(boolean showCustomBill4Format) {
        this.showCustomBill4Format = showCustomBill4Format;
    }

    public boolean isShowBundledCustom1Format() {
        return showBundledCustom1Format;
    }

    public void setShowBundledCustom1Format(boolean showBundledCustom1Format) {
        this.showBundledCustom1Format = showBundledCustom1Format;
    }

    public String navigateToAddServiceFromSurgeriesFromAdmissionProfile() {
        if (surgeryBills == null) {
            JsfUtil.addErrorMessage("No Surgeries added yet");
            return null;
        }
        if (surgeryBills.isEmpty()) {
            JsfUtil.addErrorMessage("No Surgeries added yet");
            return null;
        }
        if (surgeryBill == null) {
            surgeryBill = surgeryBills.get(0);
        }
        billBhtController.resetBillData();
        billBhtController.setBills(surgeryBills);
        billBhtController.setBatchBill(surgeryBill);
        return "/theater/inward_bill_surgery_service";
    }

    public List<PatientRoom> getPatientRooms() {
        if (patientRooms == null) {
            patientRooms = createPatientRooms();
        }
        return patientRooms;
    }

    public void setPatientRooms(List<PatientRoom> patientRooms) {
        this.patientRooms = patientRooms;
    }

    public List<BillFee> getDoctorAndNurseFee() {
        if (doctorAndNurseFee == null) {
            List<PatientEncounter> cpts = getInwardBean().fetchChildPatientEncounter(getPatientEncounter());
            doctorAndNurseFee = getInwardBean().createDoctorAndNurseFee(getPatientEncounter(), cpts);
        }
        return doctorAndNurseFee;
    }

    public void setDoctorAndNurseFee(List<BillFee> doctorAndNurseFee) {
        this.doctorAndNurseFee = doctorAndNurseFee;
    }

    public List<BillFee> getTechnicianFee() {
        if (technicianFee == null) {
            List<PatientEncounter> cpts = getInwardBean().fetchChildPatientEncounter(getPatientEncounter());
            technicianFee = getInwardBean().createTechnicianFee(getPatientEncounter(), cpts, estimatedBillView);
        }
        return technicianFee;
    }

    public void setTechnicianFee(List<BillFee> technicianFee) {
        this.technicianFee = technicianFee;
    }

    public List<BillFee> getAllStaffFees() {
        List<BillFee> all = new ArrayList<>(getProfesionallFee());
        all.addAll(getDoctorAndNurseFee());
        all.addAll(getTechnicianFee());
        return all;
    }

    public String getFeeCategoryLabel(BillFee billFee) {
        if (billFee == null) {
            return "";
        }
        return getChargeTypeLabel(professionalFeeClassificationService.chargeTypeOf(billFee));
    }

    public PriceMatrixController getPriceMatrixController() {
        return priceMatrixController;
    }

    public void setPriceMatrixController(PriceMatrixController priceMatrixController) {
        this.priceMatrixController = priceMatrixController;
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

    private Map<String, Object> roomDiscountAuditMap(PatientRoom pr) {
        Map<String, Object> m = new LinkedHashMap<>();
        if (pr == null) {
            return m;
        }
        m.put("room", pr.getRoomFacilityCharge() != null ? pr.getRoomFacilityCharge().getName() : null);
        m.put("discountRoomCharge", pr.getDiscountRoomCharge());
        m.put("discountMaintainCharge", pr.getDiscountMaintainCharge());
        m.put("discountLinenCharge", pr.getDiscountLinenCharge());
        m.put("discountMedicalCareCharge", pr.getDiscountMedicalCareCharge());
        m.put("discountAdministrationCharge", pr.getDiscountAdministrationCharge());
        m.put("discountNursingCharge", pr.getDiscountNursingCharge());
        m.put("discountMoCharge", pr.getDiscountMoCharge());
        return m;
    }

    private void auditRoomDiscountChange(Map<String, Object> before, PatientRoom pr) {
        auditService.logEncounterAudit(getPatientEncounter(), "Room Discount Changed", before, roomDiscountAuditMap(pr), sessionController.getLoggedUser(), "PatientRoom", pr.getId());
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void changeDiscountListener(ChargeItemTotal cit) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeDiscountListener — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateRoomChargeTypeTotal)
    public void changeDiscountListenerPatientRoomRoomCharge(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeDiscountListenerPatientRoomRoomCharge — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateRoomChargeTypeTotal)
    public void changeDiscountListenerPatientRoomMaintain(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeDiscountListenerPatientRoomMaintain — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateRoomChargeTypeTotal)
    public void changeDiscountListenerPatientRoomLinen(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeDiscountListenerPatientRoomLinen — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateRoomChargeTypeTotal)
    public void changeDiscountListenerPatientRoomMedicalCare(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeDiscountListenerPatientRoomMedicalCare — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateRoomChargeTypeTotal)
    public void changeDiscountListenerPatientRoomAdministration(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeDiscountListenerPatientRoomAdministration — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateRoomChargeTypeTotal)
    public void changeDiscountListenerPatientRoomNursing(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeDiscountListenerPatientRoomNursing — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateRoomChargeTypeTotal)
    public void changeDiscountListenerPatientRoomMo(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeDiscountListenerPatientRoomMo — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    private void updateRoomChargeTypeTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateRoomChargeTypeTotal — see lower::lir's module docs");
    }

    static double professionalAdjustedTotal(double total, List<BillFee> editableFees) {
        double delta = 0;
        if (editableFees != null) {
            for (BillFee bf : editableFees) {
                double effectiveAdjusted = bf.getFeeAdjusted() != 0 ? bf.getFeeAdjusted() : bf.getFeeValue();
                delta += effectiveAdjusted - bf.getFeeValue();
            }
        }
        return total + delta;
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void changeAdjustedProValue(BillFee billFee) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeAdjustedProValue — see lower::lir's module docs");
    }

    // onGroupedProfessionalFeeReorder() not reproduced: its real signature needs org.primefaces.event.ReorderEvent — no equivalent in the target stack.

    private void persistGroupedProfessionalFeeOrder() {
        int serial = 0;
        for (DoctorFeeGroup grp : getGroupedProfessionalFees()) {
            for (BillFee bf : grp.getFees()) {
                bf.setOrderNo(serial++);
                getBillFeeFacade().edit(bf);
            }
        }
    }

    public List<DoctorFeeGroup> getGroupedProfessionalFees() {
        Map<Staff, DoctorFeeGroup> groups = new LinkedHashMap<>();
        if (profesionallFee != null) {
            for (BillFee bf : profesionallFee) {
                if (bf.getStaff() == null || bf.getBill() == null) {
                    continue;
                }
                if (bf.getBill().isCancelled() || !(bf.getBill() instanceof BilledBill)) {
                    continue;
                }
                // A free-of-charge fee (value 0) is still listed so the screen
                // matches the printed final bill (issue #24085).
                if (bf.getFeeValue() == 0 && !bf.isFreeOfCharge()) {
                    continue;
                }
                double adjusted = bf.getFeeAdjusted() != 0 ? bf.getFeeAdjusted() : bf.getFeeValue();
                DoctorFeeGroup group = groups.get(bf.getStaff());
                if (group == null) {
                    group = new DoctorFeeGroup(bf.getStaff());
                    groups.put(bf.getStaff(), group);
                }
                group.getFees().add(bf);
                group.setTotal(group.getTotal() + bf.getFeeValue());
                group.setTotalAdjusted(group.getTotalAdjusted() + adjusted);
            }
        }
        List<DoctorFeeGroup> result = new ArrayList<>(groups.values());
        // Order doctors by the smallest orderNo among their fees so a manual
        // drag-reorder (which writes orderNo) is reproduced. A stable sort keeps
        // first-appearance order when nothing has been reordered (all orderNo 0).
        result.sort(Comparator.comparingInt(grp -> {
            int min = Integer.MAX_VALUE;
            for (BillFee bf : grp.getFees()) {
                min = Math.min(min, bf.getOrderNo());
            }
            return min;
        }));
        return result;
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void changeGroupedAdjustedValue(DoctorFeeGroup group) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeGroupedAdjustedValue — see lower::lir's module docs");
    }

    private void refreshProfessionalChargeAdjustedTotal() {
        List<BillFee> fees = new ArrayList<>();
        for (DoctorFeeGroup g : getGroupedProfessionalFees()) {
            fees.addAll(g.getFees());
        }
        for (ChargeItemTotal chargeItemTotal : chargeItemTotals) {
            if (chargeItemTotal.getInwardChargeType() == InwardChargeType.ProfessionalCharge) {
                chargeItemTotal.setAdjustedTotal(professionalAdjustedTotal(chargeItemTotal.getTotal(), fees));
            }
        }
    }

    public void viewDoctorFeeBreakdown(DoctorFeeGroup group) {
        selectedDoctorFeeGroup = group;
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void changeFeeAdjustedInBreakdown(BillFee billFee) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeFeeAdjustedInBreakdown — see lower::lir's module docs");
    }

    public DoctorFeeGroup getSelectedDoctorFeeGroup() {
        return selectedDoctorFeeGroup;
    }

    public void setSelectedDoctorFeeGroup(DoctorFeeGroup selectedDoctorFeeGroup) {
        this.selectedDoctorFeeGroup = selectedDoctorFeeGroup;
    }

    public double getUnattributedProfessionalChargeTotal() {
        double proTotal = 0;
        if (chargeItemTotals != null) {
            for (ChargeItemTotal cit : chargeItemTotals) {
                if (cit.getInwardChargeType() == InwardChargeType.ProfessionalCharge) {
                    proTotal = cit.getTotal();
                    break;
                }
            }
        }
        double grouped = 0;
        for (DoctorFeeGroup g : getGroupedProfessionalFees()) {
            grouped += g.getTotal();
        }
        double unattributed = proTotal - grouped;
        return unattributed < 0.005 ? 0 : unattributed;
    }

    public List<Bill> getEtuMedicineIssues() {
        if ((etuMedicineIssues == null) && (patientEncounter != null)) {
            etuMedicineIssues = getInwardBean().fetchIssueTable(getPatientEncounter(), BillType.PharmacyBhtPre, childPatientEncouters, DepartmentType.Etu);
        }
        return etuMedicineIssues;
    }

    public void setEtuMedicineIssues(List<Bill> etuMedicineIssues) {
        this.etuMedicineIssues = etuMedicineIssues;
    }

    public List<Bill> getPharmacyMedicineIssues() {
        if ((pharmacyMedicineIssues == null) && (patientEncounter != null)) {
            pharmacyMedicineIssues = getInwardBean().fetchIssueTable(getPatientEncounter(), BillType.PharmacyBhtPre, childPatientEncouters, DepartmentType.Pharmacy);
        }
        return pharmacyMedicineIssues;
    }

    public void setPharmacyMedicineIssues(List<Bill> pharmacyMedicineIssues) {
        this.pharmacyMedicineIssues = pharmacyMedicineIssues;
    }

    public List<Bill> getInwardMedicineIssues() {
        if ((inwardMedicineIssues == null) && (patientEncounter != null)) {
            inwardMedicineIssues = getInwardBean().fetchIssueTable(getPatientEncounter(), BillType.PharmacyBhtPre, childPatientEncouters, DepartmentType.Inward);
        }
        return inwardMedicineIssues;
    }

    public void setInwardMedicineIssues(List<Bill> inwardMedicineIssues) {
        this.inwardMedicineIssues = inwardMedicineIssues;
    }

    public List<Bill> getTheatreMedicineIssues() {
        if ((theatreMedicineIssues == null) && (patientEncounter != null)) {
            theatreMedicineIssues = getInwardBean().fetchIssueTable(getPatientEncounter(), BillType.PharmacyBhtPre, childPatientEncouters, DepartmentType.Theatre);
        }
        return theatreMedicineIssues;
    }

    public void setTheatreMedicineIssues(List<Bill> theatreMedicineIssues) {
        this.theatreMedicineIssues = theatreMedicineIssues;
    }

    public List<Bill> getStoreMedicineIssues() {
        if ((storeMedicineIssues == null) && (patientEncounter != null)) {
            storeMedicineIssues = getInwardBean().fetchIssueTable(getPatientEncounter(), BillType.PharmacyBhtPre, childPatientEncouters, DepartmentType.Store);
        }
        return storeMedicineIssues;
    }

    public void setStoreMedicineIssues(List<Bill> storeMedicineIssues) {
        this.storeMedicineIssues = storeMedicineIssues;
    }

    public List<Bill> getInventryMedicineIssues() {
        if ((inventryMedicineIssues == null) && (patientEncounter != null)) {
            inventryMedicineIssues = getInwardBean().fetchIssueTable(getPatientEncounter(), BillType.PharmacyBhtPre, childPatientEncouters, DepartmentType.Inventry);
        }
        return inventryMedicineIssues;
    }

    public void setInventryMedicineIssues(List<Bill> inventryMedicineIssues) {
        this.inventryMedicineIssues = inventryMedicineIssues;
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void changeAdjustedValueRoomCharge(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeAdjustedValueRoomCharge — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void changeAdjustedValueLinen(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeAdjustedValueLinen — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void changeAdjustedValueMedicalCare(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeAdjustedValueMedicalCare — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void changeAdjustedValueAdministration(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeAdjustedValueAdministration — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void changeAdjustedValueNursing(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeAdjustedValueNursing — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void changeAdjustedValueMo(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeAdjustedValueMo — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void changeAdjustedValueMaintain(PatientRoom pR) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeAdjustedValueMaintain — see lower::lir's module docs");
    }

    public void calculateDiscount() {
        Map<InwardChargeType, Double> packageAllocations = packageAllocationsOfRows != null ? packageAllocationsOfRows
                : getPatientEncounter() != null
                ? resolvePackageChargeTypeAllocationsIfApplicable(getPatientEncounter().getInpatientPackage(), getPatientEncounter()) : new HashMap<>();
        for (ChargeItemTotal cit : chargeItemTotals) {
            double discountValue = 0;
            switch (cit.getInwardChargeType()) {
                case MaintainCharges:
                    discountValue = updatePatientMaintainCharge(cit.getInwardChargeType());
                    break;
                case MOCharges:
                    discountValue = updatePatientMoCharge(cit.getInwardChargeType());
                    break;
                case NursingCharges:
                    discountValue = updatePatientNursingCharge(cit.getInwardChargeType());
                    break;
                case RoomCharges:
                    discountValue = updatePatientRoomCharge(cit.getInwardChargeType());
                    break;
                case MedicalCareICU:
                    discountValue = updatePatientMedicalCareIcuCharge(cit.getInwardChargeType());
                    break;
                case AdministrationCharge:
                    discountValue = updatePatientAdministrationCharge(cit.getInwardChargeType());
                    break;
                case LinenCharges:
                    discountValue = updatePatientLinenCharge(cit.getInwardChargeType());
                    break;
                case OperationTheatreCharges:
                    discountValue = discountSet(cit);
                    if (getInwardBean().billTheatreTimeAsOt()) {
                        discountValue += updateTheatreRoomMembershipDiscounts();
                    }
                    break;
                case ComputedVAT:
                    // Computed by applyComputedVat() after the discounts are known;
                    // it is never discounted and never has a price-matrix row.
                    break;
                case Medicine:
                    // Discount/margin for pharmacy issues (PharmacyBhtPre) is already
                    // calculated and persisted on the BillItem/Bill at issue time.
                    // Recomputing here at final-bill time was the slow path that hung
                    // on heavy patients (Issue #20081). Skipping is safe — the totals
                    // shown in the summary panel come from chargeItemTotals which is
                    // populated separately in createChargeItemTotals().
                    // discountValue = updateIssueBillFees(cit.getInwardChargeType(), BillType.PharmacyBhtPre);
                    break;
                case GeneralIssuing:
                    // Same as Medicine above — store issues (StoreBhtPre) already have
                    // their discount/margin persisted at issue time. Skip recompute.
                    // discountValue = updateIssueBillFees(cit.getInwardChargeType(), BillType.StoreBhtPre);
                    break;
                default:
                    discountValue = discountSet(cit);
                    if (cit.getInwardChargeType() == InwardChargeType.ProfessionalCharge
                            && professionalFeeClassificationService.isSuppressed(InwardChargeType.DoctorAndNurses)) {
                        // Merged hospital: Assistant Fee services are shown on this
                        // row (issue #25031) but have no row of their own, so run the
                        // discount step that row would have run. It is a staff charge,
                        // so it clears their fee discounts and adds nothing here.
                        ChargeItemTotal assistantServices = new ChargeItemTotal();
                        assistantServices.setInwardChargeType(InwardChargeType.DoctorAndNurses);
                        discountValue += discountSet(assistantServices);
                    }
            }

            // Package-covered rows are held at the package's flat allocated
            // price (see applyPackagePricingIfApplicable()) — a price-matrix
            // discount computed against the real underlying charge must not
            // be copied onto that flat row (it would silently reduce the
            // package price at settle time). The matrix recalculation above
            // still runs and still updates the real PatientRoom/BillFee
            // discount fields; only the flat package row's own discount is
            // held at zero. chargeTypeDiscount (the manual staff adjustment)
            // is untouched either way.
            cit.setDiscount(packageAllocations.containsKey(cit.getInwardChargeType()) ? 0.0 : discountValue);
            cit.setAdjustedTotal(cit.getTotal());

        }
        // Item discounts were rewritten above; re-read the own-VAT amounts so the
        // amount left out of the VAT base is not stale (#17491).
        refreshOwnVatServiceAmounts();
    }

    private void refreshOwnVatServiceAmounts() {
        if (chargeItemTotals == null || getPatientEncounter() == null) {
            return;
        }
        Map<InwardChargeType, Double> fresh = getInwardBean().calServiceBillItemsOwnVatNetByInwardChargeTypeBulk(getPatientEncounter(), childPatientEncouters);
        for (ChargeItemTotal cit : chargeItemTotals) {
            double old = ownVatServiceNets.getOrDefault(cit.getInwardChargeType(), 0.0);
            double now = fresh.getOrDefault(cit.getInwardChargeType(), 0.0);
            cit.setOwnVatItemsAmount(cit.getOwnVatItemsAmount() - old + now);
        }
        ownVatServiceNets = fresh;
    }

    private Map<InwardChargeType, Double> resolvePackageChargeTypeAllocationsIfApplicable(InpatientPackage inpatientPackage, PatientEncounter admission) {
        return inpatientPackagePricingService.allocationsFor(inpatientPackage, admission);
    }

    public double discountSet(ChargeItemTotal cit, double discountPercent) {
        if (((((discountPercent == 0) || (cit.getTotal() == 0)) || (cit.getInwardChargeType() == InwardChargeType.ProfessionalCharge)) || (cit.getInwardChargeType() == InwardChargeType.DoctorAndNurses)) || (cit.getInwardChargeType() == InwardChargeType.TechnicianAndParamedicalCharge)) {
            cit.setDiscount(0);
            cit.setAdjustedTotal(cit.getTotal());
            return 0;
        }
        double dis = 0;
        dis += updateServiceBillFees(cit.getInwardChargeType(), discountPercent);
        dis += updatePatientItems(cit.getInwardChargeType(), discountPercent);
        return dis;
    }

    public double discountSet(ChargeItemTotal cit) {
//        MembershipScheme membershipScheme = membershipSchemeController.fetchPatientMembershipScheme(getPatientEncounter().getPatient(), getSessionController().getApplicationPreference().isMembershipExpires());
        PriceMatrix pm = getPriceMatrixController().getInwardMemberDisCount(getPatientEncounter().getPaymentMethod(), null, getPatientEncounter().getCreditCompany(), cit.getInwardChargeType(), getPatientEncounter().getAdmissionType());
        if (pm == null || pm.getDiscountPercent() == 0 || cit.getTotal() == 0
                || cit.getInwardChargeType() == InwardChargeType.ProfessionalCharge
                || cit.getInwardChargeType() == InwardChargeType.DoctorAndNurses
                || cit.getInwardChargeType() == InwardChargeType.TechnicianAndParamedicalCharge) {

            boolean staffCharge = cit.getInwardChargeType() == InwardChargeType.ProfessionalCharge
                    || cit.getInwardChargeType() == InwardChargeType.DoctorAndNurses
                    || cit.getInwardChargeType() == InwardChargeType.TechnicianAndParamedicalCharge;
            updatePatientItemsWithOutMatrix(cit.getInwardChargeType());
            if (pm == null && !staffCharge) {
                // No membership-discount row: apply the Inward Discount Matrix
                // instead of clearing the fee discounts it set at billing time
                // (issue #24011 - clearing wiped every service discount at
                // final-bill settle). Re-applying also picks up a discount
                // scheme set on the admission after the services were billed.
                double dis = reapplyInwardDiscountMatrixToServiceBillFees(cit.getInwardChargeType());
                cit.setDiscount(dis);
                cit.setAdjustedTotal(cit.getTotal());
                return dis;
            }
            updateServiceBillFeesWithOutMatrix(cit.getInwardChargeType());
            cit.setDiscount(0);
            cit.setAdjustedTotal(cit.getTotal());
            return 0;
        }

        double dis = 0;

        dis += updateServiceBillFees(cit.getInwardChargeType(), pm.getDiscountPercent());
        dis += updatePatientItems(cit.getInwardChargeType(), pm.getDiscountPercent());

        //Unknown Total Discount
        //  dis += (getValueForDiscount(cit) * pm.getDiscountPercent()) / 100;
        return dis;
    }

    private double getValueForDiscount(ChargeItemTotal chargeItemTotal) {
        double total = chargeItemTotal.getTotal();
        double serviceValue = getInwardBean().calServiceBillItemsTotalByInwardChargeType(chargeItemTotal.getInwardChargeType(), getPatientEncounter(), childPatientEncouters);
        double patientItemTotal = getInwardBean().calTimedPatientItemByInwardChargeType(chargeItemTotal.getInwardChargeType(), getPatientEncounter());
        double outSide = getInwardBean().calOutSideBillItemsTotalByInwardChargeType(chargeItemTotal.getInwardChargeType(), getPatientEncounter());
        double value = total - ((serviceValue + patientItemTotal) + outSide);
        return value;
    }

    private double updateServiceBillFees(InwardChargeType inwardChargeType, double discountPercent) {
        double disTot = 0;
        List<BillFee> list = getInwardBean().getServiceBillFeesByInwardChargeType(inwardChargeType, getPatientEncounter());

        if (list == null || list.isEmpty()) {
            return disTot;
        }

        for (BillFee bf : list) {
            double value = bf.getFeeGrossValue() + bf.getFeeMargin();
            double dis = (value * discountPercent) / 100;
            disTot += dis;
            bf.setFeeDiscount(dis);
            bf.setFeeValue(value - dis);
            getBillFeeFacade().edit(bf);
        }

        List<BillItem> listBillItems = getInwardBean().getServiceBillItemByInwardChargeType(inwardChargeType, getPatientEncounter());

        for (BillItem b : listBillItems) {
            getBillBean().updateBillItemByBillFee(b);
        }

        return disTot;
    }

    private double reapplyInwardDiscountMatrixToServiceBillFees(InwardChargeType inwardChargeType) {
        double disTot = 0;
        List<BillFee> list = getInwardBean().getServiceBillFeesByInwardChargeType(inwardChargeType, getPatientEncounter());
        if (list == null || list.isEmpty()) {
            return disTot;
        }
        for (BillFee bf : list) {
            Item item = bf.getBillItem() != null ? bf.getBillItem().getItem() : null;
            getInwardBean().applyInwardDiscountToBillFee(bf, item, getPatientEncounter());
            double dis = bf.getFeeDiscount();
            bf.setFeeValue(bf.getFeeGrossValue() + bf.getFeeMargin() - dis);
            getBillFeeFacade().edit(bf);
            disTot += dis;
        }
        for (BillItem b : getInwardBean().getServiceBillItemByInwardChargeType(inwardChargeType, getPatientEncounter())) {
            getBillBean().updateBillItemByBillFee(b);
        }
        return disTot;
    }

    private void updateServiceBillFeesWithOutMatrix(InwardChargeType inwardChargeType) {
        getInwardBean().bulkClearServiceBillFeesWithOutMatrix(inwardChargeType, getPatientEncounter());
    }

    private double updateIssueBillFees(InwardChargeType inwardChargeType, double discountPercent, BillType billType) {
        List<BillItem> listBillItems = getInwardBean().getIssueBillItemByInwardChargeType(getPatientEncounter(), billType);

        double disTot = 0;
        if (listBillItems == null || listBillItems.isEmpty()) {
            return disTot;
        }

        for (BillItem bf : listBillItems) {
            double value = bf.getGrossValue() + bf.getMarginValue();
            double dis = (value * discountPercent) / 100;
            disTot += dis;
            bf.setDiscount(dis);
            bf.setNetValue(value - dis);
            getBillItemFacade().edit(bf);
        }

        disTot += calDiscountServicePatientItems(inwardChargeType, discountPercent);

        return disTot;
    }

    private double updatePatientItems(InwardChargeType inwardChargeType, double discountPercent) {
        double disTot = updateTimedServiceBillItems(inwardChargeType, discountPercent);

        List<PatientItem> list = getInwardBean().fetchTimedPatientItemByInwardChargeType(inwardChargeType, getPatientEncounter());
        if (list == null || list.isEmpty()) {
            return disTot;
        }

        for (PatientItem bf : list) {
            double value = bf.getServiceValue();
            double dis = (value * discountPercent) / 100;
            disTot += dis;
            bf.setDiscount(dis);
            getPatientItemFacade().edit(bf);
        }

        return disTot;
    }

    private double updateTimedServiceBillItems(InwardChargeType inwardChargeType, double discountPercent) {
        List<BillItem> list = getInwardBean().fetchTimedServiceBillItemsByInwardChargeType(inwardChargeType, getPatientEncounter());
        double disTot = 0;
        if (list == null || list.isEmpty()) {
            return disTot;
        }

        for (BillItem bi : list) {
            double value = bi.getGrossValue() + bi.getMarginValue();
            double dis = (value * discountPercent) / 100;
            disTot += dis;
            bi.setDiscount(dis);
            bi.setNetValue(value - dis);
            getBillItemFacade().edit(bi);

            PatientItem pi = getInwardBean().fetchPatientItemByBillItem(bi);
            if (pi != null) {
                pi.setDiscount(dis);
                getPatientItemFacade().edit(pi);
            }
        }

        return disTot;
    }

    private void updatePatientItemsWithOutMatrix(InwardChargeType inwardChargeType) {
        getInwardBean().bulkClearPatientItemsWithOutMatrix(inwardChargeType, getPatientEncounter());
        getInwardBean().bulkClearTimedServiceBillItemsWithOutMatrix(inwardChargeType, getPatientEncounter());
    }

    private double updateTheatreRoomMembershipDiscounts() {
        List<PatientRoom> list = getInwardBean().fetchPatientRoomAll(getPatientEncounter(), childPatientEncouters);
        double disTot = 0;
        if (list == null || list.isEmpty()) {
            return disTot;
        }
        InwardChargeType[] roomTypes = {
            InwardChargeType.RoomCharges, InwardChargeType.MOCharges, InwardChargeType.NursingCharges,
            InwardChargeType.MaintainCharges, InwardChargeType.MedicalCareICU,
            InwardChargeType.AdministrationCharge, InwardChargeType.LinenCharges};
        for (PatientRoom bf : list) {
            if (!getInwardBean().isTheatreTimeAsOt(bf)) {
                continue;
            }
            for (InwardChargeType type : roomTypes) {
                PriceMatrix pm = getPriceMatrixController().getInwardMemberDisCount(
                        getPatientEncounter().getPaymentMethod(), null, getPatientEncounter().getCreditCompany(), type, getPatientEncounter().getAdmissionType(), bf.getRoomFacilityCharge().getRoomCategory());
                if (pm == null) {
                    continue;
                }
                double percent = pm.getDiscountPercent();
                switch (type) {
                    case RoomCharges:
                        disTot += updatePatientRoomCharge(bf, percent);
                        break;
                    case MOCharges:
                        disTot += updatePatientMoCharge(bf, percent);
                        break;
                    case NursingCharges:
                        disTot += updatePatientNursingCharge(bf, percent);
                        break;
                    case MaintainCharges:
                        disTot += updatePatientMaintainCharge(bf, percent);
                        break;
                    case MedicalCareICU:
                        disTot += updatePatientMedicalCareIcuCharge(bf, percent);
                        break;
                    case AdministrationCharge:
                        disTot += updatePatientAdministrationCharge(bf, percent);
                        break;
                    case LinenCharges:
                        disTot += updatePatientLinenCharge(bf, percent);
                        break;
                    default:
                        break;
                }
            }
        }
        return disTot;
    }

    private double updatePatientRoomCharge(InwardChargeType inwardChargeType) {
        List<PatientRoom> list = getInwardBean().fetchPatientRoomAll(getPatientEncounter(), childPatientEncouters);
        double disTot = 0;
        if (list == null || list.isEmpty()) {
            return disTot;
        }

        for (PatientRoom bf : list) {
            if (getInwardBean().isTheatreTimeAsOt(bf)) {
                continue;
            }
            PriceMatrix pm = getPriceMatrixController().getInwardMemberDisCount(
                    getPatientEncounter().getPaymentMethod(), null, getPatientEncounter().getCreditCompany(), inwardChargeType, getPatientEncounter().getAdmissionType(), bf.getRoomFacilityCharge().getRoomCategory());

            if (pm != null) {
                disTot += updatePatientRoomCharge(bf, pm.getDiscountPercent());
            }
            // No membership-discount row: keep the Inward Discount Matrix
            // discount that setPatientRoomData() has just applied per room
            // category (issue #24011). It is already netted into the room
            // line total, so nothing is added to the returned discount.
        }

        disTot += calDiscountServicePatientItems(inwardChargeType);

        return disTot;
    }

    private double updatePatientRoomCharge(PatientRoom patientRoom, double discountPercent) {
        double value = patientRoom.getCalculatedRoomCharge();
        double dis = (value * discountPercent) / 100;

        patientRoom.setDiscountRoomCharge(dis);
        //   patientRoom.setAdjustedRoomCharge(value);
        getPatientRoomFacade().edit(patientRoom);

        return dis;
    }

    private double updatePatientMaintainCharge(InwardChargeType inwardChargeType) {
        List<PatientRoom> list = getInwardBean().fetchPatientRoomAll(getPatientEncounter(), childPatientEncouters);
        double disTot = 0;
        if (list == null || list.isEmpty()) {
            return disTot;
        }

        PriceMatrix pm;
        for (PatientRoom bf : list) {
            if (getInwardBean().isTheatreTimeAsOt(bf)) {
                continue;
            }
            pm = getPriceMatrixController().getInwardMemberDisCount(getPatientEncounter().getPaymentMethod(),
                    null, getPatientEncounter().getCreditCompany(), inwardChargeType, getPatientEncounter().getAdmissionType(), bf.getRoomFacilityCharge().getRoomCategory());

            if (pm != null) {
                disTot += updatePatientMaintainCharge(bf, pm.getDiscountPercent());
            }
            // No membership-discount row: keep the Inward Discount Matrix
            // discount that setPatientRoomData() has just applied per room
            // category (issue #24011). It is already netted into the room
            // line total, so nothing is added to the returned discount.
        }

        disTot += calDiscountServicePatientItems(inwardChargeType);

        return disTot;
    }

    private double calDiscountServicePatientItems(InwardChargeType inwardChargeType) {
        PriceMatrix pm = getPriceMatrixController().getInwardMemberDisCount(getPatientEncounter().getPaymentMethod(),
                null, getPatientEncounter().getCreditCompany(), inwardChargeType, getPatientEncounter().getAdmissionType());
        double disTot = 0;
        if (pm != null) {
            disTot += updateServiceBillFees(inwardChargeType, pm.getDiscountPercent());
            disTot += updatePatientItems(inwardChargeType, pm.getDiscountPercent());
        } else {
            updateServiceBillFeesWithOutMatrix(inwardChargeType);
            updatePatientItemsWithOutMatrix(inwardChargeType);
        }

        return disTot;
    }

    private double calDiscountServicePatientItems(InwardChargeType inwardChargeType, double discount) {
        double disTot = 0;
        disTot += updateServiceBillFees(inwardChargeType, discount);
        disTot += updatePatientItems(inwardChargeType, discount);
        return disTot;
    }

    private double updatePatientMaintainCharge(PatientRoom patientRoom, double discountPercent) {
        double value = patientRoom.getCalculatedMaintainCharge();
        double dis = (value * discountPercent) / 100;
        patientRoom.setDiscountMaintainCharge(dis);
        //   patientRoom.setAdjustedMaintainCharge(value);
        getPatientRoomFacade().edit(patientRoom);

        return dis;
    }

    private double updatePatientMoCharge(InwardChargeType inwardChargeType) {
        List<PatientRoom> list = getInwardBean().fetchPatientRoomAll(getPatientEncounter(), childPatientEncouters);
        double disTot = 0;
        if (list == null || list.isEmpty()) {
            return disTot;
        }

        for (PatientRoom bf : list) {
            if (getInwardBean().isTheatreTimeAsOt(bf)) {
                continue;
            }
            PriceMatrix pm = getPriceMatrixController().getInwardMemberDisCount(getPatientEncounter().getPaymentMethod(),
                    null, getPatientEncounter().getCreditCompany(), inwardChargeType, getPatientEncounter().getAdmissionType(), bf.getRoomFacilityCharge().getRoomCategory());

            if (pm != null) {
                disTot += updatePatientMoCharge(bf, pm.getDiscountPercent());
            }
            // No membership-discount row: keep the Inward Discount Matrix
            // discount that setPatientRoomData() has just applied per room
            // category (issue #24011). It is already netted into the room
            // line total, so nothing is added to the returned discount.
        }

        disTot += calDiscountServicePatientItems(inwardChargeType);

        return disTot;
    }

    private double updatePatientMoCharge(PatientRoom patientRoom, double discountPercent) {
        double value = patientRoom.getCalculatedMoCharge();
        double dis = (value * discountPercent) / 100;
        patientRoom.setDiscountMoCharge(dis);
        // patientRoom.setAdjustedMoCharge(value);
        getPatientRoomFacade().edit(patientRoom);

        return dis;
    }

    private double updatePatientMedicalCareIcuCharge(InwardChargeType inwardChargeType) {
        List<PatientRoom> list = getInwardBean().fetchPatientRoomAll(getPatientEncounter(), childPatientEncouters);
        double disTot = 0;
        if (list == null || list.isEmpty()) {
            return disTot;
        }

        for (PatientRoom bf : list) {
            if (getInwardBean().isTheatreTimeAsOt(bf)) {
                continue;
            }
            PriceMatrix pm = getPriceMatrixController().getInwardMemberDisCount(getPatientEncounter().getPaymentMethod(),
                    null, getPatientEncounter().getCreditCompany(), inwardChargeType, getPatientEncounter().getAdmissionType(), bf.getRoomFacilityCharge().getRoomCategory());

            if (pm != null) {
                disTot += updatePatientMedicalCareIcuCharge(bf, pm.getDiscountPercent());
            }
            // No membership-discount row: keep the Inward Discount Matrix
            // discount that setPatientRoomData() has just applied per room
            // category (issue #24011). It is already netted into the room
            // line total, so nothing is added to the returned discount.
        }

        disTot += calDiscountServicePatientItems(inwardChargeType);

        return disTot;
    }

    private double updatePatientMedicalCareIcuCharge(PatientRoom patientRoom, double discountPercent) {
        double value = patientRoom.getCalculatedMedicalCareCharge();
        double dis = (value * discountPercent) / 100;
        patientRoom.setDiscountMedicalCareCharge(dis);
        //  patientRoom.setAjdustedMedicalCareCharge(value);
        getPatientRoomFacade().edit(patientRoom);

        return dis;
    }

    private double updatePatientAdministrationCharge(InwardChargeType inwardChargeType) {
        List<PatientRoom> list = getInwardBean().fetchPatientRoomAll(getPatientEncounter(), childPatientEncouters);
        double disTot = 0;
        if (list == null || list.isEmpty()) {
            return disTot;
        }

        for (PatientRoom bf : list) {
            if (getInwardBean().isTheatreTimeAsOt(bf)) {
                continue;
            }
            PriceMatrix pm = getPriceMatrixController().getInwardMemberDisCount(getPatientEncounter().getPaymentMethod(),
                    null, getPatientEncounter().getCreditCompany(), inwardChargeType, getPatientEncounter().getAdmissionType(), bf.getRoomFacilityCharge().getRoomCategory());
            if (pm != null) {
                disTot += updatePatientAdministrationCharge(bf, pm.getDiscountPercent());
            }
            // No membership-discount row: keep the Inward Discount Matrix
            // discount that setPatientRoomData() has just applied per room
            // category (issue #24011). It is already netted into the room
            // line total, so nothing is added to the returned discount.
        }

        disTot += calDiscountServicePatientItems(inwardChargeType);

        return disTot;
    }

    private double updatePatientAdministrationCharge(PatientRoom patientRoom, Double discountPercent) {
        double value = patientRoom.getCalculatedAdministrationCharge();

        double dis = (value * discountPercent) / 100;
        patientRoom.setDiscountAdministrationCharge(dis);
        //  patientRoom.setAjdustedAdministrationCharge(value);
        getPatientRoomFacade().edit(patientRoom);

        return dis;
    }

    private double updatePatientLinenCharge(InwardChargeType inwardChargeType) {
        List<PatientRoom> list = getInwardBean().fetchPatientRoomAll(getPatientEncounter(), childPatientEncouters);
        double disTot = 0;
        if (list == null || list.isEmpty()) {
            return disTot;
        }

        for (PatientRoom bf : list) {
            if (getInwardBean().isTheatreTimeAsOt(bf)) {
                continue;
            }
            PriceMatrix pm = getPriceMatrixController().getInwardMemberDisCount(getPatientEncounter().getPaymentMethod(),
                    null, getPatientEncounter().getCreditCompany(), inwardChargeType, getPatientEncounter().getAdmissionType(), bf.getRoomFacilityCharge().getRoomCategory());
            if (pm != null) {
                disTot += updatePatientLinenCharge(bf, pm.getDiscountPercent());
            }
            // No membership-discount row: keep the Inward Discount Matrix
            // discount that setPatientRoomData() has just applied per room
            // category (issue #24011). It is already netted into the room
            // line total, so nothing is added to the returned discount.
        }

        disTot += calDiscountServicePatientItems(inwardChargeType);
        return disTot;
    }

    private double updatePatientLinenCharge(PatientRoom patientRoom, double discountPercent) {
        double value = patientRoom.getCalculatedLinenCharge();
        double dis = (value * discountPercent) / 100;
        patientRoom.setDiscountLinenCharge(dis);
        //    patientRoom.setAjdustedLinenCharge(value);
        getPatientRoomFacade().edit(patientRoom);
        return dis;
    }

    private double updatePatientNursingCharge(InwardChargeType inwardChargeType) {
        List<PatientRoom> list = getInwardBean().fetchPatientRoomAll(getPatientEncounter(), childPatientEncouters);
        double disTot = 0;
        if (list == null || list.isEmpty()) {
            return disTot;
        }

        for (PatientRoom bf : list) {
            if (getInwardBean().isTheatreTimeAsOt(bf)) {
                continue;
            }
            PriceMatrix pm = getPriceMatrixController().getInwardMemberDisCount(getPatientEncounter().getPaymentMethod(),
                    null, getPatientEncounter().getCreditCompany(), inwardChargeType, getPatientEncounter().getAdmissionType(), bf.getRoomFacilityCharge().getRoomCategory());

            if (pm != null) {
                disTot += updatePatientNursingCharge(bf, pm.getDiscountPercent());
            }
            // No membership-discount row: keep the Inward Discount Matrix
            // discount that setPatientRoomData() has just applied per room
            // category (issue #24011). It is already netted into the room
            // line total, so nothing is added to the returned discount.
        }

        disTot += calDiscountServicePatientItems(inwardChargeType);

        return disTot;
    }

    private double updatePatientNursingCharge(PatientRoom patientRoom, double discountPercent) {
        double value = patientRoom.getCalculatedNursingCharge();
        double dis = (value * discountPercent) / 100;
        patientRoom.setDiscountNursingCharge(dis);
        //   patientRoom.setAjdustedNursingCharge(value);
        getPatientRoomFacade().edit(patientRoom);

        return dis;
    }

    // TODO(body: retention_calls_stubbed_member:createChargeItemTotals)
    public void updatePatientItem(PatientItem patientItem) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updatePatientItem — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updatePatientItem)
    public void stopTimedService(PatientItem patientItem) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for stopTimedService — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createChargeItemTotals)
    public void deleteTimedService(PatientItem patientItem) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for deleteTimedService — see lower::lir's module docs");
    }

    public void markTimedServiceAsChecked(PatientItem patientItem) {
        Bill b = billOfTimedService(patientItem);
        if (b == null) {
            return;
        }
        if (b.getCheckedBy() != null) {
            JsfUtil.addErrorMessage("This timed service has already been checked.");
            return;
        }
        // A running service has no final amount yet - its charge keeps growing,
        // and the discharge closes it and reprices it (see
        // finalizeRunningTimedServices). Checking one would stamp a verification
        // on a figure the system itself is about to change, which is exactly
        // what the checked-is-frozen rule exists to prevent. Verify a finished
        // charge, not a growing one.
        if (patientItem.getToTime() == null) {
            JsfUtil.addErrorMessage("This timed service is still running. Press Stop, or enter a Stopped Time and press Update, before checking it.");
            return;
        }
        b.setCheckeAt(new Date());
        b.setCheckedBy(getSessionController().getLoggedUser());
        getBillFacade().edit(b);

        patientItems = null;
        JsfUtil.addSuccessMessage("Timed service checked.");
    }

    public void markTimedServiceAsUnChecked(PatientItem patientItem) {
        Bill b = billOfTimedService(patientItem);
        if (b == null) {
            return;
        }
        if (b.getCheckedBy() == null) {
            JsfUtil.addErrorMessage("This timed service has not been checked.");
            return;
        }
        b.setCheckeAt(null);
        b.setCheckedBy(null);
        getBillFacade().edit(b);

        patientItems = null;
        JsfUtil.addSuccessMessage("Timed service unchecked.");
    }

    private Bill billOfTimedService(PatientItem patientItem) {
        if ((patientItem == null) || (patientItem.getBill() == null)) {
            JsfUtil.addErrorMessage("This timed service has no bill of its own and cannot be checked.");
            return null;
        }
        Bill b = patientItem.getBill();
        if (b.isRetired() || b.isCancelled()) {
            JsfUtil.addErrorMessage("This timed service's bill has been removed or cancelled.");
            return null;
        }
        if ((b.getPatientEncounter() != null) && b.getPatientEncounter().isPaymentFinalized()) {
            JsfUtil.addErrorMessage("Final payment has been settled for this admission. Bills can no longer be checked or unchecked.");
            return null;
        }
        return b;
    }

    // TODO(body: retention_calls_stubbed_member:hasOverlap)
    public void checkBeforeUpdatePatientRoom(PatientRoom patientRoom) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkBeforeUpdatePatientRoom — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:updatePatientRoom)
    public void confirmUpdatePatientRoomWithOverlap() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for confirmUpdatePatientRoomWithOverlap — see lower::lir's module docs");
    }

    public PatientRoom getPendingOverlapRoom() {
        return pendingOverlapRoom;
    }

    public String getPendingOverlapDescription() {
        return getOverlapDescription(pendingOverlapRoom);
    }

    public List<PatientRoom> getOverlappingRooms(PatientRoom patientRoom) {
        if (patientRoom == null || patientRoom.getAdmittedAt() == null || patientRoom.getPatientEncounter() == null) {
            return new ArrayList<>();
        }
        // A retired stay is a room record that was withdrawn - it never occupied the
        // bed, so it can neither have nor cause a conflict. The JPQL below already
        // keeps retired rows out of the candidate side; this guards the subject side,
        // which a caller can still reach with a stale in-memory row (Issue #23641).
        if (patientRoom.isRetired()) {
            return new ArrayList<>();
        }
        if (patientRoom.getDischargedAt() != null && patientRoom.getDischargedAt().before(patientRoom.getAdmittedAt())) {
            return new ArrayList<>();
        }
        if (patientRoom instanceof GuardianRoom || patientRoom instanceof TheatreRoom) {
            return new ArrayList<>();
        }
        StringBuilder jpql = new StringBuilder();
        jpql.append("SELECT pr2 FROM PatientRoom pr2 WHERE pr2.retired = false ");
        jpql.append("AND TYPE(pr2) != :guardianClass AND TYPE(pr2) != :theatreClass ");
        Map<String, Object> params = new HashMap<>();
        params.put("guardianClass", GuardianRoom.class);
        params.put("theatreClass", TheatreRoom.class);
        if (patientRoom.getId() != null) {
            jpql.append("AND pr2.id != :excludeId ");
            params.put("excludeId", patientRoom.getId());
        }
        if (patientRoom.getRoomFacilityCharge() != null) {
            jpql.append("AND (pr2.patientEncounter = :pe OR pr2.roomFacilityCharge = :rfc) ");
            params.put("rfc", patientRoom.getRoomFacilityCharge());
        } else {
            jpql.append("AND pr2.patientEncounter = :pe ");
        }
        params.put("pe", patientRoom.getPatientEncounter());
        if (patientRoom.getDischargedAt() != null) {
            jpql.append("AND pr2.admittedAt < :to ");
            params.put("to", patientRoom.getDischargedAt());
        }
        jpql.append("AND (pr2.dischargedAt IS NULL OR pr2.dischargedAt > :from)");
        params.put("from", patientRoom.getAdmittedAt());
        // TemporalType.TIMESTAMP is required: the 2-arg findByJpql overload binds
        // every Date with TemporalType.DATE, truncating admittedAt/dischargedAt to
        // midnight, so two stays merely sharing a calendar day were reported as
        // overlapping even when the times did not actually conflict.
        List<PatientRoom> overlaps = getPatientRoomFacade().findByJpql(jpql.toString(), params, TemporalType.TIMESTAMP);
        if (overlaps == null) {
            return new ArrayList<>();
        }
        // Re-assert every condition in memory. The query already applies them, but
        // repeating the rule here keeps it enforced when a row arrives from a stale
        // persistence context, and makes it unit testable without a database.
        List<PatientRoom> conflicts = new ArrayList<>();
        for (PatientRoom candidate : overlaps) {
            if (isOverlapConflict(patientRoom, candidate)) {
                conflicts.add(candidate);
            }
        }
        return conflicts;
    }

    static boolean isOverlapConflict(PatientRoom subject, PatientRoom candidate) {
        if (subject == null || candidate == null || subject == candidate) {
            return false;
        }
        if (subject.getId() != null && subject.getId().equals(candidate.getId())) {
            return false;
        }
        if (subject.isRetired() || candidate.isRetired()) {
            return false;
        }
        if (isGuardianOrTheatreRoom(subject) || isGuardianOrTheatreRoom(candidate)) {
            return false;
        }
        Date from = subject.getAdmittedAt();
        Date to = subject.getDischargedAt();
        if (from == null || candidate.getAdmittedAt() == null) {
            return false;
        }
        if (to != null && to.before(from)) {
            return false;
        }
        if (!isSameEncounter(subject, candidate) && !isSameBed(subject, candidate)) {
            return false;
        }
        if (to != null && !candidate.getAdmittedAt().before(to)) {
            return false;
        }
        return candidate.getDischargedAt() == null || candidate.getDischargedAt().after(from);
    }

    private static boolean isGuardianOrTheatreRoom(PatientRoom patientRoom) {
        return patientRoom instanceof GuardianRoom || patientRoom instanceof TheatreRoom;
    }

    private static boolean isSameEncounter(PatientRoom a, PatientRoom b) {
        return ((a.getPatientEncounter() != null) && (b.getPatientEncounter() != null)) && a.getPatientEncounter().equals(b.getPatientEncounter());
    }

    private static boolean isSameBed(PatientRoom a, PatientRoom b) {
        return ((a.getRoomFacilityCharge() != null) && (b.getRoomFacilityCharge() != null)) && a.getRoomFacilityCharge().equals(b.getRoomFacilityCharge());
    }

    // TODO(body: retention_calls_stubbed_member:overlappingRoomsForRequest)
    public boolean hasOverlap(PatientRoom patientRoom) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for hasOverlap — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getCurrentPhaseId)
    private List<PatientRoom> overlappingRoomsForRequest(PatientRoom patientRoom) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for overlappingRoomsForRequest — see lower::lir's module docs");
    }

    public String getOverlapDescription(PatientRoom patientRoom) {
        return describeOverlaps(patientRoom, overlappingRoomsForRequest(patientRoom), resolveStayWindowPattern());
    }

    private String resolveStayWindowPattern() {
        if ((sessionController != null) && (sessionController.getApplicationPreference() != null)) {
            return sessionController.getApplicationPreference().getShortDateTimeFormat();
        }
        return DEFAULT_STAY_WINDOW_PATTERN;
    }

    static String describeOverlaps(PatientRoom subject, List<PatientRoom> overlaps, String dateTimePattern) {
        if (overlaps == null || overlaps.isEmpty()) {
            return "";
        }
        StringBuilder sb = new StringBuilder("Overlaps with ");
        for (int i = 0; i < overlaps.size(); i++) {
            if (i > 0) {
                sb.append("; ");
            }
            sb.append(describeOverlap(subject, overlaps.get(i), dateTimePattern));
        }
        return sb.toString();
    }

    private static String describeOverlap(PatientRoom subject, PatientRoom other, String dateTimePattern) {
        String roomName = other.getRoomFacilityCharge() != null && other.getRoomFacilityCharge().getName() != null
                ? other.getRoomFacilityCharge().getName() : "an unnamed room";
        if (subject != null && isSameEncounter(subject, other)) {
            return roomName + (other.getDischargedAt() == null ? " (Active)" : " (Left)");
        }
        StringBuilder sb = new StringBuilder(roomName);
        sb.append(" - held by ").append(bhtLabelOf(other));
        String patientName = patientNameOf(other);
        if (patientName != null && !patientName.trim().isEmpty()) {
            sb.append(" (").append(patientName.trim()).append(")");
        }
        sb.append(", ").append(stayWindowOf(other, dateTimePattern));
        return sb.toString();
    }

    private static String bhtLabelOf(PatientRoom patientRoom) {
        PatientEncounter pe = patientRoom.getPatientEncounter();
        String bhtNo = pe != null ? pe.getBhtNo() : null;
        return bhtNo == null || bhtNo.trim().isEmpty() ? "another patient" : bhtNo.trim();
    }

    private static String patientNameOf(PatientRoom patientRoom) {
        PatientEncounter pe = patientRoom.getPatientEncounter();
        if (((pe == null) || (pe.getPatient() == null)) || (pe.getPatient().getPerson() == null)) {
            return null;
        }
        return pe.getPatient().getPerson().getName();
    }

    private static String stayWindowOf(PatientRoom patientRoom, String dateTimePattern) {
        String pattern = dateTimePattern == null || dateTimePattern.trim().isEmpty()
                ? DEFAULT_STAY_WINDOW_PATTERN : dateTimePattern;
        SimpleDateFormat formatter;
        try {
            formatter = new SimpleDateFormat(pattern, Locale.ENGLISH);
        } catch (IllegalArgumentException e) {
            // A malformed preference must not take the whole room table down.
            formatter = new SimpleDateFormat(DEFAULT_STAY_WINDOW_PATTERN, Locale.ENGLISH);
        }
        String from = patientRoom.getAdmittedAt() == null ? "unknown" : formatter.format(patientRoom.getAdmittedAt());
        String to = patientRoom.getDischargedAt() == null ? "still in room" : formatter.format(patientRoom.getDischargedAt());
        return from + " to " + to;
    }

    // TODO(body: retention_calls_stubbed_member:hasOverlap)
    public boolean isAnyRoomOverlapping() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isAnyRoomOverlapping — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public void updatePatientRoom(PatientRoom patientRoom) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updatePatientRoom — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public void updateChargesForRoom(PatientRoom pr) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateChargesForRoom — see lower::lir's module docs");
    }

    public void updatePrintingPatientRoom(PatientRoom patientRoom) {
        if (patientRoom.getId() != null) {
            getPatientRoomFacade().edit(patientRoom);
        } else {
            getPatientRoomFacade().create(patientRoom);
        }

        patientRoom.setCurrentRoomCharge(patientRoom.getRoomFacilityCharge().getRoomCharge());
        calCulateRoomCharge(patientRoom);

        updatePaitentRoomAdjustedTotal();
    }

    private void updatePaitentRoomAdjustedTotal() {
        for (ChargeItemTotal cit : chargeItemTotals) {
            if (cit.getInwardChargeType() == InwardChargeType.RoomCharges) {
                double dbl = 0;
                for (PatientRoom pr : cit.getPatientRooms()) {
                    if (pr.getReferencePatientRoom() != null) {
                        dbl += pr.getReferencePatientRoom().getCalculatedRoomCharge();
                    }
                }
                cit.setAdjustedTotal(dbl);
            }
        }
    }

    private void calCulateRoomCharge(PatientRoom p) {
        double charge;
        if ((p.getRoomFacilityCharge() == null) || (p.getCurrentRoomCharge() == 0)) {
            return;
        }
        TimedItemFee timedFee = p.getRoomFacilityCharge().getTimedItemFee();
        double roomCharge = p.getCurrentRoomCharge();
        charge = roomCharge * getInwardBean().calCount(timedFee, p.getAdmittedAt(), p.getDischargedAt());
        p.setCalculatedRoomCharge(charge);
    }

    private boolean checkDischargeTime() {
        if (getPatientEncounter() == null) {
            return true;
        }

        if (getPatientEncounter().getDateOfAdmission() == null) {
            return true;
        }

        if (date == null) {
            return true;
        }

        if (getPatientEncounter().getDateOfAdmission().after(date)) {
            JsfUtil.addErrorMessage("Check Discharge Time should be after Admitted Time");
            return true;
        }

        if (getPatientEncounter().getAdmissionType() != null
                && getPatientEncounter().getAdmissionType().isRoomChargesAllowed()) {
            boolean nursingDischargeRequired = configOptionApplicationController.getBooleanValueByKey(
                    "Inward Administrative Discharge - Require Nursing Discharge", true);
            if (nursingDischargeRequired && !getPatientEncounter().isNursingDischarged()) {
                JsfUtil.addErrorMessage("Nursing discharge must be completed before the bill can be settled.");
                return true;
            }
            Date nursingDt = getPatientEncounter().getNursingDischargeDateTime();
            if (nursingDt != null && date.before(nursingDt)) {
                JsfUtil.addErrorMessage("Discharge time must be on or after the nursing discharge time.");
                return true;
            }
            Date roomDt = getPatientEncounter().getRoomDischargeDateTime();
            if (roomDt != null && date.before(roomDt)) {
                JsfUtil.addErrorMessage("Discharge time must be on or after the room discharge time.");
                return true;
            }
        }

        return false;
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public void checkDate() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkDate — see lower::lir's module docs");
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    private void updatePaymentBillList() {
        for (Bill bill : getPaymentBill()) {
            //getBillBean().updateInwardDipositList(getCurrent().getPatientEncounter(), b);
            if (getCurrent().getPatientEncounter() != null && bill != null) {
                if (getCurrent().getPatientEncounter().isPaymentFinalized() && getCurrent().getPatientEncounter().getFinalBill() != null) {
                    bill.setForwardReferenceBill(getCurrent().getPatientEncounter().getFinalBill());
                    getBillFacade().edit(bill);
                    if (!getCurrent().getPatientEncounter().getFinalBill().getBackwardReferenceBills().contains(bill)) {
                        getCurrent().getPatientEncounter().getFinalBill().getBackwardReferenceBills().add(bill);
                    }
                    getBillFacade().edit(patientEncounter.getFinalBill());
                }
            }
        }
    }

    // TODO(body: retention_calls_stubbed_member:errorCheck)
    public void settleOriginalBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleOriginalBill — see lower::lir's module docs");
    }

    private void ensureOriginalBillSaved() {
        if (originalBill != null && originalBill.getId() != null) {
            return;
        }
        saveOriginalBill();
        saveOriginalBillItem();
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void createTempBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTempBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:errorCheck)
    public void saveProvisionalBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveProvisionalBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createInwardFinalBillNotification)
    public void settle() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settle — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:addStartShiftFirstMessageForRedirect)
    public String navigateToCollectPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToCollectPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:convertProvisionalToFinalBill)
    public String settleProvisionalBill(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleProvisionalBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createCreditBillForCreditCompany)
    private boolean convertProvisionalToFinalBill(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for convertProvisionalToFinalBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public String createNewVersionFromBill(Bill sourceBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createNewVersionFromBill — see lower::lir's module docs");
    }

    private List<CreditCompanyAllocation> rebuildAllocationsFromSourceBill(Bill sourceBill) {
        List<CreditCompanyAllocation> allocations = new ArrayList<>();
        String jpql = "select b from Bill b where b.referenceBill = :sourceBill and b.billTypeAtomic = :atomic and b.cancelled = false";
        Map<String, Object> params = new HashMap<>();
        params.put("sourceBill", sourceBill);
        params.put("atomic", BillTypeAtomic.INWARD_FINAL_BILL_PAYMENT_BY_CREDIT_COMPANY);
        List<Bill> ccBills = getBillFacade().findByJpql(jpql, params);

        Map<Institution, Double> allocatedByCompany = new LinkedHashMap<>();
        if (ccBills != null) {
            for (Bill ccBill : ccBills) {
                // Sum rather than overwrite: normally one CC bill per institution, but
                // duplicate EncounterCreditCompany registrations for the same institution
                // are possible via older data paths (e.g. AdmissionController), which
                // would otherwise silently drop all but the last bill's amount here.
                allocatedByCompany.merge(ccBill.getCreditCompany(), ccBill.getNetTotal(), Double::sum);
            }
        }

        double allocatedSoFar = 0.0;
        List<EncounterCreditCompany> eccs = fillCreditCompaniesByPatient(sourceBill.getPatientEncounter());
        if (eccs != null && !eccs.isEmpty()) {
            eccs.sort(Comparator.comparing(
                    ecc -> ecc.getInstitution() != null ? ecc.getInstitution().getName() : "",
                    Comparator.nullsLast(Comparator.naturalOrder())));
            for (EncounterCreditCompany ecc : eccs) {
                Double amount = allocatedByCompany.remove(ecc.getInstitution());
                double allocated = amount != null ? amount : 0.0;
                allocations.add(new CreditCompanyAllocation(ecc, allocated));
                allocatedSoFar += allocated;
            }
        }
        // Any CC bill for a company no longer in the encounter's active list (e.g.
        // retired since the source bill was settled) still keeps its allocated
        // amount visible instead of silently dropping it.
        for (Map.Entry<Institution, Double> leftover : allocatedByCompany.entrySet()) {
            allocations.add(new CreditCompanyAllocation(leftover.getKey(), leftover.getValue()));
            allocatedSoFar += leftover.getValue();
        }

        double newLiveNetDue = Math.max(0.0, (grantTotal - discount) - paidByPatient - paidByCompany);
        double patientPortion = Math.max(0.0, newLiveNetDue - allocatedSoFar);
        allocations.add(new CreditCompanyAllocation(patientPortion, true));

        return allocations;
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void createCreditBillForCreditCompany(PatientEncounter patientEncounter, Double netTotal) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createCreditBillForCreditCompany — see lower::lir's module docs");
    }

    public List<EncounterCreditCompany> fillCreditCompaniesByPatient(PatientEncounter patientEncounter) {
        List<EncounterCreditCompany> encounterCreditCompanys = new ArrayList<>();
        String sql = (("select ecc from EncounterCreditCompany ecc" + "  where ecc.retired=false ") + " and ecc.patientEncounter=:pEnc ") + " order by ecc.id ";
        HashMap hm = new HashMap();
        hm.put("pEnc", patientEncounter);
        encounterCreditCompanys = encounterCreditCompanyFacade.findByJpql(sql, hm);
        return encounterCreditCompanys;
    }

    public String creditCompanyNamesForPrint(Bill bill) {
        if (bill == null) {
            return "";
        }
        LinkedHashSet<String> names = new LinkedHashSet<>();
        if (bill.getPatientEncounter() != null) {
            List<EncounterCreditCompany> eccs = fillCreditCompaniesByPatient(bill.getPatientEncounter());
            if (eccs != null) {
                for (EncounterCreditCompany ecc : eccs) {
                    if (ecc.getInstitution() != null && ecc.getInstitution().getName() != null
                            && !ecc.getInstitution().getName().trim().isEmpty()) {
                        names.add(ecc.getInstitution().getName().trim());
                    }
                }
            }
        }
        if (names.isEmpty() && bill.getCreditCompany() != null && bill.getCreditCompany().getName() != null) {
            names.add(bill.getCreditCompany().getName().trim());
        }
        return String.join(", ", names);
    }

    public List<CreditCompanyAllocation> creditCompanyDueBreakdownForPrint(Bill bill) {
        List<CreditCompanyAllocation> breakdown = new ArrayList<>();
        if (bill == null) {
            return breakdown;
        }
        String sql = "Select b from Bill b where b.retired=false "
                + "and (b.cancelled=false or b.cancelled is null) "
                + "and b.billTypeAtomic=:bta and b.referenceBill=:ref";
        HashMap<String, Object> hm = new HashMap<>();
        hm.put("bta", BillTypeAtomic.INWARD_FINAL_BILL_PAYMENT_BY_CREDIT_COMPANY);
        hm.put("ref", bill);
        List<Bill> commitmentBills = getBillFacade().findByJpql(sql, hm);
        List<BillTypeAtomic> settlementTypes =
                BillTypeAtomic.findByCountedServiceType(CountedServiceType.CREDIT_SETTLE_BY_COMPANY);
        double totalCommitted = 0.0;
        for (Bill cb : commitmentBills) {
            totalCommitted += cb.getNetTotal();
            String settledSql = "Select sum(bi.netValue) from BillItem bi where bi.retired=false "
                    + "and bi.referenceBill=:bill and bi.bill.billTypeAtomic in :types";
            HashMap<String, Object> sp = new HashMap<>();
            sp.put("bill", cb);
            sp.put("types", settlementTypes);
            double settled = getBillItemFacade().findDoubleByJpql(settledSql, sp);
            double due = cb.getNetTotal() - settled;
            if (due > 0.01) {
                breakdown.add(new CreditCompanyAllocation(cb.getCreditCompany(), due));
            }
        }
        PatientEncounter pe = bill.getPatientEncounter();
        double patientPortion = Math.max(0.0, bill.getNetTotal() - totalCommitted);
        double paidByPatient = pe == null ? 0.0
                : getInwardBean().getPaidValue(pe) + inwardPaymentController.getPostFinalPaymentTotal(pe);
        double patientDue = Math.max(0.0, patientPortion - paidByPatient);
        if (patientDue > 0.01) {
            breakdown.add(new CreditCompanyAllocation(patientDue, true));
        }
        return breakdown;
    }

    public void saveCreditBillForCreditCompany(PatientEncounter pe, EncounterCreditCompany ecc, Double value) {
        saveCCBill(pe, ecc, value);
    }

    private void rebuildCreditCompanyAllocations() {
        if (getPatientEncounter() == null
                || getPatientEncounter().getPaymentMethod() != PaymentMethod.Credit) {
            return;
        }
        // When creating a new final bill version, the allocation list was already
        // seeded from the source bill's credit-company split (see
        // createNewVersionFromBill/rebuildAllocationsFromSourceBill) — clicking
        // Process here must not discard that starting point. In the normal
        // interim-settle flow, always rebuild from live data.
        if (!creatingNewVersion) {
            creditCompanyAllocations = null;
        }
        populateCreditCompanyAllocations();
    }

    // TODO(body: retention_calls_stubbed_member:updateTotal)
    public void processFinalBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processFinalBill — see lower::lir's module docs");
    }

    private void populateCreditCompanyAllocations() {
        // Preserve cashier-entered amounts — only build the list when it is empty/null
        if (creditCompanyAllocations != null && !creditCompanyAllocations.isEmpty()) {
            return;
        }
        creditCompanyAllocations = new ArrayList<>();
        double remaining = Math.max(0.0, (grantTotal - discount) - paidByPatient - paidByCompany);
        List<EncounterCreditCompany> eccs = fillCreditCompaniesByPatient(patientEncounter);
        if (eccs != null && !eccs.isEmpty()) {
            // Sort by institution name for a stable, deterministic split order
            eccs.sort(Comparator.comparing(
                    ecc -> ecc.getInstitution() != null ? ecc.getInstitution().getName() : "",
                    Comparator.nullsLast(Comparator.naturalOrder())));
            // Every registered company gets a row (0.00 when the due is already
            // covered) so the cashier can redistribute freely. Auto-split honours
            // each company's credit limit as a guide when one is recorded (>0);
            // an unset/zero limit (now optional) is treated as no cap rather than
            // always suggesting 0. Manual edits afterwards are not capped either way.
            for (EncounterCreditCompany ecc : eccs) {
                double cap = ecc.getCreditLimit() > 0 ? ecc.getCreditLimit() : remaining;
                double alloc = Math.min(Math.max(0.0, remaining), cap);
                creditCompanyAllocations.add(new CreditCompanyAllocation(ecc, alloc));
                remaining -= alloc;
            }
        } else if (patientEncounter.getCreditCompany() != null) {
            creditCompanyAllocations.add(new CreditCompanyAllocation(patientEncounter.getCreditCompany(),
                    Math.max(0.0, remaining)));
            remaining = 0;
        }
        // The patient co-payment row is ALWAYS shown (even at 0.00) so it can be
        // adjusted by hand against the company rows.
        creditCompanyAllocations.add(new CreditCompanyAllocation(Math.max(0.0, remaining), true));
    }

    private boolean checkCreditAllocationTotal() {
        if (getPatientEncounter() == null
                || getPatientEncounter().getPaymentMethod() != PaymentMethod.Credit) {
            return false;
        }
        double expected = Math.max(0.0, (grantTotal - discount) - paidByPatient - paidByCompany);
        if (expected > 0 && (creditCompanyAllocations == null || creditCompanyAllocations.isEmpty())) {
            JsfUtil.addErrorMessage("Please allocate the full credit due amount before settlement");
            return true;
        }
        // Credit limits are enforced only when auto-generating the split; the
        // cashier may exceed them when adjusting by hand. The only hard rules at
        // settlement: no negative rows, and the rows must add up to the net due.
        double totalAllocated = 0.0;
        for (CreditCompanyAllocation alloc : creditCompanyAllocations) {
            if (alloc.getAllocatedAmount() < 0) {
                JsfUtil.addErrorMessage("Allocated amounts cannot be negative");
                return true;
            }
            totalAllocated += alloc.getAllocatedAmount();
        }
        if (Math.abs(totalAllocated - expected) > 0.01) {
            if (configOptionApplicationController.getBooleanValueByKey("Block Inward Final Bill When Credit Allocation Total Differs From Net Due Amount", true)) {
                JsfUtil.addErrorMessage("Total allocation (" + String.format("%.2f", totalAllocated)
                        + ") must equal the net due amount (" + String.format("%.2f", expected)
                        + "). Difference: " + String.format("%.2f", totalAllocated - expected));
                return true;
            }
        }
        return false;
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:not_a_page_command)
    public void addNewCreditCompany() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addNewCreditCompany — see lower::lir's module docs");
    }

    private boolean addNewCreditCompanyInternal() {
        if (patientEncounter == null) {
            JsfUtil.addErrorMessage("No admission selected");
            return false;
        }
        if (patientEncounter.getPaymentMethod() != PaymentMethod.Credit) {
            JsfUtil.addErrorMessage("Credit companies can only be added to a credit admission");
            return false;
        }
        if (newEncounterCreditCompany == null || newEncounterCreditCompany.getInstitution() == null) {
            JsfUtil.addErrorMessage("Please select a credit company");
            return false;
        }
        if (creditCompanyAllocations == null) {
            creditCompanyAllocations = new ArrayList<>();
        }
        // Check what is actually registered against the encounter, not just what is
        // on screen: populateCreditCompanyAllocations() stops allocating once the due
        // is covered, so a registered company can be absent from the allocation list
        // and would otherwise be persisted a second time here.
        for (EncounterCreditCompany registered : fillCreditCompaniesByPatient(patientEncounter)) {
            if (newEncounterCreditCompany.getInstitution().equals(registered.getInstitution())) {
                JsfUtil.addErrorMessage(newEncounterCreditCompany.getInstitution().getName()
                        + " is already registered for this BHT");
                return false;
            }
        }
        for (CreditCompanyAllocation alloc : creditCompanyAllocations) {
            if (!alloc.isPatientPortion()
                    && newEncounterCreditCompany.getInstitution().equals(alloc.getCreditCompany())) {
                JsfUtil.addErrorMessage(newEncounterCreditCompany.getInstitution().getName()
                        + " is already allocated for this BHT");
                return false;
            }
        }

        newEncounterCreditCompany.setPatientEncounter(patientEncounter);
        newEncounterCreditCompany.setCreatedAt(new Date());
        newEncounterCreditCompany.setCreater(sessionController.getLoggedUser());
        newEncounterCreditCompany.setRetired(false);
        encounterCreditCompanyFacade.create(newEncounterCreditCompany);

        double expected = Math.max(0.0, (grantTotal - discount) - paidByPatient - paidByCompany);
        double ccSum = 0.0;
        for (CreditCompanyAllocation alloc : creditCompanyAllocations) {
            if (!alloc.isPatientPortion()) {
                ccSum += alloc.getAllocatedAmount();
            }
        }
        double remainingDue = expected - ccSum;
        // Suggested amount only — the cashier can raise it further in the allocation
        // table (checkCreditAllocationTotal doesn't cap by credit limit). A recorded
        // limit (>0) is used as the suggestion cap; an optional/unset limit suggests
        // the full remaining due instead of always defaulting to 0.
        double cap = newEncounterCreditCompany.getCreditLimit() > 0 ? newEncounterCreditCompany.getCreditLimit() : remainingDue;
        double allocatable = Math.max(0.0, Math.min(remainingDue, cap));
        creditCompanyAllocations.add(new CreditCompanyAllocation(newEncounterCreditCompany, allocatable));
        moveCompanyRowsAbovePatientRow();
        recalculatePatientPortion();

        JsfUtil.addSuccessMessage(newEncounterCreditCompany.getInstitution().getName() + " added");
        newEncounterCreditCompany = new EncounterCreditCompany();
        return true;
    }

    public void prepareNewCreditCompany() {
        newEncounterCreditCompany = new EncounterCreditCompany();
    }

    private void moveCompanyRowsAbovePatientRow() {
        if (creditCompanyAllocations == null) {
            return;
        }
        creditCompanyAllocations.sort(Comparator.comparing(CreditCompanyAllocation::isPatientPortion));
    }

    public EncounterCreditCompany getNewEncounterCreditCompany() {
        if (newEncounterCreditCompany == null) {
            newEncounterCreditCompany = new EncounterCreditCompany();
        }
        return newEncounterCreditCompany;
    }

    public void setNewEncounterCreditCompany(EncounterCreditCompany newEncounterCreditCompany) {
        this.newEncounterCreditCompany = newEncounterCreditCompany;
    }

    public void recalculatePatientPortion() {
        if (creditCompanyAllocations == null || creditCompanyAllocations.isEmpty()) {
            return;
        }
        double expected = Math.max(0.0, (grantTotal - discount) - paidByPatient - paidByCompany);
        double ccSum = 0.0;
        for (CreditCompanyAllocation alloc : creditCompanyAllocations) {
            if (!alloc.isPatientPortion()) {
                ccSum += alloc.getAllocatedAmount();
            }
        }
        double patientShare = expected - ccSum;
        for (CreditCompanyAllocation alloc : creditCompanyAllocations) {
            if (alloc.isPatientPortion()) {
                alloc.setAllocatedAmount(patientShare < 0 ? 0.0 : patientShare);
                return;
            }
        }
        // No patient row exists yet; add one if there is a remainder
        if (patientShare > 0.01) {
            creditCompanyAllocations.add(new CreditCompanyAllocation(patientShare, true));
        }
    }

    private void saveCCBillForAllocation(PatientEncounter pe, CreditCompanyAllocation alloc) {
        // Patient co-payment rows are NOT saved as CC commitment bills.
        // The patient settles their share via the normal inward payment flow.
        if (alloc.isPatientPortion()) {
            return;
        }
        if (alloc.getEncounterCreditCompany() != null) {
            saveCCBill(pe, alloc.getEncounterCreditCompany(), alloc.getAllocatedAmount());
        } else {
            saveCCBillByInstitution(pe, alloc.getCreditCompany(), alloc.getAllocatedAmount());
        }
    }

    private void finalizeRunningTimedServices(Date dischargeTime) {
        if (childPatientEncouters == null || childPatientEncouters.isEmpty()) {
            childPatientEncouters = getInwardBean().fetchChildPatientEncounter(getPatientEncounter());
        }
        List<PatientItem> running = getInwardBean().fetchRunningTimedPatientItems(getPatientEncounter(), childPatientEncouters);
        if (running == null || running.isEmpty()) {
            return;
        }

        int closed = 0;
        for (PatientItem pi : running) {
            if (pi.getFromTime() != null && dischargeTime.before(pi.getFromTime())) {
                continue;
            }
            // getTimedItemFee never returns null — it hands back an empty fee
            // with durationHours = 0, which would price the service at zero.
            // Check for a real fee row instead, and skip rather than wipe the
            // charge of a service nobody has configured a price for.
            if (getInwardBean().getAllTimedItemFees((TimedItem) pi.getItem()).isEmpty()) {
                continue;
            }
            pi.setToTime(dischargeTime);
            // Priced through calTotalTimedChargeForItem, the same path the
            // manual stop uses, so tiered fee blocks and foreigner rates give
            // the same amount whether a service is stopped by hand or here.
            // The foreigner flag comes from the item's own encounter, which for
            // a baby's service is the child encounter, not the mother's.
            PatientEncounter owner = pi.getPatientEncounter() != null
                    ? pi.getPatientEncounter() : getPatientEncounter();
            pi.setServiceValue(getInwardBean().calTotalTimedChargeForItem(
                    (TimedItem) pi.getItem(), pi.getFromTime(), pi.getToTime(),
                    owner.isForiegner()));
            getPatientItemFacade().edit(pi);
            syncTimedServiceCharge(pi);
            closed++;
        }

        if (closed > 0) {
            patientItems = null;
            JsfUtil.addSuccessMessage(closed + " running timed service(s) were stopped at the discharge time.");
        }
    }

    private void syncTimedServiceCharge(PatientItem patientItem) {
        if (patientItem == null || patientItem.getBillItem() == null) {
            return;
        }
        BillItem bi = patientItem.getBillItem();
        double discount = bi.getDiscount();
        bi.setGrossValue(patientItem.getServiceValue());
        bi.setNetValue(patientItem.getServiceValue() + bi.getMarginValue() - discount);
        bi.setFromTime(patientItem.getFromTime());
        bi.setToTime(patientItem.getToTime());
        getBillItemFacade().edit(bi);

        if (patientItem.getDiscount() != discount) {
            patientItem.setDiscount(discount);
            getPatientItemFacade().edit(patientItem);
        }

        Bill b = bi.getBill();
        if (b != null) {
            b.setTotal(bi.getGrossValue());
            b.setNetTotal(bi.getNetValue());
            getBillFacade().edit(b);
        }
    }

    public void dischargeCancel() {
        if (getPatientEncounter().isDischarged() == false) {
            JsfUtil.addErrorMessage("There is no discharge to cancel");
            return;
        }

        Map<String, Object> before = new LinkedHashMap<>();
        // Under the lock, so a final bill can't be saved while the discharge is cancelled.
        boolean cancelled = getFinalBillLockBean().withFinalBillVersionLock(getPatientEncounter(), () -> {
            if (isFinalizedInDatabase()) {
                return false;
            }

            if (getPatientEncounter().getCurrentPatientRoom() != null) {
                if (getPatientEncounter().getCurrentPatientRoom().getDischargedAt() == getPatientEncounter().getDateOfDischarge()) {
                    getPatientEncounter().getCurrentPatientRoom().setDischargedAt(null);
                    getPatientRoomFacade().edit(getPatientEncounter().getCurrentPatientRoom());
                }
            }

            before.put("discharged", patientEncounter.isDischarged());
            before.put("dateOfDischarge", patientEncounter.getDateOfDischarge());

            patientEncounter.setDischarged(false);
            patientEncounter.setDateOfDischarge(null);
            getPatientEncounterFacade().edit(patientEncounter);
            return true;
        });
        if (!cancelled) {
            JsfUtil.addErrorMessage("Cancel all final bills before cancelling the discharge.");
            return;
        }

        Map<String, Object> after = new LinkedHashMap<>();
        after.put("discharged", patientEncounter.isDischarged());
        after.put("dateOfDischarge", patientEncounter.getDateOfDischarge());
        auditService.logEncounterAudit(patientEncounter, "Discharge Cancelled",
                before, after, sessionController.getLoggedUser());

        JsfUtil.addSuccessMessage("Discharge Cancelled Successfully");
    }

    // TODO(body: retention_calls_stubbed_member:getChargeItemTotals)
    public void addVat() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addVat — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public void discharge() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for discharge — see lower::lir's module docs");
    }

    private boolean isFinalizedInDatabase() {
        Map<String, Object> params = new HashMap<>();
        params.put("id", getPatientEncounter().getId());
        long finalized = getPatientEncounterFacade().findLongByJpql("select count(pe) from PatientEncounter pe where pe.id = :id and pe.paymentFinalized = true", params);
        if (finalized > 0) {
            return true;
        }
        params.put("bta", BillTypeAtomic.INWARD_FINAL_BILL);
        return getBillFacade().findLongByJpql((((("select count(b) from Bill b" + " where b.patientEncounter.id = :id") + " and b.billTypeAtomic = :bta") + " and b.confirmedFinalBill = true") + " and b.retired = false") + " and b.cancelled = false", params) > 0;
    }

    // TODO(body: retention_calls_stubbed_member:checkCatTotal)
    private boolean errorCheck() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for errorCheck — see lower::lir's module docs");
    }

    private boolean discountCommentMissing(String action) {
        if (((discount > 0) && ((discountComment == null) || discountComment.trim().isEmpty())) && configOptionApplicationController.getBooleanValueByKey("Inward Final Bill - Discount Comment Required", false)) {
            JsfUtil.addErrorMessage(("Please enter a Discount Comment (reason or approver) before " + action) + " a bill with a discount.");
            return true;
        }
        return false;
    }

    // TODO(body: retention_calls_stubbed_member:getChargeItemTotals)
    private boolean checkCatTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkCatTotal — see lower::lir's module docs");
    }

    public IntrimPrintController getIntrimPrintController() {
        return intrimPrintController;
    }

    public void setIntrimPrintController(IntrimPrintController intrimPrintController) {
        this.intrimPrintController = intrimPrintController;
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public String toPrintItrim() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toPrintItrim — see lower::lir's module docs");
    }

    public boolean checkBill() {
        if (!isInwardBillCheckingEnforced()) {
            return false;
        }

        if (getInwardBean().checkByBillFee(getPatientEncounter(), new BilledBill(), BillType.InwardBill)) {
            JsfUtil.addErrorMessage("Some Inward Service Bills Are Not Checked ");
            return true;
        }

        // BillFee-side only catches inward service bills that carry fees. Timed
        // services get a bill with a BillItem and no BillFee at all
        // (InwardTimedItemController#createBillForTimedService), so an unchecked
        // timed service used to walk straight past this gate. The BillItem side
        // is a superset: every unchecked InwardBill BilledBill, fees or not.
        if (getInwardBean().checkByBillItem(getPatientEncounter(), new BilledBill(), BillType.InwardBill)) {
            JsfUtil.addErrorMessage("Some Inward Service Bills Are Not Checked ");
            return true;
        }

//        if (getInwardBean().checkByBillFee(getPatientEncounter(), new RefundBill(), BillType.InwardBill)) {
//            JsfUtil.addErrorMessage("Some Inward Service Bills Are Not Checked ");
//            return true;
//        }
        if (getInwardBean().checkByBillFee(getPatientEncounter(), new BilledBill(), BillType.InwardProfessional)) {
            JsfUtil.addErrorMessage("Some Inward Pro Bills Are Not Checked ");
            return true;
        }

//        if (getInwardBean().checkByBillFee(getPatientEncounter(), new RefundBill(), BillType.InwardProfessional)) {
//            JsfUtil.addErrorMessage("Some Inward Pro Bills Are Not Checked ");
//            return true;
//        }
        if (getInwardBean().checkByBillItem(getPatientEncounter(), new PreBill(), BillType.PharmacyBhtPre)) {
            JsfUtil.addErrorMessage("Some Pharmacy Issue Bills Are Not Checked 1 ");
            return true;
        }

        if (getInwardBean().checkByBillItem(getPatientEncounter(), new RefundBill(), BillType.PharmacyBhtPre)) {
            JsfUtil.addErrorMessage("Some Pharmacy Issue Bills Are Not Checked 2 ");
            return true;
        }

        if (getInwardBean().checkByBillItem(getPatientEncounter(), new PreBill(), BillType.StoreBhtPre)) {
            JsfUtil.addErrorMessage("Some Store Issue Bills Are Not Checked 1");
            return true;
        }

        if (getInwardBean().checkByBillItem(getPatientEncounter(), new RefundBill(), BillType.StoreBhtPre)) {
            JsfUtil.addErrorMessage("Some Store Issue Bills Are Not Checked 2");
            return true;
        }

        if (getInwardBean().checkByBillItem(getPatientEncounter(), new BilledBill(), BillType.InwardOutSideBill)) {
            JsfUtil.addErrorMessage("Some Inward Out Side Bills Are Not Checked ");
            return true;
        }

//        if (getInwardBean().checkByBillItem(getPatientEncounter(), new RefundBill(), BillType.InwardOutSideBill)) {
//            JsfUtil.addErrorMessage("Some Inward Out Side Bills Are Not Checked ");
//            return true;
//        }
        if (getInwardBean().checkByBillItem(getPatientEncounter(), new BilledBill(), BillType.InwardPaymentBill)) {
            JsfUtil.addErrorMessage("Some Inward Payment Bills Are Not Checked ");
            return true;
        }

        if (getInwardBean().checkByBillItem(getPatientEncounter(), new RefundBill(), BillType.InwardPaymentBill)) {
            JsfUtil.addErrorMessage("Some Inward Payment Bills Are Not Checked ");
            return true;
        }

        return false;
    }

    private boolean isInwardBillCheckingEnforced() {
        return configOptionApplicationController.getBooleanValueByKey(INWARD_BILL_CHECKING_REQUIRED, true);
    }

    private boolean hasAnyUncheckedInwardBills() {
        return ((((((((getInwardBean().checkByBillFee(getPatientEncounter(), new BilledBill(), BillType.InwardBill) || getInwardBean().checkByBillItem(getPatientEncounter(), new BilledBill(), BillType.InwardBill)) || getInwardBean().checkByBillFee(getPatientEncounter(), new BilledBill(), BillType.InwardProfessional)) || getInwardBean().checkByBillItem(getPatientEncounter(), new PreBill(), BillType.PharmacyBhtPre)) || getInwardBean().checkByBillItem(getPatientEncounter(), new RefundBill(), BillType.PharmacyBhtPre)) || getInwardBean().checkByBillItem(getPatientEncounter(), new PreBill(), BillType.StoreBhtPre)) || getInwardBean().checkByBillItem(getPatientEncounter(), new RefundBill(), BillType.StoreBhtPre)) || getInwardBean().checkByBillItem(getPatientEncounter(), new BilledBill(), BillType.InwardOutSideBill)) || getInwardBean().checkByBillItem(getPatientEncounter(), new BilledBill(), BillType.InwardPaymentBill)) || getInwardBean().checkByBillItem(getPatientEncounter(), new RefundBill(), BillType.InwardPaymentBill);
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public String toSettle() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for toSettle — see lower::lir's module docs");
    }

    private void saveBill() {
        getCurrent().setGrantTotal(grantTotal);
        getCurrent().setTotal(grantTotal);
        getCurrent().setDiscount(discount);
        getCurrent().setNetTotal(grantTotal - discount);
        getCurrent().setPaidAmount(paid);
        getCurrent().setClaimableTotal(adjustedTotal);
        getCurrent().setSettledAmountBySponsor(paidByCompany);
        getCurrent().setSettledAmountByPatient(paidByPatient);
        getCurrent().setPaymentMethod(getPatientEncounter().getPaymentMethod());
        getCurrent().setCreditCompany(getPatientEncounter().getCreditCompany());
        getCurrent().setInstitution(patientEncounter.getInstitution());
        getCurrent().setDepartment(patientEncounter.getDepartment());
        getCurrent().setBillTypeAtomic(BillTypeAtomic.INWARD_FINAL_BILL);
        getCurrent().setBillType(BillType.InwardFinalBill);

        getCurrent().setBillDate(new Date());
        getCurrent().setBillTime(new Date());
        getCurrent().setPatientEncounter(patientEncounter);
        getCurrent().setPatient(patientEncounter.getPatient());
//        getCurrent().setMembershipScheme(membershipSchemeController.fetchPatientMembershipScheme(patientEncounter.getPatient(), getSessionController().getApplicationPreference().isMembershipExpires()));
        getCurrent().setCreatedAt(new Date());
        getCurrent().setCreater(getSessionController().getLoggedUser());

        writeDiscountBreakdownToFinanceDetails(getCurrent());

        // Version-serial assignment and persist are done under a per-encounter lock
        // (held for the read-count-then-write span, not just the read) so two
        // concurrent final-bill saves for the same admission cannot both compute
        // the same serial before either insert commits.
        getFinalBillLockBean().withFinalBillVersionLock(patientEncounter, () -> {
            int versionSerial = getBillNumberBean().computeNextFinalBillVersionSerial(patientEncounter);
            getCurrent().setFinalBillVersionSerial(versionSerial);
            getCurrent().setDeptId(getBillNumberBean().departmentBillNumberGeneratorInNewTransaction(patientEncounter.getDepartment(), BillType.InwardFinalBill, BillClassType.BilledBill, BillNumberSuffix.INWFINAL) + "/" + versionSerial);
            getCurrent().setInsId(getBillNumberBean().institutionBillNumberGeneratorInNewTransaction(patientEncounter.getInstitution(), BillType.InwardFinalBill, BillClassType.BilledBill, BillNumberSuffix.INWFINAL) + "/" + versionSerial);

            if (getCurrent().getId() == null) {
                getBillFacade().create(getCurrent());
            } else {
                getBillFacade().edit(getCurrent());
            }
            return null;
        });
    }

    private void writeDiscountBreakdownToFinanceDetails(Bill bill) {
        BillFinanceDetails bfd = bill.getBillFinanceDetails();
        bfd.setBillDiscount(BigDecimal.valueOf(billLevelDiscount));
        bfd.setLineDiscount(BigDecimal.valueOf(itemDiscountTotal + chargeTypeDiscountTotal));
        bfd.setTotalDiscount(BigDecimal.valueOf(discount));
        String trimmed = discountComment == null ? null : discountComment.trim();
        bill.setDiscountCommentText(trimmed);
    }

    private void saveTempBill() {
        getTempBill().setGrantTotal(grantTotal);
        getTempBill().setTotal(grantTotal);
        getTempBill().setDiscount(discount);
        getTempBill().setNetTotal(grantTotal - discount);
        getTempBill().setPaidAmount(paid);
        getTempBill().setClaimableTotal(adjustedTotal);
        getTempBill().setSettledAmountBySponsor(paidByCompany);
        getTempBill().setSettledAmountByPatient(paidByPatient);
        getTempBill().setPaymentMethod(getPatientEncounter().getPaymentMethod());
        getTempBill().setCreditCompany(getPatientEncounter().getCreditCompany());
        getTempBill().setInstitution(getSessionController().getInstitution());
        getTempBill().setDeptId("Temp/Final Bill");
        getTempBill().setInsId("Temp/Final Bill");

        getTempBill().setBillDate(new Date());
        getTempBill().setBillTime(new Date());
        getTempBill().setPatientEncounter(patientEncounter);
        getTempBill().setPatient(patientEncounter.getPatient());
//        getCurrent().setMembershipScheme(membershipSchemeController.fetchPatientMembershipScheme(patientEncounter.getPatient(), getSessionController().getApplicationPreference().isMembershipExpires()));
        getTempBill().setCreatedAt(new Date());
        getTempBill().setCreater(getSessionController().getLoggedUser());

        writeDiscountBreakdownToFinanceDetails(getTempBill());
    }

    private void saveOriginalBill() {
        getOriginalBill().setGrantTotal(grantTotal);
        getOriginalBill().setTotal(grantTotal);
        getOriginalBill().setDiscount(discount);
        getOriginalBill().setNetTotal(grantTotal - discount);
        getOriginalBill().setPaidAmount(paid);
        getOriginalBill().setClaimableTotal(adjustedTotal);
        getOriginalBill().setSettledAmountBySponsor(paidByCompany);
        getOriginalBill().setSettledAmountByPatient(paidByPatient);
        getOriginalBill().setPaymentMethod(getPatientEncounter().getPaymentMethod());
        getOriginalBill().setCreditCompany(getPatientEncounter().getCreditCompany());
        getOriginalBill().setInstitution(patientEncounter.getInstitution());
        getOriginalBill().setDepartment(patientEncounter.getDepartment());
        getOriginalBill().setBillTypeAtomic(BillTypeAtomic.INWARD_ORIGINAL_FINAL_BILL);
        getOriginalBill().setDeptId(getBillNumberBean().departmentBillNumberGeneratorInNewTransaction(patientEncounter.getDepartment(), BillType.InwardOriginalFinalBill, BillClassType.BilledBill, BillNumberSuffix.INWFINALORG));
        getOriginalBill().setInsId(getBillNumberBean().institutionBillNumberGeneratorInNewTransaction(patientEncounter.getInstitution(), BillType.InwardOriginalFinalBill, BillClassType.BilledBill, BillNumberSuffix.INWFINALORG));

        getOriginalBill().setBillType(BillType.InwardOriginalFinalBill);

        getOriginalBill().setBillDate(new Date());
        getOriginalBill().setBillTime(new Date());
        getOriginalBill().setPatientEncounter(patientEncounter);
        getOriginalBill().setPatient(patientEncounter.getPatient());
//        getCurrent().setMembershipScheme(membershipSchemeController.fetchPatientMembershipScheme(patientEncounter.getPatient(), getSessionController().getApplicationPreference().isMembershipExpires()));
        getOriginalBill().setCreatedAt(new Date());
        getOriginalBill().setCreater(getSessionController().getLoggedUser());

        writeDiscountBreakdownToFinanceDetails(getOriginalBill());
        if (getOriginalBill().getId() == null) {
            getBillFacade().create(getOriginalBill());
        } else {
            getBillFacade().edit(getOriginalBill());
        }
    }

    private void saveCCBill(PatientEncounter pe, EncounterCreditCompany ecc, Double value) {
        Bill creditCompanyBill = new BilledBill();

        creditCompanyBill.setGrantTotal(value);
        creditCompanyBill.setTotal(value);
        creditCompanyBill.setNetTotal(value);
        creditCompanyBill.setInstitution(patientEncounter.getInstitution());
        creditCompanyBill.setDepartment(patientEncounter.getDepartment());
        creditCompanyBill.setCreditCompany(ecc.getInstitution());
        creditCompanyBill.setPaymentMethod(PaymentMethod.Credit);

        creditCompanyBill.setDeptId(getBillNumberBean().departmentBillNumberGeneratorInNewTransaction(patientEncounter.getDepartment(), BillType.InwardFinalBillCCPayment, BillClassType.BilledBill, BillNumberSuffix.INWFINALCCPAY));
        creditCompanyBill.setInsId(getBillNumberBean().institutionBillNumberGeneratorInNewTransaction(patientEncounter.getInstitution(), BillType.InwardFinalBillCCPayment, BillClassType.BilledBill, BillNumberSuffix.INWFINALCCPAY));

        creditCompanyBill.setBillType(BillType.InwardFinalBillCCPayment);
        creditCompanyBill.setBillTypeAtomic(BillTypeAtomic.INWARD_FINAL_BILL_PAYMENT_BY_CREDIT_COMPANY);

        creditCompanyBill.setBillDate(new Date());
        creditCompanyBill.setBillTime(new Date());
        creditCompanyBill.setPatientEncounter(patientEncounter);
        creditCompanyBill.setPatient(patientEncounter.getPatient());
//        getCurrent().setMembershipScheme(membershipSchemeController.fetchPatientMembershipScheme(patientEncounter.getPatient(), getSessionController().getApplicationPreference().isMembershipExpires()));
        creditCompanyBill.setCreatedAt(new Date());
        creditCompanyBill.setCreater(getSessionController().getLoggedUser());
        creditCompanyBill.setReferenceBill(getCurrent());

        if (creditCompanyBill.getId() == null) {
            getBillFacade().create(creditCompanyBill);
        } else {
            getBillFacade().edit(creditCompanyBill);
        }
    }

    private void saveCCBillByInstitution(PatientEncounter pe, Institution company, Double value) {
        Bill creditCompanyBill = new BilledBill();

        creditCompanyBill.setGrantTotal(value);
        creditCompanyBill.setTotal(value);
        creditCompanyBill.setNetTotal(value);
        creditCompanyBill.setInstitution(patientEncounter.getInstitution());
        creditCompanyBill.setDepartment(patientEncounter.getDepartment());
        creditCompanyBill.setCreditCompany(company);
        creditCompanyBill.setPaymentMethod(PaymentMethod.Credit);

        creditCompanyBill.setDeptId(getBillNumberBean().departmentBillNumberGeneratorInNewTransaction(patientEncounter.getDepartment(), BillType.InwardFinalBillCCPayment, BillClassType.BilledBill, BillNumberSuffix.INWFINALCCPAY));
        creditCompanyBill.setInsId(getBillNumberBean().institutionBillNumberGeneratorInNewTransaction(patientEncounter.getInstitution(), BillType.InwardFinalBillCCPayment, BillClassType.BilledBill, BillNumberSuffix.INWFINALCCPAY));

        creditCompanyBill.setBillType(BillType.InwardFinalBillCCPayment);
        creditCompanyBill.setBillTypeAtomic(BillTypeAtomic.INWARD_FINAL_BILL_PAYMENT_BY_CREDIT_COMPANY);

        creditCompanyBill.setBillDate(new Date());
        creditCompanyBill.setBillTime(new Date());
        creditCompanyBill.setPatientEncounter(patientEncounter);
        creditCompanyBill.setPatient(patientEncounter.getPatient());
        creditCompanyBill.setCreatedAt(new Date());
        creditCompanyBill.setCreater(getSessionController().getLoggedUser());
        creditCompanyBill.setReferenceBill(getCurrent());

        if (creditCompanyBill.getId() == null) {
            getBillFacade().create(creditCompanyBill);
        } else {
            getBillFacade().edit(creditCompanyBill);
        }
    }

    private void saveBillItem() {
        double temProfFee = 0;
        double temHosFee = 0.0;
        for (ChargeItemTotal cit : chargeItemTotals) {
            BillItem temBi = new BillItem();
            temBi.setBill(getCurrent());
            temBi.setInwardChargeType(cit.getInwardChargeType());
            temBi.setGrossValue(cit.getTotal());
            temBi.setDiscount(cit.getDiscount() + cit.getChargeTypeDiscount());
            temBi.setChargeTypeDiscount(cit.getChargeTypeDiscount());
            temBi.setNetValue(cit.getNetTotal());
            temBi.setAdjustedValue(cit.getAdjustedTotal());
            if (cit.getInwardChargeType() == InwardChargeType.ComputedVAT) {
                temBi.setVat(cit.getTotal());
            }
            temBi.setDescreption(cit.getComments());
            temBi.setCreatedAt(new Date());
            temBi.setCreater(getSessionController().getLoggedUser());

            if (temBi.getId() == null) {
                getBillItemFacade().create(temBi);
            } else {
                getBillItemFacade().edit(temBi);
            }

            if (cit.getInwardChargeType() == InwardChargeType.ProfessionalCharge) {
                updateProBillFee(temBi);
                temProfFee += cit.getTotal();
            } else {
                if (configOptionApplicationController.getBooleanValueByKey("Create Professional Bill Fees For Assistant Chargers", false)) {
                    if (cit.getInwardChargeType() == InwardChargeType.DoctorAndNurses) {
                        updateProBillFeeForDocAndNeurses(temBi);
                    } else if (cit.getInwardChargeType() == InwardChargeType.TechnicianAndParamedicalCharge) {
                        // Technicians were part of the assistant bucket before
                        // #23874 split them out, so this option covers them too.
                        addMergedDoctorFeesToProFees(getTechnicianFee(), temBi, true);
                    }
                }
                temHosFee += cit.getTotal();
            }

            if (cit.getInwardChargeType() == InwardChargeType.RoomCharges) {
                saveRoomBillFee(getWardPatientRooms(), temBi);
            }
            if (cit.getInwardChargeType() == InwardChargeType.OperationTheatreCharges) {
                saveRoomBillFee(getTheatrePatientRooms(), temBi);
            }

            getBillItemFacade().edit(temBi);

            getCurrent().getBillItems().add(temBi);
        }

        getCurrent().setProfessionalFee(temProfFee);
        getCurrent().setHospitalFee(temHosFee);

        getBillFacade().edit(getCurrent());
    }

    private void saveTempBillItem() {
        double temProfFee = 0;
        double temHosFee = 0.0;
        for (ChargeItemTotal cit : chargeItemTotals) {
            BillItem temBi = new BillItem();
            temBi.setBill(getTempBill());
            temBi.setInwardChargeType(cit.getInwardChargeType());
            temBi.setGrossValue(cit.getTotal());
            temBi.setDiscount(cit.getDiscount() + cit.getChargeTypeDiscount());
            temBi.setChargeTypeDiscount(cit.getChargeTypeDiscount());
            temBi.setNetValue(cit.getNetTotal());
            temBi.setAdjustedValue(cit.getAdjustedTotal());
            if (cit.getInwardChargeType() == InwardChargeType.ComputedVAT) {
                temBi.setVat(cit.getTotal());
            }
            temBi.setDescreption(cit.getComments());
            temBi.setCreatedAt(new Date());
            temBi.setCreater(getSessionController().getLoggedUser());

            if (cit.getInwardChargeType() == InwardChargeType.ProfessionalCharge) {
                updateProTempBillFee(temBi);
                temProfFee += cit.getTotal();
            } else {
                if (configOptionApplicationController.getBooleanValueByKey("Create Professional Bill Fees For Assistant Chargers", false)) {
                    if (cit.getInwardChargeType() == InwardChargeType.DoctorAndNurses) {
                        updateProTempBillFeeForDocAndNeurses(temBi);
                    } else if (cit.getInwardChargeType() == InwardChargeType.TechnicianAndParamedicalCharge) {
                        addMergedDoctorFeesToProFees(getTechnicianFee(), temBi, false);
                    }
                }
                temHosFee += cit.getTotal();
            }

            if (cit.getInwardChargeType() == InwardChargeType.RoomCharges) {
                saveTempRoomBillFee(getWardPatientRooms(), temBi);
            }
            if (cit.getInwardChargeType() == InwardChargeType.OperationTheatreCharges) {
                saveTempRoomBillFee(getTheatrePatientRooms(), temBi);
            }

            getTempBill().getBillItems().add(temBi);
        }

        getTempBill().setProfessionalFee(temProfFee);
        getTempBill().setHospitalFee(temHosFee);
    }

    private void saveOriginalBillItem() {
        double temProfFee = 0;
        double temHosFee = 0.0;
        for (ChargeItemTotal cit : chargeItemTotals) {
            BillItem temBi = new BillItem();
            temBi.setBill(getOriginalBill());
            temBi.setInwardChargeType(cit.getInwardChargeType());
            temBi.setGrossValue(cit.getTotal());
            temBi.setDiscount(cit.getDiscount() + cit.getChargeTypeDiscount());
            temBi.setChargeTypeDiscount(cit.getChargeTypeDiscount());
            temBi.setNetValue(cit.getNetTotal());
            temBi.setAdjustedValue(cit.getAdjustedTotal());
            if (cit.getInwardChargeType() == InwardChargeType.ComputedVAT) {
                temBi.setVat(cit.getTotal());
            }
            temBi.setDescreption(cit.getComments());
            temBi.setCreatedAt(new Date());
            temBi.setCreater(getSessionController().getLoggedUser());

            if (temBi.getId() == null) {
                getBillItemFacade().create(temBi);
            } else {
                getBillItemFacade().edit(temBi);
            }

            if (cit.getInwardChargeType() == InwardChargeType.ProfessionalCharge) {
                updateProBillFee(temBi);
                temProfFee += cit.getTotal();
            } else {
                temHosFee += cit.getTotal();
            }

            if (cit.getInwardChargeType() == InwardChargeType.RoomCharges) {
                saveRoomBillFee(getWardPatientRooms(), temBi);
            }
            if (cit.getInwardChargeType() == InwardChargeType.OperationTheatreCharges) {
                saveRoomBillFee(getTheatrePatientRooms(), temBi);
            }

            getBillItemFacade().edit(temBi);

            getOriginalBill().getBillItems().add(temBi);
        }

        getOriginalBill().setProfessionalFee(temProfFee);
        getOriginalBill().setHospitalFee(temHosFee);
        getBillFacade().edit(getOriginalBill());
    }

    private List<BillFee> feesOrderedByOrderNo(List<BillFee> fees) {
        List<BillFee> ordered = new ArrayList<>(fees);
        ordered.sort(Comparator.comparingInt(BillFee::getOrderNo));
        return ordered;
    }

    static Map<Staff, double[]> sumFeesByStaff(List<BillFee> fees) {
        List<BillFee> ordered = new ArrayList<>(fees);
        ordered.sort(Comparator.comparingInt(BillFee::getOrderNo));
        Map<Staff, double[]> sums = new LinkedHashMap<>();
        for (BillFee bf : ordered) {
            Staff staff = bf.getStaff();
            if (staff == null) {
                continue;
            }
            double adjusted = bf.getFeeAdjusted() != 0 ? bf.getFeeAdjusted() : bf.getFeeValue();
            double[] sum = sums.computeIfAbsent(staff, s -> new double[2]);
            sum[0] += bf.getFeeValue();
            sum[1] += adjusted;
        }
        return sums;
    }

    static Set<Staff> staffWithFreeOfChargeFees(List<BillFee> fees) {
        Set<Staff> result = new HashSet<>();
        if (fees == null) {
            return result;
        }
        for (BillFee bf : fees) {
            if (bf == null || bf.getStaff() == null || bf.getBill() == null) {
                continue;
            }
            if (bf.getBill().isCancelled() || !(bf.getBill() instanceof BilledBill)) {
                continue;
            }
            if (bf.isFreeOfCharge() || Math.abs(bf.getFeeValue()) < 0.005) {
                result.add(bf.getStaff());
            }
        }
        return result;
    }

    private void addMergedDoctorFeesToProFees(List<BillFee> sourceFees, BillItem bItem, boolean persist) {
        Map<Staff, double[]> sums = sumFeesByStaff(sourceFees);
        Set<Staff> freeOfChargeStaff = staffWithFreeOfChargeFees(sourceFees);
        Map<Staff, BillFee> merged = new LinkedHashMap<>();
        for (BillFee bf : feesOrderedByOrderNo(sourceFees)) {
            Staff staff = bf.getStaff();
            if (staff == null || merged.containsKey(staff)) {
                continue;
            }
            double[] sum = sums.get(staff);
            boolean zeroSum = Math.abs(sum[0]) < 0.005 && Math.abs(sum[1]) < 0.005;
            if (zeroSum && !freeOfChargeStaff.contains(staff)) {
                continue;
            }
            BillFee m = new BillFee();
            m.setStaff(staff);
            m.setFee(bf.getFee());
            m.setBill(bItem.getBill());
            m.setBillItem(bItem);
            m.setReferenceBillItem(bItem);
            m.setOrderNo(bf.getOrderNo());
            m.setCreatedAt(new Date());
            m.setCreater(getSessionController().getLoggedUser());
            m.setFeeValue(sum[0]);
            m.setFeeAdjusted(sum[1]);
            m.setFreeOfCharge(zeroSum);
            merged.put(staff, m);
        }
        for (BillFee m : merged.values()) {
            if (persist) {
                getBillFeeFacade().create(m);
            }
            bItem.getProFees().add(m);
        }
    }

    private void updateProBillFee(BillItem bItem) {
        addMergedDoctorFeesToProFees(getProfesionallFee(), bItem, true);
    }

    private void updateProTempBillFee(BillItem bItem) {
        addMergedDoctorFeesToProFees(getProfesionallFee(), bItem, false);
    }

    private void updateProBillFeeForDocAndNeurses(BillItem bItem) {
        addMergedDoctorFeesToProFees(getDoctorAndNurseFee(), bItem, true);
    }

    private void updateProTempBillFeeForDocAndNeurses(BillItem bItem) {
        addMergedDoctorFeesToProFees(getDoctorAndNurseFee(), bItem, false);
    }

    private void saveRefencePatientRoom(PatientRoom pr) {
        if (pr.getId() == null) {
            getPatientRoomFacade().create(pr);
        } else {
            getPatientRoomFacade().edit(pr);
        }
    }

    private void saveRoomBillFee(List<PatientRoom> patientRooms, BillItem bItem) {
        List<BillFee> list = new ArrayList<>();
        for (PatientRoom pt : patientRooms) {
            BillFee tmp = new BillFee();
            tmp.setBill(bItem.getBill());
            tmp.setBillItem(bItem);

            saveRefencePatientRoom(pt);

            tmp.setReferencePatientRoom(pt);

            if (tmp.getId() == null) {
                getBillFeeFacade().create(tmp);
            } else {
                getBillFeeFacade().edit(tmp);
            }

            list.add(tmp);

        }

        bItem.setBillFees(list);
    }

    private void saveTempRoomBillFee(List<PatientRoom> patientRooms, BillItem bItem) {
        List<BillFee> list = new ArrayList<>();
        for (PatientRoom pt : patientRooms) {
            BillFee tmp = new BillFee();
            tmp.setBill(bItem.getBill());
            tmp.setBillItem(bItem);

            tmp.setReferencePatientRoom(pt);
            list.add(tmp);

        }

        bItem.setBillFees(list);
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:isPostback)
    public void redirectIfEncounterIsBabyAdmission() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for redirectIfEncounterIsBabyAdmission — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public String createIntrimBillTable() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createIntrimBillTable — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:recalculateTables)
    public void createTables() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTables — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:recalculateTables)
    public PatientEncounter refreshProcessingSnapshotIfStale(PatientEncounter pe) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for refreshProcessingSnapshotIfStale — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createChargeItemTotals)
    private void recalculateTables() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for recalculateTables — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createChargeItemTotals)
    public void createTablesWithEstimatedProfessionalFees() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createTablesWithEstimatedProfessionalFees — see lower::lir's module docs");
    }

    private List<PatientItem> createPatientItems() {
        patientItems = getInwardBean().fetchPatientItem(getPatientEncounter(), childPatientEncouters);

        if (patientItems == null) {
            patientItems = new ArrayList<>();
        }

        // A stopped service shows its saved charge, the figure on its bill. Only a
        // running one is re-priced (in memory, as of now), through the same tiered,
        // foreigner-aware path as a manual stop, so the tab never shows a rate the
        // patient is not charged (#24655).
        Date now = new Date();
        for (PatientItem pi : patientItems) {
            if (pi.getToTime() != null || pi.getFromTime() == null || now.before(pi.getFromTime())) {
                continue;
            }
            if (!(pi.getItem() instanceof TimedItem)
                    || getInwardBean().getAllTimedItemFees((TimedItem) pi.getItem()).isEmpty()) {
                continue;
            }
            PatientEncounter owner = pi.getPatientEncounter() != null
                    ? pi.getPatientEncounter() : getPatientEncounter();
            pi.setServiceValue(getInwardBean().calTotalTimedChargeForItem(
                    (TimedItem) pi.getItem(), pi.getFromTime(), now, owner.isForiegner()));
        }

        return patientItems;
    }

    public List<PatientItem> getPatientItems() {
        if (patientItems == null) {
            patientItems = createPatientItems();
        }
        return patientItems;
    }

    public void finalizeService(PatientItem patientItem) {
        if (patientItem.getToTime() != null) {
            if (patientItem.getToTime().before(patientItem.getFromTime())) {
                JsfUtil.addErrorMessage("Service Not Finalize check Service Start Time & End Time");
                return;
            }
        }

        if (patientItem.getToTime() == null) {
            patientItem.setToTime(Calendar.getInstance().getTime());
        }

        PatientEncounter owner = patientItem.getPatientEncounter() != null
                ? patientItem.getPatientEncounter() : getPatientEncounter();
        patientItem.setServiceValue(getInwardBean().calTotalTimedChargeForItem(
                (TimedItem) patientItem.getItem(), patientItem.getFromTime(), patientItem.getToTime(), owner.isForiegner()));

        getPatientItemFacade().edit(patientItem);
        syncTimedServiceCharge(patientItem);

        createPatientItems();
    }

    public void makeNull() {
        changed = false;
        chargeItemTotals = null;
        packageAllocationsOfRows = null;
        billLevelDiscount = 0;
        discountComment = null;
        itemDiscountTotal = 0;
        chargeTypeDiscountTotal = 0;
        grantTotal = 0.0;
        discount = 0.0;
        due = 0.0;
        paid = 0.0;
        profesionallFee = null;
        doctorAndNurseFee = null;
        technicianFee = null;
        patientItems = null;
        paymentBill = null;
        postFinalPaymentBill = null;
        departmentBillItems = null;
        latestCheckedBillItemsByItem = null;
        printPreview = false;
        current = null;
        finalBillPdfSnapshotCacheEntry = null;
        tmpPI = null;
        currentTime = null;
        toTime = null;
        patientRooms = null;
        creditCompanyAllocations = null;
        newEncounterCreditCompany = null;
        estimatedBillView = false;
        etuMedicineIssues = null;
        pharmacyMedicineIssues = null;
        inwardMedicineIssues = null;
        theatreMedicineIssues = null;
        storeMedicineIssues = null;
        inventryMedicineIssues = null;
    }

    public void onInstitutionChange() {
        patientEncounter = null;
        billBhtController.resetBillData();
        makeNull();
    }

    public void clear() {
        patientEncounter = null;
        admissionToOpen = null;
        institution = sessionController.getInstitution();
        makeNull();
    }

    public List<Admission> completeAdmissionNotFinalized(String query) {
        return admissionController.completePatientNotFinalizedByInstitution(query, institution);
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public List<BillItem> getSummaryOfDoctorChargers(List<BillItem> bi, PatientEncounter pe) {
        return getSummaryOfDoctorChargers(bi, pe, true);
    }

    public List<BillItem> getSummaryOfDoctorChargers(List<BillItem> bi, PatientEncounter pe, boolean includeProfessionalCharge) {
        List<BillItem> newBillItems = new ArrayList<>();
        // LinkedHashMap preserves first-appearance order of each staff member, which follows
        // the orderNo ordering of proFees, so the manual drag order survives in this layout too.
        Map<Staff, BillFee> staffFeeMap = new LinkedHashMap<>();
        double totalFee = 0.0;

        for (BillItem i : bi) {
            boolean isProfessionalCharge = i.getInwardChargeType() == InwardChargeType.ProfessionalCharge;
            boolean isDoctorAndNurses = i.getInwardChargeType() == InwardChargeType.DoctorAndNurses;
            // A ProfessionalCharge line whose only doctors are free of charge
            // totals 0 but must still be listed (issue #24085).
            if ((isProfessionalCharge || isDoctorAndNurses)
                    && (includeProfessionalCharge || !isProfessionalCharge)
                    && (i.getAdjustedValue() != 0 || i.isHasFreeOfChargeProFee())) {
//                System.out.println("i = " + i);
//                System.out.println("i.getInwardChargeType() = " + i.getInwardChargeType());

                if (i.getProFees() == null) {
                    List<BillFee> docAndNurseFee = new ArrayList<>();
                    for (BillFee bf : getInwardBean().createDoctorAndNurseFee(pe, childPatientEncouters)) {
                        bf.setFeeAdjusted(bf.getFeeValue());
                        docAndNurseFee.add(bf);
                        i.setProFees(docAndNurseFee);
                    }
                }

                for (BillFee bf : i.getProFees()) {
                    Staff staff = bf.getStaff();
//                    System.out.println("staff = " + staff.getPerson().getNameWithTitle());
//                    System.out.println("bf.fee = " + bf.getFeeAdjusted());
//                    System.out.println("bf.feeV = " + bf.getFeeValue());

                    if (staffFeeMap.containsKey(staff)) {
                        if (bf.getFeeAdjusted() > 0) {
                            staffFeeMap.get(staff).setFeeAdjusted(staffFeeMap.get(staff).getFeeAdjusted() + bf.getFeeAdjusted());
                        } else {
                            staffFeeMap.get(staff).setFeeAdjusted(staffFeeMap.get(staff).getFeeAdjusted() + bf.getFeeValue());
                        }
                        if (bf.isFreeOfCharge()) {
                            staffFeeMap.get(staff).setFreeOfCharge(true);
                        }
                    } else {
                        BillFee newBillFee = new BillFee();
                        newBillFee.setStaff(staff);
                        if (bf.getFeeAdjusted() > 0) {
                            newBillFee.setFeeAdjusted(bf.getFeeAdjusted());
                        } else {
                            newBillFee.setFeeAdjusted(bf.getFeeValue());
                        }
                        newBillFee.setFreeOfCharge(bf.isFreeOfCharge());

                        staffFeeMap.put(staff, newBillFee);
                    }
                }

                totalFee += i.getAdjustedValue();
            }
        }

        List<BillFee> proFees = new ArrayList<>(staffFeeMap.values());

        if (!proFees.isEmpty()) {
            BillItem newBillItem = new BillItem();
            newBillItem.setInwardChargeType(InwardChargeType.ProfessionalCharge);
            newBillItem.setProFees(proFees);
            newBillItem.setAdjustedValue(totalFee);
            newBillItems.add(newBillItem);
        }

        return newBillItems;
    }

    public static List<FinalBillPrintRowDTO> buildBundledRows(List<BillItem> billItems, Map<InwardChargeType, String> groupByType, Map<InwardChargeType, Integer> orderByType, Map<InwardChargeType, String> labelByType) {
        Map<InwardChargeType, Double> totalsByType = new java.util.EnumMap<>(InwardChargeType.class);
        if (billItems != null) {
            for (BillItem bi : billItems) {
                InwardChargeType type = bi == null ? null : bi.getInwardChargeType();
                if (type == null || !groupByType.containsKey(type)) {
                    continue;
                }
                totalsByType.merge(type, bi.getAdjustedValue(), Double::sum);
            }
        }

        List<FinalBillPrintRowDTO> individualRows = new ArrayList<>();
        Map<String, Double> groupedTotals = new LinkedHashMap<>();
        Map<String, Integer> groupedOrder = new LinkedHashMap<>();

        for (Map.Entry<InwardChargeType, Double> entry : totalsByType.entrySet()) {
            InwardChargeType type = entry.getKey();
            double amount = entry.getValue();
            String rawGroup = groupByType.get(type);
            String group = rawGroup == null ? "" : rawGroup.trim();
            int order = orderByType.getOrDefault(type, Integer.MAX_VALUE);

            if (group.isEmpty()) {
                String label = labelByType.getOrDefault(type, type.getLabel());
                individualRows.add(new FinalBillPrintRowDTO(label, amount, order));
            } else {
                groupedTotals.merge(group, amount, Double::sum);
                groupedOrder.merge(group, order, Math::min);
            }
        }

        // Merge on the FINAL printed label, not on the group key alone: an
        // ungrouped charge type whose own label already reads the same as a
        // group ("Room Charges" the charge type vs "Room Charges" the group)
        // would otherwise print as a second, visually identical line that no
        // one reading the bill can tell apart — which is exactly what COOP hit
        // after grouping two of three room-related charge types and leaving
        // RoomCharges itself ungrouped. Two rows carrying the same label are
        // indistinguishable on paper, so they are always one row.
        Map<String, Double> amountByLabel = new LinkedHashMap<>();
        Map<String, Integer> orderByLabel = new LinkedHashMap<>();
        for (FinalBillPrintRowDTO row : individualRows) {
            amountByLabel.merge(row.getLabel(), row.getAmount(), Double::sum);
            orderByLabel.merge(row.getLabel(), row.getOrder(), Math::min);
        }
        for (Map.Entry<String, Double> entry : groupedTotals.entrySet()) {
            String group = entry.getKey();
            amountByLabel.merge(group, entry.getValue(), Double::sum);
            orderByLabel.merge(group, groupedOrder.get(group), Math::min);
        }

        List<FinalBillPrintRowDTO> rows = new ArrayList<>();
        for (Map.Entry<String, Double> entry : amountByLabel.entrySet()) {
            rows.add(new FinalBillPrintRowDTO(entry.getKey(), entry.getValue(),
                    orderByLabel.get(entry.getKey())));
        }

        rows.removeIf(row -> Math.abs(row.getAmount()) < 0.005);
        rows.sort(Comparator.comparingInt(FinalBillPrintRowDTO::getOrder));
        return rows;
    }

    public List<FinalBillPrintRowDTO> getBundledFinalBillRows(Bill bill) {
        List<BillItem> items = bill == null ? new ArrayList<>() : bill.getBillItems();

        // Only resolve config for charge types actually present on this bill —
        // NOT all 187 InwardChargeType values. buildBundledRows already treats a
        // type absent from groupByType as "skip its items", so this is behavior-
        // identical, but avoids up to ~560 ConfigOptionApplicationController
        // getter calls (and, worse, a synchronized full-cache reload per lazily-
        // created ConfigOption row) on every print of a hospital that has never
        // opened the Charge Type Labels admin page (found in final review).
        java.util.Set<InwardChargeType> presentTypes = java.util.EnumSet.noneOf(InwardChargeType.class);
        if (items != null) {
            for (BillItem bi : items) {
                InwardChargeType type = bi == null ? null : bi.getInwardChargeType();
                if (type != null) {
                    presentTypes.add(type);
                }
            }
        }

        Map<InwardChargeType, String> groupByType = new java.util.EnumMap<>(InwardChargeType.class);
        Map<InwardChargeType, Integer> orderByType = new java.util.EnumMap<>(InwardChargeType.class);
        Map<InwardChargeType, String> labelByType = new java.util.EnumMap<>(InwardChargeType.class);

        for (InwardChargeType type : presentTypes) {
            if (type == InwardChargeType.ProfessionalCharge || type == InwardChargeType.DoctorAndNurses
                    || type == InwardChargeType.TechnicianAndParamedicalCharge) {
                continue;
            }
            groupByType.put(type, configOptionApplicationController.getInwardChargeTypeFinalBillGroup(type));
            orderByType.put(type, configOptionApplicationController.getInwardChargeTypeFinalBillOrder(type));
            // Final-bill-specific resolver: keeps the legacy per-hospital charge
            // type names the non-bundled Final Bill already prints, so turning
            // bundling on changes grouping only, never row names. See
            // ConfigOptionApplicationController#getInwardChargeTypeFinalBillLabel.
            labelByType.put(type, configOptionApplicationController.getInwardChargeTypeFinalBillLabel(type));
        }

        return buildBundledRows(items, groupByType, orderByType, labelByType);
    }

    public String navigateToIntrimBill() {
        patientEncounter = null;
        admissionToOpen = null;
        institution = sessionController.getInstitution();
        makeNull();
        return "/inward/inward_bill_intrim?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public String navigateToIntrimBillFromPatientProfile() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToIntrimBillFromPatientProfile — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public String navigateToIntrimBillRefresh() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToIntrimBillRefresh — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public String navigateToIntrimBillRefreshFromRefund() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToIntrimBillRefreshFromRefund — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public String navigateToIntrimBillRefreshFromPostFinalPayment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToIntrimBillRefreshFromPostFinalPayment — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public String navigateToIntrimBillRefreshFromDeposit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToIntrimBillRefreshFromDeposit — see lower::lir's module docs");
    }

    public String toIntrimBillclear() {
        patientEncounter = null;
        makeNull();
        return "/inward/inward_bill_intrim?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:createTables)
    public void updateAdmissionFee(AdmissionType at) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateAdmissionFee — see lower::lir's module docs");
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public PatientEncounter getAdmissionToOpen() {
        return admissionToOpen;
    }

    public void setAdmissionToOpen(PatientEncounter admissionToOpen) {
        this.admissionToOpen = admissionToOpen;
    }

    public List<EncounterCreditCompany> getEncounterCreditCompanys() {
        if (patientEncounter == null) {
            return new ArrayList<>();
        }
        return fillCreditCompaniesByPatient(patientEncounter);
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
//        makeNull();
        Long previousId = this.patientEncounter == null ? null : this.patientEncounter.getId();
        Long newId = patientEncounter == null ? null : patientEncounter.getId();
        if (!java.util.Objects.equals(previousId, newId)) {
            // The six Medicine Issue lists (and childPatientEncouters) are lazily
            // recomputed by their getters (see getEtuMedicineIssues() etc.) so the
            // Interim Bill page still populates even when createTables() is skipped
            // (issue #23350). That lazy-init means a stale, non-null list from a
            // previously viewed encounter would otherwise leak into this encounter's
            // view instead of being recomputed - clear them here whenever the
            // encounter actually changes.
            etuMedicineIssues = null;
            pharmacyMedicineIssues = null;
            inwardMedicineIssues = null;
            theatreMedicineIssues = null;
            storeMedicineIssues = null;
            inventryMedicineIssues = null;
            childPatientEncouters = null;
        }
        this.patientEncounter = patientEncounter;
        invalidateUnifiedGanttBarsCache();
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public BillFeeFacade getBillFeeFacade() {
        return billFeeFacade;
    }

    public void setBillFeeFacade(BillFeeFacade billFeeFacade) {
        this.billFeeFacade = billFeeFacade;
    }

    private List<PatientRoom> createPatientRooms() {
        patientRooms = getInwardBean().fetchPatientRoomAll(getPatientEncounter(), childPatientEncouters);

        setPatientRoomData();
        // totalLinen = getInwardBean().calTotalLinen(tmp);
        syncCurrentPatientRoom();

        return patientRooms;
    }

    private void syncCurrentPatientRoom() {
        PatientEncounter encounter = getPatientEncounter();
        if (encounter == null || encounter.getId() == null) {
            return;
        }
        Map<String, Object> m = new HashMap<>();
        m.put("id", encounter.getId());
        long currentRoomId = getPatientEncounterFacade().findLongByJpql(
                "select pe.currentPatientRoom.id from PatientEncounter pe where pe.id = :id", m);
        if (currentRoomId == 0L) {
            return;
        }
        PatientRoom current = null;
        if (patientRooms != null) {
            for (PatientRoom pr : patientRooms) {
                if (pr != null && pr.getId() != null && pr.getId() == currentRoomId) {
                    current = pr;
                    break;
                }
            }
        }
        if (current == null) {
            current = getPatientRoomFacade().find(currentRoomId);
        }
        if (current != null) {
            encounter.setCurrentPatientRoom(current);
        }
    }

    private void setPatientRoomData() {
        // Shared with the inward charge aggregation service, so the Invoice
        // Journal and debtor reports price rooms the same way (issue #24717).
        List<PatientRoomTimedItemCharge> timedCharges = inwardRoomChargeCalculationService.recalculate(patientRooms, getPatientEncounter());
        for (PatientRoom p : patientRooms) {
            getPatientRoomFacade().edit(p);
        }
        for (PatientRoomTimedItemCharge tc : timedCharges) {
            patientRoomTimedItemChargeFacade.edit(tc);
        }
    }

    public PatientRoomFacade getPatientRoomFacade() {
        return patientRoomFacade;
    }

    public void setPatientRoomFacade(PatientRoomFacade patientRoomFacade) {
        this.patientRoomFacade = patientRoomFacade;
    }

    public ServiceFacade getServiceFacade() {
        return serviceFacade;
    }

    public void setServiceFacade(ServiceFacade serviceFacade) {
        this.serviceFacade = serviceFacade;
    }

    public List<BillFee> getProfesionallFee() {
        if (profesionallFee == null) {
            profesionallFee = getInwardBean().createProfesionallFee(getPatientEncounter(), childPatientEncouters);
        }
        return profesionallFee;
    }

    public void setProfesionallFee(List<BillFee> profesionallFee) {
        this.profesionallFee = profesionallFee;
    }

    public void refreshProfesionallFee() {
        profesionallFee = null;
        doctorAndNurseFee = null;
        technicianFee = null;
    }

    public List<Bill> getPaymentBill() {
        if (paymentBill == null) {
            paymentBill = getInwardBean().fetchPaymentBill(getPatientEncounter(), childPatientEncouters);
        }
        return paymentBill;
    }

    public void setPaymentBill(List<Bill> paymentBill) {
        this.paymentBill = paymentBill;
    }

    public List<Bill> getPostFinalPaymentBill() {
        if (postFinalPaymentBill == null) {
            postFinalPaymentBill = getInwardBean().fetchPostFinalPaymentBill(getPatientEncounter(), childPatientEncouters);
        }
        return postFinalPaymentBill;
    }

    public void setPostFinalPaymentBill(List<Bill> postFinalPaymentBill) {
        this.postFinalPaymentBill = postFinalPaymentBill;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public double getPaid() {
        return paid;
    }

    public void setPaid(double paid) {
        this.paid = paid;
    }

    // TODO(body: retention_calls_stubbed_member:getChargeItemTotals)
    public void calFinalValue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calFinalValue — see lower::lir's module docs");
    }

    private void applyComputedVat(List<ChargeItemTotal> rows) {
        if (rows == null) {
            return;
        }
        ChargeItemTotal vatRow = null;
        for (java.util.Iterator<ChargeItemTotal> it = rows.iterator(); it.hasNext();) {
            ChargeItemTotal row = it.next();
            if (row.getInwardChargeType() == InwardChargeType.ComputedVAT) {
                if (vatRow == null) {
                    vatRow = row;
                } else {
                    it.remove();
                }
            }
        }

        // Sum of the nets of every non-VAT row (taxed or not): the divisor for
        // spreading the bill-level discount (rule 2).
        BigDecimal sumOfNets = BigDecimal.ZERO;
        for (ChargeItemTotal row : rows) {
            if (row.getInwardChargeType() == InwardChargeType.ComputedVAT) {
                continue;
            }
            BigDecimal rowNet = rowNetForVat(row);
            if (rowNet.signum() > 0) {
                sumOfNets = sumOfNets.add(rowNet);
            }
        }
        BigDecimal billDiscountExact = BigDecimal.valueOf(billLevelDiscount);

        Map<InwardChargeType, Double> packageAllocations = null;
        BigDecimal vatSumExact = BigDecimal.ZERO;
        for (ChargeItemTotal row : rows) {
            InwardChargeType type = row.getInwardChargeType();
            if (type == InwardChargeType.ComputedVAT) {
                continue;
            }
            double rate = configOptionApplicationController.getInwardVatPercentage(type);
            if (rate <= 0) {
                continue;
            }
            BigDecimal net = rowNetForVat(row);
            if (net.signum() <= 0) {
                continue;
            }
            if (getPatientEncounter() != null && getPatientEncounter().getInpatientPackage() != null) {
                if (packageAllocations == null) {
                    packageAllocations = packageAllocationsOfRows != null ? packageAllocationsOfRows
                            : resolvePackageChargeTypeAllocationsIfApplicable(getPatientEncounter().getInpatientPackage(), getPatientEncounter());
                }
                if (packageAllocations.containsKey(type)) {
                    continue;
                }
            }
            // The share uses the row's full net, not the reduced base.
            BigDecimal share = InwardVatCalculator.billDiscountShare(billDiscountExact, net, sumOfNets);
            BigDecimal base = InwardVatCalculator.taxableBase(net, BigDecimal.valueOf(row.getOwnVatItemsAmount()), share);
            vatSumExact = vatSumExact.add(InwardVatCalculator.vatOnBase(base, rate));
        }
        double vatSum = vatSumExact.doubleValue();

        if (vatSum <= 0) {
            if (vatRow != null) {
                rows.remove(vatRow);
            }
            return;
        }
        if (vatRow == null) {
            vatRow = new ChargeItemTotal();
            vatRow.setInwardChargeType(InwardChargeType.ComputedVAT);
            rows.add(vatRow);
        }
        vatRow.setTotal(vatSum);
        vatRow.setGross(0.0);
        vatRow.setVat(vatSum);
        vatRow.setDiscount(0.0);
        vatRow.setChargeTypeDiscount(0.0);
        vatRow.setMargin(0.0);
        vatRow.setAdjustedTotal(vatSum);
    }

    private static BigDecimal rowNetForVat(ChargeItemTotal row) {
        return BigDecimal.valueOf(row.getTotal()).subtract(BigDecimal.valueOf(row.getDiscount())).subtract(BigDecimal.valueOf(row.getChargeTypeDiscount()));
    }

    private double chargesTotalBeforeVat() {
        double vatRowTotal = 0;
        if (chargeItemTotals != null) {
            for (ChargeItemTotal c : chargeItemTotals) {
                if (c.getInwardChargeType() == InwardChargeType.ComputedVAT) {
                    vatRowTotal += c.getTotal();
                }
            }
        }
        return grantTotal - vatRowTotal;
    }

    // TODO(body: retention_calls_stubbed_member:calFinalValue)
    private void recalculateAfterBillLevelDiscountChange() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for recalculateAfterBillLevelDiscountChange — see lower::lir's module docs");
    }

    public double getGrantTotal() {
        return grantTotal;
    }

    public void setGrantTotal(double grantTotal) {
        this.grantTotal = grantTotal;
    }

    public double getDiscount() {
        return discount;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public String getDiscountComment() {
        return discountComment;
    }

    public void setDiscountComment(String discountComment) {
        this.discountComment = discountComment;
    }

    public double getBillLevelDiscount() {
        return billLevelDiscount;
    }

    public void setBillLevelDiscount(double billLevelDiscount) {
        this.billLevelDiscount = billLevelDiscount;
    }

    public double getItemDiscountTotal() {
        return itemDiscountTotal;
    }

    public void setItemDiscountTotal(double itemDiscountTotal) {
        this.itemDiscountTotal = itemDiscountTotal;
    }

    public double getChargeTypeDiscountTotal() {
        return chargeTypeDiscountTotal;
    }

    public void setChargeTypeDiscountTotal(double chargeTypeDiscountTotal) {
        this.chargeTypeDiscountTotal = chargeTypeDiscountTotal;
    }

    public double getGrossTotal() {
        return grossTotal;
    }

    public void setGrossTotal(double grossTotal) {
        this.grossTotal = grossTotal;
    }

    public double getMarginTotal() {
        return marginTotal;
    }

    public void setMarginTotal(double marginTotal) {
        this.marginTotal = marginTotal;
    }

    public double getVatTotal() {
        return vatTotal;
    }

    public void setVatTotal(double vatTotal) {
        this.vatTotal = vatTotal;
    }

    public double getDue() {
        return due;
    }

    public void setDue(double due) {
        this.due = due;
    }

    public double getVisibleIssueTotal(List<Bill> issues) {
        if (issues == null) {
            return 0.0;
        }
        double total = 0.0;
        for (Bill iss : issues) {
            total += iss.getNetTotal();
        }
        return total;
    }

    public Date getCurrentTime() {
        currentTime = Calendar.getInstance().getTime();
        return currentTime;
    }

    public void setCurrentTime(Date currentTime) {
        this.currentTime = currentTime;
    }

    public PatientItemFacade getPatientItemFacade() {
        return patientItemFacade;
    }

    public void setPatientItemFacade(PatientItemFacade patientItemFacade) {
        this.patientItemFacade = patientItemFacade;
    }

    public TimedItemFeeFacade getTimedItemFeeFacade() {
        return timedItemFeeFacade;
    }

    public void setTimedItemFeeFacade(TimedItemFeeFacade timedItemFeeFacade) {
        this.timedItemFeeFacade = timedItemFeeFacade;
    }

    // TODO(body: retention_calls_stubbed_member:setKnownChargeTot)
    private void createChargeItemTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createChargeItemTotals — see lower::lir's module docs");
    }

    private void applyPackagePricingIfApplicable() {
        InpatientPackage inpatientPackage = getPatientEncounter().getInpatientPackage();
        if (inpatientPackage == null) {
            return;
        }

        Map<InwardChargeType, Double> perCategoryAllocations = resolvePackageChargeTypeAllocationsIfApplicable(inpatientPackage, getPatientEncounter());
        packageAllocationsOfRows = perCategoryAllocations;

        Map<InwardChargeType, Double> actualTotalsByType = new HashMap<>();
        for (ChargeItemTotal cit : chargeItemTotals) {
            actualTotalsByType.put(cit.getInwardChargeType(), cit.getTotal());
        }

        double packageTotal = inpatientPackage.getTotalPrice() != null ? inpatientPackage.getTotalPrice() : 0.0;
        double excess = InpatientPackagePricing.calculatePackageExcess(perCategoryAllocations, actualTotalsByType, packageTotal);

        for (ChargeItemTotal cit : chargeItemTotals) {
            Double allocation = perCategoryAllocations.get(cit.getInwardChargeType());
            if (allocation != null) {
                setChargeItemTotalToFlatAmount(cit, allocation);
            }
        }

        if (excess > 0.0) {
            ChargeItemTotal excessRow = new ChargeItemTotal();
            excessRow.setInwardChargeType(InwardChargeType.PackageExcessCharges);
            setChargeItemTotalToFlatAmount(excessRow, excess);
            chargeItemTotals.add(excessRow);
        }
    }

    private void setChargeItemTotalToFlatAmount(ChargeItemTotal cit, double amount) {
        cit.setTotal(amount);
        cit.setGross(amount);
        cit.setDiscount(0.0);
        cit.setMargin(0.0);
        cit.setVat(0.0);
    }

    private void addRunningTimedServiceLiveTopUp() {
        List<PatientItem> running = getInwardBean()
                .fetchRunningTimedPatientItems(getPatientEncounter(), childPatientEncouters);
        if (running == null || running.isEmpty()) {
            return;
        }

        Date now = new Date();
        Map<InwardChargeType, Double> topUpByChargeType = new HashMap<>();

        for (PatientItem pi : running) {
            if (pi.getItem() == null || !(pi.getItem() instanceof TimedItem)) {
                continue;
            }
            // A start time in the future has not accrued anything yet.
            if (pi.getFromTime() == null || now.before(pi.getFromTime())) {
                continue;
            }
            // No configured fee -> would price at zero; leave the persisted value
            // alone rather than zero it out.
            if (getInwardBean().getAllTimedItemFees((TimedItem) pi.getItem()).isEmpty()) {
                continue;
            }

            PatientEncounter owner = pi.getPatientEncounter() != null
                    ? pi.getPatientEncounter() : getPatientEncounter();
            double liveValue = getInwardBean().calTotalTimedChargeForItem(
                    (TimedItem) pi.getItem(), pi.getFromTime(), now, owner.isForiegner());
            double persistedValue = pi.getServiceValue() != null ? pi.getServiceValue() : 0.0;
            double delta = liveValue - persistedValue;
            // Only ever add positive accrual. A running service can only have run
            // longer since it was priced, so the live value should never be below
            // the persisted one; if it is (e.g. the fee config was changed after
            // the service was added), pulling the charge-type total down here
            // would understate the balance against a figure the bill has not
            // actually recorded. Leave those to the explicit stop/recalc path.
            if (delta <= 0.0) {
                continue;
            }

            InwardChargeType chargeType = pi.getItem().getInwardChargeType();
            topUpByChargeType.merge(chargeType, delta, Double::sum);
        }

        if (topUpByChargeType.isEmpty()) {
            return;
        }

        for (ChargeItemTotal cit : chargeItemTotals) {
            Double delta = topUpByChargeType.get(cit.getInwardChargeType());
            if (delta != null && delta > 0.0) {
                cit.setTotal(cit.getTotal() + delta);
                cit.setGross(cit.getGross() + delta);
            }
        }
    }

    private void restoreChargeItemComments() {
        if (getPatientEncounter() == null
                || !getPatientEncounter().isPaymentFinalized()
                || getPatientEncounter().getFinalBill() == null) {
            return;
        }

        if (getPatientEncounter().getFinalBill().getBillFinanceDetails() != null
                && getPatientEncounter().getFinalBill().getBillFinanceDetails().getBillDiscount() != null) {
            billLevelDiscount = getPatientEncounter().getFinalBill().getBillFinanceDetails().getBillDiscount().doubleValue();
        }
        discountComment = getPatientEncounter().getFinalBill().getDiscountCommentText();

        for (BillItem existing : getPatientEncounter().getFinalBill().getBillItems()) {
            for (ChargeItemTotal cit : chargeItemTotals) {
                if (existing.getInwardChargeType() == cit.getInwardChargeType()) {
                    cit.setComments(existing.getDescreption());
                    cit.setChargeTypeDiscount(existing.getChargeTypeDiscount());
                    break;
                }
            }
        }
    }

    private void setNetAdjustValue() {
        for (ChargeItemTotal cit : chargeItemTotals) {
            cit.setAdjustedTotal(cit.getTotal());
        }
    }

    private Map<InwardChargeType, Double> setChargeValueFromAdditional() {
        // OPTIMIZED: Fetch all totals in ONE bulk query
        Map<InwardChargeType, Double> bulkTotals = getInwardBean().caltValueFromAdditionalChargeBulk(getPatientEncounter(), childPatientEncouters);
        // The individual Outside Charge items (name + amount) behind those
        // totals, so callers can list the items themselves in place of the
        // category total instead of just the charge-type label (issue #22989).
        Map<InwardChargeType, List<ChargeItemTotal.AdditionalChargeItem>> bulkItems = getInwardBean().caltAdditionalChargeItemDetailsBulk(getPatientEncounter(), childPatientEncouters);

        for (ChargeItemTotal cit : chargeItemTotals) {
            double adj = bulkTotals.getOrDefault(cit.getInwardChargeType(), 0.0);
            double tot = cit.getTotal();
            cit.setTotal(tot + adj);
            List<ChargeItemTotal.AdditionalChargeItem> items = bulkItems.get(cit.getInwardChargeType());
            if (items != null) {
                cit.setAdditionalChargeItems(items);
            }
        }
        return bulkTotals;
    }

    private void setGrossMarginVatBreakdown(Map<InwardChargeType, Double> additionalChargeTotals) {
        Map<InwardChargeType, double[]> serviceBreakdown = getInwardBean().calServiceBillItemsGrossMarginVatByInwardChargeTypeBulk(getPatientEncounter(), childPatientEncouters);
        // Timed services that predate the bill-at-add change still carry their
        // charge on the PatientItem alone. They are part of the gross for their
        // charge type, so they have to be added to the BillItem-side breakdown —
        // otherwise a charge type holding both kinds would report only the
        // BillItem half as gross while Total and Net show the full amount.
        Map<InwardChargeType, Double> timedItemTotals = getInwardBean().getTimedItemFeeTotalByInwardChargeTypeBulk(getPatientEncounter(), childPatientEncouters);

        // Net of the service items that carry their own VAT, per charge type;
        // the computed inward VAT leaves them out (#17491).
        Map<InwardChargeType, Double> ownVatNets = getInwardBean().calServiceBillItemsOwnVatNetByInwardChargeTypeBulk(getPatientEncounter(), childPatientEncouters);
        ownVatServiceNets = ownVatNets;
        for (ChargeItemTotal cit : chargeItemTotals) {
            cit.setOwnVatItemsAmount(ownVatNets.getOrDefault(cit.getInwardChargeType(), 0.0));
        }

        for (ChargeItemTotal cit : chargeItemTotals) {
            double[] values = serviceBreakdown.get(cit.getInwardChargeType());
            Double timedTotal = timedItemTotals.get(cit.getInwardChargeType());
            if (values != null) {
                cit.setGross(values[0] + (timedTotal != null ? timedTotal : 0.0));
                cit.setMargin(values[1]);
                cit.setVat(values[2]);
            } else if (!MEDICINE_CHARGE_TYPES_WITH_OWN_BREAKDOWN.contains(cit.getInwardChargeType())) {
                cit.setGross(cit.getTotal());
            }
        }

        // Room/maintain/MO/nursing/medical-care/administration/linen charges are
        // computed straight from PatientRoom (not BillItem), so they never show up
        // in serviceBreakdown above. Their own price-matrix margin (issue #22975)
        // lives on PatientRoom's marginXxxCharge fields instead, and Total already
        // has it folded in the same way BillItem's does — pull it out here so the
        // Charge Types grid can show it as its own Matrix Value column. Added
        // (not set) onto whatever margin the charge type already has, since a
        // charge type can combine a room-backed total with a service-backed one
        // (e.g. additional/timed charges routed onto the same InwardChargeType)
        // and overwriting would silently drop the service-side margin.
        Map<InwardChargeType, Double> roomMargins = sumRoomMatrixMargins();
        for (ChargeItemTotal cit : chargeItemTotals) {
            Double roomMargin = roomMargins.get(cit.getInwardChargeType());
            if (roomMargin != null && roomMargin != 0.0) {
                cit.setMargin(cit.getMargin() + roomMargin);
                cit.setGross(cit.getTotal() - cit.getMargin());
            } else if (cit.getInwardChargeType() == InwardChargeType.OperationTheatreCharges
                    && getInwardBean().billTheatreTimeAsOt()
                    && serviceBreakdown.get(InwardChargeType.OperationTheatreCharges) != null) {
                // Theatre room time with no matrix margin, on top of service
                // items: gross above holds only the service side, so add the
                // room-backed amount to keep gross - discount + margin == total.
                cit.setGross(cit.getGross() + sumTheatreRoomNet());
            }
        }

        // Staff fees that carry their own VAT (fee VAT other than 0, so cancelled fees net out): their fee value
        // is what the row total counts, so that is what is left out of the VAT base.
        double proOwnVat = 0.0;
        double docOwnVat = 0.0;
        double techOwnVat = 0.0;
        double proGross = 0.0;
        double proMargin = 0.0;
        double proVat = 0.0;
        for (BillFee bf : getProfesionallFee()) {
            if (bf.getFeeVat() != 0) {
                proOwnVat += bf.getFeeValue();
            }
            proGross += bf.getFeeGrossValue() != null ? bf.getFeeGrossValue() : bf.getFeeValue();
            proMargin += bf.getFeeMargin();
            proVat += bf.getFeeVat();
        }

        double docGross = 0.0;
        double docMargin = 0.0;
        double docVat = 0.0;
        for (BillFee bf : getDoctorAndNurseFee()) {
            if (bf.getFeeVat() != 0) {
                docOwnVat += bf.getFeeValue();
            }
            docGross += bf.getFeeGrossValue() != null ? bf.getFeeGrossValue() : bf.getFeeValue();
            docMargin += bf.getFeeMargin();
            docVat += bf.getFeeVat();
        }

        double techGross = 0.0;
        double techMargin = 0.0;
        double techVat = 0.0;
        for (BillFee bf : getTechnicianFee()) {
            if (bf.getFeeVat() != 0) {
                techOwnVat += bf.getFeeValue();
            }
            techGross += bf.getFeeGrossValue() != null ? bf.getFeeGrossValue() : bf.getFeeValue();
            techMargin += bf.getFeeMargin();
            techVat += bf.getFeeVat();
        }

        // No merge special case: for a merged hospital getProfesionallFee() already
        // holds every consultant and assistant fee and getDoctorAndNurseFee() is
        // empty, and the assisting ChargeItemTotal does not exist at all (issue
        // #23543). Technician fees are always in getTechnicianFee() (#23982).
        for (ChargeItemTotal cit : chargeItemTotals) {
            if (cit.getInwardChargeType() == InwardChargeType.ProfessionalCharge) {
                // ProfessionalCharge combines two sources (issue #23723): the
                // InwardProfessional-bill pro fees (proGross/proMargin/proVat,
                // same as before) PLUS the service/investigation-item part
                // (serviceBreakdown + timedItemTotals) that the general loop
                // above already computes for every other charge type — the old
                // code here overwrote that part instead of adding to it.
                double[] serviceValues = serviceBreakdown.get(InwardChargeType.ProfessionalCharge);
                Double timedTotal = timedItemTotals.get(InwardChargeType.ProfessionalCharge);
                double serviceGross = serviceValues != null ? serviceValues[0] : 0.0;
                double serviceMargin = serviceValues != null ? serviceValues[1] : 0.0;
                double serviceVat = serviceValues != null ? serviceValues[2] : 0.0;
                cit.setGross(serviceGross + (timedTotal != null ? timedTotal : 0.0) + proGross);
                cit.setMargin(serviceMargin + proMargin);
                cit.setVat(serviceVat + proVat);
                cit.setOwnVatItemsAmount(cit.getOwnVatItemsAmount() + proOwnVat);
            } else if (cit.getInwardChargeType() == InwardChargeType.DoctorAndNurses) {
                cit.setGross(docGross);
                cit.setMargin(docMargin);
                cit.setVat(docVat);
                cit.setOwnVatItemsAmount(cit.getOwnVatItemsAmount() + docOwnVat);
            } else if (cit.getInwardChargeType() == InwardChargeType.TechnicianAndParamedicalCharge) {
                // Every source Total holds for this type: the staff fees, any
                // service/timed items filed under it, and its Outside Charges
                // (which carry no margin or VAT), so gross never drops a part
                // that Total already contains.
                double[] serviceValues = serviceBreakdown.get(InwardChargeType.TechnicianAndParamedicalCharge);
                Double timedTotal = timedItemTotals.get(InwardChargeType.TechnicianAndParamedicalCharge);
                double serviceGross = serviceValues != null ? serviceValues[0] : 0.0;
                double serviceMargin = serviceValues != null ? serviceValues[1] : 0.0;
                double serviceVat = serviceValues != null ? serviceValues[2] : 0.0;
                double outsideCharges = additionalChargeTotals != null
                        ? additionalChargeTotals.getOrDefault(InwardChargeType.TechnicianAndParamedicalCharge, 0.0) : 0.0;
                cit.setGross(serviceGross + (timedTotal != null ? timedTotal : 0.0) + techGross + outsideCharges);
                cit.setMargin(serviceMargin + techMargin);
                cit.setVat(serviceVat + techVat);
                cit.setOwnVatItemsAmount(cit.getOwnVatItemsAmount() + techOwnVat);
            } else if (cit.getInwardChargeType() == InwardChargeType.AdmissionFee) {
                cit.setGross(cit.getTotal());
                cit.setMargin(0.0);
                cit.setVat(0.0);
            }
        }
    }

    private Map<InwardChargeType, Double> sumRoomMatrixMargins() {
        Map<InwardChargeType, Double> margins = new HashMap<>();
        inwardRoomChargeCalculationService.recalculateMargins(getPatientRooms(), getPatientEncounter());
        for (PatientRoom p : getPatientRooms()) {
            if (getInwardBean().isTheatreTimeAsOt(p)) {
                double theatreMargin = p.getMarginRoomCharge() + p.getMarginMaintainCharge()
                        + p.getMarginLinenCharge() + p.getMarginMoCharge() + p.getMarginNursingCharge()
                        + p.getMarginAdministrationCharge() + p.getMarginMedicalCareCharge();
                margins.merge(InwardChargeType.OperationTheatreCharges, theatreMargin, Double::sum);
                continue;
            }
            margins.merge(InwardChargeType.RoomCharges, p.getMarginRoomCharge(), Double::sum);
            margins.merge(InwardChargeType.MaintainCharges, p.getMarginMaintainCharge(), Double::sum);
            margins.merge(InwardChargeType.LinenCharges, p.getMarginLinenCharge(), Double::sum);
            margins.merge(InwardChargeType.MOCharges, p.getMarginMoCharge(), Double::sum);
            margins.merge(InwardChargeType.NursingCharges, p.getMarginNursingCharge(), Double::sum);
            margins.merge(InwardChargeType.AdministrationCharge, p.getMarginAdministrationCharge(), Double::sum);
            margins.merge(InwardChargeType.MedicalCareICU, p.getMarginMedicalCareCharge(), Double::sum);
        }
        return margins;
    }

    private double sumTheatreRoomNet() {
        double sum = 0.0;
        for (PatientRoom p : getPatientRooms()) {
            if (!getInwardBean().isTheatreTimeAsOt(p)) {
                continue;
            }
            sum += (p.getCalculatedRoomCharge() - p.getDiscountRoomCharge())
                    + (p.getCalculatedMoCharge() - p.getDiscountMoCharge())
                    + (p.getCalculatedNursingCharge() - p.getDiscountNursingCharge())
                    + (p.getCalculatedMaintainCharge() - p.getDiscountMaintainCharge())
                    + (p.getCalculatedMedicalCareCharge() - p.getDiscountMedicalCareCharge())
                    + (p.getCalculatedAdministrationCharge() - p.getDiscountAdministrationCharge())
                    + (p.getCalculatedLinenCharge() - p.getDiscountLinenCharge());
        }
        return sum;
    }

    public List<PatientRoom> getWardPatientRooms() {
        List<PatientRoom> list = new ArrayList<>();
        List<PatientRoom> all = getPatientRooms();
        if (all != null) {
            for (PatientRoom p : all) {
                if (!getInwardBean().isTheatreTimeAsOt(p)) {
                    list.add(p);
                }
            }
        }
        return list;
    }

    public List<PatientRoom> getTheatrePatientRooms() {
        List<PatientRoom> list = new ArrayList<>();
        List<PatientRoom> all = getPatientRooms();
        if (all != null) {
            for (PatientRoom p : all) {
                if (getInwardBean().isTheatreTimeAsOt(p)) {
                    list.add(p);
                }
            }
        }
        return list;
    }

    private void updateRoomChargeList() {
        for (PatientRoom rcd : patientRooms) {
            getPatientRoomFacade().edit(rcd);
        }
    }

    // TODO(body: retention_calls_stubbed_member:calFinalValue)
    public void updateTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateTotal — see lower::lir's module docs");
    }

    private void persistLastProcessingSnapshot() {
        if ((patientEncounter == null) || (patientEncounter.getId() == null)) {
            return;
        }
        patientEncounter.setLastProcessBy(sessionController.getLoggedUser());
        patientEncounter.setLastProcessAt(new Date());
        patientEncounter.setTotalAtFinalProcessing(grantTotal);
        patientEncounter.setTotalPatientPaidAtFinalProcessing(paidByPatient);
        patientEncounter.setTotalCompanyPaidAtFinalProcessing(paidByCompany);
        patientEncounter.setDiscountAvailableAtFinalProcessing(discount);
        patientEncounter.setAmountDueAtFinalProcessing(due);
        patientEncounterFacade.edit(patientEncounter);
        System.out.println("Update Last Processing Details of " + patientEncounter.getBhtNo());
    }

    public void changeIsMade() {
        changed = true;
    }

    // TODO(body: retention_calls_stubbed_member:recalculateAfterBillLevelDiscountChange)
    public void listnerDiscontAmmountChanged() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listnerDiscontAmmountChanged — see lower::lir's module docs");
    }

    public boolean isShowOrginalBill() {
        return showOrginalBill;
    }

    public void setShowOrginalBill(boolean showOrginalBill) {
        this.showOrginalBill = showOrginalBill;
    }

    public String getChargeTypeLabel(com.divudi.core.data.inward.InwardChargeType type) {
        return configOptionApplicationController.getInwardChargeTypeLabel(type);
    }

    public boolean isBundleGroupedChargeTypesOnFinalBill() {
        return configOptionController.getBooleanValueByKeyReadOnly("Inward Final Bill - Bundle Grouped Charge Types", false);
    }

    // TODO(body: retention_calls_stubbed_member:createChargeItemTotals)
    public List<ChargeItemTotal> getChargeItemTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getChargeItemTotals — see lower::lir's module docs");
    }

    // onEdit() not reproduced: its real signature needs org.primefaces.event.RowEditEvent — no equivalent in the target stack.

    public double getCreditDueToAllocate() {
        return Math.max(0.0, ((grantTotal - discount) - paidByPatient) - paidByCompany);
    }

    public List<CreditCompanyAllocation> getCreditCompanyAllocations() {
        return creditCompanyAllocations;
    }

    public void setCreditCompanyAllocations(List<CreditCompanyAllocation> creditCompanyAllocations) {
        this.creditCompanyAllocations = creditCompanyAllocations;
    }

    // TODO(body: retention_unresolved_type_name)
    private void setKnownChargeTot() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setKnownChargeTot — see lower::lir's module docs");
    }

    private void setServiceTotCategoryWise() {
        // OPTIMIZED: Fetch all totals in ONE bulk query instead of N separate queries
        Map<InwardChargeType, Double> bulkTotals = getInwardBean().calServiceBillItemsTotalByInwardChargeTypeBulk(getPatientEncounter(), childPatientEncouters);
        // Service totals are gross + margin; show the discount already stored
        // on the service lines (Inward Discount Matrix, applied at billing) so
        // the interim due is net of it (issue #24011). Final-bill settle
        // recalculates it in calculateDiscount().
        Map<InwardChargeType, Double> bulkDiscounts = getInwardBean().calServiceBillItemsDiscountByInwardChargeTypeBulk(getPatientEncounter(), childPatientEncouters);

        for (ChargeItemTotal ch : chargeItemTotals) {
            Double total = bulkTotals.getOrDefault(ch.getInwardChargeType(), 0.0);
            ch.setTotal(ch.getTotal() + total);
            ch.setDiscount(ch.getDiscount() + bulkDiscounts.getOrDefault(ch.getInwardChargeType(), 0.0));
        }
    }

    public List<InwardBillItem> getInwardBillItemByType() {
        List<InwardBillItem> inwardBillItems = new ArrayList<>();
        for (InwardChargeType i : InwardChargeType.values()) {
            InwardBillItem tmp = new InwardBillItem();
            tmp.setInwardChargeType(i);
            tmp.setBillItems(getInwardBean().getService(i, getPatientEncounter()));
            inwardBillItems.add(tmp);
        }

        return inwardBillItems;
    }

    public void calculateDuration() {
        if (patientEncounter.getDateOfAdmission() != null && patientEncounter.getDateOfDischarge() != null) {
            // Convert java.util.Date to LocalDateTime
            LocalDateTime admissionDateTime = patientEncounter.getDateOfAdmission().toInstant()
                    .atZone(ZoneId.systemDefault())
                    .toLocalDateTime();
            LocalDateTime dischargeDateTime = patientEncounter.getDateOfDischarge().toInstant()
                    .atZone(ZoneId.systemDefault())
                    .toLocalDateTime();

            // Calculate duration between admission and discharge
            Duration durationObj = Duration.between(admissionDateTime, dischargeDateTime);

            long days = durationObj.toDays();
            long hours = durationObj.toHours() % 24;
            long minutes = durationObj.toMinutes() % 60;
            long seconds = durationObj.getSeconds() % 60;

            // Format the result as a string
            this.duration = String.format("%d days, %d hours, %d minutes, %d seconds", days, hours, minutes, seconds);
        }
    }

    private void setTimedServiceTotCategoryWise() {
        // OPTIMIZED: Fetch all totals in ONE bulk query
        Map<InwardChargeType, Double> bulkTotals = getInwardBean().getTimedItemFeeTotalByInwardChargeTypeBulk(getPatientEncounter(), childPatientEncouters);

        for (ChargeItemTotal ch : chargeItemTotals) {
            Double total = bulkTotals.getOrDefault(ch.getInwardChargeType(), 0.0);
            ch.setTotal(ch.getTotal() + total);
        }
    }

    public void setChargeItemTotals(List<ChargeItemTotal> chargeItemTotals) {
        this.chargeItemTotals = chargeItemTotals;
    }

    public Bill getCurrent() {
        if (current == null) {
            current = new BilledBill();
        }
        return current;
    }

    public void setCurrent(Bill current) {
        this.current = current;
    }

    // getFinalBillPdfSnapshotStream() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private String sanitizedFinalBillPdfFileName(String deptId, Long billId) {
        String safeName = deptId == null ? String.valueOf(billId) : deptId.replaceAll("[^A-Za-z0-9._-]", "_");
        return safeName + ".pdf";
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getRequestParameterMap)
    private Long readFinalBillIdRequestParam() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for readFinalBillIdRequestParam — see lower::lir's module docs");
    }

    // buildFinalBillPdfSnapshotStreamForBillId() not reproduced: its real signature needs org.primefaces.model.StreamedContent — no equivalent in the target stack.

    private void refreshFinalBillPdfSnapshot() {
        Bill snapshotBill = current;
        finalBillPdfSnapshotCacheEntry = null;
        if (snapshotBill == null || snapshotBill.getApproveAt() == null) {
            return;
        }
        try {
            byte[] bytes = finalBillPdfSnapshotService.getOrCreateSnapshot(snapshotBill);
            finalBillPdfSnapshotCacheEntry = new FinalBillPdfSnapshotCacheEntry(snapshotBill.getId(), bytes);
        } catch (Exception ex) {
            // Degrade gracefully, same rationale as InwardSearch: a snapshot
            // failure must not block navigation into this page - the
            // rendered="...finalBillPdfSnapshotStream eq null" fallback panel
            // in inward_bill_final.xhtml covers this case.
            java.util.logging.Logger.getLogger(BhtSummeryController.class.getName())
                    .log(java.util.logging.Level.SEVERE, "Final bill PDF snapshot fetch/generation failed", ex);
        }
    }

    public Bill getOriginalBill() {
        if (originalBill == null) {
            originalBill = new BilledBill();
        }
        return originalBill;
    }

    public void setOriginalBill(Bill originalBill) {
        this.originalBill = originalBill;
    }

    public Bill getTempBill() {
        if (tempBill == null) {
            tempBill = new BilledBill();
        }
        return tempBill;
    }

    public void setTempBill(Bill tempBill) {
        this.tempBill = tempBill;
    }

    public void prepareNewBill() {
        patientEncounter = null;
        makeNull();
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }

    public FinalBillLockBean getFinalBillLockBean() {
        return finalBillLockBean;
    }

    public void setFinalBillLockBean(FinalBillLockBean finalBillLockBean) {
        this.finalBillLockBean = finalBillLockBean;
    }

    public DischargeController getDischargeController() {
        return dischargeController;
    }

    public void setDischargeController(DischargeController dischargeController) {
        this.dischargeController = dischargeController;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public InwardTimedItemController getInwardTimedItemController() {
        return inwardTimedItemController;
    }

    public void setInwardTimedItemController(InwardTimedItemController inwardTimedItemController) {
        this.inwardTimedItemController = inwardTimedItemController;
    }

    public PatientEncounterFacade getPatientEncounterFacade() {
        return patientEncounterFacade;
    }

    public void setPatientEncounterFacade(PatientEncounterFacade patientEncounterFacade) {
        this.patientEncounterFacade = patientEncounterFacade;
    }

    public List<Bill> getAdditionalChargeBill() {
        if (additionalChargeBill == null) {
            additionalChargeBill = getInwardBean().fetchOutSideBill(getPatientEncounter(), childPatientEncouters);
        }
        return additionalChargeBill;
    }

    public void setAdditionalChargeBill(List<Bill> additionalChargeBill) {
        this.additionalChargeBill = additionalChargeBill;
    }

    public PatientItem getTmpPI() {
        return tmpPI;
    }

    public void setTmpPI(PatientItem tmpPI) {
        this.tmpPI = tmpPI;
    }

    public Date getToTime() {
        return toTime;
    }

    public void setToTime(Date toTime) {
        this.toTime = toTime;
    }

    public List<DepartmentBillItems> getDepartmentBillItems() {
        if (departmentBillItems == null) {
            departmentBillItems = getInwardBean().createDepartmentBillItemsOptimized(patientEncounter, null, childPatientEncouters);
        }
        return departmentBillItems;
    }

    public void setDepartmentBillItems(List<DepartmentBillItems> departmentBillItems) {
        this.departmentBillItems = departmentBillItems;
    }

    public BillItem getLatestCheckedBillItem(Item item) {
        if ((item == null) || (item.getId() == null)) {
            return null;
        }
        if (latestCheckedBillItemsByItem == null) {
            latestCheckedBillItemsByItem = getInwardBean().getLatestCheckedBillItemsByItem(patientEncounter);
        }
        return latestCheckedBillItemsByItem.get(item.getId());
    }

    public DepartmentFacade getDepartmentFacade() {
        return departmentFacade;
    }

    public void setDepartmentFacade(DepartmentFacade departmentFacade) {
        this.departmentFacade = departmentFacade;
    }

    // TODO(body: body_reaches_dropped_member:inwardMemberShipDiscount)
    public InwardMemberShipDiscount getInwardMemberShipDiscount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getInwardMemberShipDiscount — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:inwardMemberShipDiscount)
    public void setInwardMemberShipDiscount(InwardMemberShipDiscount inwardMemberShipDiscount) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setInwardMemberShipDiscount — see lower::lir's module docs");
    }

    public List<Bill> getPharmacyIssues() {
        return pharmacyIssues;
    }

    public void setPharmacyIssues(List<Bill> pharmacyIssues) {
        this.pharmacyIssues = pharmacyIssues;
    }

    public List<Bill> getStoreIssues() {
        return storeIssues;
    }

    public void setStoreIssues(List<Bill> storeIssues) {
        this.storeIssues = storeIssues;
    }

    public InwardBeanController getInwardBean() {
        return inwardBean;
    }

    public void setInwardBean(InwardBeanController inwardBean) {
        this.inwardBean = inwardBean;
    }

    public double getAdjustedTotal() {
        return adjustedTotal;
    }

    public void setAdjustedTotal(double adjustedTotal) {
        this.adjustedTotal = adjustedTotal;
    }

    public ItemFacade getItemFacade() {
        return itemFacade;
    }

    public void setItemFacade(ItemFacade itemFacade) {
        this.itemFacade = itemFacade;
    }

    public List<BillItem> getBillItems() {
        return billItems;
    }

    public void setBillItems(List<BillItem> billItems) {
        this.billItems = billItems;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        billItems = getInwardBean().createBillItems(item, getPatientEncounter());
        this.item = item;
    }

    public List<BillItem> getPharmacyItems() {
        return pharmacyItems;
    }

    public void setPharmacyItems(List<BillItem> pharmacyItems) {
        this.pharmacyItems = pharmacyItems;
    }

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public boolean isChanged() {
        return changed;
    }

    public void setChanged(boolean changed) {
        this.changed = changed;
    }

    public AdmissionTypeFacade getAdmissionTypeFacade() {
        return admissionTypeFacade;
    }

    public void setAdmissionTypeFacade(AdmissionTypeFacade admissionTypeFacade) {
        this.admissionTypeFacade = admissionTypeFacade;
    }

    public WebUserController getWebUserController() {
        return webUserController;
    }

    public void setWebUserController(WebUserController webUserController) {
        this.webUserController = webUserController;
    }

    public List<Bill> getSurgeryBills() {
        return surgeryBills;
    }

    public void setSurgeryBills(List<Bill> surgeryBills) {
        this.surgeryBills = surgeryBills;
    }

    public Bill getSurgeryBill() {
        return surgeryBill;
    }

    public void setSurgeryBill(Bill surgeryBill) {
        this.surgeryBill = surgeryBill;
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

    public String getDuration() {
        calculateDuration();
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public boolean isPatientEncounterHasProvisionalBill() {
        return patientEncounterHasProvisionalBill;
    }

    public void setPatientEncounterHasProvisionalBill(boolean patientEncounterHasProvisionalBill) {
        this.patientEncounterHasProvisionalBill = patientEncounterHasProvisionalBill;
    }

    public List<PatientEncounter> getChildPatientEncouters() {
        return childPatientEncouters;
    }

    public void setChildPatientEncouters(List<PatientEncounter> childPatientEncouters) {
        this.childPatientEncouters = childPatientEncouters;
    }

    public RoomDurationBreakdown getRoomDurationBreakdown(PatientRoom pr) {
        if (pr == null || pr.getRoomFacilityCharge() == null
                || pr.getRoomFacilityCharge().getTimedItemFee() == null
                || pr.getAdmittedAt() == null) {
            return null;
        }
        TimedItemFee tif = pr.getRoomFacilityCharge().getTimedItemFee();
        Date dischargedAt = pr.getDischargedAt() != null ? pr.getDischargedAt() : new Date();

        long totalMinutes = CommonFunctions.calculateDurationMin(pr.getAdmittedAt(), dischargedAt);

        // A one-time charge is billed as a single slot regardless of the stay,
        // matching what calCount() returns for it.
        if (tif.isOneTime()) {
            return new RoomDurationBreakdown(totalMinutes, 0, 0, totalMinutes, 0, false, 1);
        }

        double slotMinutes = tif.getDurationMinutes();
        double overshootMinutes = tif.getOverShootMinutes();

        if (slotMinutes == 0) {
            return new RoomDurationBreakdown(totalMinutes, slotMinutes, 0, totalMinutes, overshootMinutes, false, 0);
        }

        long completeSlots = (long) (totalMinutes / slotMinutes);
        double remainderMinutes = totalMinutes - (completeSlots * slotMinutes);
        boolean extraSlotCharged = (overshootMinutes != 0 && overshootMinutes <= remainderMinutes) || completeSlots == 0;
        long billedSlots = completeSlots + (extraSlotCharged ? 1 : 0);

        return new RoomDurationBreakdown(totalMinutes, slotMinutes, completeSlots,
                remainderMinutes, overshootMinutes, extraSlotCharged, billedSlots);
    }

    public Double getRoomMatrixPercent(PatientRoom pr) {
        if ((pr == null) || (pr.getMarginRoomCharge() == 0.0)) {
            return null;
        }
        double slotRate = pr.getCalculatedRoomCharge() - pr.getMarginRoomCharge();
        if (slotRate == 0.0) {
            return null;
        }
        return (pr.getMarginRoomCharge() / slotRate) * 100.0;
    }

    public static class DoctorFeeGroup implements Serializable {

        public DoctorFeeGroup() {
        }

        public DoctorFeeGroup(Staff staff) {
            this.staff = staff;
        }
        private static final long serialVersionUID = 1L;
        private Staff staff;
        private final List<BillFee> fees = new ArrayList<>();
        private double total;
        private double totalAdjusted;

        public Staff getStaff() {
            return staff;
        }

        public void setStaff(Staff staff) {
            this.staff = staff;
        }

        public List<BillFee> getFees() {
            return fees;
        }

        public double getTotal() {
            return total;
        }

        public void setTotal(double total) {
            this.total = total;
        }

        public double getTotalAdjusted() {
            return totalAdjusted;
        }

        public void setTotalAdjusted(double totalAdjusted) {
            this.totalAdjusted = totalAdjusted;
        }
    }

    public static class RoomDurationBreakdown {

        public RoomDurationBreakdown(long totalMinutes, double slotMinutes, long completeSlots, double remainderMinutes, double overshootMinutes, boolean extraSlotCharged, long billedSlots) {
            this.totalMinutes = totalMinutes;
            this.slotMinutes = slotMinutes;
            this.completeSlots = completeSlots;
            this.remainderMinutes = remainderMinutes;
            this.overshootMinutes = overshootMinutes;
            this.extraSlotCharged = extraSlotCharged;
            this.billedSlots = billedSlots;
        }
        private final long totalMinutes;
        private final double slotMinutes;
        private final long completeSlots;
        private final double remainderMinutes;
        private final double overshootMinutes;
        private final boolean extraSlotCharged;
        private final long billedSlots;

        public long getTotalMinutes() {
            return totalMinutes;
        }

        public long getTotalHours() {
            return totalMinutes / 60;
        }

        public long getTotalRemainingMinutes() {
            return totalMinutes % 60;
        }

        public double getSlotMinutes() {
            return slotMinutes;
        }

        public double getSlotHours() {
            return slotMinutes / 60.0;
        }

        public long getCompleteSlots() {
            return completeSlots;
        }

        public double getRemainderMinutes() {
            return remainderMinutes;
        }

        public long getRemainderHours() {
            return (long) (remainderMinutes) / 60;
        }

        public long getRemainderRemainingMinutes() {
            return (long) remainderMinutes % 60;
        }

        public double getOvershootMinutes() {
            return overshootMinutes;
        }

        public double getOvershootHours() {
            return overshootMinutes / 60.0;
        }

        public boolean isExtraSlotCharged() {
            return extraSlotCharged;
        }

        public long getBilledSlots() {
            return billedSlots;
        }
    }
}
