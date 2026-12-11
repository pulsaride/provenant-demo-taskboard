package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.hr.StaffLeaveEntitle;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class StaffLeaveEntitleFacade extends AbstractFacade<StaffLeaveEntitle> {

    public StaffLeaveEntitleFacade() {
        super(StaffLeaveEntitle.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        return em;
    }
}
