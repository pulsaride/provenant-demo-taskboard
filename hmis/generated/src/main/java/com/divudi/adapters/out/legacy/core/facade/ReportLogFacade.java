package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.report.ReportLog;
import jakarta.persistence.EntityManager;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class ReportLogFacade extends AbstractFacade<ReportLog> {

    public ReportLogFacade() {
        super(ReportLog.class);
    }

    // TODO(persistence_unit_not_carried: hmisAuditPU)
    private EntityManager entityManager;

    // TODO(persistence_unit_not_carried: hmisAuditPU)
    @Override
    protected EntityManager getEntityManager() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getEntityManager — see lower::lir's module docs");
    }
}
