package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.report.CashierReportController;
import com.divudi.core.entity.WebUser;
import java.text.ParseException;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCashierReportControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<CashierReportController> cashierReportControllerProvider;

    public RhCashierReportControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<CashierReportController> cashierReportControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.cashierReportControllerProvider = cashierReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToReportOpdBillsForVat")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetoreportopdbillsforvat() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToReportOpdBillsForVat();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToOpdSearchUserBills")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetoopdsearchuserbills() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToOpdSearchUserBills();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/calCashierDataUsingReciptNo")
    public ResponseEntity<Void> apiCashierreportcontrollerCalcashierdatausingreciptno() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.calCashierDataUsingReciptNo();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/excelLisner")
    public ResponseEntity<Void> apiCashierreportcontrollerExcellisner(@RequestBody CashierReportControllerExcelLisnerRequest body) {
        CashierReportController bean = cashierReportControllerProvider.getObject();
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
        bean.excelLisner();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CashierReportControllerExcelLisnerRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToReportCashierDetailedUserByBillType")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetoreportcashierdetaileduserbybilltype() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToReportCashierDetailedUserByBillType();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/cashierReportController/navigateToOpdAnalytics")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetoopdanalytics() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToOpdAnalytics();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/calCashierDataTotalOnlyWithoutPro")
    public ResponseEntity<Void> apiCashierreportcontrollerCalcashierdatatotalonlywithoutpro(@RequestBody CashierReportControllerCalCashierDataTotalOnlyWithoutProRequest body) {
        CashierReportController bean = cashierReportControllerProvider.getObject();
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
        bean.calCashierDataTotalOnlyWithoutPro();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CashierReportControllerCalCashierDataTotalOnlyWithoutProRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/cashierReportController/navigateToDayEndSummary")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetodayendsummary() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToDayEndSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashierReportController/finalChequeTot")
    public ResponseEntity<Double> apiCashierreportcontrollerFinalchequetot() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalChequeTot());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashierReportController/finalSlipTot")
    public ResponseEntity<Double> apiCashierreportcontrollerFinalsliptot() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalSlipTot());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashierReportController/finalCreditTot")
    public ResponseEntity<Double> apiCashierreportcontrollerFinalcredittot() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalCreditTot());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashierReportController/finalCashTot")
    public ResponseEntity<Double> apiCashierreportcontrollerFinalcashtot() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalCashTot());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToAllCashierSummary")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetoallcashiersummary() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToAllCashierSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/cashierReportController/navigateToShiftEndSummary")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetoshiftendsummary() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToShiftEndSummary();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashierReportController/fromDate")
    public ResponseEntity<Date> apiCashierreportcontrollerFromdate() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashierReportController/toDate")
    public ResponseEntity<Date> apiCashierreportcontrollerTodate() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToDepartmentAllCashierReport")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetodepartmentallcashierreport() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToDepartmentAllCashierReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashierReportController/finalCardTot")
    public ResponseEntity<Double> apiCashierreportcontrollerFinalcardtot() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFinalCardTot());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToAllCashierReportUsingReciptNo")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetoallcashierreportusingreciptno() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToAllCashierReportUsingReciptNo();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToOpdBillReport")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetoopdbillreport() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToOpdBillReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToCashierReport")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetocashierreport() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToCashierReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToBillTypeSummery")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetobilltypesummery() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToBillTypeSummery();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/recreteModal")
    public ResponseEntity<Void> apiCashierreportcontrollerRecretemodal() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.recreteModal();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/calCashierDataTotalOnly")
    public ResponseEntity<Void> apiCashierreportcontrollerCalcashierdatatotalonly(@RequestBody CashierReportControllerCalCashierDataTotalOnlyRequest body) {
        CashierReportController bean = cashierReportControllerProvider.getObject();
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
        bean.calCashierDataTotalOnly();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CashierReportControllerCalCashierDataTotalOnlyRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToReportIncomeWithoutCreditByInstitution")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetoreportincomewithoutcreditbyinstitution() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToReportIncomeWithoutCreditByInstitution();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/calCashierDataTotalOnlyChannel")
    public ResponseEntity<Void> apiCashierreportcontrollerCalcashierdatatotalonlychannel(@RequestBody CashierReportControllerCalCashierDataTotalOnlyChannelRequest body) {
        CashierReportController bean = cashierReportControllerProvider.getObject();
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
        bean.calCashierDataTotalOnlyChannel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CashierReportControllerCalCashierDataTotalOnlyChannelRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashierReportController/currentCashier")
    public ResponseEntity<CashierReportControllerCurrentCashierView> apiCashierreportcontrollerCurrentcashier() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        return ResponseEntity.ok(toCashierReportControllerCurrentCashierView(bean.getCurrentCashier()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CashierReportControllerCurrentCashierView(String name) {}

    private static CashierReportControllerCurrentCashierView toCashierReportControllerCurrentCashierView(WebUser source) {
        return source == null ? null : new CashierReportControllerCurrentCashierView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/calCashierDataCashier")
    public ResponseEntity<Void> apiCashierreportcontrollerCalcashierdatacashier(@RequestBody CashierReportControllerCalCashierDataCashierRequest body) {
        CashierReportController bean = cashierReportControllerProvider.getObject();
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
        bean.calCashierDataCashier();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CashierReportControllerCalCashierDataCashierRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToReportOpdBillPaymentSheame")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetoreportopdbillpaymentsheame() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToReportOpdBillPaymentSheame();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/calCashierDataChannel")
    public ResponseEntity<Void> apiCashierreportcontrollerCalcashierdatachannel(@RequestBody CashierReportControllerCalCashierDataChannelRequest body) {
        CashierReportController bean = cashierReportControllerProvider.getObject();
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
        bean.calCashierDataChannel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CashierReportControllerCalCashierDataChannelRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToReportCashierSummeryAllTotalOnlyWithoutPro")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetoreportcashiersummeryalltotalonlywithoutpro() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToReportCashierSummeryAllTotalOnlyWithoutPro();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/navigateToReportCashierItemCountByUser")
    public ResponseEntity<Void> apiCashierreportcontrollerNavigatetoreportcashieritemcountbyuser() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.navigateToReportCashierItemCountByUser();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/recreteModal2")
    public ResponseEntity<Void> apiCashierreportcontrollerRecretemodal2() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.recreteModal2();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/calCashierDataTotalOnlyCashier")
    public ResponseEntity<Void> apiCashierreportcontrollerCalcashierdatatotalonlycashier(@RequestBody CashierReportControllerCalCashierDataTotalOnlyCashierRequest body) {
        CashierReportController bean = cashierReportControllerProvider.getObject();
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
        bean.calCashierDataTotalOnlyCashier();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CashierReportControllerCalCashierDataTotalOnlyCashierRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/calculateCashierSummeryTotals")
    public ResponseEntity<Void> apiCashierreportcontrollerCalculatecashiersummerytotals() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.calculateCashierSummeryTotals();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/calCashierDataTotalOnlyUsingReciptNo")
    public ResponseEntity<Void> apiCashierreportcontrollerCalcashierdatatotalonlyusingreciptno() {
        CashierReportController bean = cashierReportControllerProvider.getObject();
        bean.calCashierDataTotalOnlyUsingReciptNo();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/downloadAsCashierSummeryExcel")
    public ResponseEntity<Void> apiCashierreportcontrollerDownloadascashiersummeryexcel(@RequestBody CashierReportControllerDownloadAsCashierSummeryExcelRequest body) throws ParseException {
        CashierReportController bean = cashierReportControllerProvider.getObject();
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
        bean.downloadAsCashierSummeryExcel();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record CashierReportControllerDownloadAsCashierSummeryExcelRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CashierReportController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashierReportController/calCashierData")
    public ResponseEntity<Void> apiCashierreportcontrollerCalcashierdata(@RequestBody CashierReportControllerCalCashierDataRequest body) {
        CashierReportController bean = cashierReportControllerProvider.getObject();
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
    public record CashierReportControllerCalCashierDataRequest(String fromDate, String toDate) {}
}
