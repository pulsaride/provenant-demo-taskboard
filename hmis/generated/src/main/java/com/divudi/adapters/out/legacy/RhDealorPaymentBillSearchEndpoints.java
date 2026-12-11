package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.pharmacy.DealorPaymentBillSearch;
import com.divudi.core.data.PaymentMethod;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDealorPaymentBillSearchEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<DealorPaymentBillSearch> dealorPaymentBillSearchProvider;

    public RhDealorPaymentBillSearchEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<DealorPaymentBillSearch> dealorPaymentBillSearchProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.dealorPaymentBillSearchProvider = dealorPaymentBillSearchProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DealorPaymentBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/dealorPaymentBillSearch/comment")
    public ResponseEntity<String> apiDealorpaymentbillsearchComment() {
        DealorPaymentBillSearch bean = dealorPaymentBillSearchProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DealorPaymentBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/dealorPaymentBillSearch/approve")
    public ResponseEntity<Void> apiDealorpaymentbillsearchApprove() {
        DealorPaymentBillSearch bean = dealorPaymentBillSearchProvider.getObject();
        bean.approve();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DealorPaymentBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dealorPaymentBillSearch/returnBill")
    public ResponseEntity<Void> apiDealorpaymentbillsearchReturnbill(@RequestBody DealorPaymentBillSearchReturnBillRequest body) {
        DealorPaymentBillSearch bean = dealorPaymentBillSearchProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.billPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.billPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getBill().setPaymentMethod(body.billPaymentMethod());
        bean.setComment(body.comment());
        bean.returnBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DealorPaymentBillSearchReturnBillRequest(PaymentMethod billPaymentMethod, String comment) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.DealorPaymentBillSearch (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/dealorPaymentBillSearch/cancelBill")
    public ResponseEntity<Void> apiDealorpaymentbillsearchCancelbill(@RequestBody DealorPaymentBillSearchCancelBillRequest body) {
        DealorPaymentBillSearch bean = dealorPaymentBillSearchProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethods();
            if (body.billPaymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.billPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.getBill().setPaymentMethod(body.billPaymentMethod());
        bean.setComment(body.comment());
        bean.cancelBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record DealorPaymentBillSearchCancelBillRequest(PaymentMethod billPaymentMethod, String comment) {}
}
