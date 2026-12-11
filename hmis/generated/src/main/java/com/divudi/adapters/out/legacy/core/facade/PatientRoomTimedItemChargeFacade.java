package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.inward.PatientRoomTimedItemCharge;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class PatientRoomTimedItemChargeFacade extends AbstractFacade<PatientRoomTimedItemCharge> {

    public PatientRoomTimedItemChargeFacade() {
        super(PatientRoomTimedItemCharge.class);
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
