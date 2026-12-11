package com.divudi.adapters.out.legacy;

import com.divudi.bean.channel.ChannelReportTempController;
import com.divudi.bean.common.SessionController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhChannelReportTempControllerEndpoints {

    private final ObjectProvider<ChannelReportTempController> channelReportTempControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;

    public RhChannelReportTempControllerEndpoints(ObjectProvider<ChannelReportTempController> channelReportTempControllerProvider, ObjectProvider<SessionController> sessionControllerProvider) {
        this.channelReportTempControllerProvider = channelReportTempControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTempController/toDate")
    public ResponseEntity<Date> apiChannelreporttempcontrollerTodate() {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTempController/createStaffShedules")
    public ResponseEntity<Void> apiChannelreporttempcontrollerCreatestaffshedules() {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
        bean.createStaffShedules();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTempController/sessoinDate")
    public ResponseEntity<Boolean> apiChannelreporttempcontrollerSessoindate() {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
        return ResponseEntity.ok(bean.isSessoinDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTempController/createConsultantLeaves")
    public ResponseEntity<Void> apiChannelreporttempcontrollerCreateconsultantleaves(@RequestBody ChannelReportTempControllerCreateConsultantLeavesRequest body) {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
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
        bean.createConsultantLeaves();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTempControllerCreateConsultantLeavesRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTempController/withOutDocPayment")
    public ResponseEntity<Boolean> apiChannelreporttempcontrollerWithoutdocpayment() {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithOutDocPayment());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTempController/count")
    public ResponseEntity<Boolean> apiChannelreporttempcontrollerCount() {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCount());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTempController/billedAgencys")
    public ResponseEntity<Boolean> apiChannelreporttempcontrollerBilledagencys() {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
        return ResponseEntity.ok(bean.isBilledAgencys());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTempController/fromDate")
    public ResponseEntity<Date> apiChannelreporttempcontrollerFromdate() {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTempController/byDate")
    public ResponseEntity<Boolean> apiChannelreporttempcontrollerBydate() {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
        return ResponseEntity.ok(bean.isByDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTempController/paid")
    public ResponseEntity<Boolean> apiChannelreporttempcontrollerPaid() {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTempController/scan")
    public ResponseEntity<Boolean> apiChannelreporttempcontrollerScan() {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
        return ResponseEntity.ok(bean.isScan());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTempController/createStaffWiseChannelBillTypeCountTable")
    public ResponseEntity<Void> apiChannelreporttempcontrollerCreatestaffwisechannelbilltypecounttable(@RequestBody ChannelReportTempControllerCreateStaffWiseChannelBillTypeCountTableRequest body) {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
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
        bean.createStaffWiseChannelBillTypeCountTable();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTempControllerCreateStaffWiseChannelBillTypeCountTableRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTempController/agency")
    public ResponseEntity<Boolean> apiChannelreporttempcontrollerAgency() {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAgency());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTempController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTempController/createCollectingcenterBalanceTable")
    public ResponseEntity<Void> apiChannelreporttempcontrollerCreatecollectingcenterbalancetable() {
        ChannelReportTempController bean = channelReportTempControllerProvider.getObject();
        bean.createCollectingcenterBalanceTable();
        return ResponseEntity.noContent().build();
    }
}
