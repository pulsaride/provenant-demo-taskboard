package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.ItemController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.store.StoreReportsStock;
import com.divudi.adapters.out.legacy.core.data.hr.ReportKeyWord;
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
public class RhStoreReportsStockEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<ItemController> itemControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<StoreReportsStock> storeReportsStockProvider;

    public RhStoreReportsStockEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<ItemController> itemControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<StoreReportsStock> storeReportsStockProvider) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.itemControllerProvider = itemControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.storeReportsStockProvider = storeReportsStockProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillSixMonthsExpiary")
    public ResponseEntity<Void> apiStorereportsstockFillsixmonthsexpiary(@RequestBody StoreReportsStockFillSixMonthsExpiaryRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillSixMonthsExpiary();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillSixMonthsExpiaryRequest(String department, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/updateTagSerialNo")
    public ResponseEntity<Void> apiStorereportsstockUpdatetagserialno(@RequestBody StoreReportsStockUpdateTagSerialNoRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        bean.getSelectedInventoryStock().getItemBatch().setBatchNo(body.selectedInventoryStockItemBatchBatchNo());
        bean.updateTagSerialNo();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockUpdateTagSerialNoRequest(String selectedInventoryStockItemBatchBatchNo) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsStock/stockSaleValue")
    public ResponseEntity<Double> apiStorereportsstockStocksalevalue() {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getStockSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/storeReportsStock/fillDepartmentInventryStocks")
    public ResponseEntity<Void> apiStorereportsstockFilldepartmentinventrystocks(@RequestBody StoreReportsStockFillDepartmentInventryStocksRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        ItemController itemControllerBean = itemControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        boolean controlDisabled0 = true;
        if (controlDisabled0) { var h0 = bean.getReportKeyWord(); Object leaf = h0 == null ? null : h0.isBool1(); controlDisabled0 = !Boolean.TRUE.equals(leaf); }
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        var convertedItem = ItemEntityConverter.asObject(body.item(), itemControllerBean);
        java.util.Date dateValueFromDate = null;
        if (!controlDisabled0) {
            var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
            dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
            LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        }
        java.util.Date dateValueToDate = null;
        if (!controlDisabled0) {
            var datePattern5PH0 = sessionControllerBean.getApplicationPreference();
            String datePattern5 = datePattern5PH0 == null ? null : datePattern5PH0.getLongDateTimeFormat();
            dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern5);
            LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        }
        bean.setDepartment(convertedDepartment);
        if (!controlDisabled0) { bean.setFromDate(dateValueFromDate); }
        bean.setItem(convertedItem);
        bean.getReportKeyWord().setAddress(body.reportKeyWordAddress());
        bean.getReportKeyWord().setBool1(body.reportKeyWordBool1());
        if (!controlDisabled0) { bean.setToDate(dateValueToDate); }
        bean.fillDepartmentInventryStocks();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillDepartmentInventryStocksRequest(String department, String fromDate, String item, String reportKeyWordAddress, boolean reportKeyWordBool1, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/prepareForView")
    public ResponseEntity<Void> apiStorereportsstockPrepareforview(@RequestBody StoreReportsStockPrepareForViewRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.prepareForView();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockPrepareForViewRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillDepartmentNonmovingStocks")
    public ResponseEntity<Void> apiStorereportsstockFilldepartmentnonmovingstocks(@RequestBody StoreReportsStockFillDepartmentNonmovingStocksRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDateE = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueFromDateE = LegacyCalendarDates.parsePattern(body.fromDateE(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDateE, null, null);
        java.util.Date dateValueToDateE = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getShortDateFormat();
        dateValueToDateE = LegacyCalendarDates.parsePattern(body.toDateE(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDateE, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDateE(dateValueFromDateE);
        bean.setToDateE(dateValueToDateE);
        bean.fillDepartmentNonmovingStocks();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillDepartmentNonmovingStocksRequest(String department, String fromDateE, String toDateE) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillThreeMonthsExpiary")
    public ResponseEntity<Void> apiStorereportsstockFillthreemonthsexpiary(@RequestBody StoreReportsStockFillThreeMonthsExpiaryRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillThreeMonthsExpiary();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillThreeMonthsExpiaryRequest(String department, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillDepartmentNonEmptyItemStocks")
    public ResponseEntity<Void> apiStorereportsstockFilldepartmentnonemptyitemstocks(@RequestBody StoreReportsStockFillDepartmentNonEmptyItemStocksRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillDepartmentNonEmptyItemStocks();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillDepartmentNonEmptyItemStocksRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillOneYearExpiary")
    public ResponseEntity<Void> apiStorereportsstockFilloneyearexpiary(@RequestBody StoreReportsStockFillOneYearExpiaryRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillOneYearExpiary();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillOneYearExpiaryRequest(String department, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillDepartmentStocksMinus")
    public ResponseEntity<Void> apiStorereportsstockFilldepartmentstocksminus(@RequestBody StoreReportsStockFillDepartmentStocksMinusRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillDepartmentStocksMinus();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillDepartmentStocksMinusRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsStock/stockPurchaseValue")
    public ResponseEntity<Double> apiStorereportsstockStockpurchasevalue() {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getStockPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsStock/fromDateE")
    public ResponseEntity<Date> apiStorereportsstockFromdatee() {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getFromDateE());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillOneYearNonmoving")
    public ResponseEntity<Void> apiStorereportsstockFilloneyearnonmoving(@RequestBody StoreReportsStockFillOneYearNonmovingRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDateE = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueFromDateE = LegacyCalendarDates.parsePattern(body.fromDateE(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDateE, null, null);
        java.util.Date dateValueToDateE = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getShortDateFormat();
        dateValueToDateE = LegacyCalendarDates.parsePattern(body.toDateE(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDateE, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDateE(dateValueFromDateE);
        bean.setToDateE(dateValueToDateE);
        bean.fillOneYearNonmoving();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillOneYearNonmovingRequest(String department, String fromDateE, String toDateE) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsStock/reportKeyWord")
    public ResponseEntity<StoreReportsStockReportKeyWordView> apiStorereportsstockReportkeyword() {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        return ResponseEntity.ok(toStoreReportsStockReportKeyWordView(bean.getReportKeyWord()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreReportsStockReportKeyWordView(String address, boolean bool1) {}

    private static StoreReportsStockReportKeyWordView toStoreReportsStockReportKeyWordView(ReportKeyWord source) {
        return source == null ? null : new StoreReportsStockReportKeyWordView(source.getAddress(), source.isBool1());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillDepartmentExpiaryStocks")
    public ResponseEntity<Void> apiStorereportsstockFilldepartmentexpiarystocks(@RequestBody StoreReportsStockFillDepartmentExpiaryStocksRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillDepartmentExpiaryStocks();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillDepartmentExpiaryStocksRequest(String department, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsStock/fromDate")
    public ResponseEntity<Date> apiStorereportsstockFromdate() {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsStock/toDateE")
    public ResponseEntity<Date> apiStorereportsstockTodatee() {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getToDateE());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillSixMonthsNonmoving")
    public ResponseEntity<Void> apiStorereportsstockFillsixmonthsnonmoving(@RequestBody StoreReportsStockFillSixMonthsNonmovingRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDateE = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueFromDateE = LegacyCalendarDates.parsePattern(body.fromDateE(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDateE, null, null);
        java.util.Date dateValueToDateE = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getShortDateFormat();
        dateValueToDateE = LegacyCalendarDates.parsePattern(body.toDateE(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDateE, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDateE(dateValueFromDateE);
        bean.setToDateE(dateValueToDateE);
        bean.fillSixMonthsNonmoving();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillSixMonthsNonmovingRequest(String department, String fromDateE, String toDateE) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillDepartmentStocks")
    public ResponseEntity<Void> apiStorereportsstockFilldepartmentstocks(@RequestBody StoreReportsStockFillDepartmentStocksRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillDepartmentStocks();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillDepartmentStocksRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillThreeMonthsNonmoving")
    public ResponseEntity<Void> apiStorereportsstockFillthreemonthsnonmoving(@RequestBody StoreReportsStockFillThreeMonthsNonmovingRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDateE = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueFromDateE = LegacyCalendarDates.parsePattern(body.fromDateE(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDateE, null, null);
        java.util.Date dateValueToDateE = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getShortDateFormat();
        dateValueToDateE = LegacyCalendarDates.parsePattern(body.toDateE(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDateE, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDateE(dateValueFromDateE);
        bean.setToDateE(dateValueToDateE);
        bean.fillThreeMonthsNonmoving();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillThreeMonthsNonmovingRequest(String department, String fromDateE, String toDateE) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/prepareForPrint")
    public ResponseEntity<Void> apiStorereportsstockPrepareforprint(@RequestBody StoreReportsStockPrepareForPrintRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.prepareForPrint();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockPrepareForPrintRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillInventoryAssets")
    public ResponseEntity<Void> apiStorereportsstockFillinventoryassets(@RequestBody StoreReportsStockFillInventoryAssetsRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillInventoryAssets();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillInventoryAssetsRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsStock/fillAllDistributorStocks")
    public ResponseEntity<Void> apiStorereportsstockFillalldistributorstocks(@RequestBody StoreReportsStockFillAllDistributorStocksRequest body) {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        bean.setDepartment(convertedDepartment);
        bean.fillAllDistributorStocks();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsStockFillAllDistributorStocksRequest(String department) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsStock (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsStock/toDate")
    public ResponseEntity<Date> apiStorereportsstockTodate() {
        StoreReportsStock bean = storeReportsStockProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
