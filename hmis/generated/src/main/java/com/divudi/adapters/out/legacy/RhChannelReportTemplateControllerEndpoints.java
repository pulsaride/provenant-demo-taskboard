package com.divudi.adapters.out.legacy;

import com.divudi.bean.channel.ChannelReportTemplateController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.FeeType;
import com.divudi.core.data.PaymentMethod;
import com.divudi.core.data.dto.channel.ChannelConsultantCountDTO;
import com.divudi.adapters.out.legacy.core.data.table.String1Value3;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhChannelReportTemplateControllerEndpoints {

    private final ObjectProvider<ChannelReportTemplateController> channelReportTemplateControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ApplicationGates gates;

    public RhChannelReportTemplateControllerEndpoints(ObjectProvider<ChannelReportTemplateController> channelReportTemplateControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ApplicationGates gates) {
        this.channelReportTemplateControllerProvider = channelReportTemplateControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/doctorFeeBilledTotal")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerDoctorfeebilledtotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDoctorFeeBilledTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/total")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerTotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/sessoinDate")
    public ResponseEntity<Boolean> apiChannelreporttemplatecontrollerSessoindate() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.isSessoinDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/createDailyDoctorAnalysis")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerCreatedailydoctoranalysis(@RequestBody ChannelReportTemplateControllerCreateDailyDoctorAnalysisRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.createDailyDoctorAnalysis();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerCreateDailyDoctorAnalysisRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/grantNetTotal")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerGrantnettotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGrantNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/totalRefund")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerTotalrefund() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRefund());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/createAllChannelBillReportBySessionDate")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerCreateallchannelbillreportbysessiondate(@RequestBody ChannelReportTemplateControllerCreateAllChannelBillReportBySessionDateRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.createAllChannelBillReportBySessionDate();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerCreateAllChannelBillReportBySessionDateRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/hospitalFeeRefundededTotal")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerHospitalfeerefundededtotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHospitalFeeRefundededTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/selectedBillTypeInOBReport")
    public ResponseEntity<String> apiChannelreporttemplatecontrollerSelectedbilltypeinobreport() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedBillTypeInOBReport());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/totalCancel")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerTotalcancel() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCancel());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/cancelTotal")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerCanceltotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCancelTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/generatedReportTypeInOBReport")
    public ResponseEntity<String> apiChannelreporttemplatecontrollerGeneratedreporttypeinobreport() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getGeneratedReportTypeInOBReport());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/totalBilledDoc")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerTotalbilleddoc() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBilledDoc());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/showPatient")
    public ResponseEntity<Boolean> apiChannelreporttemplatecontrollerShowpatient() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowPatient());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/totalBilled")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerTotalbilled() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalBilled());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/canceledBillTotl")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerCanceledbilltotl() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCanceledBillTotl());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/doctorFeeRefundededTotal")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerDoctorfeerefundededtotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDoctorFeeRefundededTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/withDates")
    public ResponseEntity<Boolean> apiChannelreporttemplatecontrollerWithdates() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.isWithDates());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/createTotalDoctorAll")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerCreatetotaldoctorall(@RequestBody ChannelReportTemplateControllerCreateTotalDoctorAllRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.createTotalDoctorAll();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerCreateTotalDoctorAllRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/createConsultantCountTableBySessionDate")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerCreateconsultantcounttablebysessiondate(@RequestBody ChannelReportTemplateControllerCreateConsultantCountTableBySessionDateRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.createConsultantCountTableBySessionDate();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerCreateConsultantCountTableBySessionDateRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/toDate")
    public ResponseEntity<Date> apiChannelreporttemplatecontrollerTodate() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/createDepartmentBills")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerCreatedepartmentbills(@RequestBody ChannelReportTemplateControllerCreateDepartmentBillsRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.createDepartmentBills();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerCreateDepartmentBillsRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:site_never_decoded)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/channelReportTemplateController/updateChannel")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerUpdatechannel(@RequestBody ChannelReportTemplateControllerUpdateChannelRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        if (gates.g54()) {
            var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (gates.g54()) {
            var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        boolean gateAgain0 = gates.g6();
        boolean gateAgain1 = gates.g1516();
        boolean gateAgain2 = gates.g1514();
        boolean gateAgain3 = gates.g1519();
        boolean gateAgain4 = gates.g61();
        boolean gateAgain5 = gates.g1527();
        if (gates.g54() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.setFromDate(dateValueFromDate); }
        if (gates.g54() && gateAgain0 && gateAgain1 && gateAgain2 && gateAgain3 && gateAgain4 && gateAgain5) { bean.setToDate(dateValueToDate); }
        bean.updateChannel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerUpdateChannelRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/navigateToCategorySessionCount")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerNavigatetocategorysessioncount() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        bean.navigateToCategorySessionCount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/reportTypesInOBReport")
    public ResponseEntity<List<String>> apiChannelreporttemplatecontrollerReporttypesinobreport() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getReportTypesInOBReport());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/hospitalFeeBilledTotal")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerHospitalfeebilledtotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHospitalFeeBilledTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/agncyOnCall")
    public ResponseEntity<Boolean> apiChannelreporttemplatecontrollerAgncyoncall() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAgncyOnCall());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/refundTotal")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerRefundtotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefundTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/navigateToOnlineBookings")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerNavigatetoonlinebookings() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        bean.navigateToOnlineBookings();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/billTypeInOBReport")
    public ResponseEntity<List<String>> apiChannelreporttemplatecontrollerBilltypeinobreport() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBillTypeInOBReport());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/summery")
    public ResponseEntity<Boolean> apiChannelreporttemplatecontrollerSummery() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.isSummery());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/fromDate")
    public ResponseEntity<Date> apiChannelreporttemplatecontrollerFromdate() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/feeType")
    public ResponseEntity<FeeType> apiChannelreporttemplatecontrollerFeetype() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFeeType());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/paymentMethod")
    public ResponseEntity<PaymentMethod> apiChannelreporttemplatecontrollerPaymentmethod() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPaymentMethod());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/valueList")
    public ResponseEntity<List<ChannelReportTemplateControllerValueListView>> apiChannelreporttemplatecontrollerValuelist() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        List<String1Value3> legacyItems = bean.getValueList();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toChannelReportTemplateControllerValueListView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ChannelReportTemplateControllerValueListView(String string, Double value1, Double value2, Double value3) {}

    private static ChannelReportTemplateControllerValueListView toChannelReportTemplateControllerValueListView(String1Value3 source) {
        return source == null ? null : new ChannelReportTemplateControllerValueListView(source.getString(), source.getValue1(), source.getValue2(), source.getValue3());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/createDailyDoctorAnalysisDisplay")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerCreatedailydoctoranalysisdisplay(@RequestBody ChannelReportTemplateControllerCreateDailyDoctorAnalysisDisplayRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.createDailyDoctorAnalysisDisplay();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerCreateDailyDoctorAnalysisDisplayRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/createConsultantCountTableByCreatedDate")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerCreateconsultantcounttablebycreateddate(@RequestBody ChannelReportTemplateControllerCreateConsultantCountTableByCreatedDateRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.createConsultantCountTableByCreatedDate();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerCreateConsultantCountTableByCreatedDateRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/channelBillListSessionDate")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerChannelbilllistsessiondate(@RequestBody ChannelReportTemplateControllerChannelBillListSessionDateRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.channelBillListSessionDate();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerChannelBillListSessionDateRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/channelReportTemplateController/channelBillClassList")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerChannelbillclasslist(@RequestBody ChannelReportTemplateControllerChannelBillClassListRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.channelBillClassList();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerChannelBillClassListRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/totalRefundDoc")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerTotalrefunddoc() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalRefundDoc());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/netTotal")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerNettotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/netTotalDoc")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerNettotaldoc() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotalDoc());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/hospitalFeeCancellededTotal")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerHospitalfeecancellededtotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getHospitalFeeCancellededTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/createAllChannelBillReportByCreatedDate")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerCreateallchannelbillreportbycreateddate(@RequestBody ChannelReportTemplateControllerCreateAllChannelBillReportByCreatedDateRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.createAllChannelBillReportByCreatedDate();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerCreateAllChannelBillReportByCreatedDateRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/doctorFeeCancellededTotal")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerDoctorfeecancellededtotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDoctorFeeCancellededTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/createBillSession_report_1")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerCreatebillsessionReport1(@RequestBody ChannelReportTemplateControllerCreateBillSession_report_1Request body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.createBillSession_report_1();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerCreateBillSession_report_1Request(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/clearAll")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerClearall() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        bean.clearAll();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/navigateToChannlingSessionCount")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerNavigatetochannlingsessioncount() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        bean.navigateToChannlingSessionCount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/makeNull")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerMakenull(@RequestBody ChannelReportTemplateControllerMakeNullRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.makeNull();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerMakeNullRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/refundBillTotal")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerRefundbilltotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRefundBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/channelConsultantCountDTOs")
    public ResponseEntity<List<ChannelReportTemplateControllerChannelConsultantCountDTOsView>> apiChannelreporttemplatecontrollerChannelconsultantcountdtos() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        List<ChannelConsultantCountDTO> legacyItems = bean.getChannelConsultantCountDTOs();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toChannelReportTemplateControllerChannelConsultantCountDTOsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record ChannelReportTemplateControllerChannelConsultantCountDTOsView(long agentBookingCount, String consultantNameWithTitle, String consultantSpeciality, double doctorFee, @JsonInclude(JsonInclude.Include.NON_NULL) Boolean holiday, long onCallBookingCount, long onlineBookingCount, long rescheduledBookingCount, Long sessionInstanceId, String sessionStartingTime, long systemBookingCount, long totalBookingCount) {}

    private static ChannelReportTemplateControllerChannelConsultantCountDTOsView toChannelReportTemplateControllerChannelConsultantCountDTOsView(ChannelConsultantCountDTO source) {
        return source == null ? null : new ChannelReportTemplateControllerChannelConsultantCountDTOsView(source.getAgentBookingCount(), source.getConsultantNameWithTitle(), source.getConsultantSpeciality(), source.getDoctorFee(), null, source.getOnCallBookingCount(), source.getOnlineBookingCount(), source.getRescheduledBookingCount(), source.getSessionInstanceId(), source.getSessionStartingTime() == null ? "" : String.valueOf(source.getSessionStartingTime()), source.getSystemBookingCount(), source.getTotalBookingCount());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/channelBillListCreatedDate")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerChannelbilllistcreateddate(@RequestBody ChannelReportTemplateControllerChannelBillListCreatedDateRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.channelBillListCreatedDate();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerChannelBillListCreatedDateRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/clearWithDefultValue")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerClearwithdefultvalue() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        bean.clearWithDefultValue();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/createChannelFees")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerCreatechannelfees(@RequestBody ChannelReportTemplateControllerCreateChannelFeesRequest body) {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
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
        bean.createChannelFees();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ChannelReportTemplateControllerCreateChannelFeesRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/totalNetTotalInOBReport")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerTotalnettotalinobreport() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalNetTotalInOBReport());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/billedBillTotal")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerBilledbilltotal() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getBilledBillTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/channelReportTemplateController/navigateToChannlingDoctorCount")
    public ResponseEntity<Void> apiChannelreporttemplatecontrollerNavigatetochannlingdoctorcount() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        bean.navigateToChannlingDoctorCount();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/paid")
    public ResponseEntity<Boolean> apiChannelreporttemplatecontrollerPaid() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.isPaid());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/totalCancelDoc")
    public ResponseEntity<Double> apiChannelreporttemplatecontrollerTotalcanceldoc() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTotalCancelDoc());
    }

    // delegates to the retained backing bean com.divudi.bean.channel.ChannelReportTemplateController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/channelReportTemplateController/selectedReportTypeInOBReport")
    public ResponseEntity<String> apiChannelreporttemplatecontrollerSelectedreporttypeinobreport() {
        ChannelReportTemplateController bean = channelReportTemplateControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelectedReportTypeInOBReport());
    }
}
