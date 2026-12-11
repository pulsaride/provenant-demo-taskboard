package com.divudi.adapters.in.rest;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RhDatabaseMigrationControllerEndpoints {

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/databaseMigrationController/lastExecutedVersion")
    public ResponseEntity<?> apiDatabasemigrationcontrollerLastexecutedversion() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/lastExecutedVersion (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/databaseMigrationController/totalSteps")
    public ResponseEntity<?> apiDatabasemigrationcontrollerTotalsteps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/totalSteps (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/databaseMigrationController/reExecuteAllMigrations")
    public ResponseEntity<?> apiDatabasemigrationcontrollerReexecuteallmigrations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/reExecuteAllMigrations (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/databaseMigrationController/availableMigrations")
    public ResponseEntity<?> apiDatabasemigrationcontrollerAvailablemigrations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/availableMigrations (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/databaseMigrationController/reExecuteMigration")
    public ResponseEntity<?> apiDatabasemigrationcontrollerReexecutemigration() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/reExecuteMigration (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/databaseMigrationController/currentMigrationVersion")
    public ResponseEntity<?> apiDatabasemigrationcontrollerCurrentmigrationversion() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/currentMigrationVersion (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/databaseMigrationController/refreshMigrationLists")
    public ResponseEntity<?> apiDatabasemigrationcontrollerRefreshmigrationlists() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/refreshMigrationLists (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/databaseMigrationController/pendingMigrations")
    public ResponseEntity<?> apiDatabasemigrationcontrollerPendingmigrations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/pendingMigrations (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/databaseMigrationController/failedMigrations")
    public ResponseEntity<?> apiDatabasemigrationcontrollerFailedmigrations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/failedMigrations (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/databaseMigrationController/completedSteps")
    public ResponseEntity<?> apiDatabasemigrationcontrollerCompletedsteps() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/completedSteps (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:row_condition)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/databaseMigrationController/rollbackMigration")
    public ResponseEntity<?> apiDatabasemigrationcontrollerRollbackmigration() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/rollbackMigration (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/databaseMigrationController/migrationLog")
    public ResponseEntity<?> apiDatabasemigrationcontrollerMigrationlog() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/migrationLog (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/databaseMigrationController/currentStep")
    public ResponseEntity<?> apiDatabasemigrationcontrollerCurrentstep() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/currentStep (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/databaseMigrationController/executedMigrations")
    public ResponseEntity<?> apiDatabasemigrationcontrollerExecutedmigrations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/executedMigrations (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/databaseMigrationController/executeAllFailedMigrations")
    public ResponseEntity<?> apiDatabasemigrationcontrollerExecuteallfailedmigrations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/executeAllFailedMigrations (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:expression_not_modelled)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/databaseMigrationController/executeSingleMigration")
    public ResponseEntity<?> apiDatabasemigrationcontrollerExecutesinglemigration() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/executeSingleMigration (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/databaseMigrationController/executeAllPendingMigrations")
    public ResponseEntity<?> apiDatabasemigrationcontrollerExecuteallpendingmigrations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/executeAllPendingMigrations (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/databaseMigrationController/pendingMigrationsCount")
    public ResponseEntity<?> apiDatabasemigrationcontrollerPendingmigrationscount() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/pendingMigrationsCount (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @PostMapping("/api/databaseMigrationController/navigateToDatabaseMigration")
    public ResponseEntity<?> apiDatabasemigrationcontrollerNavigatetodatabasemigration() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/navigateToDatabaseMigration (bean_lifecycle_callback_not_carried)");
    }

    // TODO(endpoint_security_unproven: endpoint_gate_unproven:atom_code_stubbed)
    @PreAuthorize("isAuthenticated()")
    // TODO(endpoint: bean_lifecycle_callback_not_carried)
    @GetMapping("/api/databaseMigrationController/applicationVersion")
    public ResponseEntity<?> apiDatabasemigrationcontrollerApplicationversion() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("bean lifecycle callback not carried for /api/databaseMigrationController/applicationVersion (bean_lifecycle_callback_not_carried)");
    }
}
