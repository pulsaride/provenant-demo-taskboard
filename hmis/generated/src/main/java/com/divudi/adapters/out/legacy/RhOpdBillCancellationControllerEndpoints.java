package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.OpdBillCancellationController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOpdBillCancellationControllerEndpoints {

    private final ObjectProvider<OpdBillCancellationController> opdBillCancellationControllerProvider;

    public RhOpdBillCancellationControllerEndpoints(ObjectProvider<OpdBillCancellationController> opdBillCancellationControllerProvider) {
        this.opdBillCancellationControllerProvider = opdBillCancellationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdBillCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillCancellationController/comment")
    public ResponseEntity<String> apiOpdbillcancellationcontrollerComment() {
        OpdBillCancellationController bean = opdBillCancellationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdBillCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillCancellationController/billItems")
    public ResponseEntity<List<OpdBillCancellationControllerBillItemsView>> apiOpdbillcancellationcontrollerBillitems() {
        OpdBillCancellationController bean = opdBillCancellationControllerProvider.getObject();
        List<BillItem> legacyItems = bean.getBillItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toOpdBillCancellationControllerBillItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OpdBillCancellationControllerBillItemsView(OpdBillCancellationControllerBillItemsItemView item, double netValue) {}

    private static OpdBillCancellationControllerBillItemsView toOpdBillCancellationControllerBillItemsView(BillItem source) {
        return source == null ? null : new OpdBillCancellationControllerBillItemsView(source.getItem() == null ? null : toOpdBillCancellationControllerBillItemsItemView(source.getItem()), source.getNetValue());
    }

    public record OpdBillCancellationControllerBillItemsItemView(String name) {}

    private static OpdBillCancellationControllerBillItemsItemView toOpdBillCancellationControllerBillItemsItemView(Item source) {
        return source == null ? null : new OpdBillCancellationControllerBillItemsItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdBillCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/opdBillCancellationController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiOpdbillcancellationcontrollerPaymentmethod() {
        OpdBillCancellationController bean = opdBillCancellationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdBillCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdBillCancellationController/onPaymentMethodChange")
    public ResponseEntity<Void> apiOpdbillcancellationcontrollerOnpaymentmethodchange(@RequestBody OpdBillCancellationControllerOnPaymentMethodChangeRequest body) {
        OpdBillCancellationController bean = opdBillCancellationControllerProvider.getObject();
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.onPaymentMethodChange();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdBillCancellationControllerOnPaymentMethodChangeRequest(String comment, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.common.OpdBillCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdBillCancellationController/cancelOpdBill")
    public ResponseEntity<Void> apiOpdbillcancellationcontrollerCancelopdbill(@RequestBody OpdBillCancellationControllerCancelOpdBillRequest body) {
        OpdBillCancellationController bean = opdBillCancellationControllerProvider.getObject();
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.cancelOpdBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record OpdBillCancellationControllerCancelOpdBillRequest(String comment, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.common.OpdBillCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdBillCancellationController/navigateToCancelBillView")
    public ResponseEntity<Void> apiOpdbillcancellationcontrollerNavigatetocancelbillview() {
        OpdBillCancellationController bean = opdBillCancellationControllerProvider.getObject();
        bean.navigateToCancelBillView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdBillCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBillCancellationController/bill")
    public ResponseEntity<OpdBillCancellationControllerBillView> apiOpdbillcancellationcontrollerBill() {
        OpdBillCancellationController bean = opdBillCancellationControllerProvider.getObject();
        return ResponseEntity.ok(toOpdBillCancellationControllerBillView(bean.getBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OpdBillCancellationControllerBillView(String deptId, double discount, double netTotal, double total) {}

    private static OpdBillCancellationControllerBillView toOpdBillCancellationControllerBillView(Bill source) {
        return source == null ? null : new OpdBillCancellationControllerBillView(source.getDeptId(), source.getDiscount(), source.getNetTotal(), source.getTotal());
    }
}
