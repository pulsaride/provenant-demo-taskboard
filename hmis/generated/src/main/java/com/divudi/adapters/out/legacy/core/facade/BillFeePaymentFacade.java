package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.BillFeePayment;
import jakarta.persistence.EntityManager;

@Deprecated
@Service
@Transactional(propagation = Propagation.REQUIRED)
public class BillFeePaymentFacade extends AbstractFacade<BillFeePayment> {

    public BillFeePaymentFacade() {
        super(BillFeePayment.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        return em;
    }
}
