package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.inward.SurgeryCountReportController;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhSurgeryCountReportControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<SurgeryCountReportController> surgeryCountReportControllerProvider;

    public RhSurgeryCountReportControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<SurgeryCountReportController> surgeryCountReportControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.surgeryCountReportControllerProvider = surgeryCountReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCountReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/surgeryCountReportController/surgeryCountBarChartModel")
    public ResponseEntity<String> apiSurgerycountreportcontrollerSurgerycountbarchartmodel() {
        SurgeryCountReportController bean = surgeryCountReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSurgeryCountBarChartModel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCountReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCountReportController/barChartImageBase64")
    public ResponseEntity<String> apiSurgerycountreportcontrollerBarchartimagebase64() {
        SurgeryCountReportController bean = surgeryCountReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBarChartImageBase64());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCountReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCountReportController/surgeryCategoryNames")
    public ResponseEntity<List<String>> apiSurgerycountreportcontrollerSurgerycategorynames() {
        SurgeryCountReportController bean = surgeryCountReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSurgeryCategoryNames());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCountReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/surgeryCountReportController/downloadPdfWithChart")
    public ResponseEntity<Void> apiSurgerycountreportcontrollerDownloadpdfwithchart(@RequestBody SurgeryCountReportControllerDownloadPdfWithChartRequest body) {
        SurgeryCountReportController bean = surgeryCountReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromYearStartDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromYearStartDate = LegacyCalendarDates.parsePattern(body.fromYearStartDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromYearStartDate, null, null);
        java.util.Date dateValueToYearEndDate = null;
        var datePattern4PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern4 = datePattern4PH0 == null ? null : datePattern4PH0.getLongDateTimeFormat();
        dateValueToYearEndDate = LegacyCalendarDates.parsePattern(body.toYearEndDate(), datePattern4);
        LegacyCalendarDates.checkRange(dateValueToYearEndDate, null, null);
        bean.setBarChartImageBase64(body.barChartImageBase64());
        bean.setFromYearStartDate(dateValueFromYearStartDate);
        bean.setLineChartImageBase64(body.lineChartImageBase64());
        bean.setSurgeryCountChartType(body.surgeryCountChartType());
        bean.setToYearEndDate(dateValueToYearEndDate);
        bean.downloadPdfWithChart();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SurgeryCountReportControllerDownloadPdfWithChartRequest(String barChartImageBase64, String fromYearStartDate, String lineChartImageBase64, String surgeryCountChartType, String toYearEndDate) {}

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCountReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCountReportController/toYearEndDate")
    public ResponseEntity<Date> apiSurgerycountreportcontrollerToyearenddate() {
        SurgeryCountReportController bean = surgeryCountReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToYearEndDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCountReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCountReportController/surgeryCountChartType")
    public ResponseEntity<String> apiSurgerycountreportcontrollerSurgerycountcharttype() {
        SurgeryCountReportController bean = surgeryCountReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSurgeryCountChartType());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCountReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCountReportController/fromYearStartDate")
    public ResponseEntity<Date> apiSurgerycountreportcontrollerFromyearstartdate() {
        SurgeryCountReportController bean = surgeryCountReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromYearStartDate());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCountReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/surgeryCountReportController/downloadExcelWithChart")
    public ResponseEntity<Void> apiSurgerycountreportcontrollerDownloadexcelwithchart(@RequestBody SurgeryCountReportControllerDownloadExcelWithChartRequest body) {
        SurgeryCountReportController bean = surgeryCountReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromYearStartDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromYearStartDate = LegacyCalendarDates.parsePattern(body.fromYearStartDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromYearStartDate, null, null);
        java.util.Date dateValueToYearEndDate = null;
        var datePattern4PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern4 = datePattern4PH0 == null ? null : datePattern4PH0.getLongDateTimeFormat();
        dateValueToYearEndDate = LegacyCalendarDates.parsePattern(body.toYearEndDate(), datePattern4);
        LegacyCalendarDates.checkRange(dateValueToYearEndDate, null, null);
        bean.setBarChartImageBase64(body.barChartImageBase64());
        bean.setFromYearStartDate(dateValueFromYearStartDate);
        bean.setLineChartImageBase64(body.lineChartImageBase64());
        bean.setSurgeryCountChartType(body.surgeryCountChartType());
        bean.setToYearEndDate(dateValueToYearEndDate);
        bean.downloadExcelWithChart();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SurgeryCountReportControllerDownloadExcelWithChartRequest(String barChartImageBase64, String fromYearStartDate, String lineChartImageBase64, String surgeryCountChartType, String toYearEndDate) {}

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCountReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCountReportController/totalAllSurgeryCount")
    public ResponseEntity<Integer> apiSurgerycountreportcontrollerTotalallsurgerycount() {
        SurgeryCountReportController bean = surgeryCountReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalAllSurgeryCount());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCountReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/surgeryCountReportController/surgeryCountLineChartModel")
    public ResponseEntity<String> apiSurgerycountreportcontrollerSurgerycountlinechartmodel() {
        SurgeryCountReportController bean = surgeryCountReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSurgeryCountLineChartModel());
    }

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCountReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/surgeryCountReportController/processSurgeryCountTypeReport")
    public ResponseEntity<Void> apiSurgerycountreportcontrollerProcesssurgerycounttypereport(@RequestBody SurgeryCountReportControllerProcessSurgeryCountTypeReportRequest body) {
        SurgeryCountReportController bean = surgeryCountReportControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromYearStartDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromYearStartDate = LegacyCalendarDates.parsePattern(body.fromYearStartDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromYearStartDate, null, null);
        java.util.Date dateValueToYearEndDate = null;
        var datePattern4PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern4 = datePattern4PH0 == null ? null : datePattern4PH0.getLongDateTimeFormat();
        dateValueToYearEndDate = LegacyCalendarDates.parsePattern(body.toYearEndDate(), datePattern4);
        LegacyCalendarDates.checkRange(dateValueToYearEndDate, null, null);
        bean.setBarChartImageBase64(body.barChartImageBase64());
        bean.setFromYearStartDate(dateValueFromYearStartDate);
        bean.setLineChartImageBase64(body.lineChartImageBase64());
        bean.setSurgeryCountChartType(body.surgeryCountChartType());
        bean.setToYearEndDate(dateValueToYearEndDate);
        bean.processSurgeryCountTypeReport();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record SurgeryCountReportControllerProcessSurgeryCountTypeReportRequest(String barChartImageBase64, String fromYearStartDate, String lineChartImageBase64, String surgeryCountChartType, String toYearEndDate) {}

    // delegates to the retained backing bean com.divudi.bean.inward.SurgeryCountReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/surgeryCountReportController/lineChartImageBase64")
    public ResponseEntity<String> apiSurgerycountreportcontrollerLinechartimagebase64() {
        SurgeryCountReportController bean = surgeryCountReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLineChartImageBase64());
    }
}
