package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.opd.OpdRawTextBillController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhOpdRawTextBillControllerEndpoints {

    private final ObjectProvider<OpdRawTextBillController> opdRawTextBillControllerProvider;

    public RhOpdRawTextBillControllerEndpoints(ObjectProvider<OpdRawTextBillController> opdRawTextBillControllerProvider) {
        this.opdRawTextBillControllerProvider = opdRawTextBillControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdRawTextBillController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/opdRawTextBillController/topMarginLines")
    public ResponseEntity<Long> apiOpdrawtextbillcontrollerTopmarginlines() {
        OpdRawTextBillController bean = opdRawTextBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTopMarginLines());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdRawTextBillController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/opdRawTextBillController/rightBorderColumn")
    public ResponseEntity<Long> apiOpdrawtextbillcontrollerRightbordercolumn() {
        OpdRawTextBillController bean = opdRawTextBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRightBorderColumn());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdRawTextBillController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/opdRawTextBillController/formLengthLines")
    public ResponseEntity<Long> apiOpdrawtextbillcontrollerFormlengthlines() {
        OpdRawTextBillController bean = opdRawTextBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFormLengthLines());
    }

    // delegates to the retained backing bean com.divudi.bean.opd.OpdRawTextBillController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/opdRawTextBillController/leftMarginColumns")
    public ResponseEntity<Long> apiOpdrawtextbillcontrollerLeftmargincolumns() {
        OpdRawTextBillController bean = opdRawTextBillControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLeftMarginColumns());
    }
}
