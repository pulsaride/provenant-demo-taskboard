package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.domain.core.data.inward.RoomFacility;
import com.divudi.core.entity.inward.RoomFacilityCharge;
import jakarta.persistence.EntityManager;
import jakarta.persistence.Query;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class RoomFacilityChargeFacade extends AbstractFacade<RoomFacilityCharge> {

    public RoomFacilityChargeFacade() {
        super(RoomFacilityCharge.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
        }
        return em;
    }

    public RoomFacility[] roomFacilityBySql(String sql) {
        Query q = getEntityManager().createQuery(sql);
        return (RoomFacility[]) (q.getSingleResult());
    }
}
