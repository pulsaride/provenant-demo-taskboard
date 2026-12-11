package com.divudi.core.entity.hr;

import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;

import com.divudi.core.entity.Staff;
import jakarta.persistence.TemporalType;
import java.util.Date;

@Entity
public class AmendmentForm extends HrForm {

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date fromDate;

    @Temporal(value = TemporalType.TIMESTAMP)
    private Date toDate;

    @ManyToOne
    private Staff fromStaff;

    @ManyToOne
    private Staff toStaff;

    @ManyToOne
    private StaffShift fromStaffShift;

    @ManyToOne
    StaffShift fromStaffShiftSecond;

    @ManyToOne
    private StaffShift toStaffShift;

    @ManyToOne
    private StaffShift toStaffShiftSecond;

    @ManyToOne
    Shift toShift;

    @ManyToOne
    Shift toShiftSecond;

    public Shift getToShiftSecond() {
        return toShiftSecond;
    }

    public void setToShiftSecond(Shift toShiftSecond) {
        this.toShiftSecond = toShiftSecond;
    }

    public StaffShift getFromStaffShiftSecond() {
        return fromStaffShiftSecond;
    }

    public void setFromStaffShiftSecond(StaffShift fromStaffShiftSecond) {
        this.fromStaffShiftSecond = fromStaffShiftSecond;
    }

    public StaffShift getToStaffShiftSecond() {
        return toStaffShiftSecond;
    }

    public void setToStaffShiftSecond(StaffShift toStaffShiftSecond) {
        this.toStaffShiftSecond = toStaffShiftSecond;
    }

    public Shift getToShift() {
        return toShift;
    }

    public void setToShift(Shift toShift) {
        this.toShift = toShift;
    }

    public Staff getFromStaff() {
        return fromStaff;
    }

    public void setFromStaff(Staff fromStaff) {
        this.fromStaff = fromStaff;
    }

    public Staff getToStaff() {
        return toStaff;
    }

    public void setToStaff(Staff toStaff) {
        this.toStaff = toStaff;
    }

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

    public StaffShift getFromStaffShift() {
        return fromStaffShift;
    }

    public void setFromStaffShift(StaffShift fromStaffShift) {
        this.fromStaffShift = fromStaffShift;
    }

    public StaffShift getToStaffShift() {
        return toStaffShift;
    }

    public void setToStaffShift(StaffShift toStaffShift) {
        this.toStaffShift = toStaffShift;
    }
}
