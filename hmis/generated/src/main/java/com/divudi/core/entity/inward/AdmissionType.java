package com.divudi.core.entity.inward;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.ManyToOne;

import com.divudi.domain.core.data.inward.AdmissionTypeEnum;
import com.divudi.core.entity.Category;
import jakarta.persistence.EnumType;
import java.io.Serializable;

@Entity
public class AdmissionType extends Category implements Serializable {

    private static final long serialVersionUID = 1L;

    private double admissionFee = 0.0;

    private boolean inwardPackage;

    boolean roomChargesAllowed;

    @Enumerated(value = EnumType.STRING)
    private AdmissionTypeEnum admissionTypeEnum;

    @ManyToOne
    RoomFacilityCharge roomFacilityCharge;

    int additionToCount;

    private boolean generateSeparateAdmissionNumber;

    private boolean allowToCalculateMargin = true;

    public int getAdditionToCount() {
        return additionToCount;
    }

    public void setAdditionToCount(int additionToCount) {
        this.additionToCount = additionToCount;
    }

    public RoomFacilityCharge getRoomFacilityCharge() {
        return roomFacilityCharge;
    }

    public void setRoomFacilityCharge(RoomFacilityCharge roomFacilityCharge) {
        this.roomFacilityCharge = roomFacilityCharge;
    }

    public boolean isRoomChargesAllowed() {
        return roomChargesAllowed;
    }

    public void setRoomChargesAllowed(boolean roomChargesAllowed) {
        this.roomChargesAllowed = roomChargesAllowed;
    }

    public double getAdmissionFee() {
        return admissionFee;
    }

    public void setAdmissionFee(double admissionFee) {
        this.admissionFee = admissionFee;
    }

    public boolean isInwardPackage() {
        return inwardPackage;
    }

    public void setInwardPackage(boolean inwardPackage) {
        this.inwardPackage = inwardPackage;
    }

    public AdmissionTypeEnum getAdmissionTypeEnum() {
        return admissionTypeEnum;
    }

    public void setAdmissionTypeEnum(AdmissionTypeEnum admissionTypeEnum) {
        this.admissionTypeEnum = admissionTypeEnum;
    }

    public boolean isGenerateSeparateAdmissionNumber() {
        return generateSeparateAdmissionNumber;
    }

    public void setGenerateSeparateAdmissionNumber(boolean generateSeparateAdmissionNumber) {
        this.generateSeparateAdmissionNumber = generateSeparateAdmissionNumber;
    }

    public boolean isAllowToCalculateMargin() {
        return allowToCalculateMargin;
    }

    public void setAllowToCalculateMargin(boolean allowToCalculateMargin) {
        this.allowToCalculateMargin = allowToCalculateMargin;
    }
}
