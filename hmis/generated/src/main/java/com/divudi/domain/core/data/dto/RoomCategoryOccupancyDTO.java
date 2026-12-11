package com.divudi.domain.core.data.dto;

import java.io.Serializable;

public class RoomCategoryOccupancyDTO implements Serializable {

    public RoomCategoryOccupancyDTO() {
        this.numberOfRooms = 0L;
        this.numberOfDays = 0L;
        this.totalAvailable = 0L;
        this.patientCategoryDays = 0L;
        this.patientTotalLengthOfStayDays = 0L;
        this.availableRoomDays = 0L;
        this.ratio = 0.0;
        this.patientCategoryDurationRatio = 0.0;
        this.aggregatedRoomUtilizationRatio = 0.0;
        this.ratioCalculationMode = RATIO_MODE_AGGREGATED_ROOM_UTILIZATION;
        this.avg = 0.0;
    }

    public static final String RATIO_MODE_AGGREGATED_ROOM_UTILIZATION = "AGGREGATED_ROOM_UTILIZATION";

    public static final String RATIO_MODE_PATIENT_CATEGORY_DURATION = "PATIENT_CATEGORY_DURATION";

    private Long numberOfRooms;

    private Long numberOfDays;

    private Long totalAvailable;

    private Long patientCategoryDays;

    private Long patientTotalLengthOfStayDays;

    private Long availableRoomDays;

    private Double ratio;

    private Double patientCategoryDurationRatio;

    private Double aggregatedRoomUtilizationRatio;

    private String ratioCalculationMode;

    private Double avg;

    public void addRoomCount(long count) {
        if (numberOfRooms == null) {
            numberOfRooms = 0L;
        }
        numberOfRooms += count;
    }

    public void addDayCount(long count) {
        if (numberOfDays == null) {
            numberOfDays = 0L;
        }
        numberOfDays += count;
    }

    public void addPatientRatioDays(long categoryDays, long totalLengthOfStayDays) {
        if (patientCategoryDays == null) {
            patientCategoryDays = 0L;
        }
        if (patientTotalLengthOfStayDays == null) {
            patientTotalLengthOfStayDays = 0L;
        }
        patientCategoryDays += categoryDays;
        patientTotalLengthOfStayDays += totalLengthOfStayDays;
    }

    public void merge(RoomCategoryOccupancyDTO other) {
        if (other == null) {
            return;
        }
        addRoomCount(other.numberOfRooms != null ? other.numberOfRooms : 0L);
        addDayCount(other.numberOfDays != null ? other.numberOfDays : 0L);
        addPatientRatioDays(
                other.patientCategoryDays != null ? other.patientCategoryDays : 0L,
                other.patientTotalLengthOfStayDays != null ? other.patientTotalLengthOfStayDays : 0L);
        if (other.totalAvailable != null) {
            this.totalAvailable = (this.totalAvailable == null ? 0L : this.totalAvailable) + other.totalAvailable;
        }
    }

    public void calculateDerived() {
        long days = numberOfDays != null ? numberOfDays : 0L;
        long rooms = numberOfRooms != null ? numberOfRooms : 0L;
        long available = totalAvailable != null ? totalAvailable : 0L;

        avg = rooms > 0 ? (double) days / rooms : 0.0;
        availableRoomDays = available;
        aggregatedRoomUtilizationRatio = availableRoomDays > 0 ? (double) days / availableRoomDays : 0.0;
        calculatePatientCategoryDurationRatio();
        ratioCalculationMode = RATIO_MODE_AGGREGATED_ROOM_UTILIZATION;
        ratio = aggregatedRoomUtilizationRatio;
    }

    public void calculateDerived(long daysInPeriod) {
        calculateDerived(daysInPeriod, RATIO_MODE_AGGREGATED_ROOM_UTILIZATION);
    }

    public void calculateDerived(long daysInPeriod, String selectedRatioCalculationMode) {
        long days = numberOfDays != null ? numberOfDays : 0L;
        long rooms = numberOfRooms != null ? numberOfRooms : 0L;
        long available = totalAvailable != null ? totalAvailable : 0L;

        avg = rooms > 0 ? (double) days / rooms : 0.0;
        double denom = (double) available * daysInPeriod;
        availableRoomDays = denom > 0 ? (long) denom : 0L;
        aggregatedRoomUtilizationRatio = denom > 0 ? days / denom : 0.0;
        calculatePatientCategoryDurationRatio();
        ratioCalculationMode = selectedRatioCalculationMode != null
                ? selectedRatioCalculationMode : RATIO_MODE_AGGREGATED_ROOM_UTILIZATION;
        ratio = RATIO_MODE_PATIENT_CATEGORY_DURATION.equals(ratioCalculationMode)
                ? patientCategoryDurationRatio : aggregatedRoomUtilizationRatio;
    }

    private void calculatePatientCategoryDurationRatio() {
        long categoryDays = patientCategoryDays != null ? patientCategoryDays : 0L;
        long totalLengthOfStayDays = patientTotalLengthOfStayDays != null ? patientTotalLengthOfStayDays : 0L;
        patientCategoryDurationRatio = totalLengthOfStayDays > 0
                ? (double) categoryDays / totalLengthOfStayDays : 0.0;
    }

    public Long getNumberOfRooms() {
        return numberOfRooms;
    }

    public void setNumberOfRooms(Long numberOfRooms) {
        this.numberOfRooms = numberOfRooms;
    }

    public Long getNumberOfDays() {
        return numberOfDays;
    }

    public void setNumberOfDays(Long numberOfDays) {
        this.numberOfDays = numberOfDays;
    }

    public Long getTotalAvailable() {
        return totalAvailable;
    }

    public void setTotalAvailable(Long totalAvailable) {
        this.totalAvailable = totalAvailable;
    }

    public Long getPatientCategoryDays() {
        return patientCategoryDays;
    }

    public void setPatientCategoryDays(Long patientCategoryDays) {
        this.patientCategoryDays = patientCategoryDays;
    }

    public Long getPatientTotalLengthOfStayDays() {
        return patientTotalLengthOfStayDays;
    }

    public void setPatientTotalLengthOfStayDays(Long patientTotalLengthOfStayDays) {
        this.patientTotalLengthOfStayDays = patientTotalLengthOfStayDays;
    }

    public Long getAvailableRoomDays() {
        return availableRoomDays;
    }

    public void setAvailableRoomDays(Long availableRoomDays) {
        this.availableRoomDays = availableRoomDays;
    }

    public Double getRatio() {
        return ratio;
    }

    public void setRatio(Double ratio) {
        this.ratio = ratio;
    }

    public Double getPatientCategoryDurationRatio() {
        return patientCategoryDurationRatio;
    }

    public void setPatientCategoryDurationRatio(Double patientCategoryDurationRatio) {
        this.patientCategoryDurationRatio = patientCategoryDurationRatio;
    }

    public Double getAggregatedRoomUtilizationRatio() {
        return aggregatedRoomUtilizationRatio;
    }

    public void setAggregatedRoomUtilizationRatio(Double aggregatedRoomUtilizationRatio) {
        this.aggregatedRoomUtilizationRatio = aggregatedRoomUtilizationRatio;
    }

    public String getRatioCalculationMode() {
        return ratioCalculationMode;
    }

    public void setRatioCalculationMode(String ratioCalculationMode) {
        this.ratioCalculationMode = ratioCalculationMode;
    }

    public Double getAvg() {
        return avg;
    }

    public void setAvg(Double avg) {
        this.avg = avg;
    }
}
