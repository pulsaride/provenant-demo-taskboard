package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.cashTransaction.CashInController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCashInControllerEndpoints {

    private final ObjectProvider<CashInController> cashInControllerProvider;

    public RhCashInControllerEndpoints(ObjectProvider<CashInController> cashInControllerProvider) {
        this.cashInControllerProvider = cashInControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.CashInController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/cashInController/settle")
    public ResponseEntity<Void> apiCashincontrollerSettle(@RequestBody CashInControllerSettleRequest body) {
        CashInController bean = cashInControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { Object leaf = bean.getReferenceBill(); controlDisabled0 = leaf != null; }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setCashValue(body.billCashTransactionCashValue()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setChequeValue(body.billCashTransactionChequeValue()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setCreditCardValue(body.billCashTransactionCreditCardValue()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty1(body.billCashTransactionQty1()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty10(body.billCashTransactionQty10()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty100(body.billCashTransactionQty100()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty1000(body.billCashTransactionQty1000()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty2(body.billCashTransactionQty2()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty20(body.billCashTransactionQty20()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty200(body.billCashTransactionQty200()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty2000(body.billCashTransactionQty2000()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty5(body.billCashTransactionQty5()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty50(body.billCashTransactionQty50()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty500(body.billCashTransactionQty500()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty5000(body.billCashTransactionQty5000()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setSlipValue(body.billCashTransactionSlipValue()); }
        bean.settle();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CashInControllerSettleRequest(Double billCashTransactionCashValue, Double billCashTransactionChequeValue, Double billCashTransactionCreditCardValue, Double billCashTransactionQty1, Double billCashTransactionQty10, Double billCashTransactionQty100, Double billCashTransactionQty1000, Double billCashTransactionQty2, Double billCashTransactionQty20, Double billCashTransactionQty200, Double billCashTransactionQty2000, Double billCashTransactionQty5, Double billCashTransactionQty50, Double billCashTransactionQty500, Double billCashTransactionQty5000, Double billCashTransactionSlipValue) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.CashInController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/cashInController/makeNull")
    public ResponseEntity<Void> apiCashincontrollerMakenull(@RequestBody CashInControllerMakeNullRequest body) {
        CashInController bean = cashInControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { Object leaf = bean.getReferenceBill(); controlDisabled0 = leaf != null; }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setCashValue(body.billCashTransactionCashValue()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setChequeValue(body.billCashTransactionChequeValue()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setCreditCardValue(body.billCashTransactionCreditCardValue()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty1(body.billCashTransactionQty1()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty10(body.billCashTransactionQty10()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty100(body.billCashTransactionQty100()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty1000(body.billCashTransactionQty1000()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty2(body.billCashTransactionQty2()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty20(body.billCashTransactionQty20()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty200(body.billCashTransactionQty200()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty2000(body.billCashTransactionQty2000()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty5(body.billCashTransactionQty5()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty50(body.billCashTransactionQty50()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty500(body.billCashTransactionQty500()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty5000(body.billCashTransactionQty5000()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setSlipValue(body.billCashTransactionSlipValue()); }
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CashInControllerMakeNullRequest(Double billCashTransactionCashValue, Double billCashTransactionChequeValue, Double billCashTransactionCreditCardValue, Double billCashTransactionQty1, Double billCashTransactionQty10, Double billCashTransactionQty100, Double billCashTransactionQty1000, Double billCashTransactionQty2, Double billCashTransactionQty20, Double billCashTransactionQty200, Double billCashTransactionQty2000, Double billCashTransactionQty5, Double billCashTransactionQty50, Double billCashTransactionQty500, Double billCashTransactionQty5000, Double billCashTransactionSlipValue) {}

    // delegates to the retained backing bean com.divudi.bean.cashTransaction.CashInController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/cashInController/calTotal")
    public ResponseEntity<Void> apiCashincontrollerCaltotal(@RequestBody CashInControllerCalTotalRequest body) {
        CashInController bean = cashInControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { Object leaf = bean.getReferenceBill(); controlDisabled0 = leaf != null; }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setCashValue(body.billCashTransactionCashValue()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setChequeValue(body.billCashTransactionChequeValue()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setCreditCardValue(body.billCashTransactionCreditCardValue()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty1(body.billCashTransactionQty1()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty10(body.billCashTransactionQty10()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty100(body.billCashTransactionQty100()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty1000(body.billCashTransactionQty1000()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty2(body.billCashTransactionQty2()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty20(body.billCashTransactionQty20()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty200(body.billCashTransactionQty200()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty2000(body.billCashTransactionQty2000()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty5(body.billCashTransactionQty5()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty50(body.billCashTransactionQty50()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty500(body.billCashTransactionQty500()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setQty5000(body.billCashTransactionQty5000()); }
        if (!controlDisabled0) { bean.getBill().getCashTransaction().setSlipValue(body.billCashTransactionSlipValue()); }
        bean.calTotal();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CashInControllerCalTotalRequest(Double billCashTransactionCashValue, Double billCashTransactionChequeValue, Double billCashTransactionCreditCardValue, Double billCashTransactionQty1, Double billCashTransactionQty10, Double billCashTransactionQty100, Double billCashTransactionQty1000, Double billCashTransactionQty2, Double billCashTransactionQty20, Double billCashTransactionQty200, Double billCashTransactionQty2000, Double billCashTransactionQty5, Double billCashTransactionQty50, Double billCashTransactionQty500, Double billCashTransactionQty5000, Double billCashTransactionSlipValue) {}
}
