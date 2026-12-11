package com.divudi.adapters.out.legacy.service.pharmacy;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.pharmacy.PharmaceuticalBillItem;
import jakarta.persistence.EntityManager;
import jakarta.persistence.Query;
import java.util.List;
import java.util.logging.Logger;

// TODO(ejb_adapter: ejb_stateless_instance_state)
public class StockTakePersistService {

    private static final Logger LOGGER = Logger.getLogger(StockTakePersistService.class.getName());

    private static final int BATCH_SIZE = 100;

    private volatile String resolvedBillItemTable = null;

    private volatile String resolvedPharmBillItemTable = null;

    private volatile Long autoIncrementIncrement = null;

    @PersistenceContext
    private EntityManager em;

    // TODO(annotation: TransactionAttribute, ejb_not_mapped)
    public void persistSnapshotBill(Bill snapshotBill) throws Exception {
        long t0 = System.currentTimeMillis();

        List<BillItem> items = snapshotBill.getBillItems();
        if (items == null || items.isEmpty()) {
            throw new IllegalArgumentException("snapshotBill has no items");
        }

        // -----------------------------------------------------------------------
        // Step 1: persist the Bill header via JPA.
        //         Clear the collection first so JPA does NOT cascade to BillItems.
        // -----------------------------------------------------------------------
        snapshotBill.setBillItems(null);
        em.persist(snapshotBill);
        em.flush();  // forces the INSERT and populates snapshotBill.id

        long billId = snapshotBill.getId();
        System.out.println("[StockTakePersist] Step1 Bill header persisted. ID=" + billId
                + "  ms=" + (System.currentTimeMillis() - t0));

        // Detach snapshotBill immediately so JPA cascade does NOT fire when we
        // restore the billItems list below. Native SQL handles all child inserts.
        em.clear();

        // Restore the list onto the now-detached bill so callers can still reference it.
        snapshotBill.setBillItems(items);

        // -----------------------------------------------------------------------
        // Step 2: Bulk-insert BillItems, obtaining generated IDs via LAST_INSERT_ID()
        // -----------------------------------------------------------------------
        long t1 = System.currentTimeMillis();
        long[] billItemIds = insertBillItemsBulk(items, billId);
        System.out.println("[StockTakePersist] Step2 BillItems inserted. count=" + items.size()
                + "  ms=" + (System.currentTimeMillis() - t1));

        // Write IDs back onto the in-memory objects so callers can reference them
        for (int i = 0; i < items.size(); i++) {
            items.get(i).setId(billItemIds[i]);
        }

        // -----------------------------------------------------------------------
        // Step 3: Bulk-insert PharmaceuticalBillItems, obtaining generated IDs via
        //         LAST_INSERT_ID() the same way
        // -----------------------------------------------------------------------
        long t2 = System.currentTimeMillis();
        insertPharmBillItemsBulk(items, billItemIds);
        System.out.println("[StockTakePersist] Step3 PharmaceuticalBillItems inserted. count=" + items.size()
                + "  ms=" + (System.currentTimeMillis() - t2));

        System.out.println("[StockTakePersist] TOTAL persist time ms=" + (System.currentTimeMillis() - t0));
    }

    private String resolveTable(String upperName) {
        Object name = em.createNativeQuery("SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES " + "WHERE TABLE_SCHEMA = DATABASE() AND UPPER(TABLE_NAME) = ? LIMIT 1").setParameter(1, upperName).getSingleResult();
        String resolved = name.toString();
        System.out.println((("[StockTakePersist] Resolved table name: " + upperName) + " -> ") + resolved);
        return resolved;
    }

    private String billItemTable() {
        if (resolvedBillItemTable == null) {
            resolvedBillItemTable = resolveTable("BILLITEM");
        }
        return resolvedBillItemTable;
    }

    private String pharmBillItemTable() {
        if (resolvedPharmBillItemTable == null) {
            resolvedPharmBillItemTable = resolveTable("PHARMACEUTICALBILLITEM");
        }
        return resolvedPharmBillItemTable;
    }

    private long autoIncrementIncrement() {
        if (autoIncrementIncrement == null) {
            Number val = (Number) (em.createNativeQuery("SELECT @@SESSION.auto_increment_increment").getSingleResult());
            autoIncrementIncrement = val.longValue();
        }
        return autoIncrementIncrement;
    }

