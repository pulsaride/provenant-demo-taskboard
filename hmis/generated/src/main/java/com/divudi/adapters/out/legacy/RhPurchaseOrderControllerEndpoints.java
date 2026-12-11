package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PurchaseOrderController;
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
public class RhPurchaseOrderControllerEndpoints {

    private final ObjectProvider<PurchaseOrderController> purchaseOrderControllerProvider;

    public RhPurchaseOrderControllerEndpoints(ObjectProvider<PurchaseOrderController> purchaseOrderControllerProvider) {
        this.purchaseOrderControllerProvider = purchaseOrderControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/purchaseOrderController/navigateToPurchaseOrderApproval")
    public ResponseEntity<Void> apiPurchaseordercontrollerNavigatetopurchaseorderapproval() {
        PurchaseOrderController bean = purchaseOrderControllerProvider.getObject();
        bean.navigateToPurchaseOrderApproval();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/purchaseOrderController/emailRecipient")
    public ResponseEntity<String> apiPurchaseordercontrollerEmailrecipient() {
        PurchaseOrderController bean = purchaseOrderControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEmailRecipient());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/purchaseOrderController/sendPurchaseOrderEmail")
    public ResponseEntity<Void> apiPurchaseordercontrollerSendpurchaseorderemail(@RequestBody String body) {
        PurchaseOrderController bean = purchaseOrderControllerProvider.getObject();
        bean.setEmailRecipient(body);
        bean.sendPurchaseOrderEmail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/purchaseOrderController/requestedBill")
    public ResponseEntity<PurchaseOrderControllerRequestedBillView> apiPurchaseordercontrollerRequestedbill() {
        PurchaseOrderController bean = purchaseOrderControllerProvider.getObject();
        return ResponseEntity.ok(toPurchaseOrderControllerRequestedBillView(bean.getRequestedBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PurchaseOrderControllerRequestedBillView(String comments) {}

    private static PurchaseOrderControllerRequestedBillView toPurchaseOrderControllerRequestedBillView(Bill source) {
        return source == null ? null : new PurchaseOrderControllerRequestedBillView(source.getComments());
    }
}
