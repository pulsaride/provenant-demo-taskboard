package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreTransferReceiveController;
import com.divudi.core.entity.Bill;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreTransferReceiveControllerEndpoints {

    private final ObjectProvider<StoreTransferReceiveController> storeTransferReceiveControllerProvider;

    public RhStoreTransferReceiveControllerEndpoints(ObjectProvider<StoreTransferReceiveController> storeTransferReceiveControllerProvider) {
        this.storeTransferReceiveControllerProvider = storeTransferReceiveControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreTransferReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeTransferReceiveController/receivedBill")
    public ResponseEntity<StoreTransferReceiveControllerReceivedBillView> apiStoretransferreceivecontrollerReceivedbill() {
        StoreTransferReceiveController bean = storeTransferReceiveControllerProvider.getObject();
        return ResponseEntity.ok(toStoreTransferReceiveControllerReceivedBillView(bean.getReceivedBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreTransferReceiveControllerReceivedBillView(String comments) {}

    private static StoreTransferReceiveControllerReceivedBillView toStoreTransferReceiveControllerReceivedBillView(Bill source) {
        return source == null ? null : new StoreTransferReceiveControllerReceivedBillView(source.getComments());
    }
}
