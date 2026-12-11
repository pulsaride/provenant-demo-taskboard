package com.divudi.adapters.in.rest;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhUserPrivilageControllerEndpoints {

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/userPrivilageController/fillUserRolePrivileges")
    public ResponseEntity<?> apiUserprivilagecontrollerFilluserroleprivileges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/userPrivilageController/fillUserRolePrivileges (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/userPrivilageController/searchText")
    public ResponseEntity<?> apiUserprivilagecontrollerSearchtext() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/userPrivilageController/searchText (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/userPrivilageController/saveUserRolePrivileges")
    public ResponseEntity<?> apiUserprivilagecontrollerSaveuserroleprivileges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/userPrivilageController/saveUserRolePrivileges (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/userPrivilageController/departments")
    public ResponseEntity<?> apiUserprivilagecontrollerDepartments() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/userPrivilageController/departments (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/userPrivilageController/webUserRole")
    public ResponseEntity<?> apiUserprivilagecontrollerWebuserrole() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/userPrivilageController/webUserRole (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/userPrivilageController/filterPrivileges")
    public ResponseEntity<?> apiUserprivilagecontrollerFilterprivileges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/userPrivilageController/filterPrivileges (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/userPrivilageController/savePrivileges")
    public ResponseEntity<?> apiUserprivilagecontrollerSaveprivileges() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/userPrivilageController/savePrivileges (bean_lifecycle_callback_not_carried)");
    }
}
