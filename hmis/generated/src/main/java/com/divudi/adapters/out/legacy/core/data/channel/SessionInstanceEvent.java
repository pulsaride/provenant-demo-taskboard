package com.divudi.adapters.out.legacy.core.data.channel;

import com.divudi.core.entity.channel.SessionInstance;

// TODO(legacy_superclass_dropped: DefaultScheduleEvent)
public class SessionInstanceEvent {

    public SessionInstanceEvent() {
        // TODO(body: constructor_body_unsupported:extends_legacy_framework)
        throw new com.divudi.domain.provenant.engine.EngineStubException("not implemented");
    }

    private SessionInstance sessionInstance;

    public SessionInstance getSessionInstance() {
        return sessionInstance;
    }

    public void setSessionInstance(SessionInstance sessionInstance) {
        this.sessionInstance = sessionInstance;
    }

    public static final class Builder {

        public Builder() {
        }
        private SessionInstance sessionInstance;

        public Builder sessionInstance(SessionInstance sessionInstance) {
            this.sessionInstance = sessionInstance;
            return this;
        }

        public SessionInstanceEvent build() {
            SessionInstanceEvent event = new SessionInstanceEvent();
            event.setSessionInstance(sessionInstance);
            return event;
        }
    }
}
