package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.adapters.out.legacy.bean.cashTransaction.DrawerController;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.ConfigOptionController;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithMultiplePayments;
import com.divudi.adapters.out.legacy.bean.common.ControllerWithPatient;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.bean.common.PatientDepositController;
import com.divudi.adapters.out.legacy.bean.common.PriceMatrixController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.domain.core.data.BooleanMessage;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.adapters.out.legacy.core.data.dataStructure.ComponentDetail;
import com.divudi.adapters.out.legacy.core.data.dataStructure.PaymentMethodData;
import com.divudi.domain.core.data.dto.BillItemData;
import com.divudi.domain.core.data.dto.PrintBillData;
import com.divudi.domain.core.data.dto.PrintBillData.PaymentLine;
import com.divudi.core.data.dto.StockDTO;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.PatientDeposit;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.PaymentScheme;
import com.divudi.core.entity.PreBill;
import com.divudi.core.entity.Staff;
import com.divudi.core.entity.clinical.ClinicalFindingValue;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import com.divudi.adapters.out.legacy.core.facade.ItemBatchFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientFacade;
import com.divudi.adapters.out.legacy.core.facade.PersonFacade;
import com.divudi.adapters.out.legacy.core.facade.StockFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.ejb.PharmacyService;
import com.divudi.adapters.out.legacy.service.DiscountSchemeValidationService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.text.DecimalFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: nativeSqlService: target_not_managed)
// TODO(field: ejb_reference_not_carried: pharmacySubstituteService: target_not_managed)
@Named
@SessionScope
public class RetailSaleNativeSqlController3 implements Serializable, ControllerWithPatient, ControllerWithMultiplePayments {

    private static final Logger LOGGER = Logger.getLogger(RetailSaleNativeSqlController3.class.getName());

    private final SessionController sessionController;

    private final DrawerController drawerController;

    private final ConfigOptionApplicationController configOptionApplicationController;

    private final ConfigOptionController configOptionController;

    private final PriceMatrixController priceMatrixController;

    private final PatientDepositController patientDepositController;

    private final PageMetadataRegistry pageMetadataRegistry;

    @Autowired
    @Lazy
    private StockFacade stockFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private ItemBatchFacade itemBatchFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberGenerator;

    @Autowired
    @Lazy
    private PharmacyService pharmacyService;

    @Autowired
    @Lazy
    private com.divudi.adapters.out.legacy.service.PaymentService paymentService;

    @Autowired
    @Lazy
    private DiscountSchemeValidationService discountSchemeValidationService;

    @Autowired
    @Lazy
    private PatientFacade patientFacade;

    @Autowired
    @Lazy
    private PersonFacade personFacade;

    private Patient patient;

    private Bill preBill;

    private PrintBillData printBill;

    private List<BillItemData> printBillItems;

    private BillItem billItem;

    private Integer intQty;

    private String stockShortageMessage;

    private StockDTO stockDto;

    private Long selectedStockId;

    private List<StockDTO> lastAutocompleteResults;

    private List<BillItemData> billItemDataList;

    private boolean billPreview = false;

    private boolean billSettlingStarted = false;

    private boolean patientDetailsEditable = false;

    private String comment = "";

    private double cashPaid;

    private double balance;

    private PaymentMethod paymentMethod = PaymentMethod.Cash;

    private PaymentScheme paymentScheme;

    private PaymentMethodData paymentMethodData;

    private Staff toStaff;

    private Institution toInstitution;

    private List<ClinicalFindingValue> allergyListOfPatient;

    private BillItemData itemDataForSubstitution;

    private com.divudi.core.data.dto.StockDTO selectedSubstituteStock;

    private List<com.divudi.core.data.dto.StockDTO> substituteStocks;

    public RetailSaleNativeSqlController3(SessionController sessionController, DrawerController drawerController, ConfigOptionApplicationController configOptionApplicationController, ConfigOptionController configOptionController, PriceMatrixController priceMatrixController, PatientDepositController patientDepositController, PageMetadataRegistry pageMetadataRegistry) {
        this.sessionController = sessionController;
        this.drawerController = drawerController;
        this.configOptionApplicationController = configOptionApplicationController;
        this.configOptionController = configOptionController;
        this.priceMatrixController = priceMatrixController;
        this.patientDepositController = patientDepositController;
        this.pageMetadataRegistry = pageMetadataRegistry;
    }
    // TODO(methods_dropped_legacy_signature: onEdit, onEditCancel, handleSelect)

