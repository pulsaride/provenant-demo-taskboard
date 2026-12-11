package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.Service;
import jakarta.persistence.EntityManager;

@org.springframework.stereotype.Service
@Transactional(propagation = Propagation.REQUIRED)
public class ServiceFacade extends AbstractFacade<Service> {

    public ServiceFacade() {
        super(Service.class);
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
