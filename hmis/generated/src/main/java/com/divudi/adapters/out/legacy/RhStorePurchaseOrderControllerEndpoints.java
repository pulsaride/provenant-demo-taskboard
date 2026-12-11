package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.store.StorePurchaseOrderController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStorePurchaseOrderControllerEndpoints {

    private final ObjectProvider<StorePurchaseOrderController> storePurchaseOrderControllerProvider;

    public RhStorePurchaseOrderControllerEndpoints(ObjectProvider<StorePurchaseOrderController> storePurchaseOrderControllerProvider) {
        this.storePurchaseOrderControllerProvider = storePurchaseOrderControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StorePurchaseOrderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storePurchaseOrderController/navigateToPurchaseOrderApproval")
    public ResponseEntity<Void> apiStorepurchaseordercontrollerNavigatetopurchaseorderapproval() {
        StorePurchaseOrderController bean = storePurchaseOrderControllerProvider.getObject();
        bean.navigateToPurchaseOrderApproval();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.store.StorePurchaseOrderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storePurchaseOrderController/aprovedBill")
    public ResponseEntity<StorePurchaseOrderControllerAprovedBillView> apiStorepurchaseordercontrollerAprovedbill() {
        StorePurchaseOrderController bean = storePurchaseOrderControllerProvider.getObject();
        return ResponseEntity.ok(toStorePurchaseOrderControllerAprovedBillView(bean.getAprovedBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StorePurchaseOrderControllerAprovedBillView(double netTotal, PaymentMethod paymentMethod) {}

    private static StorePurchaseOrderControllerAprovedBillView toStorePurchaseOrderControllerAprovedBillView(Bill source) {
        return source == null ? null : new StorePurchaseOrderControllerAprovedBillView(source.getNetTotal(), source.getPaymentMethod());
    }
}
