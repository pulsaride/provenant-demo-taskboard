package com.divudi.adapters.out.legacy.core.data.dataStructure;

import com.divudi.core.entity.Staff;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

public class RosterCell implements Serializable {

    public RosterCell() {
        this.assignedStaff = new ArrayList<>();
    }

    private Date date;

    private int requiredCount;

    private List<Staff> assignedStaff;

    private boolean understaffed;

    private String dayType;

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public int getRequiredCount() {
        return requiredCount;
    }

    public void setRequiredCount(int requiredCount) {
        this.requiredCount = requiredCount;
    }

    public List<Staff> getAssignedStaff() {
        return assignedStaff;
    }

    public void setAssignedStaff(List<Staff> assignedStaff) {
        this.assignedStaff = assignedStaff != null ? assignedStaff : new ArrayList<>();
    }

    public boolean isUnderstaffed() {
        return assignedStaff.size() < requiredCount;
    }

    public void setUnderstaffed(boolean understaffed) {
        this.understaffed = understaffed;
    }

    public String getDayType() {
        return dayType;
    }

    public void setDayType(String dayType) {
        this.dayType = dayType;
    }

    public String getStaffNames() {
        if (assignedStaff == null || assignedStaff.isEmpty()) {
            return "";
        }
        StringBuilder sb = new StringBuilder();
        for (Staff s : assignedStaff) {
            if (s == null || s.getPerson() == null || s.getPerson().getName() == null) {
                continue;
            }
            if (sb.length() > 0) {
                sb.append(", ");
            }
            sb.append(s.getPerson().getName());
        }
        return sb.toString();
    }
}
