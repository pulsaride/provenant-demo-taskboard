package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PurchaseOrderNativeSqlController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPurchaseOrderNativeSqlControllerEndpoints {

    private final ObjectProvider<PurchaseOrderNativeSqlController> purchaseOrderNativeSqlControllerProvider;

    public RhPurchaseOrderNativeSqlControllerEndpoints(ObjectProvider<PurchaseOrderNativeSqlController> purchaseOrderNativeSqlControllerProvider) {
        this.purchaseOrderNativeSqlControllerProvider = purchaseOrderNativeSqlControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/purchaseOrderNativeSqlController/navigateToCancelPo")
    public ResponseEntity<Void> apiPurchaseordernativesqlcontrollerNavigatetocancelpo() {
        PurchaseOrderNativeSqlController bean = purchaseOrderNativeSqlControllerProvider.getObject();
        bean.navigateToCancelPo();
        return ResponseEntity.noContent().build();
    }
}
