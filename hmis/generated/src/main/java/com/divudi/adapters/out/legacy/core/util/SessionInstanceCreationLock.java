package com.divudi.adapters.out.legacy.core.util;

import java.util.concurrent.locks.ReentrantLock;

// TODO(initializer_block_not_emitted: com.divudi.core.util.SessionInstanceCreationLock)
public final class SessionInstanceCreationLock {

    private SessionInstanceCreationLock() {
    }

    private static final ReentrantLock[] LOCKS = new ReentrantLock[64];

    public static Hold acquire(Long serviceSessionId) {
        long key = serviceSessionId == null ? 0L : serviceSessionId;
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
