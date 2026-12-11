package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.OpdBatchBillCancellationController;
import com.divudi.core.data.BillTypeAtomic;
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
public class RhOpdBatchBillCancellationControllerEndpoints {

    private final ObjectProvider<OpdBatchBillCancellationController> opdBatchBillCancellationControllerProvider;

    public RhOpdBatchBillCancellationControllerEndpoints(ObjectProvider<OpdBatchBillCancellationController> opdBatchBillCancellationControllerProvider) {
        this.opdBatchBillCancellationControllerProvider = opdBatchBillCancellationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdBatchBillCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBatchBillCancellationController/comment")
    public ResponseEntity<String> apiOpdbatchbillcancellationcontrollerComment() {
        OpdBatchBillCancellationController bean = opdBatchBillCancellationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdBatchBillCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/opdBatchBillCancellationController/navigateToCancelOpdBatchBill")
    public ResponseEntity<Void> apiOpdbatchbillcancellationcontrollerNavigatetocancelopdbatchbill() {
        OpdBatchBillCancellationController bean = opdBatchBillCancellationControllerProvider.getObject();
        bean.navigateToCancelOpdBatchBill();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdBatchBillCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/opdBatchBillCancellationController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiOpdbatchbillcancellationcontrollerPaymentmethod() {
        OpdBatchBillCancellationController bean = opdBatchBillCancellationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdBatchBillCancellationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdBatchBillCancellationController/batchBill")
    public ResponseEntity<OpdBatchBillCancellationControllerBatchBillView> apiOpdbatchbillcancellationcontrollerBatchbill() {
        OpdBatchBillCancellationController bean = opdBatchBillCancellationControllerProvider.getObject();
        return ResponseEntity.ok(toOpdBatchBillCancellationControllerBatchBillView(bean.getBatchBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record OpdBatchBillCancellationControllerBatchBillView(BillTypeAtomic billTypeAtomic, String deptId, double discount, double netTotal, double total) {}

    private static OpdBatchBillCancellationControllerBatchBillView toOpdBatchBillCancellationControllerBatchBillView(Bill source) {
        return source == null ? null : new OpdBatchBillCancellationControllerBatchBillView(source.getBillTypeAtomic(), source.getDeptId(), source.getDiscount(), source.getNetTotal(), source.getTotal());
    }
}
