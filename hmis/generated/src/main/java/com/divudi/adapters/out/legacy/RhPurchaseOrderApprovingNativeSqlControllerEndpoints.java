package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PurchaseOrderApprovingNativeSqlController;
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
public class RhPurchaseOrderApprovingNativeSqlControllerEndpoints {

    private final ObjectProvider<PurchaseOrderApprovingNativeSqlController> purchaseOrderApprovingNativeSqlControllerProvider;

    public RhPurchaseOrderApprovingNativeSqlControllerEndpoints(ObjectProvider<PurchaseOrderApprovingNativeSqlController> purchaseOrderApprovingNativeSqlControllerProvider) {
        this.purchaseOrderApprovingNativeSqlControllerProvider = purchaseOrderApprovingNativeSqlControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderApprovingNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/purchaseOrderApprovingNativeSqlController/emailRecipient")
    public ResponseEntity<String> apiPurchaseorderapprovingnativesqlcontrollerEmailrecipient() {
        PurchaseOrderApprovingNativeSqlController bean = purchaseOrderApprovingNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getEmailRecipient());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderApprovingNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/purchaseOrderApprovingNativeSqlController/navigateToPurchaseOrderApproval")
    public ResponseEntity<Void> apiPurchaseorderapprovingnativesqlcontrollerNavigatetopurchaseorderapproval(@RequestParam(name = "requestedBillId", required = true) Long requestedBillId) {
        PurchaseOrderApprovingNativeSqlController bean = purchaseOrderApprovingNativeSqlControllerProvider.getObject();
        bean.navigateToPurchaseOrderApproval(requestedBillId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderApprovingNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/purchaseOrderApprovingNativeSqlController/sendPurchaseOrderEmail")
    public ResponseEntity<Void> apiPurchaseorderapprovingnativesqlcontrollerSendpurchaseorderemail(@RequestBody String body) {
        PurchaseOrderApprovingNativeSqlController bean = purchaseOrderApprovingNativeSqlControllerProvider.getObject();
        bean.setEmailRecipient(body);
        bean.sendPurchaseOrderEmail();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderApprovingNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/purchaseOrderApprovingNativeSqlController/requestedBill")
    public ResponseEntity<PurchaseOrderApprovingNativeSqlControllerRequestedBillView> apiPurchaseorderapprovingnativesqlcontrollerRequestedbill() {
        PurchaseOrderApprovingNativeSqlController bean = purchaseOrderApprovingNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(toPurchaseOrderApprovingNativeSqlControllerRequestedBillView(bean.getRequestedBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PurchaseOrderApprovingNativeSqlControllerRequestedBillView(String comments) {}

    private static PurchaseOrderApprovingNativeSqlControllerRequestedBillView toPurchaseOrderApprovingNativeSqlControllerRequestedBillView(Bill source) {
        return source == null ? null : new PurchaseOrderApprovingNativeSqlControllerRequestedBillView(source.getComments());
    }
}
