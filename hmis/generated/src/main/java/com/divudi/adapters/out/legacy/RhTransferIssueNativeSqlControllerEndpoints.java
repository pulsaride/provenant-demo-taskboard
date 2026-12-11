package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.TransferIssueNativeSqlController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTransferIssueNativeSqlControllerEndpoints {

    private final ObjectProvider<TransferIssueNativeSqlController> transferIssueNativeSqlControllerProvider;

    public RhTransferIssueNativeSqlControllerEndpoints(ObjectProvider<TransferIssueNativeSqlController> transferIssueNativeSqlControllerProvider) {
        this.transferIssueNativeSqlControllerProvider = transferIssueNativeSqlControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/transferIssueNativeSqlController/viewByBillId")
    public ResponseEntity<Void> apiTransferissuenativesqlcontrollerViewbybillid(@RequestParam(name = "billId", required = true) Long billId) {
        TransferIssueNativeSqlController bean = transferIssueNativeSqlControllerProvider.getObject();
        bean.viewByBillId(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferIssueNativeSqlController/navigateToIssueRequestNative")
    public ResponseEntity<Void> apiTransferissuenativesqlcontrollerNavigatetoissuerequestnative() {
        TransferIssueNativeSqlController bean = transferIssueNativeSqlControllerProvider.getObject();
        bean.navigateToIssueRequestNative();
        return ResponseEntity.noContent().build();
    }
}
