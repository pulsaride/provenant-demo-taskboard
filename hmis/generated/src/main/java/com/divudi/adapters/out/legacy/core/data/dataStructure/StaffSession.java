package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.ServiceSession;
import com.divudi.core.entity.Staff;
import java.util.List;

public class StaffSession {

    private Staff staff;

    private List<ServiceSession> serviceSession;

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public List<ServiceSession> getServiceSession() {
        return serviceSession;
    }

    public void setServiceSession(List<ServiceSession> serviceSession) {
        this.serviceSession = serviceSession;
    }
}
