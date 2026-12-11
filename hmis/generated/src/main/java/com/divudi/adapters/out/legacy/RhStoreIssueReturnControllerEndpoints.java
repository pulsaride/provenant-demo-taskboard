package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreIssueReturnController;
import com.divudi.core.entity.Bill;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreIssueReturnControllerEndpoints {

    private final ObjectProvider<StoreIssueReturnController> storeIssueReturnControllerProvider;

    public RhStoreIssueReturnControllerEndpoints(ObjectProvider<StoreIssueReturnController> storeIssueReturnControllerProvider) {
        this.storeIssueReturnControllerProvider = storeIssueReturnControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreIssueReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeIssueReturnController/returnBill")
    public ResponseEntity<StoreIssueReturnControllerReturnBillView> apiStoreissuereturncontrollerReturnbill() {
        StoreIssueReturnController bean = storeIssueReturnControllerProvider.getObject();
        return ResponseEntity.ok(toStoreIssueReturnControllerReturnBillView(bean.getReturnBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreIssueReturnControllerReturnBillView(double total) {}

    private static StoreIssueReturnControllerReturnBillView toStoreIssueReturnControllerReturnBillView(Bill source) {
        return source == null ? null : new StoreIssueReturnControllerReturnBillView(source.getTotal());
    }
}
