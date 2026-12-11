package com.divudi.adapters.out.legacy.service;

import jakarta.inject.Named;
import jakarta.transaction.Status;
import jakarta.transaction.Synchronization;
import java.io.Serializable;

// TODO(ui_runtime_type_not_carried: omnifaces.push)
// TODO(field: jndi_resource_not_carried: transactionSynchronizationRegistry)
@Named
public class NotificationPushService implements Serializable {

    private static final long serialVersionUID = 1L;

    // TODO(body: retention_calls_stubbed_member:transactionSynchronizationRegistry)
    public void pushToUser(Long userId) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pushToUser — see lower::lir's module docs");
    }

    // TODO(push_send_not_delivered: notifications)
    private void sendNow(Long userId) {
    }
}
