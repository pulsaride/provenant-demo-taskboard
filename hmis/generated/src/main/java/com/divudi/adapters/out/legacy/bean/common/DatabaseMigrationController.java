package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.web.context.annotation.SessionScope;

import com.divudi.domain.core.data.MigrationStatus;
import com.divudi.core.entity.DatabaseMigration;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import com.divudi.adapters.out.legacy.core.util.MigrationDiscoveryService;
import com.divudi.domain.core.util.MigrationInfo;
import jakarta.inject.Inject;
import jakarta.inject.Named;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.logging.Level;
import java.util.logging.Logger;
import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.bean.common.SessionController;
import com.divudi.bean.common.WebUserController;

// TODO(field: ejb_reference_not_carried: migrationFacade: target_not_managed)
// TODO(constructor_injection: ctor_injection_explicit_constructor)
@Named
@SessionScope
public class DatabaseMigrationController implements Serializable {

    public DatabaseMigrationController() {
    }

    private static final Logger LOGGER = Logger.getLogger(DatabaseMigrationController.class.getName());

    @Inject
    private MigrationDiscoveryService discoveryService;

    @Inject
    private ConfigOptionApplicationController configController;

    @Inject
    private SessionController sessionController;

    @Inject
    private WebUserController webUserController;

    private List<MigrationInfo> availableMigrations;

    private List<DatabaseMigration> executedMigrations;

    private MigrationInfo selectedMigration;

    private String migrationLog;

    private boolean migrationInProgress;

    private AtomicBoolean migrationLock = new AtomicBoolean(false);

    private String currentMigrationVersion;

    private String currentStep;

    private int totalSteps;

    private int completedSteps;

    private long migrationStartTime;

