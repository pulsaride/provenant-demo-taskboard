package com.divudi.adapters.out.legacy.bean.common;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.BillExpense;
import com.divudi.adapters.out.legacy.core.facade.AbstractFacade;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class BillExpenseFacade extends AbstractFacade<BillExpense> {

    public BillExpenseFacade() {
        super(BillExpense.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        return em;
    }
}
