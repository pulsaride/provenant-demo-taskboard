package com.divudi.adapters.out.legacy;

import com.divudi.bean.channel.ChannelReportController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.channel.ChannelAbsentPatientsDTO;
import com.divudi.domain.core.data.table.String1Value1;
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
public class RhChannelReportControllerEndpoints {

    private final ObjectProvider<ChannelReportController> channelReportControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;

    public RhChannelReportControllerEndpoints(ObjectProvider<ChannelReportController> channelReportControllerProvider, ObjectProvider<SessionController> sessionControllerProvider) {
        this.channelReportControllerProvider = channelReportControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportController/calCashierData")
    public ResponseEntity<Void> apiChannelreportcontrollerCalcashierdata(@RequestBody ChannelReportControllerCalCashierDataRequest body) {
        ChannelReportController bean = channelReportControllerProvider.getObject();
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
        bean.calCashierData();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportControllerCalCashierDataRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportController/fillDoctorView")
    public ResponseEntity<Void> apiChannelreportcontrollerFilldoctorview() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        bean.fillDoctorView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:property_condition)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/channelReportController/channelSummary")
    public ResponseEntity<List<ChannelReportControllerChannelSummaryView>> apiChannelreportcontrollerChannelsummary() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        List<String1Value1> legacyItems = bean.getChannelSummary();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toChannelReportControllerChannelSummaryView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ChannelReportControllerChannelSummaryView(String string, double value) {}

    private static ChannelReportControllerChannelSummaryView toChannelReportControllerChannelSummaryView(String1Value1 source) {
        return source == null ? null : new ChannelReportControllerChannelSummaryView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportController/createUnpaidDoctorVoucher")
    public ResponseEntity<Void> apiChannelreportcontrollerCreateunpaiddoctorvoucher(@RequestBody ChannelReportControllerCreateUnpaidDoctorVoucherRequest body) {
        ChannelReportController bean = channelReportControllerProvider.getObject();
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
        bean.createUnpaidDoctorVoucher();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportControllerCreateUnpaidDoctorVoucherRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/doctorFeeTotal")
    public ResponseEntity<Double> apiChannelreportcontrollerDoctorfeetotal() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDoctorFeeTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportController/createChannelCashierSummeryTable")
    public ResponseEntity<Void> apiChannelreportcontrollerCreatechannelcashiersummerytable() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        bean.createChannelCashierSummeryTable();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/summaryAbsentPatients")
    public ResponseEntity<ChannelReportControllerSummaryAbsentPatientsView> apiChannelreportcontrollerSummaryabsentpatients() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(toChannelReportControllerSummaryAbsentPatientsView(bean.getSummaryAbsentPatients()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ChannelReportControllerSummaryAbsentPatientsView(double hospitalFee, double netTotal, double staffFee) {}

    private static ChannelReportControllerSummaryAbsentPatientsView toChannelReportControllerSummaryAbsentPatientsView(ChannelAbsentPatientsDTO source) {
        return source == null ? null : new ChannelReportControllerSummaryAbsentPatientsView(source.getHospitalFee(), source.getNetTotal(), source.getStaffFee());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/billedTotalFee")
    public ResponseEntity<Double> apiChannelreportcontrollerBilledtotalfee() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBilledTotalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/paymentMethods")
    public ResponseEntity<List<PaymentMethod>> apiChannelreportcontrollerPaymentmethods() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethods());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportController/navigateToServiceCategoryWiseIncomeForChanneling")
    public ResponseEntity<Void> apiChannelreportcontrollerNavigatetoservicecategorywiseincomeforchanneling() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        bean.navigateToServiceCategoryWiseIncomeForChanneling();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportController/createAgentHistoryTable")
    public ResponseEntity<Void> apiChannelreportcontrollerCreateagenthistorytable() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        bean.createAgentHistoryTable();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/grantTotalRefund")
    public ResponseEntity<Double> apiChannelreportcontrollerGranttotalrefund() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantTotalRefund());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/paid")
    public ResponseEntity<Boolean> apiChannelreportcontrollerPaid() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/grantTotalBilled")
    public ResponseEntity<Double> apiChannelreportcontrollerGranttotalbilled() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantTotalBilled());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/grantTotalCancel")
    public ResponseEntity<Double> apiChannelreportcontrollerGranttotalcancel() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantTotalCancel());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/grantNetTotal")
    public ResponseEntity<Double> apiChannelreportcontrollerGrantnettotal() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/finalAgentTot")
    public ResponseEntity<Double> apiChannelreportcontrollerFinalagenttot() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalAgentTot());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/finalChequeTot")
    public ResponseEntity<Double> apiChannelreportcontrollerFinalchequetot() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalChequeTot());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/finalCardTot")
    public ResponseEntity<Double> apiChannelreportcontrollerFinalcardtot() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalCardTot());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/toDate")
    public ResponseEntity<Date> apiChannelreportcontrollerTodate() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/finalSlipTot")
    public ResponseEntity<Double> apiChannelreportcontrollerFinalsliptot() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalSlipTot());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/total")
    public ResponseEntity<Double> apiChannelreportcontrollerTotal() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportController/navigateToIncomeForAgentBookings")
    public ResponseEntity<Void> apiChannelreportcontrollerNavigatetoincomeforagentbookings() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        bean.navigateToIncomeForAgentBookings();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportController/navigateToFutureIncomeForChanneling")
    public ResponseEntity<Void> apiChannelreportcontrollerNavigatetofutureincomeforchanneling() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        bean.navigateToFutureIncomeForChanneling();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/fromDate")
    public ResponseEntity<Date> apiChannelreportcontrollerFromdate() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/taxTotal")
    public ResponseEntity<Double> apiChannelreportcontrollerTaxtotal() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTaxTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/repayTotalFee")
    public ResponseEntity<Double> apiChannelreportcontrollerRepaytotalfee() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRepayTotalFee());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiChannelreportcontrollerPaymentmethod() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportController/navigateToIncomeForScanning")
    public ResponseEntity<Void> apiChannelreportcontrollerNavigatetoincomeforscanning() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        bean.navigateToIncomeForScanning();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportController/fillNurseView")
    public ResponseEntity<Void> apiChannelreportcontrollerFillnurseview() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        bean.fillNurseView();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/reportStatus")
    public ResponseEntity<String> apiChannelreportcontrollerReportstatus() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportStatus());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/netTotal")
    public ResponseEntity<Double> apiChannelreportcontrollerNettotal() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportController/markAsAbsent")
    public ResponseEntity<Void> apiChannelreportcontrollerMarkasabsent() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        bean.markAsAbsent();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportController/finalCashTot")
    public ResponseEntity<Double> apiChannelreportcontrollerFinalcashtot() {
        ChannelReportController bean = channelReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalCashTot());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportController/createChannelDoctorPaymentTable")
    public ResponseEntity<Void> apiChannelreportcontrollerCreatechanneldoctorpaymenttable(@RequestBody ChannelReportControllerCreateChannelDoctorPaymentTableRequest body) {
        ChannelReportController bean = channelReportControllerProvider.getObject();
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
        bean.createChannelDoctorPaymentTable();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportControllerCreateChannelDoctorPaymentTableRequest(String fromDate, String toDate) {}
}
