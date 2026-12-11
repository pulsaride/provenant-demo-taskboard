package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.OpdTabPreBillController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOpdTabPreBillControllerEndpoints {

    private final ObjectProvider<OpdTabPreBillController> opdTabPreBillControllerProvider;

    public RhOpdTabPreBillControllerEndpoints(ObjectProvider<OpdTabPreBillController> opdTabPreBillControllerProvider) {
        this.opdTabPreBillControllerProvider = opdTabPreBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTabPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdTabPreBillController/netTotal")
    public ResponseEntity<Double> apiOpdtabprebillcontrollerNettotal() {
        OpdTabPreBillController bean = opdTabPreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTabPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdTabPreBillController/discount")
    public ResponseEntity<Double> apiOpdtabprebillcontrollerDiscount() {
        OpdTabPreBillController bean = opdTabPreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDiscount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTabPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/opdTabPreBillController/total")
    public ResponseEntity<Double> apiOpdtabprebillcontrollerTotal() {
        OpdTabPreBillController bean = opdTabPreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.common.OpdTabPreBillController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/opdTabPreBillController/comment")
    public ResponseEntity<String> apiOpdtabprebillcontrollerComment() {
        OpdTabPreBillController bean = opdTabPreBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getComment());
    }
}
