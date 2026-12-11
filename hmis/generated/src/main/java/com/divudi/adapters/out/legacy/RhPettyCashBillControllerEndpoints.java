package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.EnumController;
import com.divudi.adapters.out.legacy.bean.common.PettyCashBillController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.domain.core.data.PettyCashType;
import com.divudi.core.data.Title;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPettyCashBillControllerEndpoints {

    private final ObjectProvider<EnumController> enumControllerProvider;
    private final ObjectProvider<PettyCashBillController> pettyCashBillControllerProvider;

    public RhPettyCashBillControllerEndpoints(ObjectProvider<EnumController> enumControllerProvider, ObjectProvider<PettyCashBillController> pettyCashBillControllerProvider) {
        this.enumControllerProvider = enumControllerProvider;
        this.pettyCashBillControllerProvider = pettyCashBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pettyCashBillController/navigateToPettyCashCancel")
    public ResponseEntity<Void> apiPettycashbillcontrollerNavigatetopettycashcancel() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        bean.navigateToPettyCashCancel();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pettyCashBillController/financialYear")
    public ResponseEntity<String> apiPettycashbillcontrollerFinancialyear() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinancialYear());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pettyCashBillController/invoiceNo")
    public ResponseEntity<String> apiPettycashbillcontrollerInvoiceno() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getInvoiceNo());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pettyCashBillController/fillBillsReferredByCurrentBill")
    public ResponseEntity<Void> apiPettycashbillcontrollerFillbillsreferredbycurrentbill() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        bean.fillBillsReferredByCurrentBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pettyCashBillController/comment")
    public ResponseEntity<String> apiPettycashbillcontrollerComment() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pettyCashBillController/pettyCashCancelBillApprove")
    public ResponseEntity<Void> apiPettycashbillcontrollerPettycashcancelbillapprove() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        bean.pettyCashCancelBillApprove();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/pettyCashBillController/title")
    public ResponseEntity<List<Map<String, String>>> apiPettycashbillcontrollerTitle() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        var optionSource = bean.getTitle();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pettyCashBillController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiPettycashbillcontrollerPaymentmethod() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pettyCashBillController/settleReturnBill")
    public ResponseEntity<Void> apiPettycashbillcontrollerSettlereturnbill(@RequestBody PettyCashBillControllerSettleReturnBillRequest body) {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        EnumController enumControllerBean = enumControllerProvider.getObject();
        {
            var allowedOptions = enumControllerBean.getPaymentMethodsWithoutCredit();
            if (body.paymentMethod() != null && (allowedOptions == null || !java.util.Arrays.asList(allowedOptions).contains(body.paymentMethod()))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.setReturnAmount(body.returnAmount());
        bean.settleReturnBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PettyCashBillControllerSettleReturnBillRequest(String comment, PaymentMethod paymentMethod, double returnAmount) {}

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pettyCashBillController/currentBillType")
    public ResponseEntity<PettyCashType> apiPettycashbillcontrollerCurrentbilltype() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentBillType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pettyCashBillController/listnerForPaymentMethodChange")
    public ResponseEntity<Void> apiPettycashbillcontrollerListnerforpaymentmethodchange() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        bean.listnerForPaymentMethodChange();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pettyCashBillController/prepareNewBill")
    public ResponseEntity<Void> apiPettycashbillcontrollerPreparenewbill() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        bean.prepareNewBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pettyCashBillController/navigatePettyAndIouReprint")
    public ResponseEntity<Void> apiPettycashbillcontrollerNavigatepettyandioureprint() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        bean.navigatePettyAndIouReprint();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pettyCashBillController/printPreview")
    public ResponseEntity<Boolean> apiPettycashbillcontrollerPrintpreview() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPrintPreview());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PettyCashBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pettyCashBillController/returnAmount")
    public ResponseEntity<Double> apiPettycashbillcontrollerReturnamount() {
        PettyCashBillController bean = pettyCashBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReturnAmount());
    }
}
