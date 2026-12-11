package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.TransferReceiveNativeSqlController;
import com.divudi.domain.core.data.dto.TransferReceiveItemRowDto;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTransferReceiveNativeSqlControllerEndpoints {

    private final ObjectProvider<TransferReceiveNativeSqlController> transferReceiveNativeSqlControllerProvider;
    private final ApplicationGates gates;

    public RhTransferReceiveNativeSqlControllerEndpoints(ObjectProvider<TransferReceiveNativeSqlController> transferReceiveNativeSqlControllerProvider, ApplicationGates gates) {
        this.transferReceiveNativeSqlControllerProvider = transferReceiveNativeSqlControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferReceiveNativeSqlController/navigateToReceiveRequestNative")
    public ResponseEntity<Void> apiTransferreceivenativesqlcontrollerNavigatetoreceiverequestnative() {
        TransferReceiveNativeSqlController bean = transferReceiveNativeSqlControllerProvider.getObject();
        bean.navigateToReceiveRequestNative();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferReceiveNativeSqlController/cancelPendingReceive")
    public ResponseEntity<Void> apiTransferreceivenativesqlcontrollerCancelpendingreceive(@RequestParam(name = "preBillId", required = true) Long preBillId) {
        TransferReceiveNativeSqlController bean = transferReceiveNativeSqlControllerProvider.getObject();
        bean.cancelPendingReceive(preBillId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/transferReceiveNativeSqlController/selectedItemRow")
    public ResponseEntity<TransferReceiveNativeSqlControllerSelectedItemRowView> apiTransferreceivenativesqlcontrollerSelecteditemrow() {
        TransferReceiveNativeSqlController bean = transferReceiveNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(toTransferReceiveNativeSqlControllerSelectedItemRowView(bean.getSelectedItemRow(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record TransferReceiveNativeSqlControllerSelectedItemRowView(@JsonInclude(JsonInclude.Include.NON_NULL) String batchNo, @JsonInclude(JsonInclude.Include.NON_NULL) Double costRate, @JsonInclude(JsonInclude.Include.NON_NULL) String dateOfExpire, @JsonInclude(JsonInclude.Include.NON_NULL) String itemName, @JsonInclude(JsonInclude.Include.NON_NULL) Double purchaseRate, @JsonInclude(JsonInclude.Include.NON_NULL) Double retailRate) {}

    private static TransferReceiveNativeSqlControllerSelectedItemRowView toTransferReceiveNativeSqlControllerSelectedItemRowView(TransferReceiveItemRowDto source, ApplicationGates gates) {
        return source == null ? null : new TransferReceiveNativeSqlControllerSelectedItemRowView(gates.g410() ? (source.getBatchNo()) : null, gates.g411() ? (source.getCostRate()) : null, gates.g410() ? (source.getDateOfExpire() == null ? "" : String.valueOf(source.getDateOfExpire())) : null, gates.g410() ? (source.getItemName()) : null, gates.g411() ? (source.getPurchaseRate()) : null, gates.g411() ? (source.getRetailRate()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferReceiveNativeSqlController/loadPendingReceiveForFinalize")
    public ResponseEntity<Void> apiTransferreceivenativesqlcontrollerLoadpendingreceiveforfinalize(@RequestParam(name = "preBillId", required = true) Long preBillId) {
        TransferReceiveNativeSqlController bean = transferReceiveNativeSqlControllerProvider.getObject();
        bean.loadPendingReceiveForFinalize(preBillId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/transferReceiveNativeSqlController/comments")
    public ResponseEntity<String> apiTransferreceivenativesqlcontrollerComments() {
        TransferReceiveNativeSqlController bean = transferReceiveNativeSqlControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComments());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferReceiveNativeSqlController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferReceiveNativeSqlController/loadPendingReceiveForApprove")
    public ResponseEntity<Void> apiTransferreceivenativesqlcontrollerLoadpendingreceiveforapprove(@RequestParam(name = "preBillId", required = true) Long preBillId) {
        TransferReceiveNativeSqlController bean = transferReceiveNativeSqlControllerProvider.getObject();
        bean.loadPendingReceiveForApprove(preBillId);
        return ResponseEntity.noContent().build();
    }
}
