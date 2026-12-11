package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.AuditEvent;
import com.divudi.adapters.out.legacy.core.facade.AuditEventFacade;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class AuditEventService {

    @Autowired
    @Lazy
    private AuditEventFacade auditEventFacade;

    // TODO(body: ejb_asynchronous_not_mapped)
    // TODO(annotation: Asynchronous, ejb_not_mapped)
    public void saveAuditEvent(AuditEvent auditEvent) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for saveAuditEvent — see lower::lir's module docs");
    }
}
