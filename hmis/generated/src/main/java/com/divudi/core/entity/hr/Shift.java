package com.divudi.core.entity.hr;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import jakarta.persistence.Transient;

import com.divudi.domain.core.data.hr.DayType;
import com.divudi.core.entity.WebUser;
import jakarta.persistence.CascadeType;
import jakarta.persistence.EnumType;
import jakarta.persistence.FetchType;
import jakarta.persistence.GenerationType;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;

@Entity
public class Shift implements Serializable {

    public Shift() {
    }

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @ManyToOne
    private Roster roster;

    @OneToOne
    private ShiftPreference shiftPreference;

    private int shiftOrder;

    @OneToMany(mappedBy = "shift", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<StaffShift> staffShifts = new ArrayList<>();

    @ManyToOne
    private Shift shift;

    @Enumerated(value = EnumType.STRING)
    private DayType dayType;

    @Temporal(value = jakarta.persistence.TemporalType.TIME)
    private Date startingTime;

    @Temporal(value = jakarta.persistence.TemporalType.TIME)
    private Date endingTime;

    private boolean grouped;

    private int repeatedDay;

    private boolean dayOff;

    @Transient
    private double durationHour;

    @Transient
    private double durationMin;

    double shiftDuration;

    double leaveHourFull;

    double leaveHourHalf;

    @ManyToOne
    private WebUser creater;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date createdAt;

    private boolean retired;

    @ManyToOne
    private WebUser retirer;

    @Temporal(value = jakarta.persistence.TemporalType.TIMESTAMP)
    private Date retiredAt;

    private String retireComments;

    @ManyToOne
    private Shift previousShift;

    @ManyToOne
    private Shift nextShift;

    boolean halfShift;

    boolean firstShift;

    boolean lastShift;

    private boolean hideShift;

    @OneToOne(mappedBy = "shift", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private ShiftStaffRequirement staffRequirement;

    public boolean isFirstShift() {
        return firstShift;
    }

    public void setFirstShift(boolean firstShift) {
        this.firstShift = firstShift;
    }

    public boolean isLastShift() {
        return lastShift;
    }

    public void setLastShift(boolean lastShift) {
        this.lastShift = lastShift;
    }

    public boolean isHalfShift() {
        return halfShift;
    }

    public void setHalfShift(boolean halfShift) {
        this.halfShift = halfShift;
    }

    public double getLeaveHourFull() {
        return leaveHourFull;
    }

    public void setLeaveHourFull(double leaveHourFull) {
        this.leaveHourFull = leaveHourFull;
    }

    public double getLeaveHourHalf() {
        return leaveHourHalf;
    }

    public void setLeaveHourHalf(double leaveHourHalf) {
        this.leaveHourHalf = leaveHourHalf;
    }

    public double getShiftDuration() {
        return shiftDuration;
    }

    public void setShiftDuration(double shiftDuration) {
        this.shiftDuration = shiftDuration;
    }

    public Shift getPreviousShift() {
        return previousShift;
    }

    public void setPreviousShift(Shift previousShift) {
        this.previousShift = previousShift;
    }

    public Shift getNextShift() {
        return nextShift;
    }

    public void setNextShift(Shift nextShift) {
        this.nextShift = nextShift;
    }

    public double getDurationHour() {
        if ((getStartingTime() == null) && (getEndingTime() == null)) {
            return 0;
        }
        Calendar cal = Calendar.getInstance();
        cal.setTime(getStartingTime());
        int sHour = cal.get(Calendar.HOUR_OF_DAY);
        cal.setTime(getEndingTime());
        int eHour = cal.get(Calendar.HOUR_OF_DAY);
        durationHour = (getEndingTime().getTime() - getStartingTime().getTime()) / ((1000 * 60) * 60);
        if (sHour > eHour) {
            durationHour = durationHour + 24;
        }
        durationHour = Math.floor(durationHour);
        return durationHour;
    }

    public double getDurationMin() {
        if ((getStartingTime() == null) || (getEndingTime() == null)) {
            return 0;
        }
        Calendar cal = Calendar.getInstance();
        cal.setTime(getStartingTime());
        int sHour = cal.get(Calendar.HOUR_OF_DAY);
        cal.setTime(getEndingTime());
        int eHour = cal.get(Calendar.HOUR_OF_DAY);
        durationMin = (getEndingTime().getTime() - getStartingTime().getTime()) / (1000 * 60);
        if (sHour > eHour) {
            durationMin = durationMin + (24 * 60);
        }
        durationMin = Math.floor(durationMin);
        return durationMin;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ShiftStaffRequirement getStaffRequirement() {
        return staffRequirement;
    }

    public ShiftStaffRequirement getOrCreateStaffRequirement() {
        if (staffRequirement == null) {
            staffRequirement = new ShiftStaffRequirement();
            staffRequirement.setShift(this);
        }
        return staffRequirement;
    }

    public void setStaffRequirement(ShiftStaffRequirement staffRequirement) {
        if ((this.staffRequirement != null) && (this.staffRequirement != staffRequirement)) {
            this.staffRequirement.setShift(null);
        }
        this.staffRequirement = staffRequirement;
        if (this.staffRequirement != null) {
            this.staffRequirement.setShift(this);
        }
    }

    @Override
    public int hashCode() {
        int hash = 0;
        hash += (id != null ? id.hashCode() : 0);
        return hash;
    }

    @Override
    public boolean equals(Object object) {
        if (!(object instanceof Shift)) {
            return false;
        }
        Shift other = (Shift) object;
        if ((this.id == null && other.id != null) || (this.id != null && !this.id.equals(other.id))) {
            return false;
        }
        return true;
    }

    @Override
    public String toString() {
        return ("com.divudi.core.entity.hr.Shift[ id=" + id) + " ]";
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Roster getRoster() {
        return roster;
    }

    public void setRoster(Roster roster) {
        this.roster = roster;
    }

    public ShiftPreference getShiftPreference() {
        return shiftPreference;
    }

    public void setShiftPreference(ShiftPreference shiftPreference) {
        this.shiftPreference = shiftPreference;
    }

    public WebUser getCreater() {
        return creater;
    }

    public void setCreater(WebUser creater) {
        this.creater = creater;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public boolean isRetired() {
        return retired;
    }

    public void setRetired(boolean retired) {
        this.retired = retired;
    }

    public WebUser getRetirer() {
        return retirer;
    }

    public void setRetirer(WebUser retirer) {
        this.retirer = retirer;
    }

    public Date getRetiredAt() {
        return retiredAt;
    }

    public void setRetiredAt(Date retiredAt) {
        this.retiredAt = retiredAt;
    }

    public String getRetireComments() {
        return retireComments;
    }

    public void setRetireComments(String retireComments) {
        this.retireComments = retireComments;
    }

    // TODO(annotation: XmlTransient)
    public List<StaffShift> getStaffShifts() {
        return staffShifts;
    }

    public void setStaffShifts(List<StaffShift> staffShifts) {
        this.staffShifts = staffShifts;
    }

    public Shift getShift() {
        return shift;
    }

    public void setShift(Shift shift) {
        this.shift = shift;
    }

    public DayType getDayType() {
        return dayType;
    }

    public void setDayType(DayType dayType) {
        this.dayType = dayType;
    }

    public Date getStartingTime() {
        return startingTime;
    }

    public void setStartingTime(Date startingTime) {
        this.startingTime = startingTime;
    }

    public Date getEndingTime() {
        return endingTime;
    }

    public void setEndingTime(Date endingTime) {
        this.endingTime = endingTime;
    }

    public boolean isGrouped() {
        return grouped;
    }

    public void setGrouped(boolean grouped) {
        this.grouped = grouped;
    }

    public int getRepeatedDay() {
        return repeatedDay;
    }

    public void setRepeatedDay(int repeatedDay) {
        this.repeatedDay = repeatedDay;
    }

    public boolean isDayOff() {
        return dayOff;
    }

    public void setDayOff(boolean dayOff) {
        this.dayOff = dayOff;
    }

    public int getShiftOrder() {
        return shiftOrder;
    }

    public void setShiftOrder(int shiftOrder) {
        this.shiftOrder = shiftOrder;
    }

    public boolean isHideShift() {
        return hideShift;
    }

    public void setHideShift(boolean hideShift) {
        this.hideShift = hideShift;
    }
}
