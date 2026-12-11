package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class CacheAdminService {

    @PersistenceContext
    private EntityManager emMain;

    // TODO(persistence_unit_not_carried: hmisAuditPU)
    private EntityManager emAudit;

    // TODO(persistence_unit_not_carried: hmisAuditPU)
    public void clearAll() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearAll — see lower::lir's module docs");
    }

    // TODO(provider_api_not_carried: eclipselink:org.eclipse.persistence.jpa.JpaHelper)
    private void clear(EntityManager em, String puName) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clear — see lower::lir's module docs");
    }
}
