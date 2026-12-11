package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.pharmacy.VirtualProductIngredient;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class VirtualProductIngredientFacade extends AbstractFacade<VirtualProductIngredient> {

    public VirtualProductIngredientFacade() {
        super(VirtualProductIngredient.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
        }
        return em;
    }
}