    @PostConstruct
    public void init() {
        registerPageMetadata();
        resetAll();
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata("pharmacy/pharmacy_bill_retail_sale_native_3", "Pharmacy Retail Sale (Native) — Counter 3", "Pharmacy retail sale billing interface using the native SQL workflow", "RetailSaleNativeSqlController3");
        metadata.addConfigOption(new ConfigOptionInfo("Medicine Identification Codes Used", "Enables medicine identification code lookup during item search", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Bill Support for Native Printers", "Enables native printer support for pharmacy bill printing", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Bill is PosHeaderPaper", "Prints the retail sale bill on POS paper with a header section", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Bill Paper is Custom 2", "Prints the retail sale bill using custom paper format 2", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Bill Paper is Custom 3", "Prints the retail sale bill using custom paper format 3", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Bill Paper is FiveFive Paper without Blank Space for Header", "Prints the retail sale bill on Five-Five paper without a blank header space", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Bill Paper is POS Paper", "Prints the retail sale bill on standard POS paper", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Bill Paper is POS Paper Custom 1", "Prints the retail sale bill on POS paper using custom format 1", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Retail Sale Bill Paper is POS paper with header", "Prints the retail sale bill on POS paper with a header line", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Show alternative medicines available during retail sale", "Displays alternative/substitute medicines available while entering a retail sale", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to configuration interface", "Controls visibility of the Config button"));
        metadata.addPrivilege(new PrivilegeInfo("ChangeReceiptPrintingPaperTypes", "Access to receipt printing configuration settings", "Controls visibility of the Settings button in print preview"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacySale", "Permission to access and perform pharmacy retail sale billing"));
        pageMetadataRegistry.registerPage(metadata);
    }

    public String pharmacyRetailSaleNative() {
        resetAll();
        billSettlingStarted = false;
        return "/pharmacy/pharmacy_bill_retail_sale_native_3?faces-redirect=true";
    }

    public String switchToThisSaleWindow() {
        billSettlingStarted = false;
        return "/pharmacy/pharmacy_bill_retail_sale_native_3?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:nativeSqlService)
    @SuppressWarnings(value = "unchecked")
    public String viewByBillId(Long billId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for viewByBillId — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:settle)
    public String settleBillWithPay() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleBillWithPay — see lower::lir's module docs");
    }

    private void savePatientIfNeeded() {
        try {
            if (patient == null) {
                return;
            }
            if (patient.getPerson() != null) {
                patient.setMobileNumberStringTransient(patient.getMobileNumberStringTransient());
                patient.setPhoneNumberStringTransient(patient.getPhoneNumberStringTransient());
            }
            if (patient.getId() == null) {
                // Patient.person is cascade = ALL, so creating the patient also saves its person.
                // Persisting the person separately wrote a second, unreferenced PERSON row (#23900).
                patientFacade.create(patient);
            } else {
                if (patient.getPerson() != null) {
                    personFacade.edit(patient.getPerson());
                }
                patientFacade.edit(patient);
            }
        } catch (Exception e) {
            LOGGER.log(Level.WARNING, "Could not save patient", e);
        }
    }

    private PreBill buildPreBill() {
        String billNo = generateBillNumber();

        double netTot = 0.0;
        double grossTot = 0.0;
        double discountTot = 0.0;
        for (BillItemData bid : billItemDataList) {
            netTot += Math.abs(bid.getNetValue());
            grossTot += Math.abs(bid.getGrossValue());
            discountTot += bid.getDiscountValue();
        }

        PreBill pb = new PreBill();
        pb.setBillType(BillType.PharmacyPre);
        pb.setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE);
        pb.setInsId(billNo);
        pb.setDeptId(billNo);
        pb.setDepartment(sessionController.getLoggedUser().getDepartment());
        pb.setInstitution(sessionController.getLoggedUser().getDepartment().getInstitution());
        pb.setPatient(patient);
        pb.setFromDepartment(sessionController.getLoggedUser().getDepartment());
        pb.setFromInstitution(sessionController.getLoggedUser().getDepartment().getInstitution());
        pb.setBillDate(new Date());
        pb.setBillTime(new Date());
        pb.setCreatedAt(Calendar.getInstance().getTime());
        pb.setCreater(sessionController.getLoggedUser());
        pb.setComments(comment);
        pb.setPaymentMethod(paymentMethod);
        pb.setPaymentScheme(paymentScheme);
        pb.setTotal(grossTot);
        pb.setNetTotal(netTot);
        pb.setGrantTotal(grossTot);
        pb.setDiscount(discountTot);
        if (paymentMethod == PaymentMethod.Credit || paymentMethod == PaymentMethod.Staff) {
            pb.setBalance(netTot);
            pb.setPaidAmount(0.0);
        } else {
            pb.setBalance(0.0);
            pb.setPaidAmount(netTot);
        }

        if (getPreBill().getReferredBy() != null) {
            pb.setReferredBy(getPreBill().getReferredBy());
        }
        return pb;
    }

    private BilledBill buildSaleBill(PreBill pb) {
        BilledBill sb = new BilledBill();
        sb.setBillType(BillType.PharmacySale);
        sb.setBillTypeAtomic(BillTypeAtomic.PHARMACY_RETAIL_SALE);
        sb.setInsId(pb.getInsId());
        sb.setDeptId(pb.getDeptId());
        sb.setDepartment(pb.getDepartment());
        sb.setInstitution(pb.getInstitution());
        sb.setPatient(pb.getPatient());
        sb.setFromDepartment(pb.getFromDepartment());
        sb.setFromInstitution(pb.getFromInstitution());
        sb.setBillDate(pb.getBillDate());
        sb.setBillTime(pb.getBillTime());
        sb.setCreatedAt(pb.getCreatedAt());
        sb.setCreater(pb.getCreater());
        sb.setComments(pb.getComments());
        sb.setCashPaid(cashPaid);
        sb.setPaymentMethod(paymentMethod);
        sb.setPaymentScheme(paymentScheme);
        sb.setTotal(pb.getTotal());
        sb.setNetTotal(pb.getNetTotal());
        sb.setGrantTotal(pb.getGrantTotal());
        sb.setBalance(paymentMethod == PaymentMethod.Credit ? pb.getNetTotal() : 0.0);
        sb.setPaidAmount(paymentMethod == PaymentMethod.Credit ? 0.0 : pb.getNetTotal());
        sb.setReferredBy(pb.getReferredBy());

        if (paymentMethod == PaymentMethod.Credit && getPaymentMethodData().getCredit().getInstitution() != null) {
            sb.setToInstitution(getPaymentMethodData().getCredit().getInstitution());
            sb.setCreditCompany(getPaymentMethodData().getCredit().getInstitution());
        }
        if ((paymentMethod == PaymentMethod.Staff || paymentMethod == PaymentMethod.Staff_Welfare)
                && toStaff != null) {
            sb.setToStaff(toStaff);
        }
        return sb;
    }

    private String generateBillNumber() {
        if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Sale Pre Bill - Prefix + Department Code + Institution Code + Year + Yearly Number", false)) {
            return billNumberGenerator.departmentBillNumberGeneratorYearlyWithPrefixDeptInsYearCount(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE);
        } else {
            if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Sale Pre Bill - Prefix + Institution Code + Department Code + Year + Yearly Number", false)) {
                return billNumberGenerator.departmentBillNumberGeneratorYearlyWithPrefixInsDeptYearCount(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE);
            } else {
                if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Sale Pre Bill - Prefix + Institution Code + Year + Yearly Number", false)) {
                    return billNumberGenerator.institutionBillNumberGeneratorYearlyWithPrefixInsYearCount(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE);
                }
            }
        }
        return billNumberGenerator.departmentBillNumberGeneratorYearly(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_RETAIL_SALE_PRE);
    }

    private void buildPrintBill(Bill bill) {
        PrintBillData pbd = new PrintBillData();

        // Department / institution header
        Department dept = sessionController.getLoggedUser().getDepartment();
        pbd.setDepartmentName(dept.getName());
        pbd.setDepartmentPrintingName(dept.getPrintingName() != null ? dept.getPrintingName() : dept.getName());
        pbd.setDepartmentTelephone1(dept.getTelephone1());
        pbd.setDepartmentAddress(dept.getAddress());
        if (dept.getInstitution() != null) {
            pbd.setInstitutionName(dept.getInstitution().getName());
            pbd.setInstitutionAddress(dept.getInstitution().getAddress());
            pbd.setInstitutionEmail(dept.getInstitution().getEmail());
            pbd.setInstitutionWeb(dept.getInstitution().getWeb());
        }

        // Bill identity
        pbd.setBillNo(bill.getDeptId());
        pbd.setCreatedAt(bill.getCreatedAt());
        if (bill.getCreater() != null) {
            pbd.setCreatorName(bill.getCreater().getName());
        }

        // Patient
        if (patient != null && patient.getPerson() != null) {
            pbd.setPatientName(patient.getPerson().getNameWithTitle());
            pbd.setPatientPhone(patient.getPerson().getPhone());
            pbd.setPatientPhn(patient.getPhn());
        }

        // Payment
        pbd.setPaymentMethodLabel(paymentMethod != null ? paymentMethod.getLabel() : "");
        if (paymentMethod == PaymentMethod.MultiplePaymentMethods) {
            pbd.setPayments(buildPrintPaymentLines());
        }
        if (paymentScheme != null) {
            pbd.setPaymentSchemePrintingName(
                    paymentScheme.getPrintingName() != null ? paymentScheme.getPrintingName() : paymentScheme.getName());
        }
        pbd.setComment(comment);

        // Targets for credit/staff/dept bills
        if (toStaff != null && toStaff.getPerson() != null) {
            pbd.setToStaffName(toStaff.getPerson().getNameWithTitle());
        }
        if (paymentMethod == PaymentMethod.Credit
                && getPaymentMethodData().getCredit().getInstitution() != null) {
            pbd.setToInstitutionName(getPaymentMethodData().getCredit().getInstitution().getName());
        }

        // Totals
        double grossTot = 0.0;
        double discTot  = 0.0;
        double netTot   = 0.0;
        for (BillItemData bid : billItemDataList) {
            grossTot += Math.abs(bid.getGrossValue());
            discTot  += bid.getDiscountValue();
            netTot   += Math.abs(bid.getNetValue());
        }
        pbd.setTotal(grossTot);
        pbd.setDiscount(discTot);
        pbd.setNetTotal(netTot);
        pbd.setDiscountPercentPharmacy(grossTot > 0 ? (discTot / grossTot) * 100.0 : 0.0);
        // For Multiple Payment Methods the Tendered field is not used; the amount
        // paid is the sum of the entered components. Show that (and a zero
        // balance) instead of the unused single cashPaid (which is 0.0).
        double tendered = cashPaid;
        double printedBalance = tendered - netTot;
        if (paymentMethod == PaymentMethod.MultiplePaymentMethods) {
            tendered = 0.0;
            for (PrintBillData.PaymentLine line : pbd.getPayments()) {
                tendered += line.getValue();
            }
            // settle accepts the split when it is within 1.0 of the net total
            // (validateMultiplePaymentsFailed); clamp the printed balance to zero
            // within the same tolerance so an already-settled bill never shows a
            // residual balance.
            printedBalance = tendered - netTot;
            if (Math.abs(printedBalance) <= 1.0) {
                printedBalance = 0.0;
            }
        }
        pbd.setCashPaid(tendered);
        pbd.setBalance(printedBalance);

        printBill = pbd;

        List<BillItemData> printCopy = new ArrayList<>();
        for (BillItemData src : billItemDataList) {
            BillItemData p = new BillItemData();
            p.setItemId(src.getItemId());
            p.setItemName(src.getItemName());
            p.setQty(Math.abs(src.getQty()));
            p.setRate(src.getRate());
            p.setNetRate(src.getNetRate());
            p.setNetValue(Math.abs(src.getNetValue()));
            p.setGrossValue(Math.abs(src.getGrossValue()));
            p.setDoe(src.getDoe());
            printCopy.add(p);
        }
        printBillItems = printCopy;
    }

    private List<PrintBillData.PaymentLine> buildPrintPaymentLines() {
        List<PrintBillData.PaymentLine> lines = new ArrayList<>();
        if (getPaymentMethodData().getPaymentMethodMultiple() == null
                || getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() == null) {
            return lines;
        }
        for (ComponentDetail cd : getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
            if (cd == null || cd.getPaymentMethod() == null || cd.getPaymentMethodData() == null) {
                continue;
            }
            PaymentMethodData cpmd = cd.getPaymentMethodData();
            double value = 0.0;
            String reference = "";
            switch (cd.getPaymentMethod()) {
                case Cash:
                    value = cpmd.getCash().getTotalValue();
                    break;
                case Card:
                    value = cpmd.getCreditCard().getTotalValue();
                    reference = cpmd.getCreditCard().getNo();
                    break;
                case Cheque:
                    value = cpmd.getCheque().getTotalValue();
                    reference = cpmd.getCheque().getNo();
                    break;
                case ewallet:
                    value = cpmd.getEwallet().getTotalValue();
                    reference = cpmd.getEwallet().getReferenceNo();
                    break;
                case Slip:
                    value = cpmd.getSlip().getTotalValue();
                    reference = cpmd.getSlip().getReferenceNo();
                    break;
                case OnlineSettlement:
                    value = cpmd.getOnlineSettlement().getTotalValue();
                    reference = cpmd.getOnlineSettlement().getReferenceNo();
                    break;
                case IOU:
                    value = cpmd.getIou().getTotalValue();
                    reference = cpmd.getIou().getReferenceNo();
                    break;
                case Credit:
                    value = cpmd.getCredit().getTotalValue();
                    reference = cpmd.getCredit().getReferenceNo();
                    break;
                case PatientDeposit:
                    value = cpmd.getPatient_deposit().getTotalValue();
                    break;
                case Staff:
                    value = cpmd.getStaffCredit().getTotalValue();
                    break;
                case Staff_Welfare:
                    value = cpmd.getStaffWelfare().getTotalValue();
                    break;
                default:
                    break;
            }
            if (value <= 0.0) {
                continue;
            }
            lines.add(new PrintBillData.PaymentLine(
                    cd.getPaymentMethod().getLabel(), value, reference == null ? "" : reference));
        }
        return lines;
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:ajax.addCallbackParam)
    public void addBillItem() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addBillItem — see lower::lir's module docs");
    }

    private boolean isStockAlreadyOnBill(Long stockId) {
        if (billItemDataList == null || stockId == null) {
            return false;
        }
        for (BillItemData existing : billItemDataList) {
            if (stockId.equals(existing.getStockId())) {
                return true;
            }
        }
        return false;
    }

    private void addBillItemLineForStock(StockDTO stk, double qty) {
        double[] batchRates = fetchBatchRates(stk.getItemBatchId());
        double batchRetailRate    = batchRates[0];
        double batchPurchaseRate  = batchRates[1];
        double batchWholesaleRate = batchRates[2];
        Double batchCostRate      = batchRates[3] > 0 ? batchRates[3] : null;

        long ampItemId = resolveAmpItemId(stk.getItemId());

        BillItemData bid = new BillItemData();
        bid.setItemId(stk.getItemId());
        bid.setItemName(stk.getItemName());
        bid.setAmpItemId(ampItemId);
        bid.setStockId(stk.getId());
        bid.setItemBatchId(stk.getItemBatchId());
        bid.setQty(qty);
        bid.setPbiQty(-Math.abs(qty));
        bid.setFreeQty(0.0);
        bid.setRetailRate(stk.getRetailRate() != null ? stk.getRetailRate() : 0.0);
        bid.setPurchaseRate(batchPurchaseRate);
        bid.setWholesaleRate(batchWholesaleRate);
        bid.setCostRate(batchCostRate != null ? batchCostRate : batchPurchaseRate);
        bid.setBatchRetailRate(batchRetailRate);
        bid.setBatchPurchaseRate(batchPurchaseRate);
        bid.setBatchWholesaleRate(batchWholesaleRate);
        bid.setBatchCostRate(batchCostRate);
        bid.setDoe(stk.getDateOfExpire());
        bid.setDescription(stk.getItemName());
        bid.setCreatedAt(new Date());
        bid.setCreaterId(sessionController.getLoggedUser().getId());

        double lineRetailRate = stk.getRetailRate() != null ? stk.getRetailRate() : 0.0;
        double grossValue = lineRetailRate * qty;
        double discountPct = 0.0;
        double discountValue = 0.0;
        try {
            Item itemRef = itemFacade.find(stk.getItemId());
            if (Boolean.TRUE.equals(itemRef.isDiscountAllowed())) {
                Double pct = priceMatrixController.getPaymentSchemeDiscountPercent(
                        paymentMethod, paymentScheme, sessionController.getDepartment(), itemRef);
                discountPct = pct != null ? pct : 0.0;
                discountValue = (discountPct / 100.0) * grossValue;
            }
        } catch (Exception e) {
            LOGGER.log(Level.WARNING, "Discount lookup failed for item {0}: {1}",
                    new Object[]{stk.getItemId(), e.getMessage()});
        }
        double netValue = grossValue - discountValue;
        double netRate = qty > 0 ? netValue / qty : lineRetailRate;

        bid.setRate(lineRetailRate);
        bid.setNetRate(netRate);
        bid.setDiscountPercent(discountPct);
        bid.setDiscountValue(discountValue);
        bid.setMarginValue(0.0);
        bid.setNetValue(-netValue);
        bid.setGrossValue(-grossValue);

        if (billItemDataList == null) {
            billItemDataList = new ArrayList<>();
        }
        billItemDataList.add(bid);
    }

    private List<StockDTO> findNextAvailableStockDtos(Long itemId, Long excludeStockId) {
        if (itemId == null) {
            return new ArrayList<>();
        }
        Map<String, Object> params = new HashMap<>();
        params.put("itemId", itemId);
        params.put("department", sessionController.getDepartment());
        params.put("stockMin", 0.0);
        params.put("excludeStockId", excludeStockId != null ? excludeStockId : -1L);
        params.put("now", CommonFunctions.getCurrentDateTime());

        String jpql = "SELECT NEW com.divudi.core.data.dto.StockDTO("
                + "s.id, s.itemBatch.id, s.itemBatch.item.id, s.itemBatch.item.name, s.itemBatch.item.code, "
                + "s.itemBatch.item.name, s.itemBatch.retailsaleRate, s.stock, s.itemBatch.dateOfExpire) "
                + "FROM Stock s "
                + "WHERE s.itemBatch.item.id = :itemId "
                + "AND s.department = :department "
                + "AND s.stock > :stockMin "
                + "AND s.id <> :excludeStockId "
                + "AND s.itemBatch.dateOfExpire > :now "
                + "ORDER BY s.itemBatch.dateOfExpire";

        List<StockDTO> result = (List<StockDTO>) stockFacade.findLightsByJpql(
                jpql, params, TemporalType.TIMESTAMP);
        return result != null ? result : new ArrayList<>();
    }

    private double[] fetchBatchRates(Long itemBatchId) {
        if (itemBatchId == null) {
            return new double[]{0, 0, 0, 0};
        }
        Map<String, Object> params = new HashMap<>();
        params.put("id", itemBatchId);
        String jpql = "SELECT ib.retailsaleRate, ib.purcahseRate, ib.wholesaleRate, COALESCE(ib.costRate, 0) "
                + "FROM ItemBatch ib WHERE ib.id = :id";
        try {
            Object[] row = (Object[]) itemBatchFacade.findLightsByJpql(jpql, params, TemporalType.DATE, 1)
                    .stream().findFirst().orElse(null);
            if (row == null) return new double[]{0, 0, 0, 0};
            return new double[]{toDouble(row[0]), toDouble(row[1]), toDouble(row[2]), toDouble(row[3])};
        } catch (Exception e) {
            LOGGER.log(Level.WARNING, "Could not fetch batch rates for itemBatchId={0}", itemBatchId);
            return new double[]{0, 0, 0, 0};
        }
    }

    private Double fetchCurrentStockQty(Long stockId) {
        if (stockId == null) {
            return null;
        }
        Map<String, Object> params = new HashMap<>();
        params.put("id", stockId);
        List<?> result = stockFacade.findLightsByJpql("SELECT s.stock FROM Stock s WHERE s.id = :id", params, TemporalType.DATE, 1);
        if (((result == null) || result.isEmpty()) || (result.get(0) == null)) {
            return null;
        }
        return ((Number) (result.get(0))).doubleValue();
    }

    private long resolveAmpItemId(Long itemId) {
        if (itemId == null) return 0L;
        try {
            Map<String, Object> params = new HashMap<>();
            params.put("id", itemId);
            List<?> result = itemFacade.findLightsByJpql(
                    "SELECT i.amp.id FROM Item i WHERE i.id = :id AND TYPE(i) = Ampp",
                    params, TemporalType.DATE, 1);
            if (result != null && !result.isEmpty() && result.get(0) != null) {
                return ((Number) result.get(0)).longValue();
            }
            return itemId;
        } catch (Exception e) {
            LOGGER.log(Level.WARNING, "Could not resolve AMP for itemId={0}", itemId);
            return itemId;
        }
    }

    private static double toDouble(Object o) {
        return o == null ? 0.0 : ((Number) o).doubleValue();
    }

    // onEdit() not reproduced: its real signature needs org.primefaces.event.RowEditEvent — no equivalent in the target stack.

    // onEditCancel() not reproduced: its real signature needs org.primefaces.event.RowEditEvent — no equivalent in the target stack.

    public void removeBillItem(BillItemData bid) {
        if (billItemDataList != null) {
            billItemDataList.remove(bid);
        }
        calTotal();
    }

    public List<StockDTO> completeAvailableStockOptimizedDto(String qry) {
        if (qry == null || qry.trim().isEmpty()) {
            lastAutocompleteResults = new ArrayList<>();
            return lastAutocompleteResults;
        }
        qry = qry.replaceAll("[\\n\\r]", "").trim();

        Department department = sessionController.getLoggedUser().getDepartment();
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("department", department);
        parameters.put("stockMin", 0.0);
        parameters.put("query", "%" + qry + "%");

        boolean searchByItemCode = configOptionApplicationController.getBooleanValueByKey(
                "Enable search medicines by item code", true);
        boolean searchByBarcode = qry.length() > 6
                ? configOptionApplicationController.getBooleanValueByKey("Enable search medicines by barcode", true)
                : configOptionApplicationController.getBooleanValueByKey("Enable search medicines by barcode", false);
        boolean searchByGeneric = configOptionApplicationController.getBooleanValueByKey(
                "Enable search medicines by generic name(VMP)", false);

        StringBuilder sql = new StringBuilder(
                "SELECT NEW com.divudi.core.data.dto.StockDTO("
                + "i.id, i.itemBatch.id, i.itemBatch.item.id, i.itemBatch.item.name, i.itemBatch.item.code, "
                + "i.itemBatch.item.name, i.itemBatch.retailsaleRate, i.stock, i.itemBatch.dateOfExpire) "
                + "FROM Stock i "
                + "WHERE i.stock > :stockMin "
                + "AND i.department = :department "
                + "AND (i.itemBatch.item.name LIKE :query ");

        if (searchByItemCode) {
            sql.append("OR i.itemBatch.item.code LIKE :query ");
        }
        if (searchByBarcode) {
            sql.append("OR i.itemBatch.item.barcode = :query ");
        }
        if (searchByGeneric) {
            sql.append("OR i.itemBatch.item.vmp.vtm.name LIKE :query ");
        }
        sql.append(") ORDER BY i.itemBatch.item.name, i.itemBatch.dateOfExpire");

        Integer configuredMaxResult = configOptionApplicationController.getIntegerValueByKey(
                "Pharmacy Retail Sale - Medicine Autocomplete Max Results", 20);
        int maxResult = configuredMaxResult == null || configuredMaxResult < 1
                ? 20
                : configuredMaxResult;

        lastAutocompleteResults = (List<StockDTO>) stockFacade.findLightsByJpql(
                sql.toString(), parameters, TemporalType.TIMESTAMP, maxResult);
        if (lastAutocompleteResults == null) {
            lastAutocompleteResults = new ArrayList<>();
        }
        if (configOptionApplicationController.getBooleanValueByKey(
                "Pharmacy Retail Sale - Show Total AMP Stock in Autocomplete", false)) {
            populateTotalStockQty(lastAutocompleteResults, department);
        }
        return lastAutocompleteResults;
    }

    private void populateTotalStockQty(List<StockDTO> stocks, Department department) {
        if (stocks == null || stocks.isEmpty()) {
            return;
        }
        List<Long> itemIds = new ArrayList<>();
        for (StockDTO dto : stocks) {
            Long itemId = dto.getItemId();
            if (itemId != null && !itemIds.contains(itemId)) {
                itemIds.add(itemId);
            }
        }
        if (itemIds.isEmpty()) {
            return;
        }

        Map<String, Object> params = new HashMap<>();
        params.put("itemIds", itemIds);
        params.put("department", department);
        String jpql = "SELECT s.itemBatch.item.id, SUM(s.stock) FROM Stock s "
                + "WHERE s.itemBatch.item.id IN :itemIds AND s.department = :department "
                + "GROUP BY s.itemBatch.item.id";
        List<Object[]> rows = stockFacade.findAggregates(jpql, params);
        if (rows == null || rows.isEmpty()) {
            return;
        }

        Map<Long, Double> totals = new HashMap<>();
        for (Object[] row : rows) {
            if (row == null || row.length < 2 || row[0] == null || row[1] == null) {
                continue;
            }
            Long itemId = ((Number) row[0]).longValue();
            Double totalStock = ((Number) row[1]).doubleValue();
            totals.put(itemId, totalStock);
        }

        for (StockDTO dto : stocks) {
            dto.setTotalStockQty(totals.get(dto.getItemId()));
        }
    }

    // handleSelect() not reproduced: its real signature needs org.primefaces.event.SelectEvent — no equivalent in the target stack.

    public void calTotal() {
        double netTot = 0.0;
        double grossTot = 0.0;
        double discountTot = 0.0;
        if (billItemDataList != null) {
            for (BillItemData bid : billItemDataList) {
                netTot += Math.abs(bid.getNetValue());
                grossTot += Math.abs(bid.getGrossValue());
                discountTot += bid.getDiscountValue();
            }
        }
        getPreBill().setNetTotal(netTot);
        getPreBill().setTotal(grossTot);
        getPreBill().setGrantTotal(grossTot);
        getPreBill().setDiscount(discountTot);
        balance = cashPaid - netTot;
    }

    @Override
    public void listnerForPaymentMethodChange() {
        recalculateDiscountsForAll();
        calTotal();
    }

    // TODO(body: body_reaches_dropped_member:pharmacySubstituteService)
    public void prepareSubstitute(BillItemData bid) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for prepareSubstitute — see lower::lir's module docs");
    }

    public void replaceSelectedSubstitute() {
        if (itemDataForSubstitution == null || selectedSubstituteStock == null
                || selectedSubstituteStock.getStockId() == null) {
            JsfUtil.addErrorMessage("Please select a substitute stock.");
            return;
        }

        com.divudi.core.data.dto.StockDTO sub = selectedSubstituteStock;
        BillItemData bid = itemDataForSubstitution;

        // Same quantity as the line being substituted. All rate/batch fields come
        // from the single native lookup already on the DTO - no extra queries.
        double qty = Math.abs(bid.getQty());

        double batchRetailRate = sub.getRetailRate() != null ? sub.getRetailRate() : 0.0;
        double batchPurchaseRate = sub.getPurchaseRate() != null ? sub.getPurchaseRate() : 0.0;
        double batchWholesaleRate = sub.getWholesaleRate() != null ? sub.getWholesaleRate() : 0.0;
        Double batchCostRate = (sub.getCostRate() != null && sub.getCostRate() > 0) ? sub.getCostRate() : null;

        long ampItemId = resolveAmpItemId(sub.getItemId());

        bid.setItemId(sub.getItemId());
        bid.setItemName(sub.getItemName());
        bid.setAmpItemId(ampItemId);
        bid.setStockId(sub.getStockId());
        bid.setItemBatchId(sub.getItemBatchId());
        bid.setPbiQty(-Math.abs(qty));
        bid.setRetailRate(batchRetailRate);
        bid.setPurchaseRate(batchPurchaseRate);
        bid.setWholesaleRate(batchWholesaleRate);
        bid.setCostRate(batchCostRate != null ? batchCostRate : batchPurchaseRate);
        bid.setBatchRetailRate(batchRetailRate);
        bid.setBatchPurchaseRate(batchPurchaseRate);
        bid.setBatchWholesaleRate(batchWholesaleRate);
        bid.setBatchCostRate(batchCostRate);
        bid.setDoe(sub.getDateOfExpire());
        bid.setDescription(sub.getItemName());

        double lineRetailRate = batchRetailRate;
        double grossValue = lineRetailRate * qty;
        double discountPct = 0.0;
        double discountValue = 0.0;
        try {
            Item substituteItem = itemFacade.find(sub.getItemId());
            if (substituteItem != null && Boolean.TRUE.equals(substituteItem.isDiscountAllowed())) {
                Double pct = priceMatrixController.getPaymentSchemeDiscountPercent(
                        paymentMethod, paymentScheme, sessionController.getDepartment(), substituteItem);
                discountPct = pct != null ? pct : 0.0;
                discountValue = (discountPct / 100.0) * grossValue;
            }
        } catch (Exception e) {
            LOGGER.log(Level.WARNING, "Discount lookup failed for substitute item {0}: {1}",
                    new Object[]{sub.getItemId(), e.getMessage()});
        }
        double netValue = grossValue - discountValue;
        double netRate = qty > 0 ? netValue / qty : lineRetailRate;

        bid.setRate(lineRetailRate);
        bid.setNetRate(netRate);
        bid.setDiscountPercent(discountPct);
        bid.setDiscountValue(discountValue);
        bid.setMarginValue(0.0);
        bid.setNetValue(-netValue);
        bid.setGrossValue(-grossValue);

        calTotal();
        JsfUtil.addSuccessMessage("Stock replaced successfully.");
    }

    public BillItemData getItemDataForSubstitution() {
        return itemDataForSubstitution;
    }

    public void setItemDataForSubstitution(BillItemData itemDataForSubstitution) {
        this.itemDataForSubstitution = itemDataForSubstitution;
    }

    public com.divudi.core.data.dto.StockDTO getSelectedSubstituteStock() {
        return selectedSubstituteStock;
    }

    public void setSelectedSubstituteStock(com.divudi.core.data.dto.StockDTO selectedSubstituteStock) {
        this.selectedSubstituteStock = selectedSubstituteStock;
    }

    public List<com.divudi.core.data.dto.StockDTO> getSubstituteStocks() {
        return substituteStocks;
    }

    public void setSubstituteStocks(List<com.divudi.core.data.dto.StockDTO> substituteStocks) {
        this.substituteStocks = substituteStocks;
    }

    public void recalculateDiscountsForAll() {
        if (billItemDataList == null || billItemDataList.isEmpty()) {
            return;
        }
        for (BillItemData bid : billItemDataList) {
            if (bid.getItemId() == null) continue;
            try {
                Item itemRef = itemFacade.find(bid.getItemId());
                if (itemRef == null) continue;
                double grossValue = Math.abs(bid.getGrossValue());
                double discountPct = 0.0;
                double discountValue = 0.0;
                if (Boolean.TRUE.equals(itemRef.isDiscountAllowed())) {
                    Double pct = priceMatrixController.getPaymentSchemeDiscountPercent(
                            paymentMethod, paymentScheme, sessionController.getDepartment(), itemRef);
                    discountPct = pct != null ? pct : 0.0;
                    discountValue = (discountPct / 100.0) * grossValue;
                }
                double netValue = grossValue - discountValue;
                double qty = Math.abs(bid.getQty());
                double netRate = qty > 0 ? netValue / qty : bid.getRate();
                bid.setDiscountPercent(discountPct);
                bid.setDiscountValue(discountValue);
                bid.setNetValue(-netValue);
                bid.setNetRate(netRate);
            } catch (Exception e) {
                LOGGER.log(Level.WARNING, "Discount recalc failed for itemId={0}: {1}",
                        new Object[]{bid.getItemId(), e.getMessage()});
            }
        }
    }

    public void calculateDobFromAge() {
        // Called from age year/month/day keyup events to recalculate DOB
        if (patient != null && patient.getPerson() != null) {
            patient.getPerson().calDobFromAge();
        }
    }

    public void calculateBillItemListner() {
        if (stockDto != null && intQty != null) {
            double rate = stockDto.getRetailRate() != null ? stockDto.getRetailRate() : 0.0;
            getBillItem().setRate(rate);
            getBillItem().setNetRate(rate);
            getBillItem().setNetValue(rate * intQty);
        }
    }

    public void resetAll() {
        patient = null;
        preBill = null;
        printBill = null;
        printBillItems = null;
        billItem = null;
        intQty = null;
        stockDto = null;
        selectedStockId = null;
        lastAutocompleteResults = null;
        billItemDataList = null;
        billPreview = false;
        billSettlingStarted = false;
        patientDetailsEditable = false;
        comment = "";
        cashPaid = 0.0;
        balance = 0.0;
        paymentMethod = PaymentMethod.Cash;
        paymentScheme = null;
        paymentMethodData = null;
        toStaff = null;
        toInstitution = null;
        allergyListOfPatient = null;
    }

    private void clearBill() {
        preBill = null;
        billItemDataList = null;
    }

    private void clearBillItem() {
        billItem = null;
        intQty = null;
        stockDto = null;
        selectedStockId = null;
        lastAutocompleteResults = null;
    }

    @Override
    public Patient getPatient() {
        if (patient == null) {
            patient = new Patient();
        }
        return patient;
    }

    @Override
    public void setPatient(Patient patient) {
        this.patient = patient;
        allergyListOfPatient = null;
        selectPaymentSchemeAsPerPatientMembership();
    }

    private void selectPaymentSchemeAsPerPatientMembership() {
        if (patient == null || patient.getPerson() == null) {
            return;
        }
        if (patient.getPerson().getMembershipScheme() == null) {
            paymentScheme = null;
        } else {
            paymentScheme = patient.getPerson().getMembershipScheme().getPaymentScheme();
        }
        listnerForPaymentMethodChange();
    }

    public Bill getPreBill() {
        if (preBill == null) {
            preBill = new Bill();
        }
        return preBill;
    }

    public void setPreBill(Bill preBill) {
        this.preBill = preBill;
    }

    public PrintBillData getPrintBill() {
        return printBill;
    }

    public List<BillItemData> getPrintBillItems() {
        return printBillItems;
    }

    public BillItem getBillItem() {
        if (billItem == null) {
            billItem = new BillItem();
            PharmaceuticalBillItem pbi = new PharmaceuticalBillItem();
            pbi.setBillItem(billItem);
            billItem.setPharmaceuticalBillItem(pbi);
        }
        return billItem;
    }

    public void setBillItem(BillItem billItem) {
        this.billItem = billItem;
    }

    public Integer getIntQty() {
        return intQty;
    }

    public void setIntQty(Integer intQty) {
        this.intQty = intQty;
    }

    public String getStockShortageMessage() {
        return stockShortageMessage;
    }

    public StockDTO getStockDto() {
        return stockDto;
    }

    public void setStockDto(StockDTO stockDto) {
        this.stockDto = stockDto;
        this.selectedStockId = stockDto != null ? stockDto.getId() : null;
    }

    public List<BillItemData> getBillItemDataList() {
        if (billItemDataList == null) {
            billItemDataList = new ArrayList<>();
        }
        return billItemDataList;
    }

    public void setBillItemDataList(List<BillItemData> billItemDataList) {
        this.billItemDataList = billItemDataList;
    }

    public boolean isBillPreview() {
        return billPreview;
    }

    public void setBillPreview(boolean billPreview) {
        this.billPreview = billPreview;
    }

    public boolean isBillSettlingStarted() {
        return billSettlingStarted;
    }

    @Override
    public boolean isPatientDetailsEditable() {
        return patientDetailsEditable;
    }

    @Override
    public void setPatientDetailsEditable(boolean patientDetailsEditable) {
        this.patientDetailsEditable = patientDetailsEditable;
    }

    @Override
    public void toggalePatientEditable() {
        patientDetailsEditable = !patientDetailsEditable;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public double getCashPaid() {
        return cashPaid;
    }

    public void setCashPaid(double cashPaid) {
        this.cashPaid = cashPaid;
        calTotal();
    }

    public double getBalance() {
        return balance;
    }

    @Override
    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    @Override
    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public PaymentScheme getPaymentScheme() {
        return paymentScheme;
    }

    public void setPaymentScheme(PaymentScheme paymentScheme) {
        this.paymentScheme = paymentScheme;
    }

    @Override
    public double calculatRemainForMultiplePaymentTotal() {
        if (paymentMethod == PaymentMethod.MultiplePaymentMethods) {
            double multiplePaymentMethodTotalValue = 0.0;
            for (ComponentDetail cd : getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
                if (cd == null) {
                    continue;
                }
                if (cd.getPaymentMethodData() != null && cd.getPaymentMethod() != null) {
                    // Only add the value from the selected payment method for this ComponentDetail
                    switch (cd.getPaymentMethod()) {
                        case Cash:
                            multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCash().getTotalValue();
                            break;
                        case Card:
                            multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCreditCard().getTotalValue();
                            break;
                        case Cheque:
                            multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCheque().getTotalValue();
                            break;
                        case ewallet:
                            multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getEwallet().getTotalValue();
                            break;
                        case PatientDeposit:
                            multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getPatient_deposit().getTotalValue();
                            break;
                        case Slip:
                            multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getSlip().getTotalValue();
                            break;
                        case Staff:
                            multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getStaffCredit().getTotalValue();
                            break;
                        case Staff_Welfare:
                            multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getStaffWelfare().getTotalValue();
                            break;
                        case Credit:
                            multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCredit().getTotalValue();
                            break;
                        case OnlineSettlement:
                            multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getOnlineSettlement().getTotalValue();
                            break;
                        case IOU:
                            multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getIou().getTotalValue();
                            break;
                        default:
                            break;
                    }
                }
            }
            return getPreBill().getNetTotal() - multiplePaymentMethodTotalValue;
        }
        return getPreBill().getTotal();
    }

    @Override
    public void recieveRemainAmountAutomatically() {
        double remainAmount = calculatRemainForMultiplePaymentTotal();
        // Already fully covered (or over-paid): do not auto-fill a negative
        // remaining amount into the last component, which would later persist a
        // negative Payment.paidValue and distort drawer/balance updates.
        if (remainAmount <= 0.0) {
            return;
        }
        if (paymentMethod == PaymentMethod.MultiplePaymentMethods) {
            int arrSize = getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().size();
            if (arrSize == 0) {
                return; // No payment methods added yet
            }
            ComponentDetail pm = getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().get(arrSize - 1);
            if (pm.getPaymentMethodData() == null) {
                return; // Payment method data not initialized
            }
            if (pm.getPaymentMethod() == PaymentMethod.Cash) {
                // Only set value automatically if not already set by user
                if (pm.getPaymentMethodData().getCash().getTotalValue() == 0.0) {
                    pm.getPaymentMethodData().getCash().setTotalValue(remainAmount);
                }
            } else if (pm.getPaymentMethod() == PaymentMethod.Card) {
                if (pm.getPaymentMethodData().getCreditCard().getTotalValue() == 0.0) {
                    pm.getPaymentMethodData().getCreditCard().setTotalValue(remainAmount);
                }
            } else if (pm.getPaymentMethod() == PaymentMethod.Cheque) {
                if (pm.getPaymentMethodData().getCheque().getTotalValue() == 0.0) {
                    pm.getPaymentMethodData().getCheque().setTotalValue(remainAmount);
                }
            } else if (pm.getPaymentMethod() == PaymentMethod.Slip) {
                if (pm.getPaymentMethodData().getSlip().getTotalValue() == 0.0) {
                    pm.getPaymentMethodData().getSlip().setTotalValue(remainAmount);
                }
            } else if (pm.getPaymentMethod() == PaymentMethod.ewallet) {
                if (pm.getPaymentMethodData().getEwallet().getTotalValue() == 0.0) {
                    pm.getPaymentMethodData().getEwallet().setTotalValue(remainAmount);
                }
            } else if (pm.getPaymentMethod() == PaymentMethod.PatientDeposit) {
                if (patient == null || patient.getId() == null) {
                    pm.getPaymentMethodData().getPatient_deposit().setTotalValue(0.0);
                    return; // Patient not selected yet, ignore
                }
                // Initialize patient deposit data for UI component
                pm.getPaymentMethodData().getPatient_deposit().setPatient(patient);
                PatientDeposit pd = patientDepositController.getDepositOfThePatient(patient, sessionController.getDepartment());
                if (pd != null && pd.getId() != null) {
                    pm.getPaymentMethodData().getPatient_deposit().getPatient().setHasAnAccount(true);
                    pm.getPaymentMethodData().getPatient_deposit().setPatientDepost(pd);
                    // Set total value to remain amount only if there's sufficient balance, otherwise set to available balance
                    double availableBalance = pd.getBalance();
                    if (availableBalance >= remainAmount) {
                        pm.getPaymentMethodData().getPatient_deposit().setTotalValue(remainAmount);
                    } else {
                        pm.getPaymentMethodData().getPatient_deposit().setTotalValue(availableBalance);
                    }
                } else {
                    pm.getPaymentMethodData().getPatient_deposit().getPatient().setHasAnAccount(false);
                    pm.getPaymentMethodData().getPatient_deposit().setTotalValue(0.0);
                }
            } else if (pm.getPaymentMethod() == PaymentMethod.Credit) {
                if (pm.getPaymentMethodData().getCredit().getTotalValue() == 0.0) {
                    pm.getPaymentMethodData().getCredit().setTotalValue(remainAmount);
                }
            } else if (pm.getPaymentMethod() == PaymentMethod.Staff) {
                if (pm.getPaymentMethodData().getStaffCredit().getTotalValue() == 0.0) {
                    pm.getPaymentMethodData().getStaffCredit().setTotalValue(remainAmount);
                }
            } else if (pm.getPaymentMethod() == PaymentMethod.Staff_Welfare) {
                if (pm.getPaymentMethodData().getStaffWelfare().getTotalValue() == 0.0) {
                    pm.getPaymentMethodData().getStaffWelfare().setTotalValue(remainAmount);
                }
            } else if (pm.getPaymentMethod() == PaymentMethod.OnlineSettlement) {
                if (pm.getPaymentMethodData().getOnlineSettlement().getTotalValue() == 0.0) {
                    pm.getPaymentMethodData().getOnlineSettlement().setTotalValue(remainAmount);
                }
            } else if (pm.getPaymentMethod() == PaymentMethod.IOU) {
                if (pm.getPaymentMethodData().getIou().getTotalValue() == 0.0) {
                    pm.getPaymentMethodData().getIou().setTotalValue(remainAmount);
                }
            }
        }
    }

    private boolean validateMultiplePaymentsFailed() {
        if (getPaymentMethodData().getPaymentMethodMultiple() == null
                || getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails() == null
                || getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails().isEmpty()) {
            JsfUtil.addErrorMessage("No Details on multiple payment methods given");
            return true;
        }

        double netTotal = Math.abs(getPreBill().getNetTotal());
        double multiplePaymentMethodTotalValue = 0.0;
        for (ComponentDetail cd : getPaymentMethodData().getPaymentMethodMultiple().getMultiplePaymentMethodComponentDetails()) {
            if (cd.getPaymentMethod() == null || cd.getPaymentMethodData() == null) {
                continue;
            }
            switch (cd.getPaymentMethod()) {
                case Cash:
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCash().getTotalValue();
                    break;
                case Card:
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCreditCard().getTotalValue();
                    break;
                case Cheque:
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCheque().getTotalValue();
                    break;
                case ewallet:
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getEwallet().getTotalValue();
                    break;
                case Slip:
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getSlip().getTotalValue();
                    break;
                case OnlineSettlement:
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getOnlineSettlement().getTotalValue();
                    break;
                case IOU:
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getIou().getTotalValue();
                    break;
                case Credit:
                    multiplePaymentMethodTotalValue += cd.getPaymentMethodData().getCredit().getTotalValue();
                    break;
                case PatientDeposit: {
                    double value = cd.getPaymentMethodData().getPatient_deposit().getTotalValue();
                    PatientDeposit pd = patientDepositController.getDepositOfThePatient(getPatient(), sessionController.getDepartment());
                    if (pd == null) {
                        JsfUtil.addErrorMessage("No Patient Deposit.");
                        return true;
                    }
                    if (value > pd.getBalance()) {
                        JsfUtil.addErrorMessage("No Sufficient Patient Deposit");
                        return true;
                    }
                    multiplePaymentMethodTotalValue += value;
                    break;
                }
                case Staff: {
                    double value = cd.getPaymentMethodData().getStaffCredit().getTotalValue();
                    Staff selectedStaff = cd.getPaymentMethodData().getStaffCredit().getToStaff();
                    if (value == 0.0 || selectedStaff == null) {
                        JsfUtil.addErrorMessage("Please fill the Paying Amount and Staff Name");
                        return true;
                    }
                    if (selectedStaff.getCurrentCreditValue() + value > selectedStaff.getCreditLimitQualified()) {
                        JsfUtil.addErrorMessage("No enough Credit.");
                        return true;
                    }
                    multiplePaymentMethodTotalValue += value;
                    break;
                }
                case Staff_Welfare: {
                    double value = cd.getPaymentMethodData().getStaffWelfare().getTotalValue();
                    Staff welfareStaff = cd.getPaymentMethodData().getStaffWelfare().getToStaff();
                    if (value == 0.0 || welfareStaff == null) {
                        JsfUtil.addErrorMessage("Please fill the Paying Amount and Staff Name");
                        return true;
                    }
                    if (Math.abs(welfareStaff.getAnnualWelfareUtilized()) + value > welfareStaff.getAnnualWelfareQualified()) {
                        JsfUtil.addErrorMessage("No enough credit.");
                        return true;
                    }
                    multiplePaymentMethodTotalValue += value;
                    break;
                }
                default:
                    break;
            }
        }

        if (Math.abs(netTotal - multiplePaymentMethodTotalValue) > 1.0) {
            JsfUtil.addErrorMessage("Mismatch in differences of multiple payment method total and bill total");
            return true;
        }
        return false;
    }

    @Override
    public PaymentMethodData getPaymentMethodData() {
        if (paymentMethodData == null) {
            paymentMethodData = new PaymentMethodData();
        }
        return paymentMethodData;
    }

    @Override
    public void setPaymentMethodData(PaymentMethodData paymentMethodData) {
        this.paymentMethodData = paymentMethodData;
    }

    public Staff getToStaff() {
        return toStaff;
    }

    public void setToStaff(Staff toStaff) {
        this.toStaff = toStaff;
        if (toStaff != null) {
            getPaymentMethodData().getStaffCredit().setToStaff(toStaff);
            getPaymentMethodData().getStaffWelfare().setToStaff(toStaff);
        }
    }

    public Double getPreviewRate() {
        if (stockDto == null) {
            return null;
        }
        return stockDto.getRetailRate();
    }

    public Double getPreviewNetValue() {
        if (stockDto == null || intQty == null) return null;
        double rate = stockDto.getRetailRate() != null ? stockDto.getRetailRate() : 0.0;
        return rate * intQty;
    }

    public StockDtoConverter getStockDtoConverter() {
        return new StockDtoConverter();
    }

    // TODO(nested_supertype_dropped: Converter)
    public class StockDtoConverter {
        // TODO(methods_dropped_legacy_signature: getAsObject, getAsString)

        // getAsObject() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.

        // getAsString() not reproduced: its real signature needs javax.faces.context.FacesContext, javax.faces.component.UIComponent — no equivalent in the target stack.
    }
}
