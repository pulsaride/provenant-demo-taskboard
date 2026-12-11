package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.channel.ChannelBookingUserPerformanceController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.dto.ChannelBookingUserPerformanceDTO;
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
public class RhChannelBookingUserPerformanceControllerEndpoints {

    private final ObjectProvider<ChannelBookingUserPerformanceController> channelBookingUserPerformanceControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;

    public RhChannelBookingUserPerformanceControllerEndpoints(ObjectProvider<ChannelBookingUserPerformanceController> channelBookingUserPerformanceControllerProvider, ObjectProvider<SessionController> sessionControllerProvider) {
        this.channelBookingUserPerformanceControllerProvider = channelBookingUserPerformanceControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBookingUserPerformanceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelBookingUserPerformanceController/clear")
    public ResponseEntity<Void> apiChannelbookinguserperformancecontrollerClear(@RequestBody ChannelBookingUserPerformanceControllerClearRequest body) {
        ChannelBookingUserPerformanceController bean = channelBookingUserPerformanceControllerProvider.getObject();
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
        bean.clear();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelBookingUserPerformanceControllerClearRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBookingUserPerformanceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelBookingUserPerformanceController/fromDate")
    public ResponseEntity<Date> apiChannelbookinguserperformancecontrollerFromdate() {
        ChannelBookingUserPerformanceController bean = channelBookingUserPerformanceControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBookingUserPerformanceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelBookingUserPerformanceController/userPerformanceList")
    public ResponseEntity<List<ChannelBookingUserPerformanceControllerUserPerformanceListView>> apiChannelbookinguserperformancecontrollerUserperformancelist() {
        ChannelBookingUserPerformanceController bean = channelBookingUserPerformanceControllerProvider.getObject();
        List<ChannelBookingUserPerformanceDTO> legacyItems = bean.getUserPerformanceList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toChannelBookingUserPerformanceControllerUserPerformanceListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ChannelBookingUserPerformanceControllerUserPerformanceListView(String displayName, Long paidBookings, Long totalBookings) {}

    private static ChannelBookingUserPerformanceControllerUserPerformanceListView toChannelBookingUserPerformanceControllerUserPerformanceListView(ChannelBookingUserPerformanceDTO source) {
        return source == null ? null : new ChannelBookingUserPerformanceControllerUserPerformanceListView(source.getDisplayName(), source.getPaidBookings(), source.getTotalBookings());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBookingUserPerformanceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelBookingUserPerformanceController/processReport")
    public ResponseEntity<Void> apiChannelbookinguserperformancecontrollerProcessreport(@RequestBody ChannelBookingUserPerformanceControllerProcessReportRequest body) {
        ChannelBookingUserPerformanceController bean = channelBookingUserPerformanceControllerProvider.getObject();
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
    public record ChannelBookingUserPerformanceControllerProcessReportRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelBookingUserPerformanceController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelBookingUserPerformanceController/toDate")
    public ResponseEntity<Date> apiChannelbookinguserperformancecontrollerTodate() {
        ChannelBookingUserPerformanceController bean = channelBookingUserPerformanceControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
