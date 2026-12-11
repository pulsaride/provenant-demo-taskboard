package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.Speciality;
import java.util.List;

public class SpecialityStaffSession {

    private Speciality speciality;

    private List<StaffSession> staffSessions;

    public Speciality getSpeciality() {
        return speciality;
    }

    public void setSpeciality(Speciality speciality) {
        this.speciality = speciality;
    }

    public List<StaffSession> getStaffSessions() {
        return staffSessions;
    }

    public void setStaffSessions(List<StaffSession> staffSessions) {
        this.staffSessions = staffSessions;
    }
}
