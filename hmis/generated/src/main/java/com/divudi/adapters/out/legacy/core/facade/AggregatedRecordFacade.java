package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.analytics.AggregatedRecord;
import jakarta.persistence.EntityManager;
import jakarta.persistence.Query;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class AggregatedRecordFacade extends AbstractFacade<AggregatedRecord> {

    public AggregatedRecordFacade() {
        super(AggregatedRecord.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
        }
        return em;
    }

    public Long bhtBySql(String sql) {
        Query q = getEntityManager().createQuery(sql);
        if (q.getSingleResult() != null) {
            return (Long) q.getSingleResult();
        } else {
            return 0L;
        }
    }
}
