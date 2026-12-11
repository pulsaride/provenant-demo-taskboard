package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.SessionController;
import com.divudi.adapters.out.legacy.bean.common.UserDashboardController;
import com.divudi.core.data.dto.UserDashboardDto;
import com.divudi.core.data.dto.UserDepartmentDto;
import com.divudi.core.data.dto.UserLoginDto;
import com.divudi.core.data.dto.UserTransactionDto;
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
public class RhUserDashboardControllerEndpoints {

    private final ObjectProvider<SessionController> sessionControllerProvider;
    private final ObjectProvider<UserDashboardController> userDashboardControllerProvider;

    public RhUserDashboardControllerEndpoints(ObjectProvider<SessionController> sessionControllerProvider, ObjectProvider<UserDashboardController> userDashboardControllerProvider) {
        this.sessionControllerProvider = sessionControllerProvider;
        this.userDashboardControllerProvider = userDashboardControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userDashboardController/transactions")
    public ResponseEntity<List<UserDashboardControllerTransactionsView>> apiUserdashboardcontrollerTransactions() {
        UserDashboardController bean = userDashboardControllerProvider.getObject();
        List<UserTransactionDto> legacyItems = bean.getTransactions();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toUserDashboardControllerTransactionsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record UserDashboardControllerTransactionsView(String additionalInfo, Double amount, String description, String patientName, String status, String transactionDate, String transactionNumber, String transactionType) {}

    private static UserDashboardControllerTransactionsView toUserDashboardControllerTransactionsView(UserTransactionDto source) {
        return source == null ? null : new UserDashboardControllerTransactionsView(source.getAdditionalInfo(), source.getAmount(), source.getDescription(), source.getPatientName(), source.getStatus(), source.getTransactionDate() == null ? "" : String.valueOf(source.getTransactionDate()), source.getTransactionNumber(), source.getTransactionType());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userDashboardController/loadTransactions")
    public ResponseEntity<Void> apiUserdashboardcontrollerLoadtransactions(@RequestBody UserDashboardControllerLoadTransactionsRequest body) {
        UserDashboardController bean = userDashboardControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueTransactionFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueTransactionFromDate = LegacyCalendarDates.parsePattern(body.transactionFromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueTransactionFromDate, null, null);
        java.util.Date dateValueTransactionToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueTransactionToDate = LegacyCalendarDates.parsePattern(body.transactionToDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueTransactionToDate, null, null);
        bean.setTransactionFromDate(dateValueTransactionFromDate);
        bean.setTransactionToDate(dateValueTransactionToDate);
        bean.loadTransactions();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record UserDashboardControllerLoadTransactionsRequest(String transactionFromDate, String transactionToDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.UserDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userDashboardController/userDetails")
    public ResponseEntity<UserDashboardControllerUserDetailsView> apiUserdashboardcontrollerUserdetails() {
        UserDashboardController bean = userDashboardControllerProvider.getObject();
        return ResponseEntity.ok(toUserDashboardControllerUserDetailsView(bean.getUserDetails()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record UserDashboardControllerUserDetailsView(String createdAt, @JsonInclude(JsonInclude.Include.NON_NULL) String dateJoined, String departmentName, @JsonInclude(JsonInclude.Include.NON_NULL) String designationName, String email, @JsonInclude(JsonInclude.Include.NON_NULL) String employeeStatus, @JsonInclude(JsonInclude.Include.NON_NULL) String gradeName, String institutionName, String lastPasswordResetAt, String personName, String roleName, @JsonInclude(JsonInclude.Include.NON_NULL) String specialityName, @JsonInclude(JsonInclude.Include.NON_NULL) String staffCategoryName, @JsonInclude(JsonInclude.Include.NON_NULL) String staffCode, @JsonInclude(JsonInclude.Include.NON_NULL) String staffQualification, @JsonInclude(JsonInclude.Include.NON_NULL) String staffRegistration, String telNo, String userCode, String username) {}

    private static UserDashboardControllerUserDetailsView toUserDashboardControllerUserDetailsView(UserDashboardDto source) {
        return source == null ? null : new UserDashboardControllerUserDetailsView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), null, source.getDepartmentName(), null, source.getEmail(), null, null, source.getInstitutionName(), source.getLastPasswordResetAt() == null ? "" : String.valueOf(source.getLastPasswordResetAt()), source.getPersonName(), source.getRoleName(), null, null, null, null, null, source.getTelNo(), source.getUserCode(), source.getUsername());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userDashboardController/allDepartments")
    public ResponseEntity<List<UserDashboardControllerAllDepartmentsView>> apiUserdashboardcontrollerAlldepartments() {
        UserDashboardController bean = userDashboardControllerProvider.getObject();
        List<UserDepartmentDto> legacyItems = bean.getAllDepartments();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toUserDashboardControllerAllDepartmentsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record UserDashboardControllerAllDepartmentsView(@JsonInclude(JsonInclude.Include.NON_NULL) Long accessCount, boolean accessed, boolean assignedViaPrivilege, String departmentName, String institutionName, @JsonInclude(JsonInclude.Include.NON_NULL) String lastAccessedAt) {}

    private static UserDashboardControllerAllDepartmentsView toUserDashboardControllerAllDepartmentsView(UserDepartmentDto source) {
        return source == null ? null : new UserDashboardControllerAllDepartmentsView(null, source.isAccessed(), source.isAssignedViaPrivilege(), source.getDepartmentName(), source.getInstitutionName(), null);
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userDashboardController/resetTransactionFilters")
    public ResponseEntity<Void> apiUserdashboardcontrollerResettransactionfilters(@RequestBody UserDashboardControllerResetTransactionFiltersRequest body) {
        UserDashboardController bean = userDashboardControllerProvider.getObject();
        SessionController sessionControllerBean = sessionControllerProvider.getObject();
        java.util.Date dateValueTransactionFromDate = null;
        var datePattern0PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern0 = datePattern0PH0 == null ? null : datePattern0PH0.getLongDateTimeFormat();
        dateValueTransactionFromDate = LegacyCalendarDates.parsePattern(body.transactionFromDate(), datePattern0);
        LegacyCalendarDates.checkRange(dateValueTransactionFromDate, null, null);
        java.util.Date dateValueTransactionToDate = null;
        var datePattern1PH0 = sessionControllerBean.getApplicationPreference();
        String datePattern1 = datePattern1PH0 == null ? null : datePattern1PH0.getLongDateTimeFormat();
        dateValueTransactionToDate = LegacyCalendarDates.parsePattern(body.transactionToDate(), datePattern1);
        LegacyCalendarDates.checkRange(dateValueTransactionToDate, null, null);
        bean.setTransactionFromDate(dateValueTransactionFromDate);
        bean.setTransactionToDate(dateValueTransactionToDate);
        bean.resetTransactionFilters();
        return ResponseEntity.noContent().build();
    }

    // the form values of the command, applied as the legacy's Update Model phase did
    public record UserDashboardControllerResetTransactionFiltersRequest(String transactionFromDate, String transactionToDate) {}

    // delegates to the retained backing bean com.divudi.bean.common.UserDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userDashboardController/transactionToDate")
    public ResponseEntity<Date> apiUserdashboardcontrollerTransactiontodate() {
        UserDashboardController bean = userDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTransactionToDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userDashboardController/recentLogins")
    public ResponseEntity<List<UserDashboardControllerRecentLoginsView>> apiUserdashboardcontrollerRecentlogins() {
        UserDashboardController bean = userDashboardControllerProvider.getObject();
        List<UserLoginDto> legacyItems = bean.getRecentLogins();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toUserDashboardControllerRecentLoginsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record UserDashboardControllerRecentLoginsView(String browser, String departmentName, String institutionName, String ipAddress, String logedAt, @JsonInclude(JsonInclude.Include.NON_NULL) String logoutAt, String operatingSystem) {}

    private static UserDashboardControllerRecentLoginsView toUserDashboardControllerRecentLoginsView(UserLoginDto source) {
        return source == null ? null : new UserDashboardControllerRecentLoginsView(source.getBrowser(), source.getDepartmentName(), source.getInstitutionName(), source.getIpAddress(), source.getLogedAt() == null ? "" : String.valueOf(source.getLogedAt()), null, source.getOperatingSystem());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userDashboardController/transactionFromDate")
    public ResponseEntity<Date> apiUserdashboardcontrollerTransactionfromdate() {
        UserDashboardController bean = userDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getTransactionFromDate());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserDashboardController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userDashboardController/recentLoginLimit")
    public ResponseEntity<Integer> apiUserdashboardcontrollerRecentloginlimit() {
        UserDashboardController bean = userDashboardControllerProvider.getObject();
        return ResponseEntity.ok(bean.getRecentLoginLimit());
    }
}
