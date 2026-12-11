package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.store.StoreController1;
import com.divudi.core.entity.Item;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhStoreController1Endpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<StoreController1> storeController1Provider;
    private final ApplicationGates gates;

    public RhStoreController1Endpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<StoreController1> storeController1Provider, ApplicationGates gates) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.storeController1Provider = storeController1Provider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeController1/averageByMonth")
    public ResponseEntity<Void> apiStorecontroller1Averagebymonth(@RequestBody StoreController1AverageByMonthRequest body) {
        StoreController1 bean = storeController1Provider.getObject();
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
        bean.averageByMonth();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreController1AverageByMonthRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeController1/createTable")
    public ResponseEntity<Void> apiStorecontroller1Createtable(@RequestBody StoreController1CreateTableRequest body) {
        StoreController1 bean = storeController1Provider.getObject();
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
        bean.createTable();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreController1CreateTableRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeController1/toDate")
    public ResponseEntity<Date> apiStorecontroller1Todate() {
        StoreController1 bean = storeController1Provider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeController1/grantBhtIssueQty")
    public ResponseEntity<Double> apiStorecontroller1Grantbhtissueqty() {
        StoreController1 bean = storeController1Provider.getObject();
        return ResponseEntity.ok(bean.getGrantBhtIssueQty());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeController1/fromDate")
    public ResponseEntity<Date> apiStorecontroller1Fromdate() {
        StoreController1 bean = storeController1Provider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeController1/grantBhtValue")
    public ResponseEntity<Double> apiStorecontroller1Grantbhtvalue() {
        StoreController1 bean = storeController1Provider.getObject();
        return ResponseEntity.ok(bean.getGrantBhtValue());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeController1/grantStock")
    public ResponseEntity<Double> apiStorecontroller1Grantstock() {
        StoreController1 bean = storeController1Provider.getObject();
        return ResponseEntity.ok(bean.getGrantStock());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeController1/pharmacyItem")
    public ResponseEntity<StoreController1PharmacyItemView> apiStorecontroller1Pharmacyitem() {
        StoreController1 bean = storeController1Provider.getObject();
        return ResponseEntity.ok(toStoreController1PharmacyItemView(bean.getPharmacyItem(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record StoreController1PharmacyItemView(@JsonInclude(JsonInclude.Include.NON_NULL) String name) {}

    private static StoreController1PharmacyItemView toStoreController1PharmacyItemView(Item source, ApplicationGates gates) {
        return source == null ? null : new StoreController1PharmacyItemView(gates.g58() ? (source.getName()) : null);
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeController1/grantSaleValue")
    public ResponseEntity<Double> apiStorecontroller1Grantsalevalue() {
        StoreController1 bean = storeController1Provider.getObject();
        return ResponseEntity.ok(bean.getGrantSaleValue());
    }

    // delegates to the retained backing bean com.divudi.bean.store.StoreController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/storeController1/averageByDate")
    public ResponseEntity<Void> apiStorecontroller1Averagebydate(@RequestBody StoreController1AverageByDateRequest body) {
        StoreController1 bean = storeController1Provider.getObject();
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
        bean.averageByDate();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record StoreController1AverageByDateRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.store.StoreController1 (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/storeController1/grantSaleQty")
    public ResponseEntity<Double> apiStorecontroller1Grantsaleqty() {
        StoreController1 bean = storeController1Provider.getObject();
        return ResponseEntity.ok(bean.getGrantSaleQty());
    }
}
