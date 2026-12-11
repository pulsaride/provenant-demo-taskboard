package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.PaymentGatewayController;
import com.divudi.core.entity.PaymentGatewayTransaction;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPaymentGatewayControllerEndpoints {

    private final ObjectProvider<PaymentGatewayController> paymentGatewayControllerProvider;

    public RhPaymentGatewayControllerEndpoints(ObjectProvider<PaymentGatewayController> paymentGatewayControllerProvider) {
        this.paymentGatewayControllerProvider = paymentGatewayControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PaymentGatewayController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentGatewayController/newPaymentGatewayTransaction")
    public ResponseEntity<PaymentGatewayControllerNewPaymentGatewayTransactionView> apiPaymentgatewaycontrollerNewpaymentgatewaytransaction() {
        PaymentGatewayController bean = paymentGatewayControllerProvider.getObject();
        return ResponseEntity.ok(toPaymentGatewayControllerNewPaymentGatewayTransactionView(bean.getNewPaymentGatewayTransaction()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PaymentGatewayControllerNewPaymentGatewayTransactionView(String idStr) {}

    private static PaymentGatewayControllerNewPaymentGatewayTransactionView toPaymentGatewayControllerNewPaymentGatewayTransactionView(PaymentGatewayTransaction source) {
        return source == null ? null : new PaymentGatewayControllerNewPaymentGatewayTransactionView(source.getIdStr());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PaymentGatewayController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentGatewayController/checkPaymentStatus")
    public ResponseEntity<Void> apiPaymentgatewaycontrollerCheckpaymentstatus() {
        PaymentGatewayController bean = paymentGatewayControllerProvider.getObject();
        bean.checkPaymentStatus();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PaymentGatewayController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentGatewayController/paidAmount")
    public ResponseEntity<String> apiPaymentgatewaycontrollerPaidamount() {
        PaymentGatewayController bean = paymentGatewayControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaidAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PaymentGatewayController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentGatewayController/sessionId")
    public ResponseEntity<String> apiPaymentgatewaycontrollerSessionid() {
        PaymentGatewayController bean = paymentGatewayControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSessionId());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PaymentGatewayController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentGatewayController/cardNumber")
    public ResponseEntity<String> apiPaymentgatewaycontrollerCardnumber() {
        PaymentGatewayController bean = paymentGatewayControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCardNumber());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PaymentGatewayController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentGatewayController/transactionId")
    public ResponseEntity<String> apiPaymentgatewaycontrollerTransactionid() {
        PaymentGatewayController bean = paymentGatewayControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTransactionId());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PaymentGatewayController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/paymentGatewayController/cardType")
    public ResponseEntity<String> apiPaymentgatewaycontrollerCardtype() {
        PaymentGatewayController bean = paymentGatewayControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCardType());
    }
}
