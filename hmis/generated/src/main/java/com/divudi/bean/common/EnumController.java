package com.divudi.bean.common;

import com.divudi.domain.core.data.ApplicationInstitution; import com.divudi.domain.core.data.AppointmentStatus; import com.divudi.domain.core.data.AppointmentType; import com.divudi.domain.core.data.BankAccountType; import com.divudi.domain.core.data.BillClassType; import com.divudi.domain.core.data.BillItemStatus; import com.divudi.domain.core.data.BillType; import com.divudi.core.data.BillTypeAtomic; import com.divudi.domain.core.data.CalculationType; import com.divudi.domain.core.data.CategoryType; import com.divudi.domain.core.data.CreditDuration; import com.divudi.domain.core.data.CssFontStyle; import com.divudi.domain.core.data.CssTextAlign; import com.divudi.domain.core.data.CssTextDecoration; import com.divudi.domain.core.data.CssVerticalAlign; import com.divudi.domain.core.data.Dashboard; import com.divudi.domain.core.data.DepartmentListMethod; import com.divudi.core.data.DepartmentType; import com.divudi.core.data.FeeType; import com.divudi.domain.core.data.HistoryType; import com.divudi.core.data.InvestigationItemType; import com.divudi.domain.core.data.InvestigationItemValueType; import com.divudi.domain.core.data.InvestigationReportType; import com.divudi.domain.core.data.ItemBarcodeGenerationStrategy; import com.divudi.domain.core.data.ItemListingStrategy; import com.divudi.domain.core.data.LoginPage; import com.divudi.domain.core.data.MessageType; import com.divudi.domain.core.data.PaperType; import com.divudi.domain.core.data.PaymentContext; import com.divudi.core.data.PaymentMethod; import com.divudi.domain.core.data.PaymentType; import com.divudi.domain.core.data.PettyCashType; import com.divudi.domain.core.data.ReportItemType; import com.divudi.domain.core.data.ReportViewType; import com.divudi.domain.core.data.RequestStatus; import com.divudi.domain.core.data.RequestType; import com.divudi.domain.core.data.RestAuthenticationType; import com.divudi.domain.core.data.ServiceType; import com.divudi.domain.core.data.SessionNumberType; import com.divudi.domain.core.data.Sex; import com.divudi.domain.core.data.SymanticType; import com.divudi.core.data.Title;
import com.divudi.domain.core.data.hr.DayType; import com.divudi.domain.core.data.hr.EmployeeStatus; import com.divudi.domain.core.data.hr.LeaveType; import com.divudi.domain.core.data.hr.PaysheetComponentType; import com.divudi.domain.core.data.hr.StaffWelfarePeriod; import com.divudi.domain.core.data.hr.Times;

import com.divudi.domain.core.data.ScheduledFrequency;
import com.divudi.domain.core.data.ScheduledProcess;
import com.divudi.domain.core.data.analytics.ReportTemplateColumn;
import com.divudi.domain.core.data.analytics.ReportTemplateFilter;
import com.divudi.domain.core.data.inward.AdmissionStatus;
import com.divudi.domain.core.data.inward.AdmissionTypeEnum;
import com.divudi.core.data.inward.InwardChargeType;
import com.divudi.core.data.inward.PatientEncounterComponentType;
import com.divudi.domain.core.data.lab.PatientInvestigationStatus;
import com.divudi.domain.core.data.lab.Priority;
import com.divudi.domain.core.data.lab.SearchDateType;
import com.divudi.domain.core.data.lab.TestHistoryType;
import com.divudi.core.entity.Person;
import com.divudi.adapters.out.legacy.service.BillService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
public class EnumController implements Serializable {

    public EnumController() {
    }

    @Autowired
    @Lazy
    BillService billService;

    @Inject
    @Lazy // injection_cycle_lazy: EnumController.configOptionApplicationController
    ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    com.divudi.adapters.out.legacy.service.inward.InwardProfessionalFeeClassificationService professionalFeeClassificationService;

    private List<Class<? extends Enum<?>>> enumList;

    List<PaymentMethod> paymentMethodsForOpdBilling;

    private List<PaymentMethod> paymentMethodsForGrn;

    private List<PaymentMethod> paymentMethodsForDirectPurchase;

    List<PaymentMethod> paymentMethodsForChanneling;

    List<PaymentMethod> paymentMethodsForChannelSettling;

    List<PaymentMethod> paymentMethodsForPharmacyBilling;

    private List<PaymentMethod> paymentMethodsForPettyCashBilling;

