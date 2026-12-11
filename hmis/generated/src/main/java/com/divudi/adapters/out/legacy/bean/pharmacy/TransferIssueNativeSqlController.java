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
import com.divudi.domain.core.data.dto.TransferIssueItemRowDto;
import com.divudi.domain.core.data.dto.TransferIssuePrintDto;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.pharmacy.PharmacyTransferIssueDraftItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PharmacyTransferIssueDraftItemFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import jakarta.annotation.PostConstruct;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: transferIssueNativeSqlService: target_not_managed)
// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Named
@SessionScope
public class TransferIssueNativeSqlController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final Logger LOGGER = Logger.getLogger(TransferIssueNativeSqlController.class.getName());

    private Bill requestedBill;

    private Long requestedBillId;

    private Bill issuedBill;

    private List<TransferIssueItemRowDto> issueItems;

    private TransferIssuePrintDto printDto;

    private boolean printPreview;

    private boolean draftMode;

    private boolean stockWarningAcknowledged;

    private List<Bill> blockingPendingDrafts;

    @Inject
    private SessionController sessionController;

    @Inject
    private WebUserController webUserController;

    @Inject
    private ConfigOptionApplicationController configOptionApplicationController;

    @Inject
    private PageMetadataRegistry pageMetadataRegistry;

    @Inject
    private TransferIssueForRequestsController transferIssueForRequestsController;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    private BillNumberGenerator billNumberBean;

    @Autowired
    @Lazy
    private PharmacyTransferIssueDraftItemFacade pharmacyTransferIssueDraftItemFacade;

    @PostConstruct
    public void init() {
        registerPageMetadata();
        // No heavy initialization — list is loaded on navigation
    }

    private void registerPageMetadata() {
        if (pageMetadataRegistry == null) {
            return;
        }
        PageMetadata metadata = new PageMetadata("pharmacy/pharmacy_transfer_issue_native", "Pharmacy Transfer Issue (Native)", "Issue stock transfers to another department using the native SQL workflow", "TransferIssueNativeSqlController");
        metadata.addConfigOption(new ConfigOptionInfo("Pharmacy Transfer Issue A4 Paper", "Controls whether transfer issue receipts print on A4 paper", OptionScope.APPLICATION));
        metadata.addConfigOption(new ConfigOptionInfo("Use Save Finalize Approve Workflow for Issue for Requests", "Enables the multi-step save, finalize, and approve workflow for issuing against transfer requests", OptionScope.APPLICATION));
        metadata.addPrivilege(new PrivilegeInfo("Admin", "Administrative access to configuration interface", "Controls visibility of the Config button"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyIssueForRequestApprove", "Permission to approve stock transfer issues raised against requests"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyIssueForRequestFinalize", "Permission to finalize stock transfer issues raised against requests"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyIssueForRequestSave", "Permission to save stock transfer issues raised against requests"));
        metadata.addPrivilege(new PrivilegeInfo("PharmacyTransferViewRates", "Permission to view purchase/transfer rates on the transfer issue screen"));
        pageMetadataRegistry.registerPage(metadata);
    }

    // TODO(body: retention_calls_stubbed_member:transferIssueNativeSqlService)
    public String navigateToIssueRequestNative() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for navigateToIssueRequestNative — see lower::lir's module docs");
    }

    public String navigateBackToRequestList() {
        return "/pharmacy/pharmacy_transfer_request_list?faces-redirect=true";
    }

    private List<Bill> loadPendingNativeIssueDraftsForDepartment() {
        String jpql = (((("select b from Bill b " + " where b.retired = false ") + " and b.billTypeAtomic = :bTp ") + " and b.checked = :checked ") + " and b.department = :dept ") + " order by b.createdAt";
        Map<String, Object> params = new HashMap<>();
        params.put("bTp", BillTypeAtomic.PHARMACY_ISSUE_PRE);
        params.put("checked", false);
        params.put("dept", sessionController.getDepartment());
        return billFacade.findByJpql(jpql, params);
    }

    private boolean hasEntityBackedItems(Bill draft) {
        String jpql = "select count(bi) from BillItem bi where bi.bill = :bill and bi.retired = false";
        Map<String, Object> params = new HashMap<>();
        params.put("bill", draft);
        return billItemFacade.findLongByJpql(jpql, params) > 0;
    }

    public void cancelPendingNativeIssueDraft(Bill draft) {
        if (!isAuthorized("CANCEL_PENDING_NATIVE_ISSUE", "PharmacyTransferIssueCancel")) {
            return;
        }
        if (draft == null || draft.getId() == null) {
            JsfUtil.addErrorMessage("No pending fast issue selected to cancel.");
            return;
        }
        if (hasEntityBackedItems(draft)) {
            // Entity-backed legacy draft — its cancel also retires the persisted BillItem
            // rows, which the native path below does not touch (#23608 review, Codex).
            transferIssueForRequestsController.setIssuedBill(draft);
            transferIssueForRequestsController.cancelPendingIssue();
            blockingPendingDrafts = loadPendingNativeIssueDraftsForDepartment();
            if (blockingPendingDrafts.isEmpty()) {
                blockingPendingDrafts = null;
            }
            return;
        }
        Bill fresh = billFacade.find(draft.getId());
        if (fresh == null || fresh.isRetired()) {
            JsfUtil.addErrorMessage("This pending fast issue was not found or is already cancelled.");
        } else if (fresh.getBillTypeAtomic() != BillTypeAtomic.PHARMACY_ISSUE_PRE
                || fresh.getDepartment() == null
                || !fresh.getDepartment().equals(sessionController.getDepartment())) {
            // Defense-in-depth: the recovery lists this is wired to are already
            // department/type-scoped, but never soft-retire a bill of the wrong type or
            // department on the strength of that alone (#23608 review, CodeRabbit IDOR).
            JsfUtil.addErrorMessage("This bill is not a pending fast issue for your department.");
        } else if (fresh.isChecked()) {
            JsfUtil.addErrorMessage("This fast issue is already approved and cannot be cancelled here.");
        } else {
            fresh.setRetired(true);
            fresh.setRetiredAt(new Date());
            fresh.setRetirer(sessionController.getLoggedUser());
            fresh.setRetireComments("Pending fast issue draft cancelled to unblock the department (#23608)");
            billFacade.edit(fresh);
            JsfUtil.addSuccessMessage("Pending fast issue "
                    + (fresh.getDeptId() != null ? fresh.getDeptId() : ("#" + fresh.getId()))
                    + " cancelled. You can start a new issue now.");
        }
        blockingPendingDrafts = loadPendingNativeIssueDraftsForDepartment();
        if (blockingPendingDrafts.isEmpty()) {
            blockingPendingDrafts = null;
        }
    }

    public void saveDraftNativeIssue() {
        if (!isAuthorized("SAVE_DRAFT_NATIVE_ISSUE", "PharmacyIssueForRequestSave")) {
            return;
        }
        if (issueItems == null || issueItems.isEmpty()) {
            JsfUtil.addErrorMessage("No items to save. Please check the request.");
            return;
        }
        if (requestedBill == null) {
            JsfUtil.addErrorMessage("No request bill selected.");
            return;
        }
        BilledBill draft = new BilledBill();
        draft.setBillType(BillType.PharmacyTransferIssue);
        draft.setBillTypeAtomic(BillTypeAtomic.PHARMACY_ISSUE_PRE);
        draft.setBackwardReferenceBill(requestedBill);
        draft.setReferenceBill(requestedBill);
        draft.setFromInstitution(sessionController.getInstitution());
        draft.setFromDepartment(sessionController.getDepartment());
        draft.setToInstitution(requestedBill.getFromInstitution() != null
                ? requestedBill.getFromInstitution() : requestedBill.getInstitution());
        draft.setToDepartment(requestedBill.getFromDepartment() != null
                ? requestedBill.getFromDepartment() : requestedBill.getDepartment());
        draft.setInstitution(sessionController.getInstitution());
        draft.setDepartment(sessionController.getDepartment());
        draft.setCreater(sessionController.getLoggedUser());
        draft.setCreatedAt(new Date());
        draft.setCompleted(false);
        draft.setChecked(false);
        if (issuedBill != null) {
            draft.setToStaff(issuedBill.getToStaff());
        }
        issuedBill = draft;
        stampDepartmentTypeIfMissing();
        persistDraftWithItemSnapshot(draft, issueItems);
        draftMode = true;
        JsfUtil.addSuccessMessage("Draft fast issue saved. Please proceed to Finalize.");
    }

    private void persistDraftWithItemSnapshot(Bill draft, List<TransferIssueItemRowDto> items) {
        List<PharmacyTransferIssueDraftItem> snapshots = new ArrayList<>();
        if (items != null) {
            Date now = new Date();
            for (TransferIssueItemRowDto dto : items) {
                PharmacyTransferIssueDraftItem snapshot = toDraftItemEntity(dto, draft);
                snapshot.setCreatedAt(now);
                snapshots.add(snapshot);
            }
        }
        pharmacyTransferIssueDraftItemFacade.createDraftWithItems(draft, snapshots);
    }

    private PharmacyTransferIssueDraftItem toDraftItemEntity(TransferIssueItemRowDto dto, Bill draft) {
        PharmacyTransferIssueDraftItem e = new PharmacyTransferIssueDraftItem();
        e.setDraftBill(draft);
        e.setSerialNo(dto.getSerialNo());
        e.setItemName(dto.getItemName());
        e.setItemCode(dto.getItemCode());
        e.setBatchNo(dto.getBatchNo());
        e.setDateOfExpire(dto.getDateOfExpire());
        e.setRequestedBillItemId(dto.getRequestedBillItemId());
        e.setItemId(dto.getItemId());
        e.setAmpItemId(dto.getAmpItemId());
        e.setItemDtype(dto.getItemDtype());
        e.setDepartmentType(dto.getDepartmentType());
        e.setUnitsPerPack(dto.getUnitsPerPack());
        e.setDeptStockId(dto.getDeptStockId());
        e.setItemBatchId(dto.getItemBatchId());
        e.setAvailableStock(dto.getAvailableStock());
        e.setRequestedQty(dto.getRequestedQty());
        e.setAlreadyIssuedQty(dto.getAlreadyIssuedQty());
        e.setRemainingQty(dto.getRemainingQty());
        e.setIssuingQty(dto.getIssuingQty());
        e.setGrossRate(dto.getGrossRate());
        e.setLineTotal(computeLineTotal(dto.getGrossRate(), dto.getIssuingQty()));
        e.setPurchaseRate(dto.getPurchaseRate());
        e.setRetailRate(dto.getRetailRate());
        e.setWholesaleRate(dto.getWholesaleRate());
        e.setCostRate(dto.getCostRate());
        e.setBatchRetailRate(dto.getBatchRetailRate());
        e.setBatchPurchaseRate(dto.getBatchPurchaseRate());
        e.setBatchWholesaleRate(dto.getBatchWholesaleRate());
        e.setBatchCostRate(dto.getBatchCostRate());
        return e;
    }

    private TransferIssueItemRowDto toItemRowDto(PharmacyTransferIssueDraftItem e) {
        TransferIssueItemRowDto dto = new TransferIssueItemRowDto();
        dto.setSerialNo(e.getSerialNo());
        dto.setItemName(e.getItemName());
        dto.setItemCode(e.getItemCode());
        dto.setBatchNo(e.getBatchNo());
        dto.setDateOfExpire(e.getDateOfExpire());
        dto.setRequestedBillItemId(e.getRequestedBillItemId());
        dto.setItemId(e.getItemId());
        dto.setAmpItemId(e.getAmpItemId());
        dto.setItemDtype(e.getItemDtype());
        dto.setDepartmentType(e.getDepartmentType());
        dto.setUnitsPerPack(e.getUnitsPerPack());
        dto.setDeptStockId(e.getDeptStockId());
        dto.setItemBatchId(e.getItemBatchId());
        dto.setAvailableStock(e.getAvailableStock());
        dto.setRequestedQty(e.getRequestedQty());
        dto.setAlreadyIssuedQty(e.getAlreadyIssuedQty());
        dto.setRemainingQty(e.getRemainingQty());
        dto.setIssuingQty(e.getIssuingQty());
        dto.setGrossRate(e.getGrossRate());
        dto.setLineTotal(computeLineTotal(e.getGrossRate(), e.getIssuingQty()));
        dto.setPurchaseRate(e.getPurchaseRate());
        dto.setRetailRate(e.getRetailRate());
        dto.setWholesaleRate(e.getWholesaleRate());
        dto.setCostRate(e.getCostRate());
        dto.setBatchRetailRate(e.getBatchRetailRate());
        dto.setBatchPurchaseRate(e.getBatchPurchaseRate());
        dto.setBatchWholesaleRate(e.getBatchWholesaleRate());
        dto.setBatchCostRate(e.getBatchCostRate());
        return dto;
    }

    private static double computeLineTotal(BigDecimal grossRate, BigDecimal issuingQty) {
        if ((grossRate == null) || (issuingQty == null)) {
            return 0.0;
        }
        return grossRate.multiply(issuingQty).doubleValue();
    }

    public String loadDraftNativeIssueForEditing(Bill draft) {
        makeNull();
        if (draft == null || draft.getId() == null) {
            JsfUtil.addErrorMessage("Invalid draft bill.");
            return null;
        }
        if (hasEntityBackedItems(draft)) {
            return transferIssueForRequestsController.loadDraftIssueForEditing(draft);
        }
        issuedBill = billFacade.find(draft.getId());
        if (issuedBill == null || issuedBill.isRetired()) {
            JsfUtil.addErrorMessage("Draft bill not found or already retired.");
            return null;
        }
        requestedBill = issuedBill.getReferenceBill();
        if (requestedBill == null) {
            JsfUtil.addErrorMessage("Request bill reference missing from draft.");
            return null;
        }
        List<PharmacyTransferIssueDraftItem> snapshot = pharmacyTransferIssueDraftItemFacade.findByDraftBill(issuedBill);
        if (snapshot == null || snapshot.isEmpty()) {
            JsfUtil.addErrorMessage("No saved item selection found for this draft "
                    + "(it may have been saved before item snapshots were tracked). "
                    + "Cancel it and start a new Fast Issue.");
            return null;
        }
        issueItems = new ArrayList<>();
        for (PharmacyTransferIssueDraftItem row : snapshot) {
            issueItems.add(toItemRowDto(row));
        }
        draftMode = true;
        printPreview = false;
        return "/pharmacy/pharmacy_transfer_issue_native?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:transferIssueNativeSqlService)
    public synchronized void finalizeDraftNativeIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for finalizeDraftNativeIssue — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:settle)
    public synchronized String approveDraftNativeIssue() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approveDraftNativeIssue — see lower::lir's module docs");
    }

    public String cancelPendingNativeIssue() {
        if (!isAuthorized("CANCEL_PENDING_NATIVE_ISSUE", "PharmacyTransferIssueCancel")) {
            return "";
        }
        if (issuedBill == null || issuedBill.getId() == null) {
            JsfUtil.addErrorMessage("No draft to cancel.");
            return null;
        }
        Bill fresh = billFacade.find(issuedBill.getId());
        if (fresh != null && !fresh.isRetired()) {
            fresh.setRetired(true);
            fresh.setRetiredAt(new Date());
            fresh.setRetirer(sessionController.getLoggedUser());
            billFacade.edit(fresh);
        }
        makeNull();
        JsfUtil.addSuccessMessage("Draft fast issue cancelled.");
        return "/pharmacy/pharmacy_transfer_request_list?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:transferIssueNativeSqlService)
    public String viewByBillId(Long billId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for viewByBillId — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:settle)
    public void settle() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for settle — see lower::lir's module docs");
    }

    private boolean validateNoOverIssue(List<TransferIssueItemRowDto> items) {
        Map<Long, Double> issuingByReqItem = new LinkedHashMap<>();
        Map<Long, String> nameByReqItem    = new LinkedHashMap<>();
        Map<Long, Double> maxByReqItem     = new LinkedHashMap<>();
        for (TransferIssueItemRowDto item : items) {
            long reqId   = item.getRequestedBillItemId();
            double qty   = item.getIssuingQty() != null ? item.getIssuingQty().doubleValue() : 0.0;
            if (qty <= 0) continue; // negative/zero qty excluded — see comment above
            double max   = item.getRequestedQty() - item.getAlreadyIssuedQty();
            issuingByReqItem.merge(reqId, qty, Double::sum);
            nameByReqItem.putIfAbsent(reqId, item.getItemName());
            maxByReqItem.putIfAbsent(reqId, max);
        }
        boolean overIssue = false;
        for (Map.Entry<Long, Double> e : issuingByReqItem.entrySet()) {
            double total = e.getValue();
            double max   = maxByReqItem.getOrDefault(e.getKey(), 0.0);
            if (total > max + 0.001) {
                JsfUtil.addErrorMessage(nameByReqItem.get(e.getKey())
                        + ": issue qty " + String.format("%.2f", total)
                        + " exceeds remaining requested qty " + String.format("%.2f", max));
                overIssue = true;
            }
        }
        return !overIssue;
    }

    public void onQuantityChangeForTransferIssue(TransferIssueItemRowDto item) {
        stockWarningAcknowledged = false;
        if (((item == null) || (item.getIssuingQty() == null)) || (item.getGrossRate() == null)) {
            return;
        }
        double lineTotal = item.getGrossRate().multiply(item.getIssuingQty()).doubleValue();
        item.setLineTotal(lineTotal);
    }

    public void remove(TransferIssueItemRowDto item) {
        stockWarningAcknowledged = false;
        if (issueItems != null) {
            issueItems.remove(item);
        }
    }

    public double getDisplayIssuedNetTotal() {
        if (issueItems == null) {
            return 0.0;
        }
        double tot = 0.0;
        for (TransferIssueItemRowDto item : issueItems) {
            tot += item.getLineTotal();
        }
        return tot;
    }

    public void makeNull() {
        requestedBill = null;
        requestedBillId = null;
        issuedBill = null;
        issueItems = null;
        printDto = null;
        printPreview = false;
        draftMode = false;
        blockingPendingDrafts = null;
        stockWarningAcknowledged = false;
    }

    public List<com.divudi.domain.core.data.admin.ConfigOptionInfo> getConfigOptionsForDevelopers() {
        List<com.divudi.domain.core.data.admin.ConfigOptionInfo> list = new ArrayList<>();
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Transfer is by Purchase Rate", "Use purchase rate as transfer rate (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Transfer is by Cost Rate", "Use cost rate as transfer rate (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Transfer is by Retail Rate", "Use retail rate as transfer rate (default true)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Transfer Issue - Prefix + Department Code + Institution Code + Year + Yearly Number", "Yearly dept+inst number strategy (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Transfer Issue - Prefix + Institution Code + Department Code + Year + Yearly Number", "Yearly inst+dept number strategy (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Bill Number Generation Strategy for Pharmacy Transfer Issue - Prefix + Institution Code + Year + Yearly Number", "Institution-wide yearly number strategy (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Transfer Issue A4 Paper", "Enable A4 print format for transfer issue (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Transfer Issue Bill Footer CSS", "CSS for the footer area", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Transfer Issue Bill Footer Text", "Footer text (HTML supported)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Report Font Size of Item List in Pharmacy Disbursement Reports", "Font size for item list (default 10pt)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Serial Number", "Show serial number column (default true)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Date of Expiary", "Show date of expiry column (default true)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Code", "Show item code column (default true)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Purchase Rate", "Show purchase rate column (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Purchase Value", "Show purchase value column (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Retail Sale Rate", "Show retail rate column (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Retail Sale Value", "Show retail value column (default false)", OptionScope.APPLICATION));
        list.add(new com.divudi.domain.core.data.admin.ConfigOptionInfo("Pharmacy Disbursement Reports - Display Cost Value", "Show cost value column (default false)", OptionScope.APPLICATION));
        return list;
    }

    private void buildIssueBillHeader() {
        issuedBill.setBillType(BillType.PharmacyTransferIssue);
        issuedBill.setBillTypeAtomic(BillTypeAtomic.PHARMACY_ISSUE);
        issuedBill.setBackwardReferenceBill(requestedBill);
        issuedBill.setReferenceBill(requestedBill);
        issuedBill.setFromInstitution(sessionController.getInstitution());
        issuedBill.setFromDepartment(sessionController.getDepartment());
        issuedBill.setToInstitution(requestedBill.getFromInstitution() != null
                ? requestedBill.getFromInstitution() : requestedBill.getInstitution());
        issuedBill.setToDepartment(requestedBill.getFromDepartment() != null
                ? requestedBill.getFromDepartment() : requestedBill.getDepartment());
        issuedBill.setInstitution(sessionController.getInstitution());
        issuedBill.setDepartment(sessionController.getDepartment());
        issuedBill.setCreater(sessionController.getLoggedUser());
        issuedBill.setCreatedAt(new Date());
        stampDepartmentTypeIfMissing();
    }

    private void stampDepartmentTypeIfMissing() {
        if (issuedBill.getDepartmentType() != null) {
            return;
        }
        if (requestedBill != null && requestedBill.getDepartmentType() != null) {
            issuedBill.setDepartmentType(requestedBill.getDepartmentType());
            return;
        }
        if (issueItems != null && !issueItems.isEmpty()) {
            String dt = issueItems.get(0).getDepartmentType();
            issuedBill.setDepartmentType(dt != null ? DepartmentType.valueOf(dt) : DepartmentType.Pharmacy);
        }
    }

    private void applyBillNumbers(Bill bill) {
        String deptId;
        if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Transfer Issue - Prefix + Department Code + Institution Code + Year + Yearly Number", false)) {
            deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixDeptInsYearCount(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_ISSUE);
        } else {
            if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Transfer Issue - Prefix + Institution Code + Department Code + Year + Yearly Number", false)) {
                deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsDeptYearCount(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_ISSUE);
            } else {
                if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Transfer Issue - Prefix + Institution Code + Year + Yearly Number", false)) {
                    deptId = billNumberBean.departmentBillNumberGeneratorYearlyWithPrefixInsYearCountInstitutionWide(sessionController.getDepartment(), BillTypeAtomic.PHARMACY_ISSUE);
                } else {
                    if (sessionController.getApplicationPreference().isDepNumGenFromToDepartment()) {
                        deptId = billNumberBean.departmentBillNumberGenerator(sessionController.getDepartment(), bill.getToDepartment(), BillType.PharmacyTransferIssue, BillClassType.BilledBill, BillNumberSuffix.PHTI);
                    } else {
                        deptId = billNumberBean.institutionBillNumberGenerator(sessionController.getDepartment(), BillType.PharmacyTransferIssue, BillClassType.BilledBill, BillNumberSuffix.PHTI);
                    }
                }
            }
        }
        String insId;
        if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Transfer Issue - Prefix + Institution Code + Year + Yearly Number", false)) {
            insId = deptId;
        } else {
            if (configOptionApplicationController.getBooleanValueByKey("Bill Number Generation Strategy for Pharmacy Transfer Issue - Prefix + Department Code + Institution Code + Year + Yearly Number", false)) {
                insId = deptId;
            } else {
                insId = billNumberBean.institutionBillNumberGenerator(sessionController.getInstitution(), BillType.PharmacyTransferIssue, BillClassType.BilledBill, BillNumberSuffix.PHTI);
            }
        }
        bill.setDeptId(deptId);
        bill.setInsId(insId);
    }

    private void enrichPrintDto(TransferIssuePrintDto dto, Bill bill) {
        if (dto == null) {
            return;
        }

        // From department (issuing dept = logged-in dept)
        Department fromDept = sessionController.getDepartment();
        if (fromDept != null) {
            dto.setFromDepartmentName(safeStr(fromDept.getName()));
            dto.setDepartmentPrintingName(fromDept.getPrintingName() != null
                    ? fromDept.getPrintingName() : safeStr(fromDept.getName()));
            dto.setDepartmentAddress(safeStr(fromDept.getAddress()));
            dto.setDepartmentPhone1(safeStr(fromDept.getTelephone1()));
            dto.setDepartmentPhone2(safeStr(fromDept.getTelephone2()));
            dto.setDepartmentFax(safeStr(fromDept.getFax()));
            dto.setDepartmentEmail(safeStr(fromDept.getEmail()));
        }

        // Institution
        Institution inst = sessionController.getInstitution();
        if (inst != null) {
            dto.setInstitutionName(safeStr(inst.getName()));
            dto.setInstitutionAddress(safeStr(inst.getAddress()));
            dto.setInstitutionFax(safeStr(inst.getFax()));
            dto.setInstitutionEmail(safeStr(inst.getEmail()));
            dto.setInstitutionPhone(safeStr(inst.getPhone()));
        }

        // Issued-by details
        WebUser loggedUser = sessionController.getLoggedUser();
        if (loggedUser != null) {
            dto.setIssuedByName(loggedUser.getWebUserPerson() != null
                    ? safeStr(loggedUser.getWebUserPerson().getName()) : "");
            dto.setIssuedByStaffCode(loggedUser.getStaff() != null
                    ? safeStr(loggedUser.getStaff().getCode()) : "");
        }

        // To-department (receiving dept = request bill's from-department)
        if (requestedBill != null) {
            Department toDept = requestedBill.getFromDepartment() != null
                    ? requestedBill.getFromDepartment() : requestedBill.getDepartment();
            if (toDept != null) {
                dto.setToDepartmentName(safeStr(toDept.getName()));
            }
            dto.setRequestedAt(requestedBill.getCreatedAt());
            dto.setRequestNo(safeStr(requestedBill.getDeptId()));
        }

        // To-staff details
        if (bill.getToStaff() != null && bill.getToStaff().getPerson() != null) {
            dto.setToStaffName(safeStr(bill.getToStaff().getPerson().getNameWithTitle()));
            dto.setToStaffCode(bill.getToStaff().getCode() != null ? bill.getToStaff().getCode() : "");
        }

        // Issue bill details
        dto.setIssueNo(safeStr(bill.getDeptId()));
        dto.setIssuedAt(bill.getCreatedAt());

        // Footer / template config
        dto.setFooterCss(configOptionApplicationController
                .getLongTextValueByKey("Pharmacy Transfer Issue Bill Footer CSS"));
        dto.setFooterText(configOptionApplicationController
                .getLongTextValueByKey("Pharmacy Transfer Issue Bill Footer Text"));
    }

    public String getRequestedBillToDepartmentName() {
        if (requestedBill == null) return "";
        com.divudi.core.entity.Department dept = requestedBill.getFromDepartment() != null
                ? requestedBill.getFromDepartment()
                : requestedBill.getDepartment();
        return dept != null ? safeStr(dept.getName()) : "";
    }

    private static String safeStr(String s) {
        return s != null ? s : "";
    }

    public Bill getRequestedBill() {
        if (requestedBill == null) {
            requestedBill = new BilledBill();
        }
        return requestedBill;
    }

    public void setRequestedBill(Bill requestedBill) {
        this.requestedBill = requestedBill;
    }

    public Long getRequestedBillId() {
        return requestedBillId;
    }

    public void setRequestedBillId(Long requestedBillId) {
        this.requestedBillId = requestedBillId;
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

    public List<TransferIssueItemRowDto> getIssueItems() {
        if (issueItems == null) {
            issueItems = new ArrayList<>();
        }
        return issueItems;
    }

    public void setIssueItems(List<TransferIssueItemRowDto> issueItems) {
        this.issueItems = issueItems;
    }

    public TransferIssuePrintDto getPrintDto() {
        return printDto;
    }

    public void setPrintDto(TransferIssuePrintDto printDto) {
        this.printDto = printDto;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public void setPrintPreview(boolean printPreview) {
        this.printPreview = printPreview;
    }

    public boolean isDraftMode() {
        return draftMode;
    }

    public void setDraftMode(boolean draftMode) {
        this.draftMode = draftMode;
    }

    public boolean isAwaitingApprovalReadOnly() {
        return draftMode && getIssuedBill().isCompleted();
    }

    public List<Bill> getBlockingPendingDrafts() {
        return blockingPendingDrafts;
    }

    private boolean isAuthorized(String action, String requiredPrivilege) {
        if (webUserController == null || sessionController == null) {
            LOGGER.log(Level.SEVERE, "Authorization failed - missing controllers: action={0}, userId=null, billId={1}",
                    new Object[]{action, issuedBill != null ? issuedBill.getId() : "null"});
            return false;
        }

        if (!webUserController.hasPrivilege(requiredPrivilege)) {
            // Audit denied access attempt
            Long userId = sessionController.getLoggedUser() != null ? sessionController.getLoggedUser().getId() : null;
            Long billId = issuedBill != null ? issuedBill.getId() : null;

            LOGGER.log(Level.WARNING, "SECURITY: Unauthorized Pharmacy Transfer Issue (native) access attempt - action={0}, userId={1}, billId={2}, requiredPrivilege={3}",
                    new Object[]{action, userId, billId, requiredPrivilege});

            JsfUtil.addErrorMessage("You don't have permission to " + action.toLowerCase() + " fast transfer issues.");
            return false;
        }

        return true;
    }
}
