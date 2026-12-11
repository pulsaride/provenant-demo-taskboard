package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.MedicalPackage;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class MedicalPackageFacade extends AbstractFacade<MedicalPackage> {

    public MedicalPackageFacade() {
        super(MedicalPackage.class);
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