    private long[] insertBillItemsBulk(List<BillItem> items, long billId) {
        int total = items.size();
        long[] resultIds = new long[total];

        for (int start = 0; start < total; start += BATCH_SIZE) {
            int end = Math.min(start + BATCH_SIZE, total);
            List<BillItem> batch = items.subList(start, end);

            StringBuilder sql = new StringBuilder(
                    "INSERT INTO " + billItemTable() + " (bill_ID, item_ID, qty, descreption, netValue, "
                    + "catId, createdAt, creater_ID, retired, refunded, billItemRefunded, consideredForCosting) VALUES ");

            for (int i = 0; i < batch.size(); i++) {
                if (i > 0) sql.append(",");
                sql.append("(?,?,?,?,?,?,?,?,0,0,0,1)");
            }

            Query q = em.createNativeQuery(sql.toString());
            int p = 1;
            for (int i = 0; i < batch.size(); i++) {
                BillItem bi = batch.get(i);
                q.setParameter(p++, billId);
                q.setParameter(p++, bi.getItem() != null ? bi.getItem().getId() : null);
                q.setParameter(p++, bi.getQty() != null ? bi.getQty() : 0.0);
                q.setParameter(p++, bi.getDescreption());
                q.setParameter(p++, bi.getNetValue());
                q.setParameter(p++, bi.getCatId());
                q.setParameter(p++, bi.getCreatedAt() != null
                        ? new java.sql.Timestamp(bi.getCreatedAt().getTime()) : null);
                q.setParameter(p++, bi.getCreater() != null ? bi.getCreater().getId() : null);
            }
            q.executeUpdate();

            long firstIdInBatch = ((Number) em.createNativeQuery("SELECT LAST_INSERT_ID()").getSingleResult()).longValue();
            long increment = autoIncrementIncrement();
            for (int i = 0; i < batch.size(); i++) {
                resultIds[start + i] = firstIdInBatch + (i * increment);
            }
        }

        return resultIds;
    }

    private void insertPharmBillItemsBulk(List<BillItem> items, long[] billItemIds) {
        int total = items.size();

        for (int start = 0; start < total; start += BATCH_SIZE) {
            int end = Math.min(start + BATCH_SIZE, total);

            StringBuilder sql = new StringBuilder(
                    "INSERT INTO " + pharmBillItemTable()
                    + " (billItem_ID, itemBatch_ID, stock_ID, qty, stringValue, costRate, purchaseRate, retailRate, doe, description) VALUES ");

            List<BillItem> batchItems = items.subList(start, end);
            int rowCount = 0;
            for (int i = 0; i < batchItems.size(); i++) {
                PharmaceuticalBillItem pbi = batchItems.get(i).getPharmaceuticalBillItem();
                if (pbi == null) continue;
                if (rowCount > 0) sql.append(",");
                sql.append("(?,?,?,?,?,?,?,?,?,?)");
                rowCount++;
            }

            if (rowCount == 0) continue;

            Query q = em.createNativeQuery(sql.toString());
            int p = 1;
            for (int i = 0; i < batchItems.size(); i++) {
                int globalIdx = start + i;
                PharmaceuticalBillItem pbi = batchItems.get(i).getPharmaceuticalBillItem();
                if (pbi == null) continue;

                q.setParameter(p++, billItemIds[globalIdx]);
                q.setParameter(p++, pbi.getItemBatch() != null ? pbi.getItemBatch().getId() : null);
                q.setParameter(p++, pbi.getStock() != null ? pbi.getStock().getId() : null);
                q.setParameter(p++, pbi.getQty());
                q.setParameter(p++, pbi.getStringValue());
                q.setParameter(p++, pbi.getCostRate());
                q.setParameter(p++, pbi.getPurchaseRate());
                q.setParameter(p++, pbi.getRetailRate());
                q.setParameter(p++, pbi.getDoe() != null
                        ? new java.sql.Timestamp(pbi.getDoe().getTime()) : null);
                q.setParameter(p++, pbi.getDescription());
            }
            q.executeUpdate();
        }
    }
}
