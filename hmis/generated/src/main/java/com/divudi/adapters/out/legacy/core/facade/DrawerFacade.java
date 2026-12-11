package com.divudi.adapters.out.legacy.core.facade;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.PersistenceContext;

import com.divudi.core.entity.cashTransaction.Drawer;
import com.divudi.domain.service.DrawerBusyException;
import jakarta.persistence.EntityManager;
import jakarta.persistence.LockModeType;
import jakarta.persistence.LockTimeoutException;
import jakarta.persistence.PersistenceException;
import jakarta.persistence.PessimisticLockException;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class DrawerFacade extends AbstractFacade<Drawer> {

    public DrawerFacade() {
        super(Drawer.class);
    }

    @PersistenceContext
    private EntityManager em;

    private static final int LOCK_TIMEOUT_HINT_MS = 10000;

    private static final int MYSQL_LOCK_WAIT_TIMEOUT = 1205;

    private static final int MYSQL_DEADLOCK = 1213;

    @Override
    protected EntityManager getEntityManager() {
        if (em == null) {
        }
        return em;
    }

    public Drawer findForUpdate(Long id) {
        if (id == null) {
            return null;
        }
        Map<String, Object> hints = new HashMap<>();
        hints.put("javax.persistence.lock.timeout", LOCK_TIMEOUT_HINT_MS);
        try {
            return em.find(Drawer.class, id, LockModeType.PESSIMISTIC_WRITE, hints);
        } catch (PessimisticLockException | LockTimeoutException e) {
            throw drawerBusy();
        } catch (PersistenceException e) {
            if (isLockWaitFailure(e)) {
                throw drawerBusy();
            }
            throw e;
        }
    }

    private static DrawerBusyException drawerBusy() {
        return new DrawerBusyException("The cash drawer is being updated by another transaction. Please try again.");
    }

    static boolean isLockWaitFailure(Throwable t) {
        for (Throwable c = t; c != null; c = c.getCause() == c ? null : c.getCause()) {
            if (c instanceof SQLException) {
                int code = ((SQLException) c).getErrorCode();
                if (code == MYSQL_LOCK_WAIT_TIMEOUT || code == MYSQL_DEADLOCK) {
                    return true;
                }
            }
            String msg = c.getMessage();
            if (msg != null && (msg.contains("Lock wait timeout exceeded") || msg.contains("Deadlock found"))) {
                return true;
            }
        }
        return false;
    }
}
