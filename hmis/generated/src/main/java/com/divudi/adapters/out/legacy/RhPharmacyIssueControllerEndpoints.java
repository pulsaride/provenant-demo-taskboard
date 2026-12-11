package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PharmacyIssueController;
import com.divudi.core.data.DepartmentType;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.PreBill;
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
public class RhPharmacyIssueControllerEndpoints {

    private final ObjectProvider<PharmacyIssueController> pharmacyIssueControllerProvider;
    private final ApplicationGates gates;

    public RhPharmacyIssueControllerEndpoints(ObjectProvider<PharmacyIssueController> pharmacyIssueControllerProvider, ApplicationGates gates) {
        this.pharmacyIssueControllerProvider = pharmacyIssueControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyIssueController/qty")
    public ResponseEntity<Double> apiPharmacyissuecontrollerQty() {
        PharmacyIssueController bean = pharmacyIssueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getQty());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyIssueController/recentToDepartments")
    public ResponseEntity<List<PharmacyIssueControllerRecentToDepartmentsView>> apiPharmacyissuecontrollerRecenttodepartments() {
        PharmacyIssueController bean = pharmacyIssueControllerProvider.getObject();
        List<Department> legacyItems = bean.getRecentToDepartments();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPharmacyIssueControllerRecentToDepartmentsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyIssueControllerRecentToDepartmentsView(String name) {}

    private static PharmacyIssueControllerRecentToDepartmentsView toPharmacyIssueControllerRecentToDepartmentsView(Department source) {
        return source == null ? null : new PharmacyIssueControllerRecentToDepartmentsView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyIssueController/loadFinalizedForApprove")
    public ResponseEntity<Void> apiPharmacyissuecontrollerLoadfinalizedforapprove(@RequestParam(name = "billId", required = true) Long billId) {
        PharmacyIssueController bean = pharmacyIssueControllerProvider.getObject();
        bean.loadFinalizedForApprove(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyIssueController/cancelPendingDisposalIssue")
    public ResponseEntity<Void> apiPharmacyissuecontrollerCancelpendingdisposalissue(@RequestParam(name = "billId", required = true) Long billId) {
        PharmacyIssueController bean = pharmacyIssueControllerProvider.getObject();
        bean.cancelPendingDisposalIssue(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyIssueController/loadDraftForEdit")
    public ResponseEntity<Void> apiPharmacyissuecontrollerLoaddraftforedit(@RequestParam(name = "billId", required = true) Long billId) {
        PharmacyIssueController bean = pharmacyIssueControllerProvider.getObject();
        bean.loadDraftForEdit(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/pharmacyIssueController/resetAll")
    public ResponseEntity<Void> apiPharmacyissuecontrollerResetall() {
        PharmacyIssueController bean = pharmacyIssueControllerProvider.getObject();
        bean.resetAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/pharmacyIssueController/cancelFinalizedDisposalIssue")
    public ResponseEntity<Void> apiPharmacyissuecontrollerCancelfinalizeddisposalissue(@RequestParam(name = "billId", required = true) Long billId) {
        PharmacyIssueController bean = pharmacyIssueControllerProvider.getObject();
        bean.cancelFinalizedDisposalIssue(billId);
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PharmacyIssueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/pharmacyIssueController/preBill")
    public ResponseEntity<PharmacyIssueControllerPreBillView> apiPharmacyissuecontrollerPrebill() {
        PharmacyIssueController bean = pharmacyIssueControllerProvider.getObject();
        return ResponseEntity.ok(toPharmacyIssueControllerPreBillView(bean.getPreBill(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PharmacyIssueControllerPreBillView(@JsonInclude(JsonInclude.Include.NON_NULL) String comments, @JsonInclude(JsonInclude.Include.NON_NULL) DepartmentType departmentType, @JsonInclude(JsonInclude.Include.NON_NULL) String invoiceNumber, @JsonInclude(JsonInclude.Include.NON_NULL) Double netTotal, @JsonInclude(JsonInclude.Include.NON_NULL) String referenceNumber) {}

    private static PharmacyIssueControllerPreBillView toPharmacyIssueControllerPreBillView(PreBill source, ApplicationGates gates) {
        return source == null ? null : new PharmacyIssueControllerPreBillView(gates.g477() ? (source.getComments()) : null, gates.g478() ? (source.getDepartmentType()) : null, gates.g477() ? (source.getInvoiceNumber()) : null, gates.g480() ? (source.getNetTotal()) : null, gates.g477() ? (source.getReferenceNumber()) : null);
    }
}
