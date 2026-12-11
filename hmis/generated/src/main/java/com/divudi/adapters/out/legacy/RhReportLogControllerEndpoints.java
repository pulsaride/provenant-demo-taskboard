package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.ReportLogController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhReportLogControllerEndpoints {

    private final ObjectProvider<ReportLogController> reportLogControllerProvider;

    public RhReportLogControllerEndpoints(ObjectProvider<ReportLogController> reportLogControllerProvider) {
        this.reportLogControllerProvider = reportLogControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportLogController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportLogController/fromDate")
    public ResponseEntity<Date> apiReportlogcontrollerFromdate() {
        ReportLogController bean = reportLogControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.ReportLogController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/reportLogController/toDate")
    public ResponseEntity<Date> apiReportlogcontrollerTodate() {
        ReportLogController bean = reportLogControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
