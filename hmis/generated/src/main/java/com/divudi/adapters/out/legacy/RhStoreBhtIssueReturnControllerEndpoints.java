package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StoreBhtIssueReturnController;
import com.divudi.core.entity.Bill;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreBhtIssueReturnControllerEndpoints {

    private final ObjectProvider<StoreBhtIssueReturnController> storeBhtIssueReturnControllerProvider;

    public RhStoreBhtIssueReturnControllerEndpoints(ObjectProvider<StoreBhtIssueReturnController> storeBhtIssueReturnControllerProvider) {
        this.storeBhtIssueReturnControllerProvider = storeBhtIssueReturnControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreBhtIssueReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeBhtIssueReturnController/returnBill")
    public ResponseEntity<StoreBhtIssueReturnControllerReturnBillView> apiStorebhtissuereturncontrollerReturnbill() {
        StoreBhtIssueReturnController bean = storeBhtIssueReturnControllerProvider.getObject();
        return ResponseEntity.ok(toStoreBhtIssueReturnControllerReturnBillView(bean.getReturnBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreBhtIssueReturnControllerReturnBillView(double total) {}

    private static StoreBhtIssueReturnControllerReturnBillView toStoreBhtIssueReturnControllerReturnBillView(Bill source) {
        return source == null ? null : new StoreBhtIssueReturnControllerReturnBillView(source.getTotal());
    }
}
