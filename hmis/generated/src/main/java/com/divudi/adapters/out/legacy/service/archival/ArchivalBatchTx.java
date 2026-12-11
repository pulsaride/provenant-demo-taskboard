package com.divudi.adapters.out.legacy.service.archival;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceException;
import jakarta.persistence.Query;
import java.sql.SQLException;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;
import java.util.stream.IntStream;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ArchivalBatchTx {

    private static final Logger LOGGER = Logger.getLogger(ArchivalBatchTx.class.getName());

    private static final int MAX_RETRIES = 3;

    private static final long RETRY_SLEEP_MS = 2000;

    @PersistenceContext
    private EntityManager em;

    @Autowired
    @Lazy
    private ArchivalBatchTx self;

    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    public int copyAndDelete(String archiveTable, String sourceTable, String columnList, List<Long> ids) {
        if (ids == null || ids.isEmpty()) {
            return 0;
        }
        PersistenceException lastEx = null;
        for (int attempt = 1; attempt <= MAX_RETRIES; attempt++) {
            try {
                return self.doOneBatch(archiveTable, sourceTable, columnList, ids);
            } catch (PersistenceException ex) {
                if (!isLockTimeout(ex)) {
                    throw ex;
                }
                lastEx = ex;
                if (attempt < MAX_RETRIES) {
                    LOGGER.log(Level.WARNING,
                            "Archival batch lock timeout (attempt {0}/{1}), retrying in {2}ms",
                            new Object[]{attempt, MAX_RETRIES, RETRY_SLEEP_MS});
                    try {
                        Thread.sleep(RETRY_SLEEP_MS);
                    } catch (InterruptedException ie) {
                        Thread.currentThread().interrupt();
                        throw ex;
                    }
                }
            }
        }
        throw lastEx;
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public int doOneBatch(String archiveTable, String sourceTable, String columnList, List<Long> ids) {
        // JPA native queries do not support binding a List to a named IN parameter;
        // expand to individual positional placeholders (?,?,?,...) instead.
        String placeholders = IntStream.range(0, ids.size())
                .mapToObj(i -> "?")
                .collect(Collectors.joining(","));

        String insertSql = "INSERT INTO " + archiveTable + " (" + columnList + ", ARCHIVEDAT) "
                + "SELECT " + columnList + ", NOW() FROM " + sourceTable
                + " WHERE ID IN (" + placeholders + ")";
        Query insertQ = em.createNativeQuery(insertSql);
        for (int i = 0; i < ids.size(); i++) {
            insertQ.setParameter(i + 1, ids.get(i));
        }
        insertQ.executeUpdate();

        String deleteSql = "DELETE FROM " + sourceTable + " WHERE ID IN (" + placeholders + ")";
        Query deleteQ = em.createNativeQuery(deleteSql);
        for (int i = 0; i < ids.size(); i++) {
            deleteQ.setParameter(i + 1, ids.get(i));
        }
        return deleteQ.executeUpdate();
    }

    private static boolean isLockTimeout(PersistenceException ex) {
        Throwable cause = ex;
        while (cause != null) {
            if (cause instanceof SQLException && ((SQLException) cause).getErrorCode() == 1205) {
                return true;
            }
            cause = cause.getCause();
        }
        return false;
    }
}
