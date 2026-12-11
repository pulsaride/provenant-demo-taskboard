package com.divudi.adapters.out.legacy.service.archival;

import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.domain.core.data.dto.ArchiveResult;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceException;
import jakarta.persistence.Query;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Transactional(propagation = Propagation.REQUIRED)
public abstract class ArchivalServiceBase {

    protected static boolean isLockTimeout(PersistenceException ex) {
        Throwable cause = ex;
        while (cause != null) {
            if (cause instanceof SQLException && ((SQLException) cause).getErrorCode() == 1205) {
                return true;
            }
            cause = cause.getCause();
        }
        return false;
    }

    protected abstract EntityManager em();

    protected abstract ArchivalBatchTx batchTx();

    protected abstract String archiveTable();

    protected abstract String sourceTable();

    protected abstract String sourceEntityName();

    protected String cutoffWhereJpql() {
        return "e.createdAt < :cutoff";
    }

    public long countOlderThan(Date cutoff) {
        String jpql = "SELECT COUNT(e) FROM " + sourceEntityName() + " e WHERE " + cutoffWhereJpql();
        Query q = em().createQuery(jpql);
        q.setParameter("cutoff", cutoff);
        Object result = q.getSingleResult();
        return result == null ? 0L : ((Number) result).longValue();
    }

    @SuppressWarnings(value = "unchecked")
    protected List<Long> fetchNextBatchIds(Date cutoff, int batchSize) {
        String jpql = ((("SELECT e.id FROM " + sourceEntityName()) + " e WHERE ") + cutoffWhereJpql()) + " ORDER BY e.id";
        Query q = em().createQuery(jpql);
        q.setParameter("cutoff", cutoff);
        q.setMaxResults(batchSize);
        return q.getResultList();
    }

    @SuppressWarnings(value = "unchecked")
    protected List<String> resolveCommonColumns() {
        String sql =
                "SELECT a.COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS a "
              + "JOIN INFORMATION_SCHEMA.COLUMNS s "
              + "  ON s.TABLE_SCHEMA = a.TABLE_SCHEMA "
              + " AND UPPER(s.TABLE_NAME) = UPPER(?) "
              + " AND UPPER(s.COLUMN_NAME) = UPPER(a.COLUMN_NAME) "
              + "WHERE a.TABLE_SCHEMA = DATABASE() "
              + "  AND UPPER(a.TABLE_NAME) = UPPER(?) "
              + "  AND UPPER(a.COLUMN_NAME) <> 'ARCHIVEDAT' "
              + "ORDER BY a.ORDINAL_POSITION";
        Query q = em().createNativeQuery(sql);
        q.setParameter(1, sourceTable());
        q.setParameter(2, archiveTable());
        List<?> raw = q.getResultList();
        List<String> cols = new ArrayList<>(raw.size());
        for (Object o : raw) {
            cols.add(o.toString());
        }
        return cols;
    }

    public ArchiveResult archive(Date cutoff, int batchSize, int maxBatches, boolean dryRun) {
        return archive(cutoff, batchSize, maxBatches, dryRun, null);
    }

    public ArchiveResult archive(Date cutoff, int batchSize, int maxBatches, boolean dryRun, java.util.function.IntConsumer onBatchMoved) {
        Date startedAt = new Date();
        long candidates = countOlderThan(cutoff);

        if (dryRun || candidates == 0) {
            String msg = dryRun
                    ? "Dry run: " + candidates + " row(s) would be archived"
                    : "No rows older than cutoff";
            return new ArchiveResult(dryRun, candidates, 0L, 0, false,
                    startedAt, new Date(), msg);
        }

        String columnList = String.join(", ", resolveCommonColumns());
        if (columnList.isEmpty()) {
            return new ArchiveResult(false, candidates, 0L, 0, false,
                    startedAt, new Date(),
                    "Aborted: could not resolve column list from " + archiveTable());
        }

        long totalArchived = 0;
        int batchesRun = 0;
        boolean reachedLimit = false;

        for (int b = 0; b < maxBatches; b++) {
            List<Long> ids = fetchNextBatchIds(cutoff, batchSize);
            if (ids.isEmpty()) {
                break;
            }
            int moved = batchTx().copyAndDelete(archiveTable(), sourceTable(), columnList, ids);
            totalArchived += moved;
            batchesRun++;
            if (onBatchMoved != null) {
                onBatchMoved.accept(moved);
            }
            if (ids.size() < batchSize) {
                break;
            }
            if (b == maxBatches - 1) {
                reachedLimit = true;
            }
        }

        String msg = "Archived " + totalArchived + " row(s) across " + batchesRun + " batch(es)"
                + (reachedLimit ? " (batch limit reached; more rows remain)" : "");
        return new ArchiveResult(false, candidates, totalArchived, batchesRun,
                reachedLimit, startedAt, new Date(), msg);
    }
}
