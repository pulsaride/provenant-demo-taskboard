package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.pharmacy.WardPharmacyBhtIssueReceiveController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhWardPharmacyBhtIssueReceiveControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<WardPharmacyBhtIssueReceiveController> wardPharmacyBhtIssueReceiveControllerProvider;

    public RhWardPharmacyBhtIssueReceiveControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<WardPharmacyBhtIssueReceiveController> wardPharmacyBhtIssueReceiveControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.wardPharmacyBhtIssueReceiveControllerProvider = wardPharmacyBhtIssueReceiveControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WardPharmacyBhtIssueReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/wardPharmacyBhtIssueReceiveController/navigateToPendingList")
    public ResponseEntity<Void> apiWardpharmacybhtissuereceivecontrollerNavigatetopendinglist(@RequestBody WardPharmacyBhtIssueReceiveControllerNavigateToPendingListRequest body) {
        WardPharmacyBhtIssueReceiveController bean = wardPharmacyBhtIssueReceiveControllerProvider.getObject();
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
        bean.navigateToPendingList();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record WardPharmacyBhtIssueReceiveControllerNavigateToPendingListRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WardPharmacyBhtIssueReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wardPharmacyBhtIssueReceiveController/fromDate")
    public ResponseEntity<Date> apiWardpharmacybhtissuereceivecontrollerFromdate() {
        WardPharmacyBhtIssueReceiveController bean = wardPharmacyBhtIssueReceiveControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WardPharmacyBhtIssueReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/wardPharmacyBhtIssueReceiveController/openPendingList")
    public ResponseEntity<Void> apiWardpharmacybhtissuereceivecontrollerOpenpendinglist() {
        WardPharmacyBhtIssueReceiveController bean = wardPharmacyBhtIssueReceiveControllerProvider.getObject();
        bean.openPendingList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WardPharmacyBhtIssueReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/wardPharmacyBhtIssueReceiveController/navigateToReceive")
    public ResponseEntity<Void> apiWardpharmacybhtissuereceivecontrollerNavigatetoreceive(@RequestBody WardPharmacyBhtIssueReceiveControllerNavigateToReceiveRequest body) {
        WardPharmacyBhtIssueReceiveController bean = wardPharmacyBhtIssueReceiveControllerProvider.getObject();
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
        bean.navigateToReceive();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record WardPharmacyBhtIssueReceiveControllerNavigateToReceiveRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WardPharmacyBhtIssueReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/wardPharmacyBhtIssueReceiveController/settle")
    public ResponseEntity<Void> apiWardpharmacybhtissuereceivecontrollerSettle() {
        WardPharmacyBhtIssueReceiveController bean = wardPharmacyBhtIssueReceiveControllerProvider.getObject();
        bean.settle();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WardPharmacyBhtIssueReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/wardPharmacyBhtIssueReceiveController/navigateBackToPendingList")
    public ResponseEntity<Void> apiWardpharmacybhtissuereceivecontrollerNavigatebacktopendinglist() {
        WardPharmacyBhtIssueReceiveController bean = wardPharmacyBhtIssueReceiveControllerProvider.getObject();
        bean.navigateBackToPendingList();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.pharmacy.WardPharmacyBhtIssueReceiveController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/wardPharmacyBhtIssueReceiveController/toDate")
    public ResponseEntity<Date> apiWardpharmacybhtissuereceivecontrollerTodate() {
        WardPharmacyBhtIssueReceiveController bean = wardPharmacyBhtIssueReceiveControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }
}
