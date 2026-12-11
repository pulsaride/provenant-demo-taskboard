package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.Bill;
import com.divudi.core.entity.pharmacy.PharmacyTransferIssueDraftItem;
import jakarta.persistence.EntityManager;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PharmacyTransferIssueDraftItemFacade extends AbstractFacade<PharmacyTransferIssueDraftItem> {

    public PharmacyTransferIssueDraftItemFacade() {
        super(PharmacyTransferIssueDraftItem.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        return em;
    }

    public List<PharmacyTransferIssueDraftItem> findByDraftBill(Bill draftBill) {
        String jpql = "select d from PharmacyTransferIssueDraftItem d " + " where d.draftBill = :draftBill order by d.serialNo";
        Map<String, Object> params = new HashMap<>();
        params.put("draftBill", draftBill);
        return findByJpql(jpql, params);
    }

    public void createDraftWithItems(Bill draft, List<PharmacyTransferIssueDraftItem> items) {
        getEntityManager().persist(draft);
        for (PharmacyTransferIssueDraftItem item : items) {
            getEntityManager().persist(item);
        }
    }
}
