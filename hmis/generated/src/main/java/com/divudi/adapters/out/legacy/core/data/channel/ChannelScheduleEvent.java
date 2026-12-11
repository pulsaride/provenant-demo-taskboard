package com.divudi.adapters.out.legacy.core.data.channel;

import com.divudi.core.entity.ServiceSession;
import com.divudi.core.entity.channel.SessionInstance;

// TODO(legacy_superclass_dropped: DefaultScheduleEvent)
public class ChannelScheduleEvent {

    ServiceSession serviceSession;

    private SessionInstance sessionInstance;

    public ServiceSession getServiceSession() {
        return serviceSession;
    }

    public void setServiceSession(ServiceSession serviceSession) {
        this.serviceSession = serviceSession;
    }

    public SessionInstance getSessionInstance() {
        return sessionInstance;
    }

    public void setSessionInstance(SessionInstance sessionInstance) {
        this.sessionInstance = sessionInstance;
    }
}
