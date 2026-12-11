package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.domain.core.data.dto.BeforeStockTakingDTO;
import com.divudi.core.entity.pharmacy.Stock;
import jakarta.persistence.EntityManager;
import jakarta.persistence.NoResultException;
import jakarta.persistence.Query;
import java.util.List;
import java.util.Map;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class StockFacade extends AbstractFacade<Stock> {

    public StockFacade() {
        super(Stock.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        return em;
    }

    public Stock findWithItemBatch(Long id) {
        if (id == null) {
            return null;
        }
        try {
            return em.createQuery(
                    "SELECT s FROM Stock s LEFT JOIN FETCH s.itemBatch WHERE s.id = :id",
                    Stock.class)
                    .setParameter("id", id)
                    .getSingleResult();
        } catch (NoResultException e) {
            return null;
        }
    }

    public List<BeforeStockTakingDTO> findBeforeStockTakingReport(String jpql, Map<String, Object> parameters) {
        Query query = em.createQuery(jpql);

        if (parameters != null) {
            for (Map.Entry<String, Object> entry : parameters.entrySet()) {
                query.setParameter(entry.getKey(), entry.getValue());
            }
        }

        return query.getResultList();
    }
}
