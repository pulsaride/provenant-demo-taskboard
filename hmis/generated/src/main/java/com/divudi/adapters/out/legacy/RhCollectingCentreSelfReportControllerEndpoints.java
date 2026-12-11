package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.collectingCentre.CollectingCentreSelfReportController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCollectingCentreSelfReportControllerEndpoints {

    private final ObjectProvider<CollectingCentreSelfReportController> collectingCentreSelfReportControllerProvider;

    public RhCollectingCentreSelfReportControllerEndpoints(ObjectProvider<CollectingCentreSelfReportController> collectingCentreSelfReportControllerProvider) {
        this.collectingCentreSelfReportControllerProvider = collectingCentreSelfReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfReportController/navigateToReports")
    public ResponseEntity<Void> apiCollectingcentreselfreportcontrollerNavigatetoreports() {
        CollectingCentreSelfReportController bean = collectingCentreSelfReportControllerProvider.getObject();
        bean.navigateToReports();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreSelfReportController/fromDate")
    public ResponseEntity<Date> apiCollectingcentreselfreportcontrollerFromdate() {
        CollectingCentreSelfReportController bean = collectingCentreSelfReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfReportController/navigateToReceiptReport")
    public ResponseEntity<Void> apiCollectingcentreselfreportcontrollerNavigatetoreceiptreport() {
        CollectingCentreSelfReportController bean = collectingCentreSelfReportControllerProvider.getObject();
        bean.navigateToReceiptReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreSelfReportController/toDate")
    public ResponseEntity<Date> apiCollectingcentreselfreportcontrollerTodate() {
        CollectingCentreSelfReportController bean = collectingCentreSelfReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
