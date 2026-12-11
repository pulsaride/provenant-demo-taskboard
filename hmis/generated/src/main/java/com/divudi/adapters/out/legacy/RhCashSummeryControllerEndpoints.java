package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.report.CashSummeryController;
import com.divudi.domain.core.data.table.String1Value1;
import com.fasterxml.jackson.annotation.JsonInclude;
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
public class RhCashSummeryControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<CashSummeryController> cashSummeryControllerProvider;

    public RhCashSummeryControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<CashSummeryController> cashSummeryControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.cashSummeryControllerProvider = cashSummeryControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryController/departmentTotal")
    public ResponseEntity<Double> apiCashsummerycontrollerDepartmenttotal() {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getDepartmentTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryController/summerizeTable")
    public ResponseEntity<List<CashSummeryControllerSummerizeTableView>> apiCashsummerycontrollerSummerizetable() {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
        List<String1Value1> legacyItems = bean.getSummerizeTable();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCashSummeryControllerSummerizeTableView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CashSummeryControllerSummerizeTableView(String string, double value) {}

    private static CashSummeryControllerSummerizeTableView toCashSummeryControllerSummerizeTableView(String1Value1 source) {
        return source == null ? null : new CashSummeryControllerSummerizeTableView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryController/bankingData")
    public ResponseEntity<List<CashSummeryControllerBankingDataView>> apiCashsummerycontrollerBankingdata() {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
        List<String1Value1> legacyItems = bean.getBankingData();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCashSummeryControllerBankingDataView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CashSummeryControllerBankingDataView(String string) {}

    private static CashSummeryControllerBankingDataView toCashSummeryControllerBankingDataView(String1Value1 source) {
        return source == null ? null : new CashSummeryControllerBankingDataView(source.getString());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryController/collections2Hos")
    public ResponseEntity<List<CashSummeryControllerCollections2HosView>> apiCashsummerycontrollerCollections2hos() {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
        List<String1Value1> legacyItems = bean.getCollections2Hos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCashSummeryControllerCollections2HosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CashSummeryControllerCollections2HosView(String string, double value) {}

    private static CashSummeryControllerCollections2HosView toCashSummeryControllerCollections2HosView(String1Value1 source) {
        return source == null ? null : new CashSummeryControllerCollections2HosView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryController/summerizeTableAfter")
    public ResponseEntity<List<CashSummeryControllerSummerizeTableAfterView>> apiCashsummerycontrollerSummerizetableafter() {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
        List<String1Value1> legacyItems = bean.getSummerizeTableAfter();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCashSummeryControllerSummerizeTableAfterView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CashSummeryControllerSummerizeTableAfterView(String string, double value) {}

    private static CashSummeryControllerSummerizeTableAfterView toCashSummeryControllerSummerizeTableAfterView(String1Value1 source) {
        return source == null ? null : new CashSummeryControllerSummerizeTableAfterView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryController/fromDate")
    public ResponseEntity<Date> apiCashsummerycontrollerFromdate() {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryController/finalSummery")
    public ResponseEntity<List<CashSummeryControllerFinalSummeryView>> apiCashsummerycontrollerFinalsummery() {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
        List<String1Value1> legacyItems = bean.getFinalSummery();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCashSummeryControllerFinalSummeryView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CashSummeryControllerFinalSummeryView(String string, @JsonInclude(JsonInclude.Include.NON_NULL) Double value) {}

    private static CashSummeryControllerFinalSummeryView toCashSummeryControllerFinalSummeryView(String1Value1 source) {
        return source == null ? null : new CashSummeryControllerFinalSummeryView(source.getString(), null);
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryController/opdHospitalTotal")
    public ResponseEntity<Double> apiCashsummerycontrollerOpdhospitaltotal() {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getOpdHospitalTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryController/collections")
    public ResponseEntity<List<CashSummeryControllerCollectionsView>> apiCashsummerycontrollerCollections() {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
        List<String1Value1> legacyItems = bean.getCollections();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCashSummeryControllerCollectionsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CashSummeryControllerCollectionsView(String string, double value) {}

    private static CashSummeryControllerCollectionsView toCashSummeryControllerCollectionsView(String1Value1 source) {
        return source == null ? null : new CashSummeryControllerCollectionsView(source.getString(), source.getValue());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryController/toDate")
    public ResponseEntity<Date> apiCashsummerycontrollerTodate() {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryController/categoryTotal")
    public ResponseEntity<Double> apiCashsummerycontrollerCategorytotal() {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCategoryTotal());
    }

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @PostMapping("/api/cashSummeryController/makeNull")
    public ResponseEntity<Void> apiCashsummerycontrollerMakenull(@RequestBody CashSummeryControllerMakeNullRequest body) {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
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
    public record CashSummeryControllerMakeNullRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.report.CashSummeryController (one Spring-managed instance per call; legacy scope @RequestScoped)
    @GetMapping("/api/cashSummeryController/collections2")
    public ResponseEntity<List<CashSummeryControllerCollections2View>> apiCashsummerycontrollerCollections2() {
        CashSummeryController bean = cashSummeryControllerProvider.getObject();
        List<String1Value1> legacyItems = bean.getCollections2();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toCashSummeryControllerCollections2View(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CashSummeryControllerCollections2View(String string, double value) {}

    private static CashSummeryControllerCollections2View toCashSummeryControllerCollections2View(String1Value1 source) {
        return source == null ? null : new CashSummeryControllerCollections2View(source.getString(), source.getValue());
    }
}
