package com.divudi.adapters.out.legacy.service.archival;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import jakarta.persistence.EntityManager;
import jakarta.persistence.Query;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ItemBatchArchivalBatchTx {

    @PersistenceContext
    private EntityManager em;

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public int archiveBatch(String itemBatchTable, String itemBatchArchive, String stockTable, String stockArchive, String pbiTable, String itemBatchCols, String stockCols, List<Long> ids) {
        if (ids == null || ids.isEmpty()) {
            return 0;
        }

        // Step 1 — copy ItemBatch rows to archive, skipping any that gained stock
        // between fetchNextBatchIds() and this transaction (race condition guard).
        String placeholders = placeholdersFor(ids);
        String archivedSubquery = "SELECT ID FROM " + itemBatchArchive + " WHERE ID IN (" + placeholders + ")";
        Query q1 = em.createNativeQuery(
                "INSERT INTO " + itemBatchArchive + " (" + itemBatchCols + ", ARCHIVEDAT) "
                + "SELECT " + itemBatchCols + ", NOW() FROM " + itemBatchTable
                + " WHERE ID IN (" + placeholders + ")"
                + " AND NOT EXISTS ("
                + "   SELECT 1 FROM " + stockTable
                + "   WHERE ITEMBATCH_ID = " + itemBatchTable + ".ID AND STOCK > 0)");
        bindIds(q1, ids);
        q1.executeUpdate();

        // Steps 2-6 operate only on IDs actually inserted in step 1, so any batch
        // that was skipped by the race-condition guard above is automatically excluded.

        // Step 2 — copy linked Stock rows to archive
        Query q2 = em.createNativeQuery(
                "INSERT INTO " + stockArchive + " (" + stockCols + ", ARCHIVEDAT) "
                + "SELECT " + stockCols + ", NOW() FROM " + stockTable
                + " WHERE ITEMBATCH_ID IN (" + archivedSubquery + ")");
        bindIds(q2, ids);
        q2.executeUpdate();

        // Step 3 — record archive pointer on PBI before releasing the live FK
        Query q3 = em.createNativeQuery(
                "UPDATE " + pbiTable
                + " SET ARCHIVEDITEMBATCH_ID = ITEMBATCH_ID"
                + " WHERE ITEMBATCH_ID IN (" + archivedSubquery + ")");
        bindIds(q3, ids);
        q3.executeUpdate();

        // Step 4 — nullify the live ItemBatch FK on PBI so the DELETE can proceed
        Query q4 = em.createNativeQuery(
                "UPDATE " + pbiTable
                + " SET ITEMBATCH_ID = NULL"
                + " WHERE ITEMBATCH_ID IN (" + archivedSubquery + ")");
        bindIds(q4, ids);
        q4.executeUpdate();

        // Step 5 — delete live Stock rows
        Query q5 = em.createNativeQuery(
                "DELETE FROM " + stockTable
                + " WHERE ITEMBATCH_ID IN (" + archivedSubquery + ")");
        bindIds(q5, ids);
        q5.executeUpdate();

        // Step 6 — delete live ItemBatch rows (PBI FK nullified in step 4)
        Query q6 = em.createNativeQuery(
                "DELETE FROM " + itemBatchTable
                + " WHERE ID IN (" + archivedSubquery + ")");
        bindIds(q6, ids);
        return q6.executeUpdate();
    }

    private static String placeholdersFor(List<Long> ids) {
        return IntStream.range(0, ids.size())
                .mapToObj(i -> "?")
                .collect(Collectors.joining(","));
    }

    private static void bindIds(Query query, List<Long> ids) {
        for (int i = 0; i < ids.size(); i++) {
            query.setParameter(i + 1, ids.get(i));
        }
    }
}
