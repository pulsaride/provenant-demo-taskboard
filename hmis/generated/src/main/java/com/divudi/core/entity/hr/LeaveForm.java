package com.divudi.core.entity.hr;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.domain.core.data.hr.LeaveType;
import jakarta.persistence.EnumType;
import jakarta.persistence.TemporalType;
import java.util.Date;

@Entity
public class LeaveForm extends HrForm {

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date requestedDate;

    @ManyToOne
    private Shift shift;

    private double numberOfLeave;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date fromDate;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    Date toDate;

    @Enumerated(value = EnumType.STRING)
    LeaveType leaveType;

    public Date getFromDate() {
        return fromDate;
    }

    public void setFromDate(Date fromDate) {
        this.fromDate = fromDate;
    }

    public Date getToDate() {
        return toDate;
    }

    public void setToDate(Date toDate) {
        this.toDate = toDate;
    }

    public LeaveType getLeaveType() {
        return leaveType;
    }

    public void setLeaveType(LeaveType leaveType) {
        this.leaveType = leaveType;
    }

    public Date getRequestedDate() {
        return requestedDate;
    }

    public void setRequestedDate(Date requestedDate) {
        this.requestedDate = requestedDate;
    }

    public Shift getShift() {
        return shift;
    }

    public void setShift(Shift shift) {
        this.shift = shift;
    }

    public double getNumberOfLeave() {
        return numberOfLeave;
    }

    public void setNumberOfLeave(double numberOfLeave) {
        this.numberOfLeave = numberOfLeave;
    }
}
