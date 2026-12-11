package com.divudi.core.entity.inward;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;

import com.divudi.domain.core.data.inward.TimedItemDurationUnit;
import com.divudi.core.entity.Fee;
import jakarta.persistence.EnumType;
import java.io.Serializable;

@Entity
public class TimedItemFee extends Fee implements Serializable {

    private double durationHours = 0;

    private double overShootHours = 0;

    private long durationDaysForMoCharge;

    private int sortOrder = 0;

    private boolean repeating = false;

    @Enumerated(value = EnumType.STRING)
    private TimedItemDurationUnit durationUnit;

    public void setDurationHours(Integer durationHours) {
        this.durationHours = durationHours;
    }

    public void setOverShootHours(Integer overShootHours) {
        this.overShootHours = overShootHours;
    }

    public double getDurationHours() {
        return durationHours;
    }

    public void setDurationHours(double durationHours) {
        this.durationHours = durationHours;
    }

    public double getOverShootHours() {
        return overShootHours;
    }

    public void setOverShootHours(double overShootHours) {
        this.overShootHours = overShootHours;
    }

    public long getDurationDaysForMoCharge() {
        return durationDaysForMoCharge;
    }

    public void setDurationDaysForMoCharge(long durationDaysForMoCharge) {
        this.durationDaysForMoCharge = durationDaysForMoCharge;
    }

    public int getSortOrder() {
        return sortOrder;
    }

    public void setSortOrder(int sortOrder) {
        this.sortOrder = sortOrder;
    }

    public boolean isRepeating() {
        return repeating;
    }

    public void setRepeating(boolean repeating) {
        this.repeating = repeating;
    }

    public TimedItemDurationUnit getDurationUnit() {
        return durationUnit == null ? TimedItemDurationUnit.HOUR : durationUnit;
    }

    public void setDurationUnit(TimedItemDurationUnit durationUnit) {
        this.durationUnit = durationUnit;
    }

    // TODO(annotation: Transient, jpa_mixed_access)
    public boolean isOneTime() {
        return getDurationUnit() == TimedItemDurationUnit.ONE_TIME;
    }

    // TODO(annotation: Transient, jpa_mixed_access)
    public double getDurationMinutes() {
        if (isOneTime()) {
            return 0;
        }
        return durationHours * getDurationUnit().getMinutesPerUnit();
    }

    // TODO(annotation: Transient, jpa_mixed_access)
    public double getDurationInHours() {
        return getDurationMinutes() / 60.0;
    }

    // TODO(annotation: Transient, jpa_mixed_access)
    public double getOverShootMinutes() {
        if (isOneTime()) {
            return 0;
        }
        return overShootHours * getDurationUnit().getMinutesPerUnit();
    }
}
