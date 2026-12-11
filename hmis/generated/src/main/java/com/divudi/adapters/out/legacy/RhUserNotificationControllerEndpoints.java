package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.UserNotificationController;
import com.divudi.core.entity.UserNotification;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhUserNotificationControllerEndpoints {

    private final ObjectProvider<UserNotificationController> userNotificationControllerProvider;

    public RhUserNotificationControllerEndpoints(ObjectProvider<UserNotificationController> userNotificationControllerProvider) {
        this.userNotificationControllerProvider = userNotificationControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserNotificationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:view_closure_unresolved)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/userNotificationController/resetFilters")
    public ResponseEntity<Void> apiUsernotificationcontrollerResetfilters() {
        UserNotificationController bean = userNotificationControllerProvider.getObject();
        bean.resetFilters();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserNotificationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userNotificationController/showCleared")
    public ResponseEntity<Boolean> apiUsernotificationcontrollerShowcleared() {
        UserNotificationController bean = userNotificationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isShowCleared());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserNotificationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userNotificationController/seenFilter")
    public ResponseEntity<String> apiUsernotificationcontrollerSeenfilter() {
        UserNotificationController bean = userNotificationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSeenFilter());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserNotificationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userNotificationController/completionFilter")
    public ResponseEntity<String> apiUsernotificationcontrollerCompletionfilter() {
        UserNotificationController bean = userNotificationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getCompletionFilter());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserNotificationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userNotificationController/todayNotification")
    public ResponseEntity<Boolean> apiUsernotificationcontrollerTodaynotification() {
        UserNotificationController bean = userNotificationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isTodayNotification());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserNotificationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userNotificationController/canceldRequests")
    public ResponseEntity<Boolean> apiUsernotificationcontrollerCanceldrequests() {
        UserNotificationController bean = userNotificationControllerProvider.getObject();
        return ResponseEntity.ok(bean.isCanceldRequests());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserNotificationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userNotificationController/onPushRefreshNotifications")
    public ResponseEntity<Void> apiUsernotificationcontrollerOnpushrefreshnotifications() {
        UserNotificationController bean = userNotificationControllerProvider.getObject();
        bean.onPushRefreshNotifications();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserNotificationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userNotificationController/unseenCount")
    public ResponseEntity<Integer> apiUsernotificationcontrollerUnseencount() {
        UserNotificationController bean = userNotificationControllerProvider.getObject();
        return ResponseEntity.ok(bean.getUnseenCount());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserNotificationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userNotificationController/navigateToRecivedNotification")
    public ResponseEntity<Void> apiUsernotificationcontrollerNavigatetorecivednotification() {
        UserNotificationController bean = userNotificationControllerProvider.getObject();
        bean.navigateToRecivedNotification();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserNotificationController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userNotificationController/current")
    public ResponseEntity<UserNotificationControllerCurrentView> apiUsernotificationcontrollerCurrent() {
        UserNotificationController bean = userNotificationControllerProvider.getObject();
        return ResponseEntity.ok(toUserNotificationControllerCurrentView(bean.getCurrent()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record UserNotificationControllerCurrentView(String retireComments) {}

    private static UserNotificationControllerCurrentView toUserNotificationControllerCurrentView(UserNotification source) {
        return source == null ? null : new UserNotificationControllerCurrentView(source.getRetireComments());
    }
}
