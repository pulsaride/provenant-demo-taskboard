package com.divudi.adapters.out.legacy.web.filter;

import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.FilterConfig;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.transaction.Status;
import jakarta.transaction.Transaction;
import jakarta.transaction.TransactionManager;
import jakarta.transaction.TransactionSynchronizationRegistry;
import java.io.IOException;
import java.util.concurrent.atomic.AtomicLong;
import java.util.logging.Level;
import java.util.logging.Logger;
import javax.naming.InitialContext;

public class TransactionLeakGuardFilter implements Filter {

    private static final Logger LOGGER = Logger.getLogger(TransactionLeakGuardFilter.class.getName());

    private static final String TSR_JNDI = "java:comp/TransactionSynchronizationRegistry";

    private static final String TM_JNDI = "java:appserver/TransactionManager";

    private static final AtomicLong LEAK_COUNT = new AtomicLong();

    private TransactionSynchronizationRegistry transactionSynchronizationRegistry;

    private TransactionManager transactionManager;

    // TODO(body: retention_unresolved_type_name)
    // TODO(annotation: Override)
    public void init(FilterConfig filterConfig) throws ServletException {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for init — see lower::lir's module docs");
    }

    // TODO(annotation: Override)
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain) throws IOException, ServletException {
        try {
            chain.doFilter(request, response);
        } finally {
            // On an async dispatch the real work continues on another thread after
            // this returns, so a transaction bound here is not yet a leak.
            if (!request.isAsyncStarted()) {
                clearLeakedTransaction(request);
            }
        }
    }

    private void clearLeakedTransaction(ServletRequest request) {
        if (transactionSynchronizationRegistry == null) {
            return;
        }
        try {
            int status = transactionSynchronizationRegistry.getTransactionStatus();
            if (status == Status.STATUS_NO_TRANSACTION) {
                return;
            }

            long count = LEAK_COUNT.incrementAndGet();
            LOGGER.log(Level.SEVERE, "Leaked JTA transaction detected at end of request"
                    + " (status={0}, thread={1}, request={2}, user={3}, totalLeaksSinceDeployment={4})."
                    + " Clearing it so it cannot poison the next request served by this thread.",
                    new Object[]{statusName(status), Thread.currentThread().getName(),
                        describe(request), remoteUser(request), count});

            if (transactionManager == null) {
                LOGGER.severe("No TransactionManager available - the leaked transaction could NOT be cleared."
                        + " Subsequent requests on this thread are likely to fail with"
                        + " a rolled-back client transaction until the domain is restarted.");
                return;
            }

            // suspend() is what actually disassociates the transaction from the
            // thread. rollback() alone would not be enough once it has already
            // completed, and would throw in that state.
            Transaction leaked = transactionManager.suspend();
            if (leaked == null) {
                return;
            }
            int leakedStatus = leaked.getStatus();
            if (leakedStatus == Status.STATUS_ACTIVE || leakedStatus == Status.STATUS_MARKED_ROLLBACK) {
                leaked.rollback();
                LOGGER.log(Level.INFO, "Leaked transaction rolled back (was {0}).", statusName(leakedStatus));
            } else {
                LOGGER.log(Level.INFO, "Leaked transaction was already {0}; detached without rollback.",
                        statusName(leakedStatus));
            }
        } catch (Throwable t) {
            // A guard that breaks responses is worse than the leak it guards against.
            LOGGER.log(Level.SEVERE, "TransactionLeakGuardFilter failed while clearing a leaked transaction", t);
        }
    }

    private String describe(ServletRequest request) {
        if (!(request instanceof HttpServletRequest)) {
            return "non-HTTP request";
        }
        HttpServletRequest http = (HttpServletRequest) request;
        return http.getMethod() + " " + http.getRequestURI();
    }

    private String remoteUser(ServletRequest request) {
        if (!(request instanceof HttpServletRequest)) {
            return "unknown";
        }
        String user = ((HttpServletRequest) request).getRemoteUser();
        return user == null ? "anonymous" : user;
    }

    private String statusName(int status) {
        switch (status) {
            case Status.STATUS_ACTIVE:
                return "ACTIVE";
            case Status.STATUS_MARKED_ROLLBACK:
                return "MARKED_ROLLBACK";
            case Status.STATUS_PREPARED:
                return "PREPARED";
            case Status.STATUS_COMMITTED:
                return "COMMITTED";
            case Status.STATUS_ROLLEDBACK:
                return "ROLLEDBACK";
            case Status.STATUS_UNKNOWN:
                return "UNKNOWN";
            case Status.STATUS_NO_TRANSACTION:
                return "NO_TRANSACTION";
            case Status.STATUS_PREPARING:
                return "PREPARING";
            case Status.STATUS_COMMITTING:
                return "COMMITTING";
            case Status.STATUS_ROLLING_BACK:
                return "ROLLING_BACK";
            default:
                return "status-" + status;
        }
    }

    // TODO(annotation: Override)
    public void destroy() {
    }
}
