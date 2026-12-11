package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.pharmacy.GrnReturnApprovalController;
import com.divudi.core.entity.Bill;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhGrnReturnApprovalControllerEndpoints {

    private final ObjectProvider<GrnReturnApprovalController> grnReturnApprovalControllerProvider;

    public RhGrnReturnApprovalControllerEndpoints(ObjectProvider<GrnReturnApprovalController> grnReturnApprovalControllerProvider) {
        this.grnReturnApprovalControllerProvider = grnReturnApprovalControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.GrnReturnApprovalController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/grnReturnApprovalController/pendingReturns")
    public ResponseEntity<List<GrnReturnApprovalControllerPendingReturnsView>> apiGrnreturnapprovalcontrollerPendingreturns() {
        GrnReturnApprovalController bean = grnReturnApprovalControllerProvider.getObject();
        List<Bill> legacyItems = bean.getPendingReturns();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toGrnReturnApprovalControllerPendingReturnsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record GrnReturnApprovalControllerPendingReturnsView(String deptId) {}

    private static GrnReturnApprovalControllerPendingReturnsView toGrnReturnApprovalControllerPendingReturnsView(Bill source) {
        return source == null ? null : new GrnReturnApprovalControllerPendingReturnsView(source.getDeptId());
    }
}
