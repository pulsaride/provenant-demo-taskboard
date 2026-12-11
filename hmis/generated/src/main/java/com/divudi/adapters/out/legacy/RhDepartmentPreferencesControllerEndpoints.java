package com.divudi.adapters.out.legacy;

import com.divudi.adapters.out.legacy.bean.admin.DepartmentPreferencesController;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDepartmentPreferencesControllerEndpoints {

    private final ObjectProvider<DepartmentPreferencesController> departmentPreferencesControllerProvider;

    public RhDepartmentPreferencesControllerEndpoints(ObjectProvider<DepartmentPreferencesController> departmentPreferencesControllerProvider) {
        this.departmentPreferencesControllerProvider = departmentPreferencesControllerProvider;
    }

    // delegates to the retained backing bean com.divudi.bean.admin.DepartmentPreferencesController (one Spring-managed instance per call; legacy scope @ViewScoped)
    @GetMapping("/api/departmentPreferencesController/loggedUserDepartmentName")
    public ResponseEntity<String> apiDepartmentpreferencescontrollerLoggeduserdepartmentname() {
        DepartmentPreferencesController bean = departmentPreferencesControllerProvider.getObject();
        return ResponseEntity.ok(bean.getLoggedUserDepartmentName());
    }

    // delegates to the retained backing bean com.divudi.bean.admin.DepartmentPreferencesController (one Spring-managed instance per call; legacy scope @ViewScoped)
    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_scope)
    @PreAuthorize("isAuthenticated()")
    @PostMapping("/api/departmentPreferencesController/resetToDefaults")
    public ResponseEntity<Void> apiDepartmentpreferencescontrollerResettodefaults() {
        DepartmentPreferencesController bean = departmentPreferencesControllerProvider.getObject();
        bean.resetToDefaults();
        return ResponseEntity.noContent().build();
    }
}
