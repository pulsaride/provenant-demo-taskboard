package com.divudi.adapters.out.legacy.core.util;

import com.divudi.core.entity.channel.SessionInstance;
import java.util.concurrent.locks.ReentrantLock;

// TODO(initializer_block_not_emitted: com.divudi.core.util.SessionBookingLock)
public final class SessionBookingLock {

    private SessionBookingLock() {
    }

    private static final ReentrantLock[] LOCKS = new ReentrantLock[64];

    public static Hold acquire(SessionInstance sessionInstance) {
        Long id = sessionInstance == null ? null : sessionInstance.getId();
        return acquire(id);
    }

    public static Hold acquire(Long sessionInstanceId) {
        long key = sessionInstanceId == null ? 0L : sessionInstanceId;
        ReentrantLock lock = LOCKS[(int) Math.floorMod(key, (long) LOCKS.length)];
        lock.lock();
        return new Hold(lock);
    }

    public static final class Hold implements AutoCloseable {

        private Hold(ReentrantLock lock) {
            this.lock = lock;
        }
        private final ReentrantLock lock;

        // TODO(annotation: Override)
        public void close() {
            lock.unlock();
        }
    }
}
