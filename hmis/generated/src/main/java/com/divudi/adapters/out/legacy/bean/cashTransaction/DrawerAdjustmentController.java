package com.divudi.adapters.out.legacy.bean.cashTransaction;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;
import com.divudi.domain.core.data.BillClassType;
import com.divudi.domain.core.data.BillNumberSuffix;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.RequestStatus;
import com.divudi.domain.core.data.RequestType;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BilledBill;
import com.divudi.core.entity.Request;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.cashTransaction.Drawer;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.ejb.BillNumberGenerator;
import com.divudi.adapters.out.legacy.service.RequestService;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.Calendar;
import java.util.Date;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_reference_not_carried: drawerService: target_not_managed)
// TODO(constructor_injection: ctor_injection_field_reassigned)
@Named
@SessionScope
public class DrawerAdjustmentController implements Serializable {

    public DrawerAdjustmentController() {
    }

    @Inject
    SessionController sessionController;

    @Inject
    WebUserController webUserController;

    @Inject
    RequestService requestService;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    BillNumberGenerator billNumberBean;

    private WebUser targetDrawerUser;

    private PaymentMethod paymentMethod;

    private Double adjustmentDelta;

    private String reason;

    public String navigateToRequestAdjustment() {
        WebUser loggedUser = sessionController.getLoggedUser();
        if (requestService.hasPendingDrawerAdjustmentRequest(loggedUser)) {
            JsfUtil.addErrorMessage("You already have a pending drawer adjustment request. Please wait for it to be approved or rejected before submitting a new one.");
            return "";
        }
        makeNull();
        targetDrawerUser = loggedUser;
        return "/cashier/drawer_adjustment_request?faces-redirect=true";
    }

    public String navigateToAdminAdjustment() {
        if (!webUserController.hasPrivilege("DrawerAdjustmentDirect")) {
            JsfUtil.addErrorMessage("You are not authorized to perform direct drawer adjustments.");
            return "";
        }
        makeNull();
        return "/cashier/drawer_adjustment_admin?faces-redirect=true";
    }

    public String submitAdjustmentRequest() {
        if (requestService.hasPendingDrawerAdjustmentRequest(sessionController.getLoggedUser())) {
            JsfUtil.addErrorMessage("You already have a pending drawer adjustment request. Please wait for it to be approved or rejected before submitting a new one.");
            return "";
        }
        if (!validateInput(true)) {
            return "";
        }

        Bill bill = createAndPersistAdjustmentBill(sessionController.getLoggedUser());

        Request request = new Request();
        request.setRequestType(RequestType.DRAWER_ADJUSTMENT);
        request.setStatus(RequestStatus.PENDING);
        request.setBill(bill);
        request.setRequester(sessionController.getLoggedUser());
        request.setRequestAt(new Date());
        request.setRequestReason(reason);
        request.setTargetWebUser(targetDrawerUser);
        request.setPaymentMethod(paymentMethod);
        request.setInstitution(sessionController.getInstitution());
        request.setDepartment(sessionController.getDepartment());

        requestService.save(request, sessionController.getLoggedUser());
        request.setRequestNo("DRADJ-" + request.getId());
        requestService.save(request, sessionController.getLoggedUser());

        JsfUtil.addSuccessMessage("Drawer adjustment request submitted successfully. Request No: " + request.getRequestNo());
        makeNull();
        return "/cashier/index?faces-redirect=true";
    }

    // TODO(body: retention_calls_stubbed_member:drawerService)
    public String applyDirectAdjustment() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for applyDirectAdjustment — see lower::lir's module docs");
    }

    private boolean validateInput(boolean requireTargetUser) {
        if (requireTargetUser && (targetDrawerUser == null)) {
            JsfUtil.addErrorMessage("Target user is not set.");
            return false;
        }
        if (paymentMethod == null) {
            JsfUtil.addErrorMessage("Please select a payment method.");
            return false;
        }
        if (adjustmentDelta == null) {
            JsfUtil.addErrorMessage("Please enter an adjustment amount.");
            return false;
        }
        if ((reason == null) || reason.trim().isEmpty()) {
            JsfUtil.addErrorMessage("Please provide a reason for the adjustment.");
            return false;
        }
        return true;
    }

    private Bill createAndPersistAdjustmentBill(WebUser creator) {
        BilledBill bill = new BilledBill();
        bill.setBillType(BillType.DrawerAdjustment);
        bill.setBillTypeAtomic(BillTypeAtomic.DRAWER_ADJUSTMENT);
        bill.setCreatedAt(Calendar.getInstance().getTime());
        bill.setCreater(creator);
        bill.setDeptId(billNumberBean.institutionBillNumberGenerator(sessionController.getDepartment(), BillType.DrawerAdjustment, BillClassType.BilledBill, BillNumberSuffix.DRADJ));
        bill.setInsId(billNumberBean.institutionBillNumberGenerator(sessionController.getInstitution(), BillType.DrawerAdjustment, BillClassType.BilledBill, BillNumberSuffix.DRADJ));
        bill.setDepartment(sessionController.getDepartment());
        bill.setInstitution(sessionController.getInstitution());
        bill.setFromDepartment(sessionController.getDepartment());
        bill.setFromInstitution(sessionController.getInstitution());
        bill.setNetTotal(adjustmentDelta);
        bill.setComments(reason);
        billFacade.create(bill);
        return bill;
    }

    public void makeNull() {
        targetDrawerUser = null;
        paymentMethod = null;
        adjustmentDelta = null;
        reason = null;
    }

    public boolean isHasPendingRequest() {
        return requestService.hasPendingDrawerAdjustmentRequest(sessionController.getLoggedUser());
    }

    // TODO(body: retention_calls_stubbed_member:drawerService)
    public Double getCurrentBalance() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getCurrentBalance — see lower::lir's module docs");
    }

    public Double getBalanceAfterAdjustment() {
        Double current = getCurrentBalance();
        if ((current == null) || (adjustmentDelta == null)) {
            return null;
        }
        return current + adjustmentDelta;
    }

    public WebUser getTargetDrawerUser() {
        return targetDrawerUser;
    }

    public void setTargetDrawerUser(WebUser targetDrawerUser) {
        this.targetDrawerUser = targetDrawerUser;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public Double getAdjustmentDelta() {
        return adjustmentDelta;
    }

    public void setAdjustmentDelta(Double adjustmentDelta) {
        this.adjustmentDelta = adjustmentDelta;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public SessionController getSessionController() {
        return sessionController;
    }

    public void setSessionController(SessionController sessionController) {
        this.sessionController = sessionController;
    }

    public BillFacade getBillFacade() {
        return billFacade;
    }

    public void setBillFacade(BillFacade billFacade) {
        this.billFacade = billFacade;
    }

    public BillNumberGenerator getBillNumberBean() {
        return billNumberBean;
    }

    public void setBillNumberBean(BillNumberGenerator billNumberBean) {
        this.billNumberBean = billNumberBean;
    }
}
