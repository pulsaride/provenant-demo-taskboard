package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.inward.InwardManagementReportController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInwardManagementReportControllerEndpoints {

    private final ObjectProvider<InwardManagementReportController> inwardManagementReportControllerProvider;

    public RhInwardManagementReportControllerEndpoints(ObjectProvider<InwardManagementReportController> inwardManagementReportControllerProvider) {
        this.inwardManagementReportControllerProvider = inwardManagementReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardManagementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardManagementReportController/toDate")
    public ResponseEntity<Date> apiInwardmanagementreportcontrollerTodate() {
        InwardManagementReportController bean = inwardManagementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardManagementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardManagementReportController/fromDate")
    public ResponseEntity<Date> apiInwardmanagementreportcontrollerFromdate() {
        InwardManagementReportController bean = inwardManagementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.InwardManagementReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/inwardManagementReportController/reportType")
    public ResponseEntity<String> apiInwardmanagementreportcontrollerReporttype() {
        InwardManagementReportController bean = inwardManagementReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportType());
    }
}
