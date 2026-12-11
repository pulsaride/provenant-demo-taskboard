package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.report.InvestigationMonthSummeryOwnController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhInvestigationMonthSummeryOwnControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<InvestigationMonthSummeryOwnController> investigationMonthSummeryOwnControllerProvider;

    public RhInvestigationMonthSummeryOwnControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<InvestigationMonthSummeryOwnController> investigationMonthSummeryOwnControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.investigationMonthSummeryOwnControllerProvider = investigationMonthSummeryOwnControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/investigationMonthSummeryOwnController/exportInvestigationReportToExcel")
    public ResponseEntity<Void> apiInvestigationmonthsummeryowncontrollerExportinvestigationreporttoexcel(@RequestBody InvestigationMonthSummeryOwnControllerExportInvestigationReportToExcelRequest body) {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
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
        bean.exportInvestigationReportToExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InvestigationMonthSummeryOwnControllerExportInvestigationReportToExcelRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/investigationMonthSummeryOwnController/toDate")
    public ResponseEntity<Date> apiInvestigationmonthsummeryowncontrollerTodate() {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/investigationMonthSummeryOwnController/totalOpdCount")
    public ResponseEntity<Double> apiInvestigationmonthsummeryowncontrollerTotalopdcount() {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalOpdCount());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/investigationMonthSummeryOwnController/totalCount")
    public ResponseEntity<Double> apiInvestigationmonthsummeryowncontrollerTotalcount() {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCount());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/investigationMonthSummeryOwnController/ixCountByInstitutionAndCollectingCentre")
    public ResponseEntity<Void> apiInvestigationmonthsummeryowncontrollerIxcountbyinstitutionandcollectingcentre() {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
        bean.ixCountByInstitutionAndCollectingCentre();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/investigationMonthSummeryOwnController/totalInwardCount")
    public ResponseEntity<Double> apiInvestigationmonthsummeryowncontrollerTotalinwardcount() {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalInwardCount());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/investigationMonthSummeryOwnController/totalInward")
    public ResponseEntity<Double> apiInvestigationmonthsummeryowncontrollerTotalinward() {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalInward());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/investigationMonthSummeryOwnController/fromDate")
    public ResponseEntity<Date> apiInvestigationmonthsummeryowncontrollerFromdate() {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/investigationMonthSummeryOwnController/processInvestigationMonthEndDetail")
    public ResponseEntity<Void> apiInvestigationmonthsummeryowncontrollerProcessinvestigationmonthenddetail(@RequestBody InvestigationMonthSummeryOwnControllerProcessInvestigationMonthEndDetailRequest body) {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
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
        bean.processInvestigationMonthEndDetail();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record InvestigationMonthSummeryOwnControllerProcessInvestigationMonthEndDetailRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/investigationMonthSummeryOwnController/countTotal2")
    public ResponseEntity<Long> apiInvestigationmonthsummeryowncontrollerCounttotal2() {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCountTotal2());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/investigationMonthSummeryOwnController/total")
    public ResponseEntity<Double> apiInvestigationmonthsummeryowncontrollerTotal() {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/investigationMonthSummeryOwnController/totalOpd")
    public ResponseEntity<Double> apiInvestigationmonthsummeryowncontrollerTotalopd() {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalOpd());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/investigationMonthSummeryOwnController/totalcc")
    public ResponseEntity<Double> apiInvestigationmonthsummeryowncontrollerTotalcc() {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalcc());
    }

    // delegates to the retained backing bean com.divudi.bean.report.InvestigationMonthSummeryOwnController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/investigationMonthSummeryOwnController/totalccCount")
    public ResponseEntity<Double> apiInvestigationmonthsummeryowncontrollerTotalcccount() {
        InvestigationMonthSummeryOwnController bean = investigationMonthSummeryOwnControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalccCount());
    }
}
