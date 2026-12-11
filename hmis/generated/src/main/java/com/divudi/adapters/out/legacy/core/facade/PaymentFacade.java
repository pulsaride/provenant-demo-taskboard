package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.Payment;
import jakarta.persistence.EntityManager;
import jakarta.persistence.Query;
import jakarta.persistence.TemporalType;
import java.util.Date;
import java.util.List;
import java.util.Map;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PaymentFacade extends AbstractFacade<Payment> {

    public PaymentFacade() {
        super(Payment.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        return em;
    }

    public List<?> findDtosByJpqlOrThrow(String jpql, Map<String, Object> parameters, TemporalType tt) {
        Query qry = em.createQuery(jpql);
        for (Map.Entry<String, Object> entry : parameters.entrySet()) {
            Object value = entry.getValue();
            if (value instanceof Date) {
                qry.setParameter(entry.getKey(), (Date) value, tt);
            } else {
                qry.setParameter(entry.getKey(), value);
            }
        }
        return qry.getResultList();
    }
}
