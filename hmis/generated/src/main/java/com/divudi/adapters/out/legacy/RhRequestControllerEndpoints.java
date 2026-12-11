package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.RequestController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.PettyCashType;
import com.divudi.domain.core.data.RequestStatus;
import com.divudi.domain.core.data.RequestType;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhRequestControllerEndpoints {

    private final ObjectProvider<RequestController> requestControllerProvider;

    public RhRequestControllerEndpoints(ObjectProvider<RequestController> requestControllerProvider) {
        this.requestControllerProvider = requestControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/requestController/visitType")
    public ResponseEntity<String> apiRequestcontrollerVisittype() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getVisitType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/requestController/createRequestForPharmacyRetailSaleReturnById")
    public ResponseEntity<Void> apiRequestcontrollerCreaterequestforpharmacyretailsalereturnbyid(@RequestParam(name = "saleBillId", required = true) Long saleBillId, @RequestBody String body) {
        RequestController bean = requestControllerProvider.getObject();
        bean.setComment(body);
        bean.createRequestForPharmacyRetailSaleReturnById(saleBillId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/requestController/cancelRequestbyUser")
    public ResponseEntity<Void> apiRequestcontrollerCancelrequestbyuser(@RequestBody String body) {
        RequestController bean = requestControllerProvider.getObject();
        bean.setComment(body);
        bean.cancelRequestbyUser();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/requestController/approveDrawerAdjustmentRequest")
    public ResponseEntity<Void> apiRequestcontrollerApprovedraweradjustmentrequest(@RequestBody String body) {
        RequestController bean = requestControllerProvider.getObject();
        bean.setComment(body);
        bean.approveDrawerAdjustmentRequest();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/requestController/createRequestforOPDBatchBill")
    public ResponseEntity<Void> apiRequestcontrollerCreaterequestforopdbatchbill(@RequestBody String body) {
        RequestController bean = requestControllerProvider.getObject();
        bean.setComment(body);
        bean.createRequestforOPDBatchBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/requestController/toDate")
    public ResponseEntity<Date> apiRequestcontrollerTodate() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/requestController/billNo")
    public ResponseEntity<String> apiRequestcontrollerBillno() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillNo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/requestController/createRequestforInpatientServiceBill")
    public ResponseEntity<Void> apiRequestcontrollerCreaterequestforinpatientservicebill(@RequestBody String body) {
        RequestController bean = requestControllerProvider.getObject();
        bean.setComment(body);
        bean.createRequestforInpatientServiceBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/requestController/navigateToBackSearchBillList")
    public ResponseEntity<Void> apiRequestcontrollerNavigatetobacksearchbilllist() {
        RequestController bean = requestControllerProvider.getObject();
        bean.navigateToBackSearchBillList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/requestController/fromDate")
    public ResponseEntity<Date> apiRequestcontrollerFromdate() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/requestController/comment")
    public ResponseEntity<String> apiRequestcontrollerComment() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/requestController/requestNo")
    public ResponseEntity<String> apiRequestcontrollerRequestno() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRequestNo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/requestController/approveRequest")
    public ResponseEntity<Void> apiRequestcontrollerApproverequest(@RequestBody String body) {
        RequestController bean = requestControllerProvider.getObject();
        bean.setComment(body);
        bean.approveRequest();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/requestController/pendingPettyCashApprovalCount")
    public ResponseEntity<Long> apiRequestcontrollerPendingpettycashapprovalcount() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPendingPettyCashApprovalCount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/requestController/cancelApprovel")
    public ResponseEntity<Void> apiRequestcontrollerCancelapprovel(@RequestBody String body) {
        RequestController bean = requestControllerProvider.getObject();
        bean.setComment(body);
        bean.cancelApprovel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/requestController/status")
    public ResponseEntity<RequestStatus> apiRequestcontrollerStatus() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/requestController/pettyCashPayeeType")
    public ResponseEntity<PettyCashType> apiRequestcontrollerPettycashpayeetype() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPettyCashPayeeType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/requestController/navigateToSearchRequest")
    public ResponseEntity<Void> apiRequestcontrollerNavigatetosearchrequest() {
        RequestController bean = requestControllerProvider.getObject();
        bean.navigateToSearchRequest();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/requestController/makeNull")
    public ResponseEntity<Void> apiRequestcontrollerMakenull() {
        RequestController bean = requestControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/requestController/requestType")
    public ResponseEntity<RequestType> apiRequestcontrollerRequesttype() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRequestType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/requestController/pettyCashFinancialYear")
    public ResponseEntity<String> apiRequestcontrollerPettycashfinancialyear() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPettyCashFinancialYear());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/requestController/navigateToBackSearchRequest")
    public ResponseEntity<Void> apiRequestcontrollerNavigatetobacksearchrequest(@RequestBody String body) {
        RequestController bean = requestControllerProvider.getObject();
        bean.setComment(body);
        bean.navigateToBackSearchRequest();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/requestController/rejectRequest")
    public ResponseEntity<Void> apiRequestcontrollerRejectrequest(@RequestBody String body) {
        RequestController bean = requestControllerProvider.getObject();
        bean.setComment(body);
        bean.rejectRequest();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/requestController/createRequestforCCBill")
    public ResponseEntity<Void> apiRequestcontrollerCreaterequestforccbill(@RequestBody String body) {
        RequestController bean = requestControllerProvider.getObject();
        bean.setComment(body);
        bean.createRequestforCCBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/requestController/bhtNo")
    public ResponseEntity<String> apiRequestcontrollerBhtno() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBhtNo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/requestController/navigateToPendingPettyCashRequests")
    public ResponseEntity<Void> apiRequestcontrollerNavigatetopendingpettycashrequests() {
        RequestController bean = requestControllerProvider.getObject();
        bean.navigateToPendingPettyCashRequests();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/requestController/approvePettyCashCancellationRequest")
    public ResponseEntity<Void> apiRequestcontrollerApprovepettycashcancellationrequest(@RequestBody RequestControllerApprovePettyCashCancellationRequestRequest body) {
        RequestController bean = requestControllerProvider.getObject();
        bean.getCurrentRequest().getBill().setPaymentMethod(body.currentRequestBillPaymentMethod());
        bean.approvePettyCashCancellationRequest();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RequestControllerApprovePettyCashCancellationRequestRequest(PaymentMethod currentRequestBillPaymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.common.RequestController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/requestController/pettyCashReceiptNo")
    public ResponseEntity<String> apiRequestcontrollerPettycashreceiptno() {
        RequestController bean = requestControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPettyCashReceiptNo());
    }
}
