package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.membership.PaymentSchemeController;
import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyPreSettleController;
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
public class RhPharmacyPreSettleControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<PaymentSchemeController> paymentSchemeControllerProvider;
    private final ObjectProvider<PharmacyPreSettleController> pharmacyPreSettleControllerProvider;

    public RhPharmacyPreSettleControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<PaymentSchemeController> paymentSchemeControllerProvider, ObjectProvider<PharmacyPreSettleController> pharmacyPreSettleControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.paymentSchemeControllerProvider = paymentSchemeControllerProvider;
        this.pharmacyPreSettleControllerProvider = pharmacyPreSettleControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPreSettleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyPreSettleController/updateTotals")
    public ResponseEntity<Void> apiPharmacypresettlecontrollerUpdatetotals(@RequestBody PharmacyPreSettleControllerUpdateTotalsRequest body) {
        PharmacyPreSettleController bean = pharmacyPreSettleControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        PaymentSchemeController paymentSchemeControllerBean = paymentSchemeControllerProvider.getObject();
        var convertedPreBillPaymentScheme = PaymentSchemeEntityConverter.asObject(body.preBillPaymentScheme(), paymentSchemeControllerBean);
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsForPharmacyBilling();
            if (body.preBillPaymentMethod() != null && (allowedOptions == null || !allowedOptions.contains(body.preBillPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = paymentSchemeControllerBean.getPaymentSchemesForPharmacy();
            if (convertedPreBillPaymentScheme != null && (allowedOptions == null || !allowedOptions.contains(convertedPreBillPaymentScheme))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCashPaid(body.cashPaid());
        bean.getPreBill().setPaymentMethod(body.preBillPaymentMethod());
        bean.getPreBill().setPaymentScheme(convertedPreBillPaymentScheme);
        bean.updateTotals();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyPreSettleControllerUpdateTotalsRequest(double cashPaid, PaymentMethod preBillPaymentMethod, String preBillPaymentScheme) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPreSettleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyPreSettleController/backToSearchWithoutSettling")
    public ResponseEntity<Void> apiPharmacypresettlecontrollerBacktosearchwithoutsettling(@RequestBody PharmacyPreSettleControllerBackToSearchWithoutSettlingRequest body) {
        PharmacyPreSettleController bean = pharmacyPreSettleControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        PaymentSchemeController paymentSchemeControllerBean = paymentSchemeControllerProvider.getObject();
        var convertedPreBillPaymentScheme = PaymentSchemeEntityConverter.asObject(body.preBillPaymentScheme(), paymentSchemeControllerBean);
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsForPharmacyBilling();
            if (body.preBillPaymentMethod() != null && (allowedOptions == null || !allowedOptions.contains(body.preBillPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = paymentSchemeControllerBean.getPaymentSchemesForPharmacy();
            if (convertedPreBillPaymentScheme != null && (allowedOptions == null || !allowedOptions.contains(convertedPreBillPaymentScheme))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCashPaid(body.cashPaid());
        bean.getPreBill().setPaymentMethod(body.preBillPaymentMethod());
        bean.getPreBill().setPaymentScheme(convertedPreBillPaymentScheme);
        bean.backToSearchWithoutSettling();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyPreSettleControllerBackToSearchWithoutSettlingRequest(double cashPaid, PaymentMethod preBillPaymentMethod, String preBillPaymentScheme) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPreSettleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyPreSettleController/settlePaymentAndNavigateToPrint")
    public ResponseEntity<Void> apiPharmacypresettlecontrollerSettlepaymentandnavigatetoprint(@RequestBody PharmacyPreSettleControllerSettlePaymentAndNavigateToPrintRequest body) {
        PharmacyPreSettleController bean = pharmacyPreSettleControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        PaymentSchemeController paymentSchemeControllerBean = paymentSchemeControllerProvider.getObject();
        var convertedPreBillPaymentScheme = PaymentSchemeEntityConverter.asObject(body.preBillPaymentScheme(), paymentSchemeControllerBean);
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsForPharmacyBilling();
            if (body.preBillPaymentMethod() != null && (allowedOptions == null || !allowedOptions.contains(body.preBillPaymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        {
            var allowedOptions = paymentSchemeControllerBean.getPaymentSchemesForPharmacy();
            if (convertedPreBillPaymentScheme != null && (allowedOptions == null || !allowedOptions.contains(convertedPreBillPaymentScheme))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setCashPaid(body.cashPaid());
        bean.getPreBill().setPaymentMethod(body.preBillPaymentMethod());
        bean.getPreBill().setPaymentScheme(convertedPreBillPaymentScheme);
        bean.settlePaymentAndNavigateToPrint();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PharmacyPreSettleControllerSettlePaymentAndNavigateToPrintRequest(double cashPaid, PaymentMethod preBillPaymentMethod, String preBillPaymentScheme) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyPreSettleController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pharmacyPreSettleController/cashPaid")
    public ResponseEntity<Double> apiPharmacypresettlecontrollerCashpaid() {
        PharmacyPreSettleController bean = pharmacyPreSettleControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashPaid());
    }
}
