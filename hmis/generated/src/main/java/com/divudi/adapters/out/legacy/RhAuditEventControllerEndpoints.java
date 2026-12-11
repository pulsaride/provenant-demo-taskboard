package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.AuditEventController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAuditEventControllerEndpoints {

    private final ObjectProvider<AuditEventController> auditEventControllerProvider;

    public RhAuditEventControllerEndpoints(ObjectProvider<AuditEventController> auditEventControllerProvider) {
        this.auditEventControllerProvider = auditEventControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.AuditEventController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/auditEventController/fromDate")
    public ResponseEntity<Date> apiAuditeventcontrollerFromdate() {
        AuditEventController bean = auditEventControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AuditEventController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/auditEventController/toDate")
    public ResponseEntity<Date> apiAuditeventcontrollerTodate() {
        AuditEventController bean = auditEventControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AuditEventController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/auditEventController/navigateToAuditEventList")
    public ResponseEntity<Void> apiAuditeventcontrollerNavigatetoauditeventlist() {
        AuditEventController bean = auditEventControllerProvider.getObject();
        bean.navigateToAuditEventList();
        return ResponseEntity.noContent().build();
    }
}
