package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.AnalysisController;
import com.divudi.core.data.BillTypeAtomic;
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
public class RhAnalysisControllerEndpoints {

    private final ObjectProvider<AnalysisController> analysisControllerProvider;

    public RhAnalysisControllerEndpoints(ObjectProvider<AnalysisController> analysisControllerProvider) {
        this.analysisControllerProvider = analysisControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.AnalysisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/analysisController/getUniqueBillTypes")
    public ResponseEntity<List<BillTypeAtomic>> apiAnalysiscontrollerGetuniquebilltypes() {
        AnalysisController bean = analysisControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUniqueBillTypes());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AnalysisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/analysisController/toDate")
    public ResponseEntity<Date> apiAnalysiscontrollerTodate() {
        AnalysisController bean = analysisControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AnalysisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/analysisController/fromDate")
    public ResponseEntity<Date> apiAnalysiscontrollerFromdate() {
        AnalysisController bean = analysisControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.AnalysisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/analysisController/navigateToDailyBillTypeCounts")
    public ResponseEntity<Void> apiAnalysiscontrollerNavigatetodailybilltypecounts() {
        AnalysisController bean = analysisControllerProvider.getObject();
        bean.navigateToDailyBillTypeCounts();
        return ResponseEntity.noContent().build();
    }
}
