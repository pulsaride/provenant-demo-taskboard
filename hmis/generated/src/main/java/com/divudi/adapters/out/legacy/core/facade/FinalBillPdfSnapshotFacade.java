package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.FinalBillPdfSnapshot;
import jakarta.persistence.EntityManager;
import jakarta.persistence.TypedQuery;
import java.util.List;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class FinalBillPdfSnapshotFacade extends AbstractFacade<FinalBillPdfSnapshot> {

    public FinalBillPdfSnapshotFacade() {
        super(FinalBillPdfSnapshot.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        return em;
    }

    public FinalBillPdfSnapshot findByBillId(Long billId) {
        if (billId == null) {
            return null;
        }
        TypedQuery<FinalBillPdfSnapshot> q = em.createQuery(
                "select s from FinalBillPdfSnapshot s where s.bill.id = :billId and s.retired = false order by s.id desc",
                FinalBillPdfSnapshot.class);
        q.setParameter("billId", billId);
        List<FinalBillPdfSnapshot> results = q.getResultList();
        return results.isEmpty() ? null : results.get(0);
    }
}
