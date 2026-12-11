package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PurchaseOrderStatusReportController;
import com.divudi.core.data.dto.PurchaseOrderStatusRowDTO;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhPurchaseOrderStatusReportControllerEndpoints {

    private final ObjectProvider<PurchaseOrderStatusReportController> purchaseOrderStatusReportControllerProvider;
    private final ApplicationGates gates;

    public RhPurchaseOrderStatusReportControllerEndpoints(ObjectProvider<PurchaseOrderStatusReportController> purchaseOrderStatusReportControllerProvider, ApplicationGates gates) {
        this.purchaseOrderStatusReportControllerProvider = purchaseOrderStatusReportControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderStatusReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/purchaseOrderStatusReportController/toDate")
    public ResponseEntity<Date> apiPurchaseorderstatusreportcontrollerTodate() {
        PurchaseOrderStatusReportController bean = purchaseOrderStatusReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderStatusReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/purchaseOrderStatusReportController/fromDate")
    public ResponseEntity<Date> apiPurchaseorderstatusreportcontrollerFromdate() {
        PurchaseOrderStatusReportController bean = purchaseOrderStatusReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderStatusReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/purchaseOrderStatusReportController/navigateToPurchaseOrderStatusReport")
    public ResponseEntity<Void> apiPurchaseorderstatusreportcontrollerNavigatetopurchaseorderstatusreport() {
        PurchaseOrderStatusReportController bean = purchaseOrderStatusReportControllerProvider.getObject();
        bean.navigateToPurchaseOrderStatusReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderStatusReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/purchaseOrderStatusReportController/netTotal")
    public ResponseEntity<Double> apiPurchaseorderstatusreportcontrollerNettotal() {
        PurchaseOrderStatusReportController bean = purchaseOrderStatusReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PurchaseOrderStatusReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/purchaseOrderStatusReportController/rows")
    public ResponseEntity<List<PurchaseOrderStatusReportControllerRowsView>> apiPurchaseorderstatusreportcontrollerRows() {
        PurchaseOrderStatusReportController bean = purchaseOrderStatusReportControllerProvider.getObject();
        List<PurchaseOrderStatusRowDTO> legacyItems = bean.getRows();
        boolean g712 = gates.g712();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPurchaseOrderStatusReportControllerRowsView(legacyItem, g712)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PurchaseOrderStatusReportControllerRowsView(@JsonInclude(JsonInclude.Include.NON_NULL) String approvalDeptId, @JsonInclude(JsonInclude.Include.NON_NULL) String approvedAt, @JsonInclude(JsonInclude.Include.NON_NULL) String approvedByName, Long billId, String createdAt, String creatorName, String departmentName, String deptId, String finalizedAt, String finalizedByName, Double netTotal, String supplierName) {}

    private static PurchaseOrderStatusReportControllerRowsView toPurchaseOrderStatusReportControllerRowsView(PurchaseOrderStatusRowDTO source, boolean g712) {
        return source == null ? null : new PurchaseOrderStatusReportControllerRowsView(g712 ? (source.getApprovalDeptId()) : null, g712 ? (source.getApprovedAt() == null ? "" : String.valueOf(source.getApprovedAt())) : null, g712 ? (source.getApprovedByName()) : null, source.getBillId(), source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getCreatorName(), source.getDepartmentName(), source.getDeptId(), source.getFinalizedAt() == null ? "" : String.valueOf(source.getFinalizedAt()), source.getFinalizedByName(), source.getNetTotal(), source.getSupplierName());
    }
}
