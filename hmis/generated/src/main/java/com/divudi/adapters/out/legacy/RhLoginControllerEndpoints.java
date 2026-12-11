package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.LoginController;
import com.divudi.bean.common.SessionController;
import com.divudi.core.data.dto.UserLoginDto;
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
public class RhLoginControllerEndpoints {

    private final ObjectProvider<LoginController> loginControllerProvider;
    private final ObjectProvider<SessionController> sessionControllerProvider;

    public RhLoginControllerEndpoints(ObjectProvider<LoginController> loginControllerProvider, ObjectProvider<SessionController> sessionControllerProvider) {
        this.loginControllerProvider = loginControllerProvider;
        this.sessionControllerProvider = sessionControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.LoginController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/loginController/usernameFilter")
    public ResponseEntity<String> apiLogincontrollerUsernamefilter() {
        LoginController bean = loginControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUsernameFilter());
    }

    // delegates to the retained backing bean com.divudi.bean.common.LoginController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/loginController/fromDate")
    public ResponseEntity<Date> apiLogincontrollerFromdate() {
        LoginController bean = loginControllerProvider.getObject();
        return ResponseEntity.ok(bean.getFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.LoginController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/loginController/fillLoginDtos")
    public ResponseEntity<Void> apiLogincontrollerFilllogindtos(@RequestBody LoginControllerFillLoginDtosRequest body) {
        LoginController bean = loginControllerProvider.getObject();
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
        bean.setUsernameFilter(body.usernameFilter());
        bean.fillLoginDtos();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record LoginControllerFillLoginDtosRequest(String fromDate, String toDate, String usernameFilter) {}

    // delegates to the retained backing bean com.divudi.bean.common.LoginController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/loginController/loginDtos")
    public ResponseEntity<List<LoginControllerLoginDtosView>> apiLogincontrollerLogindtos() {
        LoginController bean = loginControllerProvider.getObject();
        List<UserLoginDto> legacyItems = bean.getLoginDtos();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toLoginControllerLoginDtosView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record LoginControllerLoginDtosView(String departmentName, String institutionName, String ipAddress, String logedAt, String logoutAt, String userCode, String userPersonName, String username) {}

    private static LoginControllerLoginDtosView toLoginControllerLoginDtosView(UserLoginDto source) {
        return source == null ? null : new LoginControllerLoginDtosView(source.getDepartmentName(), source.getInstitutionName(), source.getIpAddress(), source.getLogedAt() == null ? "" : String.valueOf(source.getLogedAt()), source.getLogoutAt() == null ? "" : String.valueOf(source.getLogoutAt()), source.getUserCode(), source.getUserPersonName(), source.getUsername());
    }

    // delegates to the retained backing bean com.divudi.bean.common.LoginController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/loginController/toDate")
    public ResponseEntity<Date> apiLogincontrollerTodate() {
        LoginController bean = loginControllerProvider.getObject();
        return ResponseEntity.ok(bean.getToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.LoginController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/loginController/navigateToViewLogins")
    public ResponseEntity<Void> apiLogincontrollerNavigatetoviewlogins() {
        LoginController bean = loginControllerProvider.getObject();
        bean.navigateToViewLogins();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.LoginController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/loginController/resetFilters")
    public ResponseEntity<Void> apiLogincontrollerResetfilters(@RequestBody LoginControllerResetFiltersRequest body) {
        LoginController bean = loginControllerProvider.getObject();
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
        bean.setUsernameFilter(body.usernameFilter());
        bean.resetFilters();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record LoginControllerResetFiltersRequest(String fromDate, String toDate, String usernameFilter) {}
}
