package com.divudi.adapters.out.legacy.bean.cashTransaction;

import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;

import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.Privileges;
import com.divudi.domain.core.data.RequestStatus;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.Request;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.domain.service.NonCashSettlementException;
import com.divudi.adapters.out.legacy.service.PaymentSettlementService;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@Scope(value = "conversation", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class NonCashSettlementApprovalController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final String PRIVILEGE = Privileges.ApproveNonCashSettlement.name();

    @Autowired
    @Lazy
    private PaymentSettlementService paymentSettlementService;

    private final SessionController sessionController;

    private final WebUserController webUserController;

    private RequestStatus status = RequestStatus.PENDING;

    private Department department;

    private Date fromDate;

    private Date toDate;

    private List<Request> requests = new ArrayList<>();

    private Request selected;

    private List<Payment> selectedPayments = new ArrayList<>();

    private String rejectReason;

    private boolean acting;

    private Long pendingCount;

    public NonCashSettlementApprovalController(SessionController sessionController, WebUserController webUserController) {
        this.sessionController = sessionController;
        this.webUserController = webUserController;
    }

    public String navigateToApprovals() {
        return "/cashier/non_cash_settlement_approvals?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:search)
    public void init() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for init — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:findRequests)
    public void search() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for search — see lower::lir's module docs");
    }

    public void select(Request r) {
        selected = r;
        selectedPayments = r == null ? new ArrayList<>()
                : paymentSettlementService.findPaymentsOfSettlementBill(r.getBill());
        rejectReason = null;
    }

    public boolean canAct(Request r) {
        return r != null
                && (r.getStatus() == RequestStatus.PENDING || r.getStatus() == RequestStatus.UNDER_REVIEW)
                && sessionController.getLoggedUser() != null
                && webUserController.hasPrivilege(PRIVILEGE)
                && !Objects.equals(sessionController.getLoggedUser(), r.getRequester());
    }

    public String actionBlockedReason(Request r) {
        if (r == null) {
            return "";
        }
        if (!webUserController.hasPrivilege(PRIVILEGE)) {
            return "You need the Approve Non-Cash Settlement privilege.";
        }
        if (sessionController.getLoggedUser() == null
                || Objects.equals(sessionController.getLoggedUser(), r.getRequester())) {
            return "You cannot approve or reject your own request.";
        }
        if (r.getStatus() != RequestStatus.PENDING && r.getStatus() != RequestStatus.UNDER_REVIEW) {
            return "This request is no longer pending.";
        }
        return "";
    }

    // TODO(body: retention_calls_stubbed_member:search)
    public void approve() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for approve — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:search)
    public void reject() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for reject — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:search)
    private void refreshKeepingSelection(Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for refreshKeepingSelection — see lower::lir's module docs");
    }

    public long getPendingCount() {
        if (pendingCount == null) {
            pendingCount = paymentSettlementService.countPendingRequests();
        }
        return pendingCount;
    }

    public double getSelectedTotal() {
        double t = 0.0;
        for (Payment p : selectedPayments) {
            t += p.getPaidValue();
        }
        return t;
    }

    public RequestStatus[] getStatuses() {
        return new RequestStatus[]{RequestStatus.PENDING, RequestStatus.APPROVED,
            RequestStatus.REJECTED, RequestStatus.CANCELLED};
    }

    public RequestStatus getStatus() {
        return status;
    }

    public void setStatus(RequestStatus status) {
        this.status = status;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public List<Request> getRequests() {
        return requests;
    }

    public Request getSelected() {
        return selected;
    }

    public List<Payment> getSelectedPayments() {
        return selectedPayments;
    }

    public String getRejectReason() {
        return rejectReason;
    }

    public void setRejectReason(String rejectReason) {
        this.rejectReason = rejectReason;
    }
}
