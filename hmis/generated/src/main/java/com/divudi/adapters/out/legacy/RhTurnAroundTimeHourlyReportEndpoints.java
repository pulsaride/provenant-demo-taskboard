package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.lab.TurnAroundTimeHourlyReport;
import com.divudi.adapters.out.legacy.bean.lab.TurnAroundTimeHourlyReport.TatRow;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhTurnAroundTimeHourlyReportEndpoints {

    private final ObjectProvider<TurnAroundTimeHourlyReport> turnAroundTimeHourlyReportProvider;

    public RhTurnAroundTimeHourlyReportEndpoints(ObjectProvider<TurnAroundTimeHourlyReport> turnAroundTimeHourlyReportProvider) {
        this.turnAroundTimeHourlyReportProvider = turnAroundTimeHourlyReportProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TurnAroundTimeHourlyReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/tatHourlyReport/resultStatus")
    public ResponseEntity<String> apiTathourlyreportResultstatus() {
        TurnAroundTimeHourlyReport bean = turnAroundTimeHourlyReportProvider.getObject();
        return ResponseEntity.ok(bean.getResultStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TurnAroundTimeHourlyReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/tatHourlyReport/visitType")
    public ResponseEntity<String> apiTathourlyreportVisittype() {
        TurnAroundTimeHourlyReport bean = turnAroundTimeHourlyReportProvider.getObject();
        return ResponseEntity.ok(bean.getVisitType());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TurnAroundTimeHourlyReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/tatHourlyReport/currentDate")
    public ResponseEntity<Date> apiTathourlyreportCurrentdate() {
        TurnAroundTimeHourlyReport bean = turnAroundTimeHourlyReportProvider.getObject();
        return ResponseEntity.ok(bean.getCurrentDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TurnAroundTimeHourlyReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/tatHourlyReport/reportData")
    public ResponseEntity<List<TatHourlyReportReportDataView>> apiTathourlyreportReportdata() {
        TurnAroundTimeHourlyReport bean = turnAroundTimeHourlyReportProvider.getObject();
        List<TatRow> legacyItems = bean.getReportData();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toTatHourlyReportReportDataView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record TatHourlyReportReportDataView(int bucket0_1, int bucket10Plus, int bucket1_2, int bucket2_3, int bucket3_4, int bucket4_5, int bucket5_6, int bucket6_7, int bucket7_8, int bucket8_9, int bucket9_10, String departmentName, String investigationName, int pendingCount, int processedCount) {}

    private static TatHourlyReportReportDataView toTatHourlyReportReportDataView(TatRow source) {
        return source == null ? null : new TatHourlyReportReportDataView(source.getBucket0_1(), source.getBucket10Plus(), source.getBucket1_2(), source.getBucket2_3(), source.getBucket3_4(), source.getBucket4_5(), source.getBucket5_6(), source.getBucket6_7(), source.getBucket7_8(), source.getBucket8_9(), source.getBucket9_10(), source.getDepartmentName(), source.getInvestigationName(), source.getPendingCount(), source.getProcessedCount());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TurnAroundTimeHourlyReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/tatHourlyReport/toDate")
    public ResponseEntity<Date> apiTathourlyreportTodate() {
        TurnAroundTimeHourlyReport bean = turnAroundTimeHourlyReportProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.lab.TurnAroundTimeHourlyReport (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/tatHourlyReport/fromDate")
    public ResponseEntity<Date> apiTathourlyreportFromdate() {
        TurnAroundTimeHourlyReport bean = turnAroundTimeHourlyReportProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
