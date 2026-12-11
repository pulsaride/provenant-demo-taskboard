package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.common.OpdPreSettleController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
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
public class RhOpdPreSettleControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<OpdPreSettleController> opdPreSettleControllerProvider;
    private final ObjectProvider<PaymentSchemeController> paymentSchemeControllerProvider;

    public RhOpdPreSettleControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<OpdPreSettleController> opdPreSettleControllerProvider, ObjectProvider<PaymentSchemeController> paymentSchemeControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.opdPreSettleControllerProvider = opdPreSettleControllerProvider;
        this.paymentSchemeControllerProvider = paymentSchemeControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreSettleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreSettleController/preBill")
    public ResponseEntity<OpdPreSettleControllerPreBillView> apiOpdpresettlecontrollerPrebill() {
        OpdPreSettleController bean = opdPreSettleControllerProvider.getObject();
        return ResponseEntity.ok(toOpdPreSettleControllerPreBillView(bean.getPreBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OpdPreSettleControllerPreBillView(double discount, double netTotal, PaymentMethod paymentMethod, double total) {}

    private static OpdPreSettleControllerPreBillView toOpdPreSettleControllerPreBillView(Bill source) {
        return source == null ? null : new OpdPreSettleControllerPreBillView(source.getDiscount(), source.getNetTotal(), source.getPaymentMethod(), source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreSettleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreSettleController/cashPaid")
    public ResponseEntity<Double> apiOpdpresettlecontrollerCashpaid() {
        OpdPreSettleController bean = opdPreSettleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreSettleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdPreSettleController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiOpdpresettlecontrollerPaymentmethod() {
        OpdPreSettleController bean = opdPreSettleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreSettleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdPreSettleController/navigateToSettleOpdPreBills")
    public ResponseEntity<Void> apiOpdpresettlecontrollerNavigatetosettleopdprebills() {
        OpdPreSettleController bean = opdPreSettleControllerProvider.getObject();
        bean.navigateToSettleOpdPreBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreSettleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdPreSettleController/calculateDiscount")
    public ResponseEntity<Void> apiOpdpresettlecontrollerCalculatediscount(@RequestBody OpdPreSettleControllerCalculateDiscountRequest body) {
        OpdPreSettleController bean = opdPreSettleControllerProvider.getObject();
        PaymentSchemeController paymentSchemeControllerBean = paymentSchemeControllerProvider.getObject();
        var convertedPaymentScheme = PaymentSchemeEntityConverter.asObject(body.paymentScheme(), paymentSchemeControllerBean);
        {
            var allowedOptions = paymentSchemeControllerBean.getPaymentSchemesForOPD();
            if (convertedPaymentScheme != null && (allowedOptions == null || !allowedOptions.contains(convertedPaymentScheme))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setPaymentScheme(convertedPaymentScheme);
        bean.calculateDiscount();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdPreSettleControllerCalculateDiscountRequest(String paymentScheme) {}

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreSettleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/opdPreSettleController/settle")
    public ResponseEntity<Void> apiOpdpresettlecontrollerSettle(@RequestBody OpdPreSettleControllerSettleRequest body) {
        OpdPreSettleController bean = opdPreSettleControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCashPaid(body.cashPaid());
        bean.setPaymentMethod(body.paymentMethod());
        bean.settle();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdPreSettleControllerSettleRequest(double cashPaid, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.common.OpdPreSettleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdPreSettleController/navigateToScanBills")
    public ResponseEntity<Void> apiOpdpresettlecontrollerNavigatetoscanbills() {
        OpdPreSettleController bean = opdPreSettleControllerProvider.getObject();
        bean.navigateToScanBills();
        return ResponseEntity.noContent().build();
    }
}
