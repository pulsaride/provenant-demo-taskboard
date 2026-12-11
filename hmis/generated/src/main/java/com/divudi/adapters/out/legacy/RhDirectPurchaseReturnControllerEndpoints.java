package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.DirectPurchaseReturnController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDirectPurchaseReturnControllerEndpoints {

    private final ObjectProvider<DirectPurchaseReturnController> directPurchaseReturnControllerProvider;

    public RhDirectPurchaseReturnControllerEndpoints(ObjectProvider<DirectPurchaseReturnController> directPurchaseReturnControllerProvider) {
        this.directPurchaseReturnControllerProvider = directPurchaseReturnControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DirectPurchaseReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/directPurchaseReturnController/returnBill")
    public ResponseEntity<DirectPurchaseReturnControllerReturnBillView> apiDirectpurchasereturncontrollerReturnbill() {
        DirectPurchaseReturnController bean = directPurchaseReturnControllerProvider.getObject();
        return ResponseEntity.ok(toDirectPurchaseReturnControllerReturnBillView(bean.getReturnBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record DirectPurchaseReturnControllerReturnBillView(String comments, PaymentMethod paymentMethod) {}

    private static DirectPurchaseReturnControllerReturnBillView toDirectPurchaseReturnControllerReturnBillView(Bill source) {
        return source == null ? null : new DirectPurchaseReturnControllerReturnBillView(source.getComments(), source.getPaymentMethod());
    }
}
