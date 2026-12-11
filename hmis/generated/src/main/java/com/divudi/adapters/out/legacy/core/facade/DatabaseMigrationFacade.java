package com.divudi.adapters.out.legacy.core.facade;

import jakarta.persistence.PersistenceContext;

import com.divudi.domain.core.data.MigrationStatus;
import com.divudi.core.entity.DatabaseMigration;
import jakarta.persistence.EntityManager;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import javax.sql.DataSource;

// TODO(ejb_adapter: ejb_tx_not_mapped)
public class DatabaseMigrationFacade extends AbstractFacade<DatabaseMigration> {

    public DatabaseMigrationFacade() {
        super(DatabaseMigration.class);
    }

    @PersistenceContext
    private EntityManager em;

    private static final Logger LOGGER = Logger.getLogger(DatabaseMigrationFacade.class.getName());

    @Override
    protected EntityManager getEntityManager() {
        return em;
    }

    // TODO(body: retention_calls_stubbed_member:getRawJdbcConnection)
    // TODO(annotation: TransactionAttribute, ejb_not_mapped)
    public void executeDdlNative(String sql) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeDdlNative — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getRawJdbcConnection)
    // TODO(annotation: TransactionAttribute, ejb_not_mapped)
    public List<String> executeNativeSqlStatements(List<String> sqlStatements) throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeNativeSqlStatements — see lower::lir's module docs");
    }

    private void drainStatementResults(Statement stmt) throws SQLException {
        while (stmt.getMoreResults() || stmt.getUpdateCount() != -1) {
            // Consume all result/update counts from statements such as CALL.
        }
    }

    private String getIdempotentSkipReason(String sql, SQLException e) {
        String upper = sql.toUpperCase().trim();
        String msg = collectCauseMessages(e);
        if ((upper.startsWith("CREATE INDEX") || upper.startsWith("CREATE UNIQUE INDEX")) && (((msg.contains("1061") || msg.contains("Duplicate key name")) || msg.contains("1146")) || msg.contains("doesn't exist"))) {
            return "Index already exists or target table missing, skipping: " + abbreviateSql(sql);
        }
        if ((upper.startsWith("ALTER TABLE") && upper.contains("ADD COLUMN")) && (msg.contains("1060") || msg.contains("Duplicate column name"))) {
            return "Column already exists, skipping: " + abbreviateSql(sql);
        }
        if ((upper.startsWith("ALTER TABLE") && ((upper.contains("DROP FOREIGN KEY") || upper.contains("DROP INDEX")) || upper.contains("DROP KEY"))) && (msg.contains("1091") || msg.contains("check that column/key exists"))) {
            return "Foreign key or index already absent, skipping: " + abbreviateSql(sql);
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
        return sb.toString();
    }

    private String abbreviateSql(String sql) {
        String oneLine = sql.replaceAll("\\s+", " ").trim();
        return oneLine.substring(0, Math.min(100, oneLine.length()));
    }

    // TODO(provider_api_not_carried: eclipselink:org.eclipse.persistence.internal.jpa.EntityManagerImpl)
    private Connection getRawJdbcConnection() throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getRawJdbcConnection — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getRawJdbcConnection)
    // TODO(annotation: TransactionAttribute, ejb_not_mapped)
    public List<String> applyAutoIncrementToAllEntityTables() throws Exception {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for applyAutoIncrementToAllEntityTables — see lower::lir's module docs");
    }

    public DatabaseMigration findByVersion(String version) {
        if ((version == null) || version.trim().isEmpty()) {
            return null;
        }
        String jpql = "SELECT m FROM DatabaseMigration m WHERE m.version = :version";
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("version", version.trim());
        return findFirstByJpql(jpql, parameters);
    }

    public boolean isMigrationExecuted(String version) {
        DatabaseMigration migration = findByVersion(version);
        return (migration != null) && migration.isSuccessful();
    }

    public List<DatabaseMigration> findExecutedMigrations() {
        String jpql = "SELECT m FROM DatabaseMigration m WHERE m.status = :status ORDER BY m.version";
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("status", MigrationStatus.SUCCESS);
        return findByJpql(jpql, parameters);
    }

    public List<DatabaseMigration> findAllMigrationsOrderedByVersion() {
        String jpql = "SELECT m FROM DatabaseMigration m ORDER BY m.version";
        return findByJpql(jpql);
    }

    public List<DatabaseMigration> findFailedMigrations() {
        String jpql = "SELECT m FROM DatabaseMigration m WHERE m.status = :status ORDER BY m.executedAt DESC";
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("status", MigrationStatus.FAILED);
        return findByJpql(jpql, parameters);
    }

    public List<DatabaseMigration> findExecutingMigrations() {
        String jpql = "SELECT m FROM DatabaseMigration m WHERE m.status = :status ORDER BY m.executedAt";
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("status", MigrationStatus.EXECUTING);
        return findByJpql(jpql, parameters);
    }

    // TODO(body: retention_calls_stubbed_member:findStringListByJpql)
    public String getLatestExecutedVersion() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getLatestExecutedVersion — see lower::lir's module docs");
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

    public Map<String, Long> getMigrationStatistics() {
        Map<String, Long> stats = new HashMap<>();

        // Total migrations
        String totalJpql = "SELECT COUNT(m) FROM DatabaseMigration m";
        Long total = findLongByJpql(totalJpql);
        stats.put("total", total != null ? total : 0L);

        // Successful migrations
        String successJpql = "SELECT COUNT(m) FROM DatabaseMigration m WHERE m.status = :status";
        Map<String, Object> successParams = new HashMap<>();
        successParams.put("status", MigrationStatus.SUCCESS);
        Long successful = findLongByJpql(successJpql, successParams);
        stats.put("successful", successful != null ? successful : 0L);

        // Failed migrations
        Map<String, Object> failedParams = new HashMap<>();
        failedParams.put("status", MigrationStatus.FAILED);
        Long failed = findLongByJpql(successJpql, failedParams);
        stats.put("failed", failed != null ? failed : 0L);

        // Pending migrations
        Map<String, Object> pendingParams = new HashMap<>();
        pendingParams.put("status", MigrationStatus.PENDING);
        Long pending = findLongByJpql(successJpql, pendingParams);
        stats.put("pending", pending != null ? pending : 0L);

        return stats;
    }

    public List<DatabaseMigration> findRecentMigrations() {
        String jpql = "SELECT m FROM DatabaseMigration m ORDER BY m.executedAt DESC";
        return findByJpql(jpql, 10);
    }

    public boolean isMigrationInProgress() {
        String jpql = "SELECT COUNT(m) FROM DatabaseMigration m WHERE m.status = :status";
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("status", MigrationStatus.EXECUTING);
        Long count = findLongByJpql(jpql, parameters);
        return (count != null) && (count > 0);
    }

    public List<DatabaseMigration> findMigrationsBetweenVersions(String fromVersion, String toVersion) {
        if ((fromVersion == null) || (toVersion == null)) {
            return findAllMigrationsOrderedByVersion();
        }
        String jpql = "SELECT m FROM DatabaseMigration m WHERE m.version > :fromVersion AND m.version <= :toVersion ORDER BY m.version";
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("fromVersion", fromVersion);
        parameters.put("toVersion", toVersion);
        return findByJpql(jpql, parameters);
    }

    public void updateMigrationStatus(String version, MigrationStatus status, String errorMessage, Long executionTimeMs) {
        DatabaseMigration migration = findByVersion(version);
        if (migration != null) {
            migration.setStatus(status);
            if (errorMessage != null) {
                migration.setErrorMessage(errorMessage);
            }
            if (executionTimeMs != null) {
                migration.setExecutionTimeMs(executionTimeMs);
            }
            edit(migration);
        }
    }

    public DatabaseMigration createOrUpdateMigration(String version, String description, String filename) {
        DatabaseMigration existing = findByVersion(version);
        if (existing != null) {
            existing.setDescription(description);
            existing.setFilename(filename);
            edit(existing);
            return existing;
        } else {
            DatabaseMigration newMigration = new DatabaseMigration(version, description, filename);
            create(newMigration);
            return newMigration;
        }
    }

    public List<DatabaseMigration> findPendingMigrations() {
        String jpql = "SELECT m FROM DatabaseMigration m WHERE m.status != :successStatus ORDER BY m.version";
        Map<String, Object> parameters = new HashMap<>();
        parameters.put("successStatus", MigrationStatus.SUCCESS);
        return findByJpql(jpql, parameters);
    }
}
