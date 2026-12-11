package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardPriceAdjustmntController;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardPriceAdjustmntControllerEndpoints {

    private final ObjectProvider<InwardPriceAdjustmntController> inwardPriceAdjustmntControllerProvider;

    public RhInwardPriceAdjustmntControllerEndpoints(ObjectProvider<InwardPriceAdjustmntController> inwardPriceAdjustmntControllerProvider) {
        this.inwardPriceAdjustmntControllerProvider = inwardPriceAdjustmntControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPriceAdjustmntController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPriceAdjustmntController/toPrice")
    public ResponseEntity<Double> apiInwardpriceadjustmntcontrollerToprice() {
        InwardPriceAdjustmntController bean = inwardPriceAdjustmntControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToPrice());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPriceAdjustmntController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPriceAdjustmntController/margin")
    public ResponseEntity<Double> apiInwardpriceadjustmntcontrollerMargin() {
        InwardPriceAdjustmntController bean = inwardPriceAdjustmntControllerProvider.getObject();
        return ResponseEntity.ok(bean.getMargin());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPriceAdjustmntController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPriceAdjustmntController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiInwardpriceadjustmntcontrollerPaymentmethod() {
        InwardPriceAdjustmntController bean = inwardPriceAdjustmntControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPriceAdjustmntController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPriceAdjustmntController/preparedAdd")
    public ResponseEntity<Void> apiInwardpriceadjustmntcontrollerPreparedadd() {
        InwardPriceAdjustmntController bean = inwardPriceAdjustmntControllerProvider.getObject();
        bean.preparedAdd();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPriceAdjustmntController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/inwardPriceAdjustmntController/prepareRoomCategoryPriceMatrixPage")
    public ResponseEntity<Void> apiInwardpriceadjustmntcontrollerPrepareroomcategorypricematrixpage() {
        InwardPriceAdjustmntController bean = inwardPriceAdjustmntControllerProvider.getObject();
        bean.prepareRoomCategoryPriceMatrixPage();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardPriceAdjustmntController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardPriceAdjustmntController/fromPrice")
    public ResponseEntity<Double> apiInwardpriceadjustmntcontrollerFromprice() {
        InwardPriceAdjustmntController bean = inwardPriceAdjustmntControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromPrice());
    }
}
