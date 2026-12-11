package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.hr.StaffEmployeeStatus;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class StaffEmployeeStatusFacade extends AbstractFacade<StaffEmployeeStatus> {

    public StaffEmployeeStatusFacade() {
        super(StaffEmployeeStatus.class);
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
