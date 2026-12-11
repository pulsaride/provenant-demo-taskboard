package com.divudi.adapters.out.legacy.bean.collectingCentre;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.BillSearch;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.DepartmentType;
import com.divudi.domain.core.data.Privileges;
import com.divudi.adapters.out.legacy.core.data.dataStructure.SearchKeyword;
import com.divudi.domain.core.data.lab.CollectingCentreBillingType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Institution;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.BillService;
import jakarta.inject.Named;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@SessionScope
public class CollectingCentreSelfSearchController implements Serializable {

    private static final long serialVersionUID = 1L;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillService billService;

    private final SessionController sessionController;

    private final BillSearch billSearch;

    private final CollectingCentreSelfCommonController collectingCentreSelfCommonController;

    private static final String SUBMITTED_BILL_ID_PARAM = "ccSelfBillId";

    private Date fromDate;

    private Date toDate;

    private SearchKeyword searchKeyword;

    private CollectingCentreBillingType ccBillingType;

    private List<Bill> bills;

    private Bill viewingBill;

    public CollectingCentreSelfSearchController(SessionController sessionController, BillSearch billSearch, CollectingCentreSelfCommonController collectingCentreSelfCommonController) {
        this.sessionController = sessionController;
        this.billSearch = billSearch;
        this.collectingCentreSelfCommonController = collectingCentreSelfCommonController;
    }

    public String navigateToSearchBills() {
        if (!collectingCentreSelfCommonController.hasSelfPrivilege(Privileges.CcSelfSearchBills)) {
            return collectingCentreSelfCommonController.navigateToSelfUnauthorized(Privileges.CcSelfSearchBills);
        }
        fromDate = CommonFunctions.getStartOfDay();
        toDate = CommonFunctions.getEndOfDay();
        searchKeyword = new SearchKeyword();
        ccBillingType = null;
        bills = null;
        return "/collecting_centre/cc_self_search_bills?faces-redirect=true";
    }

    public String navigateBackToSearchBills() {
        if (!collectingCentreSelfCommonController.hasSelfPrivilege(Privileges.CcSelfSearchBills)) {
            return collectingCentreSelfCommonController.navigateToSelfUnauthorized(Privileges.CcSelfSearchBills);
        }
        viewingBill = null;
        return "/collecting_centre/cc_self_search_bills?faces-redirect=true";
    }

    public boolean isCanOpenBill() {
        return (collectingCentreSelfCommonController.hasSelfPrivilege(Privileges.CcSelfBillReprint) || collectingCentreSelfCommonController.hasSelfPrivilege(Privileges.CcSelfBillCancel)) || collectingCentreSelfCommonController.hasSelfPrivilege(Privileges.CcSelfBillRefund);
    }

    public String navigateToReprintBill(Bill bill) {
        if (!isCanOpenBill()) {
            return collectingCentreSelfCommonController.navigateToSelfUnauthorized(Privileges.CcSelfBillReprint);
        }
        if (bill == null || bill.getId() == null) {
            JsfUtil.addErrorMessage("No bill selected");
            return null;
        }
        Bill fetched = billFacade.find(bill.getId());
        if (fetched == null || !isOwnBill(fetched)) {
            JsfUtil.addErrorMessage("This bill does not belong to your collecting centre");
            return null;
        }
        fetched.setBillItems(billService.fetchBillItems(fetched));
        viewingBill = fetched;
        return "/collecting_centre/cc_self_bill_reprint?faces-redirect=true";
    }

    public String navigateBackToReprintBill() {
        if (viewingBill == null) {
            return navigateBackToSearchBills();
        }
        return navigateToReprintBill(viewingBill);
    }

    public String navigateToOriginalBillPrint() {
        if (!collectingCentreSelfCommonController.hasSelfPrivilege(Privileges.CcSelfBillReprint)) {
            return collectingCentreSelfCommonController.navigateToSelfUnauthorized(Privileges.CcSelfBillReprint);
        }
        if (!isViewingOwnBill()) {
            return null;
        }
        return "/collecting_centre/cc_self_bill_original_print?faces-redirect=true";
    }

    public String navigateToCancelBill() {
        if (!collectingCentreSelfCommonController.hasSelfPrivilege(Privileges.CcSelfBillCancel)) {
            return collectingCentreSelfCommonController.navigateToSelfUnauthorized(Privileges.CcSelfBillCancel);
        }
        if (!isViewingOwnBill() || !isSelfBillOrError(viewingBill)) {
            return null;
        }
        billSearch.setBill(viewingBill);
        billSearch.setComment(null);
        String outcome = billSearch.navigateToCancelCollectingCentreBill();
        if (outcome != null && outcome.startsWith("/collecting_centre/bill_cancel")) {
            return "/collecting_centre/cc_self_bill_cancel?faces-redirect=true";
        }
        return outcome;
    }

