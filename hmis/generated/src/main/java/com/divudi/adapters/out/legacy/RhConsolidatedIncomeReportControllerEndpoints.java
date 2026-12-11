package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.report.ConsolidatedIncomeReportController;
import com.divudi.adapters.out.legacy.bean.report.ConsolidatedIncomeReportController.IncomeRow;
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
public class RhConsolidatedIncomeReportControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<ConsolidatedIncomeReportController> consolidatedIncomeReportControllerProvider;

    public RhConsolidatedIncomeReportControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<ConsolidatedIncomeReportController> consolidatedIncomeReportControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.consolidatedIncomeReportControllerProvider = consolidatedIncomeReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/wardProfessionalTotal")
    public ResponseEntity<Double> apiConsolidatedincomereportcontrollerWardprofessionaltotal() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWardProfessionalTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/serviceTotal")
    public ResponseEntity<Double> apiConsolidatedincomereportcontrollerServicetotal() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getServiceTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/wardDiscountTotal")
    public ResponseEntity<Double> apiConsolidatedincomereportcontrollerWarddiscounttotal() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWardDiscountTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/fromDate")
    public ResponseEntity<Date> apiConsolidatedincomereportcontrollerFromdate() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/collectingCentreRows")
    public ResponseEntity<List<ConsolidatedIncomeReportControllerCollectingCentreRowsView>> apiConsolidatedincomereportcontrollerCollectingcentrerows() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        List<IncomeRow> legacyItems = bean.getCollectingCentreRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toConsolidatedIncomeReportControllerCollectingCentreRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ConsolidatedIncomeReportControllerCollectingCentreRowsView(String name, double netTotal) {}

    private static ConsolidatedIncomeReportControllerCollectingCentreRowsView toConsolidatedIncomeReportControllerCollectingCentreRowsView(IncomeRow source) {
        return source == null ? null : new ConsolidatedIncomeReportControllerCollectingCentreRowsView(source.getName(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/consolidatedIncomeReportController/processReport")
    public ResponseEntity<Void> apiConsolidatedincomereportcontrollerProcessreport(@RequestBody ConsolidatedIncomeReportControllerProcessReportRequest body) {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.processReport();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ConsolidatedIncomeReportControllerProcessReportRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/wardOtherTotal")
    public ResponseEntity<Double> apiConsolidatedincomereportcontrollerWardothertotal() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWardOtherTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/collectingCentreTotal")
    public ResponseEntity<Double> apiConsolidatedincomereportcontrollerCollectingcentretotal() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCollectingCentreTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/wardMedicineTotal")
    public ResponseEntity<Double> apiConsolidatedincomereportcontrollerWardmedicinetotal() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWardMedicineTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/grandTotal")
    public ResponseEntity<Double> apiConsolidatedincomereportcontrollerGrandtotal() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrandTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/wardRows")
    public ResponseEntity<List<ConsolidatedIncomeReportControllerWardRowsView>> apiConsolidatedincomereportcontrollerWardrows() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        List<IncomeRow> legacyItems = bean.getWardRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toConsolidatedIncomeReportControllerWardRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ConsolidatedIncomeReportControllerWardRowsView(long count, double discount, double medicine, String name, double netTotal, double other, double professionalFee) {}

    private static ConsolidatedIncomeReportControllerWardRowsView toConsolidatedIncomeReportControllerWardRowsView(IncomeRow source) {
        return source == null ? null : new ConsolidatedIncomeReportControllerWardRowsView(source.getCount(), source.getDiscount(), source.getMedicine(), source.getName(), source.getNetTotal(), source.getOther(), source.getProfessionalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/toDate")
    public ResponseEntity<Date> apiConsolidatedincomereportcontrollerTodate() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/consolidatedIncomeReportController/navigateToConsolidatedIncomeReport")
    public ResponseEntity<Void> apiConsolidatedincomereportcontrollerNavigatetoconsolidatedincomereport() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        bean.navigateToConsolidatedIncomeReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/serviceRows")
    public ResponseEntity<List<ConsolidatedIncomeReportControllerServiceRowsView>> apiConsolidatedincomereportcontrollerServicerows() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        List<IncomeRow> legacyItems = bean.getServiceRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toConsolidatedIncomeReportControllerServiceRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ConsolidatedIncomeReportControllerServiceRowsView(String name, double netTotal) {}

    private static ConsolidatedIncomeReportControllerServiceRowsView toConsolidatedIncomeReportControllerServiceRowsView(IncomeRow source) {
        return source == null ? null : new ConsolidatedIncomeReportControllerServiceRowsView(source.getName(), source.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.ConsolidatedIncomeReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/consolidatedIncomeReportController/wardNetTotal")
    public ResponseEntity<Double> apiConsolidatedincomereportcontrollerWardnettotal() {
        ConsolidatedIncomeReportController bean = consolidatedIncomeReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getWardNetTotal());
    }
}
