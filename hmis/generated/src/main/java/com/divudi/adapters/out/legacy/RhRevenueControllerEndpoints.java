package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.RevenueController;
import com.divudi.bean.common.SessionController;
import com.divudi.domain.core.data.dataStructure.StringsDoublesRow;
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
public class RhRevenueControllerEndpoints {

    private final ObjectProvider<RevenueController> revenueControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;

    public RhRevenueControllerEndpoints(ObjectProvider<RevenueController> revenueControllerProvider, ObjectProvider<SessionController> sessionControllerProvider) {
        this.revenueControllerProvider = revenueControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.RevenueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/revenueController/fillRevenueReport")
    public ResponseEntity<Void> apiRevenuecontrollerFillrevenuereport(@RequestBody RevenueControllerFillRevenueReportRequest body) {
        RevenueController bean = revenueControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillRevenueReport();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RevenueControllerFillRevenueReportRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.RevenueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/revenueController/fillRevenueSummery")
    public ResponseEntity<Void> apiRevenuecontrollerFillrevenuesummery(@RequestBody RevenueControllerFillRevenueSummeryRequest body) {
        RevenueController bean = revenueControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillRevenueSummery();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RevenueControllerFillRevenueSummeryRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.RevenueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/revenueController/rows")
    public ResponseEntity<List<RevenueControllerRowsView>> apiRevenuecontrollerRows() {
        RevenueController bean = revenueControllerProvider.getObject();
        List<StringsDoublesRow> legacyItems = bean.getRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toRevenueControllerRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RevenueControllerRowsView(boolean boldDbl1, boolean boldDbl2, boolean boldDbl3, boolean boldDbl4, boolean boldStr1, boolean boldStr2, boolean boldStr3, double dbl1, double dbl2, double dbl3, double dbl4, String str1, String str2, String str3) {}

    private static RevenueControllerRowsView toRevenueControllerRowsView(StringsDoublesRow source) {
        return source == null ? null : new RevenueControllerRowsView(source.isBoldDbl1(), source.isBoldDbl2(), source.isBoldDbl3(), source.isBoldDbl4(), source.isBoldStr1(), source.isBoldStr2(), source.isBoldStr3(), source.getDbl1(), source.getDbl2(), source.getDbl3(), source.getDbl4(), source.getStr1(), source.getStr2(), source.getStr3());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RevenueController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/revenueController/toDate")
    public ResponseEntity<Date> apiRevenuecontrollerTodate() {
        RevenueController bean = revenueControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
