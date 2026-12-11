package com.divudi.core.entity.channel;

import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;

import com.divudi.core.entity.Fee;
import com.divudi.core.entity.ServiceSession;
import java.io.Serializable;

@Entity
public class SessionFee extends Fee implements Serializable {

    @ManyToOne
    ServiceSession session;

    private static final long serialVersionUID = 1L;

    public ServiceSession getSession() {
        return session;
    }

    public void setSession(ServiceSession session) {
        this.session = session;
    }
}
