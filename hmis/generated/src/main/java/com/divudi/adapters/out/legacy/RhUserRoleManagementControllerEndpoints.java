package com.divudi.adapters.out.legacy;

import com.divudi.bean.common.UserRoleManagementController;
import com.divudi.core.entity.WebUser;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhUserRoleManagementControllerEndpoints {

    private final ObjectProvider<UserRoleManagementController> userRoleManagementControllerProvider;

    public RhUserRoleManagementControllerEndpoints(ObjectProvider<UserRoleManagementController> userRoleManagementControllerProvider) {
        this.userRoleManagementControllerProvider = userRoleManagementControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleManagementController/currentUser")
    public ResponseEntity<UserRoleManagementControllerCurrentUserView> apiUserrolemanagementcontrollerCurrentuser() {
        UserRoleManagementController bean = userRoleManagementControllerProvider.getObject();
        return ResponseEntity.ok(toUserRoleManagementControllerCurrentUserView(bean.getCurrentUser()));
    }

    // exactly the properties the open legacy pages render (never more open than the legacy)
    public record UserRoleManagementControllerCurrentUserView(String name) {}

    private static UserRoleManagementControllerCurrentUserView toUserRoleManagementControllerCurrentUserView(WebUser source) {
        return source == null ? null : new UserRoleManagementControllerCurrentUserView(source.getName());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @PostMapping("/api/userRoleManagementController/navigateToBulkRoleOperations")
    public ResponseEntity<Void> apiUserrolemanagementcontrollerNavigatetobulkroleoperations() {
        UserRoleManagementController bean = userRoleManagementControllerProvider.getObject();
        bean.navigateToBulkRoleOperations();
        return ResponseEntity.noContent().build();
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleManagementController/aspectPrivileges")
    public ResponseEntity<Boolean> apiUserrolemanagementcontrollerAspectprivileges() {
        UserRoleManagementController bean = userRoleManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAspectPrivileges());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleManagementController/aspectSubscriptions")
    public ResponseEntity<Boolean> apiUserrolemanagementcontrollerAspectsubscriptions() {
        UserRoleManagementController bean = userRoleManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAspectSubscriptions());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleManagementController/roles")
    public ResponseEntity<List<Map<String, String>>> apiUserrolemanagementcontrollerRoles() {
        UserRoleManagementController bean = userRoleManagementControllerProvider.getObject();
        var optionSource = bean.getRoles();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", WebUserRoleEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleManagementController/previewText")
    public ResponseEntity<String> apiUserrolemanagementcontrollerPreviewtext() {
        UserRoleManagementController bean = userRoleManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.getPreviewText());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleManagementController/aspectIcons")
    public ResponseEntity<Boolean> apiUserrolemanagementcontrollerAspecticons() {
        UserRoleManagementController bean = userRoleManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAspectIcons());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleManagementController/updateUserRole")
    public ResponseEntity<Boolean> apiUserrolemanagementcontrollerUpdateuserrole() {
        UserRoleManagementController bean = userRoleManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.isUpdateUserRole());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    @GetMapping("/api/userRoleManagementController/aspectLoginPage")
    public ResponseEntity<Boolean> apiUserrolemanagementcontrollerAspectloginpage() {
        UserRoleManagementController bean = userRoleManagementControllerProvider.getObject();
        return ResponseEntity.ok(bean.isAspectLoginPage());
    }

    // delegates to the retained backing bean com.divudi.bean.common.UserRoleManagementController (one Spring-managed instance per call; legacy scope @SessionScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:sites_unclassified)
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/api/userRoleManagementController/allDepartments")
    public ResponseEntity<List<Map<String, String>>> apiUserrolemanagementcontrollerAlldepartments() {
        UserRoleManagementController bean = userRoleManagementControllerProvider.getObject();
        var optionSource = bean.getAllDepartments();
        java.util.List<java.util.Map<String, String>> optionPairs = new java.util.ArrayList<>();
        if (optionSource != null) {
            for (var optionItem : optionSource) {
                java.util.Map<String, String> optionPair = new java.util.LinkedHashMap<>();
                optionPair.put("label", optionItem.getName());
                optionPair.put("value", DepartmentEntityConverter.asText(optionItem));
                optionPairs.add(optionPair);
            }
        }
        return ResponseEntity.ok(optionPairs);
    }
}
