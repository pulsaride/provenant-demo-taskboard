package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.TransferIssueDirectController;
import com.divudi.core.entity.Department;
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
public class RhTransferIssueDirectControllerEndpoints {

    private final ObjectProvider<TransferIssueDirectController> transferIssueDirectControllerProvider;

    public RhTransferIssueDirectControllerEndpoints(ObjectProvider<TransferIssueDirectController> transferIssueDirectControllerProvider) {
        this.transferIssueDirectControllerProvider = transferIssueDirectControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueDirectController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/transferIssueDirectController/billItemValue")
    public ResponseEntity<Double> apiTransferissuedirectcontrollerBillitemvalue() {
        TransferIssueDirectController bean = transferIssueDirectControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillItemValue());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueDirectController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/transferIssueDirectController/qty")
    public ResponseEntity<Double> apiTransferissuedirectcontrollerQty() {
        TransferIssueDirectController bean = transferIssueDirectControllerProvider.getObject();
        return ResponseEntity.ok(bean.getQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueDirectController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/transferIssueDirectController/transferRate")
    public ResponseEntity<Double> apiTransferissuedirectcontrollerTransferrate() {
        TransferIssueDirectController bean = transferIssueDirectControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTransferRate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueDirectController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferIssueDirectController/calculateCurrentBillItemValue")
    public ResponseEntity<Void> apiTransferissuedirectcontrollerCalculatecurrentbillitemvalue(@RequestBody Double body) {
        TransferIssueDirectController bean = transferIssueDirectControllerProvider.getObject();
        bean.setQty(body);
        bean.calculateCurrentBillItemValue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueDirectController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferIssueDirectController/navigateToDirectPharmacyIssue")
    public ResponseEntity<Void> apiTransferissuedirectcontrollerNavigatetodirectpharmacyissue() {
        TransferIssueDirectController bean = transferIssueDirectControllerProvider.getObject();
        bean.navigateToDirectPharmacyIssue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueDirectController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/transferIssueDirectController/recentToDepartments")
    public ResponseEntity<List<TransferIssueDirectControllerRecentToDepartmentsView>> apiTransferissuedirectcontrollerRecenttodepartments() {
        TransferIssueDirectController bean = transferIssueDirectControllerProvider.getObject();
        List<Department> legacyItems = bean.getRecentToDepartments();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toTransferIssueDirectControllerRecentToDepartmentsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record TransferIssueDirectControllerRecentToDepartmentsView(String name) {}

    private static TransferIssueDirectControllerRecentToDepartmentsView toTransferIssueDirectControllerRecentToDepartmentsView(Department source) {
        return source == null ? null : new TransferIssueDirectControllerRecentToDepartmentsView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.TransferIssueDirectController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/transferIssueDirectController/makeNull")
    public ResponseEntity<Void> apiTransferissuedirectcontrollerMakenull() {
        TransferIssueDirectController bean = transferIssueDirectControllerProvider.getObject();
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }
}
