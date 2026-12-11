package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.pharmacy.MeasurementUnit;
import com.divudi.adapters.out.legacy.core.util.JsfUtil;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class MeasurementUnitFacade extends AbstractFacade<MeasurementUnit> {

    public MeasurementUnitFacade() {
        super(MeasurementUnit.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
            JsfUtil.addErrorMessage("null em");
        }
        if (em == null) {
        }
        return em;
    }
}
