package com.divudi.core.entity.hr;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import jakarta.persistence.Transient;

import com.divudi.domain.core.data.hr.Times;
import com.divudi.core.entity.Department;
import com.divudi.core.entity.Form;
import com.divudi.core.entity.Staff;
import jakarta.persistence.EnumType;
import jakarta.persistence.FetchType;
import jakarta.persistence.TemporalType;
import java.io.Serializable;
import java.util.Date;

@Entity
public class HrForm extends Form implements Serializable {

    @ManyToOne
    Staff staff;

    @ManyToOne
    Staff approvedStaff;

    @ManyToOne
    Department department;

    @Temporal(value = TemporalType.TIMESTAMP)
    Date approvedAt;

    @OneToOne(fetch = FetchType.LAZY)
    StaffShift staffShift;

    @Enumerated(value = EnumType.STRING)
    Times times;

    @ManyToOne
    Roster fromRoster;

    @ManyToOne
    Roster toRoster;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date fromTime;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date toTime;

    @Transient
    boolean transFlag;

    public boolean isTransFlag() {
        return transFlag;
    }

    public void setTransFlag(boolean transFlag) {
        this.transFlag = transFlag;
    }

    public Date getFromTime() {
        return fromTime;
    }

    public void setFromTime(Date fromTime) {
        this.fromTime = fromTime;
    }

    public Date getToTime() {
        return toTime;
    }

    public void setToTime(Date toTime) {
        this.toTime = toTime;
    }

    public Times getTimes() {
        return times;
    }

    public void setTimes(Times times) {
        this.times = times;
    }

    public StaffShift getStaffShift() {
        return staffShift;
    }

    public void setStaffShift(StaffShift staffShift) {
        this.staffShift = staffShift;
    }

    public Department getDepartment() {
        return department;
    }

    public void setDepartment(Department department) {
        this.department = department;
    }

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        if (staff == null) {
            return;
        }

        this.staff = staff;
        setFromRoster(staff.getRoster());
    }

    public Roster getFromRoster() {
        return fromRoster;
    }

    public void setFromRoster(Roster fromRoster) {
        this.fromRoster = fromRoster;
    }

    public Roster getToRoster() {
        return toRoster;
    }

    public void setToRoster(Roster toRoster) {
        this.toRoster = toRoster;
    }

    public Staff getApprovedStaff() {
        return approvedStaff;
    }

    public void setApprovedStaff(Staff approvedStaff) {
        this.approvedStaff = approvedStaff;
    }

    public Date getApprovedAt() {
        return approvedAt;
    }

    public void setApprovedAt(Date approvedAt) {
        this.approvedAt = approvedAt;
    }
}
