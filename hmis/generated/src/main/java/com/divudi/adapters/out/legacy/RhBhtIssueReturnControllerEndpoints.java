package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.BhtIssueReturnController;
import com.divudi.domain.core.data.dto.pharmacy.BhtIssueReturnItemStatusDto;
import com.divudi.core.entity.Bill;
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
public class RhBhtIssueReturnControllerEndpoints {

    private final ObjectProvider<BhtIssueReturnController> bhtIssueReturnControllerProvider;
    private final ApplicationGates gates;

    public RhBhtIssueReturnControllerEndpoints(ObjectProvider<BhtIssueReturnController> bhtIssueReturnControllerProvider, ApplicationGates gates) {
        this.bhtIssueReturnControllerProvider = bhtIssueReturnControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.BhtIssueReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/bhtIssueReturnController/navigateToReturnPharmacyDirectIssueToInpatients")
    public ResponseEntity<Void> apiBhtissuereturncontrollerNavigatetoreturnpharmacydirectissuetoinpatients() {
        BhtIssueReturnController bean = bhtIssueReturnControllerProvider.getObject();
        bean.navigateToReturnPharmacyDirectIssueToInpatients();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.BhtIssueReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtIssueReturnController/returnComment")
    public ResponseEntity<String> apiBhtissuereturncontrollerReturncomment() {
        BhtIssueReturnController bean = bhtIssueReturnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReturnComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.BhtIssueReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtIssueReturnController/discountTotal")
    public ResponseEntity<Double> apiBhtissuereturncontrollerDiscounttotal() {
        BhtIssueReturnController bean = bhtIssueReturnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.BhtIssueReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtIssueReturnController/returnBill")
    public ResponseEntity<BhtIssueReturnControllerReturnBillView> apiBhtissuereturncontrollerReturnbill() {
        BhtIssueReturnController bean = bhtIssueReturnControllerProvider.getObject();
        return ResponseEntity.ok(toBhtIssueReturnControllerReturnBillView(bean.getReturnBill(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BhtIssueReturnControllerReturnBillView(@JsonInclude(JsonInclude.Include.NON_NULL) Double margin, @JsonInclude(JsonInclude.Include.NON_NULL) Double netTotal, double total) {}

    private static BhtIssueReturnControllerReturnBillView toBhtIssueReturnControllerReturnBillView(Bill source, ApplicationGates gates) {
        return source == null ? null : new BhtIssueReturnControllerReturnBillView(gates.g201() ? (source.getMargin()) : null, gates.g201() ? (source.getNetTotal()) : null, source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.BhtIssueReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/bhtIssueReturnController/runningStatusRows")
    public ResponseEntity<List<BhtIssueReturnControllerRunningStatusRowsView>> apiBhtissuereturncontrollerRunningstatusrows() {
        BhtIssueReturnController bean = bhtIssueReturnControllerProvider.getObject();
        List<BhtIssueReturnItemStatusDto> legacyItems = bean.getRunningStatusRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toBhtIssueReturnControllerRunningStatusRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record BhtIssueReturnControllerRunningStatusRowsView(double balanceQty, String itemName, double previouslyReturnedQty, double saleQty, double thisTimeReturnedQty, double totalReturnedQty) {}

    private static BhtIssueReturnControllerRunningStatusRowsView toBhtIssueReturnControllerRunningStatusRowsView(BhtIssueReturnItemStatusDto source) {
        return source == null ? null : new BhtIssueReturnControllerRunningStatusRowsView(source.getBalanceQty(), source.getItemName(), source.getPreviouslyReturnedQty(), source.getSaleQty(), source.getThisTimeReturnedQty(), source.getTotalReturnedQty());
    }
}
