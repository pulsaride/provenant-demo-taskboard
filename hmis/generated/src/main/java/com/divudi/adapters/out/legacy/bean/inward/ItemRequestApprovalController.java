package com.divudi.adapters.out.legacy.bean.inward;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.service.inward.ItemRequestApiService;
import com.divudi.domain.service.inward.ItemRequestException;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named(value = "itemRequestApprovalController")
@SessionScope
public class ItemRequestApprovalController implements Serializable {

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    private BillItemFacade billItemFacade;

    private final ItemRequestApiService itemRequestApiService;

    private final com.divudi.adapters.out.legacy.bean.inward.BillBhtController billBhtController;

    private final com.divudi.adapters.out.legacy.bean.pharmacy.InpatientDirectIssueNativeSqlController inpatientDirectIssueNativeSqlController;

    private final SessionController sessionController;

    private final WebUserController webUserController;

    private List<Bill> pendingRequests;

    private Bill selectedRequest;

    private String rejectionReason;

    private final Map<Long, List<BillItem>> remainingServiceLinesCache = new HashMap<>();

    private final Map<Long, List<BillItem>> remainingInventoryLinesCache = new HashMap<>();

    public ItemRequestApprovalController(ItemRequestApiService itemRequestApiService, com.divudi.adapters.out.legacy.bean.inward.BillBhtController billBhtController, com.divudi.adapters.out.legacy.bean.pharmacy.InpatientDirectIssueNativeSqlController inpatientDirectIssueNativeSqlController, SessionController sessionController, WebUserController webUserController) {
        this.itemRequestApiService = itemRequestApiService;
        this.billBhtController = billBhtController;
        this.inpatientDirectIssueNativeSqlController = inpatientDirectIssueNativeSqlController;
        this.sessionController = sessionController;
        this.webUserController = webUserController;
    }

    public String navigateToPendingRequests() {
        loadPendingRequests();
        return "/inward/item_request_pending_list?faces-redirect=true";
    }

    public void loadPendingRequests() {
        remainingServiceLinesCache.clear();
        remainingInventoryLinesCache.clear();

        Map<String, Object> params = new HashMap<>();
        String jpql = "select b from Bill b where b.retired=false and b.toDepartment=:toDep "
                + "and b.billType=:bTp and b.cancelled=false "
                + "order by b.createdAt desc";
        params.put("toDep", sessionController.getDepartment());
        params.put("bTp", BillType.InwardServiceItemRequest);

        List<Bill> results = billFacade.findByJpql(jpql, params);
        List<Bill> withRemainingLines = new ArrayList<>();
        for (Bill candidate : results != null ? results : new ArrayList<Bill>()) {
            if (!getRemainingServiceLines(candidate).isEmpty() || !getRemainingInventoryLines(candidate).isEmpty()) {
                withRemainingLines.add(candidate);
            }
        }
        pendingRequests = withRemainingLines;
    }

    public String processServices(Bill request) {
        if (!webUserController.hasPrivilege("InwardServiceItemRequestApproval")) {
            JsfUtil.addErrorMessage("You do not have privileges to process item/service requests.");
            return null;
        }
        if (request == null || !belongsToCurrentDepartment(request)) {
            JsfUtil.addErrorMessage("This request belongs to another department's queue.");
            loadPendingRequests();
            return null;
        }
        List<BillItem> remaining = getRemainingServiceLines(request);
        if (remaining.isEmpty()) {
            JsfUtil.addErrorMessage("No remaining service/investigation lines on this request.");
            return null;
        }
        return billBhtController.navigateToAddServicesFromItemRequest(request, remaining);
    }

    public String processInventory(Bill request) {
        if (!webUserController.hasPrivilege("InwardServiceItemRequestApproval")) {
            JsfUtil.addErrorMessage("You do not have privileges to process item/service requests.");
            return null;
        }
        if (request == null || !belongsToCurrentDepartment(request)) {
            JsfUtil.addErrorMessage("This request belongs to another department's queue.");
            loadPendingRequests();
            return null;
        }
        List<BillItem> remaining = getRemainingInventoryLines(request);
        if (remaining.isEmpty()) {
            JsfUtil.addErrorMessage("No remaining inventory lines on this request.");
            return null;
        }
        return inpatientDirectIssueNativeSqlController.navigateToDirectIssueFromItemRequest(request, remaining);
    }

