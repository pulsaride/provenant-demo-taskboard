package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.BillPackageController;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillComponent;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Payment;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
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
public class RhBillPackageControllerEndpoints {

    private final ObjectProvider<BillPackageController> billPackageControllerProvider;
    private final ApplicationGates gates;

    public RhBillPackageControllerEndpoints(ObjectProvider<BillPackageController> billPackageControllerProvider, ApplicationGates gates) {
        this.billPackageControllerProvider = billPackageControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiBillpackagecontrollerPaymentmethod() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageController/total")
    public ResponseEntity<Double> apiBillpackagecontrollerTotal() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageController/batchBill")
    public ResponseEntity<BillPackageControllerBatchBillView> apiBillpackagecontrollerBatchbill() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        return ResponseEntity.ok(toBillPackageControllerBatchBillView(bean.getBatchBill(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BillPackageControllerBatchBillView(@JsonInclude(JsonInclude.Include.NON_NULL) BillTypeAtomic billTypeAtomic, String deptId, double discount, double netTotal, @JsonInclude(JsonInclude.Include.NON_NULL) PaymentMethod paymentMethod, double total) {}

    private static BillPackageControllerBatchBillView toBillPackageControllerBatchBillView(Bill source, ApplicationGates gates) {
        return source == null ? null : new BillPackageControllerBatchBillView(gates.g209() ? (source.getBillTypeAtomic()) : null, source.getDeptId(), source.getDiscount(), source.getNetTotal(), gates.g184() ? (source.getPaymentMethod()) : null, source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageController/comment")
    public ResponseEntity<String> apiBillpackagecontrollerComment() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billPackageController/navigateToCancelOpdPackageBatchBill")
    public ResponseEntity<Void> apiBillpackagecontrollerNavigatetocancelopdpackagebatchbill() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        bean.navigateToCancelOpdPackageBatchBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billPackageController/cancelPackageBill")
    public ResponseEntity<Void> apiBillpackagecontrollerCancelpackagebill(@RequestBody BillPackageControllerCancelPackageBillRequest body) {
        BillPackageController bean = billPackageControllerProvider.getObject();
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.cancelPackageBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BillPackageControllerCancelPackageBillRequest(String comment, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageController/currentBillItem")
    public ResponseEntity<BillPackageControllerCurrentBillItemView> apiBillpackagecontrollerCurrentbillitem() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        return ResponseEntity.ok(toBillPackageControllerCurrentBillItemView(bean.getCurrentBillItem()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BillPackageControllerCurrentBillItemView(BillPackageControllerCurrentBillItemItemView item) {}

    private static BillPackageControllerCurrentBillItemView toBillPackageControllerCurrentBillItemView(BillItem source) {
        return source == null ? null : new BillPackageControllerCurrentBillItemView(source.getItem() == null ? null : toBillPackageControllerCurrentBillItemItemView(source.getItem()));
    }

    public record BillPackageControllerCurrentBillItemItemView(String name) {}

    private static BillPackageControllerCurrentBillItemItemView toBillPackageControllerCurrentBillItemItemView(Item source) {
        return source == null ? null : new BillPackageControllerCurrentBillItemItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageController/patientDetailsEditable")
    public ResponseEntity<Boolean> apiBillpackagecontrollerPatientdetailseditable() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPatientDetailsEditable());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billPackageController/navigateToSearchOpdPackageBills")
    public ResponseEntity<Void> apiBillpackagecontrollerNavigatetosearchopdpackagebills(@RequestBody BillPackageControllerNavigateToSearchOpdPackageBillsRequest body) {
        BillPackageController bean = billPackageControllerProvider.getObject();
        bean.setComment(body.comment());
        bean.setPaymentMethod(body.paymentMethod());
        bean.navigateToSearchOpdPackageBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record BillPackageControllerNavigateToSearchOpdPackageBillsRequest(String comment, PaymentMethod paymentMethod) {}

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billPackageController/cashBalance")
    public ResponseEntity<Double> apiBillpackagecontrollerCashbalance() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCashBalance());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/billPackageController/navigateToCancelOpdPackageBill")
    public ResponseEntity<Void> apiBillpackagecontrollerNavigatetocancelopdpackagebill() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        bean.navigateToCancelOpdPackageBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageController/lstBillComponents")
    public ResponseEntity<List<BillPackageControllerLstBillComponentsView>> apiBillpackagecontrollerLstbillcomponents() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        List<BillComponent> legacyItems = bean.getLstBillComponents();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBillPackageControllerLstBillComponentsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BillPackageControllerLstBillComponentsView(BillPackageControllerLstBillComponentsItemView item) {}

    private static BillPackageControllerLstBillComponentsView toBillPackageControllerLstBillComponentsView(BillComponent source) {
        return source == null ? null : new BillPackageControllerLstBillComponentsView(source.getItem() == null ? null : toBillPackageControllerLstBillComponentsItemView(source.getItem()));
    }

    public record BillPackageControllerLstBillComponentsItemView(String name) {}

    private static BillPackageControllerLstBillComponentsItemView toBillPackageControllerLstBillComponentsItemView(Item source) {
        return source == null ? null : new BillPackageControllerLstBillComponentsItemView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageController/discount")
    public ResponseEntity<Double> apiBillpackagecontrollerDiscount() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/billPackageController/tenderedAmount")
    public ResponseEntity<Double> apiBillpackagecontrollerTenderedamount() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTenderedAmount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageController/paymentMethods")
    public ResponseEntity<List<PaymentMethod>> apiBillpackagecontrollerPaymentmethods() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethods());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageController/netTotal")
    public ResponseEntity<Double> apiBillpackagecontrollerNettotal() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/billPackageController/clearBillValues")
    public ResponseEntity<Void> apiBillpackagecontrollerClearbillvalues() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        bean.clearBillValues();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.BillPackageController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/billPackageController/payments")
    public ResponseEntity<List<BillPackageControllerPaymentsView>> apiBillpackagecontrollerPayments() {
        BillPackageController bean = billPackageControllerProvider.getObject();
        List<Payment> legacyItems = bean.getPayments();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBillPackageControllerPaymentsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BillPackageControllerPaymentsView(double paidValue, PaymentMethod paymentMethod) {}

    private static BillPackageControllerPaymentsView toBillPackageControllerPaymentsView(Payment source) {
        return source == null ? null : new BillPackageControllerPaymentsView(source.getPaidValue(), source.getPaymentMethod());
    }
}
