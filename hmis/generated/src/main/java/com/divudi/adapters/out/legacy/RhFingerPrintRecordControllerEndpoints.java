package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.hr.FingerPrintRecordController;
import com.divudi.domain.core.data.hr.DayType;
import com.divudi.domain.core.data.hr.FingerPrintRecordType;
import com.divudi.domain.core.data.hr.Times;
import java.util.Date;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhFingerPrintRecordControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<FingerPrintRecordController> fingerPrintRecordControllerProvider;

    public RhFingerPrintRecordControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<FingerPrintRecordController> fingerPrintRecordControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.fingerPrintRecordControllerProvider = fingerPrintRecordControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.FingerPrintRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/fingerPrintRecordController/fromDate")
    public ResponseEntity<Date> apiFingerprintrecordcontrollerFromdate() {
        FingerPrintRecordController bean = fingerPrintRecordControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.FingerPrintRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/fingerPrintRecordController/createFingerPrintRecordTableCreatedAt")
    public ResponseEntity<Void> apiFingerprintrecordcontrollerCreatefingerprintrecordtablecreatedat(@RequestBody FingerPrintRecordControllerCreateFingerPrintRecordTableCreatedAtRequest body) {
        FingerPrintRecordController bean = fingerPrintRecordControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createFingerPrintRecordTableCreatedAt();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FingerPrintRecordControllerCreateFingerPrintRecordTableCreatedAtRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.hr.FingerPrintRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/fingerPrintRecordController/fingerPrintRecordType")
    public ResponseEntity<List<Map<String, String>>> apiFingerprintrecordcontrollerFingerprintrecordtype() {
        FingerPrintRecordController bean = fingerPrintRecordControllerProvider.getObject();
        var optionSource = bean.getFingerPrintRecordType();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.hr.FingerPrintRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/fingerPrintRecordController/dayTypes")
    public ResponseEntity<List<Map<String, String>>> apiFingerprintrecordcontrollerDaytypes() {
        FingerPrintRecordController bean = fingerPrintRecordControllerProvider.getObject();
        var optionSource = bean.getDayTypes();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.hr.FingerPrintRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/fingerPrintRecordController/toDate")
    public ResponseEntity<Date> apiFingerprintrecordcontrollerTodate() {
        FingerPrintRecordController bean = fingerPrintRecordControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.FingerPrintRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/fingerPrintRecordController/timeses")
    public ResponseEntity<List<Map<String, String>>> apiFingerprintrecordcontrollerTimeses() {
        FingerPrintRecordController bean = fingerPrintRecordControllerProvider.getObject();
        var optionSource = bean.getTimeses();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.toString());
                optionPair.put("value", optionItem.name());
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.hr.FingerPrintRecordController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/fingerPrintRecordController/createFingerPrintRecordTableSiftDate")
    public ResponseEntity<Void> apiFingerprintrecordcontrollerCreatefingerprintrecordtablesiftdate(@RequestBody FingerPrintRecordControllerCreateFingerPrintRecordTableSiftDateRequest body) {
        FingerPrintRecordController bean = fingerPrintRecordControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getShortDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getShortDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.createFingerPrintRecordTableSiftDate();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record FingerPrintRecordControllerCreateFingerPrintRecordTableSiftDateRequest(String fromDate, String toDate) {}
}
