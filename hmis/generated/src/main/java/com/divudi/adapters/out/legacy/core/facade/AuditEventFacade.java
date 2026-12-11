package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.AuditEvent;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRES_NEW)
public class AuditEventFacade extends AbstractFacade<AuditEvent> {

    public AuditEventFacade() {
        super(AuditEvent.class);
    }

    // TODO(persistence_unit_not_carried: hmisAuditPU)
    private EntityManager em;

    // TODO(persistence_unit_not_carried: hmisAuditPU)
    @Override
    protected EntityManager getEntityManager() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getEntityManager — see lower::lir's module docs");
    }

    @Override
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void create(AuditEvent entity) {
        super.create(entity);
    }

    @Override
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void edit(AuditEvent entity) {
        super.edit(entity);
    }
}
