package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.common.TokenController;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTokenControllerEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<TokenController> tokenControllerProvider;
    private final ApplicationGates gates;

    public RhTokenControllerEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<TokenController> tokenControllerProvider, ApplicationGates gates) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.tokenControllerProvider = tokenControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/tokenController/navigateToNewPharmacyRetailSale")
    public ResponseEntity<Void> apiTokencontrollerNavigatetonewpharmacyretailsale(@RequestBody TokenControllerNavigateToNewPharmacyRetailSaleRequest body) {
        TokenController bean = tokenControllerProvider.getObject();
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
        bean.navigateToNewPharmacyRetailSale();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TokenControllerNavigateToNewPharmacyRetailSaleRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/tokenController/logoutFromTvScreen")
    public ResponseEntity<Void> apiTokencontrollerLogoutfromtvscreen(@RequestBody TokenControllerLogoutFromTvScreenRequest body) {
        TokenController bean = tokenControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedSelectedCounter = gates.g1523() ? DepartmentEntityConverter.asObject(body.selectedCounter(), departmentControllerBean) : null;
        if (gates.g1523()) {
        {
            var allowedOptions = sessionControllerBean.getLoggableSubDepartments();
            if (convertedSelectedCounter != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCounter))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        }
        boolean gateAgain0 = gates.g1523();
        if (gates.g1523() && gateAgain0) { bean.setSelectedCounter(convertedSelectedCounter); }
        bean.logoutFromTvScreen();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TokenControllerLogoutFromTvScreenRequest(String selectedCounter) {}

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/tokenController/toggleCompletedStatusAndRefreshPharmacyTokens")
    public ResponseEntity<Void> apiTokencontrollerTogglecompletedstatusandrefreshpharmacytokens(@RequestBody TokenControllerToggleCompletedStatusAndRefreshPharmacyTokensRequest body) {
        TokenController bean = tokenControllerProvider.getObject();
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
        bean.toggleCompletedStatusAndRefreshPharmacyTokens();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TokenControllerToggleCompletedStatusAndRefreshPharmacyTokensRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/tokenController/toggleCalledStatus")
    public ResponseEntity<Void> apiTokencontrollerTogglecalledstatus(@RequestBody TokenControllerToggleCalledStatusRequest body) {
        TokenController bean = tokenControllerProvider.getObject();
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
    public record TokenControllerToggleCalledStatusRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/tokenController/fillPharmacyTokensCalledCounterWise")
    public ResponseEntity<Void> apiTokencontrollerFillpharmacytokenscalledcounterwise(@RequestBody TokenControllerFillPharmacyTokensCalledCounterWiseRequest body) {
        TokenController bean = tokenControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedSelectedCounter = DepartmentEntityConverter.asObject(body.selectedCounter(), departmentControllerBean);
        {
            var allowedOptions = sessionControllerBean.getLoggableSubDepartments();
            if (convertedSelectedCounter != null && (allowedOptions == null || !allowedOptions.contains(convertedSelectedCounter))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setSelectedCounter(convertedSelectedCounter);
        bean.fillPharmacyTokensCalledCounterWise();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TokenControllerFillPharmacyTokensCalledCounterWiseRequest(String selectedCounter) {}

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/tokenController/fillPharmacyTokensCompleted")
    public ResponseEntity<Void> apiTokencontrollerFillpharmacytokenscompleted(@RequestBody TokenControllerFillPharmacyTokensCompletedRequest body) {
        TokenController bean = tokenControllerProvider.getObject();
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
        bean.fillPharmacyTokensCompleted();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TokenControllerFillPharmacyTokensCompletedRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/tokenController/navigateToManagePharmacyTokensCompleted")
    public ResponseEntity<Void> apiTokencontrollerNavigatetomanagepharmacytokenscompleted() {
        TokenController bean = tokenControllerProvider.getObject();
        bean.navigateToManagePharmacyTokensCompleted();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/tokenController/navigateToSaleForCashier")
    public ResponseEntity<Void> apiTokencontrollerNavigatetosaleforcashier(@RequestBody TokenControllerNavigateToSaleForCashierRequest body) {
        TokenController bean = tokenControllerProvider.getObject();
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
        bean.navigateToSaleForCashier();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TokenControllerNavigateToSaleForCashierRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/tokenController/navigateToTokenIndex")
    public ResponseEntity<Void> apiTokencontrollerNavigatetotokenindex() {
        TokenController bean = tokenControllerProvider.getObject();
        bean.navigateToTokenIndex();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/tokenController/fillSaleForCashierCalledBillsTokens")
    public ResponseEntity<Void> apiTokencontrollerFillsaleforcashiercalledbillstokens() {
        TokenController bean = tokenControllerProvider.getObject();
        bean.fillSaleForCashierCalledBillsTokens();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/tokenController/navigateToCreateNewPharmacyToken")
    public ResponseEntity<Void> apiTokencontrollerNavigatetocreatenewpharmacytoken() {
        TokenController bean = tokenControllerProvider.getObject();
        bean.navigateToCreateNewPharmacyToken();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/tokenController/navigateToNewPharmacyBillForCashier")
    public ResponseEntity<Void> apiTokencontrollerNavigatetonewpharmacybillforcashier(@RequestBody TokenControllerNavigateToNewPharmacyBillForCashierRequest body) {
        TokenController bean = tokenControllerProvider.getObject();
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
        bean.navigateToNewPharmacyBillForCashier();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TokenControllerNavigateToNewPharmacyBillForCashierRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/tokenController/navigateToManagePharmacyTokensCalled")
    public ResponseEntity<Void> apiTokencontrollerNavigatetomanagepharmacytokenscalled() {
        TokenController bean = tokenControllerProvider.getObject();
        bean.navigateToManagePharmacyTokensCalled();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/tokenController/callToken")
    public ResponseEntity<Void> apiTokencontrollerCalltoken(@RequestBody TokenControllerCallTokenRequest body) {
        TokenController bean = tokenControllerProvider.getObject();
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
        bean.callToken();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TokenControllerCallTokenRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/tokenController/navigateToManagePharmacyTokensCalledByCounter")
    public ResponseEntity<Void> apiTokencontrollerNavigatetomanagepharmacytokenscalledbycounter() {
        TokenController bean = tokenControllerProvider.getObject();
        bean.navigateToManagePharmacyTokensCalledByCounter();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/tokenController/navigateToSettlePharmacyPreBill")
    public ResponseEntity<Void> apiTokencontrollerNavigatetosettlepharmacyprebill(@RequestBody TokenControllerNavigateToSettlePharmacyPreBillRequest body) {
        TokenController bean = tokenControllerProvider.getObject();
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
        bean.navigateToSettlePharmacyPreBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TokenControllerNavigateToSettlePharmacyPreBillRequest(String counter) {}

    // delegates to the retained backing bean com.divudi.bean.common.TokenController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/tokenController/fillPharmacyTokens")
    public ResponseEntity<Void> apiTokencontrollerFillpharmacytokens(@RequestBody TokenControllerFillPharmacyTokensRequest body) {
        TokenController bean = tokenControllerProvider.getObject();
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
        bean.fillPharmacyTokens();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record TokenControllerFillPharmacyTokensRequest(String counter) {}
}
