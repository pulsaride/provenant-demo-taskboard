package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.hr.RosterController;
import com.divudi.adapters.out.legacy.bean.hr.ShiftFingerPrintAnalysisController;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhShiftFingerPrintAnalysisControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<RosterController> rosterControllerProvider;
    private final ObjectProvider<ShiftFingerPrintAnalysisController> shiftFingerPrintAnalysisControllerProvider;

    public RhShiftFingerPrintAnalysisControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<RosterController> rosterControllerProvider, ObjectProvider<ShiftFingerPrintAnalysisController> shiftFingerPrintAnalysisControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.rosterControllerProvider = rosterControllerProvider;
        this.shiftFingerPrintAnalysisControllerProvider = shiftFingerPrintAnalysisControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftFingerPrintAnalysisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/shiftFingerPrintAnalysisController/toDate")
    public ResponseEntity<Date> apiShiftfingerprintanalysiscontrollerTodate() {
        ShiftFingerPrintAnalysisController bean = shiftFingerPrintAnalysisControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftFingerPrintAnalysisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/shiftFingerPrintAnalysisController/fromDate")
    public ResponseEntity<Date> apiShiftfingerprintanalysiscontrollerFromdate() {
        ShiftFingerPrintAnalysisController bean = shiftFingerPrintAnalysisControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftFingerPrintAnalysisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/shiftFingerPrintAnalysisController/selectRosterLstener")
    public ResponseEntity<Void> apiShiftfingerprintanalysiscontrollerSelectrosterlstener(@RequestBody ShiftFingerPrintAnalysisControllerSelectRosterLstenerRequest body) {
        ShiftFingerPrintAnalysisController bean = shiftFingerPrintAnalysisControllerProvider.getObject();
        RosterController rosterControllerBean = rosterControllerProvider.getObject();
        var convertedRoster = RosterEntityConverter.asObject(body.roster(), rosterControllerBean);
        {
            var allowedOptions = rosterControllerBean.getItems();
            if (convertedRoster != null && (allowedOptions == null || !allowedOptions.contains(convertedRoster))) {
                throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "The posted constant is not among the options");
            }
        }
        bean.setRoster(convertedRoster);
        bean.selectRosterLstener();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ShiftFingerPrintAnalysisControllerSelectRosterLstenerRequest(String roster) {}

    // delegates to the retained backing bean com.divudi.bean.hr.ShiftFingerPrintAnalysisController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/shiftFingerPrintAnalysisController/makeTableNull")
    public ResponseEntity<Void> apiShiftfingerprintanalysiscontrollerMaketablenull(@RequestBody ShiftFingerPrintAnalysisControllerMakeTableNullRequest body) {
        ShiftFingerPrintAnalysisController bean = shiftFingerPrintAnalysisControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateFormat();
        dateValueFromDate = LegacyCalendarDates.parsePattern(body.fromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueFromDate, null, null);
        java.util.Date dateValueToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateFormat();
        dateValueToDate = LegacyCalendarDates.parsePattern(body.toDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueToDate, null, null);
        bean.setFromDate(dateValueFromDate);
        bean.setToDate(dateValueToDate);
        bean.makeTableNull();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record ShiftFingerPrintAnalysisControllerMakeTableNullRequest(String fromDate, String toDate) {}
}
