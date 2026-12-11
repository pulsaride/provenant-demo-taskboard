package com.divudi.adapters.out.legacy.service.archival;

import jakarta.persistence.PersistenceContext;

import com.divudi.domain.core.data.dto.ArchiveResult;
import jakarta.inject.Inject;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceException;
import jakarta.persistence.Query;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;

// TODO(ejb_adapter: ejb_tx_not_mapped)
// TODO(constructor_injection: ctor_injection_inheritance)
public class ItemBatchArchivalService extends ArchivalServiceBase {

    private static final int MAX_RETRIES = 3;

    private static final long RETRY_SLEEP_MS = 2000;

    @PersistenceContext
    private EntityManager em;

    private static final Logger LOGGER = Logger.getLogger(ItemBatchArchivalService.class.getName());

    // TODO(annotation: EJB, ejb_not_mapped)
    private ArchivalBatchTx batchTx;

    // TODO(annotation: EJB, ejb_not_mapped)
    private ItemBatchArchivalBatchTx itemBatchBatchTx;

    @Inject
    private ItemBatchArchivalTracker tracker;

    @Override
    protected EntityManager em() {
        return em;
    }

    @Override
    protected ArchivalBatchTx batchTx() {
        return batchTx;
    }

    @Override
    protected String archiveTable() {
        return "ITEMBATCHARCHIVE";
    }

    @Override
    protected String sourceTable() {
        return "ITEMBATCH";
    }

    @Override
    protected String sourceEntityName() {
        return "ItemBatch";
    }

    @Override
    protected String cutoffWhereJpql() {
        return (("e.dateOfExpire < :cutoff " + "AND NOT EXISTS (") + "  SELECT s FROM Stock s WHERE s.itemBatch = e AND s.stock > 0") + ")";
    }

    @Override
    @SuppressWarnings(value = "unchecked")
    protected List<Long> fetchNextBatchIds(Date cutoff, int batchSize) {
        String jpql = ("SELECT e.id FROM ItemBatch e WHERE " + cutoffWhereJpql()) + " ORDER BY e.id";
        Query q = em.createQuery(jpql);
        q.setParameter("cutoff", cutoff);
        q.setMaxResults(batchSize);
        return q.getResultList();
    }

    @SuppressWarnings(value = "unchecked")
    private List<String> resolveStockCommonColumns() {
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
        Query q = em.createNativeQuery(sql);
        q.setParameter(1, "STOCK");
        q.setParameter(2, "STOCKARCHIVE");
        List<?> raw = q.getResultList();
        List<String> cols = new ArrayList<>(raw.size());
        for (Object o : raw) {
            cols.add(o.toString());
        }
        return cols;
    }

    @SuppressWarnings(value = "unchecked")
    private String resolveTableName(String upperName) {
        List<?> result = em.createNativeQuery(
                "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES "
                + "WHERE TABLE_SCHEMA = DATABASE() AND UPPER(TABLE_NAME) = ?")
                .setParameter(1, upperName)
                .getResultList();
        return result.isEmpty() ? upperName : result.get(0).toString();
    }

    @Override
    public ArchiveResult archive(Date cutoff, int batchSize, int maxBatches, boolean dryRun) {
        return archive(cutoff, batchSize, maxBatches, dryRun, null);
    }

    @Override
    public ArchiveResult archive(Date cutoff, int batchSize, int maxBatches, boolean dryRun, java.util.function.IntConsumer onBatchMoved) {
        Date startedAt = new Date();
        long candidates = countOlderThan(cutoff);

        if (dryRun || candidates == 0) {
            String msg = dryRun
                    ? "Dry run: " + candidates + " ItemBatch row(s) would be archived"
                    : "No eligible ItemBatch rows found";
            return new ArchiveResult(dryRun, candidates, 0L, 0, false,
                    startedAt, new Date(), msg);
        }

        String ibTable      = resolveTableName("ITEMBATCH");
        String ibArchive    = resolveTableName("ITEMBATCHARCHIVE");
        String stTable      = resolveTableName("STOCK");
        String stArchive    = resolveTableName("STOCKARCHIVE");
        String pbiTable     = resolveTableName("PHARMACEUTICALBILLITEM");

        String ibCols = String.join(", ", resolveCommonColumns());
        String stCols = String.join(", ", resolveStockCommonColumns());

        if (ibCols.isEmpty()) {
            return new ArchiveResult(false, candidates, 0L, 0, false,
                    startedAt, new Date(),
                    "Aborted: could not resolve column list from " + ibArchive);
        }
        if (stCols.isEmpty()) {
            return new ArchiveResult(false, candidates, 0L, 0, false,
                    startedAt, new Date(),
                    "Aborted: could not resolve column list from " + stArchive);
        }

        long totalArchived = 0;
        int batchesRun = 0;
        boolean reachedLimit = false;

        for (int b = 0; b < maxBatches; b++) {
            List<Long> ids = fetchNextBatchIds(cutoff, batchSize);
            if (ids.isEmpty()) {
                break;
            }
            int moved = archiveBatchWithRetry(
                    ibTable, ibArchive, stTable, stArchive, pbiTable,
                    ibCols, stCols, ids);
            totalArchived += moved;
            batchesRun++;
            if (onBatchMoved != null) {
                onBatchMoved.accept(moved);
            }
            if (ids.size() < batchSize) {
                break;
            }
        }
        if (batchesRun == maxBatches) {
            reachedLimit = !fetchNextBatchIds(cutoff, 1).isEmpty();
        }

        String msg = "Archived " + totalArchived + " ItemBatch row(s) across " + batchesRun + " batch(es)"
                + (reachedLimit ? " (batch limit reached; more rows remain)" : "");
        return new ArchiveResult(false, candidates, totalArchived, batchesRun,
                reachedLimit, startedAt, new Date(), msg);
    }

    private int archiveBatchWithRetry(String ibTable, String ibArchive, String stTable, String stArchive, String pbiTable, String ibCols, String stCols, List<Long> ids) {
        PersistenceException lastEx = null;
        for (int attempt = 1; attempt <= MAX_RETRIES; attempt++) {
            try {
                return itemBatchBatchTx.archiveBatch(
                        ibTable, ibArchive, stTable, stArchive, pbiTable,
                        ibCols, stCols, ids);
            } catch (PersistenceException ex) {
                if (!isLockTimeout(ex)) {
                    throw ex;
                }
                lastEx = ex;
                if (attempt < MAX_RETRIES) {
                    LOGGER.log(Level.WARNING,
                            "ItemBatch archival batch lock timeout (attempt {0}/{1}), retrying in {2}ms",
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

    // TODO(body: ejb_asynchronous_not_mapped)
    // TODO(annotation: Asynchronous, ejb_not_mapped)
    public void archiveAsync(Date cutoff, int batchSize, int maxBatches) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for archiveAsync — see lower::lir's module docs");
    }
}
