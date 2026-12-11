package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.domain.core.data.OtpChannel;
import com.divudi.domain.core.data.OtpPurpose;
import com.divudi.core.entity.OtpCode;
import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;
import jakarta.persistence.TemporalType;
import java.util.Date;
import java.util.List;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class OtpCodeFacade extends AbstractFacade<OtpCode> {

    public OtpCodeFacade() {
        super(OtpCode.class);
    }

    @PersistenceContext
    private EntityManager em;

    @Override
    protected EntityManager getEntityManager() {
        return em;
    }

    public OtpCode findForUpdate(Long id) {
        if (id == null) {
            return null;
        }
        return em.find(OtpCode.class, id, LockModeType.PESSIMISTIC_WRITE);
    }

    public Long findLatestActiveId(Long webUserId, OtpPurpose purpose) {
        List<Long> ids = em.createQuery("select o.id from OtpCode o"
                + " where o.webUser.id=:uid and o.purpose=:p"
                + " and o.consumedAt is null and o.invalidatedAt is null"
                + " order by o.id desc", Long.class)
                .setParameter("uid", webUserId)
                .setParameter("p", purpose)
                .setMaxResults(1)
                .getResultList();
        return ids.isEmpty() ? null : ids.get(0);
    }

    public List<OtpCode> findActive(Long webUserId, OtpPurpose purpose) {
        return em.createQuery("select o from OtpCode o"
                + " where o.webUser.id=:uid and o.purpose=:p"
                + " and o.consumedAt is null and o.invalidatedAt is null", OtpCode.class)
                .setParameter("uid", webUserId)
                .setParameter("p", purpose)
                .getResultList();
    }

    public List<Date> findCreatedTimesSince(Long webUserId, Date since) {
        return em.createQuery("select o.createdAt from OtpCode o"
                + " where o.webUser.id=:uid and o.createdAt>=:since"
                + " order by o.createdAt", Date.class)
                .setParameter("uid", webUserId)
                .setParameter("since", since, TemporalType.TIMESTAMP)
                .getResultList();
    }

    public Long countByChannelSince(OtpChannel channel, Date since) {
        return em.createQuery("select count(o) from OtpCode o"
                + " where o.channel=:c and o.createdAt>=:since", Long.class)
                .setParameter("c", channel)
                .setParameter("since", since, TemporalType.TIMESTAMP)
                .getSingleResult();
    }

    public int deleteCreatedBefore(Date before) {
        return em.createQuery("delete from OtpCode o where o.createdAt < :before").setParameter("before", before, TemporalType.TIMESTAMP).executeUpdate();
    }
}