    private List<PaymentMethod> paymentMethodsUnderMultipleForPharmacyBilling;

    private List<PaymentMethod> paymentMethodsForMultiplePaymentMethod;

    private List<PaymentMethod> paymentMethodsForPatientDepositRefund;

    private List<PaymentMethod> paymentMethodsForPatientDepositCancel;

    private List<PaymentMethod> paymentMethodsForStaffCreditSettle;

    private List<PaymentMethod> paymentMethodsForPatientDeposit;

    private List<PaymentMethod> paymentMethodsForOpdBillCanceling;

    SessionNumberType[] sessionNumberTypes;

    private List<PatientInvestigationStatus> patientInvestigationStatuses;

    private List<PaymentMethod> paymentTypeOfPaymentMethods;

    private List<PatientInvestigationStatus> availableStatusforCancel;

    private List<BillTypeAtomic> allUtilizedBillTypeAtomics;

    private List<BillTypeAtomic> allUtilizedBillTypeAtomicsForPharmacy;

    private List<BillTypeAtomic> billTypeAtomicsForPharmacyBillSearch;

    private List<PettyCashType> pettyCashBillTypes;

    List<InwardChargeType> roomChargeType;

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: PostConstruct, body_not_extracted)
    public void init() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for init — see lower::lir's module docs");
    }

    public List<PettyCashType> getPettyCashBillTypes() {
        if (pettyCashBillTypes == null) {
            pettyCashBillTypes = new ArrayList<>();
            pettyCashBillTypes.add(PettyCashType.STAFF);
            pettyCashBillTypes.add(PettyCashType.DEPARTMENT);
            pettyCashBillTypes.add(PettyCashType.PERSON);
            pettyCashBillTypes.add(PettyCashType.NEWPERSON);
        }
        return pettyCashBillTypes;
    }

    public List<InwardChargeType> getRoomChargeType() {
        if (roomChargeType == null) {
            roomChargeType = new ArrayList<>();
            roomChargeType.add(InwardChargeType.AdministrationCharge);
            roomChargeType.add(InwardChargeType.LinenCharges);
            roomChargeType.add(InwardChargeType.MaintainCharges);
            roomChargeType.add(InwardChargeType.MedicalCareICU);
            roomChargeType.add(InwardChargeType.MOCharges);
            roomChargeType.add(InwardChargeType.NursingCharges);
            roomChargeType.add(InwardChargeType.RoomCharges);
        }
        return roomChargeType;
    }

    public Sex[] getSex() {
        return Sex.values();
    }

    // TODO(body: retention_calls_stubbed_member:fillPaymentMethodsForOpdBilling)
    public List<PaymentMethod> getPaymentMethodsForOpdBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForOpdBilling — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillPaymentMethodsForPackageBilling)
    public List<PaymentMethod> getPaymentMethodsForPackageBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForPackageBilling — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<PaymentMethod> getPaymentMethodsForPackageBillingWIthoutMultiple() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForPackageBillingWIthoutMultiple — see lower::lir's module docs");
    }

    public void resetPaymentMethods() {
        paymentMethodsForOpdBilling = null;
        paymentMethodsForChanneling = null;
        paymentMethodsForChannelSettling = null;
        paymentMethodsForPharmacyBilling = null;
        paymentMethodsUnderMultipleForPharmacyBilling = null;
        paymentMethodsForPettyCashBilling = null;
        paymentMethodsForMultiplePaymentMethod = null;
        paymentMethodsForPatientDepositRefund = null;
        paymentMethodsForPatientDepositCancel = null;
        paymentMethodsForStaffCreditSettle = null;
        paymentMethodsForPatientDeposit = null;
        paymentMethodsForOpdBillCanceling = null;
        paymentMethodsForGrn = null;
        paymentMethodsForDirectPurchase = null;
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentMethodsForPatientDeposit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentMethodsForPatientDeposit — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentMethodsForOpdBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentMethodsForOpdBilling — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentMethodsForGrn() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentMethodsForGrn — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentMethodsForDirectPurchase() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentMethodsForDirectPurchase — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentMethodsForPackageBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentMethodsForPackageBilling — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillPaymentMethodsForChanneling)
    public List<PaymentMethod> getPaymentMethodsForChanneling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForChanneling — see lower::lir's module docs");
    }

    public List<InvestigationReportType> getInvestigationReportTypes() {
        return Arrays.asList(InvestigationReportType.values());
    }

    // TODO(body: retention_calls_stubbed_member:fillPaymentMethodsForChannelSettling)
    public List<PaymentMethod> getPaymentMethodsForChannelSettling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForChannelSettling — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentMethodsForChanneling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentMethodsForChanneling — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentMethodsForChannelSettling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentMethodsForChannelSettling — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillPaymentMethodsForPharmacyBilling)
    public List<PaymentMethod> getPaymentMethodsForPharmacyBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForPharmacyBilling — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillPaymentMethodsForPettyCashBilling)
    public List<PaymentMethod> getPaymentMethodsForPettyCashBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForPettyCashBilling — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<PaymentMethod> getPaymentMethodsForPharmacyBillCancellations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForPharmacyBillCancellations — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentMethodsForPharmacyBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentMethodsForPharmacyBilling — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentMethodsForPettyCashBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentMethodsForPettyCashBilling — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void fillPaymentMethodsUnderMultipleForPharmacyBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPaymentMethodsUnderMultipleForPharmacyBilling — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<PaymentMethod> getPaymentTypeOfPaymentMethods(PaymentType paymentType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentTypeOfPaymentMethods — see lower::lir's module docs");
    }

    public void setPaymentTypeOfPaymentMethods(List<PaymentMethod> paymentTypeOfPaymentMethods) {
        this.paymentTypeOfPaymentMethods = paymentTypeOfPaymentMethods;
    }

    public List<SearchDateType> getSearchDateTypes() {
        return Arrays.asList(SearchDateType.values());
    }

    public List<String> getEnumValues(String enumClassName) {
        try {
            Class<?> enumClass = Class.forName(enumClassName);
            if (enumClass.isEnum()) {
                Object[] enumConstants = enumClass.getEnumConstants();
                return Arrays.stream(enumConstants)
                        .map(e -> ((Enum<?>) e).name())
                        .collect(Collectors.toList());
            }
        } catch (ClassNotFoundException e) {
            return new ArrayList<>();
        }
        return new ArrayList<>();
    }

    public <E extends Enum<E>> E getEnumValue(Class<E> enumType, String enumName) {
        for (E enumConstant : enumType.getEnumConstants()) {
            if (enumConstant.name().equals(enumName)) {
                return enumConstant;
            }
        }
        return null; // Return null if no match is found
    }

    public List<Priority> getPriorities() {
        List<Priority> list = new ArrayList<>();
        list.add(Priority.NORMAL);
        list.add(Priority.HIGH);
        list.add(Priority.URGENT);
        list.add(Priority.CRITICAL);
        return list;
    }

    public List<CategoryType> getCategoryTypes() {
        return Arrays.asList(CategoryType.values());
    }

    public List<HistoryType> getHistoryTypes() {
        return Arrays.asList(HistoryType.values());
    }

    public List<ScheduledProcess> getScheduledProcesses() {
        return Arrays.asList(ScheduledProcess.values());
    }

    public List<EmployeeStatus> getEmploymentStatuses() {
        return Arrays.asList(EmployeeStatus.values());
    }

    public List<ScheduledFrequency> getScheduledFrequencies() {
        return Arrays.asList(ScheduledFrequency.values());
    }

    public Dashboard[] getDashboardTypes() {
        return Dashboard.values();
    }

    public SessionNumberType[] getSessionNumberTypes() {
        sessionNumberTypes = SessionNumberType.values();
        return sessionNumberTypes;
    }

    public List<PatientInvestigationStatus> getPatientInvestigationStatuses() {
        patientInvestigationStatuses = Arrays.asList(PatientInvestigationStatus.values());
        return patientInvestigationStatuses;
    }

    public List<LoginPage> getLoginPages() {
        return Arrays.asList(LoginPage.values());
    }

    public List<ReportViewType> getReportViewTypes() {
        return Arrays.asList(ReportViewType.values());
    }

    public List<ReportViewType> getPharmacyIncomeReportViewTypes() {
        return Arrays.asList(ReportViewType.BY_BILL, ReportViewType.BY_BILL_TYPE, ReportViewType.BY_DISCOUNT_TYPE_AND_ADMISSION_TYPE, ReportViewType.BY_BILL_TYPE_AND_DISCOUNT_TYPE_AND_ADMISSION_TYPE);
    }

    public List<ReportViewType> getPharmacyProcurementByBillItemViewTypes() {
        return Arrays.asList(ReportViewType.BY_BILL, ReportViewType.BY_BILL_ITEM);
    }

    public List<ReportViewType> getPharmacyIncomeCostReportViewTypes() {
        return Arrays.asList(ReportViewType.BY_BILL, ReportViewType.BY_BILL_ITEM, ReportViewType.BY_BILL_TYPE);
    }

    public ItemListingStrategy[] getItemListingStrategys() {
        return ItemListingStrategy.values();
    }

    public SymanticType[] getSymanticTypes() {
        return SymanticType.values();
    }

    // TODO(body: retention_unresolved_type_name)
    public ItemListingStrategy[] getOpdItemListingStrategys() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getOpdItemListingStrategys — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public ItemListingStrategy[] getCcItemListingStrategys() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCcItemListingStrategys — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public ItemListingStrategy[] getInwardItemListingStrategys() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getInwardItemListingStrategys — see lower::lir's module docs");
    }

    public RestAuthenticationType[] getRestAuthenticationTypes() {
        return RestAuthenticationType.values();
    }

    public BillItemStatus[] getBillItemStatuses() {
        return BillItemStatus.values();
    }

    public AdmissionStatus[] getAdmissionStatuses() {
        return AdmissionStatus.values();
    }

    public CssVerticalAlign[] getCssVerticalAlign() {
        return CssVerticalAlign.values();
    }

    public DepartmentListMethod[] getDepartmentListMethods() {
        return DepartmentListMethod.values();
    }

    public DepartmentType[] getDepartmentType() {
        return DepartmentType.values();
    }

    public ApplicationInstitution[] getApplicationInstitutions() {
        return ApplicationInstitution.values();
    }

    public PaperType[] getPaperTypes() {
        return PaperType.values();
    }

    public ReportItemType[] getReportItemTypes() {
        Person p;
        return ReportItemType.values();
    }

    // TODO(body: retention_unresolved_type_name)
    public LeaveType[] getLeaveType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getLeaveType — see lower::lir's module docs");
    }

    public List<InvestigationItemType> getAvailbleInvestigationItemType() {
        List<InvestigationItemType> list = new ArrayList<>();
        list.add(InvestigationItemType.Value);
        list.add(InvestigationItemType.Image);
        list.add(InvestigationItemType.ExternalImage);
        list.add(InvestigationItemType.ReportImage);
        list.add(InvestigationItemType.Calculation);
        list.add(InvestigationItemType.Flag);
        list.add(InvestigationItemType.Html);
        list.add(InvestigationItemType.Template);
        return list;
    }

    // TODO(body: retention_unresolved_type_name)
    public Times[] getTimeses() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getTimeses — see lower::lir's module docs");
    }

    public void setSessionNumberTypes(SessionNumberType[] sessionNumberTypes) {
        this.sessionNumberTypes = sessionNumberTypes;
    }

    public FeeType[] getFeeTypes() {
        return FeeType.values();
    }

    public DayType[] getDayTypes() {
        return DayType.values();
    }

    // TODO(body: retention_unresolved_type_name)
    public DayType[] getDayTypeForShift() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDayTypeForShift — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public DayType[] getDayTypesForPh() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDayTypesForPh — see lower::lir's module docs");
    }

    public InvestigationItemType[] getInvestigationItemTypes() {
        return InvestigationItemType.values();
    }

    public InvestigationItemValueType[] getInvestigationItemValueTypes() {
        return InvestigationItemValueType.values();
    }

    public PaysheetComponentType[] getAddingComponentTypes() {
        return PaysheetComponentType.addition.children();
    }

    public BillType[] getBillTypes() {
        return BillType.values();
    }

    public BillTypeAtomic[] getBillTypesAtomic() {
        return BillTypeAtomic.values();
    }

    public List<BillTypeAtomic> getBillTypesAtomicForLabTests() {
        List<BillTypeAtomic> btas = new ArrayList<>();
        btas.add(BillTypeAtomic.CC_BILL);
        btas.add(BillTypeAtomic.CC_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.CC_BILL_REFUND);
        btas.add(BillTypeAtomic.OPD_BILL_WITH_PAYMENT);
        btas.add(BillTypeAtomic.OPD_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.OPD_BILL_CANCELLATION_DURING_BATCH_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.OPD_BILL_REFUND);
        btas.add(BillTypeAtomic.INWARD_SERVICE_BILL);
        btas.add(BillTypeAtomic.INWARD_SERVICE_BILL_CANCELLATION);
        btas.add(BillTypeAtomic.INWARD_SERVICE_BILL_REFUND);
        return btas;
    }

    public List<RequestType> getRequestTypes() {
        List<RequestType> rt = new ArrayList<>();
        rt.add(RequestType.BILL_CANCELLATION);
        rt.add(RequestType.ITEM_REFUND);
        rt.add(RequestType.FULL_REFUND);
        rt.add(RequestType.PARTIAL_REFUND);
        rt.add(RequestType.SERVICE_REFUND);
        rt.add(RequestType.DRAWER_ADJUSTMENT);
        rt.add(RequestType.NON_CASH_SETTLEMENT_APPROVAL);
        rt.add(RequestType.PETTYCASH_APROVEL);
        rt.add(RequestType.PETTYCASH_CANCELLATION);
        rt.add(RequestType.PHARMACY_RETAIL_SALE_RETURN_APPROVAL);
        rt.add(RequestType.PHARMACY_STOCK_QTY_ADJUSTMENT_APPROVAL);
        rt.add(RequestType.PHARMACY_PRICE_ADJUSTMENT_APPROVAL);
        rt.add(RequestType.PHARMACY_EXPIRY_DATE_ADJUSTMENT_APPROVAL);
        return rt;
    }

    public List<RequestStatus> getRequestStatus() {
        List<RequestStatus> rs = new ArrayList<>();
        rs.add(RequestStatus.PENDING);
        rs.add(RequestStatus.UNDER_REVIEW);
        rs.add(RequestStatus.APPROVED);
        rs.add(RequestStatus.REJECTED);
        rs.add(RequestStatus.COMPLETED);
        rs.add(RequestStatus.CANCELLED);
        rs.add(RequestStatus.EXPIRED);
        return rs;
    }

    public List<AppointmentType> getAppointmentTypes() {
        List<AppointmentType> apt = new ArrayList<>();
        apt.add(AppointmentType.IP_APPOINTMENT);
        return apt;
    }

    public List<AppointmentStatus> getAppointmentStatus() {
        List<AppointmentStatus> aps = new ArrayList<>();
        aps.add(AppointmentStatus.PENDING);
        aps.add(AppointmentStatus.COMPLETE);
        aps.add(AppointmentStatus.CANCEL);
        return aps;
    }

    // TODO(body: retention_unresolved_type_name)
    public List<BillTypeAtomic> getBillTypesAtomic(String query) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillTypesAtomic — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<String> completeBillTypeAtomics(String query) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeBillTypeAtomics — see lower::lir's module docs");
    }

    public List<String> completeReportTemplateColumns(String query) {
        return Arrays.stream(ReportTemplateColumn.values())
                .map(ReportTemplateColumn::getLabel) // Using getLabel() to get the user-friendly string
                .filter(label -> label.toLowerCase().contains(query.toLowerCase())) // Filtering based on query
                .collect(Collectors.toList()); // Collecting results into a List
    }

    public List<String> completeReportTemplateFilters(String query) {
        return Arrays.stream(ReportTemplateFilter.values())
                .map(ReportTemplateFilter::getLabel) // Using getLabel() to get the user-friendly string
                .filter(label -> label.toLowerCase().contains(query.toLowerCase())) // Filtering based on query
                .collect(Collectors.toList()); // Collecting results into a List
    }

    public StaffWelfarePeriod[] getStaffWelfarePeriods() {
        return StaffWelfarePeriod.values();
    }

    public BillClassType[] getBillClassTypes() {
        return BillClassType.values();
    }

    public CalculationType[] getCalculationTypes() {
        return CalculationType.values();
    }

    public PaysheetComponentType[] getDiductionComponentTypes() {
        return PaysheetComponentType.subtraction.children();
    }

    // TODO(body: retention_unresolved_type_name)
    public PaysheetComponentType[] getPaysheetComponentTypes() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaysheetComponentTypes — see lower::lir's module docs");
    }

    public List<PaysheetComponentType> getPaysheetComponentTypesUserDefinded() {
        return PaysheetComponentType.addition.getUserDefinedComponents();
    }

    public List<PaysheetComponentType> getPaysheetComponentTypesSystemDefinded() {
        return PaysheetComponentType.addition.getSystemDefinedComponents();
    }

    public Title[] getTitle() {
        return Title.values();
    }

    // TODO(body: retention_unresolved_type_name)
    public Title[] getTitleDoctor() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getTitleDoctor — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public Sex[] getGender() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getGender — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodForAdmission() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodForAdmission — see lower::lir's module docs");
    }

    public InwardChargeType[] getInwardChargeTypes() {
        // ComputedVAT is a calculated row of the inward bill, never a charge type for a service (#17491).
        return professionalFeeClassificationService.visible(Arrays.stream(InwardChargeType.values())
                .filter(t -> t != InwardChargeType.ComputedVAT)
                .toArray(InwardChargeType[]::new));
    }

    public InwardChargeType[] getProfessionalFeeCategories() {
        return new InwardChargeType[]{
            InwardChargeType.ProfessionalCharge,
            InwardChargeType.DoctorAndNurses,
            InwardChargeType.TechnicianAndParamedicalCharge};
    }

    public InwardChargeType[] getInwardChargeTypesForSetting() {
        InwardChargeType[] settable = Arrays.stream(InwardChargeType.values())
                .filter(InwardChargeType::isAllowToSetItems)
                .toArray(InwardChargeType[]::new);
        return professionalFeeClassificationService.visible(settable);
    }

    public PatientEncounterComponentType[] getPatientEncounterComponentTypes() {
        return PatientEncounterComponentType.values();
    }

    // TODO(body: retention_unresolved_type_name)
    public BillType[] getCashFlowBillTypes() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCashFlowBillTypes — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public BillType[] getCashFlowBillTypesCashier() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCashFlowBillTypesCashier — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public BillType[] getCashFlowBillTypesChannel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCashFlowBillTypesChannel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public BillType[] getStoreBillTypes() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getStoreBillTypes — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public BillType[] getPharmacyBillTypes() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharmacyBillTypes — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public BillType[] getPharmacyBillTypes2() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharmacyBillTypes2 — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public BillType[] getPharmacyBillTypesForMovementReports() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharmacyBillTypesForMovementReports — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public BillType[] getPharmacyBillTypes3() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharmacyBillTypes3 — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public BillType[] getPharmacyBillTypes4() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharmacyBillTypes4 — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public BillType[] getPharmacySaleBillTypes() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharmacySaleBillTypes — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethods() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethods — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForChannelAbsentReport() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForChannelAbsentReport — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForIncome() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForIncome — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsExceptMultiple() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsExceptMultiple — see lower::lir's module docs");
    }

    public InwardChargeType getInaChargeType(String name) {
        for (InwardChargeType chargeType : InwardChargeType.values()) {
            if (chargeType.getLabel().equalsIgnoreCase(name)) {
                return chargeType;
            }
        }
        return null; // or throw an exception if an unknown name is not acceptable
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsNonCreditExceptMultiple() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsNonCreditExceptMultiple — see lower::lir's module docs");
    }

    public List<PaymentMethod> getPaymentMethodsNonCreditExceptMultiple(List<PaymentMethod> pm) {
        List<PaymentMethod> paymentMethod = new ArrayList<>();
        if (pm == null) {
            paymentMethod.add(PaymentMethod.Cash);
            paymentMethod.add(PaymentMethod.Card);
            paymentMethod.add(PaymentMethod.Cheque);
            paymentMethod.add(PaymentMethod.Slip);
            paymentMethod.add(PaymentMethod.ewallet);
            paymentMethod.add(PaymentMethod.Staff);
            paymentMethod.add(PaymentMethod.PatientDeposit);
        } else {
            paymentMethod.addAll(pm);
            paymentMethod.remove(PaymentMethod.MultiplePaymentMethods);
        }
        return paymentMethod;
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsforAgencyManagement() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsforAgencyManagement — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getCollectingCentrePaymentMethods() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCollectingCentrePaymentMethods — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsWithoutCredit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsWithoutCredit — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForSupplierPayments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForSupplierPayments — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForIwardDeposit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForIwardDeposit — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForCopay() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForCopay — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForIou() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForIou — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForIouSettle() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForIouSettle — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForIpReports() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForIpReports — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    @Deprecated
    public PaymentMethod[] PaymentMethodsForPharmacyRetailSale() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for PaymentMethodsForPharmacyRetailSale — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForPo() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForPo — see lower::lir's module docs");
    }

    public List<PaymentMethod> getPaymentMethodsForPurchases() {
        return PaymentMethod.getMethodsByContext(PaymentContext.PURCHASES);
    }

    // TODO(body: retention_unresolved_type_name)
    public CreditDuration[] getCreditDuration() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCreditDuration — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForChannel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForChannel — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForMakingProfessionalPayments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForMakingProfessionalPayments — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForChannelSettle() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForChannelSettle — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public PaymentMethod[] getPaymentMethodsForChannelAgentSettle() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForChannelAgentSettle — see lower::lir's module docs");
    }

    public List<ItemBarcodeGenerationStrategy> getItemBarcodeGenerationStrategies() {
        return Arrays.asList(ItemBarcodeGenerationStrategy.values());
    }

    public PaymentMethod[] getAllPaymentMethods() {
        return PaymentMethod.values();
    }

    public List<BankAccountType> getBankAccountTypes() {
        return BankAccountType.getAllValues();
    }

    public List<PaymentMethod> getActivePaymentMethods() {
        return PaymentMethod.getActivePaymentMethods();
    }

    // TODO(body: retention_unresolved_type_name)
    public BillType[] getChannelType() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getChannelType — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public boolean checkPaymentMethod(PaymentMethod paymentMethod, String paymentMethodStr) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkPaymentMethod — see lower::lir's module docs");
    }

    public AdmissionTypeEnum[] getAdmissionTypeEnum() {
        return AdmissionTypeEnum.values();
    }

    public MessageType[] getSmsType() {
        return MessageType.values();
    }

    // TODO(body: retention_unresolved_type_name)
    public List<PaymentMethod> getPaymentMethodsForPatientDeposit() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForPatientDeposit — see lower::lir's module docs");
    }

    public void setPaymentMethodsForPatientDeposit(List<PaymentMethod> paymentMethodsForPatientDeposit) {
        this.paymentMethodsForPatientDeposit = paymentMethodsForPatientDeposit;
    }

    // TODO(body: retention_unresolved_type_name)
    public List<PaymentMethod> getPaymentMethodsForStaffCreditSettle() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForStaffCreditSettle — see lower::lir's module docs");
    }

    public void setPaymentMethodsForStaffCreditSettle(List<PaymentMethod> paymentMethodsForStaffCreditSettle) {
        this.paymentMethodsForStaffCreditSettle = paymentMethodsForStaffCreditSettle;
    }

    // TODO(body: retention_unresolved_type_name)
    public List<PaymentMethod> getPaymentMethodsForPatientDepositRefund() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForPatientDepositRefund — see lower::lir's module docs");
    }

    public void setPaymentMethodsForPatientDepositRefund(List<PaymentMethod> paymentMethodsForPatientDepositRefund) {
        this.paymentMethodsForPatientDepositRefund = paymentMethodsForPatientDepositRefund;
    }

    // TODO(body: retention_unresolved_type_name)
    public List<PaymentMethod> getPaymentMethodsForOpdBillCanceling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForOpdBillCanceling — see lower::lir's module docs");
    }

    public void setPaymentMethodsForOpdBillCanceling(List<PaymentMethod> paymentMethodsForOpdBillCanceling) {
        this.paymentMethodsForOpdBillCanceling = paymentMethodsForOpdBillCanceling;
    }

    // TODO(body: retention_unresolved_type_name)
    public List<PaymentMethod> getPaymentMethodsForPatientDepositCancel() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForPatientDepositCancel — see lower::lir's module docs");
    }

    public void setPaymentMethodsForPatientDepositCancel(List<PaymentMethod> paymentMethodsForPatientDepositCancel) {
        this.paymentMethodsForPatientDepositCancel = paymentMethodsForPatientDepositCancel;
    }

    public List<PaymentMethod> getPaymentMethodsForMultiplePaymentMethod() {
        List<PaymentMethod> p = new ArrayList<>();
        p.add(PaymentMethod.Cash);
        p.add(PaymentMethod.Card);
        p.add(PaymentMethod.Cheque);
        p.add(PaymentMethod.Slip);
        p.add(PaymentMethod.OnlineSettlement);
        p.add(PaymentMethod.Staff_Welfare);
        p.add(PaymentMethod.ewallet);
        p.add(PaymentMethod.PatientDeposit);
        paymentMethodsForMultiplePaymentMethod = p;
        return paymentMethodsForMultiplePaymentMethod;
    }

    public void setPaymentMethodsForMultiplePaymentMethod(List<PaymentMethod> paymentMethodsForMultiplePaymentMethod) {
        this.paymentMethodsForMultiplePaymentMethod = paymentMethodsForMultiplePaymentMethod;
    }

    public List<PatientInvestigationStatus> getAvailableStatusforCancel() {
        availableStatusforCancel = new ArrayList<>();
        availableStatusforCancel.add(PatientInvestigationStatus.ORDERED);
        availableStatusforCancel.add(PatientInvestigationStatus.SAMPLE_GENERATED);
        availableStatusforCancel.add(PatientInvestigationStatus.SAMPLE_COLLECTED);
        availableStatusforCancel.add(PatientInvestigationStatus.SAMPLE_REJECTED);
        return availableStatusforCancel;
    }

    public void setAvailableStatusforCancel(List<PatientInvestigationStatus> availableStatusforCancel) {
        this.availableStatusforCancel = availableStatusforCancel;
    }

    // TODO(body: retention_calls_stubbed_member:fillPaymentMethodsForGrn)
    public List<PaymentMethod> getPaymentMethodsForGrn() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForGrn — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public InvestigationItemType getInvestigationItemType(String name) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getInvestigationItemType — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public InvestigationItemValueType getInvestigationItemValueType(String name) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getInvestigationItemValueType — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public CssVerticalAlign getCssVerticalAlign(String name) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCssVerticalAlign — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public CssTextDecoration getCssTextDecoration(String name) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCssTextDecoration — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public CssFontStyle getCssFontStyle(String name) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCssFontStyle — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public CssTextAlign getCssTextAlign(String name) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCssTextAlign — see lower::lir's module docs");
    }

    public synchronized List<BillTypeAtomic> getAllUtilizedBillTypeAtomics() {
        if (allUtilizedBillTypeAtomics == null) {
            try {
                allUtilizedBillTypeAtomics = billService.fetchAllUtilizedBillTypeAtomics();
            } catch (Exception e) {
                java.util.logging.Logger.getLogger(getClass().getName()).log(java.util.logging.Level.SEVERE, "Error fetching BillTypeAtomics", e);
                allUtilizedBillTypeAtomics = new ArrayList<>();
            }
        }
        return allUtilizedBillTypeAtomics;
    }

    public void setAllUtilizedBillTypeAtomics(List<BillTypeAtomic> allUtilizedBillTypeAtomics) {
        this.allUtilizedBillTypeAtomics = allUtilizedBillTypeAtomics;
        this.billTypeAtomicsForPharmacyBillSearch = null;
    }

    public synchronized List<BillTypeAtomic> getAllUtilizedBillTypeAtomicsForPharmacy() {
        if (allUtilizedBillTypeAtomicsForPharmacy == null) {
            allUtilizedBillTypeAtomicsForPharmacy = filterBillTypeAtomics(getAllUtilizedBillTypeAtomics(), ServiceType.PHARMACY);
        }
        return allUtilizedBillTypeAtomicsForPharmacy;
    }

    // TODO(body: retention_unresolved_type_name)
    public BillType[] getPharmacyBillTypesForBillSearch() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharmacyBillTypesForBillSearch — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public synchronized List<BillTypeAtomic> getBillTypeAtomicsForPharmacyBillSearch() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getBillTypeAtomicsForPharmacyBillSearch — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<BillTypeAtomic> filterBillTypeAtomics(List<BillTypeAtomic> btas, ServiceType serviceType) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for filterBillTypeAtomics — see lower::lir's module docs");
    }

    public void setAllUtilizedBillTypeAtomicsForPharmacy(List<BillTypeAtomic> allUtilizedBillTypeAtomicsForPharmacy) {
        this.allUtilizedBillTypeAtomicsForPharmacy = allUtilizedBillTypeAtomicsForPharmacy;
    }

    public TestHistoryType[] getLabTestHistoryList() {
        return TestHistoryType.values();
    }

    public TestHistoryType getLabTestHistory(String name) {
        for (TestHistoryType type : TestHistoryType.values()) {
            if (type.toString().equalsIgnoreCase(name)) {
                return type;
            }
        }
        return null;
    }

    // TODO(body: retention_calls_stubbed_member:fillPaymentMethodsForDirectPurchase)
    public List<PaymentMethod> getPaymentMethodsForDirectPurchase() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsForDirectPurchase — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fillPaymentMethodsUnderMultipleForPharmacyBilling)
    public List<PaymentMethod> getPaymentMethodsUnderMultipleForPharmacyBilling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethodsUnderMultipleForPharmacyBilling — see lower::lir's module docs");
    }

    public void setPaymentMethodsUnderMultipleForPharmacyBilling(List<PaymentMethod> paymentMethodsUnderMultipleForPharmacyBilling) {
        this.paymentMethodsUnderMultipleForPharmacyBilling = paymentMethodsUnderMultipleForPharmacyBilling;
    }
}
