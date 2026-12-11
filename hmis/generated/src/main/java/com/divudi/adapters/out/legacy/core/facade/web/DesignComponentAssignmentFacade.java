package com.divudi.adapters.out.legacy.core.facade.web;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.web.DesignComponentAssignment;
import com.divudi.adapters.out.legacy.core.facade.AbstractFacade;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class DesignComponentAssignmentFacade extends AbstractFacade<DesignComponentAssignment> {

    public DesignComponentAssignmentFacade() {
        super(DesignComponentAssignment.class);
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
