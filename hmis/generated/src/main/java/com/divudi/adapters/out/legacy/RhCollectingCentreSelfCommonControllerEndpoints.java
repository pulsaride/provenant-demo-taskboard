package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.collectingCentre.CollectingCentreSelfCommonController;
import com.divudi.core.entity.Notification;
import com.divudi.core.entity.UserNotification;
import com.divudi.adapters.out.legacy.security.ApplicationGates;
import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.Date;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhCollectingCentreSelfCommonControllerEndpoints {

    private final ObjectProvider<CollectingCentreSelfCommonController> collectingCentreSelfCommonControllerProvider;
    private final ApplicationGates gates;

    public RhCollectingCentreSelfCommonControllerEndpoints(ObjectProvider<CollectingCentreSelfCommonController> collectingCentreSelfCommonControllerProvider, ApplicationGates gates) {
        this.collectingCentreSelfCommonControllerProvider = collectingCentreSelfCommonControllerProvider;
        this.gates = gates;
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfCommonController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfStatement")
    public ResponseEntity<Void> apiCollectingcentreselfcommoncontrollerNavigatetocollectingcentreselfstatement() {
        CollectingCentreSelfCommonController bean = collectingCentreSelfCommonControllerProvider.getObject();
        bean.navigateToCollectingCentreSelfStatement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfCommonController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfAbout")
    public ResponseEntity<Void> apiCollectingcentreselfcommoncontrollerNavigatetocollectingcentreselfabout() {
        CollectingCentreSelfCommonController bean = collectingCentreSelfCommonControllerProvider.getObject();
        bean.navigateToCollectingCentreSelfAbout();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfCommonController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:leaf_condition)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfBillingHome")
    public ResponseEntity<Void> apiCollectingcentreselfcommoncontrollerNavigatetocollectingcentreselfbillinghome() {
        CollectingCentreSelfCommonController bean = collectingCentreSelfCommonControllerProvider.getObject();
        bean.navigateToCollectingCentreSelfBillingHome();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfCommonController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreSelfCommonController/selfPasswordChangedAt")
    public ResponseEntity<Date> apiCollectingcentreselfcommoncontrollerSelfpasswordchangedat() {
        CollectingCentreSelfCommonController bean = collectingCentreSelfCommonControllerProvider.getObject();
        return ResponseEntity.ok(bean.getSelfPasswordChangedAt());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfCommonController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfAuthenticator")
    public ResponseEntity<Void> apiCollectingcentreselfcommoncontrollerNavigatetocollectingcentreselfauthenticator() {
        CollectingCentreSelfCommonController bean = collectingCentreSelfCommonControllerProvider.getObject();
        bean.navigateToCollectingCentreSelfAuthenticator();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfCommonController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfCommonController/exportCollectingCentreSelfStatementToPDF")
    public ResponseEntity<Void> apiCollectingcentreselfcommoncontrollerExportcollectingcentreselfstatementtopdf() {
        CollectingCentreSelfCommonController bean = collectingCentreSelfCommonControllerProvider.getObject();
        bean.exportCollectingCentreSelfStatementToPDF();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfCommonController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/collectingCentreSelfCommonController/viewingNotification")
    public ResponseEntity<CollectingCentreSelfCommonControllerViewingNotificationView> apiCollectingcentreselfcommoncontrollerViewingnotification() {
        CollectingCentreSelfCommonController bean = collectingCentreSelfCommonControllerProvider.getObject();
        return ResponseEntity.ok(toCollectingCentreSelfCommonControllerViewingNotificationView(bean.getViewingNotification(), gates));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record CollectingCentreSelfCommonControllerViewingNotificationView(@JsonInclude(JsonInclude.Include.NON_NULL) CollectingCentreSelfCommonControllerViewingNotificationNotificationView notification) {}

    private static CollectingCentreSelfCommonControllerViewingNotificationView toCollectingCentreSelfCommonControllerViewingNotificationView(UserNotification source, ApplicationGates gates) {
        return source == null ? null : new CollectingCentreSelfCommonControllerViewingNotificationView(gates.g11() ? (source.getNotification() == null ? null : toCollectingCentreSelfCommonControllerViewingNotificationNotificationView(source.getNotification())) : null);
    }

    public record CollectingCentreSelfCommonControllerViewingNotificationNotificationView(String createdAt, String message) {}

    private static CollectingCentreSelfCommonControllerViewingNotificationNotificationView toCollectingCentreSelfCommonControllerViewingNotificationNotificationView(Notification source) {
        return source == null ? null : new CollectingCentreSelfCommonControllerViewingNotificationNotificationView(source.getCreatedAt() == null ? "" : String.valueOf(source.getCreatedAt()), source.getMessage());
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfCommonController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfCommonController/changeSelfPassword")
    public ResponseEntity<Void> apiCollectingcentreselfcommoncontrollerChangeselfpassword() {
        CollectingCentreSelfCommonController bean = collectingCentreSelfCommonControllerProvider.getObject();
        bean.changeSelfPassword();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfCommonController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfSampleManagement")
    public ResponseEntity<Void> apiCollectingcentreselfcommoncontrollerNavigatetocollectingcentreselfsamplemanagement() {
        CollectingCentreSelfCommonController bean = collectingCentreSelfCommonControllerProvider.getObject();
        bean.navigateToCollectingCentreSelfSampleManagement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfCommonController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfCommonController/processCollectingCentreSelfStatement")
    public ResponseEntity<Void> apiCollectingcentreselfcommoncontrollerProcesscollectingcentreselfstatement() {
        CollectingCentreSelfCommonController bean = collectingCentreSelfCommonControllerProvider.getObject();
        bean.processCollectingCentreSelfStatement();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.collectingCentre.CollectingCentreSelfCommonController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/collectingCentreSelfCommonController/navigateToCollectingCentreSelfChangePassword")
    public ResponseEntity<Void> apiCollectingcentreselfcommoncontrollerNavigatetocollectingcentreselfchangepassword() {
        CollectingCentreSelfCommonController bean = collectingCentreSelfCommonControllerProvider.getObject();
        bean.navigateToCollectingCentreSelfChangePassword();
        return ResponseEntity.noContent().build();
    }
}
