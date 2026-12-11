package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.data.InstitutionType;
import com.divudi.core.entity.AuditEvent;
import com.divudi.core.entity.Institution;
import com.google.gson.Gson;
import jakarta.persistence.EntityManager;
import jakarta.persistence.FlushModeType;
import jakarta.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class InstitutionFacade extends AbstractFacade<Institution> {

    public InstitutionFacade() {
        super(Institution.class);
    }

    private static final Logger LOGGER = Logger.getLogger(InstitutionFacade.class.getName());

    private static final double TOLERANCE = 0.005;

    @PersistenceContext
    private EntityManager em;

    @Autowired
    @Lazy
    private AuditEventFacade auditEventFacade;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
        }
        return em;
    }

    public Institution findDefaultInstitution() {
        Institution flagged = findFirstByJpql("select i from Institution i where i.defaultInstitution=true and i.retired=false order by i.id asc");
        if (flagged != null) {
            return flagged;
        }
        return findFirstByJpql("select i from Institution i where i.retired=false order by i.id asc");
    }

    // TODO(body: retention_calls_stubbed_member:edit)
    public void clearDefaultInstitutionExceptFor(Long id) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for clearDefaultInstitutionExceptFor — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:protectBalanceAndAuditFinancialChanges)
    @Override
    public void edit(Institution entity) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for edit — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:protectBalanceAndAuditFinancialChanges)
    @Override
    public void editAndFlush(Institution entity) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for editAndFlush — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:protectBalanceAndAuditFinancialChanges)
    @Override
    public void editAndCommit(Institution entity) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for editAndCommit — see lower::lir's module docs");
    }

    public void editCcBalanceAndCommit(Institution collectingCentre) {
        super.editAndCommit(collectingCentre);
    }

    public void updateBalance(Institution institution, double newBalance) {
        if (institution == null || institution.getId() == null) {
            return;
        }
        getEntityManager().createQuery("update Institution i set i.ballance=:balance where i.id=:id")
                .setParameter("balance", newBalance)
                .setParameter("id", institution.getId())
                // Evict only this Institution below instead of invalidating every cached one.
                .setHint("eclipselink.cache-usage", "NoCache")
                .executeUpdate();
        institution.setBallance(newBalance);
        getEntityManager().getEntityManagerFactory().getCache().evict(Institution.class, institution.getId());
    }

    public double[] adjustBalance(Institution institution, double delta) {
        if (institution == null || institution.getId() == null) {
            return null;
        }
        getEntityManager().createQuery("update Institution i set i.ballance=coalesce(i.ballance, 0)+:delta where i.id=:id")
                .setParameter("delta", delta)
                .setParameter("id", institution.getId())
                .setHint("eclipselink.cache-usage", "NoCache")
                .executeUpdate();
        Double after = getEntityManager().createQuery(
                "select i.ballance from Institution i where i.id=:id", Double.class)
                .setParameter("id", institution.getId())
                .getSingleResult();
        double balanceAfter = after == null ? 0.0 : after;
        institution.setBallance(balanceAfter);
        getEntityManager().getEntityManagerFactory().getCache().evict(Institution.class, institution.getId());
        return new double[]{balanceAfter - delta, balanceAfter};
    }

    // TODO(body: retention_calls_stubbed_member:addRequestDetails)
    private void protectBalanceAndAuditFinancialChanges(Institution entity, String operation) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for protectBalanceAndAuditFinancialChanges — see lower::lir's module docs");
    }

    // TODO(body: retention_legacy_framework_type:ui_side_effect_not_carried:getApplication)
    private void addRequestDetails(AuditEvent audit) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for addRequestDetails — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_type_name)
    private String findCaller() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for findCaller — see lower::lir's module docs");
    }
}
