package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.clinical.ClinicalEntity;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ClinicalEntityFacade extends AbstractFacade<ClinicalEntity> {

    public ClinicalEntityFacade() {
        super(ClinicalEntity.class);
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
