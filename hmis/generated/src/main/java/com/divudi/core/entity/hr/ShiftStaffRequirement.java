package com.divudi.core.entity.hr;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

import jakarta.persistence.FetchType;
import jakarta.persistence.GenerationType;
import jakarta.persistence.TableGenerator;
import java.io.Serializable;

@Entity
@Table(name = "SHIFTSTAFFREQUIREMENT")
public class ShiftStaffRequirement implements Serializable {

    public ShiftStaffRequirement() {
        this.mondayCount = 0;
        this.tuesdayCount = 0;
        this.wednesdayCount = 0;
        this.thursdayCount = 0;
        this.fridayCount = 0;
        this.saturdayCount = 0;
        this.sundayCount = 0;
        this.poyaDayCount = 0;
        this.publicHolidayCount = 0;
        this.mercantileHolidayCount = 0;
    }

    private static final long serialVersionUID = 1L;

    @Id
    @TableGenerator(name = "SEQ_GEN", table = "SEQUENCE", pkColumnName = "SEQ_NAME", valueColumnName = "SEQ_COUNT", pkColumnValue = "SEQ_GEN", initialValue = 0, allocationSize = 50)
    @GeneratedValue(strategy = GenerationType.TABLE, generator = "SEQ_GEN")
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "shift_id", unique = true)
    private Shift shift;

    private Integer mondayCount;

    private Integer tuesdayCount;

    private Integer wednesdayCount;

    private Integer thursdayCount;

    private Integer fridayCount;

    private Integer saturdayCount;

    private Integer sundayCount;

    private Integer poyaDayCount;

    private Integer publicHolidayCount;

    private Integer mercantileHolidayCount;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Shift getShift() {
        return shift;
    }

    public void setShift(Shift shift) {
        this.shift = shift;
    }

    public Integer getMondayCount() {
        return mondayCount;
    }

    public void setMondayCount(Integer mondayCount) {
        this.mondayCount = mondayCount;
    }

    public Integer getTuesdayCount() {
        return tuesdayCount;
    }

    public void setTuesdayCount(Integer tuesdayCount) {
        this.tuesdayCount = tuesdayCount;
    }

    public Integer getWednesdayCount() {
        return wednesdayCount;
    }

    public void setWednesdayCount(Integer wednesdayCount) {
        this.wednesdayCount = wednesdayCount;
    }

    public Integer getThursdayCount() {
        return thursdayCount;
    }

    public void setThursdayCount(Integer thursdayCount) {
        this.thursdayCount = thursdayCount;
    }

    public Integer getFridayCount() {
        return fridayCount;
    }

    public void setFridayCount(Integer fridayCount) {
        this.fridayCount = fridayCount;
    }

    public Integer getSaturdayCount() {
        return saturdayCount;
    }

    public void setSaturdayCount(Integer saturdayCount) {
        this.saturdayCount = saturdayCount;
    }

    public Integer getSundayCount() {
        return sundayCount;
    }

    public void setSundayCount(Integer sundayCount) {
        this.sundayCount = sundayCount;
    }

    public Integer getPoyaDayCount() {
        return poyaDayCount;
    }

    public void setPoyaDayCount(Integer poyaDayCount) {
        this.poyaDayCount = poyaDayCount;
    }

    public Integer getPublicHolidayCount() {
        return publicHolidayCount;
    }

    public void setPublicHolidayCount(Integer publicHolidayCount) {
        this.publicHolidayCount = publicHolidayCount;
    }

    public Integer getMercantileHolidayCount() {
        return mercantileHolidayCount;
    }

    public void setMercantileHolidayCount(Integer mercantileHolidayCount) {
        this.mercantileHolidayCount = mercantileHolidayCount;
    }
}
