package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.TransferIssueController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTransferIssueControllerEndpoints {

    private final ObjectProvider<TransferIssueController> transferIssueControllerProvider;

    public RhTransferIssueControllerEndpoints(ObjectProvider<TransferIssueController> transferIssueControllerProvider) {
        this.transferIssueControllerProvider = transferIssueControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/transferIssueController/navigateToListPharmacyIssueRequests")
    public ResponseEntity<Void> apiTransferissuecontrollerNavigatetolistpharmacyissuerequests() {
        TransferIssueController bean = transferIssueControllerProvider.getObject();
        bean.navigateToListPharmacyIssueRequests();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/transferIssueController/navigateToPharmacyIssueFromGrn")
    public ResponseEntity<Void> apiTransferissuecontrollerNavigatetopharmacyissuefromgrn() {
        TransferIssueController bean = transferIssueControllerProvider.getObject();
        bean.navigateToPharmacyIssueFromGrn();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/transferIssueController/navigateToDirectPharmacyIssue")
    public ResponseEntity<Void> apiTransferissuecontrollerNavigatetodirectpharmacyissue() {
        TransferIssueController bean = transferIssueControllerProvider.getObject();
        bean.navigateToDirectPharmacyIssue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/transferIssueController/makeNull")
    public ResponseEntity<Void> apiTransferissuecontrollerMakenull() {
        TransferIssueController bean = transferIssueControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }
}
