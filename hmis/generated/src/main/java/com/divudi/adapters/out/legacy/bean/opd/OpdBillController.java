package com.divudi.adapters.out.legacy.bean.opd;

import org.springframework.web.context.annotation.SessionScope;
import com.divudi.bean.common.ApplicationController; import com.divudi.bean.common.AuditEventController; import com.divudi.bean.common.BillBeanController; import com.divudi.bean.common.BillController; import com.divudi.bean.common.BillSearch; import com.divudi.bean.common.ConfigOptionApplicationController; import com.divudi.bean.common.ConfigOptionController; import com.divudi.adapters.out.legacy.bean.common.ControllerWithMultiplePayments; import com.divudi.adapters.out.legacy.bean.common.ControllerWithPatient; import com.divudi.bean.common.DepartmentController; import com.divudi.bean.common.EnumController; import com.divudi.bean.common.FeeValueController; import com.divudi.adapters.out.legacy.bean.common.ItemApplicationController; import com.divudi.bean.common.ItemController; import com.divudi.bean.common.ItemFeeManager; import com.divudi.bean.common.ItemMappingController; import com.divudi.adapters.out.legacy.bean.common.OpdTokenController; import com.divudi.bean.common.PatientController; import com.divudi.bean.common.PatientDepositController; import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController; import com.divudi.bean.common.SearchController; import com.divudi.adapters.out.legacy.bean.common.ServiceSessionFunctions; import com.divudi.bean.common.SessionController; import com.divudi.adapters.out.legacy.bean.common.ViewScopeDataTransferController; import com.divudi.bean.common.WebUserController;
import com.divudi.core.entity.Bill; import com.divudi.core.entity.BillComponent; import com.divudi.core.entity.BillEntry; import com.divudi.core.entity.BillFee; import com.divudi.core.entity.BillItem; import com.divudi.core.entity.BillSession; import com.divudi.core.entity.BilledBill; import com.divudi.core.entity.Category; import com.divudi.core.entity.Department; import com.divudi.core.entity.Doctor; import com.divudi.core.entity.Family; import com.divudi.core.entity.Institution; import com.divudi.core.entity.Item; import com.divudi.core.entity.Patient; import com.divudi.core.entity.PatientDeposit; import com.divudi.core.entity.PatientEncounter; import com.divudi.core.entity.Payment; import com.divudi.core.entity.PaymentScheme; import com.divudi.core.entity.Person; import com.divudi.core.entity.Staff; import com.divudi.core.entity.Token; import com.divudi.core.entity.UserPreference;

