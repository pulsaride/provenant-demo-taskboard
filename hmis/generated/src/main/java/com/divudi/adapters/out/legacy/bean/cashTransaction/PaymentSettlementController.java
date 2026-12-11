package com.divudi.adapters.out.legacy.bean.cashTransaction;

import org.springframework.web.context.annotation.RequestScope;

import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.Privileges;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Payment;
import com.divudi.core.entity.Request;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.domain.service.NonCashSettlementException;
import com.divudi.adapters.out.legacy.service.PaymentSettlementService;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Named
@RequestScope
public class PaymentSettlementController implements Serializable {

    private static final long serialVersionUID = 1L;

    private static final String PRIVILEGE = Privileges.SettleNonCashPayments.name();

    @Autowired
    @Lazy
    private PaymentSettlementService paymentSettlementService;

    private final SessionController sessionController;

    private final WebUserController webUserController;

    private List<Department> availableDepartments = new ArrayList<>();

    private Department selectedDepartment;

    private List<Payment> pendingPayments = new ArrayList<>();

    private List<Payment> selectedPayments = new ArrayList<>();

    private String referenceNumber;

    private String comments;

    private Bill lastSettlementBill;

    private List<Payment> lastSettledPayments = new ArrayList<>();

    private boolean settling;

    private boolean printPreview;

    private List<Request> myPendingRequests = new ArrayList<>();

    private Request lastRequest;

    public PaymentSettlementController(SessionController sessionController, WebUserController webUserController) {
        this.sessionController = sessionController;
        this.webUserController = webUserController;
    }

    public void loadPending() {
        // Always reset the print-preview flag on entry so a fresh navigation
        // (or back-button) lands on the form, not on a stale preview.
        printPreview = false;
        lastSettlementBill = null;
        lastRequest = null;
        lastSettledPayments = new ArrayList<>();
        if (!webUserController.hasPrivilege(PRIVILEGE)) {
            JsfUtil.addErrorMessage("You do not have the required privilege to settle non-cash payments.");
            availableDepartments = new ArrayList<>();
            pendingPayments = new ArrayList<>();
            myPendingRequests = new ArrayList<>();
            return;
        }
        availableDepartments = paymentSettlementService.findPendingSettlementDepartments(
                sessionController.getLoggedUser());
        selectedDepartment = null;
        pendingPayments = new ArrayList<>();
        selectedPayments = new ArrayList<>();
        referenceNumber = null;
        comments = null;
        myPendingRequests = paymentSettlementService.findPendingRequestsOf(sessionController.getLoggedUser());
    }

    public void prepareNewSettlement() {
        loadPending();
    }

    public void onDepartmentChange() {
        selectedPayments = new ArrayList<>();
        if (selectedDepartment == null) {
            pendingPayments = new ArrayList<>();
            return;
        }
        pendingPayments = paymentSettlementService.findPendingSettlementPayments(sessionController.getLoggedUser(), selectedDepartment);
    }

    public String settleSelected() {
        if (settling) {
            return "";
        }
        if (!webUserController.hasPrivilege(PRIVILEGE)) {
            JsfUtil.addErrorMessage("You do not have the required privilege to settle non-cash payments.");
            return "";
        }
        if (selectedDepartment == null) {
            JsfUtil.addErrorMessage("Select a department first.");
            return "";
        }
        if (selectedPayments == null || selectedPayments.isEmpty()) {
            JsfUtil.addErrorMessage("Select at least one payment to settle.");
            return "";
        }
        if (referenceNumber == null || referenceNumber.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Reference number is required.");
            return "";
        }
        try {
            settling = true;
            // Snapshot the list before requestSettlement touches the Payment objects.
            // NOTE: this is a SHALLOW copy - the snapshot holds references to the
            // same Payment instances the service then updates (it only links each
            // payment to the pending settlement bill; paymentSettled and
            // currentHolder change later, on approval). The preview only reads
            // fields the service does NOT touch (paymentMethod, bill.deptId,
            // referenceNo, bank.name, paidValue, createdAt). Do not add any
            // currentHolder / paymentSettled bindings to the preview without
            // first deep-copying or projecting to a DTO.
            List<Payment> snapshot = new ArrayList<>(selectedPayments);
            lastSettlementBill = paymentSettlementService.requestSettlement(
                    selectedPayments,
                    referenceNumber.trim(),
                    comments,
                    sessionController.getLoggedUser());
            lastSettledPayments = snapshot;
            lastRequest = paymentSettlementService.findPendingRequestsOf(sessionController.getLoggedUser())
                    .stream()
                    .filter(r -> r.getBill() != null && r.getBill().equals(lastSettlementBill))
                    .findFirst().orElse(null);
            myPendingRequests = paymentSettlementService.findPendingRequestsOf(sessionController.getLoggedUser());
            JsfUtil.addSuccessMessage("Settlement request " + (lastRequest == null ? "" : lastRequest.getRequestNo() + " ")
                    + "submitted for approval (" + snapshot.size() + " payment(s), "
                    + selectedDepartment.getName() + "). You cannot end your shift or create a handover until it is approved or rejected.");
            printPreview = true;
            return "";
        } catch (NonCashSettlementException e) {
            JsfUtil.addErrorMessage(e.getMessage());
            return "";
        } finally {
            settling = false;
        }
    }

    public void withdraw(Request request) {
        if (request == null) {
            return;
        }
        try {
            paymentSettlementService.withdrawSettlement(request.getId(), sessionController.getLoggedUser());
            JsfUtil.addSuccessMessage("Request " + request.getRequestNo() + " withdrawn. The payments are back in your pending list.");
        } catch (NonCashSettlementException e) {
            JsfUtil.addErrorMessage(e.getMessage());
        }
        loadPending();
    }

    public String navigateToSettleNonCash() {
        return "/cashier/settle_non_cash?faces-redirect=true";
    }

    public boolean isSettling() {
        return settling;
    }

    public boolean isPrintPreview() {
        return printPreview;
    }

    public List<Payment> getLastSettledPayments() {
        return lastSettledPayments;
    }

    public double getLastSettledTotal() {
        if (lastSettledPayments == null) {
            return 0.0;
        }
        double t = 0.0;
        for (Payment p : lastSettledPayments) {
            t += p.getPaidValue();
        }
        return t;
    }

    public double getSelectedTotal() {
        if (selectedPayments == null) {
            return 0.0;
        }
        double t = 0.0;
        for (Payment p : selectedPayments) {
            t += p.getPaidValue();
        }
        return t;
    }

    public List<Department> getAvailableDepartments() {
        return availableDepartments;
    }

    public Department getSelectedDepartment() {
        return selectedDepartment;
    }

    public void setSelectedDepartment(Department selectedDepartment) {
        this.selectedDepartment = selectedDepartment;
    }

    public List<Payment> getPendingPayments() {
        return pendingPayments;
    }

    public List<Payment> getSelectedPayments() {
        return selectedPayments;
    }

    public void setSelectedPayments(List<Payment> selectedPayments) {
        this.selectedPayments = selectedPayments;
    }

    public String getReferenceNumber() {
        return referenceNumber;
    }

    public void setReferenceNumber(String referenceNumber) {
        this.referenceNumber = referenceNumber;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public List<Request> getMyPendingRequests() {
        return myPendingRequests;
    }

    public Request getLastRequest() {
        return lastRequest;
    }

    public Bill getLastSettlementBill() {
        return lastSettlementBill;
    }
}
