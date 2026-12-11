package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.PatientEncounter;
import com.divudi.core.entity.WebUser;
import com.google.gson.Gson;
import jakarta.servlet.http.HttpServletRequest;
import java.util.Date;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class AuditService {

    private static final Logger LOGGER = Logger.getLogger(AuditService.class.getName());

    @Autowired
    @Lazy
    AuditEventService auditEventService;

    private final Gson gson = new Gson();

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getExternalContext)
    private String getClientIpAddress() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for getClientIpAddress — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getClientIpAddress)
    public void logAudit(Object before, Object after, WebUser user, String entityType, String eventTrigger) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for logAudit — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getClientIpAddress)
    public void logAudit(Object before, Object after, WebUser user, String entityType, String eventTrigger, Long objectId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for logAudit — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getClientIpAddress)
    public void logAudit(Object before, Object after, WebUser user, String entityType, String eventTrigger, Long objectId, String eventStatus) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for logAudit — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    public void logEncounterAudit(PatientEncounter pe, String eventTrigger, Object before, Object after, WebUser user) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for logEncounterAudit — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:logEncounterAudit)
    public void logEncounterAudit(PatientEncounter pe, String eventTrigger, Object before, Object after, WebUser user, String entityType, Long objectId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for logEncounterAudit — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:getClientIpAddress)
    public void logEncounterAudit(PatientEncounter pe, String eventTrigger, Object before, Object after, WebUser user, String entityType, Long objectId, Long institutionId, Long departmentId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for logEncounterAudit — see lower::lir's module docs");
    }
}
