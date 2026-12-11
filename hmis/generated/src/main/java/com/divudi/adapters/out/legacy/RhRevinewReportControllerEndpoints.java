package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.RevinewReportController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.entity.Institution;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.WebUser;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhRevinewReportControllerEndpoints {

    private final ObjectProvider<RevinewReportController> revinewReportControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;

    public RhRevinewReportControllerEndpoints(ObjectProvider<RevinewReportController> revinewReportControllerProvider, ObjectProvider<SessionController> sessionControllerProvider) {
        this.revinewReportControllerProvider = revinewReportControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.RevinewReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/revinewReportController/toDate")
    public ResponseEntity<Date> apiRevinewreportcontrollerTodate() {
        RevinewReportController bean = revinewReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RevinewReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/revinewReportController/fromDate")
    public ResponseEntity<Date> apiRevinewreportcontrollerFromdate() {
        RevinewReportController bean = revinewReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.RevinewReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/revinewReportController/createCashierTableByDepartment")
    public ResponseEntity<Void> apiRevinewreportcontrollerCreatecashiertablebydepartment(@RequestBody RevinewReportControllerCreateCashierTableByDepartmentRequest body) {
        RevinewReportController bean = revinewReportControllerProvider.getObject();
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
        bean.createCashierTableByDepartment();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record RevinewReportControllerCreateCashierTableByDepartmentRequest(String fromDate, String toDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.RevinewReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/revinewReportController/webUser")
    public ResponseEntity<RevinewReportControllerWebUserView> apiRevinewreportcontrollerWebuser() {
        RevinewReportController bean = revinewReportControllerProvider.getObject();
        return ResponseEntity.ok(toRevinewReportControllerWebUserView(bean.getWebUser()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record RevinewReportControllerWebUserView(RevinewReportControllerWebUserInstitutionView institution, RevinewReportControllerWebUserWebUserPersonView webUserPerson) {}

    private static RevinewReportControllerWebUserView toRevinewReportControllerWebUserView(WebUser source) {
        return source == null ? null : new RevinewReportControllerWebUserView(source.getInstitution() == null ? null : toRevinewReportControllerWebUserInstitutionView(source.getInstitution()), source.getWebUserPerson() == null ? null : toRevinewReportControllerWebUserWebUserPersonView(source.getWebUserPerson()));
    }

    public record RevinewReportControllerWebUserInstitutionView(String name) {}

    private static RevinewReportControllerWebUserInstitutionView toRevinewReportControllerWebUserInstitutionView(Institution source) {
        return source == null ? null : new RevinewReportControllerWebUserInstitutionView(source.getName());
    }

    public record RevinewReportControllerWebUserWebUserPersonView(String name) {}

    private static RevinewReportControllerWebUserWebUserPersonView toRevinewReportControllerWebUserWebUserPersonView(Person source) {
        return source == null ? null : new RevinewReportControllerWebUserWebUserPersonView(source.getName());
    }
}
