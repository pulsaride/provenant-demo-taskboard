package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import jakarta.persistence.EntityManager;
import jakarta.persistence.Query;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class BillItemFacade extends AbstractFacade<BillItem> {

    public BillItemFacade() {
        super(BillItem.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
        }
        return em;
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public Bill loadBillWithItemsFresh(Long billId) {
        String jpql = "select b from Bill b "
                + "left join fetch b.department bd "
                + "left join fetch bd.institution "
                + "left join fetch b.billItems bi "
                + "left join fetch bi.item "
                + "left join fetch bi.pharmaceuticalBillItem pbi "
                + "left join fetch pbi.itemBatch "
                + "left join fetch pbi.stock "
                + "left join fetch bi.referanceBillItem rbi "
                + "left join fetch rbi.pharmaceuticalBillItem rpbi "
                + "left join fetch rpbi.stock "
                + "where b.id = :bid";
        List<Bill> result = em.createQuery(jpql, Bill.class)
                .setParameter("bid", billId)
                .getResultList();
        System.out.println("DEBUG: loadBillWithItemsFresh REQUIRES_NEW result size=" + result.size()
                + (result.isEmpty() ? "" : " billItems=" + result.get(0).getBillItems().size()));
        return result.isEmpty() ? em.find(Bill.class, billId) : result.get(0);
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void insertBillItemsBulk(Long billId, List<Long> ids, List<Long> itemIds, List<Double> physQtys, Date createdAt, Long createrId, List<Long> refBillItemIds, List<Double> adjustedValues) throws Exception {
        int batchSize = 50;
        int total = ids.size();
        for (int i = 0; i < total; i += batchSize) {
            int end = Math.min(i + batchSize, total);
            StringBuilder sql = new StringBuilder(
                "INSERT INTO billitem (ID, bill_id, item_id, qty, createdAt, creater_id, referanceBillItem_id, adjustedValue, retired, searialno) VALUES ");
            List<Object> params = new ArrayList<>();
            for (int j = i; j < end; j++) {
                if (j > i) sql.append(", ");
                sql.append("(?, ?, ?, ?, ?, ?, ?, ?, 0, ?)");
                params.add(ids.get(j));
                params.add(billId);
                params.add(itemIds.get(j));
                params.add(physQtys.get(j));
                params.add(createdAt);
                params.add(createrId);
                params.add(refBillItemIds.get(j));
                params.add(adjustedValues.get(j));
                params.add(j + 1);
            }
            Query q = em.createNativeQuery(sql.toString());
            for (int p = 0; p < params.size(); p++) q.setParameter(p + 1, params.get(p));
            q.executeUpdate();
            System.out.println("PERF: BillItem batch " + (i / batchSize + 1) + " done (" + (end - i) + " rows)");
        }
        System.out.println("PERF: All BillItems created, total: " + total);
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void insertPharmaBillItemsBulk(List<Long> pbiIds, List<Long> billItemIds, List<Long> itemBatchIds, List<Long> stockIds, List<Double> physQtys) throws Exception {
        int batchSize = 50;
        int total = pbiIds.size();
        for (int i = 0; i < total; i += batchSize) {
            int end = Math.min(i + batchSize, total);
            StringBuilder sql = new StringBuilder(
                "INSERT INTO pharmaceuticalbillitem (ID, billItem_id, itemBatch_id, stock_id, qty, freeQty) VALUES ");
            List<Object> params = new ArrayList<>();
            for (int j = i; j < end; j++) {
                if (j > i) sql.append(", ");
                sql.append("(?, ?, ?, ?, ?, 0.0)");
                params.add(pbiIds.get(j));
                params.add(billItemIds.get(j));
                params.add(itemBatchIds.get(j));
                params.add(stockIds.get(j));
                params.add(physQtys.get(j));
            }
            Query q = em.createNativeQuery(sql.toString());
            for (int p = 0; p < params.size(); p++) q.setParameter(p + 1, params.get(p));
            q.executeUpdate();
            System.out.println("PERF: PharmaBillItem batch " + (i / batchSize + 1) + " done (" + (end - i) + " rows)");
        }
        System.out.println("PERF: All PharmaBillItems created, total: " + total);
    }
}
