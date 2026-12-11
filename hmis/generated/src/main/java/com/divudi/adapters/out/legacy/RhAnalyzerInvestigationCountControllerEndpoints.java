package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.report.AnalyzerInvestigationCountController;
import com.divudi.core.data.dataStructure.AnalyzerInvestigationCountRow;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhAnalyzerInvestigationCountControllerEndpoints {

    private final ObjectProvider<AnalyzerInvestigationCountController> analyzerInvestigationCountControllerProvider;

    public RhAnalyzerInvestigationCountControllerEndpoints(ObjectProvider<AnalyzerInvestigationCountController> analyzerInvestigationCountControllerProvider) {
        this.analyzerInvestigationCountControllerProvider = analyzerInvestigationCountControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.AnalyzerInvestigationCountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/analyzerInvestigationCountController/toDate")
    public ResponseEntity<Date> apiAnalyzerinvestigationcountcontrollerTodate() {
        AnalyzerInvestigationCountController bean = analyzerInvestigationCountControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.AnalyzerInvestigationCountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/analyzerInvestigationCountController/totalCount")
    public ResponseEntity<Long> apiAnalyzerinvestigationcountcontrollerTotalcount() {
        AnalyzerInvestigationCountController bean = analyzerInvestigationCountControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCount());
    }

    // delegates to the retained backing bean com.divudi.bean.report.AnalyzerInvestigationCountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/analyzerInvestigationCountController/fromDate")
    public ResponseEntity<Date> apiAnalyzerinvestigationcountcontrollerFromdate() {
        AnalyzerInvestigationCountController bean = analyzerInvestigationCountControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.AnalyzerInvestigationCountController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/analyzerInvestigationCountController/items")
    public ResponseEntity<List<AnalyzerInvestigationCountControllerItemsView>> apiAnalyzerinvestigationcountcontrollerItems() {
        AnalyzerInvestigationCountController bean = analyzerInvestigationCountControllerProvider.getObject();
        List<AnalyzerInvestigationCountRow> legacyItems = bean.getItems();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toAnalyzerInvestigationCountControllerItemsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record AnalyzerInvestigationCountControllerItemsView(String analyzerName, String code, Long count, String departmentName, Long investigationId, String testName) {}

    private static AnalyzerInvestigationCountControllerItemsView toAnalyzerInvestigationCountControllerItemsView(AnalyzerInvestigationCountRow source) {
        return source == null ? null : new AnalyzerInvestigationCountControllerItemsView(source.getAnalyzerName(), source.getCode(), source.getCount(), source.getDepartmentName(), source.getInvestigationId(), source.getTestName());
    }
}