    public void reject(Bill request, String reason) {
        if (!webUserController.hasPrivilege("InwardServiceItemRequestRejection")) {
            JsfUtil.addErrorMessage("You do not have privileges to reject item/service requests.");
            return;
        }
        if (request == null || request.getId() == null) {
            JsfUtil.addErrorMessage("No request selected.");
            return;
        }
        if (reason == null || reason.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Rejection reason is required");
            return;
        }
        if (!belongsToCurrentDepartment(request)) {
            JsfUtil.addErrorMessage("This request belongs to another department's queue.");
            loadPendingRequests();
            return;
        }
        List<BillItem> remaining = new ArrayList<>();
        remaining.addAll(getRemainingServiceLines(request));
        remaining.addAll(getRemainingInventoryLines(request));
        if (remaining.isEmpty()) {
            JsfUtil.addErrorMessage("This request has no remaining lines to reject.");
            return;
        }
        try {
            itemRequestApiService.rejectRemainingLines(request.getId(), remaining, reason, sessionController.getLoggedUser(), sessionController.getDepartment());
            JsfUtil.addSuccessMessage("Remaining lines rejected.");
        } catch (ItemRequestException | IllegalStateException e) {
            JsfUtil.addErrorMessage(e.getMessage());
        } catch (Exception e) {
            JsfUtil.addErrorMessage("Rejection failed: " + e.getMessage());
        }
        setRejectionReason(null);
        loadPendingRequests();
    }

    private boolean belongsToCurrentDepartment(Bill request) {
        return (((sessionController.getDepartment() != null) && (sessionController.getDepartment().getId() != null)) && (request.getToDepartment() != null)) && sessionController.getDepartment().getId().equals(request.getToDepartment().getId());
    }

    public List<BillItem> getRequestLines(Bill request) {
        if (request == null || request.getId() == null) {
            return new ArrayList<>();
        }
        Map<String, Object> params = new HashMap<>();
        params.put("b", request);
        List<BillItem> lines = billItemFacade.findByJpql(
                "select bi from BillItem bi where bi.retired=false and bi.bill=:b", params);
        return lines != null ? lines : new ArrayList<BillItem>();
    }

    public List<BillItem> getRemainingServiceLines(Bill request) {
        computeRemainingLinesIfAbsent(request);
        return request != null && request.getId() != null
                ? remainingServiceLinesCache.get(request.getId()) : new ArrayList<BillItem>();
    }

    public List<BillItem> getRemainingInventoryLines(Bill request) {
        computeRemainingLinesIfAbsent(request);
        return request != null && request.getId() != null
                ? remainingInventoryLinesCache.get(request.getId()) : new ArrayList<BillItem>();
    }

    private void computeRemainingLinesIfAbsent(Bill request) {
        if (request == null || request.getId() == null || remainingServiceLinesCache.containsKey(request.getId())) {
            return;
        }
        List<BillItem> remainingServices = new ArrayList<>();
        List<BillItem> remainingInventory = new ArrayList<>();
        for (BillItem line : getRequestLines(request)) {
            if (itemRequestApiService.isLineFulfilled(line)) {
                continue;
            }
            if (ItemRequestApiService.isServiceItem(line.getItem())) {
                remainingServices.add(line);
            } else {
                remainingInventory.add(line);
            }
        }
        remainingServiceLinesCache.put(request.getId(), remainingServices);
        remainingInventoryLinesCache.put(request.getId(), remainingInventory);
    }

    public List<Bill> getPendingRequests() {
        if (pendingRequests == null) {
            pendingRequests = new ArrayList<>();
        }
        return pendingRequests;
    }

    public void setPendingRequests(List<Bill> pendingRequests) {
        this.pendingRequests = pendingRequests;
    }

    public Bill getSelectedRequest() {
        return selectedRequest;
    }

    public void setSelectedRequest(Bill selectedRequest) {
        this.selectedRequest = selectedRequest;
    }

    public String getRejectionReason() {
        return rejectionReason;
    }

    public void setRejectionReason(String rejectionReason) {
        this.rejectionReason = rejectionReason;
    }
}