import com.divudi.adapters.out.legacy.bean.cashTransaction.CashBookEntryController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.adapters.out.legacy.bean.cashTransaction.FinancialTransactionController;
import com.divudi.adapters.out.legacy.bean.collectingCentre.CollectingCentreBillController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.adapters.out.legacy.bean.hr.WorkingTimeController;
import com.divudi.adapters.out.legacy.bean.lab.PatientInvestigationController;
import com.divudi.adapters.out.legacy.bean.membership.MembershipSchemeController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.adapters.out.legacy.core.data.BillFeeBundleEntry;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.BooleanMessage;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.ItemLight;
import com.divudi.domain.core.data.MessageType;
import com.divudi.domain.core.data.OpdBillingStrategy;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.Sex;
import com.divudi.core.data.Title;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.adapters.out.legacy.core.data.dataStructure.BillListWithTotals;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.domain.core.data.dto.CreditCompanyDetailsDto;
import com.divudi.domain.core.data.lab.Priority;
import com.divudi.core.entity.hr.WorkingTime;
import com.divudi.core.entity.membership.MembershipScheme;
import com.divudi.adapters.out.legacy.core.facade.BillComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeePaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.BillSessionFacade;
import com.divudi.adapters.out.legacy.core.facade.FamilyFacade;
import com.divudi.adapters.out.legacy.core.facade.InstitutionFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PaymentFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.SmsFacade;
import com.divudi.adapters.out.legacy.core.facade.TokenFacade;
import com.divudi.core.light.common.BillLight;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillEjb;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.CashTransactionBean;
import com.divudi.adapters.out.legacy.ejb.SmsManagerEjb;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.DepartmentResolver;
import com.divudi.adapters.out.legacy.service.DiscountSchemeValidationService;
import com.divudi.adapters.out.legacy.service.PatientDepositService;
import com.divudi.adapters.out.legacy.service.PaymentService;
import com.divudi.adapters.out.legacy.service.StaffService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class OpdBillController implements Serializable, ControllerWithPatient, ControllerWithMultiplePayments {

    public OpdBillController() {
    }

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberGenerator;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private InstitutionFacade institutionFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private BillEjb billEjb;

    @Autowired
    @Lazy
    private PaymentFacade paymentFacade;

    @Autowired
    @Lazy
    private BillFeePaymentFacade billFeePaymentFacade;

    @Autowired
    @Lazy
    private CashTransactionBean cashTransactionBean;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private BillComponentFacade billComponentFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Autowired
    @Lazy
    private SmsFacade SmsFacade;

    @Autowired
    @Lazy
    private SmsManagerEjb smsManagerEjb;

    @Autowired
    @Lazy
    private TokenFacade tokenFacade;

    @Autowired
    @Lazy
    BillService billService;

    @Autowired
    @Lazy
    PaymentService paymentService;

    @Autowired
    @Lazy
    DiscountSchemeValidationService discountSchemeValidationService;

    @Autowired
    @Lazy
    DepartmentResolver departmentResolver;

    @Autowired
    @Lazy
    PatientDepositService patientDepositService;

    @Inject
    MembershipSchemeController membershipSchemeController;

    @Inject
    WebUserController webUserController;

    @Inject
    private BillController billController;

    @Inject
    private SessionController sessionController;

    @Inject
    private ItemController itemController;

    @Inject
    private ItemFeeManager itemFeeManager;

    @Inject
    private ItemApplicationController itemApplicationController;

    @Inject
    private ItemMappingController itemMappingController;

    @Inject
    private PaymentSchemeController paymentSchemeController;

    @Inject
    private ApplicationController applicationController;

    @Inject
    private EnumController enumController;

    @Inject
    private CollectingCentreBillController collectingCentreBillController;

    @Inject
    private PriceMatrixController priceMatrixController;

    @Inject
    private PatientController patientController;

    @Inject
    private BillBeanController billBean;

    @Inject
    private SearchController searchController;

    @Inject
    private AuditEventController auditEventController;

    @Inject
    private WorkingTimeController workingTimeController;

    @Inject
    private FinancialTransactionController financialTransactionController;

    @Inject
    private DepartmentController departmentController;

    @Inject
    ViewScopeDataTransferController viewScopeDataTransferController;

    @Inject
    OpdTokenController opdTokenController;

    @Inject
    ConfigOptionController configOptionController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    CashBookEntryController cashBookEntryController;

    @Inject
    FeeValueController feeValueController;

    @Inject
    PatientDepositController patientDepositController;

    @Inject
    DrawerController drawerController;

    @Inject
    PatientInvestigationController patientInvestigationController;

    @Inject
    PageMetadataRegistry pageMetadataRegistry;

    private ItemLight itemLight;

    private Long selectedItemLightId;

    private PaymentScheme paymentScheme;

    private PaymentMethod paymentMethod;

    private Patient patient;

    private Doctor referredBy;

    private String referredByName;

    private Institution referredByInstitution;

    private String referralId;

    private Institution creditCompany;

    private Institution collectingCentre;

    private Staff staff;

    private Staff toStaff;

    private double total;

    private double discount;

    private double vat;

    private double netTotal;

    private double netPlusVat;

    private double cashPaid;

    private double cashBalance;

    // TODO(initializer: constant_dependency_not_kept)
    private double cashRemain;

    private double remainMultiplePaymentBalance;

    private BillType billType;

    private Double grosTotal;

    private boolean foreigner = false;

    private Date sessionDate;

    private String strTenderedValue;

    private PaymentMethodData paymentMethodData;

    private Integer index;

    private boolean fromOpdEncounter = false;

    private String opdEncounterComments = "";

    private int patientSearchTab = 0;

    private String comment;

    private String indication;

    private double opdPaymentCredit;

    private Date fromDate;

    private Date toDate;

    private Department department;

    private Institution institution;

    private Category category;

    private SearchKeyword searchKeyword;

    private Institution fromInstitution;

    private Institution toInstitution;

    private Department fromDepartment;

    private Department toDepartment;

    private Bill bill;

    private Bill batchBill;

    private Bill billPrint;

    private boolean billSettlingStarted;

    private List<Bill> bills;

    private List<Bill> selectedBills;

    private BilledBill opdBill;

    private BillItem currentBillItem;

    private List<BillComponent> lstBillComponents;

    private List<BillComponent> lstBillComponentsPrint;

    private List<BillFee> lstBillFees;

    private List<BillFee> lstBillFeesPrint;

    private List<BillFeeBundleEntry> billFeeBundleEntrys;

    private List<Payment> payments;

    private List<BillItem> lstBillItems;

    private List<BillItem> lstBillItemsPrint;

    private List<BillEntry> lstBillEntries;

    private List<Bill> billsPrint;

    private List<BillEntry> lstBillEntriesPrint;

    private List<BillLight> billLights;

    private BillLight billLight;

    private Long billId;

    private int opdSummaryIndex;

    private int opdAnalyticsIndex;

    private List<ItemLight> opdItems;

    private List<ItemLight> departmentOpdItems;

    private boolean patientDetailsEditable;

    private List<Staff> currentlyWorkingStaff;

    private Staff selectedCurrentlyWorkingStaff;

    List<BillSession> billSessions;

    private List<Department> opdItemDepartments;

    private Department selectedOpdItemDepartment;

    private boolean duplicatePrint;

    private Token token;

    private Double totalHospitalFee;

    private Double totalSaffFee;

    private boolean canChangeSpecialityAndDoctorInAddedBillItem;

    private String localNumber;

    private String refNo;

    private double remainAmount;

    private Double currentBillItemQty;

    private PatientEncounter patientEncounter;

    private Priority currentBillItemPriority;

    private List<CreditCompanyDetailsDto> previousCreditCompany;

    @Autowired
    @Lazy
    StaffService staffBean;

    @Inject
    private BillSearch billSearch;

    int recurseCount = 0;

    @Autowired
    @Lazy
    BillSessionFacade billSessionFacade;

    @Inject
    ServiceSessionFunctions serviceSessionBean;

    long startIdForVat;

    BillType billTypeForVat;

    String txtBillNoForVat;

    private Patient chiefHouseHolder;

    private MembershipScheme currentPatientMembershipScheme;

    private Family currentPatientFamily;

    @Autowired
    @Lazy
    FamilyFacade familyFacade;

    private double reminingCashPaid = 0.0;

    BillItem lastBillItem;

    @PostConstruct
    public void init() {
        registerPageMetadata();
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata();
        metadata.setPagePath("opd/opd_bill_ac");
        metadata.setPageName("OPD Billing (OPD Sale)");
        metadata.setDescription("Main OPD billing interface for patient fee generation and bill settlement");
        metadata.setControllerClass("OpdBillController");
        metadata.addConfigOption(new ConfigOptionInfo("Enable Navigation Button To Channel Booking By Date From OPD Billing", "Shows navigation button to channel booking by dates in OPD billing page header", "opd_bill_ac.xhtml line 38: Channel booking navigation button", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Save the Patient with Patient Status", "Enables patient status field for patient registration and display", "opd_bill_ac.xhtml lines 335, 345, 424, 425, 427: Patient status input and display", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Show Mark Foreigner and Mark Local Buttons in Billing", "Controls visibility of the Mark Foreigner / Mark Local buttons during OPD billing, channel booking, clinic sessions, and inward service billing", "opd_bill_ac.xhtml line 1412 (gpLocalForeign panelGroup) and equivalent panels in opd_bill.xhtml, opd_order.xhtml, opd_pre_bill.xhtml, channel booking pages, clinic sessions, inward service bill pages", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Allow Local Number For Opd Billing", "Shows local number panel for entering local reference numbers", "opd_bill_ac.xhtml line 461: Local number panel", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill Item and Fee Active Index", "Sets which tab (items or fees) is active by default in the bill entry section (0=Items, 1=Fees)", "opd_bill_ac.xhtml line 694: TabView active index", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill - Show the Doctor Details", "Shows the working staff/doctor details panel in OPD billing", "opd_bill_ac.xhtml line 1395: Doctor details panel", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("List OPD Items by Department", "Lists OPD items filtered by department in autocomplete", "OpdBillController.java lines 462, 476: Item listing logic in autocomplete methods", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill Fees are the same for all departments, institutions and sites for " + sessionController.getDepartment().getName(), "Uses standard bill fees regardless of department, institution, or site when adding items to OPD bill", "OpdBillController.java lines 2937, 3429: Fee generation in addToBill() method", OptionScope.DEPARTMENT));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill Fees are based on the site for " + sessionController.getDepartment().getName(), "Uses site-specific bill fees when adding items to OPD bill", "OpdBillController.java lines 2938, 3430: Fee generation in addToBill() method", OptionScope.DEPARTMENT));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill Fees are based on the department for " + sessionController.getDepartment().getName(), "Uses department-specific bill fees when adding items to OPD bill", "OpdBillController.java lines 2939, 3431: Fee generation in addToBill() method", OptionScope.DEPARTMENT));
        metadata.addConfigOption(new ConfigOptionInfo("Clear Item After Adding To Opd Bill", "Clears the item selection after successfully adding to bill (allows quick re-entry of same item if disabled)", "OpdBillController.java line 2979: Item clearing logic in addToBill() method", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Number of Maximum Results for Item Search in Autocompletes", "Maximum number of items returned in autocomplete search results", "OpdBillController.java line 3425: Autocomplete query limit", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Disable increasing the fee value in OPD Billing", "Prevents users from increasing fee values above the standard rate", "OpdBillController.java line 917: Fee value validation", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Disable decreasing the fee value in OPD Billing", "Prevents users from decreasing fee values below the standard rate", "OpdBillController.java line 924: Fee value validation", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - CreditCard Comment is Mandatory", "Requires comment/reference for credit card payments in OPD billing", "OpdBillController.java line 1811: Payment method validation in settleOpdBill()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - Cheque Comment is Mandatory", "Requires comment/reference for cheque payments in OPD billing", "OpdBillController.java line 1816: Payment method validation in settleOpdBill()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - E-Wallet Comment is Mandatory", "Requires comment/reference for e-wallet payments in OPD billing", "OpdBillController.java line 1821: Payment method validation in settleOpdBill()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - Slip Comment is Mandatory", "Requires comment/reference for slip payments in OPD billing", "OpdBillController.java line 1826: Payment method validation in settleOpdBill()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - Credit Comment is Mandatory", "Requires comment/reference for credit payments in OPD billing", "OpdBillController.java line 1831: Payment method validation in settleOpdBill()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("All Departments Use Same Payment Methods for OPD Billing", "When enabled, all departments use the same global payment method settings. When disabled, each department can have separate payment method configurations", "ConfigOptionController.java lines 86-87: Global payment method configuration switch in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Cash is available for OPD Billing", "Enables/disables Cash payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Credit Card is available for OPD Billing", "Enables/disables Credit Card payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Multiple Payment Methods is available for OPD Billing", "Enables/disables Multiple Payment Methods option in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Staff Credit is available for OPD Billing", "Enables/disables Staff Credit payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Credit is available for OPD Billing", "Enables/disables Credit payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Staff Welfare is available for OPD Billing", "Enables/disables Staff Welfare payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Voucher is available for OPD Billing", "Enables/disables Voucher payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("IOU is available for OPD Billing", "Enables/disables IOU payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Agent Payment is available for OPD Billing", "Enables/disables Agent Payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Cheque is available for OPD Billing", "Enables/disables Cheque payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Slip Payment is available for OPD Billing", "Enables/disables Slip Payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("e-Wallet Payment is available for OPD Billing", "Enables/disables e-Wallet Payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Patient Deposit is available for OPD Billing", "Enables/disables Patient Deposit payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Patient Points is available for OPD Billing", "Enables/disables Patient Points payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Online Settlement is available for OPD Billing", "Enables/disables Online Settlement payment method in OPD billing payment method dropdown", "ConfigOptionController.java line 96: Payment method inclusion check in getPaymentMethodsForOpdBilling()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Send SMS after OPD Billing", "Automatically sends SMS notification to patient after bill settlement", "OpdBillController.java line 1864: SMS sending logic in settleOpdBill()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("SMS Tempalte for the Sms after OPD Billing", "Template text for SMS sent to patients after OPD bill settlement (supports variables)", "OpdBillController.java line 1865: SMS template retrieval", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("One OPD Bill For All Departments and Categories", "Creates a single bill combining all departments and categories (default behavior)", "OpdBillController.java line 1887: Bill organization strategy in executeSettleBillActions()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("One OPD Bill For Each Department", "Creates separate bills for each department", "OpdBillController.java line 1888: Bill organization strategy in executeSettleBillActions()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("One OPD Bill For Each Category", "Creates separate bills for each category", "OpdBillController.java line 1889: Bill organization strategy in executeSettleBillActions()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("One OPD Bill For Each Department and Category Combination", "Creates separate bills for each unique department and category combination", "OpdBillController.java line 1890: Bill organization strategy in executeSettleBillActions()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Need to Generate Barcodes for Sample Tubes at OPD Billing Automatically", "Automatically generates sample tube barcodes for laboratory investigations at billing time", "OpdBillController.java line 1986: Barcode generation in executeSettleBillActions()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Numbers are based on Year.", "Includes year in bill number generation format", "OpdBillController.java line 2079: Bill numbering strategy control", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill Number Generation Strategy - Separate Bill Number for fromDepartment, toDepartment and BillTypes", "Generates separate bill number sequences based on from department, to department, and bill type combinations", "OpdBillController.java lines 2083, 2240: departmentBillNumberGeneratorYearlyByFromDepartmentAndToDepartment() method selection", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Bill Number Generation Strategy - Single Number for OPD and Inpatient Investigations and Services", "Uses a single unified bill number sequence for both OPD and inpatient investigations and services", "OpdBillController.java lines 2086, 2243: Bill type list selection for unified numbering", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for OPD_BILL_WITH_PAYMENT", "Custom suffix appended to OPD bill with payment numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly methods)", "OpdBillController.java lines 2247, 2250, 2252: Bill number generation for individual OPD bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Bill Number Suffix for OPD_BATCH_BILL_WITH_PAYMENT", "Custom suffix appended to OPD batch bill with payment numbers (used by BillNumberGenerator.departmentBillNumberGeneratorYearly methods)", "OpdBillController.java lines 2090, 2096, 2102: Bill number generation for batch bills", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Need Patient Title And Gender To Save Patient", "Requires patient title and gender before saving patient record", "OpdBillController.java line 2561: Patient validation in settlement", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Need Patient Age to Save Patient", "Requires patient age before saving patient record", "OpdBillController.java line 2571: Patient validation in settlement", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - Need Patient Title To Save Patient.", "Requires patient title to be selected before settling the OPD bill (default: true)", "OpdBillController.java line 3125: Patient title validation in checkErrors()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - Need Patient Name To Save Patient.", "Requires patient name to be entered before settling the OPD bill (default: true)", "OpdBillController.java line 3132: Patient name validation in checkErrors()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - Need Patient Gender To Save Patient.", "Requires patient gender to be selected before settling the OPD bill (default: true)", "OpdBillController.java line 3139: Patient gender validation in checkErrors()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - Need Patient Age to Save Patient.", "Requires patient date of birth to be entered before settling the OPD bill (default: true)", "OpdBillController.java line 3146: Patient DOB validation in checkErrors()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - Need Patient Phone Number to save Patient.", "Requires patient phone number to be entered before settling the OPD bill (default: true)", "OpdBillController.java line 3153: Patient phone validation in checkErrors()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - Need Patient Mail to save Patient.", "Requires a valid patient email address before settling the OPD bill (default: false)", "OpdBillController.java line 3166: Patient email validation in checkErrors()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - Need Patient NIC to save Patient.", "Requires patient NIC to be entered before settling the OPD bill (default: false)", "OpdBillController.java line 3178: Patient NIC validation in checkErrors()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - Need Patient Address to save Patient.", "Requires patient address to be entered before settling the OPD bill (default: false)", "OpdBillController.java line 3185: Patient address validation in checkErrors()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Billing - Need Patient Area to save Patient.", "Requires patient area to be selected before settling the OPD bill, when area registration is required (default: false)", "OpdBillController.java line 3192: Patient area validation in checkErrors()", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Allow To Change Doctor Speciality And Doctor Added Bill Items in Opd Bill", "Allows modification of doctor specialty and doctor-related bill items after initial entry", "OpdBillController.java line 4685: Bill item editing permissions", OptionScope.DEPARTMENT));
        metadata.addConfigOption(new ConfigOptionInfo("OPD Item Listing Strategy", "Determines how OPD items are listed and filtered in autocompletes and selection lists. Available strategies: ALL_ITEMS, SITE_FEE_ITEMS, ITEMS_OF_LOGGED_DEPARTMENT, ITEMS_OF_LOGGED_INSTITUTION, ITEMS_MAPPED_TO_LOGGED_DEPARTMENT, ITEMS_MAPPED_TO_LOGGED_INSTITUTION", "OpdBillController.java lines 855, 828: Item listing strategy in fillOpdItems() and completeOpdItems() methods via UserPreference.getOpdItemListingStrategy()", OptionScope.DEPARTMENT));
        metadata.addPrivilege(new PrivilegeInfo("OpdBilling", "Primary access privilege for OPD billing functionality", "opd_bill_ac.xhtml lines 15, 19: Page access control"));
        metadata.addPrivilege(new PrivilegeInfo("LabCashier", "Allows laboratory cashiers to access OPD billing for lab-related bills", "opd_bill_ac.xhtml lines 15, 19: Page access control"));
        metadata.addPrivilege(new PrivilegeInfo("OpdAddNewRefferalDoctor", "Allows adding new referral doctors from within OPD billing interface", "opd_bill_ac.xhtml line 1441: Add new doctor button visibility"));
        metadata.addPrivilege(new PrivilegeInfo("OpdAddNewCollectingCentre", "Allows adding new collecting centres from within OPD billing interface", "opd_bill_ac.xhtml line 1523: Add new collecting centre button visibility"));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to page configuration management", "opd_bill_ac.xhtml line 48: Config button visibility"));
        pageMetadataRegistry.registerPage(metadata);
    }

    public String navigateToSearchPatients() {
        patientController.clearSearchDetails();
        patientController.setSearchedPatients(null);
        return "/opd/patient_search?faces-redirect=true";
    }

    public boolean isFeeCollectedByDoctorAllowed() {
        return configOptionApplicationController.isOpdFeeCollectedByDoctorAllowed();
    }

    public boolean canFeeBeCollectedByDoctor(BillFee bf) {
        return ((bf != null) && (bf.getFee() != null)) && (bf.getFee().getFeeType() == FeeType.Staff);
    }

    // TODO(body: retention_shadowed_type_name)
    public void feeCollectedByDoctorChanged(BillFee bf) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for feeCollectedByDoctorChanged — see lower::lir's module docs");
    }

    public boolean isBillsHaveFeesCollectedByDoctor() {
        return hasFeesCollectedByDoctor(bills);
    }

    public boolean hasFeesCollectedByDoctor(Bill bill) {
        if (bill == null) {
            return false;
        }
        List<Bill> one = new ArrayList<>();
        one.add(bill);
        return hasFeesCollectedByDoctor(one);
    }

    // TODO(body: retention_shadowed_type_name)
    private boolean hasFeesCollectedByDoctor(List<Bill> billList) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for hasFeesCollectedByDoctor — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void changeTheSelectedFeeFromFeeBundle(BillFee ibf) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeTheSelectedFeeFromFeeBundle — see lower::lir's module docs");
    }

    public String navigateToOpdAnalyticsIndex() {
        return "/opd/analytics/index?faces-redirect=true";
    }

    public String navigateToOpdOriginalBillPrint() {
        return "/opd/original_bill_reprint?faces-redirect=true";
    }

    public String navigateToOpdBatchBillList() {
        return "/opd/analytics/opd_batch_bill_search?faces-redirect=true";
    }

    public String navigateToOpdBillItemList() {
        return "/opd/analytics/opd_bill_item_list?faces-redirect=true";
    }

    public String navigateToOpdBillList() {
        return "/opd/analytics/opd_bill_list?faces-redirect=true";
    }

    public String navigateToOpdCancellationBillList() {
        return "/opd/analytics/opd_cancellation_bill_list?faces-redirect=true";
    }

    public String navigateToSearchOpdBills() {
        batchBill = null;
        bills = null;
        searchController.setShowLoggedDepartmentOnly(true);
        return "/opd/opd_bill_search?faces-redirect=true";
    }

    @Deprecated
    public String navigateToSearchOpdPackageBills() {
        batchBill = null;
        bills = null;
        return "/opd/opd_package_bill_search?faces-redirect=true";
    }

    // TODO(body: retention_shadowed_type_name)
    public void fillOpdBillItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillOpdBillItems — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void reloadCurrentlyWorkingStaff() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for reloadCurrentlyWorkingStaff — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public List<Item> completeOpdItems(String query) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeOpdItems — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public List<ItemLight> fillOpdItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillOpdItems — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private List<ItemLight> filterItemLightesByDepartment(List<ItemLight> ils, Department dept) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for filterItemLightesByDepartment — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:filterItemLightesByDepartment)
    public void departmentChanged() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for departmentChanged — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void fillOpdItemDepartments(List<ItemLight> itemLightsToAddDepartments) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillOpdItemDepartments — see lower::lir's module docs");
    }

    public void searchDepartmentOpdBillLights() {
        Date startTime = new Date();
        billLights = searchController.listBillsLights(BillType.OpdBill, sessionController.getInstitution(), sessionController.getDepartment(), searchKeyword, getFromDate(), getToDate());
    }

    @Deprecated
    public String navigateToViewOpdBillByBillLight() {
        if (billLight == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return null;
        }
        if (billLight.getId() == null) {
            JsfUtil.addErrorMessage("Nothing selected");
            return null;
        }
        Bill tb = getFacade().find(billLight.getId());
        if (tb == null) {
            JsfUtil.addErrorMessage("No Bill");
            return null;
        }
        if (tb.getBillType() == null) {
            JsfUtil.addErrorMessage("No bill type");
            return null;
        }
        if (tb.getBillType() != BillType.OpdBill) {
            JsfUtil.addErrorMessage("Please Search Again and View Bill");
            bills = new ArrayList<>();
            return "";
        }
        Long batchBillId = null;
        if (tb.getBackwardReferenceBill() != null) {
            batchBillId = tb.getBackwardReferenceBill().getId();
        }
        if (batchBillId == null) {
            JsfUtil.addErrorMessage("No Batch Bill");
            return null;
        }
        batchBill = billFacade.find(batchBillId);
        String jpql;
        Map m = new HashMap();
        jpql = ("select b " + " from Bill b") + " where b.backwardReferenceBill.id=:id";
        m.put("id", batchBillId);
        bills = getFacade().findByJpql(jpql, m);
        return "/opd/opd_batch_bill_print?faces-redirect=true";
    }

    // TODO(body: retention_shadowed_type_name)
    public String navigateToViewOpdBatchBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToViewOpdBatchBill — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public String navigateToViewPackageBatchBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToViewPackageBatchBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToViewOpdBatchBill(Bill bb) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToViewOpdBatchBill — see lower::lir's module docs");
    }

    public BillType getBillType() {
        return billType;
    }

    public void setBillType(BillType billType) {
        this.billType = billType;
    }

    public double getCashRemain() {
        return cashRemain;
    }

    public void setCashRemain(double cashRemain) {
        this.cashRemain = cashRemain;
    }

    public String toAddNewCollectingCentre() {
        return "/admin/institutions/collecting_centre";
    }

    public List<Bill> getSelectedBills() {
        return selectedBills;
    }

    public void setSelectedBills(List<Bill> selectedBills) {
        this.selectedBills = selectedBills;
    }

    public void clear() {
        opdBill = new BilledBill();
        opdPaymentCredit = 0.0;
        comment = null;
        indication = null;
        searchController.createTableByKeywordToPayBills();
    }

    public BillNumberGenerator getBillNumberGenerator() {
        return billNumberGenerator;
    }

    public StaffService getStaffBean() {
        return staffBean;
    }

    // TODO(body: retention_calls_stubbed_member:calTotals)
    public void searchPatientListener() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for searchPatientListener — see lower::lir's module docs");
    }

    public Institution getReferredByInstitution() {
        return referredByInstitution;
    }

    public void setReferredByInstitution(Institution referredByInstitution) {
        this.referredByInstitution = referredByInstitution;
    }

    public boolean findByFilter(String property, String value) {
        String sql = ((("Select b From Bill b where b.retired=false and (b." + property) + ") like '%") + value.toUpperCase()) + " %'";
        Bill b = getBillFacade().findFirstByJpql(sql);
        if (b != null) {
            return true;
        } else {
            return false;
        }
    }

    // TODO(body: body_reaches_dropped_member:calTotals)
    public void feeChangeListener(BillFee bf) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for feeChangeListener — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void qtyChangeListener(BillEntry be) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for qtyChangeListener — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:calTotals)
    public void baseRateChangeListener(BillFee bf) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for baseRateChangeListener — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getCurrentlyWorkingStaff)
    public void changeBillDoctorByFee(BillFee bf) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeBillDoctorByFee — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void changeBillDoctorByReferral() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeBillDoctorByReferral — see lower::lir's module docs");
    }

    public String getStrTenderedValue() {
        return strTenderedValue;
    }

    // TODO(body: retention_shadowed_type_name)
    public void setStrTenderedValue(String strTenderedValue) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setStrTenderedValue — see lower::lir's module docs");
    }

    // TODO(annotation: Override)
    public void toggalePatientEditable() {
        patientDetailsEditable = !patientDetailsEditable;
    }

    public Title[] getTitle() {
        return Title.values();
    }

    public Sex[] getSex() {
        return Sex.values();
    }

    public List<Bill> getCreditBills(Institution institution) {
        String sql;
        HashMap hash = new HashMap();
        sql = (((((((("select c from BilledBill c  where" + " abs(c.netTotal)-abs(c.paidAmount)>:val ") + " and c.billType= :btp") + " and c.createdAt is not null ") + " and c.deptId is not null ") + " and c.cancelled=false") + " and c.retired=false") + " and c.paymentMethod=:pm  ") + " and c.creditCompany=:ins ") + " order by c.id ";
        hash.put("btp", BillType.OpdBill);
        hash.put("pm", PaymentMethod.Credit);
        hash.put("val", 0.1);
        hash.put("ins", institution);
        List<Bill> bill = getFacade().findByJpql(sql, hash);
        if (bill == null) {
            bill = new ArrayList<>();
        }
        return bill;
    }

    // TODO(body: retention_shadowed_type_name)
    public List<Bill> getCreditBillsPharmacy(Institution institution) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCreditBillsPharmacy — see lower::lir's module docs");
    }

    public List<Bill> getCreditBills(Institution institution, Date fd, Date td) {
        String sql;
        HashMap m = new HashMap();
        sql = (((((((("select c from BilledBill c  where" + " abs(c.netTotal)-abs(c.paidAmount)>:val ") + " and c.billType= :btp") + " and c.createdAt between :fd and :td ") + " and c.deptId is not null ") + " and c.cancelled=false") + " and c.retired=false") + " and c.paymentMethod=:pm  ") + " and c.creditCompany=:ins ") + " order by c.id ";
        m.put("btp", BillType.OpdBill);
        m.put("pm", PaymentMethod.Credit);
        m.put("val", 0.1);
        m.put("ins", institution);
        m.put("fd", fd);
        m.put("td", td);
        List<Bill> bill = getFacade().findByJpql(sql, m, TemporalType.TIMESTAMP);
        if (bill == null) {
            bill = new ArrayList<>();
        }
        return bill;
    }

    public List<Bill> getBills(Date fromDate, Date toDate, BillType billType1, BillType billType2, Institution institution) {
        String sql;
        HashMap hm = new HashMap();
        sql = ((((("Select b From Bill b where" + "  b.retired=false") + "  and b.createdAt between :frm and :to") + " and (b.fromInstitution=:ins ") + " or b.toInstitution=:ins) ") + " and (b.billType=:tp1") + " or b.billType=:tp2)";
        hm.put("frm", fromDate);
        hm.put("to", toDate);
        hm.put("ins", institution);
        hm.put("tp1", billType1);
        hm.put("tp2", billType2);
        return getBillFacade().findByJpql(sql, hm, TemporalType.TIMESTAMP);
    }

    // TODO(body: retention_shadowed_type_name)
    public void getOpdBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getOpdBills — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void onLineSettleBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for onLineSettleBills — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void getPharmacySaleBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharmacySaleBills — see lower::lir's module docs");
    }

    public Double getGrosTotal() {
        return grosTotal;
    }

    public void setGrosTotal(Double grosTotal) {
        this.grosTotal = grosTotal;
    }

    // TODO(body: retention_shadowed_type_name)
    public void getPharamacyWholeSaleCreditBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharamacyWholeSaleCreditBills — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void getPharmacyBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharmacyBills — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void getPharmacyBillsBilled() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharmacyBillsBilled — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void getPharmacyWholeBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPharmacyWholeBills — see lower::lir's module docs");
    }

    public BillEjb getBillEjb() {
        return billEjb;
    }

    public void setBillEjb(BillEjb billEjb) {
        this.billEjb = billEjb;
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

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Institution getInstitution() {
        return institution;
    }

    public void setInstitution(Institution institution) {
        this.institution = institution;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public SearchController getSearchController() {
        return searchController;
    }

    public void setSearchController(SearchController searchController) {
        this.searchController = searchController;
    }

    public MembershipSchemeController getMembershipSchemeController() {
        return membershipSchemeController;
    }

    public void setMembershipSchemeController(MembershipSchemeController membershipSchemeController) {
        this.membershipSchemeController = membershipSchemeController;
    }

    public Date getSessionDate() {
        if (sessionDate == null) {
            sessionDate = Calendar.getInstance().getTime();
        }
        return sessionDate;
    }

    public void setSessionDate(Date sessionDate) {
        this.sessionDate = sessionDate;
    }

    public boolean isForeigner() {
        if (configOptionApplicationController.getBooleanValueByKey("Save the Patient with Patient Status")) {
            if (patient != null) {
                foreigner = patient.getPerson().isForeigner();
            }
        }
        return foreigner;
    }

    public void setForeigner(boolean foreigner) {
        this.foreigner = foreigner;
    }

    public List<Bill> getBills() {
        if (bills == null) {
            bills = new ArrayList<>();
        }
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    // TODO(body: retention_calls_stubbed_member:capitalizeFirstLetter)
    public String changeTextCases(String nm, String tc) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for changeTextCases — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public String capitalizeFirstLetter(String str) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for capitalizeFirstLetter — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:savePatient)
    public void savePatient(Patient p) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePatient — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void savePatient() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for savePatient — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void sendSmsOnOpdBillSettling(UserPreference ap, String smsMessage) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendSmsOnOpdBillSettling — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void sendSmsOnOpdBillSettling(String smsMessage) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendSmsOnOpdBillSettling — see lower::lir's module docs");
    }

    public boolean createMultipleBillsFromOrderList() {
        bills = new ArrayList<>();
        OpdBillingStrategy strategy = sessionController.getDepartmentPreference().getOpdBillingStrategy();
        if (strategy == OpdBillingStrategy.ONE_BILL_PER_DEPARTMENT) {
            return processBillsByDepartment();
        } else {
            if (strategy == OpdBillingStrategy.ONE_BILL_PER_DEPARTMENT_AND_CATEGORY) {
                return processBillsByDepartmentAndCategory();
            }
        }
        return false;
    }

    static boolean isPersistedBillItem(BillItem bi) {
        return (bi != null) && (bi.getId() != null);
    }

    // TODO(body: retention_unresolved_type_name)
    private void retirePartialBillOnSettlementFailure(Bill bill, List<BillItem> persistedItems) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retirePartialBillOnSettlementFailure — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void retireAllPartialBillsOnSettlementFailure(Bill failedBill, List<BillItem> failedBillItems) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for retireAllPartialBillsOnSettlementFailure — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private boolean processBillsByDepartment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processBillsByDepartment — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private boolean processBillsByDepartmentAndCategory() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processBillsByDepartmentAndCategory — see lower::lir's module docs");
    }

    public void setPrintigBill() {
        billPrint = bill;
        billsPrint = bills;
        lstBillComponentsPrint = lstBillComponents;
        lstBillEntriesPrint = lstBillEntries;
        lstBillFeesPrint = lstBillFees;
        lstBillItemsPrint = lstBillItems;
    }

    // TODO(body: retention_shadowed_type_name)
    public boolean validatePaymentMethodData() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for validatePaymentMethodData — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public synchronized String settleOpdBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleOpdBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean billEntriesAlreadySettled() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for billEntriesAlreadySettled — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean billEntriesSettledIntoCurrentBatchBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for billEntriesSettledIntoCurrentBatchBill — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private boolean executeSettleBillActions() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeSettleBillActions — see lower::lir's module docs");
    }

    public void markToken(Bill b) {
        Token t = getToken();
        if (t == null) {
            return;
        }
        t.setBill(b);
        t.setCalled(true);
        t.setCalledAt(new Date());
        t.setInProgress(false);
        t.setCompleted(false);
        opdTokenController.saveToken(t);
    }

    // TODO(body: retention_shadowed_type_name)
    public boolean checkBillValues(Bill b) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkBillValues — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void checkBillValues() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkBillValues — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void saveBillItemSessions() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBillItemSessions — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void saveBatchBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBatchBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void cancellAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancellAll — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private Bill saveBill(Department bt, Bill newBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBill — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private Bill saveBill(Department bt, Category cat, Bill newBill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveBill — see lower::lir's module docs");
    }

    private String generateBillNumberInsId(Bill bill) {
        String insId = getBillNumberGenerator().institutionBillNumberGenerator(bill.getInstitution(), bill.getToDepartment(), bill.getBillType(), BillClassType.BilledBill, BillNumberSuffix.NONE);
        return insId;
    }

    // TODO(body: retention_shadowed_type_name)
    private boolean checkPatientAgeSex() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for checkPatientAgeSex — see lower::lir's module docs");
    }

    private double calculateSelectedPaymentTotal(ComponentDetail cd) {
        if (cd == null || cd.getPaymentMethodData() == null || cd.getPaymentMethod() == null) {
            return 0.0;
        }

        switch (cd.getPaymentMethod()) {
            case Cash:
                return cd.getPaymentMethodData().getCash().getTotalValue();
            case Card:
                return cd.getPaymentMethodData().getCreditCard().getTotalValue();
            case Cheque:
                return cd.getPaymentMethodData().getCheque().getTotalValue();
            case ewallet:
                return cd.getPaymentMethodData().getEwallet().getTotalValue();
            case PatientDeposit:
                return cd.getPaymentMethodData().getPatient_deposit().getTotalValue();
            case Slip:
                return cd.getPaymentMethodData().getSlip().getTotalValue();
            case Staff:
                return cd.getPaymentMethodData().getStaffCredit().getTotalValue();
            case Staff_Welfare:
                return cd.getPaymentMethodData().getStaffWelfare().getTotalValue();
            case Credit:
                return cd.getPaymentMethodData().getCredit().getTotalValue();
            case OnlineSettlement:
                return cd.getPaymentMethodData().getOnlineSettlement().getTotalValue();
            case IOU:
                return cd.getPaymentMethodData().getIou().getTotalValue();
            case YouOweMe:
                // YouOweMe maps to the same IOU field in PaymentMethodData
                return cd.getPaymentMethodData().getIou().getTotalValue();
            default:
                // Return 0.0 for unexpected or unsupported payment methods
                return 0.0;
        }
    }

    // TODO(body: retention_shadowed_type_name)
    // TODO(annotation: Override)
    public double calculatRemainForMultiplePaymentTotal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculatRemainForMultiplePaymentTotal — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    // TODO(annotation: Override)
    public void recieveRemainAmountAutomatically() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for recieveRemainAmountAutomatically — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    // TODO(annotation: Override)
    public boolean isLastPaymentEntry(ComponentDetail cd) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isLastPaymentEntry — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private boolean errorCheck() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for errorCheck — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private void syncStaffSelectionFromPaymentDetails() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for syncStaffSelectionFromPaymentDetails — see lower::lir's module docs");
    }

    public PaymentSchemeController getPaymentSchemeController() {
        return paymentSchemeController;
    }

    public void setPaymentSchemeController(PaymentSchemeController paymentSchemeController) {
        this.paymentSchemeController = paymentSchemeController;
    }

    public List<BillSession> getBillSessions() {
        return billSessions;
    }

    // TODO(body: retention_shadowed_type_name)
    public void fillBillSessions() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillBillSessions — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void fillBillSessionsLstner() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillBillSessionsLstner — see lower::lir's module docs");
    }

    public ServiceSessionFunctions getServiceSessionBean() {
        return serviceSessionBean;
    }

    public void setServiceSessionBean(ServiceSessionFunctions serviceSessionBean) {
        this.serviceSessionBean = serviceSessionBean;
    }

    public BillSessionFacade getBillSessionFacade() {
        return billSessionFacade;
    }

    public void setBillSessionFacade(BillSessionFacade billSessionFacade) {
        this.billSessionFacade = billSessionFacade;
    }

    public void setBillSessions(List<BillSession> billSessions) {
        this.billSessions = billSessions;
    }

    // TODO(body: retention_unresolved_type_name)
    public void addToBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addToBill — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private void addStaffToBillFees(List<BillFee> tmpBfs) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addStaffToBillFees — see lower::lir's module docs");
    }

    public void clearBillItemValues() {
        currentBillItem = null;
        lstBillComponents = null;
        lstBillFees = null;
        lstBillItems = null;
        currentBillItemQty = null;
    }

    // TODO(body: body_reaches_dropped_member:calTotals)
    private void clearBillValues() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearBillValues — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:calTotals)
    private void clearBillValuesForMember() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearBillValuesForMember — see lower::lir's module docs");
    }

    public PriceMatrixController getPriceMatrixController() {
        return priceMatrixController;
    }

    public void setPriceMatrixController(PriceMatrixController priceMatrixController) {
        this.priceMatrixController = priceMatrixController;
    }

    // TODO(body: retention_unresolved_type_name)
    public void calTotals() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calTotals — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    private boolean billFeeIsThereAsSelectedInBillFeeBundle(BillFee bf) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for billFeeIsThereAsSelectedInBillFeeBundle — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:calTotals)
    public void feeChanged() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for feeChanged — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void markAsForeigner() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for markAsForeigner — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void markAsLocal() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for markAsLocal — see lower::lir's module docs");
    }

    public long getStartIdForVat() {
        return startIdForVat;
    }

    public void setStartIdForVat(long startIdForVat) {
        this.startIdForVat = startIdForVat;
    }

    public BillType getBillTypeForVat() {
        return billTypeForVat;
    }

    public void setBillTypeForVat(BillType billTypeForVat) {
        this.billTypeForVat = billTypeForVat;
    }

    public String getTxtBillNoForVat() {
        return txtBillNoForVat;
    }

    public void setTxtBillNoForVat(String txtBillNoForVat) {
        this.txtBillNoForVat = txtBillNoForVat;
    }

    // TODO(body: retention_unresolved_type_name)
    public void addVatToOldBills() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addVatToOldBills — see lower::lir's module docs");
    }

    public void searchOpdPayments() {
        billType = BillType.OpdBill;
        String j = (("select b from Payment b" + " where b.createdAt between :fd and :td ") + " and b.retired=false") + " and b.bill.billType = :bt ";
        Map m = new HashMap();
        m.put("fd", fromDate);
        m.put("td", toDate);
        m.put("bt", billType);
        if (institution != null) {
            j += " and b.institution=:ins ";
            m.put("ins", institution);
        }
        if (department != null) {
            j += " and b.department=:dep ";
            m.put("dep", department);
        }
        j += " order by b.createdAt desc  ";
        payments = getPaymentFacade().findByJpql(j, m);
    }

    public PaymentFacade getPaymentFacade() {
        return paymentFacade;
    }

    public void setPaymentFacade(PaymentFacade paymentFacade) {
        this.paymentFacade = paymentFacade;
    }

    public void clearOpdBillSearchData() {
        institution = null;
        department = null;
    }

    // TODO(body: body_reaches_dropped_member:clearBillValues)
    public String navigateToNewOpdBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToNewOpdBill — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:clearBillValues)
    public String navigateToNewInwardServiceBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToNewInwardServiceBill — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:clearBillValues)
    public String navigateToNewOpdBillAutocomplete() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToNewOpdBillAutocomplete — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public List<ItemLight> completeOpdItemsByWord(String query) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for completeOpdItemsByWord — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:addStartShiftFirstMessageForRedirect)
    public String navigateToNewOpdBillFromToken() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToNewOpdBillFromToken — see lower::lir's module docs");
    }

    public String navigateToNewOpdBill(Patient pt) {
        String navigateLink = navigateToNewOpdBill();
        patient = pt;
        return navigateLink;
    }

    // TODO(body: retention_unresolved_type_name)
    public String navigateToNewOpdBillFromChannelling() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToNewOpdBillFromChannelling — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:navigateToNewOpdBill)
    @Deprecated
    public String navigateToNewOpdBillWithPaymentScheme(Patient pt, PaymentScheme ps) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToNewOpdBillWithPaymentScheme — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:navigateToNewOpdBill)
    public String navigateToNewOpdBillWithPaymentScheme(Patient pt, PaymentScheme ps, Family family) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToNewOpdBillWithPaymentScheme — see lower::lir's module docs");
    }

    public String toOpdBilling() {
        if (sessionController.getOpdBillItemSearchByAutocomplete()) {
            return "/opd/opd_bill_ac?faces-redirect=true";
        } else {
            return "/opd/opd_bill?faces-redirect=true";
        }
    }

    // TODO(body: body_reaches_dropped_member:clearBillValuesForMember)
    public void prepareNewBillForMember() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareNewBillForMember — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:clearBillValues)
    public void makeNull() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for makeNull — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:calTotals)
    public void removeBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for removeBillItem — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public void recreateList(BillEntry r) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for recreateList — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:createBillFeePaymentsByPaymentsAndBillEntry)
    public void createPaymentsForBills(Bill b, List<BillEntry> billEntrys) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPaymentsForBills — see lower::lir's module docs");
    }

    // TODO(body: retention_shadowed_type_name)
    public List<Payment> createPayment(Bill bill, PaymentMethod pm) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createPayment — see lower::lir's module docs");
    }

    private SmsManagerEjb getSmsManagerEjb() {
        return smsManagerEjb;
    }

    public void setPaymentMethodData(Payment p, PaymentMethod pm) {
        p.setInstitution(getSessionController().getInstitution());
        p.setDepartment(getSessionController().getDepartment());
        p.setCreatedAt(new Date());
        p.setCreater(getSessionController().getLoggedUser());
        p.setPaymentMethod(pm);
        p.setPaidValue(p.getBill().getNetTotal());
        if (p.getId() == null) {
            paymentFacade.create(p);
        } else {
            paymentFacade.edit(p);
        }
    }

    // TODO(body: retention_unresolved_type_name)
    public void createBillFeePaymentsByPaymentsAndBillEntry(Payment p, List<BillEntry> billEntrys) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for createBillFeePaymentsByPaymentsAndBillEntry — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void calculateBillfeePayments(List<BillFee> billFees, Payment p) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for calculateBillfeePayments — see lower::lir's module docs");
    }

    public void setBillFeePaymentAndPayment(double amount, BillFee bf, Payment p) {
    }

    public double calBillPaidValue(Bill b) {
        String jpql = (("select sum(bfp.amount) " + " from BillFeePayment bfp ") + " where bfp.retired = :ret ") + " and bfp.billFee.bill.id = :bid";
        Map<String, Object> params = new HashMap<>();
        params.put("ret", false);
        params.put("bid", b.getId());
        double d = billFeePaymentFacade.findDoubleByJpql(jpql, params);
        return d;
    }

    // TODO(body: retention_shadowed_type_name)
    private double roundOff(double d) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for roundOff — see lower::lir's module docs");
    }

    public void updateReferingDoctor() {
        if (bill.getReferredBy() == null) {
            JsfUtil.addErrorMessage("Empty Doctor");
            return;
        }
        billFacade.edit(bill);
        JsfUtil.addSuccessMessage("Ref Doctor Updated");
    }

    public BillFacade getEjbFacade() {
        return billFacade;
    }

    public void setEjbFacade(BillFacade ejbFacade) {
        this.billFacade = ejbFacade;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    private BillFacade getFacade() {
        return billFacade;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    // TODO(body: retention_shadowed_type_name)
    // TODO(annotation: Override)
    public void listnerForPaymentMethodChange() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for listnerForPaymentMethodChange — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    public void selectCreditCompany(CreditCompanyDetailsDto selectCompany) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectCreditCompany — see lower::lir's module docs");
    }

    // TODO(annotation: Override)
    public Patient getPatient() {
        if (patient == null) {
            patient = new Patient();
            Person p = new Person();
            patientDetailsEditable = true;
            patient.setPerson(p);
        }
        return patient;
    }

    // TODO(body: retention_calls_stubbed_member:selectPaymentSchemeAsPerPatientMembership)
    // TODO(annotation: Override)
    public void setPatient(Patient patient) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPatient — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:listnerForPaymentMethodChange)
    private void selectPaymentSchemeAsPerPatientMembership() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectPaymentSchemeAsPerPatientMembership — see lower::lir's module docs");
    }

    public Doctor getReferredBy() {
        return referredBy;
    }

    public void setReferredBy(Doctor referredBy) {
        this.referredBy = referredBy;
    }

    public Institution getCreditCompany() {
        return creditCompany;
    }

    public void setCreditCompany(Institution creditCompany) {
        this.creditCompany = creditCompany;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public List<BillComponent> getLstBillComponents() {
        if (lstBillComponents == null) {
            lstBillComponents = getBillBean().billComponentsFromBillEntries(getLstBillEntries());
        }
        return lstBillComponents;
    }

    public void setLstBillComponents(List<BillComponent> lstBillComponents) {
        this.lstBillComponents = lstBillComponents;
    }

    public List<BillFee> getLstBillFees() {
        if (lstBillFees == null) {
            lstBillFees = getBillBean().billFeesFromBillEntries(getLstBillEntries());
        }
        return lstBillFees;
    }

    public void setLstBillFees(List<BillFee> lstBillFees) {
        this.lstBillFees = lstBillFees;
    }

    public List<BillItem> getLstBillItems() {
        if (lstBillItems == null) {
            lstBillItems = new ArrayList<>();
        }
        return lstBillItems;
    }

    public void setLstBillItems(List<BillItem> lstBillItems) {
        this.lstBillItems = lstBillItems;
    }

    public List<BillEntry> getLstBillEntries() {
        if (lstBillEntries == null) {
            lstBillEntries = new ArrayList<>();
        }
        return lstBillEntries;
    }

    public void setLstBillEntries(List<BillEntry> lstBillEntries) {
        this.lstBillEntries = lstBillEntries;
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

    public double getVat() {
        return vat;
    }

    public void setVat(double vat) {
        this.vat = vat;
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

    public double getCashPaid() {
        return cashPaid;
    }

    public void setCashPaid(double cashPaid) {
        this.cashPaid = cashPaid;
    }

    public double getCashBalance() {
        cashBalance = cashPaid - (netTotal + vat);
        return cashBalance;
    }

    public void setCashBalance(double cashBalance) {
        this.cashBalance = cashBalance;
    }

    public BillItem getCurrentBillItem() {
        if (currentBillItem == null) {
            currentBillItem = new BillItem();
            currentBillItem.setQty(1.0);
        }
        return currentBillItem;
    }

    public BillItem getLastBillItem() {
        if (lastBillItem == null) {
            if (getCurrentBillItem() != null) {
                lastBillItem = getCurrentBillItem();
            }
        }
        return lastBillItem;
    }

    public void setLastBillItem(BillItem lastBillItem) {
        this.lastBillItem = lastBillItem;
    }

    public void setCurrentBillItem(BillItem currentBillItem) {
        this.currentBillItem = currentBillItem;
        lastBillItem = currentBillItem;
    }

    public Integer getIndex() {
        return index;
    }

    public void setIndex(Integer index) {
        this.index = index;
    }

    public BillBeanController getBillBean() {
        return billBean;
    }

    public void setBillBean(BillBeanController billBean) {
        this.billBean = billBean;
    }

    public PersonFacade getPersonFacade() {
        return personFacade;
    }

    public void setPersonFacade(PersonFacade personFacade) {
        this.personFacade = personFacade;
    }

    public PatientFacade getPatientFacade() {
        return patientFacade;
    }

    public void setPatientFacade(PatientFacade patientFacade) {
        this.patientFacade = patientFacade;
    }

    public BillComponentFacade getBillComponentFacade() {
        return billComponentFacade;
    }

    public void setBillComponentFacade(BillComponentFacade billComponentFacade) {
        this.billComponentFacade = billComponentFacade;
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

    public BillSearch getBillSearch() {
        return billSearch;
    }

    public void setBillSearch(BillSearch billSearch) {
        this.billSearch = billSearch;
    }

    public EnumController getEnumController() {
        return enumController;
    }

    public void setEnumController(EnumController enumController) {
        this.enumController = enumController;
    }

    public InstitutionFacade getInstitutionFacade() {
        return institutionFacade;
    }

    public void setInstitutionFacade(InstitutionFacade institutionFacade) {
        this.institutionFacade = institutionFacade;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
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

    public List<Bill> completeAppointmentBill(String query) {
        List<Bill> suggestions;
        String sql;
        HashMap hm = new HashMap();
        sql = ((("select p from BilledBill p where p.retired=false and " + "p.cancelled=false and p.refunded=false and p.billType=:btp ") + " and ((p.patient.person.name)  ") + "like :q or (p.insId)  ") + "like :q) order by p.insId";
        hm.put("q", ("%" + query.toUpperCase()) + "%");
        hm.put("btp", BillType.InwardAppointmentBill);
        suggestions = getFacade().findByJpql(sql, hm);
        return suggestions;
    }

    // TODO(body: body_reaches_dropped_member:setPatient)
    public void selectPatientEncounter() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for selectPatientEncounter — see lower::lir's module docs");
    }

    public PatientEncounterFacade getPatientEncounterFacade() {
        return patientEncounterFacade;
    }

    public void setPatientEncounterFacade(PatientEncounterFacade patientEncounterFacade) {
        this.patientEncounterFacade = patientEncounterFacade;
    }

    public CashTransactionBean getCashTransactionBean() {
        return cashTransactionBean;
    }

    public void setCashTransactionBean(CashTransactionBean cashTransactionBean) {
        this.cashTransactionBean = cashTransactionBean;
    }

    // TODO(body: retention_shadowed_type_name)
    // TODO(annotation: Override)
    public PaymentMethod getPaymentMethod() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPaymentMethod — see lower::lir's module docs");
    }

    // TODO(annotation: Override)
    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public boolean isFromOpdEncounter() {
        return fromOpdEncounter;
    }

    public void setFromOpdEncounter(boolean fromOpdEncounter) {
        this.fromOpdEncounter = fromOpdEncounter;
    }

    public String getOpdEncounterComments() {
        return opdEncounterComments;
    }

    public void setOpdEncounterComments(String opdEncounterComments) {
        this.opdEncounterComments = opdEncounterComments;
    }

    public int getPatientSearchTab() {
        return patientSearchTab;
    }

    public void setPatientSearchTab(int patientSearchTab) {
        this.patientSearchTab = patientSearchTab;
    }

    public Bill getBill() {
        if (bill == null) {
            bill = new Bill();
            Bill b = new Bill();
            bill.setBilledBill(b);
        }
        return bill;
    }

    public void setBill(Bill bill) {
        this.bill = bill;
    }

    public Staff getToStaff() {
        return toStaff;
    }

    public void setToStaff(Staff toStaff) {
        this.toStaff = toStaff;
        if (paymentMethodData != null || toStaff != null) {
            getPaymentMethodData().getStaffCredit().setToStaff(toStaff);
            getPaymentMethodData().getStaffWelfare().setToStaff(toStaff);
        }
        if (bill != null) {
            bill.setToStaff(toStaff);
        }
        if (batchBill != null) {
            batchBill.setToStaff(toStaff);
        }
    }

    public Bill getBillPrint() {
        return billPrint;
    }

    public void setBillPrint(Bill billPrint) {
        this.billPrint = billPrint;
    }

    public List<BillComponent> getLstBillComponentsPrint() {
        return lstBillComponentsPrint;
    }

    public void setLstBillComponentsPrint(List<BillComponent> lstBillComponentsPrint) {
        this.lstBillComponentsPrint = lstBillComponentsPrint;
    }

    public List<BillFee> getLstBillFeesPrint() {
        return lstBillFeesPrint;
    }

    public void setLstBillFeesPrint(List<BillFee> lstBillFeesPrint) {
        this.lstBillFeesPrint = lstBillFeesPrint;
    }

    public List<BillItem> getLstBillItemsPrint() {
        return lstBillItemsPrint;
    }

    public void setLstBillItemsPrint(List<BillItem> lstBillItemsPrint) {
        this.lstBillItemsPrint = lstBillItemsPrint;
    }

    public List<BillEntry> getLstBillEntriesPrint() {
        return lstBillEntriesPrint;
    }

    public void setLstBillEntriesPrint(List<BillEntry> lstBillEntriesPrint) {
        this.lstBillEntriesPrint = lstBillEntriesPrint;
    }

    public int getRecurseCount() {
        return recurseCount;
    }

    public void setRecurseCount(int recurseCount) {
        this.recurseCount = recurseCount;
    }

    public List<Bill> getBillsPrint() {
        return billsPrint;
    }

    public void setBillsPrint(List<Bill> billsPrint) {
        this.billsPrint = billsPrint;
    }

    public String getReferralId() {
        return referralId;
    }

    public void setReferralId(String referralId) {
        this.referralId = referralId;
    }

    public double getOpdPaymentCredit() {
        return opdPaymentCredit;
    }

    public void setOpdPaymentCredit(double opdPaymentCredit) {
        this.opdPaymentCredit = opdPaymentCredit;
    }

    public BilledBill getOpdBill() {
        return opdBill;
    }

    public void setOpdBill(BilledBill opdBill) {
        this.opdBill = opdBill;
    }

    public Institution getCollectingCentre() {
        return collectingCentre;
    }

    public void setCollectingCentre(Institution collectingCentre) {
        this.collectingCentre = collectingCentre;
    }

    public String navigateToBillContactNumbers() {
        return "/admin/bill_contact_numbers.xhtml";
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

    public List<BillLight> getBillLights() {
        return billLights;
    }

    public void setBillLights(List<BillLight> billLights) {
        this.billLights = billLights;
    }

    public BillLight getBillLight() {
        return billLight;
    }

    public void setBillLight(BillLight billLight) {
        this.billLight = billLight;
    }

    public Long getBillId() {
        return billId;
    }

    public void setBillId(Long billId) {
        this.billId = billId;
    }

    public double getNetPlusVat() {
        return netPlusVat;
    }

    public void setNetPlusVat(double netPlusVat) {
        this.netPlusVat = netPlusVat;
    }

    public Bill getBatchBill() {
        return batchBill;
    }

    public void setBatchBill(Bill batchBill) {
        this.batchBill = batchBill;
    }

    public double getReminingCashPaid() {
        return reminingCashPaid;
    }

    public void setReminingCashPaid(double reminingCashPaid) {
        this.reminingCashPaid = reminingCashPaid;
    }

    public SmsFacade getSmsFacade() {
        return SmsFacade;
    }

    public void setSmsFacade(SmsFacade SmsFacade) {
        this.SmsFacade = SmsFacade;
    }

    public int getOpdSummaryIndex() {
        return opdSummaryIndex;
    }

    public void setOpdSummaryIndex(int opdSummaryIndex) {
        this.opdSummaryIndex = opdSummaryIndex;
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

    public int getOpdAnalyticsIndex() {
        return opdAnalyticsIndex;
    }

    public void setOpdAnalyticsIndex(int opdAnalyticsIndex) {
        this.opdAnalyticsIndex = opdAnalyticsIndex;
    }

    public List<ItemLight> getOpdItems() {
        if (opdItems == null) {
            opdItems = fillOpdItems();
        }
        return opdItems;
    }

    public String navigateToOpdBillPayments() {
        bills = null;
        return "/opd/analytics/opd_bill_payments";
    }

    // TODO(body: retention_unresolved_type_name)
    public void setSelectedItemLightId(Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setSelectedItemLightId — see lower::lir's module docs");
    }

    public Long getSelectedItemLightId() {
        if (getCurrentBillItem().getItem() != null) {
            selectedItemLightId = getCurrentBillItem().getItem().getId();
        }
        return selectedItemLightId;
    }

    public ItemLight getItemLight() {
        if (getCurrentBillItem().getItem() != null) {
            itemLight = new ItemLight(getCurrentBillItem().getItem());
        }
        return itemLight;
    }

    public void setItemLight(ItemLight itemLight) {
        this.itemLight = itemLight;
        if (itemLight != null) {
            getCurrentBillItem().setItem(itemController.findItem(itemLight.getId()));
            // Initialize quantity to 1 when item is selected
            if (currentBillItemQty == null) {
                currentBillItemQty = 1.0;
            }
        }
    }

    // TODO(annotation: Override)
    public boolean isPatientDetailsEditable() {
        return patientDetailsEditable;
    }

    // TODO(body: retention_shadowed_type_name)
    // TODO(annotation: Override)
    public void setPatientDetailsEditable(boolean patientDetailsEditable) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for setPatientDetailsEditable — see lower::lir's module docs");
    }

    public List<Payment> getPayments() {
        if (payments == null) {
            payments = new ArrayList<>();
        }
        return payments;
    }

    public void setPayments(List<Payment> payments) {
        this.payments = payments;
    }

    // TODO(body: retention_calls_stubbed_member:reloadCurrentlyWorkingStaff)
    public List<Staff> getCurrentlyWorkingStaff() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCurrentlyWorkingStaff — see lower::lir's module docs");
    }

    public void setCurrentlyWorkingStaff(List<Staff> currentlyWorkingStaff) {
        this.currentlyWorkingStaff = currentlyWorkingStaff;
    }

    public Staff getSelectedCurrentlyWorkingStaff() {
        return selectedCurrentlyWorkingStaff;
    }

    public void setSelectedCurrentlyWorkingStaff(Staff selectedCurrentlyWorkingStaff) {
        this.selectedCurrentlyWorkingStaff = selectedCurrentlyWorkingStaff;
    }

    public boolean isDuplicatePrint() {
        return duplicatePrint;
    }

    public void setDuplicatePrint(boolean duplicatePrint) {
        this.duplicatePrint = duplicatePrint;
    }

    public Token getToken() {
        return token;
    }

    public void setToken(Token token) {
        this.token = token;
    }

    public Double getTotalHospitalFee() {
        return totalHospitalFee;
    }

    public void setTotalHospitalFee(Double totalHospitalFee) {
        this.totalHospitalFee = totalHospitalFee;
    }

    public Double getTotalSaffFee() {
        return totalSaffFee;
    }

    public void setTotalSaffFee(Double totalSaffFee) {
        this.totalSaffFee = totalSaffFee;
    }

    public boolean isCanChangeSpecialityAndDoctorInAddedBillItem() {
        return canChangeSpecialityAndDoctorInAddedBillItem;
    }

    public void setCanChangeSpecialityAndDoctorInAddedBillItem(boolean canChangeSpecialityAndDoctorInAddedBillItem) {
        boolean config = configOptionController.getBooleanValueByKey("Allow To Change Doctor Speciality And Doctor Added Bill Items in Opd Bill", OptionScope.DEPARTMENT, null, null, null);
        this.canChangeSpecialityAndDoctorInAddedBillItem = config;
    }

    public List<Department> getOpdItemDepartments() {
        if (opdItemDepartments == null) {
            getOpdItems();
        }
        return opdItemDepartments;
    }

    public void setOpdItemDepartments(List<Department> opdItemDepartments) {
        this.opdItemDepartments = opdItemDepartments;
    }

    public Department getSelectedOpdItemDepartment() {
        if (selectedOpdItemDepartment == null) {
            if (opdItemDepartments != null && !opdItemDepartments.isEmpty()) {
                selectedOpdItemDepartment = opdItemDepartments.get(0);
            }
        }
        return selectedOpdItemDepartment;
    }

    public void setSelectedOpdItemDepartment(Department selectedOpdItemDepartment) {
        this.selectedOpdItemDepartment = selectedOpdItemDepartment;
    }

    // TODO(body: retention_calls_stubbed_member:getDepartmentOpdItems)
    public void fillDepartmentOpdItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillDepartmentOpdItems — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:filterItemLightesByDepartment)
    public List<ItemLight> getDepartmentOpdItems() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getDepartmentOpdItems — see lower::lir's module docs");
    }

    public void setDepartmentOpdItems(List<ItemLight> departmentOpdItems) {
        this.departmentOpdItems = departmentOpdItems;
    }

    public List<BillFeeBundleEntry> getBillFeeBundleEntrys() {
        if (billFeeBundleEntrys == null) {
            billFeeBundleEntrys = new ArrayList<>();
        }
        return billFeeBundleEntrys;
    }

    public void setBillFeeBundleEntrys(List<BillFeeBundleEntry> billFeeBundleEntrys) {
        this.billFeeBundleEntrys = billFeeBundleEntrys;
    }

    public boolean isBillSettlingStarted() {
        return billSettlingStarted;
    }

    public void setBillSettlingStarted(boolean billSettlingStarted) {
        this.billSettlingStarted = billSettlingStarted;
    }

    public String getLocalNumber() {
        return localNumber;
    }

    public void setLocalNumber(String localNumber) {
        this.localNumber = localNumber;
    }

    public String getRefNo() {
        if (refNo == null) {
            refNo = getPaymentMethodData().getCredit().getReferralNo();
        }
        return refNo;
    }

    public void setRefNo(String refNo) {
        this.refNo = refNo;
    }

    public double getRemainAmount() {
        return remainAmount;
    }

    public void setRemainAmount(double remainAmount) {
        this.remainAmount = remainAmount;
    }

    public String getReferredByName() {
        return referredByName;
    }

    public void setReferredByName(String referredByName) {
        this.referredByName = referredByName;
    }

    public Double getCurrentBillItemQty() {
        return currentBillItemQty;
    }

    public void setCurrentBillItemQty(Double currentBillItemQty) {
        this.currentBillItemQty = currentBillItemQty;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public String getIndication() {
        return indication;
    }

    public void setIndication(String indication) {
        this.indication = indication;
    }

    public Patient getChiefHouseHolder() {
        return chiefHouseHolder;
    }

    public void setChiefHouseHolder(Patient chiefHouseHolder) {
        this.chiefHouseHolder = chiefHouseHolder;
    }

    public MembershipScheme getCurrentPatientMembershipScheme() {
        return currentPatientMembershipScheme;
    }

    public void setCurrentPatientMembershipScheme(MembershipScheme currentPatientMembershipScheme) {
        this.currentPatientMembershipScheme = currentPatientMembershipScheme;
    }

    public Family getCurrentPatientFamily() {
        return currentPatientFamily;
    }

    public void setCurrentPatientFamily(Family currentPatientFamily) {
        this.currentPatientFamily = currentPatientFamily;
    }

    public Priority getCurrentBillItemPriority() {
        if (currentBillItemPriority == null) {
            currentBillItemPriority = Priority.NORMAL;
        }
        return currentBillItemPriority;
    }

    public void setCurrentBillItemPriority(Priority currentBillItemPriority) {
        this.currentBillItemPriority = currentBillItemPriority;
    }

    public List<CreditCompanyDetailsDto> getPreviousCreditCompany() {
        return previousCreditCompany;
    }

    public void setPreviousCreditCompany(List<CreditCompanyDetailsDto> previousCreditCompany) {
        this.previousCreditCompany = previousCreditCompany;
    }
}
