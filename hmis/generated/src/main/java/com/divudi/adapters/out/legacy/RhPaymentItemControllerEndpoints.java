package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.PaymentItemController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPaymentItemControllerEndpoints {

    private final ObjectProvider<PaymentItemController> paymentItemControllerProvider;

    public RhPaymentItemControllerEndpoints(ObjectProvider<PaymentItemController> paymentItemControllerProvider) {
        this.paymentItemControllerProvider = paymentItemControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PaymentItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentItemController/delete")
    public ResponseEntity<Void> apiPaymentitemcontrollerDelete(@RequestBody PaymentItemControllerDeleteRequest body) {
        PaymentItemController bean = paymentItemControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setConsideredForCosting(body.currentConsideredForCosting());
        bean.getCurrent().setFullName(body.currentFullName());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPrintName(body.currentPrintName());
        bean.delete();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentItemControllerDeleteRequest(String currentCode, boolean currentConsideredForCosting, String currentFullName, String currentName, String currentPrintName) {}

    // delegates to the retained backing bean com.divudi.bean.common.PaymentItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentItemController/prepareAdd")
    public ResponseEntity<Void> apiPaymentitemcontrollerPrepareadd(@RequestBody PaymentItemControllerPrepareAddRequest body) {
        PaymentItemController bean = paymentItemControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setConsideredForCosting(body.currentConsideredForCosting());
        bean.getCurrent().setFullName(body.currentFullName());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPrintName(body.currentPrintName());
        bean.prepareAdd();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentItemControllerPrepareAddRequest(String currentCode, boolean currentConsideredForCosting, String currentFullName, String currentName, String currentPrintName) {}

    // delegates to the retained backing bean com.divudi.bean.common.PaymentItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentItemController/saveSelected")
    public ResponseEntity<Void> apiPaymentitemcontrollerSaveselected(@RequestBody PaymentItemControllerSaveSelectedRequest body) {
        PaymentItemController bean = paymentItemControllerProvider.getObject();
        bean.getCurrent().setCode(body.currentCode());
        bean.getCurrent().setConsideredForCosting(body.currentConsideredForCosting());
        bean.getCurrent().setFullName(body.currentFullName());
        bean.getCurrent().setName(body.currentName());
        bean.getCurrent().setPrintName(body.currentPrintName());
        bean.saveSelected();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record PaymentItemControllerSaveSelectedRequest(String currentCode, boolean currentConsideredForCosting, String currentFullName, String currentName, String currentPrintName) {}

    // delegates to the retained backing bean com.divudi.bean.common.PaymentItemController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/paymentItemController/navigateToManagePaymentItems")
    public ResponseEntity<Void> apiPaymentitemcontrollerNavigatetomanagepaymentitems() {
        PaymentItemController bean = paymentItemControllerProvider.getObject();
        bean.navigateToManagePaymentItems();
        return ResponseEntity.noContent().build();
    }
}
