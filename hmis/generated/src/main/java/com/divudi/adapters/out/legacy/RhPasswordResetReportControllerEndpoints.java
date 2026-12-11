package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.common.PasswordResetReportController;
import com.divudi.core.data.dto.UserPasswordResetDto;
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
public class RhPasswordResetReportControllerEndpoints {

    private final ObjectProvider<PasswordResetReportController> passwordResetReportControllerProvider;

    public RhPasswordResetReportControllerEndpoints(ObjectProvider<PasswordResetReportController> passwordResetReportControllerProvider) {
        this.passwordResetReportControllerProvider = passwordResetReportControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.PasswordResetReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/passwordResetReportController/rows")
    public ResponseEntity<List<PasswordResetReportControllerRowsView>> apiPasswordresetreportcontrollerRows() {
        PasswordResetReportController bean = passwordResetReportControllerProvider.getObject();
        List<UserPasswordResetDto> legacyItems = bean.getRows();
        return ResponseEntity.ok(legacyItems == null ? null : legacyItems.stream().map(legacyItem -> toPasswordResetReportControllerRowsView(legacyItem)).toList());
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record PasswordResetReportControllerRowsView(boolean activated, @JsonInclude(JsonInclude.Include.NON_NULL) String activatedAt, String lastLoginAt, String lastPasswordResetAt, boolean retired, @JsonInclude(JsonInclude.Include.NON_NULL) String retiredAt, String retiredText, String staffName, String statusText, String updatedBy, String updatedBySeverity, String username) {}

    private static PasswordResetReportControllerRowsView toPasswordResetReportControllerRowsView(UserPasswordResetDto source) {
        return source == null ? null : new PasswordResetReportControllerRowsView(source.isActivated(), null, source.getLastLoginAt() == null ? "" : String.valueOf(source.getLastLoginAt()), source.getLastPasswordResetAt() == null ? "" : String.valueOf(source.getLastPasswordResetAt()), source.isRetired(), null, source.getRetiredText(), source.getStaffName(), source.getStatusText(), source.getUpdatedBy(), source.getUpdatedBySeverity(), source.getUsername());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PasswordResetReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/passwordResetReportController/neverCount")
    public ResponseEntity<Long> apiPasswordresetreportcontrollerNevercount() {
        PasswordResetReportController bean = passwordResetReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNeverCount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PasswordResetReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/passwordResetReportController/adminCount")
    public ResponseEntity<Long> apiPasswordresetreportcontrollerAdmincount() {
        PasswordResetReportController bean = passwordResetReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getAdminCount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PasswordResetReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/passwordResetReportController/processedBy")
    public ResponseEntity<String> apiPasswordresetreportcontrollerProcessedby() {
        PasswordResetReportController bean = passwordResetReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getProcessedBy());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PasswordResetReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/passwordResetReportController/updatedByFilter")
    public ResponseEntity<String> apiPasswordresetreportcontrollerUpdatedbyfilter() {
        PasswordResetReportController bean = passwordResetReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUpdatedByFilter());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PasswordResetReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/passwordResetReportController/includeRetired")
    public ResponseEntity<Boolean> apiPasswordresetreportcontrollerIncluderetired() {
        PasswordResetReportController bean = passwordResetReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.isIncludeRetired());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PasswordResetReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/passwordResetReportController/unknownCount")
    public ResponseEntity<Long> apiPasswordresetreportcontrollerUnknowncount() {
        PasswordResetReportController bean = passwordResetReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUnknownCount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PasswordResetReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/passwordResetReportController/navigateToPasswordResetReport")
    public ResponseEntity<Void> apiPasswordresetreportcontrollerNavigatetopasswordresetreport() {
        PasswordResetReportController bean = passwordResetReportControllerProvider.getObject();
        bean.navigateToPasswordResetReport();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.PasswordResetReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/passwordResetReportController/processedAt")
    public ResponseEntity<Date> apiPasswordresetreportcontrollerProcessedat() {
        PasswordResetReportController bean = passwordResetReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getProcessedAt());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PasswordResetReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/passwordResetReportController/nameFilter")
    public ResponseEntity<String> apiPasswordresetreportcontrollerNamefilter() {
        PasswordResetReportController bean = passwordResetReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getNameFilter());
    }

    // delegates to the retained backing bean com.divudi.bean.common.PasswordResetReportController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/passwordResetReportController/selfCount")
    public ResponseEntity<Long> apiPasswordresetreportcontrollerSelfcount() {
        PasswordResetReportController bean = passwordResetReportControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelfCount());
    }
}
