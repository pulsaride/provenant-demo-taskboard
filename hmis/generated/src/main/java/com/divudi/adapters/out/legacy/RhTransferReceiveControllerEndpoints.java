package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.TransferReceiveController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTransferReceiveControllerEndpoints {

    private final ObjectProvider<TransferReceiveController> transferReceiveControllerProvider;

    public RhTransferReceiveControllerEndpoints(ObjectProvider<TransferReceiveController> transferReceiveControllerProvider) {
        this.transferReceiveControllerProvider = transferReceiveControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/transferReceiveController/settleApprove")
    public ResponseEntity<Void> apiTransferreceivecontrollerSettleapprove() {
        TransferReceiveController bean = transferReceiveControllerProvider.getObject();
        bean.settleApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/transferReceiveController/saveRequest")
    public ResponseEntity<Void> apiTransferreceivecontrollerSaverequest() {
        TransferReceiveController bean = transferReceiveControllerProvider.getObject();
        bean.saveRequest();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/transferReceiveController/finalizeRequest")
    public ResponseEntity<Void> apiTransferreceivecontrollerFinalizerequest() {
        TransferReceiveController bean = transferReceiveControllerProvider.getObject();
        bean.finalizeRequest();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/transferReceiveController/navigateBackToRecieveList")
    public ResponseEntity<Void> apiTransferreceivecontrollerNavigatebacktorecievelist() {
        TransferReceiveController bean = transferReceiveControllerProvider.getObject();
        bean.navigateBackToRecieveList();
        return ResponseEntity.noContent().build();
    }
}
