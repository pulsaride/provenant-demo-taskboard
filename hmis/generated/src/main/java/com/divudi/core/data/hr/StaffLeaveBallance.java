package com.divudi.core.data.hr;

import com.divudi.core.entity.Staff;
import com.divudi.domain.core.data.hr.LeaveType;

public class StaffLeaveBallance {

    public StaffLeaveBallance(Staff staff, LeaveType leaveType, Double count) {
        this.staff = staff;
        this.leaveType = leaveType;
        this.count = count;
    }

    Staff staff;

    LeaveType leaveType;

    Double count;

    public Staff getStaff() {
        return staff;
    }

    public void setStaff(Staff staff) {
        this.staff = staff;
    }

    public LeaveType getLeaveType() {
        return leaveType;
    }

    public void setLeaveType(LeaveType leaveType) {
        this.leaveType = leaveType;
    }

    public Double getCount() {
        return count;
    }

    public void setCount(Double count) {
        this.count = count;
    }
}
