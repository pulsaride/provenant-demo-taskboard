package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.BillController;
import com.divudi.bean.common.BillSearch;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.bean.common.DepartmentController;
import com.divudi.adapters.out.legacy.bean.common.ItemApplicationController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.ItemFeeManager;
import com.divudi.bean.common.ItemMappingController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.adapters.out.legacy.bean.inward.BhtSummeryController;
import com.divudi.adapters.out.legacy.bean.lab.PatientInvestigationController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.ItemLight;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.domain.core.data.inward.AdmissionTypeEnum;
import com.divudi.domain.core.data.inward.SurgeryBillType;
import com.divudi.domain.core.data.lab.InvestigationTubeSticker;
import com.divudi.domain.core.data.lab.Priority;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillComponent;
import com.divudi.core.entity.BillEntry;
import com.divudi.core.entity.BillFee;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Doctor;
import com.divudi.core.entity.Fee;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.ItemFee;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.PriceMatrix;
import com.divudi.core.entity.UserPreference;
import com.divudi.core.entity.inward.RoomCategory;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.adapters.out.legacy.core.facade.BillComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.EncounterComponentFacade;
import com.divudi.adapters.out.legacy.core.facade.FeeFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFeeFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientEncounterFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.PriceMatrixFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.service.inward.InwardServiceBillRequest;
import com.divudi.adapters.out.legacy.service.inward.InwardServiceBillService;
import com.divudi.adapters.out.legacy.ws.lims.Lims;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class BillBhtController implements Serializable {

    public BillBhtController() {
    }

    private static final long serialVersionUID = 1L;

    private static final String KEY_FIVE_FIVE_PRINTED = "Inward Servise Bill size is FiveFivePrinted paper";

    private static final String KEY_POS = "Inward Servise Bill size is POS Paper";

    private static final String KEY_A4 = "Inward Servise Bill size is A4 Paper";

    private static final String KEY_A4_PRINTED = "Inward Servise Bill size is A4Printed Paper";

    private static final String KEY_FIVE_FIVE_CUSTOM_3 = "Inward Servise Bill size is FiveFiveCustom3 Paper";

    private static final String KEY_FIVE_EIGHT_INCH = "Inward Servise Bill size is 5x8 inch Paper";

    private static final String KEY_FIVE_FIVE_CUSTOM_1 = "Inward Service Bill - Show Custom 1 Format";

    @Inject
    SessionController sessionController;

    @Inject
    private WebUserController webUserController;

    @Inject
    BhtSummeryController bhtSummeryController;

    @Inject
    ItemController itemController;

    @Inject
    ItemMappingController itemMappingController;

    @Inject
    ItemApplicationController itemApplicationController;

    @Inject
    PatientInvestigationController patientInvestigationController;

    @Inject
    ItemFeeManager itemFeeManager;

    @Inject
    DepartmentController departmentController;

    @Inject
    ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    ConfigOptionController configOptionController;

    @Inject
    PageMetadataRegistry pageMetadataRegistry;

    @Autowired
    @Lazy
    private ItemFeeFacade itemFeeFacade;

    @Autowired
    @Lazy
    private PriceMatrixFacade priceAdjustmentFacade;

    @Autowired
    @Lazy
    private FeeFacade feeFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private PatientEncounterFacade patientEncounterFacade;

    @Autowired
    @Lazy
    private BillComponentFacade billComponentFacade;

    @Autowired
    @Lazy
    private BillFeeFacade billFeeFacade;

    @Inject
    Lims lims;

    @Inject
    InwardBeanController inwardBean;

    @Inject
    private BillBeanController billBean;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Inject
    BillController billController;

    @Inject
    private SurgeryBillController surgeryBillController;

    private double total;

    private double discount;

    private double marginTotal;

    private double netTotal;

    private double vat;

    private double vatPlusNetTotal;

    private double cashPaid;

    private double cashBalance;

    private String creditCardRefNo;

    private String chequeRefNo;

    private Institution chequeBank;

    private BillItem currentBillItem;

    private Integer index;

    private PatientEncounter patientEncounter;

    private PaymentScheme paymentScheme;

    private Bill batchBill;

    private List<BillComponent> lstBillComponents;

    private List<BillFee> lstBillFees;

    private List<BillItem> lstBillItems;

    private List<BillEntry> lstBillEntries;

    private boolean printPreview;

    private boolean printFormatFiveFivePrinted;

    private boolean printFormatPos;

    private boolean printFormatA4;

    private boolean printFormatA4Printed;

    private boolean printFormatFiveFiveCustom3;

    private boolean printFormatFiveEightInch;

    private boolean printFormatFiveFiveCustom1;

    private List<Bill> bills;

    private Doctor referredBy;

    Date date;

    private String stickerPrinterString;

    private List<InvestigationTubeSticker> stickers;

    private List<ItemLight> inwardItems;

    private ItemLight itemLight;

    private int entriesIndex;

    private List<ItemLight> departmentInwardItems;

    private Department selectedInwardItemDepartment;

    private List<Department> inwardItemDepartments;

    private List<ItemLight> inwardItem;

    private PatientEncounter inwardItemCacheKey;

    private Priority currentBillItemPriority;

    private Double currentBillItemQty;

    @Inject
    private BillSearch billSearch;

    @Inject
    PriceMatrixController priceMatrixController;

    @Inject
    private InwardServiceBillService inwardServiceBillService;

    @Autowired
    @Lazy
    private EncounterComponentFacade encounterComponentFacade;

    PaymentMethod paymentMethod;

    public void loadInwardServiceBillPrintConfig() {
        printFormatFiveFivePrinted = configOptionApplicationController.getBooleanValueByKeyReadOnly(KEY_FIVE_FIVE_PRINTED, true);
        printFormatPos = configOptionApplicationController.getBooleanValueByKeyReadOnly(KEY_POS, false);
        printFormatA4 = configOptionApplicationController.getBooleanValueByKeyReadOnly(KEY_A4, false);
        printFormatA4Printed = configOptionApplicationController.getBooleanValueByKeyReadOnly(KEY_A4_PRINTED, false);
        printFormatFiveFiveCustom3 = configOptionApplicationController.getBooleanValueByKeyReadOnly(KEY_FIVE_FIVE_CUSTOM_3, false);
        printFormatFiveEightInch = configOptionApplicationController.getBooleanValueByKeyReadOnly(KEY_FIVE_EIGHT_INCH, false);
        printFormatFiveFiveCustom1 = configOptionController.getBooleanValueByKeyReadOnly(KEY_FIVE_FIVE_CUSTOM_1, false);
    }

    public void saveInwardServiceBillPrintConfig() {
        if (!webUserController.hasPrivilege("ChangeReceiptPrintingPaperTypes")) {
            JsfUtil.addErrorMessage("You do not have privilege to change print format settings");
            return;
        }
        // The Custom 1 key is meant to be department-scoped. With no department
        // selected (SessionController.loginActionWithoutDepartment()),
        // ConfigOptionController.setBooleanValueByKey falls back to the plain
        // application key, which every department without an override inherits
        // - so one unscoped save would silently change the format for the whole
        // application. Refuse rather than write the wrong scope.
        if (sessionController.getDepartment() == null) {
            JsfUtil.addErrorMessage("Select a department before changing print format settings");
            return;
        }
        try {
            configOptionApplicationController.setBooleanValueByKey(KEY_FIVE_FIVE_PRINTED, printFormatFiveFivePrinted);
            configOptionApplicationController.setBooleanValueByKey(KEY_POS, printFormatPos);
            configOptionApplicationController.setBooleanValueByKey(KEY_A4, printFormatA4);
            configOptionApplicationController.setBooleanValueByKey(KEY_A4_PRINTED, printFormatA4Printed);
            configOptionApplicationController.setBooleanValueByKey(KEY_FIVE_FIVE_CUSTOM_3, printFormatFiveFiveCustom3);
            configOptionApplicationController.setBooleanValueByKey(KEY_FIVE_EIGHT_INCH, printFormatFiveEightInch);
            configOptionController.setBooleanValueByKey(KEY_FIVE_FIVE_CUSTOM_1, printFormatFiveFiveCustom1);
            JsfUtil.addSuccessMessage("Print format settings saved successfully");
            loadInwardServiceBillPrintConfig();
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Error saving print format settings: " + e.getMessage());
        }
    }

    public boolean isPrintFormatFiveFivePrinted() {
        return printFormatFiveFivePrinted;
    }

    public void setPrintFormatFiveFivePrinted(boolean printFormatFiveFivePrinted) {
        this.printFormatFiveFivePrinted = printFormatFiveFivePrinted;
    }

    public boolean isPrintFormatPos() {
        return printFormatPos;
    }

    public void setPrintFormatPos(boolean printFormatPos) {
        this.printFormatPos = printFormatPos;
    }

    public boolean isPrintFormatA4() {
        return printFormatA4;
    }

    public void setPrintFormatA4(boolean printFormatA4) {
        this.printFormatA4 = printFormatA4;
    }

    public boolean isPrintFormatA4Printed() {
        return printFormatA4Printed;
    }

    public void setPrintFormatA4Printed(boolean printFormatA4Printed) {
        this.printFormatA4Printed = printFormatA4Printed;
    }

    public boolean isPrintFormatFiveFiveCustom3() {
        return printFormatFiveFiveCustom3;
    }

    public void setPrintFormatFiveFiveCustom3(boolean printFormatFiveFiveCustom3) {
        this.printFormatFiveFiveCustom3 = printFormatFiveFiveCustom3;
    }

    public boolean isPrintFormatFiveEightInch() {
        return printFormatFiveEightInch;
    }

    public void setPrintFormatFiveEightInch(boolean printFormatFiveEightInch) {
        this.printFormatFiveEightInch = printFormatFiveEightInch;
    }

    public boolean isPrintFormatFiveFiveCustom1() {
        return printFormatFiveFiveCustom1;
    }

    public void setPrintFormatFiveFiveCustom1(boolean printFormatFiveFiveCustom1) {
        this.printFormatFiveFiveCustom1 = printFormatFiveFiveCustom1;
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
        metadata.setPagePath("inward/inward_bill_service");
        metadata.setPageName("Inward Add Services");
        metadata.setDescription("Adds services, investigations, and their fees to an inpatient's bill");
        metadata.setControllerClass("BillBhtController");
        metadata.addConfigOption(new ConfigOptionInfo("Inward Bill Fees are based on the site for " + sessionController.getDepartment().getName(), "Uses site-specific bill fees (falling back to base fees when none exist for the site) when adding services to the inward bill. Mirrors the equivalent OPD option.", "BillBhtController.java: billFeeFromBillItemWithMatrix() method", OptionScope.DEPARTMENT));
        metadata.addConfigOption(new ConfigOptionInfo("Use Sample Management for Inward Service and Investigations", "Routes the print-preview 'Manage Samples' action to sample management instead of direct label printing", "inward_bill_service.xhtml: print-preview action buttons", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Inward Servise Bill size is POS Paper", "Uses POS paper format for the inward service bill print preview", "inward_bill_service.xhtml: bill print-preview paper format selection", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Inward Servise Bill size is A4 Paper", "Uses A4 paper format for the inward service bill print preview", "inward_bill_service.xhtml: bill print-preview paper format selection", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Inward Servise Bill size is A4Printed Paper", "Uses A4 pre-printed paper format for the inward service bill print preview", "inward_bill_service.xhtml: bill print-preview paper format selection", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Inward Servise Bill size is FiveFiveCustom3 Paper", "Uses the FiveFiveCustom3 paper format for the inward service bill print preview", "inward_bill_service.xhtml: bill print-preview paper format selection", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Inward Servise Bill size is 5x8 inch Paper", "Uses the 5x8 inch paper format for the inward service bill print preview", "inward_bill_service.xhtml: bill print-preview paper format selection", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Inward Servise Bill size is FiveFivePrinted paper", "Uses the FiveFive pre-printed paper format for the inward service bill print preview (this is also the fallback default when the paper type preference is unset)", "inward_bill_service.xhtml: bill print-preview paper format selection", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("NursingWorkBench", "Access to the Nursing WorkBench navigation button", "inward_bill_service.xhtml: 'Nursing WorkBench' buttons"));
        metadata.addPrivilege(new PrivilegeInfo("InwardSearch", "Access to Search Patients, Patient Profile, and Inpatient Dashboard navigation buttons", "inward_bill_service.xhtml: patient navigation button group"));
        metadata.addPrivilege(new PrivilegeInfo("ShowServiceCharges", "View rate, gross value, discount, service charge, VAT, and net value columns/details for inward services and fees", "inward_bill_service.xhtml: Bill Items and Fees tab columns, Bill Details panel"));
        metadata.addPrivilege(new PrivilegeInfo("ShowInwardFee", "Allows editing the Total Gross value of an inward fee directly in the Fees tab", "inward_bill_service.xhtml: Fees tab, Total Gross input"));
        pageMetadataRegistry.registerPage(metadata);
    }

    public String navigateToAddServiceFromMenu() {
        resetBillData();
        return "/inward/inward_bill_service?faces-redirect=true";
    }

    public String navigateToSurgeryServices(Bill surgeryBill) {
        resetBillData();
        batchBill = surgeryBill;
        patientEncounter = surgeryBill.getPatientEncounter();
        loadExistingSurgeryServiceEntries(surgeryBill);
        return "/theater/inward_bill_surgery_service?faces-redirect=true";
    }

    private void loadExistingSurgeryServiceEntries(Bill surgeryBill) {
        lstBillEntries = new ArrayList<>();
        if (surgeryBill == null) {
            return;
        }
        Map<String, Object> params = new HashMap<>();
        params.put("surgeryBill", surgeryBill);
        params.put("surgeryBillType", SurgeryBillType.Service);
        String jpql = "select bi from BillItem bi "
                + "where bi.bill.forwardReferenceBill = :surgeryBill "
                + "and bi.bill.surgeryBillType = :surgeryBillType "
                + "and bi.retired = false "
                + "and bi.bill.retired = false "
                + "order by bi.id";
        List<BillItem> existingBillItems = billItemFacade.findByJpql(jpql, params);
        if (existingBillItems == null) {
            return;
        }
        for (BillItem bItem : existingBillItems) {
            BillEntry entry = new BillEntry();
            entry.setBillItem(bItem);
            entry.setLstBillComponents(getBillBean().billComponentsFromBillItem(bItem));
            entry.setLstBillFees(existingBillFeesForBillItem(bItem));
            entry.setLstBillSessions(getBillBean().billSessionsfromBillItem(bItem));
            lstBillEntries.add(entry);
        }
    }

    private List<BillFee> existingBillFeesForBillItem(BillItem bItem) {
        Map<String, Object> params = new HashMap<>();
        params.put("billItem", bItem);
        String jpql = "select bf from BillFee bf where bf.billItem = :billItem and bf.retired = false order by bf.id";
        List<BillFee> fees = billFeeFacade.findByJpql(jpql, params);
        return fees != null ? fees : new ArrayList<>();
    }

    public String navigateToPrintLabelsForInvestigations() {
        String json = generateStockerPrinterString();
        stickers = convertJsonToList(json);
        return "/inward/inward_bill_service_investigation_label_print?faces-redirect=true";
    }

    public String navigateToSampleManegmentFromInward() {
        patientInvestigationController.setBills(bills);
        patientInvestigationController.searchBillsWithoutSampleId();
        return "/lab/generate_barcode_p?faces-redirect=true";
    }

    public String navigateToSampleManegmentFromInwardIntrimBill(Bill b) {
        return patientInvestigationController.navigateToSampleManagementFromOPDBatchBillView(b);
    }

    public String navigateToNewBillFromPrintLabelsForInvestigations() {
        resetBillData();
        return "/inward/inward_bill_service?faces-redirect=true";
    }

    public List<InvestigationTubeSticker> convertJsonToList(String json) {
        List<InvestigationTubeSticker> stickers = new ArrayList<>();

        JSONObject jsonObject = new JSONObject(json);
        JSONArray barcodes = jsonObject.getJSONArray("Barcodes");

        for (int i = 0; i < barcodes.length(); i++) {
            JSONObject barcode = barcodes.getJSONObject(i);
            InvestigationTubeSticker sticker = new InvestigationTubeSticker();

            sticker.setInsid(barcode.getString("insid"));
            sticker.setTube(barcode.optString("tube", "")); // Using optString for optional fields
            sticker.setTests(barcode.getString("tests"));
            sticker.setPatientName(barcode.getString("name"));
            sticker.setPatientAge(barcode.getString("age"));
            sticker.setPatientSex(barcode.getString("sex"));
            sticker.setSampleId(barcode.getString("id"));
            sticker.setBillDateString(barcode.getString("billDate"));

            // Add more fields as necessary
            stickers.add(sticker);
        }

        return stickers;
    }

    public String generateStockerPrinterString() {
        //TODO: Prevent Duplicates
        JSONArray combinedBarcodes = new JSONArray();
        if (bills == null) {
            return "";
        }
        String username = sessionController.getUserName();
        String password = sessionController.getPassword();
        int count = 0;
        for (Bill b : bills) {
            String billId = b.getIdStr();
            String result = lims.generateSamplesFromBill(billId, username, password);
            JSONObject resultJson = new JSONObject(result);
            if (resultJson.has("Barcodes")) {
                JSONArray barcodes = resultJson.getJSONArray("Barcodes");
                for (int i = 0; i < barcodes.length(); i++) {
                    combinedBarcodes.put(barcodes.getJSONObject(i));
                }
            }
            count++;
        }
        JSONObject finalJson = new JSONObject();
        finalJson.put("Barcodes", combinedBarcodes);
        return finalJson.toString();
    }

    public void resetBillData() {
        date = null;
        total = 0.0;
        discount = 0.0;
        netTotal = 0.0;
        vat = 0.0;
        vatPlusNetTotal = 0.0;
        cashPaid = 0.0;
        cashBalance = 0.0;
        creditCardRefNo = "";
        chequeRefNo = "";
        chequeBank = null;
        currentBillItem = null;
        index = 0;
        patientEncounter = null;
        paymentScheme = null;
        lstBillComponents = null;
        lstBillFees = null;
        lstBillItems = null;
        lstBillEntries = null;
        printPreview = false;
        batchBill = null;
        bills = null;
        referredBy = null;
        currentBillItemPriority = null;
        currentBillItemQty = null;
        paymentMethod = null;
    }

    public InwardBeanController getInwardBean() {
        return inwardBean;
    }

    public void setInwardBean(InwardBeanController inwardBean) {
        this.inwardBean = inwardBean;
    }

    public Date getDate() {
        if (date == null) {
            date = new Date();
        }
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public void selectSurgeryBillListener() {
        patientEncounter = getBatchBill().getPatientEncounter();
        loadExistingSurgeryServiceEntries(getBatchBill());
    }

    public String navigateToAddServicesFromAdmissionProfile() {
        BillBhtController date = null;
        total = 0.0;
        discount = 0.0;
        netTotal = 0.0;
        vat = 0.0;
        vatPlusNetTotal = 0.0;
        cashPaid = 0.0;
        cashBalance = 0.0;
        creditCardRefNo = "";
        chequeRefNo = "";
        chequeBank = null;
        currentBillItem = null;
        index = 0;
        paymentScheme = null;
        lstBillComponents = null;
        lstBillFees = null;
        lstBillItems = null;
        lstBillEntries = null;
        printPreview = false;
        batchBill = null;
        bills = null;
        referredBy = null;
        currentBillItemQty = null;
        bhtSummeryController.setInstitution(sessionController.getInstitution());
        return "/inward/inward_bill_service?faces-redirect=true";
    }

    public String navigateToAddServicesFromItemRequest(Bill itemRequest, List<BillItem> remainingLines) {
        navigateToAddServicesFromAdmissionProfile();
        setPatientEncounter(itemRequest.getPatientEncounter());
        // navigateToAddServicesFromAdmissionProfile() resets lstBillEntries to null; normally
        // the next page render (via the getter) lazily re-initializes it before addToBill() is
        // ever invoked. Here we call addToBill() synchronously with no intervening render, so
        // force the lazy-init now to avoid a NullPointerException on the first entry.
        getLstBillEntries();
        for (BillItem requestLine : remainingLines) {
            BillItem seed = new BillItem();
            seed.setItem(requestLine.getItem());
            setCurrentBillItem(seed);
            setCurrentBillItemQty(requestLine.getQty());
            if (requestLine.getItem() != null && requestLine.getItem().getClass() == Investigation.class) {
                seed.setBillTime(new Date());
            }
            int sizeBefore = lstBillEntries.size();
            addToBill();
            if (lstBillEntries.size() > sizeBefore) {
                lstBillEntries.get(lstBillEntries.size() - 1).setSourceRequestBillItem(requestLine);
            }
        }
        return "/inward/inward_bill_service?faces-redirect=true";
    }

    public String navigateToAddServicesFromMenu() {
        BillBhtController date = null;
        patientEncounter = null;
        total = 0.0;
        discount = 0.0;
        netTotal = 0.0;
        vat = 0.0;
        vatPlusNetTotal = 0.0;
        cashPaid = 0.0;
        cashBalance = 0.0;
        creditCardRefNo = "";
        chequeRefNo = "";
        chequeBank = null;
        currentBillItem = null;
        index = 0;
        paymentScheme = null;
        lstBillComponents = null;
        lstBillFees = null;
        lstBillItems = null;
        lstBillEntries = null;
        printPreview = false;
        batchBill = null;
        bills = null;
        referredBy = null;
        marginTotal = 0.0;
        currentBillItemQty = null;
        bhtSummeryController.setInstitution(sessionController.getInstitution());
        return "/inward/inward_bill_service?faces-redirect=true";
    }

    public void cancellAll() {
        for (Bill b : getBills()) {
            getBillSearch().setBill((BilledBill) b);
            getBillSearch().setPaymentMethod(b.getPaymentMethod());
            getBillSearch().setComment("Batch Cancell");
            //////// // System.out.println("ggg : " + getBillSearch().getComment());
            getBillSearch().cancelOpdBill();
        }
    }

    public PriceMatrixController getPriceMatrixController() {
        return priceMatrixController;
    }

    public void setPriceMatrixController(PriceMatrixController priceMatrixController) {
        this.priceMatrixController = priceMatrixController;
    }

    private RoomCategory resolveCurrentRoomCategory(PatientEncounter encounter) {
        if (((encounter == null) || (encounter.getCurrentPatientRoom() == null)) || (encounter.getCurrentPatientRoom().getRoomFacilityCharge() == null)) {
            return null;
        }
        return encounter.getCurrentPatientRoom().getRoomFacilityCharge().getRoomCategory();
    }

    public List<ItemLight> fillInwardItems() {
        UserPreference up = sessionController.getDepartmentPreference();
        switch (up.getInwardItemListingStrategy()) {
            case ALL_ITEMS:
                return itemApplicationController.getInvestigationsAndServices();
            case ITEMS_MAPPED_TO_LOGGED_DEPARTMENT:
                return itemMappingController.fillItemLightByDepartment(sessionController.getDepartment());
            case ITEMS_MAPPED_TO_LOGGED_INSTITUTION:
                return itemMappingController.fillItemLightByInstitution(sessionController.getInstitution());
            case ITEMS_OF_LOGGED_DEPARTMENT:
                return itemController.getDepartmentItems();
            case ITEMS_OF_LOGGED_INSTITUTION:
                return itemController.getInstitutionItems();
            default:
                return itemApplicationController.getInvestigationsAndServices();
        }
    }

    private void settleBill(Department matrixDepartment, PaymentMethod paymentMethod) {
        InwardServiceBillRequest request = new InwardServiceBillRequest();
        request.setBillEntries(getLstBillEntries());
        request.setPatientEncounter(patientEncounter);
        request.setMatrixDepartment(matrixDepartment);
        request.setMarginPaymentMethod(paymentMethod);
        request.setBillPaymentMethod(this.paymentMethod);
        request.setPaymentScheme(getPaymentScheme());
        request.setReferredBy(referredBy);
        request.setSurgeryBatchBill(getBatchBill());
        request.setLoggedUser(getSessionController().getLoggedUser());
        request.setLoggedDepartment(sessionController.getDepartment());
        request.setCreatingDepartment(getSessionController().getLoggedUser().getDepartment());
        request.setBillCollector(getBills());
        request.setApplyInwardMargin(true);
        inwardServiceBillService.createServiceBills(request);
        printPreview = true;
        JsfUtil.addSuccessMessage("Bill Saved");
    }

    public void settleBill() {
        bills = null;
        if (errorCheck()) {
            return;
        }
        paymentMethod = null;
        // Room-less encounters - day cases, package admissions, babies - bill
        // against the encounter's own department instead of the room's.
        settleBill(feeDepartment(getPatientEncounter()), getPatientEncounter().getPaymentMethod());
    }

    public void settleBillSurgery() {
        Date startTime = new Date();
        Date fromDate = null;
        Date toDate = null;

        if (getBatchBill() == null) {
            return;
        }

        if (batchBill.getBillType() == BillType.SurgeryBill
                && surgeryBillController.isSurgeryLockedForAdditions(batchBill)) {
            JsfUtil.addErrorMessage("This surgery has been validated and is locked. Revert validation to make changes.");
            return;
        }

        if (getBatchBill().getProcedure() == null) {
            return;
        }

        if (getBatchBill().getFromDepartment() == null) {
            return;
        }

        if (getBatchBill().getPatientEncounter().isNursingDischarged()
                && !webUserController.hasPrivilege("InwardAddChargesAfterNursingDischarge")) {
            JsfUtil.addErrorMessage("Cannot add charges: nursing discharge has been confirmed for this patient.");
            return;
        }

        if (inwardBean.blockIfDischarged(getBatchBill().getPatientEncounter())) {
            return;
        }

        settleBill(getBatchBill().getFromDepartment(), getPatientEncounter().getPaymentMethod());

        getBillBean().saveEncounterComponents(getBills(), batchBill, getSessionController().getLoggedUser());
        getBillBean().updateBatchBill(getBatchBill());

        if (batchBill.getBillType() == BillType.SurgeryBill) {
            surgeryBillController.refreshSurgeryServiceDepartmentItems();
        }
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public void logicalDischage() {
        // A room-less baby admission has nothing to discharge from. (Issue #23509)
        if (getPatientEncounter().getCurrentPatientRoom() == null) {
            JsfUtil.addSuccessMessage("No room assigned to discharge");
            return;
        }
        getPatientEncounter().getCurrentPatientRoom().setDischarged(true);
        getPatientEncounter().getCurrentPatientRoom().setDischargedBy(getSessionController().getLoggedUser());
        JsfUtil.addSuccessMessage("Logically Dischaged Success");
    }

    private boolean errorCheck() {
        if (getLstBillEntries().isEmpty()) {

            JsfUtil.addErrorMessage("No investigations are added to the bill to settle");
            return true;
        }

        if (getPatientEncounter() == null) {
            JsfUtil.addErrorMessage("Please select Bht Number");
            return true;
        }

        // Re-fetch the encounter fresh from the DB instead of trusting this @SessionScoped
        // bean's cached field. Another tab/session can change the encounter's current room
        // (e.g. Patient Room Details -> Remove Room) via a different persistence context
        // after this field was loaded; without this re-fetch, Settle would validate and act
        // against stale room/discharge state. (Issue #23568)
        PatientEncounter freshPatientEncounter = patientEncounterFacade.findWithoutCache(patientEncounter.getId());
        if (freshPatientEncounter == null) {
            JsfUtil.addErrorMessage("Please select Bht Number");
            return true;
        }
        patientEncounter = freshPatientEncounter;

        Patient billPatient = patientFacade.findWithoutCache(patientEncounter.getPatient().getId());
        
        if(billPatient.getPerson().getDob() == null){
            JsfUtil.addErrorMessage("Please add the Patinet DOB");
            return true;
        }
        
        if(billPatient.getPerson().getSex() == null){
            JsfUtil.addErrorMessage("Please add the Patinet Gender");
            return true;
        }

        //Check Staff
        if (checkStaff()) {
            JsfUtil.addErrorMessage("Please select Staff");
            return true;
        }

        // Nothing downstream can be trusted without it: it decides whether a room
        // is required and feeds the inward margin matrix.
        if (getPatientEncounter().getAdmissionType() == null) {
            JsfUtil.addErrorMessage("Cannot settle: this admission has no admission type set.");
            return true;
        }

        // A room is only required when this encounter is expected to have one, or
        // when one has actually been assigned. Day cases, package admissions and
        // baby admissions have no room of their own and still bill services
        // normally, against the encounter's own department. (Issues #23509, #23570)
        if (roomRequiredForBilling(getPatientEncounter())) {
            if (getPatientEncounter().getCurrentPatientRoom() == null) {
                JsfUtil.addErrorMessage("Cannot settle: this admission has no current room. Assign a room first.");
                return true;
            }

            if (getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge() == null) {
                JsfUtil.addErrorMessage("Cannot settle: the patient's current room has no room facility charge configured.");
                return true;
            }
        }

        if (getPatientEncounter().isNursingDischarged()
                && !webUserController.hasPrivilege("InwardAddChargesAfterNursingDischarge")) {
            JsfUtil.addErrorMessage("Cannot add charges: nursing discharge has been confirmed for this patient.");
            return true;
        }

        if (inwardBean.blockIfDischarged(getPatientEncounter())) {
            return true;
        }

        return false;
    }

    public boolean checkStaff() {
        for (BillFee bf : lstBillFees) {
            if (bf.getFee() != null && bf.getFee().getFeeType() != null
                    && bf.getFee().getFeeType() == FeeType.Staff) {
                if (bf.getFeeGrossValue() != 0 && bf.getStaff() == null) {
                    return true;
                }
            }
        }

        return false;
    }

    private boolean isBabyAdmission(PatientEncounter encounter) {
        return (encounter != null) && (encounter.getParentEncounter() != null);
    }

    private boolean isDayCase(PatientEncounter encounter) {
        return ((encounter != null) && (encounter.getAdmissionType() != null)) && (encounter.getAdmissionType().getAdmissionTypeEnum() == AdmissionTypeEnum.DayCase);
    }

    private boolean roomExpected(PatientEncounter encounter) {
        if (encounter == null) {
            return false;
        }
        // An encounter with no admission type is incomplete, not room-less: we
        // cannot tell whether it should have a room, so assume it should rather
        // than let it bill against the encounter's department unchecked. The
        // billing entry points reject it outright with a message that names the
        // real problem - this is the backstop for any other caller.
        if (encounter.getAdmissionType() == null) {
            return true;
        }
        return encounter.getAdmissionType().isRoomChargesAllowed()
                && !isDayCase(encounter)
                && !isBabyAdmission(encounter);
    }

    private boolean roomAssigned(PatientEncounter encounter) {
        return (encounter != null) && (encounter.getCurrentPatientRoom() != null);
    }

    private boolean roomRequiredForBilling(PatientEncounter encounter) {
        return roomExpected(encounter) || roomAssigned(encounter);
    }

    private Department feeDepartment(PatientEncounter encounter) {
        if (encounter == null) {
            return null;
        }
        if (roomAssigned(encounter) && (encounter.getCurrentPatientRoom().getRoomFacilityCharge() != null)) {
            return encounter.getCurrentPatientRoom().getRoomFacilityCharge().getDepartment();
        }
        return encounter.getDepartment();
    }

    private boolean errorCheckForPatientRoomDepartment() {
        if (getPatientEncounter().getCurrentPatientRoom() == null) {
            JsfUtil.addErrorMessage("Please Set Room or Bed For This Patient");
            return true;
        }
        if (getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge() == null) {
            JsfUtil.addErrorMessage("Please Set Room or Bed For This Patient");
            return true;
        }
        if (getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge().getDepartment() == null) {
            JsfUtil.addErrorMessage("Under administration, add a Department for this Room " + getPatientEncounter().getCurrentPatientRoom().getRoomFacilityCharge().getName());
            return true;
        }
        return false;
    }

    private boolean errorCheckForAdding() {
        if (getPatientEncounter() == null) {
            JsfUtil.addErrorMessage("Please Select BHT");
            return true;
        }

        if (getPatientEncounter().getAdmissionType() == null) {
            JsfUtil.addErrorMessage("Cannot add a service: this admission has no admission type set.");
            return true;
        }

        if (getCurrentBillItem() == null) {
            JsfUtil.addErrorMessage("Nothing to add");
            return true;
        }
        if (getCurrentBillItem().getItem() == null) {
            JsfUtil.addErrorMessage("Please select an investigation or Services");
            return true;
        }

        if (getCurrentBillItem().getItem().getDepartment() == null) {
            JsfUtil.addErrorMessage("Please set To Department to This item");
            return true;

        }

        if (!getSessionController().getApplicationPreference().isInwardAddServiceBillTimeCheck()) {
            if (getCurrentBillItem().getItem().getClass() == Investigation.class) {
                if (getCurrentBillItem()
                        .getBillTime() == null) {
                    JsfUtil.addErrorMessage("Please set Time To This Investigation");
                    return true;
                }
//                if (getCurrentBillItem().getDescreption() == null || getCurrentBillItem().getDescreption().equals("")) {
//                    JsfUtil.addErrorMessage("Please set Discription To This Investigation");
//                    return true;
//                }
            }
        } else {
            getCurrentBillItem().setBillTime(new Date());
            getCurrentBillItem().setDescreption("");
        }

        if (getCurrentBillItem().getItem().getCategory() == null) {
            JsfUtil.addErrorMessage("Under administration, add Category For Item : " + getCurrentBillItem().getItem().getName());
            return true;
        }

        return false;
    }

    public void addToBill() {
        if (errorCheckForAdding()) {
            return;
        }

        if (roomRequiredForBilling(patientEncounter)) {
            if (errorCheckForPatientRoomDepartment()) {
                return;
            }
        }

        for (BillEntry bi : lstBillEntries) {
            if (bi.getBillItem() != null && getCurrentBillItem() != null && getCurrentBillItem().getItem() != null && bi.getBillItem().getItem().equals(getCurrentBillItem().getItem())) {
                JsfUtil.addErrorMessage("Can't select same item " + getCurrentBillItem().getItem());
                return;
            }
        }

        if (getCurrentBillItem().getItem().isRequestForQuentity()) {
            if (currentBillItemQty == null || currentBillItemQty == 0.0) {
                currentBillItemQty = null;
                JsfUtil.addErrorMessage("Quantity is missing.");
                return;
            }
            if (currentBillItemQty < 0) {
                currentBillItemQty = null;
                JsfUtil.addErrorMessage("Quantity cannot be negative.");
                return;
            }
            if (currentBillItemQty % 1 != 0) {
                currentBillItemQty = null;
                JsfUtil.addErrorMessage("Quantity cannot be a decimal. Please enter a whole number.");
                return;
            }
        } else {
            currentBillItemQty = 1.0;
        }

        if (getCurrentBillItem().getItem().isAllowedForBillingPriority()) {
            if (currentBillItemPriority == null) {
                currentBillItemPriority = Priority.NORMAL;
            }
        } else {
            currentBillItemPriority = null;
        }

        BillEntry addingEntry = new BillEntry();
        BillItem bItem = new BillItem();
        bItem.copy(currentBillItem);
        bItem.setQty(currentBillItemQty);
        if (currentBillItemPriority != null) {
            bItem.setPriority(currentBillItemPriority);
        }
        addingEntry.setBillItem(bItem);
        addingEntry.setLstBillComponents(getBillBean().billComponentsFromBillItem(bItem));
        addingEntry.setLstBillFees(billFeeFromBillItemWithMatrix(bItem, getPatientEncounter(), feeDepartment(getPatientEncounter()), getPatientEncounter().getPaymentMethod()));
        addingEntry.setLstBillSessions(getBillBean().billSessionsfromBillItem(bItem));
        bItem.setMarginValue(getBillBean().calBillItemMargin(addingEntry));

        // Block items with no fee configured (neither site nor base fee) before adding
        double feeGrossTotal = 0.0;
        if (addingEntry.getLstBillFees() != null) {
            for (BillFee bf : addingEntry.getLstBillFees()) {
                feeGrossTotal += bf.getFeeGrossValue();
            }
        }
        if (feeGrossTotal == 0.0) {
            JsfUtil.addErrorMessage("This item has no fee configured and cannot be added.");
            return;
        }

        lstBillEntries.add(addingEntry);

        bItem.setRate(getBillBean().billItemRate(addingEntry));

        calTotals();

        clearBillItemValues();
        JsfUtil.addSuccessMessage("Service/Investigation added successfully.");
    }

    public List<BillFee> billFeeFromBillItemWithMatrix(BillItem billItem, PatientEncounter patientEncounter, Department matrixDepartment, PaymentMethod paymentMethod) {
        List<BillFee> billFeeList = new ArrayList<>();
        // Falls back to the old application-wide key so any pre-existing configuration
        // (set before this option was made discoverable/per-department) keeps working.
        boolean legacyGlobalSiteBasedBillFees = configOptionApplicationController.getBooleanValueByKey("Inward Bill Fees are based on the site", false);
        boolean siteBasedBillFees = sessionController.getDepartment() != null
                ? configOptionApplicationController.getBooleanValueByKey("Inward Bill Fees are based on the site for " + sessionController.getDepartment().getName(), legacyGlobalSiteBasedBillFees)
                : legacyGlobalSiteBasedBillFees;
        Institution site = sessionController.getDepartment() != null ? sessionController.getDepartment().getSite() : null;
        List<ItemFee> itemFee;

        if (siteBasedBillFees && site != null) {
            itemFee = itemFeeManager.fillFees(billItem.getItem(), site);
            if (itemFee == null || itemFee.isEmpty()) {
                // Fall back to base fees when the item has no site fee for this site
                itemFee = itemFeeManager.fillFees(billItem.getItem());
            }
        } else {
            itemFee = itemFeeManager.fillFees(billItem.getItem());
        }

        for (Fee i : itemFee) {
            BillFee billFee = getBillBean().createBillFee(billItem, i, patientEncounter);

            PriceMatrix priceMatrix = getPriceMatrixController().fetchInwardMargin(billItem, billFee.getFeeGrossValue(), matrixDepartment, paymentMethod, null, patientEncounter != null ? patientEncounter.getAdmissionType() : null, resolveCurrentRoomCategory(patientEncounter));

            getInwardBean().setBillFeeMargin(billFee, billItem.getItem(), priceMatrix, patientEncounter);

            recalculateFeeVat(billFee);

            billFeeList.add(billFee);
        }

        return billFeeList;
    }

    public void addToBillSurgery() {
        if (errorCheckForAdding()) {
            return;
        }

        if (getBatchBill().getFromDepartment() == null) {
            JsfUtil.addErrorMessage("There is no Department to for Matrix please set Department to surgery add again surgery ");
            return;
        }

        for (int i = 0; i < getCurrentBillItem().getQty(); i++) {
            BillEntry addingEntry = new BillEntry();
            BillItem bItem = new BillItem();

            bItem.copy(currentBillItem);
            bItem.setQty(1.0);
            addingEntry.setBillItem(bItem);
            addingEntry.setLstBillComponents(getBillBean().billComponentsFromBillItem(bItem));
            addingEntry.setLstBillFees(billFeeFromBillItemWithMatrix(bItem, getPatientEncounter(), getBatchBill().getFromDepartment(), getPatientEncounter().getPaymentMethod()));
            addingEntry.setLstBillSessions(getBillBean().billSessionsfromBillItem(bItem));
            lstBillEntries.add(addingEntry);

            bItem.setRate(getBillBean().billItemRate(addingEntry));

            calTotals();
            if (bItem.getNetValue() == 0.0) {
                JsfUtil.addErrorMessage("Please enter the rate");
                return;
            }
        }

        clearBillItemValues();
        //JsfUtil.addSuccessMessage("Item Added");
    }

    public void clearBillItemValues() {
        setCurrentBillItem(null);
        setItemLight(null);
        currentBillItemQty = null;
        recreateBillItems();
    }

    private void recreateBillItems() {
        lstBillComponents = null;
        lstBillFees = null;
        lstBillItems = null;
        currentBillItemPriority = null;
    }

    public void calTotals() {
        double tot = 0.0;
        double net = 0.0;
        double margin = 0.0;
        double vatTotal = 0.0;

        for (BillEntry be : getLstBillEntries()) {
            BillItem bi = be.getBillItem();

            bi.setDiscount(0.0);
            bi.setGrossValue(0.0);
            bi.setNetValue(0.0);
            bi.setMarginValue(0.0);
            bi.setVat(0.0);

            for (BillFee bf : be.getLstBillFees()) {
                tot += bf.getFeeGrossValue();
                net += bf.getFeeValue();
                bi.setNetValue(bi.getNetValue() + bf.getFeeValue());
                bi.setGrossValue(bi.getGrossValue() + bf.getFeeGrossValue());
                margin += bf.getFeeMargin();
                bi.setMarginValue(bi.getMarginValue() + bf.getFeeMargin());
                bi.setVat(bi.getVat() + bf.getFeeVat());
            }

            bi.setDiscount(bi.getGrossValue() + bi.getMarginValue() - bi.getNetValue());
            bi.setVatPercentage(bi.getItem() != null && bi.getItem().isVatable() ? bi.getItem().getVatPercentage() : 0.0);
            bi.setVatPlusNetValue(bi.getNetValue() + bi.getVat());
            vatTotal += bi.getVat();
        }

        setTotal(tot);
        setMarginTotal(margin);
        setDiscount(tot + margin - net);
        setNetTotal(net);
        setVat(vatTotal);
        setVatPlusNetTotal(getNetTotal() + getVat());
    }

    public void feeChanged(BillFee bf) {
        if (bf.getFeeGrossValue() == null) {
            return;
        }

        if (roomRequiredForBilling(getPatientEncounter()) && errorCheckForPatientRoomDepartment()) {
            return;
        }

        lstBillItems = null;
        getLstBillItems();

        // Recalculate the per-unit gross from the edited total so that setBillFeeMargin
        // uses the current unit rate rather than the stale creation-time value.
        double qty = (bf.getBillItem() != null && bf.getBillItem().getQty() != null && bf.getBillItem().getQty() > 0)
                ? bf.getBillItem().getQty() : 1.0;
        bf.setFeeUnitGrossValue(bf.getFeeGrossValue() / qty);

        Department feeDepartment = feeDepartment(getPatientEncounter());

        PriceMatrix priceMatrix = getPriceMatrixController().fetchInwardMargin(bf.getBillItem(), bf.getFeeUnitGrossValue(), feeDepartment, getPatientEncounter().getPaymentMethod(), null, getPatientEncounter().getAdmissionType(), resolveCurrentRoomCategory(getPatientEncounter()));

        getInwardBean().updateBillItemMargin(bf, bf.getFeeGrossValue(), getPatientEncounter(), feeDepartment, priceMatrix);

        recalculateFeeVat(bf);

        calTotals();
    }

    public void feeChangedSurgery(BillFee bf) {
        if (bf.getFeeGrossValue() == null) {
            return;
        }

        if (getBatchBill() == null) {
            return;
        }

        if (getBatchBill().getFromDepartment() == null) {
            return;
        }

        lstBillItems = null;
        getLstBillItems();

        PriceMatrix priceMatrix = getPriceMatrixController().fetchInwardMargin(bf.getBillItem(), bf.getFeeGrossValue(), getBatchBill().getFromDepartment(), getPatientEncounter().getPaymentMethod(), null, getPatientEncounter().getAdmissionType(), resolveCurrentRoomCategory(getPatientEncounter()));

        getInwardBean().updateBillItemMargin(bf, bf.getFeeGrossValue(), getPatientEncounter(), getBatchBill().getFromDepartment(), priceMatrix);

        recalculateFeeVat(bf);

        calTotals();
    }

    private void recalculateFeeVat(BillFee bf) {
        if ((((bf.getBillItem() != null) && (bf.getBillItem().getItem() != null)) && bf.getBillItem().getItem().isVatable()) && (bf.getBillItem().getItem().getVatPercentage() > 0)) {
            bf.setFeeVat(roundOff((bf.getFeeValue() * bf.getBillItem().getItem().getVatPercentage()) / 100));
        } else {
            bf.setFeeVat(0.0);
        }
        bf.setFeeVatPlusValue(bf.getFeeValue() + bf.getFeeVat());
    }

    public void prepareNewBill() {
        clearBillItemValues();
        resetBillData();
        printPreview = false;
    }

    public void removeBillItem(BillEntry bi) {
        if (bi == null) {
            JsfUtil.addErrorMessage("Error! Please Try Again");
            return;
        }

        if (getEntriesIndex() == -1) {
            JsfUtil.addErrorMessage("Error! Please Try Again");
            return;
        }

        lstBillEntries.remove(entriesIndex);

        lstBillComponents = getBillBean().billComponentsFromBillEntries(lstBillEntries);
        lstBillFees = getBillBean().billFeesFromBillEntries(lstBillEntries);

        JsfUtil.addSuccessMessage("Successfully Removed");
        calTotals();

        setEntriesIndex(-1);
    }

    public void recreateList(BillEntry r) {
        List<BillEntry> temp = new ArrayList<>();
        for (BillEntry b : getLstBillEntries()) {
            if (b.getBillItem().getItem() != r.getBillItem().getItem()) {
                temp.add(b);
                //////// // System.out.println(b.getBillItem().getNetValue());
            }
        }
        lstBillEntries = temp;
        lstBillComponents = getBillBean().billComponentsFromBillEntries(lstBillEntries);
        lstBillFees = getBillBean().billFeesFromBillEntries(lstBillEntries);
    }

    public List<ItemLight> fillInwardItem() {
        UserPreference up = sessionController.getDepartmentPreference();
        List<ItemLight> temItems;
        switch (up.getInwardItemListingStrategy()) {
            case ALL_ITEMS:
                temItems = itemApplicationController.getInvestigationsAndServices();
                break;
            case ITEMS_MAPPED_TO_LOGGED_DEPARTMENT:
                temItems = itemMappingController.fillItemLightByDepartment(sessionController.getDepartment());
                break;
            case ITEMS_MAPPED_TO_LOGGED_INSTITUTION:
                temItems = itemMappingController.fillItemLightByInstitution(sessionController.getInstitution());
                break;
            case ITEMS_OF_LOGGED_DEPARTMENT:
                temItems = itemController.getDepartmentItems();
                break;
            case ITEMS_OF_LOGGED_INSTITUTION:
                temItems = itemController.getInstitutionItems();
                break;
            case SITE_FEE_ITEMS:
                temItems = itemFeeManager.fillItemLightsForSite(sessionController.getDepartment().getSite());
                break;
            default:
                temItems = itemApplicationController.getInvestigationsAndServices();
                break;
        }
        temItems = applyInwardFeeTotals(temItems);
        boolean listItemsByDepartment = configOptionApplicationController.getBooleanValueByKey("List Inward Items by Department", false);
        if (listItemsByDepartment) {
            fillInwardItemDepartments(temItems);
        } else {
            inwardItemDepartments = null;
        }
        if (getSelectedInwardItemDepartment() != null) {
            departmentInwardItems = filterItemLightesByDepartment(temItems, getSelectedInwardItemDepartment());
        }

        return temItems;
    }

    private List<ItemLight> applyInwardFeeTotals(List<ItemLight> items) {
        if (items == null || items.isEmpty()) {
            return items;
        }
        boolean siteBasedBillFees = configOptionApplicationController.getBooleanValueByKey("Inward Bill Fees are based on the site", false);
        boolean foreigner = patientEncounter != null && patientEncounter.isForiegner();
        Institution site = sessionController.getDepartment() != null ? sessionController.getDepartment().getSite() : null;

        List<Long> itemIds = new ArrayList<>();
        for (ItemLight il : items) {
            if (il.getId() != null) {
                itemIds.add(il.getId());
            }
        }
        if (itemIds.isEmpty()) {
            return items;
        }

        boolean useSiteFees = siteBasedBillFees && site != null;
        Map<Long, Double> baseTotals = itemFeeManager.fetchInwardFeeTotalsByItemIds(itemIds, null, foreigner);
        Map<Long, Double> siteTotals = useSiteFees
                ? itemFeeManager.fetchInwardFeeTotalsByItemIds(itemIds, site, foreigner)
                : new HashMap<>();

        // Work on copies: the source lists can be application-scoped cached
        // ItemLight instances shared across sessions, so mutating them in place
        // would leak one session's price into another.
        List<ItemLight> result = new ArrayList<>(items.size());
        for (ItemLight src : items) {
            ItemLight il = new ItemLight(src);
            Double value;
            if (useSiteFees) {
                Double s = siteTotals.get(il.getId());
                value = (s != null && s != 0.0) ? s : baseTotals.get(il.getId());
            } else {
                value = baseTotals.get(il.getId());
            }
            il.setTotal(value != null ? value : 0.0);
            result.add(il);
        }
        return result;
    }

    private List<ItemLight> filterItemLightesByDepartment(List<ItemLight> ils, Department dept) {
        boolean listItemsByDepartment = configOptionApplicationController.getBooleanValueByKey("List Inward Items by Department", false);
        if (!listItemsByDepartment || dept == null || dept.getId() == null) {
            return ils;
        }
        List<ItemLight> tils = new ArrayList<>();
        for (ItemLight il : ils) {
            if (il.getDepartmentId() != null && il.getDepartmentId().equals(dept.getId())) {
                tils.add(il);
            }
        }
        return tils;
    }

    public void fillInwardItemDepartments(List<ItemLight> itemLightsToAddDepartments) {
        inwardItemDepartments = new ArrayList<>();
        Set<Long> uniqueDeptIds = new HashSet<>();
        for (ItemLight il : itemLightsToAddDepartments) {
            if (il.getDepartmentId() != null) {
                uniqueDeptIds.add(il.getDepartmentId());
            }
        }
        for (Long deptId : uniqueDeptIds) {
            Department d = departmentController.findDepartment(deptId);
            inwardItemDepartments.add(d);
        }
    }

    public void departmentChanged() {
        if (selectedInwardItemDepartment == null) {
            departmentInwardItems = getInwardItem();
        } else {
            departmentInwardItems = filterItemLightesByDepartment(getInwardItem(), getSelectedInwardItemDepartment());
        }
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
            lstBillItems = new ArrayList<BillItem>();
        }
        return lstBillItems;
    }

    public void setLstBillItems(List<BillItem> lstBillItems) {
        this.lstBillItems = lstBillItems;
    }

    public List<BillEntry> getLstBillEntries() {
        if (lstBillEntries == null) {
            lstBillEntries = new ArrayList<BillEntry>();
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

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    public double getNetTotal() {
        return netTotal;
    }

    public void setNetTotal(double netTotal) {
        this.netTotal = netTotal;
    }

    public double getVat() {
        return vat;
    }

    public void setVat(double vat) {
        this.vat = vat;
    }

    public double getVatPlusNetTotal() {
        return vatPlusNetTotal;
    }

    public void setVatPlusNetTotal(double vatPlusNetTotal) {
        this.vatPlusNetTotal = vatPlusNetTotal;
    }

    private double roundOff(double d) {
        return Math.round(d * 100.0) / 100.0;
    }

    public double getCashPaid() {
        return cashPaid;
    }

    public void setCashPaid(double cashPaid) {
        this.cashPaid = cashPaid;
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
            if (currentBillItemQty == null) {
                currentBillItemQty = 1.0;
            }
        }
    }

    public double getCashBalance() {
        return cashBalance;
    }

    public void setCashBalance(double cashBalance) {
        this.cashBalance = cashBalance;
    }

    public String getCreditCardRefNo() {
        return creditCardRefNo;
    }

    public void setCreditCardRefNo(String creditCardRefNo) {
        this.creditCardRefNo = creditCardRefNo;
    }

    public String getChequeRefNo() {
        return chequeRefNo;
    }

    public void setChequeRefNo(String chequeRefNo) {
        this.chequeRefNo = chequeRefNo;
    }

    public Institution getChequeBank() {
        if (chequeBank == null) {
            chequeBank = new Institution();
        }
        return chequeBank;
    }

    public void setChequeBank(Institution chequeBank) {
        this.chequeBank = chequeBank;
    }

    public BillItem getCurrentBillItem() {
        if (currentBillItem == null) {
            currentBillItem = new BillItem();
            currentBillItem.setQty(1.0);
            currentBillItem.setBillTime(new Date());
        }
        return currentBillItem;
    }

    public void setCurrentBillItem(BillItem currentBillItem) {
        this.currentBillItem = currentBillItem;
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

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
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

    public PatientInvestigationFacade getPatientInvestigationFacade() {
        return patientInvestigationFacade;
    }

    public void setPatientInvestigationFacade(PatientInvestigationFacade patientInvestigationFacade) {
        this.patientInvestigationFacade = patientInvestigationFacade;
    }

    public BillItemFacade getBillItemFacade() {
        return billItemFacade;
    }

    public void setBillItemFacade(BillItemFacade billItemFacade) {
        this.billItemFacade = billItemFacade;
    }

    public PatientEncounter getPatientEncounter() {
        return patientEncounter;
    }

    public void setPatientEncounter(PatientEncounter patientEncounter) {
        this.patientEncounter = patientEncounter;
    }

    public PriceMatrixFacade getPriceAdjustmentFacade() {
        return priceAdjustmentFacade;
    }

    public void setPriceAdjustmentFacade(PriceMatrixFacade priceAdjustmentFacade) {
        this.priceAdjustmentFacade = priceAdjustmentFacade;
    }

    public FeeFacade getFeeFacade() {
        return feeFacade;
    }

    public void setFeeFacade(FeeFacade feeFacade) {
        this.feeFacade = feeFacade;
    }

    public ItemFeeFacade getItemFeeFacade() {
        return itemFeeFacade;
    }

    public void setItemFeeFacade(ItemFeeFacade itemFeeFacade) {
        this.itemFeeFacade = itemFeeFacade;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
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

    public BillSearch getBillSearch() {
        return billSearch;
    }

    public void setBillSearch(BillSearch billSearch) {
        this.billSearch = billSearch;
    }

    public Bill getBatchBill() {
        return batchBill;
    }

    public void setBatchBill(Bill batchBill) {
        this.batchBill = batchBill;
    }

    public EncounterComponentFacade getEncounterComponentFacade() {
        return encounterComponentFacade;
    }

    public void setEncounterComponentFacade(EncounterComponentFacade encounterComponentFacade) {
        this.encounterComponentFacade = encounterComponentFacade;
    }

    public Doctor getReferredBy() {
        return referredBy;
    }

    public void setReferredBy(Doctor referredBy) {
        this.referredBy = referredBy;
    }

    public String getStickerPrinterString() {
        return stickerPrinterString;
    }

    public void setStickerPrinterString(String stickerPrinterString) {
        this.stickerPrinterString = stickerPrinterString;
    }

    public List<InvestigationTubeSticker> getStickers() {
        return stickers;
    }

    public void setStickers(List<InvestigationTubeSticker> stickers) {
        this.stickers = stickers;
    }

    public List<ItemLight> getInwardItems() {
        if (inwardItems == null) {
            inwardItems = fillInwardItems();
        }
        return inwardItems;
    }

    public void reloadItemLights() {
        itemApplicationController.reloadItems();
        itemController.reloadItems();
        // Force the inward item list (with its fee-based prices) to rebuild
        inwardItem = null;
        getInwardItem();
    }

    public void setInwardItems(List<ItemLight> inwardItems) {
        this.inwardItems = inwardItems;
    }

    public int getEntriesIndex() {
        return entriesIndex;
    }

    public void setEntriesIndex(int entriesIndex) {
        this.entriesIndex = entriesIndex;
    }

    public List<ItemLight> getInwardItem() {
        if (inwardItem == null || !Objects.equals(inwardItemCacheKey, patientEncounter)) {
            inwardItem = fillInwardItem();
            inwardItemCacheKey = patientEncounter;
        }
        return inwardItem;
    }

    public void setInwardItem(List<ItemLight> inwardItem) {
        this.inwardItem = inwardItem;
    }

    public List<ItemLight> getDepartmentInwardItems() {
        getInwardItem();
        departmentInwardItems = filterItemLightesByDepartment(getInwardItem(), getSelectedInwardItemDepartment());
        return departmentInwardItems;
    }

    public void setDepartmentInwardItems(List<ItemLight> departmentInwardItems) {
        this.departmentInwardItems = departmentInwardItems;
    }

    public Department getSelectedInwardItemDepartment() {
        if (selectedInwardItemDepartment == null) {
            if (inwardItemDepartments != null && !inwardItemDepartments.isEmpty()) {
                selectedInwardItemDepartment = inwardItemDepartments.get(0);
            }
        }
        return selectedInwardItemDepartment;
    }

    public void setSelectedInwardItemDepartment(Department selectedInwardItemDepartment) {
        this.selectedInwardItemDepartment = selectedInwardItemDepartment;
    }

    public List<Department> getInwardItemDepartments() {
        if (inwardItemDepartments == null) {
            getInwardItem();
        }
        return inwardItemDepartments;
    }

    public void setInwardItemDepartments(List<Department> inwardItemDepartments) {
        this.inwardItemDepartments = inwardItemDepartments;
    }

    public double getMarginTotal() {
        return marginTotal;
    }

    public void setMarginTotal(double marginTotal) {
        this.marginTotal = marginTotal;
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

    public Double getCurrentBillItemQty() {
        return currentBillItemQty;
    }

    public void setCurrentBillItemQty(Double currentBillItemQty) {
        this.currentBillItemQty = currentBillItemQty;
    }
}
