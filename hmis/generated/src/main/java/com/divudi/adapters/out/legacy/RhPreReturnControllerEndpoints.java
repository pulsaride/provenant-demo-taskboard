package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.PreReturnController;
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
public class RhPreReturnControllerEndpoints {

    private final ObjectProvider<PreReturnController> preReturnControllerProvider;

    public RhPreReturnControllerEndpoints(ObjectProvider<PreReturnController> preReturnControllerProvider) {
        this.preReturnControllerProvider = preReturnControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PreReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/preReturnController/bill")
    public ResponseEntity<PreReturnControllerBillView> apiPrereturncontrollerBill() {
        PreReturnController bean = preReturnControllerProvider.getObject();
        return ResponseEntity.ok(toPreReturnControllerBillView(bean.getBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PreReturnControllerBillView(String billDate, String deptId, double netTotal) {}

    private static PreReturnControllerBillView toPreReturnControllerBillView(Bill source) {
        return source == null ? null : new PreReturnControllerBillView(source.getBillDate() == null ? "" : String.valueOf(source.getBillDate()), source.getDeptId(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PreReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/preReturnController/returnBill")
    public ResponseEntity<PreReturnControllerReturnBillView> apiPrereturncontrollerReturnbill() {
        PreReturnController bean = preReturnControllerProvider.getObject();
        return ResponseEntity.ok(toPreReturnControllerReturnBillView(bean.getReturnBill()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PreReturnControllerReturnBillView(double total) {}

    private static PreReturnControllerReturnBillView toPreReturnControllerReturnBillView(Bill source) {
        return source == null ? null : new PreReturnControllerReturnBillView(source.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PreReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/preReturnController/comment")
    public ResponseEntity<String> apiPrereturncontrollerComment() {
        PreReturnController bean = preReturnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.PreReturnController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/preReturnController/navigateToReturnRetailSaleItemsOnly")
    public ResponseEntity<Void> apiPrereturncontrollerNavigatetoreturnretailsaleitemsonly() {
        PreReturnController bean = preReturnControllerProvider.getObject();
        bean.navigateToReturnRetailSaleItemsOnly();
        return ResponseEntity.noContent().build();
    }
}
