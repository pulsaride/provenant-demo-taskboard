package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.membership.InwardMemberShipDiscount;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardMemberShipDiscountEndpoints {

    private final ObjectProvider<InwardMemberShipDiscount> inwardMemberShipDiscountProvider;

    public RhInwardMemberShipDiscountEndpoints(ObjectProvider<InwardMemberShipDiscount> inwardMemberShipDiscountProvider) {
        this.inwardMemberShipDiscountProvider = inwardMemberShipDiscountProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.membership.InwardMemberShipDiscount (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardMemberShipDiscount/currentPaymentMethod")
    public ResponseEntity<PaymentMethod> apiInwardmembershipdiscountCurrentpaymentmethod() {
        InwardMemberShipDiscount bean = inwardMemberShipDiscountProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentPaymentMethod());
    }
}
