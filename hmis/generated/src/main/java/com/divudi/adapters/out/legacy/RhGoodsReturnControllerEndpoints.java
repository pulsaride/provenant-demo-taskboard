package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.GoodsReturnController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhGoodsReturnControllerEndpoints {

    private final ObjectProvider<GoodsReturnController> goodsReturnControllerProvider;

    public RhGoodsReturnControllerEndpoints(ObjectProvider<GoodsReturnController> goodsReturnControllerProvider) {
        this.goodsReturnControllerProvider = goodsReturnControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GoodsReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/goodsReturnController/bill")
    public ResponseEntity<GoodsReturnControllerBillView> apiGoodsreturncontrollerBill() {
        GoodsReturnController bean = goodsReturnControllerProvider.getObject();
        return ResponseEntity.ok(toGoodsReturnControllerBillView(bean.getBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record GoodsReturnControllerBillView(PaymentMethod paymentMethod) {}

    private static GoodsReturnControllerBillView toGoodsReturnControllerBillView(Bill source) {
        return source == null ? null : new GoodsReturnControllerBillView(source.getPaymentMethod());
    }
}