    public String navigateToRefundBill() {
        if (!collectingCentreSelfCommonController.hasSelfPrivilege(Privileges.CcSelfBillRefund)) {
            return collectingCentreSelfCommonController.navigateToSelfUnauthorized(Privileges.CcSelfBillRefund);
        }
        if (!isViewingOwnBill() || !isSelfBillOrError(viewingBill)) {
            return null;
        }
        billSearch.setBill(viewingBill);
        billSearch.setComment(null);
        billSearch.setRefundingItems(new ArrayList<>());
        billSearch.setRefundAmount(0.0);
        String outcome = billSearch.navigateToRefundCollectingCentreBill();
        if (outcome == null || outcome.isEmpty()) {
            return outcome;
        }
        return "/collecting_centre/cc_self_bill_refund?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:fetchSubmittedOwnBill)
    public void cancelBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for cancelBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:fetchSubmittedOwnBill)
    public String refundBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for refundBill — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:external_context_member_not_in_table:getRequestParameterMap)
    private Bill fetchSubmittedOwnBill() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for fetchSubmittedOwnBill — see lower::lir's module docs");
    }

    private boolean isViewingOwnBill() {
        if (viewingBill == null || viewingBill.getId() == null) {
            JsfUtil.addErrorMessage("No bill selected");
            return false;
        }
        if (!isOwnBill(viewingBill)) {
            JsfUtil.addErrorMessage("This bill does not belong to your collecting centre");
            return false;
        }
        return true;
    }

    public boolean isViewingSelfBill() {
        return isSelfBill(viewingBill);
    }

    private boolean isSelfBillOrError(Bill bill) {
        if (!isSelfBill(bill)) {
            JsfUtil.addErrorMessage("This is a Hospital Billing bill and cannot be cancelled or refunded here");
            return false;
        }
        return true;
    }

    private boolean isSelfBill(Bill bill) {
        return ((bill != null) && (bill.getDepartment() != null)) && (bill.getDepartment().getDepartmentType() == DepartmentType.CollectingCentre);
    }

    public void searchBills() {
        bills = null;
        if (!collectingCentreSelfCommonController.checkSelfPrivilege(Privileges.CcSelfSearchBills)) {
            return;
        }
        Institution collectingCentre = sessionController.getInstitution();
        if (collectingCentre == null) {
            JsfUtil.addErrorMessage("Collecting centre not found for the logged department");
            return;
        }
        if (fromDate == null || toDate == null) {
            JsfUtil.addErrorMessage("Please select From and To dates");
            return;
        }

        Map<String, Object> params = new HashMap<>();
        String jpql = "select bill "
                + " from BilledBill bill "
                + " where bill.billType = :billType "
                + " and bill.fromInstitution = :cc "
                + " and bill.createdAt between :fromDate and :toDate "
                + " and bill.retired = false ";

        SearchKeyword sk = getSearchKeyword();

        if (hasText(sk.getBillNo())) {
            jpql += " and (bill.insId like :billNo or bill.deptId like :billNo) ";
            params.put("billNo", "%" + sk.getBillNo().trim().toUpperCase() + "%");
        }

        if (hasText(sk.getPatientName())) {
            jpql += " and bill.patient.person.name like :patientName ";
            params.put("patientName", "%" + sk.getPatientName().trim().toUpperCase() + "%");
        }

        if (hasText(sk.getPatientPhone())) {
            jpql += " and bill.patient.person.phone like :patientPhone ";
            params.put("patientPhone", "%" + sk.getPatientPhone().trim() + "%");
        }

        // Bills saved before ccBillingType existed have it null; the list shows
        // those as Hospital Billing, so the filter does the same.
        if (ccBillingType == CollectingCentreBillingType.HOSPITAL_BILLING) {
            jpql += " and (bill.ccBillingType = :ccBillingType or bill.ccBillingType is null) ";
            params.put("ccBillingType", ccBillingType);
        } else if (ccBillingType != null) {
            jpql += " and bill.ccBillingType = :ccBillingType ";
            params.put("ccBillingType", ccBillingType);
        }

        jpql += " order by bill.createdAt desc ";

        params.put("billType", BillType.CollectingCentreBill);
        params.put("cc", collectingCentre);
        params.put("fromDate", fromDate);
        params.put("toDate", toDate);

        bills = billFacade.findByJpqlWithoutCache(jpql, params, TemporalType.TIMESTAMP);
    }

    private boolean isOwnBill(Bill bill) {
        Institution collectingCentre = sessionController.getInstitution();
        return ((collectingCentre != null) && (bill.getFromInstitution() != null)) && collectingCentre.equals(bill.getFromInstitution());
    }

    private boolean hasText(String value) {
        return value != null && !value.trim().isEmpty();
    }

    private Double parseAmount(String value) {
        try {
            return Double.valueOf(value.trim().replace(",", ""));
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public Date getFromDate() {
        if (fromDate == null) {
            fromDate = CommonFunctions.getStartOfDay();
        }
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        if (toDate == null) {
            toDate = CommonFunctions.getEndOfDay();
        }
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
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

    public CollectingCentreBillingType getCcBillingType() {
        return ccBillingType;
    }

    public void setCcBillingType(CollectingCentreBillingType ccBillingType) {
        this.ccBillingType = ccBillingType;
    }

    public CollectingCentreBillingType[] getCcBillingTypes() {
        return CollectingCentreBillingType.values();
    }

    public List<Bill> getBills() {
        return bills;
    }

    public void setBills(List<Bill> bills) {
        this.bills = bills;
    }

    public Bill getViewingBill() {
        return viewingBill;
    }

    public void setViewingBill(Bill viewingBill) {
        this.viewingBill = viewingBill;
    }
}
