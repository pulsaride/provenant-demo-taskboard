package com.divudi.core.entity.channel;

import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.core.entity.ServiceSession;
import com.divudi.core.entity.hr.FingerPrintRecord;
import java.io.Serializable;
import java.util.Date;
import jakarta.persistence.OneToOne;

@Entity
public class ArrivalRecord extends FingerPrintRecord implements Serializable {

    @ManyToOne
    ServiceSession serviceSession;

    @Temporal(value = jakarta.persistence.TemporalType.DATE)
    Date sessionDate;

    @OneToOne // implicit_one_to_one: ArrivalRecord.sessionInstance
    private SessionInstance sessionInstance;

    public ServiceSession getServiceSession() {
        return serviceSession;
    }

    public void setServiceSession(ServiceSession serviceSession) {
        this.serviceSession = serviceSession;
    }

    public Date getSessionDate() {
        return sessionDate;
    }

    public void setSessionDate(Date sessionDate) {
        this.sessionDate = sessionDate;
    }

    public SessionInstance getSessionInstance() {
        return sessionInstance;
    }

    public void setSessionInstance(SessionInstance sessionInstance) {
        this.sessionInstance = sessionInstance;
    }
}
