package com.divudi.adapters.out.legacy.bean.pharmacy;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.adapters.out.legacy.bean.common.PageMetadataRegistry;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.domain.core.data.admin.ConfigOptionInfo;
import com.divudi.domain.core.data.admin.PageMetadata;
import com.divudi.domain.core.data.admin.PrivilegeInfo;
import com.divudi.domain.core.data.dto.TransferReceiveItemPrintDto;
import com.divudi.domain.core.data.dto.TransferReceiveItemRowDto;
import com.divudi.domain.core.data.dto.TransferReceivePrintDto;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.service.BillService;
import com.divudi.adapters.out.legacy.service.pharmacy.PharmacyCostingService;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: transferReceiveNativeSqlService: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class TransferReceiveNativeSqlController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final Logger LOGGER = Logger.getLogger(TransferReceiveNativeSqlController.class.getName());

    private Bill issuedBill;

    private Long receivedBillId;

    private List<TransferReceiveItemRowDto> itemRowList;

    private TransferReceivePrintDto printDto;

    private boolean printPreview;

    private String comments;

    private Date fromDate;

    private Date toDate;

    private TransferReceiveItemRowDto selectedItemRow;

    private final AtomicBoolean settling = new AtomicBoolean(false);

    @Inject
    private SessionController sessionController;

    @Inject
    private WebUserController webUserController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private PageMetadataRegistry pageMetadataRegistry;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private ItemFacade itemFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    BillService billService;

    @Autowired
    @Lazy
    private PharmacyCostingService pharmacyCostingService;

    @PostConstruct
    public void init() {
        registerPageMetadata();
        // No heavy initialization — list is loaded on navigation
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata("pharmacy/pharmacy_transfer_receive_native", "Pharmacy Transfer Receive (Native)", "Receive stock transfers from another department using the native SQL workflow", "TransferReceiveNativeSqlController");
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Receive Bill is Template", "Controls whether the transfer receive bill is generated as a template bill", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Receive Receipt is A4", "Prints the transfer receive receipt on plain A4 paper", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Receive Receipt is A4 Custom 1", "Prints the transfer receive receipt using A4 custom format 1", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Receive Receipt is A4 Custom 2", "Prints the transfer receive receipt using A4 custom format 2", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Receive Receipt is A4 Detailed", "Prints the transfer receive receipt using the detailed A4 format", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Receive Receipt is Letter Paper Custom 1", "Prints the transfer receive receipt using Letter paper custom format 1", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to configuration interface", "Controls visibility of the Config button"));
        metadata.addPrivilege(new PrivilegeInfo("ChangeReceiptPrintingPaperTypes", "Access to receipt printing configuration settings", "Controls visibility of the Settings button in print preview"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyReceiveFinalize", "Permission to finalize a pharmacy transfer receive"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyTransferViewRates", "Permission to view purchase/transfer rates on the transfer receive screen"));
        pageMetadataRegistry.registerPage(metadata);
    }

    // TODO(body: retention_calls_stubbed_member:transferReceiveNativeSqlService)
    public String navigateToReceiveRequestNative() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToReceiveRequestNative — see lower::lir's module docs");
    }

    public String navigateBackToReceiveList() {
        return "/pharmacy/pharmacy_transfer_issued_list?faces-redirect=true";
    }

    public String navigateToReprintReceiveIssue() {
        return "/pharmacy/pharmacy_reprint_transfer_receive?faces-redirect=true";
    }

    public String navigateToEditReceiveIssue() {
        return "/pharmacy/pharmacy_transfer_receive_native_with_approval?faces-redirect=true";
    }

    public String navigateToApproveReceiveIssue() {
        return "/pharmacy/pharmacy_transfer_receive_native_approval?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:transferReceiveNativeSqlService)
    public String loadPendingReceiveForFinalize(Long preBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadPendingReceiveForFinalize — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:transferReceiveNativeSqlService)
    public String loadPendingReceiveForApprove(Long preBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for loadPendingReceiveForApprove — see lower::lir's module docs");
    }

    public String cancelPendingReceive(Long preBillId) {
        if (!isAuthorized("CANCEL", "PharmacyTransferReceiveCancel")) {
            return "";
        }
        if (preBillId == null) {
            JsfUtil.addErrorMessage("No pending receive selected.");
            return null;
        }
        Bill preBill = billFacade.find(preBillId);
        if (preBill == null || preBill.isRetired()) {
            JsfUtil.addErrorMessage("Pending receive not found.");
            return null;
        }
        preBill.setRetired(true);
        preBill.setRetireComments("Pending receive cancelled by " + sessionController.getLoggedUser().getWebUserPerson().getName());
        billFacade.edit(preBill);
        if (preBill.getBackwardReferenceBill() != null) {
            Bill issued = billFacade.find(preBill.getBackwardReferenceBill().getId());
            if (issued != null) {
                issued.getForwardReferenceBills().remove(preBill);
                billFacade.edit(issued);
            }
        }
        JsfUtil.addSuccessMessage("Pending receive cancelled.");
        return "/pharmacy/pharmacy_transfer_issued_list?faces-redirect=true";
    }

    private Bill findActivePre(long issuedBillId) {
        String jpql = "SELECT b FROM Bill b "
                + "WHERE b.retired = false "
                + "AND b.cancelled = false "
                + "AND b.billTypeAtomic = :btp "
                + "AND b.backwardReferenceBill.id = :issueId";
        Map<String, Object> params = new HashMap<>();
        params.put("btp", BillTypeAtomic.PHARMACY_RECEIVE_PRE);
        params.put("issueId", issuedBillId);
        List<Bill> results = billFacade.findByJpql(jpql, params);
        return results != null && !results.isEmpty() ? results.get(0) : null;
    }

    // TODO(body: retention_calls_stubbed_member:transferReceiveNativeSqlService)
    public String viewByBillId(Long billId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for viewByBillId — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:doSettle)
    public void settle() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settle — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:settle)
    private void doSettle() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for doSettle — see lower::lir's module docs");
    }

    private List<String> collectSkippedRowLabels() {
        List<String> skippedRows = new ArrayList<>();
        if (itemRowList == null) {
            return skippedRows;
        }
        for (TransferReceiveItemRowDto row : itemRowList) {
            if (row.getReceivingQty() == null || row.getReceivingQty().signum() <= 0) {
                String code = row.getItemCode();
                String batch = row.getBatchNo();
                skippedRows.add(row.getItemName()
                        + (code != null && !code.trim().isEmpty() ? " (" + code + ")" : "")
                        + (batch != null && !batch.trim().isEmpty() ? " batch " + batch : ""));
            }
        }
        return skippedRows;
    }

    private void warnSkippedRows(List<String> skippedRows) {
        if (skippedRows != null && !skippedRows.isEmpty()) {
            JsfUtil.addWarningMessage(skippedRows.size() + " row(s) with a blank receiving quantity or a quantity of 0 or less were skipped and not received: "
                    + String.join(", ", skippedRows));
        }
    }

    // TODO(body: retention_calls_stubbed_member:doSettleApprove)
    public void settleApprove() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settleApprove — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:settle)
    private void doSettleApprove() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for doSettleApprove — see lower::lir's module docs");
    }

    public void saveRequest() {
        if (!isAuthorized("SAVE", "PharmacyReceiveSave")) {
            return;
        }
        if (issuedBill == null || issuedBill.getId() == null) {
            JsfUtil.addErrorMessage("No issued bill selected");
            return;
        }

        Bill bill = buildReceiveBillHeader(BillTypeAtomic.PHARMACY_RECEIVE_PRE);
        String billNo = billNumberBean.institutionBillNumberGenerator(
                sessionController.getDepartment(), BillType.PharmacyTransferReceive,
                BillClassType.BilledBill, BillNumberSuffix.PHTI);
        bill.setDeptId(billNo);
        bill.setInsId(billNo);
        bill.setBillItems(null);

        billFacade.create(bill);
        receivedBillId = bill.getId();

        // Link to issued bill's forwardReferenceBills via JPA
        issuedBill.getForwardReferenceBills().add(bill);
        billFacade.edit(issuedBill);

        JsfUtil.addSuccessMessage("Request Saved Successfully");
    }

    // TODO(body: retention_calls_stubbed_member:transferReceiveNativeSqlService)
    public void finalizeRequest() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for finalizeRequest — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:transferReceiveNativeSqlService)
    private void fillPrintItemsFromRows(TransferReceivePrintDto dto) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fillPrintItemsFromRows — see lower::lir's module docs");
    }

    public void onQuantityChangeForTransferReceive(TransferReceiveItemRowDto item) {
        if (((item == null) || (item.getReceivingQty() == null)) || (item.getGrossRate() == null)) {
            return;
        }
        double value = item.getGrossRate().multiply(item.getReceivingQty()).abs().doubleValue();
        item.setValue(value);
    }

    public double getDisplayReceivedNetTotal() {
        if (itemRowList == null) {
            return 0.0;
        }
        double tot = 0.0;
        for (TransferReceiveItemRowDto item : itemRowList) {
            tot += Math.abs(item.getValue());
        }
        return tot;
    }

    public String fillHeaderDataOfTransferReceiveNote(String s, Bill b) {
        if (s == null) {
            return "";
        }
        if (b == null) {
            return s;
        }

        String institutionName = safeStr(b.getCreater() != null && b.getCreater().getDepartment() != null
                ? b.getCreater().getDepartment().getPrintingName() : null);
        String institutionAddress = safeStr(b.getCreater() != null && b.getCreater().getDepartment() != null
                ? b.getCreater().getDepartment().getAddress() : null);
        String phone1 = safeStr(b.getCreater() != null && b.getCreater().getDepartment() != null
                ? b.getCreater().getDepartment().getTelephone1() : null);
        String phone2 = safeStr(b.getCreater() != null && b.getCreater().getDepartment() != null
                ? b.getCreater().getDepartment().getTelephone2() : null);
        String institutionPhones = phone1;
        if (!phone2.isEmpty()) {
            institutionPhones += " / " + phone2;
        }
        String institutionFax = "";
        if (b.getCreater() != null && b.getCreater().getDepartment() != null
                && b.getCreater().getDepartment().getFax() != null
                && !b.getCreater().getDepartment().getFax().trim().isEmpty()) {
            institutionFax = "Fax: " + b.getCreater().getDepartment().getFax();
        }
        String institutionEmail = "";
        if (b.getCreater() != null && b.getCreater().getDepartment() != null
                && b.getCreater().getDepartment().getEmail() != null
                && !b.getCreater().getDepartment().getEmail().trim().isEmpty()) {
            institutionEmail = "Email: " + b.getCreater().getDepartment().getEmail();
        }
        String cancelledStatus = "";
        if (b.getBilledBill() != null && Boolean.TRUE.equals(b.getBilledBill().isCancelled())) {
            cancelledStatus = " <span class=\"receipt-cancelled\">**Cancelled**</span>";
        }
        String locationFrom = b.getFromDepartment() != null ? safeStr(b.getFromDepartment().getName()) : "";
        String locationTo = b.getDepartment() != null ? safeStr(b.getDepartment().getName()) : "";
        String receivedPerson = (b.getCreater() != null && b.getCreater().getWebUserPerson() != null)
                ? safeStr(b.getCreater().getWebUserPerson().getName()) : "";
        String issuedPerson = (b.getBackwardReferenceBill() != null
                && b.getBackwardReferenceBill().getCreater() != null
                && b.getBackwardReferenceBill().getCreater().getWebUserPerson() != null)
                ? safeStr(b.getBackwardReferenceBill().getCreater().getWebUserPerson().getName()) : "";
        String receiveNo = safeStr(b.getDeptId());
        String issueNo = (b.getBackwardReferenceBill() != null)
                ? safeStr(b.getBackwardReferenceBill().getDeptId()) : "";
        String receivedTime = "";
        if (b.getCreatedAt() != null && sessionController.getApplicationPreference() != null
                && sessionController.getApplicationPreference().getLongDateTimeFormat() != null) {
            String fmt = CommonFunctions.getDateFormat(b.getCreatedAt(),
                    sessionController.getApplicationPreference().getLongDateTimeFormat());
            receivedTime = fmt != null ? fmt : "";
        }
        String issueTime = "";
        if (b.getBackwardReferenceBill() != null && b.getBackwardReferenceBill().getCreatedAt() != null
                && sessionController.getApplicationPreference() != null
                && sessionController.getApplicationPreference().getLongDateTimeFormat() != null) {
            String fmt = CommonFunctions.getDateFormat(b.getBackwardReferenceBill().getCreatedAt(),
                    sessionController.getApplicationPreference().getLongDateTimeFormat());
            issueTime = fmt != null ? fmt : "";
        }

        return s.replace("{{institution_name}}", institutionName)
                .replace("{{institution_address}}", institutionAddress)
                .replace("{{institution_phones}}", institutionPhones)
                .replace("{{institution_fax}}", institutionFax)
                .replace("{{institution_email}}", institutionEmail)
                .replace("{{cancelled_status}}", cancelledStatus)
                .replace("{{location_from}}", locationFrom)
                .replace("{{location_to}}", locationTo)
                .replace("{{received_person}}", receivedPerson)
                .replace("{{issued_person}}", issuedPerson)
                .replace("{{receive_no}}", receiveNo)
                .replace("{{issue_no}}", issueNo)
                .replace("{{received_time}}", receivedTime)
                .replace("{{issue_time}}", issueTime);
    }

    public String fillHeaderDataFromPrintDto(String template) {
        if (template == null || template.isEmpty() || printDto == null) {
            return template != null ? template : "";
        }

        String institutionPhones = safeStr(printDto.getDepartmentPhone1());
        String phone2 = safeStr(printDto.getDepartmentPhone2());
        if (!phone2.isEmpty()) {
            institutionPhones += " / " + phone2;
        }

        String institutionFax = printDto.getDepartmentFax() != null && !printDto.getDepartmentFax().trim().isEmpty()
                ? "Fax: " + printDto.getDepartmentFax() : "";
        String institutionEmail = printDto.getDepartmentEmail() != null && !printDto.getDepartmentEmail().trim().isEmpty()
                ? "Email: " + printDto.getDepartmentEmail() : "";
        String cancelledStatus = printDto.isCancelled()
                ? " <span class=\"receipt-cancelled\">**Cancelled**</span>" : "";

        String receivedTime = "";
        if (printDto.getReceivedAt() != null && sessionController.getApplicationPreference() != null
                && sessionController.getApplicationPreference().getLongDateTimeFormat() != null) {
            String fmt = CommonFunctions.getDateFormat(printDto.getReceivedAt(),
                    sessionController.getApplicationPreference().getLongDateTimeFormat());
            receivedTime = fmt != null ? fmt : "";
        }
        String issueTime = "";
        if (printDto.getIssuedAt() != null && sessionController.getApplicationPreference() != null
                && sessionController.getApplicationPreference().getLongDateTimeFormat() != null) {
            String fmt = CommonFunctions.getDateFormat(printDto.getIssuedAt(),
                    sessionController.getApplicationPreference().getLongDateTimeFormat());
            issueTime = fmt != null ? fmt : "";
        }

        return template
                .replace("{{institution_name}}", safeStr(printDto.getDepartmentPrintingName()))
                .replace("{{institution_address}}", safeStr(printDto.getDepartmentAddress()))
                .replace("{{institution_phones}}", institutionPhones)
                .replace("{{institution_fax}}", institutionFax)
                .replace("{{institution_email}}", institutionEmail)
                .replace("{{cancelled_status}}", cancelledStatus)
                .replace("{{location_from}}", safeStr(printDto.getFromDepartmentName()))
                .replace("{{location_to}}", safeStr(printDto.getToDepartmentName()))
                .replace("{{received_person}}", safeStr(printDto.getReceivedByName()))
                .replace("{{issued_person}}", safeStr(printDto.getIssuedByName()))
                .replace("{{receive_no}}", safeStr(printDto.getReceiveNo()))
                .replace("{{issue_no}}", safeStr(printDto.getIssueNo()))
                .replace("{{received_time}}", receivedTime)
                .replace("{{issue_time}}", issueTime);
    }

    public List<com.divudi.domain.core.data.admin.ConfigOptionInfo> getConfigOptionsForDevelopers() {
        List<com.divudi.domain.core.data.admin.ConfigOptionInfo> list = new ArrayList<>();
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Transfer is by Purchase Rate", "Use purchase rate as transfer rate (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Transfer is by Cost Rate", "Use cost rate as transfer rate (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Transfer is by Retail Rate", "Use retail rate as transfer rate (default true)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Report Font Size of Item List in Pharmacy Disbursement Reports", "Font size for item list (default 10pt)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Serial Number", "Show serial number column (default true)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Date of Expiary", "Show date of expiry column (default true)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Code", "Show item code column (default true)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Purchase Rate", "Show purchase rate column (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Purchase Value", "Show purchase value column (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Retail Sale Rate", "Show retail rate column (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Retail Sale Value", "Show retail value column (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Transfer Receive Bill Footer CSS", "CSS for the footer area", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Transfer Receive Bill Footer Text", "Footer text (HTML supported)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Transfer Receive Note Header", "Template header with {{placeholders}}", OptionScope.APPLICATION));
        return list;
    }

    public void makeNull() {
        issuedBill = null;
        receivedBillId = null;
        itemRowList = null;
        printDto = null;
        printPreview = false;
        comments = null;
        fromDate = null;
        toDate = null;
        selectedItemRow = null;
    }

    // TODO(body: body_reaches_dropped_member:transferReceiveNativeSqlService)
    public boolean isAlreadyReceivedNative(long issuedBillId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isAlreadyReceivedNative — see lower::lir's module docs");
    }

    public boolean wouldCauseOverReceiving() {
        if (itemRowList == null || issuedBill == null) {
            return false;
        }
        for (TransferReceiveItemRowDto item : itemRowList) {
            if (item.getReceivingQty() == null) {
                continue;
            }
            double receivingUnits = item.getReceivingQty().doubleValue() * item.getUnitsPerPack();
            // remainingUnits = issuedUnits minus all prior receives (computed at page-load time)
            if (receivingUnits > item.getRemainingUnits() + 0.001) {
                return true;
            }
        }
        return false;
    }

    private Bill buildReceiveBillHeader(BillTypeAtomic atomicType) {
        BilledBill bill = new BilledBill();
        bill.setBillType(BillType.PharmacyTransferReceive);
        bill.setBillTypeAtomic(atomicType);
        bill.setBackwardReferenceBill(issuedBill);
        bill.setFromStaff(issuedBill.getToStaff());
        bill.setFromInstitution(issuedBill.getFromInstitution() != null
                ? issuedBill.getFromInstitution() : issuedBill.getInstitution());
        bill.setFromDepartment(issuedBill.getFromDepartment() != null
                ? issuedBill.getFromDepartment() : issuedBill.getDepartment());
        bill.setToInstitution(sessionController.getInstitution());
        bill.setToDepartment(sessionController.getDepartment());
        bill.setInstitution(sessionController.getInstitution());
        bill.setDepartment(sessionController.getDepartment());
        bill.setCreater(sessionController.getLoggedUser());
        bill.setCreatedAt(new Date());
        bill.setComments(comments);
        stampDepartmentTypeIfMissing(bill);
        return bill;
    }

    private void stampDepartmentTypeIfMissing(Bill bill) {
        if (bill.getDepartmentType() != null) {
            return;
        }
        if (issuedBill != null && issuedBill.getDepartmentType() != null) {
            bill.setDepartmentType(issuedBill.getDepartmentType());
            return;
        }
        if (itemRowList != null && !itemRowList.isEmpty()) {
            String dt = itemRowList.get(0).getDepartmentType();
            bill.setDepartmentType(dt != null ? DepartmentType.valueOf(dt) : DepartmentType.Pharmacy);
        }
    }

    private void applyBillNumbers(Bill bill) {
        String deptId;
        if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Transfer Receive - Prefix + Department Code + Institution Code + Year + Yearly Number", false)) {
            deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixDeptInsYearCount(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_RECEIVE);
        } else {
            if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Transfer Receive - Prefix + Institution Code + Department Code + Year + Yearly Number", false)) {
                deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsDeptYearCount(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_RECEIVE);
            } else {
                if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Transfer Receive - Prefix + Institution Code + Year + Yearly Number", false)) {
                    deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_RECEIVE);
                } else {
                    deptId = billNumberBean.institutionBillNumberGenerator(sessionController.getDepartment(), BillType.PharmacyTransferReceive, BillClassType.BilledBill, BillNumberSuffix.PHTI);
                }
            }
        }
        String insId;
        if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Transfer Receive - Prefix + Institution Code + Year + Yearly Number", false)) {
            insId = deptId;
        } else {
            insId = deptId;
        }
        bill.setDeptId(deptId);
        bill.setInsId(insId);
    }

    private void enrichPrintDto(TransferReceivePrintDto dto, Bill bill) {
        if (dto == null) {
            return;
        }

        // Issued bill details
        if (issuedBill != null) {
            dto.setIssueNo(issuedBill.getDeptId());
            dto.setIssuedAt(issuedBill.getCreatedAt());
            dto.setFromDepartmentName(issuedBill.getFromDepartment() != null
                    ? safeStr(issuedBill.getFromDepartment().getName())
                    : (issuedBill.getDepartment() != null ? safeStr(issuedBill.getDepartment().getName()) : ""));
            if (issuedBill.getCreater() != null) {
                dto.setIssuedByName(issuedBill.getCreater().getWebUserPerson() != null
                        ? safeStr(issuedBill.getCreater().getWebUserPerson().getName()) : "");
                dto.setIssuedByStaffCode(issuedBill.getCreater().getStaff() != null
                        ? safeStr(issuedBill.getCreater().getStaff().getCode()) : "");
            }
            if (issuedBill.getToStaff() != null && issuedBill.getToStaff().getPerson() != null) {
                dto.setTransporterName(safeStr(issuedBill.getToStaff().getPerson().getNameWithTitle()));
            }
            dto.setIssuedNetTotal(Math.abs(issuedBill.getNetTotal()));
        }

        // Receiving department details
        Department dept = sessionController.getDepartment();
        if (dept != null) {
            dto.setToDepartmentName(safeStr(dept.getName()));
            dto.setDepartmentPrintingName(dept.getPrintingName() != null
                    ? dept.getPrintingName() : safeStr(dept.getName()));
            dto.setDepartmentAddress(safeStr(dept.getAddress()));
            dto.setDepartmentPhone1(safeStr(dept.getTelephone1()));
            dto.setDepartmentPhone2(safeStr(dept.getTelephone2()));
            dto.setDepartmentFax(safeStr(dept.getFax()));
            dto.setDepartmentEmail(safeStr(dept.getEmail()));

            // Combined phone for institution phone field
            String phones = safeStr(dept.getTelephone1());
            String p2 = safeStr(dept.getTelephone2());
            if (!p2.isEmpty()) {
                phones += " / " + p2;
            }
            dto.setInstitutionPhone(phones);
        }

        // Institution details
        Institution inst = sessionController.getInstitution();
        if (inst != null) {
            dto.setInstitutionName(safeStr(inst.getName()));
            dto.setInstitutionAddress(safeStr(inst.getAddress()));
            dto.setInstitutionFax(safeStr(inst.getFax()));
            dto.setInstitutionEmail(safeStr(inst.getEmail()));
        }

        // Received by details
        WebUser loggedUser = sessionController.getLoggedUser();
        if (loggedUser != null) {
            dto.setReceivedByName(loggedUser.getWebUserPerson() != null
                    ? safeStr(loggedUser.getWebUserPerson().getName()) : "");
            dto.setReceivedByStaffCode(loggedUser.getStaff() != null
                    ? safeStr(loggedUser.getStaff().getCode()) : "");
        }

        // Approved by details
        if (bill.getApproveUser() != null) {
            dto.setApprovedByName(bill.getApproveUser().getWebUserPerson() != null
                    ? safeStr(bill.getApproveUser().getWebUserPerson().getName()) : "");
            dto.setApprovedAt(bill.getApproveAt());
        }

        // Footer and template from configuration
        dto.setFooterCss(configOptionApplicationController
                .getLongTextValueByKey("Pharmacy Transfer Receive Bill Footer CSS"));
        dto.setFooterText(configOptionApplicationController
                .getLongTextValueByKey("Pharmacy Transfer Receive Bill Footer Text"));

        String headerTemplate = configOptionApplicationController
                .getLongTextValueByKey("Transfer Receive Note Header");
        dto.setTemplateHeader(fillHeaderDataFromPrintDto(headerTemplate));
    }

    private void resolveAmpItemIds(List<TransferReceiveItemRowDto> items) {
        if (items == null) {
            return;
        }
        for (TransferReceiveItemRowDto item : items) {
            if (item.getItemId() == null) {
                continue;
            }
            try {
                Map<String, Object> params = new HashMap<>();
                params.put("id", item.getItemId());
                List<?> result = itemFacade.findLightsByJpql(
                        "SELECT i.amp.id FROM Item i WHERE i.id = :id AND TYPE(i) = Ampp",
                        params, TemporalType.DATE, 1);
                if (result != null && !result.isEmpty() && result.get(0) != null) {
                    item.setAmpItemId(((Number) result.get(0)).longValue());
                }
                // non-Ampp items: ampItemId already equals itemId — no change needed
            } catch (Exception e) {
                LOGGER.log(Level.WARNING, "Could not resolve AMP for itemId={0}: {1}",
                        new Object[]{item.getItemId(), e.getMessage()});
            }
        }
    }

    private static String safeStr(String s) {
        return s != null ? s : "";
    }

    public Bill getIssuedBill() {
        if (issuedBill == null) {
            issuedBill = new BilledBill();
        }
        return issuedBill;
    }

    public void setIssuedBill(Bill issuedBill) {
        this.issuedBill = issuedBill;
    }

    public void setIssuedBillId(Long billId) {
        if (billId == null) {
            this.issuedBill = null;
            return;
        }
        this.issuedBill = billFacade.find(billId);
    }

    public Long getReceivedBillId() {
        return receivedBillId;
    }

    public void setReceivedBillId(Long receivedBillId) {
        this.receivedBillId = receivedBillId;
    }

    public List<TransferReceiveItemRowDto> getItemRowList() {
        if (itemRowList == null) {
            itemRowList = new ArrayList<>();
        }
        return itemRowList;
    }

    public void setItemRowList(List<TransferReceiveItemRowDto> itemRowList) {
        this.itemRowList = itemRowList;
    }

    public TransferReceivePrintDto getPrintDto() {
        return printDto;
    }

    public void setPrintDto(TransferReceivePrintDto printDto) {
        this.printDto = printDto;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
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

    public TransferReceiveItemRowDto getSelectedItemRow() {
        return selectedItemRow;
    }

    public void setSelectedItemRow(TransferReceiveItemRowDto selectedItemRow) {
        this.selectedItemRow = selectedItemRow;
    }

    private boolean isAuthorized(String action, String requiredPrivilege) {
        if (webUserController == null || sessionController == null) {
            LOGGER.log(Level.SEVERE, "Authorization failed - missing controllers: action={0}, userId=null, billId={1}",
                    new Object[]{action, receivedBillId});
            return false;
        }

        if (!webUserController.hasPrivilege(requiredPrivilege)) {
            // Audit denied access attempt
            Long userId = sessionController.getLoggedUser() != null ? sessionController.getLoggedUser().getId() : null;

            LOGGER.log(Level.WARNING, "SECURITY: Unauthorized Transfer Receive access attempt - action={0}, userId={1}, billId={2}, requiredPrivilege={3}",
                    new Object[]{action, userId, receivedBillId, requiredPrivilege});

            JsfUtil.addErrorMessage("You don't have permission to " + action.toLowerCase() + " transfer receive requests.");
            return false;
        }

        return true;
    }
}
