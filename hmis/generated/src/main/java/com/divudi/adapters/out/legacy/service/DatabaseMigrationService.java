package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.domain.core.data.OptionScope;
import com.divudi.adapters.out.legacy.core.facade.ConfigOptionFacade;
import jakarta.annotation.security.PermitAll;
import java.util.HashMap;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(field: ejb_business_object_view_unproven: sessionContext)
// TODO(startup_initialiser_not_emitted: business_methods)
@PermitAll
@Component
@Transactional(propagation = Propagation.REQUIRED)
public class DatabaseMigrationService {

    private static final Logger LOGGER = Logger.getLogger(DatabaseMigrationService.class.getName());

    private static final String CONFIG_KEY_DDL_VERSION = "DATABASE_DDL_VERSION";

    @Autowired
    @Lazy
    private ConfigOptionFacade configOptionFacade;

    @Autowired
    @Lazy
    private DatabaseMigrationVersionCheckService databaseMigrationVersionCheckService;

    private volatile boolean migrationPending = true;

    // TODO(body: retention_calls_stubbed_member:checkAndUpdateMigrationStatus)
    // TODO(annotation: PostConstruct, body_not_extracted)
    // TODO(annotation: TransactionAttribute, ejb_tx_lifecycle_not_supported_by_construction)
    public void init() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for init — see lower::lir's module docs");
    }

    public String readStoredDdlVersion() {
        try {
            Map<String, Object> params = new HashMap<>();
            params.put("key", CONFIG_KEY_DDL_VERSION);
            params.put("scope", OptionScope.APPLICATION);
            String jpql = "SELECT o FROM ConfigOption o WHERE o.retired=false AND o.optionKey=:key AND o.scope=:scope AND o.institution IS NULL AND o.department IS NULL AND o.webUser IS NULL";
            com.divudi.core.entity.ConfigOption option = configOptionFacade.findFirstByJpql(jpql, params);
            return option != null ? option.getOptionValue() : null;
        } catch (Exception e) {
            LOGGER.log(Level.WARNING, "DatabaseMigrationService: Could not read stored DDL version.", e);
            return null;
        }
    }

    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    public boolean isMigrationPending() {
        return migrationPending;
    }

    public void markMigrationComplete() {
        migrationPending = false;
        LOGGER.info("DatabaseMigrationService: Migration marked as complete. Page now restricted to Admin only.");
    }

    public void markMigrationNotNecessary() {
        migrationPending = false;
        LOGGER.info("DatabaseMigrationService: Migration marked as not necessary. Page now restricted to Admin only.");
    }
}
