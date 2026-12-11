package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.hr.Shift;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

public class DateGroup implements Serializable {

    public DateGroup() {
    }

    public DateGroup(Date date) {
        this.date = date;
    }

    private Date date;

    private List<ShiftGroup> shiftGroups = new ArrayList<>();

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public List<ShiftGroup> getShiftGroups() {
        return shiftGroups;
    }

    public void setShiftGroups(List<ShiftGroup> shiftGroups) {
        this.shiftGroups = shiftGroups;
    }

    public static class ShiftGroup implements Serializable {

        public ShiftGroup() {
        }

        public ShiftGroup(Shift shift, String shiftName, RosterCell cell) {
            this.shift = shift;
            this.shiftName = shiftName;
            this.cell = cell;
        }
        private Shift shift;
        private String shiftName;
        private RosterCell cell;

        public Shift getShift() {
            return shift;
        }

        public void setShift(Shift shift) {
            this.shift = shift;
        }

        public String getShiftName() {
            return shiftName;
        }

        public void setShiftName(String shiftName) {
            this.shiftName = shiftName;
        }

        public RosterCell getCell() {
            return cell;
        }

        public void setCell(RosterCell cell) {
            this.cell = cell;
        }
    }
}
