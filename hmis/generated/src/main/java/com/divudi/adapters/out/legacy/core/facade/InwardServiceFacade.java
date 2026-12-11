package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.inward.InwardService;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class InwardServiceFacade extends AbstractFacade<InwardService> {

    public InwardServiceFacade() {
        super(InwardService.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
            JsfUtil.addErrorMessage("Null em");
        }
        if (em == null) {
        }
        return em;
    }
}
