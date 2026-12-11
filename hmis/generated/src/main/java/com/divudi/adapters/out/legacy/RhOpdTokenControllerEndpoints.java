package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.adapters.out.legacy.bean.common.OpdTokenController;
import com.divudi.bean.common.SessionController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOpdTokenControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<OpdTokenController> opdTokenControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;

    public RhOpdTokenControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<OpdTokenController> opdTokenControllerProvider, ObjectProvider<SessionController> sessionControllerProvider) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.opdTokenControllerProvider = opdTokenControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdTokenController/navigateToSettleOpdPreBill")
    public ResponseEntity<Void> apiOpdtokencontrollerNavigatetosettleopdprebill(@RequestBody OpdTokenControllerNavigateToSettleOpdPreBillRequest body) {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedCounter = DepartmentEntityConverter.asObject(body.counter(), departmentControllerBean);
        {
            var allowedOptions = sessionControllerBean.getLoggableSubDepartments();
            if (convertedCounter != null && (allowedOptions == null || !allowedOptions.contains(convertedCounter))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCounter(convertedCounter);
        bean.navigateToSettleOpdPreBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdTokenControllerNavigateToSettleOpdPreBillRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdTokenController/navigateToManageOpdTokens")
    public ResponseEntity<Void> apiOpdtokencontrollerNavigatetomanageopdtokens() {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        bean.navigateToManageOpdTokens();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdTokenController/navigateToManageOpdTokensCalled")
    public ResponseEntity<Void> apiOpdtokencontrollerNavigatetomanageopdtokenscalled() {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        bean.navigateToManageOpdTokensCalled();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdTokenController/navigateToNewOpdBillForCashier")
    public ResponseEntity<Void> apiOpdtokencontrollerNavigatetonewopdbillforcashier(@RequestBody OpdTokenControllerNavigateToNewOpdBillForCashierRequest body) {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedCounter = DepartmentEntityConverter.asObject(body.counter(), departmentControllerBean);
        {
            var allowedOptions = sessionControllerBean.getLoggableSubDepartments();
            if (convertedCounter != null && (allowedOptions == null || !allowedOptions.contains(convertedCounter))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCounter(convertedCounter);
        bean.navigateToNewOpdBillForCashier();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdTokenControllerNavigateToNewOpdBillForCashierRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdTokenController/reverseCompleteTokenService")
    public ResponseEntity<Void> apiOpdtokencontrollerReversecompletetokenservice() {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        bean.reverseCompleteTokenService();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdTokenController/recallToken")
    public ResponseEntity<Void> apiOpdtokencontrollerRecalltoken() {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        bean.recallToken();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdTokenController/navigateToCreateNewOpdToken")
    public ResponseEntity<Void> apiOpdtokencontrollerNavigatetocreatenewopdtoken() {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        bean.navigateToCreateNewOpdToken();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdTokenController/navigateToManageOpdTokensCompleted")
    public ResponseEntity<Void> apiOpdtokencontrollerNavigatetomanageopdtokenscompleted() {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        bean.navigateToManageOpdTokensCompleted();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdTokenController/navigateToNewOpdBillForCashierTabView")
    public ResponseEntity<Void> apiOpdtokencontrollerNavigatetonewopdbillforcashiertabview(@RequestBody OpdTokenControllerNavigateToNewOpdBillForCashierTabViewRequest body) {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedCounter = DepartmentEntityConverter.asObject(body.counter(), departmentControllerBean);
        {
            var allowedOptions = sessionControllerBean.getLoggableSubDepartments();
            if (convertedCounter != null && (allowedOptions == null || !allowedOptions.contains(convertedCounter))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCounter(convertedCounter);
        bean.navigateToNewOpdBillForCashierTabView();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdTokenControllerNavigateToNewOpdBillForCashierTabViewRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdTokenController/navigateToManageOpdTokensWaiting")
    public ResponseEntity<Void> apiOpdtokencontrollerNavigatetomanageopdtokenswaiting() {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        bean.navigateToManageOpdTokensWaiting();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdTokenController/fillOpdTokens")
    public ResponseEntity<Void> apiOpdtokencontrollerFillopdtokens(@RequestBody OpdTokenControllerFillOpdTokensRequest body) {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedCounter = DepartmentEntityConverter.asObject(body.counter(), departmentControllerBean);
        {
            var allowedOptions = sessionControllerBean.getLoggableSubDepartments();
            if (convertedCounter != null && (allowedOptions == null || !allowedOptions.contains(convertedCounter))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCounter(convertedCounter);
        bean.fillOpdTokens();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdTokenControllerFillOpdTokensRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdTokenController/toggleCompletedStatus")
    public ResponseEntity<Void> apiOpdtokencontrollerTogglecompletedstatus(@RequestBody OpdTokenControllerToggleCompletedStatusRequest body) {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedCounter = DepartmentEntityConverter.asObject(body.counter(), departmentControllerBean);
        {
            var allowedOptions = sessionControllerBean.getLoggableSubDepartments();
            if (convertedCounter != null && (allowedOptions == null || !allowedOptions.contains(convertedCounter))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCounter(convertedCounter);
        bean.toggleCompletedStatus();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdTokenControllerToggleCompletedStatusRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdTokenController/fillOpdTokensCompleted")
    public ResponseEntity<Void> apiOpdtokencontrollerFillopdtokenscompleted() {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        bean.fillOpdTokensCompleted();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdTokenController/toggleCalledStatus")
    public ResponseEntity<Void> apiOpdtokencontrollerTogglecalledstatus(@RequestBody OpdTokenControllerToggleCalledStatusRequest body) {
        OpdTokenController bean = opdTokenControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedCounter = DepartmentEntityConverter.asObject(body.counter(), departmentControllerBean);
        {
            var allowedOptions = sessionControllerBean.getLoggableSubDepartments();
            if (convertedCounter != null && (allowedOptions == null || !allowedOptions.contains(convertedCounter))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCounter(convertedCounter);
        bean.toggleCalledStatus();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdTokenControllerToggleCalledStatusRequest(String counter) {}
}