    // TODO(body: retention_calls_stubbed_member:refreshMigrationLists)
    // TODO(annotation: PostConstruct, body_not_extracted)
    public void init() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for init — see lower::lir's module docs");
    }

    public String navigateToDatabaseMigration() {
        if (!isAuthorized()) {
            return "/index1?faces-redirect=true";
        }
        return "/admin/database_migration?faces-redirect=true";
    }

    public boolean isAuthorized() {
        return (sessionController.getLoggedUser() != null) && webUserController.hasPrivilege("SuperAdmin");
    }

    // TODO(body: retention_calls_stubbed_member:migrationFacade)
    public void refreshMigrationLists() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for refreshMigrationLists — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:isMigrationExecuted)
    public List<MigrationInfo> getPendingMigrations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getPendingMigrations — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:executeSingleMigration)
    public void reExecuteMigration(String version) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for reExecuteMigration — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:executeSingleMigration)
    public void executeSingleMigration(String version) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeSingleMigration — see lower::lir's module docs");
    }

    public List<DatabaseMigration> getFailedMigrations() {
        if (executedMigrations == null) {
            return new ArrayList<>();
        }

        List<DatabaseMigration> failed = new ArrayList<>();
        for (DatabaseMigration migration : executedMigrations) {
            if (migration.getStatus() == MigrationStatus.FAILED) {
                failed.add(migration);
            }
        }
        return failed;
    }

    // TODO(body: retention_calls_stubbed_member:executeSingleMigration)
    public void executeAllFailedMigrations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeAllFailedMigrations — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:executeSingleMigration)
    public void reExecuteAllMigrations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for reExecuteAllMigrations — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:executeSingleMigration)
    public void executeAllPendingMigrations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeAllPendingMigrations — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:migrationFacade)
    private boolean executeSingleMigration(MigrationInfo migrationInfo, StringBuilder logBuilder) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeSingleMigration — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:migrationFacade)
    private void executeSqlScript(String sql, StringBuilder logBuilder) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeSqlScript — see lower::lir's module docs");
    }

    private List<String> getExecutableSqlStatements(List<String> statements) {
        List<String> executableStatements = new ArrayList<>();
        for (String stmt : statements) {
            String executableStmt = stripLeadingComments(stmt);
            if (!executableStmt.isEmpty()) {
                executableStatements.add(executableStmt);
            }
        }
        return executableStatements;
    }

    private String stripLeadingComments(String sql) {
        if (sql == null) {
            return "";
        }
        StringBuilder result = new StringBuilder();
        boolean foundExecutable = false;
        for (String line : sql.split("\n")) {
            String trimmed = line.trim();
            if (!foundExecutable) {
                if (trimmed.isEmpty() || trimmed.startsWith("--")) {
                    continue;
                }
                foundExecutable = true;
            }
            result.append(line).append("\n");
        }
        return result.toString().trim();
    }

    private List<String> splitSqlStatements(String sql) {
        List<String> statements = new ArrayList<>();
        String currentDelimiter = ";";
        StringBuilder current = new StringBuilder();

        for (String line : sql.split("\n")) {
            String trimmed = line.trim();

            if (trimmed.toUpperCase().startsWith("DELIMITER")) {
                String buffered = current.toString().trim();
                if (!buffered.isEmpty()) {
                    statements.add(buffered);
                    current = new StringBuilder();
                }
                String[] parts = trimmed.split("\\s+", 2);
                currentDelimiter = parts.length > 1 ? parts[1].trim() : ";";
                continue;
            }

            if (!currentDelimiter.equals(";") && trimmed.endsWith(currentDelimiter)) {
                // End of a procedure block — strip the custom delimiter and flush
                int delimIdx = line.lastIndexOf(currentDelimiter);
                current.append(line, 0, delimIdx).append("\n");
                statements.add(current.toString().trim());
                current = new StringBuilder();
                currentDelimiter = ";";
            } else if (currentDelimiter.equals(";") && trimmed.endsWith(";")) {
                // Normal semicolon-terminated statement
                int semiIdx = line.lastIndexOf(";");
                current.append(line, 0, semiIdx).append("\n");
                String stmt = current.toString().trim();
                if (!stmt.isEmpty()) {
                    statements.add(stmt);
                }
                current = new StringBuilder();
            } else {
                current.append(line).append("\n");
            }
        }

        String remaining = current.toString().trim();
        if (!remaining.isEmpty()) {
            statements.add(remaining);
        }
        return statements;
    }

    private boolean isDdlStatement(String sql) {
        String upper = sql.toUpperCase().trim();
        return ((((upper.startsWith("CREATE") || upper.startsWith("ALTER")) || upper.startsWith("DROP")) || upper.startsWith("CALL")) || upper.startsWith("RENAME")) || upper.startsWith("TRUNCATE");
    }

    private boolean usesMysqlConnectionScopedState(List<String> statements) {
        for (String statement : statements) {
            String upper = statement.toUpperCase().trim();
            if (upper.contains("@") || upper.startsWith("PREPARE ")
                    || upper.startsWith("EXECUTE ") || upper.startsWith("DEALLOCATE PREPARE")) {
                return true;
            }
        }
        return false;
    }

    private String getIdempotentSkipReason(String sql, Exception e) {
        String upper = sql.toUpperCase().trim();
        String msg = collectCauseMessages(e);
        if (msg == null) {
            return null;
        }
        if ((upper.startsWith("CREATE INDEX") || upper.startsWith("CREATE UNIQUE INDEX")) && (((msg.contains("1061") || msg.contains("Duplicate key name")) || msg.contains("1146")) || msg.contains("doesn't exist"))) {
            return "Index already exists or target table missing, skipping...";
        }
        if ((upper.startsWith("ALTER TABLE") && upper.contains("ADD COLUMN")) && (msg.contains("1060") || msg.contains("Duplicate column name"))) {
            return "Column already exists, skipping...";
        }
        if ((upper.startsWith("ALTER TABLE") && ((upper.contains("DROP FOREIGN KEY") || upper.contains("DROP INDEX")) || upper.contains("DROP KEY"))) && (msg.contains("1091") || msg.contains("check that column/key exists"))) {
            return "Foreign key or index already absent, skipping...";
        }
        return null;
    }

    private String collectCauseMessages(Throwable e) {
        StringBuilder sb = new StringBuilder();
        Throwable cause = e;
        while (cause != null) {
            if (cause.getMessage() != null) {
                sb.append(cause.getMessage()).append('\n');
            }
            cause = cause.getCause();
        }
        return sb.length() == 0 ? null : sb.toString();
    }

    // TODO(body: retention_calls_stubbed_member:migrationFacade)
    public void rollbackMigration(String version) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for rollbackMigration — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:migrationFacade)
    public boolean isMigrationExecuted(String version) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isMigrationExecuted — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:migrationFacade)
    public String getLastExecutedVersion() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getLastExecutedVersion — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:migrationFacade)
    private void updateLastMigrationVersion() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for updateLastMigrationVersion — see lower::lir's module docs");
    }

    public String getApplicationVersion() {
        return discoveryService.getLatestMigrationVersion();
    }

    private int compareVersions(String version1, String version2) {
        if (version1 == null && version2 == null) return 0;
        if (version1 == null) return -1;
        if (version2 == null) return 1;

        // Remove 'v' prefix if present
        String v1 = version1.startsWith("v") ? version1.substring(1) : version1;
        String v2 = version2.startsWith("v") ? version2.substring(1) : version2;

        String[] parts1 = v1.split("\\.");
        String[] parts2 = v2.split("\\.");

        int maxLength = Math.max(parts1.length, parts2.length);

        for (int i = 0; i < maxLength; i++) {
            String part1 = i < parts1.length ? parts1[i] : "0";
            String part2 = i < parts2.length ? parts2[i] : "0";

            try {
                int num1 = Integer.parseInt(part1);
                int num2 = Integer.parseInt(part2);

                if (num1 < num2) return -1;
                if (num1 > num2) return 1;
            } catch (NumberFormatException e) {
                // Fall back to string comparison for non-numeric segments
                int stringCompare = part1.compareTo(part2);
                if (stringCompare != 0) return stringCompare;
            }
        }

        return 0;
    }

    private String serializeMigrationInfo(MigrationInfo info) {
        try {
            return info.toString(); // Simplified - could use proper JSON serialization
        } catch (Exception e) {
            return "Serialization error: " + e.getMessage();
        }
    }

    // TODO(body: body_reaches_dropped_member:migrationFacade)
    public Map<String, Long> getMigrationStatistics() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getMigrationStatistics — see lower::lir's module docs");
    }

    public List<MigrationInfo> getAvailableMigrations() {
        return availableMigrations;
    }

    public List<DatabaseMigration> getExecutedMigrations() {
        return executedMigrations;
    }

    public MigrationInfo getSelectedMigration() {
        return selectedMigration;
    }

    public void setSelectedMigration(MigrationInfo selectedMigration) {
        this.selectedMigration = selectedMigration;
    }

    public String getMigrationLog() {
        return migrationLog;
    }

    public boolean isMigrationInProgress() {
        return migrationInProgress;
    }

    public String getCurrentMigrationVersion() {
        return currentMigrationVersion;
    }

    public String getCurrentStep() {
        return currentStep;
    }

    public int getTotalSteps() {
        return totalSteps;
    }

    public int getCompletedSteps() {
        return completedSteps;
    }

    public int getProgressPercentage() {
        if (totalSteps == 0) {
            return 0;
        }
        return (completedSteps * 100) / totalSteps;
    }

    // TODO(body: retention_calls_stubbed_member:getPendingMigrations)
    public boolean getHasPendingMigrations() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getHasPendingMigrations — see lower::lir's module docs");
    }

    public int getPendingMigrationsCount() {
        return getPendingMigrations().size();
    }
}
