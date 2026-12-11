package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.DepartmentController;
import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.store.StoreReportsTransfer;
import com.divudi.adapters.out.legacy.core.data.table.String1Value3;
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
public class RhStoreReportsTransferEndpoints {

    private final ObjectProvider<DepartmentController> departmentControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<StoreReportsTransfer> storeReportsTransferProvider;

    public RhStoreReportsTransferEndpoints(ObjectProvider<DepartmentController> departmentControllerProvider, ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<StoreReportsTransfer> storeReportsTransferProvider) {
        this.departmentControllerProvider = departmentControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
        this.storeReportsTransferProvider = storeReportsTransferProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/fillDepartmentTransfersReceive")
    public ResponseEntity<Void> apiStorereportstransferFilldepartmenttransfersreceive(@RequestBody StoreReportsTransferFillDepartmentTransfersReceiveRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillDepartmentTransfersReceive();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferFillDepartmentTransfersReceiveRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsTransfer/toDate")
    public ResponseEntity<Date> apiStorereportstransferTodate() {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsTransfer/totalsValue")
    public ResponseEntity<Double> apiStorereportstransferTotalsvalue() {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getTotalsValue());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/fillFromDepartmentUnitIssueByBillStore")
    public ResponseEntity<Void> apiStorereportstransferFillfromdepartmentunitissuebybillstore(@RequestBody StoreReportsTransferFillFromDepartmentUnitIssueByBillStoreRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.fillFromDepartmentUnitIssueByBillStore();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferFillFromDepartmentUnitIssueByBillStoreRequest(String fromDate, String fromDepartment, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsTransfer/purchaseValue")
    public ResponseEntity<Double> apiStorereportstransferPurchasevalue() {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getPurchaseValue());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsTransfer/saleValue")
    public ResponseEntity<Double> apiStorereportstransferSalevalue() {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/fillDepartmentTransfersIssueByBillItem")
    public ResponseEntity<Void> apiStorereportstransferFilldepartmenttransfersissuebybillitem(@RequestBody StoreReportsTransferFillDepartmentTransfersIssueByBillItemRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillDepartmentTransfersIssueByBillItem();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferFillDepartmentTransfersIssueByBillItemRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/createDepartmentIssueStore")
    public ResponseEntity<Void> apiStorereportstransferCreatedepartmentissuestore(@RequestBody StoreReportsTransferCreateDepartmentIssueStoreRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createDepartmentIssueStore();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferCreateDepartmentIssueStoreRequest(String department, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/fillDepartmentUnitIssueByBillStore")
    public ResponseEntity<Void> apiStorereportstransferFilldepartmentunitissuebybillstore(@RequestBody StoreReportsTransferFillDepartmentUnitIssueByBillStoreRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillDepartmentUnitIssueByBillStore();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferFillDepartmentUnitIssueByBillStoreRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsTransfer/netTotalValues")
    public ResponseEntity<Double> apiStorereportstransferNettotalvalues() {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getNetTotalValues());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/fillDepartmentUnitIssueByBillItemStore")
    public ResponseEntity<Void> apiStorereportstransferFilldepartmentunitissuebybillitemstore(@RequestBody StoreReportsTransferFillDepartmentUnitIssueByBillItemStoreRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillDepartmentUnitIssueByBillItemStore();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferFillDepartmentUnitIssueByBillItemStoreRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/createStoreIssueCategoryReport")
    public ResponseEntity<Void> apiStorereportstransferCreatestoreissuecategoryreport(@RequestBody StoreReportsTransferCreateStoreIssueCategoryReportRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.createStoreIssueCategoryReport();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferCreateStoreIssueCategoryReportRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsTransfer/listz")
    public ResponseEntity<List<StoreReportsTransferListzView>> apiStorereportstransferListz() {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        List<String1Value3> legacyItems = bean.getListz();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toStoreReportsTransferListzView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreReportsTransferListzView(String string, Double value1) {}

    private static StoreReportsTransferListzView toStoreReportsTransferListzView(String1Value3 source) {
        return source == null ? null : new StoreReportsTransferListzView(source.getString(), source.getValue1());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsTransfer/discountsValue")
    public ResponseEntity<Double> apiStorereportstransferDiscountsvalue() {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getDiscountsValue());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/fillSlowMoving")
    public ResponseEntity<Void> apiStorereportstransferFillslowmoving(@RequestBody StoreReportsTransferFillSlowMovingRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillSlowMoving();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferFillSlowMovingRequest(String department, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/fillAssetTransferlist")
    public ResponseEntity<Void> apiStorereportstransferFillassettransferlist(@RequestBody StoreReportsTransferFillAssetTransferlistRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillAssetTransferlist();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferFillAssetTransferlistRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/createStoreIssueReport")
    public ResponseEntity<Void> apiStorereportstransferCreatestoreissuereport(@RequestBody StoreReportsTransferCreateStoreIssueReportRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.createStoreIssueReport();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferCreateStoreIssueReportRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/fillDepartmentIssueByBillItem")
    public ResponseEntity<Void> apiStorereportstransferFilldepartmentissuebybillitem(@RequestBody StoreReportsTransferFillDepartmentIssueByBillItemRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillDepartmentIssueByBillItem();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferFillDepartmentIssueByBillItemRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/fillFastMoving")
    public ResponseEntity<Void> apiStorereportstransferFillfastmoving(@RequestBody StoreReportsTransferFillFastMovingRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedDepartment = DepartmentEntityConverter.asObject(body.department(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setDepartment(convertedDepartment);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.fillFastMoving();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferFillFastMovingRequest(String department, String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeReportsTransfer/fillDepartmentTransfersRecieveByBill")
    public ResponseEntity<Void> apiStorereportstransferFilldepartmenttransfersrecievebybill(@RequestBody StoreReportsTransferFillDepartmentTransfersRecieveByBillRequest body) {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        DepartmentController departmentControllerBean = departmentControllerProvider.getObject();
        var convertedFromDepartment = DepartmentEntityConverter.asObject(body.fromDepartment(), departmentControllerBean);
        var convertedToDepartment = DepartmentEntityConverter.asObject(body.toDepartment(), departmentControllerBean);
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern2PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern2 = datePattern2PH0 == null ? null : datePattern2PH0.getLongDateTimeFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern2);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setFromDepartment(convertedFromDepartment);
        bean.setToDate(dateValueToDate);
        bean.setToDepartment(convertedToDepartment);
        bean.fillDepartmentTransfersRecieveByBill();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreReportsTransferFillDepartmentTransfersRecieveByBillRequest(String fromDate, String fromDepartment, String toDate, String toDepartment) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreReportsTransfer (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeReportsTransfer/fromDate")
    public ResponseEntity<Date> apiStorereportstransferFromdate() {
        StoreReportsTransfer bean = storeReportsTransferProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }
}
