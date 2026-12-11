package com.divudi.adapters.out.legacy.ejb;

import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.core.entity.PatientEncounter;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.locks.ReentrantLock;
import java.util.function.Supplier;

// TODO(field: ejb_context_escapes: sessionContext)
// TODO(field: jndi_resource_not_carried: transactionRegistry)
@Component
@Transactional(propagation = Propagation.REQUIRED)
public class FinalBillLockBean {

    private final ConcurrentHashMap<String, ReentrantLock> lockMap = new ConcurrentHashMap<>();

    // TODO(body: retention_calls_stubbed_member:sessionContext)
    @Transactional(propagation = Propagation.SUPPORTS)
    public <T> T withFinalBillVersionLock(PatientEncounter pe, Supplier<T> action) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for withFinalBillVersionLock — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:sessionContext)
    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    public <T> T lockAndRunInNewTransaction(PatientEncounter pe, Supplier<T> action) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for lockAndRunInNewTransaction — see lower::lir's module docs");
    }

    // TODO(body: body_reaches_dropped_member:transactionRegistry)
    private boolean isTransactionActive() {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for isTransactionActive — see lower::lir's module docs");
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public <T> T executeInNewTransaction(Supplier<T> action) {
        return action.get();
    }

    // TODO(body: retention_calls_stubbed_member:withFinalBillVersionLock)
    @Transactional(propagation = Propagation.SUPPORTS)
    public void withFinalBillVersionLock(PatientEncounter pe, Runnable action) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for withFinalBillVersionLock — see lower::lir's module docs");
    }

    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    public <T> T withFinalBillVersionLockOutsideTransaction(PatientEncounter pe, Supplier<T> action) {
        String lockKey = "finalBillVersionSerial-" + pe.getId();
        ReentrantLock lock = lockMap.computeIfAbsent(lockKey, k -> new ReentrantLock());
        lock.lock();
        try {
            return action.get();
        } finally {
            lock.unlock();
        }
    }

    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    public void withFinalBillVersionLockOutsideTransaction(PatientEncounter pe, Runnable action) {
        withFinalBillVersionLockOutsideTransaction(pe, () -> {
            action.run();
            return null;
        });
    }
}
