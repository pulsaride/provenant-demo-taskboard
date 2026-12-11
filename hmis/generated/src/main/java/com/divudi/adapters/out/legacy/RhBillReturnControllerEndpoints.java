package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.BillReturnController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhBillReturnControllerEndpoints {

    private final ObjectProvider<BillReturnController> billReturnControllerProvider;

    public RhBillReturnControllerEndpoints(ObjectProvider<BillReturnController> billReturnControllerProvider) {
        this.billReturnControllerProvider = billReturnControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billReturnController/refundingTotalAmount")
    public ResponseEntity<Double> apiBillreturncontrollerRefundingtotalamount() {
        BillReturnController bean = billReturnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefundingTotalAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billReturnController/settleCCReturnBill")
    public ResponseEntity<Void> apiBillreturncontrollerSettleccreturnbill(@RequestBody String body) {
        BillReturnController bean = billReturnControllerProvider.getObject();
        bean.setRefundComment(body);
        bean.settleCCReturnBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billReturnController/navigateToOPDBillSearchFormRefundOpdBillView")
    public ResponseEntity<Void> apiBillreturncontrollerNavigatetoopdbillsearchformrefundopdbillview() {
        BillReturnController bean = billReturnControllerProvider.getObject();
        bean.navigateToOPDBillSearchFormRefundOpdBillView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billReturnController/calculateRefundingAmount")
    public ResponseEntity<Void> apiBillreturncontrollerCalculaterefundingamount(@RequestBody String body) {
        BillReturnController bean = billReturnControllerProvider.getObject();
        bean.setRefundComment(body);
        bean.calculateRefundingAmount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billReturnController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiBillreturncontrollerPaymentmethod() {
        BillReturnController bean = billReturnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billReturnController/originalBillItemsAvailableToReturn")
    public ResponseEntity<List<BillReturnControllerOriginalBillItemsAvailableToReturnView>> apiBillreturncontrollerOriginalbillitemsavailabletoreturn() {
        BillReturnController bean = billReturnControllerProvider.getObject();
        List<BillItem> legacyItems = bean.getOriginalBillItemsAvailableToReturn();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBillReturnControllerOriginalBillItemsAvailableToReturnView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BillReturnControllerOriginalBillItemsAvailableToReturnView(double discount, double discountRate, double grossValue, Long id, BillReturnControllerOriginalBillItemsAvailableToReturnItemView item, double netRate, double netValue, Double qty, double rate, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean refunded) {}

    private static BillReturnControllerOriginalBillItemsAvailableToReturnView toBillReturnControllerOriginalBillItemsAvailableToReturnView(BillItem source) {
        return source == null ? null : new BillReturnControllerOriginalBillItemsAvailableToReturnView(source.getDiscount(), source.getDiscountRate(), source.getGrossValue(), source.getId(), source.getItem() == null ? null : toBillReturnControllerOriginalBillItemsAvailableToReturnItemView(source.getItem()), source.getNetRate(), source.getNetValue(), source.getQty(), source.getRate(), null);
    }

    public record BillReturnControllerOriginalBillItemsAvailableToReturnItemView(String name) {}

    private static BillReturnControllerOriginalBillItemsAvailableToReturnItemView toBillReturnControllerOriginalBillItemsAvailableToReturnItemView(Item source) {
        return source == null ? null : new BillReturnControllerOriginalBillItemsAvailableToReturnItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billReturnController/unSelectAllItems")
    public ResponseEntity<Void> apiBillreturncontrollerUnselectallitems(@RequestBody String body) {
        BillReturnController bean = billReturnControllerProvider.getObject();
        bean.setRefundComment(body);
        bean.unSelectAllItems();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billReturnController/settleOpdReturnBill")
    public ResponseEntity<Void> apiBillreturncontrollerSettleopdreturnbill(@RequestBody BillReturnControllerSettleOpdReturnBillRequest body) {
        BillReturnController bean = billReturnControllerProvider.getObject();
        bean.setPaymentMethod(body.paymentMethod());
        bean.setRefundComment(body.refundComment());
        bean.settleOpdReturnBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BillReturnControllerSettleOpdReturnBillRequest(PaymentMethod paymentMethod, String refundComment) {}

    // delegates to the retained backing bean com.divudi.bean.common.BillReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billReturnController/onPaymentMethodChange")
    public ResponseEntity<Void> apiBillreturncontrollerOnpaymentmethodchange(@RequestBody BillReturnControllerOnPaymentMethodChangeRequest body) {
        BillReturnController bean = billReturnControllerProvider.getObject();
        bean.setPaymentMethod(body.paymentMethod());
        bean.setRefundComment(body.refundComment());
        bean.onPaymentMethodChange();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BillReturnControllerOnPaymentMethodChangeRequest(PaymentMethod paymentMethod, String refundComment) {}

    // delegates to the retained backing bean com.divudi.bean.common.BillReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billReturnController/paymentMethods")
    public ResponseEntity<List<PaymentMethod>> apiBillreturncontrollerPaymentmethods() {
        BillReturnController bean = billReturnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethods());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billReturnController/refundComment")
    public ResponseEntity<String> apiBillreturncontrollerRefundcomment() {
        BillReturnController bean = billReturnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefundComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billReturnController/selectAllItems")
    public ResponseEntity<Void> apiBillreturncontrollerSelectallitems(@RequestBody String body) {
        BillReturnController bean = billReturnControllerProvider.getObject();
        bean.setRefundComment(body);
        bean.selectAllItems();
        return ResponseEntity.noContent().build();
    }
}
