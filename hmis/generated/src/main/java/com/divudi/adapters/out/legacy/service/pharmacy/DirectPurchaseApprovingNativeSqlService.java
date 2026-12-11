package com.divudi.adapters.out.legacy.service.pharmacy;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.data.BillTypeAtomic;
import jakarta.persistence.EntityManager;
import java.sql.Timestamp;
import java.util.Date;

// TODO(ejb_adapter: ejb_stateless_instance_state)
public class DirectPurchaseApprovingNativeSqlService {

    @PersistenceContext
    private EntityManager em;

    private String tBill;

    private String resolveTable(String upperName) {
        Object name = em.createNativeQuery("SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES " + "WHERE TABLE_SCHEMA = DATABASE() AND UPPER(TABLE_NAME) = ? LIMIT 1").setParameter(1, upperName).getSingleResult();
        return name.toString();
    }

    private String billTable() {
        if (tBill == null) {
            tBill = resolveTable("BILL");
        }
        return tBill;
    }

    private void evictCache() {
        em.getEntityManagerFactory().getCache().evict(com.divudi.core.entity.Bill.class);
    }

    public boolean claimForApproval(long billId, long approveUserId) {
        int claimed = em.createNativeQuery(
                "UPDATE " + billTable()
                + " SET BILLTYPEATOMIC=?, CHECKED=1, CHECKEDBY_ID=?, CHECKEAT=?"
                + " WHERE ID=? AND BILLTYPEATOMIC=? AND COMPLETED=1 AND CHECKED=0")
                .setParameter(1, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE.toString())
                .setParameter(2, approveUserId)
                .setParameter(3, new Timestamp(new Date().getTime()))
                .setParameter(4, billId)
                .setParameter(5, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_PRE.toString())
                .executeUpdate();
        evictCache();
        return claimed == 1;
    }

    public boolean claimForFinalize(long billId, long editorId) {
        Timestamp now = new Timestamp(new Date().getTime());
        int claimed = em.createNativeQuery(
                "UPDATE " + billTable()
                + " SET COMPLETED=1, COMPLETEDBY_ID=?, COMPLETEDAT=?, EDITOR_ID=?, EDITEDAT=?"
                + " WHERE ID=? AND COMPLETED=0 AND CHECKED=0 AND BILLTYPEATOMIC=?"
                + " AND (RETIRED=0 OR RETIRED IS NULL)")
                .setParameter(1, editorId)
                .setParameter(2, now)
                .setParameter(3, editorId)
                .setParameter(4, now)
                .setParameter(5, billId)
                .setParameter(6, BillTypeAtomic.PHARMACY_DIRECT_PURCHASE_PRE.toString())
                .executeUpdate();
        evictCache();
        return claimed == 1;
    }
}
